import React, { useEffect, useRef, useState } from 'react';
import {
  Star,
  Navigation,
  Phone,
  MapPin,
  Search,
  Building2,
  RefreshCw
} from 'lucide-react';

const CITY_CENTERS = {
  maracay: { lat: 10.2469, lng: -67.5958 },
  caracas: { lat: 10.4806, lng: -66.9036 },
  valencia: { lat: 10.1621, lng: -68.0077 },
  barquisimeto: { lat: 10.0647, lng: -69.357 },
  maracaibo: { lat: 10.6427, lng: -71.6125 },
  merida: { lat: 8.5897, lng: -71.1561 },
  lecheria: { lat: 10.1942, lng: -64.6922 },
  porlamar: { lat: 10.9577, lng: -63.8697 }
};

function normalizeText(value = '') {
  return String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function loadLeafletAssets() {
  return new Promise((resolve, reject) => {
    if (window.L) {
      resolve(window.L);
      return;
    }

    if (!document.querySelector('link[data-apex-leaflet-css="true"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
      link.dataset.apexLeafletCss = 'true';
      document.head.appendChild(link);
    }

    const existingScript = document.querySelector('script[data-apex-leaflet-js="true"]');
    if (existingScript) {
      existingScript.addEventListener('load', () => {
        if (window.L) resolve(window.L);
        else reject(new Error('No cargó Leaflet'));
      });
      existingScript.addEventListener('error', reject);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.defer = true;
    script.dataset.apexLeafletJs = 'true';
    script.onload = () => {
      if (window.L) resolve(window.L);
      else reject(new Error('No cargó Leaflet'));
    };
    script.onerror = () => reject(new Error('Error cargando Leaflet'));
    document.head.appendChild(script);
  });
}

async function fetchRealOsmPlaces(center, keyword = '') {
  const query = `
    [out:json][timeout:15];
    (
      node["name"]["shop"](around:2500,${center.lat},${center.lng});
      node["name"]["amenity"](around:2500,${center.lat},${center.lng});
      way["name"]["shop"](around:2500,${center.lat},${center.lng});
      way["name"]["amenity"](around:2500,${center.lat},${center.lng});
    );
    out center 40;
  `;

  const res = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: query
  });

  if (!res.ok) {
    throw new Error('No se pudo consultar el directorio gratuito');
  }

  const data = await res.json();
  const elements = Array.isArray(data?.elements) ? data.elements : [];
  const cleanKw = normalizeText(keyword);

  return elements
    .map((el) => {
      const tags = el.tags || {};
      const name = tags.name;
      const lat = el.lat ?? el.center?.lat;
      const lng = el.lon ?? el.center?.lon;
      if (!name || typeof lat !== 'number' || typeof lng !== 'number') return null;

      const rawPhone =
        tags.phone || tags['contact:phone'] || tags['contact:mobile'] || '';
      const phone = String(rawPhone).replace(/[^0-9]/g, '');
      const addressParts = [
        tags['addr:street'],
        tags['addr:housenumber'],
        tags['addr:city']
      ].filter(Boolean);

      return {
        id: `osm-${el.type}-${el.id}`,
        name,
        category: tags.shop || tags.amenity || 'Establecimiento',
        address: addressParts.join(', ') || 'Ubicación en mapa',
        lat,
        lng,
        phone
      };
    })
    .filter(Boolean)
    .filter((item) => {
      if (!cleanKw) return true;
      return (
        normalizeText(item.name).includes(cleanKw) ||
        normalizeText(item.category).includes(cleanKw) ||
        normalizeText(item.address).includes(cleanKw)
      );
    });
}

export default function ApexDiscoveryMap({
  allies = [],
  selectedCity,
  onToast
}) {
  const mapDivRef = useRef(null);
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);

  const [keyword, setKeyword] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'affiliated' | 'non_affiliated'
  const [places, setPlaces] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const findMatchedAlly = (name) => {
    const normName = normalizeText(name);
    if (!normName) return null;
    return (
      allies.find((ally) => {
        const normAlly = normalizeText(ally.brandName || '');
        return normAlly && (normName.includes(normAlly) || normAlly.includes(normName));
      }) || null
    );
  };

  const loadPlaces = async (searchText = keyword) => {
    const cityKey = selectedCity?.id || 'maracay';
    const center = CITY_CENTERS[cityKey] || CITY_CENTERS.maracay;
    setLoading(true);
    setStatusMsg('');

    try {
      const osmItems = await fetchRealOsmPlaces(center, searchText);

      // También incluye aliados de ÁPEX aprobados con su estrella dorada
      const allyEntries = allies
        .filter((a) => a.qualityApproved !== false)
        .map((ally, idx) => ({
          id: `ally-${ally.id}`,
          name: ally.brandName,
          category: ally.subcategory || 'Aliado ÁPEX',
          address: ally.city || selectedCity?.name || 'Venezuela',
          lat: center.lat + idx * 0.0025,
          lng: center.lng - idx * 0.0025,
          phone: String(ally.phone || '').replace(/[^0-9]/g, ''),
          isAffiliated: true
        }));

      const mergedMap = new Map();
      allyEntries.forEach((entry) => mergedMap.set(normalizeText(entry.name), entry));

      osmItems.forEach((place) => {
        const key = normalizeText(place.name);
        const matched = findMatchedAlly(place.name);
        const existing = mergedMap.get(key);
        if (existing) {
          mergedMap.set(key, {
            ...place,
            isAffiliated: true,
            phone: place.phone || existing.phone
          });
        } else {
          mergedMap.set(key, {
            ...place,
            isAffiliated: Boolean(matched),
            phone: place.phone || String(matched?.phone || '').replace(/[^0-9]/g, '')
          });
        }
      });

      const finalList = Array.from(mergedMap.values());
      setPlaces(finalList);
      setSelectedPlace(finalList[0] || null);
      if (finalList.length === 0) {
        setStatusMsg('No se encontraron locales con ese filtro en esta zona.');
      }
    } catch {
      setStatusMsg(
        'No se pudieron cargar locales externos en este momento. Toca actualizar para reintentar.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    const cityKey = selectedCity?.id || 'maracay';
    const center = CITY_CENTERS[cityKey] || CITY_CENTERS.maracay;

    loadLeafletAssets()
      .then((L) => {
        if (cancelled || !mapDivRef.current) return;

        if (!mapRef.current) {
          const map = L.map(mapDivRef.current).setView([center.lat, center.lng], 14);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap'
          }).addTo(map);
          markersLayerRef.current = L.layerGroup().addTo(map);
          mapRef.current = map;
        } else {
          mapRef.current.setView([center.lat, center.lng], 14);
        }

        loadPlaces('');
      })
      .catch(() => {
        if (!cancelled) {
          setStatusMsg('No se pudo cargar el mapa gratuito.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedCity?.id]);

  const visiblePlaces = places.filter((p) => {
    if (filterMode === 'affiliated') return p.isAffiliated;
    if (filterMode === 'non_affiliated') return !p.isAffiliated;
    return true;
  });

  useEffect(() => {
    const L = window.L;
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!L || !map || !layer) return;

    layer.clearLayers();

    visiblePlaces.forEach((place) => {
      const icon = L.divIcon({
        className: 'apex-custom-pin',
        html: place.isAffiliated
          ? `<div style="background:#FACC15;color:#18181B;width:28px;height:28px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:15px;border:2px solid #92400E;box-shadow:0 2px 8px rgba(0,0,0,0.45);">★</div>`
          : `<div style="background:#27272A;color:#F4F4F5;width:22px;height:22px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:11px;border:2px solid #A1A1AA;">•</div>`,
        iconSize: place.isAffiliated ? [28, 28] : [22, 22],
        iconAnchor: place.isAffiliated ? [14, 14] : [11, 11]
      });

      const marker = L.marker([place.lat, place.lng], { icon }).addTo(layer);
      marker.on('click', () => {
        setSelectedPlace(place);
        map.setView([place.lat, place.lng], 16);
      });
    });
  }, [visiblePlaces]);

  const handleSelectItem = (place) => {
    setSelectedPlace(place);
    if (mapRef.current) {
      mapRef.current.setView([place.lat, place.lng], 16);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadPlaces(keyword);
  };

  return (
    <div className="space-y-3.5 text-xs">
      <div className="bg-[#131317] border border-zinc-800 rounded-3xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-extrabold uppercase text-orange-400 block">
              Mapa Gratuito OpenStreetMap • Red ÁPEX
            </span>
            <h2 className="text-sm font-black text-white">
              Establecimientos en {selectedCity?.name || 'Maracay'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              loadPlaces(keyword);
              onToast?.('Actualizando locales del mapa');
            }}
            className="p-2 rounded-xl bg-[#09090B] border border-zinc-800 text-zinc-300"
            title="Actualizar locales"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Filtrar por nombre o rubro..."
              className="w-full bg-[#09090B] border border-zinc-800 rounded-xl pl-8 pr-3 py-2 text-white outline-none focus:border-orange-500/70"
            />
          </div>
          <button
            type="submit"
            className="px-3.5 py-2 rounded-xl bg-orange-500 text-zinc-950 font-black shrink-0"
          >
            Buscar
          </button>
        </form>

        <div className="grid grid-cols-3 gap-1.5 bg-[#09090B] p-1 rounded-2xl border border-zinc-800">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`py-1.5 rounded-xl font-extrabold text-[11px] ${
              filterMode === 'all' ? 'bg-zinc-800 text-white' : 'text-zinc-400'
            }`}
          >
            Todos ({places.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('affiliated')}
            className={`py-1.5 rounded-xl font-extrabold text-[11px] flex items-center justify-center gap-1 ${
              filterMode === 'affiliated'
                ? 'bg-amber-400 text-zinc-950'
                : 'text-amber-300'
            }`}
          >
            <Star className="w-3 h-3 fill-current" />
            <span>Afiliados ★</span>
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('non_affiliated')}
            className={`py-1.5 rounded-xl font-extrabold text-[11px] ${
              filterMode === 'non_affiliated'
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-400'
            }`}
          >
            No afiliados
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="bg-[#131317] border border-zinc-800 rounded-2xl p-3 text-[11px] text-zinc-300">
          {statusMsg}
        </div>
      )}

      <div className="bg-[#131317] border border-zinc-800 rounded-3xl overflow-hidden">
        <div className="h-60 w-full bg-zinc-900 relative">
          <div ref={mapDivRef} className="w-full h-full z-10" />
          {loading && (
            <div className="absolute inset-0 z-20 bg-black/50 flex items-center justify-center text-white font-bold">
              Cargando establecimientos...
            </div>
          )}
        </div>

        {selectedPlace && (
          <div className="p-3.5 space-y-2.5 border-t border-zinc-800">
            <div>
              {selectedPlace.isAffiliated ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-black text-[10px]">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  AFILIADO ÁPEX
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300 font-bold text-[10px]">
                  <Building2 className="w-3 h-3" />
                  NO AFILIADO
                </span>
              )}
              <h3 className="text-sm font-black text-white mt-1">
                {selectedPlace.isAffiliated
                  ? `★ ${selectedPlace.name}`
                  : selectedPlace.name}
              </h3>
              <p className="text-[11px] text-zinc-400">
                {selectedPlace.category} • {selectedPlace.address}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${selectedPlace.lat},${selectedPlace.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 rounded-xl bg-blue-600 text-white font-extrabold text-[11px] flex items-center justify-center gap-1.5"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Ruta en Google Maps</span>
              </a>

              {selectedPlace.phone ? (
                <a
                  href={`https://wa.me/${selectedPlace.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 rounded-xl bg-emerald-500 text-zinc-950 font-black text-[11px] flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{selectedPlace.phone}</span>
                </a>
              ) : (
                <span className="py-2 rounded-xl bg-zinc-800 text-zinc-400 text-center font-bold text-[11px]">
                  Sin teléfono registrado
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400 block">
          Establecimientos en el Mapa ({visiblePlaces.length})
        </span>
        {visiblePlaces.map((place) => {
          const active = selectedPlace?.id === place.id;
          return (
            <div
              key={place.id}
              onClick={() => handleSelectItem(place)}
              className={`p-3 rounded-2xl border flex items-center justify-between gap-2 cursor-pointer transition ${
                active
                  ? 'bg-[#18181F] border-orange-500'
                  : 'bg-[#131317] border-zinc-800/90'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  {place.isAffiliated ? (
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                  ) : (
                    <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  )}
                  <strong className="text-white truncate">{place.name}</strong>
                </div>
                <span className="text-[10px] text-zinc-400 block truncate mt-0.5">
                  {place.category} • {place.address}
                </span>
              </div>

              {place.isAffiliated && (
                <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-black text-[10px] shrink-0">
                  ★ ÁPEX
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
