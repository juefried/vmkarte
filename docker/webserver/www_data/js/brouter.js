export const BROUTER_BASE_URL = 'https://brouter.de/brouter-web/';
export const DEFAULT_PROFILE = 'vm-forum-velomobil-schnell';
export const DEFAULT_LAYER = 'standard';

function normalizePoint(point) {
	if (!point)
		return null;

	const lat = Number(point.lat);
	const lon = Number(point.lon);
	if (!Number.isFinite(lat) || !Number.isFinite(lon))
		return null;
	if (lat < -90 || lat > 90 || lon < -180 || lon > 180)
		return null;

	return { lat, lon };
}

function formatCoordinate(value) {
	return String(value.toFixed(6)).replace(/\.?0+$/, '');
}

function estimateMapView(points) {
	const lats = points.map(point => point.lat);
	const lons = points.map(point => point.lon);
	const minLat = Math.min(...lats);
	const maxLat = Math.max(...lats);
	const minLon = Math.min(...lons);
	const maxLon = Math.max(...lons);
	const lat = (minLat + maxLat) / 2;
	const lon = (minLon + maxLon) / 2;

	if (points.length < 2)
		return { zoom: 14, lat, lon };

	const latSpan = maxLat - minLat;
	const lonSpan = (maxLon - minLon) * Math.cos(lat * Math.PI / 180);
	const span = Math.max(latSpan, lonSpan, 0.0001);
	const zoom = Math.min(14, Math.max(2, Math.floor(Math.log2(1400 / span)) - 1));

	return { zoom, lat, lon };
}

export function buildBrouterUrl({ start = null, destination = null, profile = DEFAULT_PROFILE, layer = DEFAULT_LAYER } = {}) {
	const target = normalizePoint(destination);
	if (!target)
		return null;

	const startPoint = normalizePoint(start);
	const points = startPoint ? [startPoint, target] : [target];
	const lonlats = points
		.map(point => `${formatCoordinate(point.lon)},${formatCoordinate(point.lat)}`)
		.join('|');
	const view = estimateMapView(points);
	const map = `${view.zoom}/${formatCoordinate(view.lat)}/${formatCoordinate(view.lon)}/${layer}`;

	return `${BROUTER_BASE_URL}#map=${map}&profile=${encodeURIComponent(profile)}&lonlats=${lonlats}`;
}
