const AMENITIES = {
  hospital: 'hospital', clinic: 'hospital', police: 'police', bank: 'bank',
  townhall: 'municipal_office', public_office: 'govt_office',
  government: 'govt_office', employment_centre: 'employment_office',
  university: 'college', college: 'college', community_centre: 'csc_centre',
};

export function distanceKm(a, b) {
  const rad = n => n * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(Math.max(0, 1 - h)));
}

export async function fetchNearbyServices(location, signal) {
  const { lat, lon } = location;
  const amenities = Object.keys(AMENITIES).join('|');
  const query = `[out:json][timeout:20];nwr["amenity"~"^(${amenities})$"](around:5000,${lat},${lon});out center;`;
  const url = new URL('https://overpass-api.de/api/interpreter');
  url.searchParams.set('data', query);
  const headers = typeof window === 'undefined' ? { 'User-Agent': 'GovConnect/1.0 (citizen facilities locator)', Accept: 'application/json' } : {};
  const response = await fetch(url, { signal, headers });
  if (!response.ok) throw new Error('Nearby service data is temporarily unavailable. Please retry.');
  const data = await response.json();
  if (!Array.isArray(data.elements)) throw new Error('Unexpected nearby service response.');
  return data.elements.flatMap(item => {
    const tags = item.tags || {};
    const point = { lat: item.lat ?? item.center?.lat, lon: item.lon ?? item.center?.lon };
    const category = AMENITIES[tags.amenity];
    if (!category || !Number.isFinite(point.lat) || !Number.isFinite(point.lon)) return [];
    const km = distanceKm(location, point);
    return [{ id: `osm_${item.type}_${item.id}`, name: tags.name || tags['name:en'] || tags.amenity.replaceAll('_', ' '),
      category, ...point, distance: `${km.toFixed(1)} km`, distanceKm: km,
      address: [tags['addr:street'], tags['addr:suburb'], tags['addr:city'], tags['addr:postcode']].filter(Boolean).join(', ') || 'Address not listed',
      phone: tags.phone || tags['contact:phone'] || '', timing: tags.opening_hours || '',
      description: 'Location listed in OpenStreetMap.',
      mapsUrl: `https://www.openstreetmap.org/${item.type}/${item.id}`,
    }];
  }).sort((a, b) => a.distanceKm - b.distanceKm);
}

export async function getNearbyServices(location, signal) {
  const base = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api/v1';
  const params = new URLSearchParams({ lat: location.lat, lon: location.lon });
  const response = await fetch(`${base}/services/nearby?${params}`, { signal });
  if (!response.ok) throw new Error('Nearby places unavailable');
  return response.json();
}
