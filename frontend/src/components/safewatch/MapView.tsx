import { useEffect, useMemo, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Tooltip,
  Popup,
  Polygon,
  useMap,
} from "react-leaflet";
import { LatLngBounds, Marker as LeafletMarker, divIcon } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useFilteredIncidents, useStore, timeAgo } from "./store";
import {
  SG_CENTER,
  SG_ZOOM,
  SEVERITY_COLOR,
  type Incident,
} from "./mockData";
import { Crosshair, Map as MapIcon } from "lucide-react";
import AgentLogsPanel from "./AgentLogsPanel";

// Singapore bounding box — locks panning to this region
const SG_BOUNDS = new LatLngBounds([1.16, 103.6], [1.48, 104.1]);
const SG_MIN_ZOOM = 12;
const SG_MAX_ZOOM = 18;

type MapStyleId = "osm" | "satellite";
interface MapStyle {
  id: MapStyleId;
  label: string;
  url: string;
  attribution: string;
  // Fetch one zoom level deeper on high-DPI screens so tiles stay sharp.
  // Only for imagery: on street maps it would also shrink the labels.
  retina?: boolean;
  // Optional place-name layer drawn on top of the base tiles.
  labelsUrl?: string;
}

// CARTO's basemaps (Voyager, Dark Matter, Positron) now require an API key and
// serve "API KEY REQUIRED" placeholder images without one, so we use
// OpenStreetMap, which needs no key.
const OSM_TILES: MapStyle = {
  id: "osm",
  label: "Street map (dark)",
  url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};

const SATELLITE_TILES: MapStyle = {
  id: "satellite",
  label: "Satellite (HD)",
  url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  attribution:
    "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics",
  retina: true,
  labelsUrl:
    "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
};

// Satellite is the default: sharp, real-looking imagery. If it can't load,
// the map falls back to the dark street map below.
const MAP_STYLES: MapStyle[] = [SATELLITE_TILES, OSM_TILES];

// Used automatically when the selected style's tile server can't be reached,
// so the map never silently renders as an empty dark background.
const FALLBACK_TILES = OSM_TILES;

// A provider is treated as down when this many tiles fail before any succeed.
const TILE_FAIL_THRESHOLD = 6;

// Heat ramp by incident count per area
interface HeatStop {
  fill: string;
  glow: string;
  ring: string;
  label: string;
  bounce: number; // seconds
}
function getHeat(count: number): HeatStop {
  if (count >= 10)
    return { fill: "#b91c1c", glow: "#ef4444", ring: "rgba(239,68,68,0.55)", label: "10+ incidents", bounce: 0.9 };
  if (count >= 7)
    return { fill: "#ef4444", glow: "#f87171", ring: "rgba(248,113,113,0.5)", label: "7–9 incidents", bounce: 1.1 };
  if (count >= 4)
    return { fill: "#f97316", glow: "#fb923c", ring: "rgba(251,146,60,0.45)", label: "4–6 incidents", bounce: 1.5 };
  if (count >= 2)
    return { fill: "#eab308", glow: "#facc15", ring: "rgba(250,204,21,0.4)", label: "2–3 incidents", bounce: 2.0 };
  return { fill: "#06b6d4", glow: "#22d3ee", ring: "rgba(34,211,238,0.4)", label: "1 incident", bounce: 2.6 };
}

const HEAT_LEGEND: { count: number; label: string }[] = [
  { count: 1, label: "1" },
  { count: 2, label: "2–3" },
  { count: 4, label: "4–6" },
  { count: 7, label: "7–9" },
  { count: 10, label: "10+" },
];

function FlyController() {
  const map = useMap();
  const flyTo = useStore((s) => s.mapFlyTo);
  useEffect(() => {
    if (flyTo) {
      map.stop();
      map.flyTo([flyTo.lat, flyTo.lng], flyTo.zoom, {
        animate: true,
        duration: 1.25,
        easeLinearity: 0.22,
      });
    }
  }, [flyTo, map]);
  return null;
}

export default function MapView() {
  const incidents = useFilteredIncidents();
  const { selectedIncidentId, selectIncident, flyTo } = useStore();
  const [styleId, setStyleId] = useState<MapStyleId>("satellite");
  const [styleMenuOpen, setStyleMenuOpen] = useState(false);
  const [hoveredArea, setHoveredArea] = useState<string | null>(null);
  const [openArea, setOpenArea] = useState<string | null>(null);
  const activeStyle = MAP_STYLES.find((s) => s.id === styleId) ?? MAP_STYLES[0];

  // Tile-provider fallback: if the chosen provider fails, try the next one.
  const [failedTileUrls, setFailedTileUrls] = useState<string[]>([]);
  const tileHealth = useRef<Record<string, { loaded: number; errors: number }>>({});
  const tileSource =
    [activeStyle, FALLBACK_TILES].find((t) => !failedTileUrls.includes(t.url)) ?? null;
  const markTileResult = (url: string, ok: boolean) => {
    const h = (tileHealth.current[url] ??= { loaded: 0, errors: 0 });
    if (ok) {
      h.loaded++;
      return;
    }
    h.errors++;
    if (h.loaded === 0 && h.errors === TILE_FAIL_THRESHOLD) {
      console.warn(`Map tiles failed to load from ${url}; switching provider.`);
      setFailedTileUrls((f) => (f.includes(url) ? f : [...f, url]));
    }
  };

  const { areas, unmatched } = useAreaAggregates(incidents);

  // Clear stale hover when the detail panel closes
  useEffect(() => {
    if (!selectedIncidentId) setHoveredArea(null);
  }, [selectedIncidentId]);

  const handleRecenter = () => {
    setOpenArea(null);
    setHoveredArea(null);
    selectIncident(null);
    flyTo(SG_CENTER[0], SG_CENTER[1], SG_ZOOM);
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div
        className="safewatch-map-stage"
        style={{ width: "100%", height: "100%" }}
      >
        <MapContainer
          center={SG_CENTER}
          zoom={SG_ZOOM}
          minZoom={SG_MIN_ZOOM}
          maxZoom={SG_MAX_ZOOM}
          maxBounds={SG_BOUNDS}
          maxBoundsViscosity={1.0}
          scrollWheelZoom
          zoomControl={false}
          worldCopyJump={false}
          zoomSnap={0.25}
          zoomDelta={0.5}
          wheelPxPerZoomLevel={140}
          zoomAnimation
          fadeAnimation
          markerZoomAnimation
          className="w-full h-full bg-[#0a0e17]"
          style={{ height: "100%", width: "100%" }}
        >
          {tileSource && (
            <TileLayer
              key={tileSource.url}
              url={tileSource.url}
              className={tileSource.id === "osm" ? "safewatch-tiles-dark" : "safewatch-tiles-satellite"}
              attribution={tileSource.attribution}
              detectRetina={tileSource.retina ?? false}
              maxNativeZoom={19}
              eventHandlers={{
                tileload: () => markTileResult(tileSource.url, true),
                tileerror: () => markTileResult(tileSource.url, false),
              }}
            />
          )}
          {tileSource?.labelsUrl && (
            <TileLayer
              key={tileSource.labelsUrl}
              url={tileSource.labelsUrl}
              className="safewatch-tiles-labels"
              maxNativeZoom={19}
            />
          )}
          <FlyController />

          {/* Polygon outline for the area currently hovered or open */}
          {areas
            .filter(
              (a) => a.areaName === hoveredArea || a.areaName === openArea,
            )
            .map((a) => (
              <PolygonOutline
                key={`outline-${a.areaName}`}
                geom={a.geom}
                color={getHeat(a.incidents.length).fill}
              />
            ))}

          {/* One pin per planning area */}
          {areas.map((a) => (
            <AreaPin
              key={a.areaName}
              area={a}
              onOpen={() => setOpenArea(a.areaName)}
              onClose={() => setOpenArea(null)}
              onHover={(h) => setHoveredArea(h ? a.areaName : null)}
              onIncidentClick={(inc) => {
                selectIncident(inc.id);
                flyTo(a.centroid[0], a.centroid[1], 15);
                setOpenArea(null);
              }}
            />
          ))}

          {/* Fallback: incidents we couldn't match to any area
              (e.g. "Online — multiple victims") — rendered with the
              original sharp pushpin so nothing is lost. */}
          {unmatched.map((inc) => (
            <FallbackPin
              key={inc.id}
              incident={inc}
              selected={inc.id === selectedIncidentId}
              onClick={() => {
                selectIncident(inc.id);
                flyTo(inc.location.lat, inc.location.lng, 16);
              }}
            />
          ))}
        </MapContainer>
      </div>

      <div className="safewatch-vignette pointer-events-none absolute inset-0" />

      {tileSource !== activeStyle && (
        <div
          role="status"
          className="absolute bottom-14 sm:bottom-3 left-1/2 -translate-x-1/2 z-[1000] safewatch-glass-panel rounded-full px-3 py-1.5 text-[10px] font-mono text-amber-300 whitespace-nowrap"
        >
          {tileSource
            ? `${activeStyle.label} map unavailable, showing ${tileSource.label}`
            : "Map tiles couldn't load. Check your connection or ad blocker."}
        </div>
      )}

      {/* Map controls: round buttons, bottom-right beside the incidents panel */}
      <div className="absolute top-[7.25rem] left-2 sm:top-auto sm:left-auto sm:right-[332px] sm:bottom-16 z-[1000] flex flex-col gap-2">
        <RecenterStandalone onRecenter={handleRecenter} />
        <div className="relative">
          <button
            onClick={() => setStyleMenuOpen((v) => !v)}
            className={`safewatch-control-btn is-round ${styleMenuOpen ? "is-active" : ""}`}
            title="Change map style"
            aria-label="Change map style"
          >
            <MapIcon className="w-4 h-4" />
          </button>
          {styleMenuOpen && (
            <div className="absolute left-12 top-0 sm:left-auto sm:top-auto sm:right-12 sm:bottom-0 z-[1100] safewatch-glass-panel rounded-lg p-1.5 min-w-[160px]">
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 px-2 py-1">
                Map Style
              </div>
              {MAP_STYLES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setStyleId(s.id);
                    setFailedTileUrls([]);
                    tileHealth.current = {};
                    setStyleMenuOpen(false);
                  }}
                  className={`w-full text-left text-xs font-mono px-2.5 py-1.5 rounded transition-colors ${
                    s.id === styleId
                      ? "bg-blue-500/20 text-blue-300"
                      : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <AgentLogsPanel />
      </div>

      {/* Heatmap legend — count-based */}
      <div className="hidden sm:flex absolute bottom-3 left-3 z-[1000] safewatch-glass-panel rounded-full px-3 py-1.5 flex-row items-center gap-3 text-[10px] font-mono">
        <span className="text-slate-400 uppercase tracking-wider">Density</span>
        {HEAT_LEGEND.map((h) => {
          const heat = getHeat(h.count);
          return (
            <div key={h.count} className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: heat.fill,
                  boxShadow: `0 0 6px ${heat.glow}`,
                }}
              />
              <span className="text-slate-300 uppercase tracking-wide">
                {h.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RecenterStandalone({ onRecenter }: { onRecenter: () => void }) {
  return (
    <button
      onClick={onRecenter}
      className="safewatch-control-btn is-round"
      title="Recenter on Singapore"
      aria-label="Recenter on Singapore"
    >
      <Crosshair className="w-4 h-4" />
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Area aggregation
// ─────────────────────────────────────────────────────────────────────

interface AreaAggregate {
  areaName: string; // "GEYLANG"
  centroid: [number, number]; // [lat, lng]
  geom: PlanningGeom;
  incidents: Incident[];
}

function useAreaAggregates(incidents: Incident[]): {
  areas: AreaAggregate[];
  unmatched: Incident[];
} {
  const [areasMap, setAreasMap] = useState<Map<string, PlanningGeom> | null>(
    planningAreaCache,
  );
  useEffect(() => {
    if (!areasMap) loadPlanningAreas().then(setAreasMap);
  }, [areasMap]);

  return useMemo(() => {
    if (!areasMap) return { areas: [], unmatched: [] };
    const knownNames = [...areasMap.keys()];
    const buckets = new Map<string, Incident[]>();
    const unmatched: Incident[] = [];

    for (const inc of incidents) {
      // Skip incidents with no mappable Singapore location — shown in sidebar instead.
      if (!inc.hasMapLocation) continue;
      const name = matchPlanningAreaName(inc.location.area, knownNames);
      if (!name) {
        // Unknown SG sub-location: keep a precise fallback pin.
        unmatched.push(inc);
        continue;
      }
      const list = buckets.get(name) ?? [];
      list.push(inc);
      buckets.set(name, list);
    }

    const areas: AreaAggregate[] = [];
    for (const [name, list] of buckets) {
      const geom = areasMap.get(name);
      if (!geom) continue;
      areas.push({
        areaName: name,
        centroid: computeCentroid(geom),
        geom,
        incidents: list.sort(
          (a, b) =>
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
        ),
      });
    }
    return { areas, unmatched };
  }, [areasMap, incidents]);
}

// ─────────────────────────────────────────────────────────────────────
// Area pin (one per planning area)
// ─────────────────────────────────────────────────────────────────────

function AreaPin({
  area,
  onOpen,
  onClose,
  onHover,
  onIncidentClick,
}: {
  area: AreaAggregate;
  onOpen: () => void;
  onClose: () => void;
  onHover: (hovering: boolean) => void;
  onIncidentClick: (inc: Incident) => void;
}) {
  const markerRef = useRef<LeafletMarker | null>(null);
  const count = area.incidents.length;
  const heat = getHeat(count);
  // Chip pin: worst severity dot, area name, report count. It sits just
  // above a small white dot that marks the exact spot.
  const worst =
    SEVERITY_ORDER.find((sev) => area.incidents.some((inc) => inc.severity === sev)) ?? "low";
  const sevColor = SEVERITY_COLOR[worst];
  const label = prettyAreaName(area.areaName);
  const ringSize = 44; // how far above the spot the tooltip and popup open

  const icon = useMemo(
    () =>
      divIcon({
        className: "safewatch-area-pin-wrap",
        html: `
          <div class="safewatch-chip-pin" style="--sev:${sevColor}">
            <span class="safewatch-chip-pin-anchor"></span>
            <div class="safewatch-chip-pin-chip" role="button" aria-label="${escapeHtml(label)}, ${count} reports">
              <span class="safewatch-chip-pin-dot"></span>
              <span class="safewatch-chip-pin-label">${escapeHtml(label)}</span>
              <span class="safewatch-chip-pin-count">${count}</span>
            </div>
          </div>
        `,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      }),
    [count, sevColor, label],
  );

  return (
    <Marker
      ref={markerRef}
      position={area.centroid}
      icon={icon}
      eventHandlers={{
        click: () => {
          markerRef.current?.closeTooltip();
          onOpen();
        },
        mouseover: () => onHover(true),
        mouseout: () => onHover(false),
      }}
      zIndexOffset={count * 10}
    >
      {/* Hover tooltip — quick preview.
          Always mounted (Leaflet auto-hides while popup is open).
          Conditionally unmounting causes a "_source on null" crash
          when react-leaflet tries to unbind a tooltip from a marker
          that's also re-rendering. */}
      <Tooltip
        direction="top"
        offset={[0, -ringSize]}
        opacity={1}
        className="safewatch-tooltip"
      >
          <div className="text-xs min-w-[180px] max-w-[240px]">
            <div className="flex items-center justify-between gap-2 mb-1">
              <div
                className="font-bold uppercase tracking-wide"
                style={{ color: heat.fill }}
              >
                {prettyAreaName(area.areaName)}
              </div>
              <span
                className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                style={{
                  backgroundColor: `${heat.fill}26`,
                  color: heat.glow,
                  border: `1px solid ${heat.fill}55`,
                }}
              >
                {count}
              </span>
            </div>
            <div className="space-y-1 max-h-[160px] overflow-hidden">
              {area.incidents.slice(0, 5).map((inc) => (
                <div
                  key={inc.id}
                  className="flex items-center gap-1.5 text-[11px]"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{
                      backgroundColor: SEVERITY_COLOR[inc.severity],
                      boxShadow: `0 0 4px ${SEVERITY_COLOR[inc.severity]}`,
                    }}
                  />
                  <span className="text-slate-200 truncate">{inc.title}</span>
                  <span className="text-slate-500 font-mono text-[9px] ml-auto flex-shrink-0">
                    {timeAgo(inc.timestamp)}
                  </span>
                </div>
              ))}
              {count > 5 && (
                <div className="text-[10px] text-slate-500 italic pt-0.5">
                  +{count - 5} more — click to view
                </div>
              )}
            </div>
            <div className="text-[10px] text-slate-500 mt-1.5 pt-1.5 border-t border-white/10">
              Click pin to open list
            </div>
          </div>
        </Tooltip>

      {/* Click popup — interactive list */}
      <Popup
        className="safewatch-popup"
        offset={[0, -ringSize + 4]}
        closeButton={false}
        autoPan
        eventHandlers={{ remove: onClose }}
      >
        <div className="text-xs min-w-[220px] max-w-[280px]">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div
              className="font-bold uppercase tracking-wide text-sm"
              style={{ color: heat.fill }}
            >
              {prettyAreaName(area.areaName)}
            </div>
            <span
              className="text-[10px] font-mono px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: `${heat.fill}26`,
                color: heat.glow,
                border: `1px solid ${heat.fill}55`,
              }}
            >
              {heat.label}
            </span>
          </div>
          <div className="space-y-1 max-h-[260px] overflow-y-auto safewatch-popup-scroll">
            {area.incidents.map((inc) => (
              <button
                key={inc.id}
                onClick={() => {
                  markerRef.current?.closePopup();
                  onClose();
                  onIncidentClick(inc);
                }}
                className="w-full text-left flex items-start gap-2 px-2 py-1.5 rounded hover:bg-white/10 transition-colors"
              >
                <span
                  className="w-2 h-2 rounded-full mt-1 flex-shrink-0"
                  style={{
                    backgroundColor: SEVERITY_COLOR[inc.severity],
                    boxShadow: `0 0 6px ${SEVERITY_COLOR[inc.severity]}`,
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-slate-100 truncate">
                    {inc.title}
                  </div>
                  <div className="text-slate-400 text-[10px] truncate">
                    {inc.location.area}
                  </div>
                </div>
                <span className="text-slate-500 font-mono text-[10px] mt-0.5 flex-shrink-0">
                  {timeAgo(inc.timestamp)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </Popup>
    </Marker>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Fallback pin (incidents that can't be mapped to a planning area)
// ─────────────────────────────────────────────────────────────────────

// Hex severity colour → CSS rgba string for the ring
const SEVERITY_RING: Record<string, string> = {
  "#ef4444": "rgba(239,68,68,0.5)",
  "#f97316": "rgba(249,115,22,0.5)",
  "#eab308": "rgba(234,179,8,0.5)",
  "#22c55e": "rgba(34,197,94,0.5)",
};

function FallbackPin({
  incident,
  selected,
  onClick,
}: {
  incident: Incident;
  selected: boolean;
  onClick: () => void;
}) {
  const fill  = SEVERITY_COLOR[incident.severity];
  const ring  = SEVERITY_RING[fill] ?? "rgba(255,255,255,0.35)";
  const size  = selected ? 26 : 20;
  const ringSize = size + 12;

  const icon = useMemo(
    () =>
      divIcon({
        className: "safewatch-area-pin-wrap",
        html: `
          <div class="safewatch-area-pin"
               style="--pin-size:${size}px;--ring-size:${ringSize}px;--pin-fill:${fill};--pin-glow:${fill};--pin-ring:${ring};--pin-bounce:2s;">
            <div class="safewatch-area-pin-ring"></div>
            <div class="safewatch-area-pin-disc"></div>
          </div>
        `,
        iconSize:   [ringSize, ringSize],
        iconAnchor: [ringSize / 2, ringSize / 2],
      }),
    [fill, ring, size, ringSize],
  );

  return (
    <Marker
      position={[incident.location.lat, incident.location.lng]}
      icon={icon}
      eventHandlers={{ click: onClick }}
      zIndexOffset={selected ? 1000 : 0}
    >
      <Tooltip
        direction="top"
        offset={[0, -ringSize / 2]}
        opacity={1}
        className="safewatch-tooltip"
      >
        <div className="text-xs">
          <div className="font-bold" style={{ color: fill }}>
            {incident.title}
          </div>
          <div className="text-slate-300">{incident.location.area}</div>
          <div className="text-slate-400 font-mono text-[10px]">
            {timeAgo(incident.timestamp)}
          </div>
        </div>
      </Tooltip>
    </Marker>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Planning-area geometry helpers
// ─────────────────────────────────────────────────────────────────────

type PlanningGeom =
  | { type: "Polygon"; coordinates: number[][][] }
  | { type: "MultiPolygon"; coordinates: number[][][][] };

interface PlanningFeature {
  properties: { name: string };
  geometry: PlanningGeom;
}

let planningAreaCache: Map<string, PlanningGeom> | null = null;
let planningAreaPromise: Promise<Map<string, PlanningGeom>> | null = null;

function loadPlanningAreas(): Promise<Map<string, PlanningGeom>> {
  if (planningAreaCache) return Promise.resolve(planningAreaCache);
  if (planningAreaPromise) return planningAreaPromise;
  planningAreaPromise = fetch("/data/sg-planning-areas.geojson")
    .then((r) => r.json())
    .then((gj: { features: PlanningFeature[] }) => {
      const map = new Map<string, PlanningGeom>();
      for (const f of gj.features) {
        map.set(f.properties.name.toUpperCase(), f.geometry);
      }
      planningAreaCache = map;
      return map;
    });
  return planningAreaPromise;
}

const NEIGHBOURHOOD_ALIASES: Record<string, string> = {
  "LITTLE INDIA":    "ROCHOR",
  "TEKKA":           "ROCHOR",
  "KAMPONG GLAM":    "ROCHOR",
  "ARAB STREET":     "ROCHOR",
  "BUGIS":           "ROCHOR",
  "BRAS BASAH":      "MUSEUM",
  "DHOBY GHAUT":     "MUSEUM",
  "CHINATOWN":       "OUTRAM",
  "TANJONG PAGAR":   "OUTRAM",
  "TIONG BAHRU":     "OUTRAM",
  "TELOK BLANGAH":   "BUKIT MERAH",
  "HARBOURFRONT":    "BUKIT MERAH",
  "MARINA BAY":      "DOWNTOWN CORE",
  "RAFFLES PLACE":   "DOWNTOWN CORE",
  "SHENTON WAY":     "DOWNTOWN CORE",
  "CLARKE QUAY":     "SINGAPORE RIVER",
  "ROBERTSON QUAY":  "SINGAPORE RIVER",
  "BOAT QUAY":       "SINGAPORE RIVER",
  "HOLLAND VILLAGE": "QUEENSTOWN",
  "KATONG":          "MARINE PARADE",
  "EAST COAST":      "BEDOK",
  "MACPHERSON":      "GEYLANG",
  "LUCKY PLAZA":     "ORCHARD",
  "ION ORCHARD":     "ORCHARD",
  "TAKASHIMAYA":     "ORCHARD",
  "MUSTAFA":         "ROCHOR",
  "PLAZA SINGAPURA": "MUSEUM",
  "BUGIS JUNCTION":  "ROCHOR",
  "VIVOCITY":        "BUKIT MERAH",
  "HARBOURFRONT CENTRE": "BUKIT MERAH",
};

function normalizeAreaText(text: string): string {
  return text
    .toUpperCase()
    .replace(/[\u2010-\u2015–—/(),\.]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Longest-substring match: "Geylang Lorong 25" → "GEYLANG"
// Also match shorter aliases inside compound names like "LITTLE INDIA / FARRER PARK".
function matchPlanningAreaName(
  text: string,
  knownNames: string[],
): string | null {
  const upper = normalizeAreaText(text);
  let best: string | null = null;
  let bestLength = 0;

  for (const name of knownNames) {
    const normalizedName = normalizeAreaText(name);
    if (!normalizedName) continue;

    if (upper.includes(normalizedName) && normalizedName.length > bestLength) {
      best = name;
      bestLength = normalizedName.length;
      continue;
    }

    const aliasParts = normalizedName
      .split("/")
      .flatMap((part) => part.split(","))
      .map((part) => part.trim())
      .filter(Boolean);

    for (const alias of aliasParts) {
      if (upper.includes(alias) && alias.length > bestLength) {
        best = name;
        bestLength = alias.length;
      }
    }
  }

  // Neighbourhood alias pass — wins only if longer than any planning-area
  // name matched above (e.g. "Little India" → ROCHOR).
  for (const [neighbourhood, planningArea] of Object.entries(NEIGHBOURHOOD_ALIASES)) {
    if (
      knownNames.includes(planningArea) &&
      upper.includes(neighbourhood) &&
      neighbourhood.length > bestLength
    ) {
      best = planningArea;
      bestLength = neighbourhood.length;
    }
  }

  return best;
}

// Convert geojson [lng,lat] → leaflet [lat,lng]
function toLeafletPositions(
  geom: PlanningGeom,
): [number, number][] | [number, number][][] {
  if (geom.type === "Polygon") {
    return geom.coordinates[0].map(([lng, lat]) => [lat, lng]);
  }
  return geom.coordinates.map((poly) =>
    poly[0].map(([lng, lat]) => [lat, lng] as [number, number]),
  );
}

// Centroid: average of outer-ring vertices of the largest polygon.
// Fast and visually fine for HDB-style planning areas.
function computeCentroid(geom: PlanningGeom): [number, number] {
  let ring: number[][];
  if (geom.type === "Polygon") {
    ring = geom.coordinates[0];
  } else {
    // pick the outer ring of the largest polygon by vertex count
    let largest = geom.coordinates[0];
    for (const p of geom.coordinates) {
      if (p[0].length > largest[0].length) largest = p;
    }
    ring = largest[0];
  }
  let sumLat = 0;
  let sumLng = 0;
  for (const [lng, lat] of ring) {
    sumLat += lat;
    sumLng += lng;
  }
  return [sumLat / ring.length, sumLng / ring.length];
}

function prettyAreaName(upperName: string): string {
  return upperName
    .toLowerCase()
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function PolygonOutline({
  geom,
  color,
}: {
  geom: PlanningGeom;
  color: string;
}) {
  const positions = useMemo(() => toLeafletPositions(geom), [geom]);
  return (
    <Polygon
      positions={positions as [number, number][] | [number, number][][]}
      pathOptions={{
        color,
        weight: 2.5,
        opacity: 0.9,
        fillColor: color,
        fillOpacity: 0.15,
        className: "safewatch-area-outline",
        interactive: false,
      }}
    />
  );
}

const SEVERITY_ORDER = ["critical", "high", "medium", "low"] as const;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
