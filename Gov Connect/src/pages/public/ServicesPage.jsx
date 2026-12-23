import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MapPin, Search, Navigation, Bookmark, ExternalLink, LocateFixed, Square, RefreshCw } from 'lucide-react';
import { Button, Card, Badge, EmptyState } from '@/components/ui';
import { mockServices } from '@/data/mockServices';
import { useSaved } from '@/context/SavedContext';
import { distanceKm, getNearbyServices } from '@/services/nearbyServices';

const CATEGORIES = [
  ['all', 'All Services'], ['hospital', 'Hospitals'], ['police', 'Police Stations'],
  ['csc_centre', 'Community Centres'], ['govt_office', 'Government Offices'],
  ['municipal_office', 'Municipal Offices'], ['bank', 'Banks'],
  ['employment_office', 'Employment Offices'], ['college', 'Colleges & Universities'],
];

export default function ServicesPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [tracking, setTracking] = useState(false);
  const [location, setLocation] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [refresh, setRefresh] = useState(0);
  const lastLookup = useRef(null);
  const { isServiceSaved, toggleSaveService } = useSaved();

  useEffect(() => {
    if (!tracking) return;
    if (!navigator.geolocation) {
      setError('This browser does not support location access.');
      setTracking(false);
      return;
    }
    const watch = navigator.geolocation.watchPosition(position => {
      const point = { lat: position.coords.latitude, lon: position.coords.longitude };
      setError('');
      const last = lastLookup.current;
      if (!last || (distanceKm(last.point, point) >= 0.5 && Date.now() - last.time >= 60000)) {
        lastLookup.current = { point, time: Date.now() };
        setLocation(point);
      }
    }, () => {
      setError('Location unavailable. Allow location access in your browser and try again.');
      setTracking(false);
      setLocation(null);
      lastLookup.current = null;
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 });
    return () => navigator.geolocation.clearWatch(watch);
  }, [tracking]);

  useEffect(() => {
    if (!location) return;
    const controller = new AbortController();
    setLoading(true);
    setError('');
    getNearbyServices(location, controller.signal).then(data => {
      if (controller.signal.aborted) return;
      setResults(data);
      setSelectedId(data[0]?.id || null);
    }).catch(() => {
      if (!controller.signal.aborted) setError('Nearby places could not be loaded. Please retry.');
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [location, refresh]);

  function stopTracking() {
    setTracking(false);
    setLocation(null);
    setResults([]);
    setSelectedId(null);
    setLoading(false);
    setError('');
    lastLookup.current = null;
  }

  const services = location ? results : mockServices;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter(s => (category === 'all' || s.category === category) &&
      [s.name, s.address, s.description].some(v => v?.toLowerCase().includes(q)));
  }, [services, query, category]);
  const active = filtered.find(s => s.id === selectedId) || filtered[0];
  const mapPoint = active && Number.isFinite(active.lat) ? active : location;
  const bbox = mapPoint ? [mapPoint.lon - 0.015, mapPoint.lat - 0.01, mapPoint.lon + 0.015, mapPoint.lat + 0.01].join(',') : '';
  const directions = s => s.mapsUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.name + ' ' + s.address);

  return <main className="w-full space-y-6 pb-10 pt-6 text-[#173B35]">
    <header className="rounded-2xl border border-[#DFE6E1] bg-white p-5 sm:p-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#52665E]">Citizen facilities</p>
          <h1 className="text-2xl font-bold sm:text-3xl">Local Services</h1>
          <p className="mt-1 text-sm text-[#52665E]">Find public facilities near your current location.</p>
        </div>
        <Button onClick={() => tracking ? stopTracking() : setTracking(true)} className="gap-2 bg-[#173B35] text-white hover:bg-[#2D6A56]">
          {tracking ? <Square className="h-4 w-4"/> : <LocateFixed className="h-4 w-4"/>}
          {tracking ? 'Stop location tracking' : 'Use my live location'}
        </Button>
      </div>
      <p className="mt-3 text-xs text-[#52665E]" role="status">
        {location ? 'Showing mapped places within 5 km. Results refresh as you move.' : tracking ? 'Waiting for location permission…' : 'Showing Delhi demo listings. Enable location to find nearby places.'}
      </p>
      {error && <div role="alert" className="mt-3 flex flex-wrap items-center gap-3 text-sm text-amber-800">
        {error}
        {location && <button className="inline-flex items-center gap-1 font-bold" onClick={() => setRefresh(v => v + 1)}><RefreshCw className="h-4 w-4"/> Retry</button>}
      </div>}
    </header>
    <div className="relative max-w-xl">
      <Search className="absolute left-3 top-3 h-4 w-4 text-[#52665E]"/>
      <input aria-label="Search services" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search services or addresses" className="w-full rounded-xl border border-[#DFE6E1] bg-white py-2.5 pl-10 pr-3 text-sm"/>
    </div>
    <div className="flex gap-2 overflow-x-auto pb-2">
      {CATEGORIES.map(([id, label]) => <button key={id} onClick={() => setCategory(id)} className={'whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold ' + (category === id ? 'border-[#173B35] bg-[#173B35] text-white' : 'border-[#DFE6E1] bg-white text-[#52665E]')}>{label}</button>)}
    </div>
    <div className="grid gap-6 lg:grid-cols-12">
      <section className="space-y-3 lg:col-span-7">
        <p className="text-sm text-[#52665E]" role="status">{loading ? 'Loading nearby places…' : filtered.length + ' places found'}</p>
        {!loading && !filtered.length && <EmptyState icon={<MapPin className="h-10 w-10"/>} title="No places found" description="Try another category or search."/>}
        {filtered.map(s => <Card key={s.id} className={'space-y-3 border p-5 ' + (active?.id === s.id ? 'border-[#173B35]' : 'border-[#DFE6E1]')}>
          <div className="flex items-start justify-between gap-3">
            <button onClick={() => setSelectedId(s.id)} className="text-left">
              <span className="text-xs uppercase text-[#52665E]">{s.category.replaceAll('_', ' ')}</span>
              <h2 className="text-lg font-bold">{s.name}</h2>
            </button>
            <button aria-label={isServiceSaved(s.id) ? 'Remove saved place' : 'Save place'} onClick={() => toggleSaveService(s.id, s.name)} className="p-2 text-[#52665E]"><Bookmark className="h-5 w-5" fill={isServiceSaved(s.id) ? 'currentColor' : 'none'}/></button>
          </div>
          <p className="flex gap-2 text-sm text-[#52665E]"><MapPin className="h-4 w-4 shrink-0"/>{s.address}</p>
          <div className="flex flex-wrap items-center justify-between gap-2">
            {location && <span className="flex items-center gap-1 text-xs font-semibold"><Navigation className="h-3.5 w-3.5"/>{s.distance} away</span>}
            <a href={directions(s)} target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-1 rounded-lg border border-[#DFE6E1] px-3 py-2 text-xs font-bold">View map <ExternalLink className="h-3.5 w-3.5"/></a>
          </div>
        </Card>)}
      </section>
      <aside className="space-y-3 lg:col-span-5">
        {mapPoint && <div className="overflow-hidden rounded-2xl border border-[#DFE6E1] bg-white">
          <iframe title="Nearby places map" className="h-80 w-full" loading="lazy" src={'https://www.openstreetmap.org/export/embed.html?bbox=' + encodeURIComponent(bbox) + '&layer=mapnik&marker=' + mapPoint.lat + ',' + mapPoint.lon}/>
          <p className="p-3 text-xs text-[#52665E]">Map data © OpenStreetMap contributors</p>
        </div>}
        {active && <Card className="space-y-2 p-5">
          <Badge>{active.category.replaceAll('_', ' ')}</Badge>
          <h2 className="font-bold">{active.name}</h2>
          <p className="text-sm text-[#52665E]">{active.address}</p>
          {active.timing && <p className="text-xs text-[#52665E]">Hours {active.timing}</p>}
          {active.phone && <p className="text-xs text-[#52665E]">{active.phone}</p>}
        </Card>}
        {location && <p className="text-xs text-[#52665E]">Places come from OpenStreetMap. Coverage and opening hours may vary.</p>}
      </aside>
    </div>
  </main>;
}
