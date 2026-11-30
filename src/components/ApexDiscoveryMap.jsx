import React, { useEffect, useRef, useState } from 'react';
import {
  Star,
  Navigation,
  Phone,
  MapPin,
  Search,
  Building2,
  AlertCircle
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

function loadGoogleMapsScript(apiKey) {
  return new Promise((resolve, reject) => {
    if (window.google?.maps?.places) {
      resolve(window.google.maps);
      return;
    }

    const existingScript = document.querySelector('script[data-apex-gmaps="true"]');
    if (existingScript) {
      existingScript.addEventListener('load', () => {
        if (window.google?.maps?.places) resolve(window.google.maps);
        else reject(new Error('Google Places no disponible'));
      });
      existingScript.addEventListener('error', reject);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey
    )}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.dataset.apexGmaps = 'true';
    script.onload = () => {
      if (window.google?.maps?.places) resolve(window.google.maps);
      else reject(new Error('No se cargó Google Places'));
    };
    script.onerror = () => reject(new Error('Error cargando Google Maps'));
    document.head.appendChild(script);
  });
}

export default function ApexDiscoveryMap({
  allies = [],
  selectedCity,
  onToast
}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  const [keyword, setKeyword] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'affiliated' | 'non_affiliated'
  const [placesList, setPlacesList] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [loadingPlaces, setLoadingPlaces] = useState(false);
  const [mapError, setMapError] = useState('');

  const matchApexAlly = (placeName, placeAddress = '') => {
    const normPlace = normalizeText(placeName);
    const normAddr = normalizeText(placeAddress);

    return (
      allies.find((ally) => {
        const normAlly = normalizeText(ally.brandName || '');
        if (!normAlly) return false;
        return (
          normPlace.includes(normAlly) ||
          normAlly.includes(normPlace) ||
          (normAddr && normAddr.includes(normAlly))
        );
      }) || null
    );
  };

  const clearMarkers = () => {
    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];
  };

  const runGooglePlacesSearch = (mapsApi, map, searchText = '') => {
    if (!map || !mapsApi?.places) return;
    setLoadingPlaces(true);
    setMapError('');

    const cityKey = selectedCity?.id || 'maracay';
    const center = CITY_CENTERS[cityKey] || CITY_CENTERS.maracay;
    const service = new mapsApi.places.PlacesService(map);

    const request = {
      location: center,
      radius: 4500,
      query: searchText.trim()
        ? `${searchText.trim()} en ${selectedCity?.name || 'Maracay'}, Venezuela`
        : `comercios tiendas talleres locales en ${selectedCity?.name || 'Maracay'}, Venezuela`
    };

    service.textSearch(request, (results, status) => {
      setLoadingPlaces(false);
      if (status !== mapsApi.places.PlacesServiceStatus.OK || !Array.isArray(results)) {
        setPlacesList([]);
        setSelectedPlace(null);
        return;
      }

      const enriched = results.map((place) => {
        const matchedAlly = matchApexAlly(place.name, place.formatted_address);
        const lat = place.geometry?.location?.lat?.() ?? center.lat;
        const lng = place.geometry?.location?.lng?.() ?? center.lng;

        return {
          id: place.place_id,
          name: place.name,
          address: place.formatted_address || selectedCity?.name || 'Venezuela',
          lat,
          lng,
          phone: '',
          isAffiliated: Boolean(matchedAlly),
          allyData: matchedAlly,
          types: place.types || []
        };
      });

      setPlacesList(enriched);
      setSelectedPlace(enriched[0] || null);

      if (enriched[0]) {
        map.setCenter({ lat: enriched[0].lat, lng: enriched[0].lng });
      }
    });
  };

  const handleSelectPlace = (place, mapsApi = window.google?.maps) => {
    setSelectedPlace(place);

    if (mapInstanceRef.current) {
      mapInstanceRef.current.setCenter({ lat: place.lat, lng: place.lng });
      mapInstanceRef.current.setZoom(16);
    }

    // Si tiene place_id y PlacesService está listo, consulta teléfono y detalles reales en Google
    if (place.id && mapsApi?.places && mapInstanceRef.current && !place.phone) {
      const service = new mapsApi.places.PlacesService(mapInstanceRef.current);
      service.getDetails(
        {
          placeId: place.id,
          fields: ['formatted_phone_number', 'international_phone_number', 'website']
        },
        (details, status) => {
          if (status === mapsApi.places.PlacesServiceStatus.OK && details) {
            const rawPhone =
              details.international_phone_number || details.formatted_phone_number || '';
            const digitsOnly = rawPhone.replace(/[^0-9]/g, '');
            setSelectedPlace((prev) =>
              prev?.id === place.id ? { ...prev, phone: digitsOnly } : prev
            );
            setPlacesList((prev) =>
              prev.map((item) =>
                item.id === place.id ? { ...item, phone: digitsOnly } : item
              )
            );
          }
        }
      );
    }
  };

  useEffect(() => {
    if (!apiKey) {
      setMapError(
        'Falta configurar VITE_GOOGLE_MAPS_API_KEY en Vercel para cargar los establecimientos reales de Google.'
      );
      return;
    }

    let cancelled = false;
    const cityKey = selectedCity?.id || 'maracay';
    const center = CITY_CENTERS[cityKey] || CITY_CENTERS.maracay;

    loadGoogleMapsScript(apiKey)
      .then((mapsApi) => {
        if (cancelled || !mapContainerRef.current) return;

        if (!mapInstanceRef.current) {
          mapInstanceRef.current = new mapsApi.Map(mapContainerRef.current, {
            center,
            zoom: 14,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: false
          });
        } else {
          mapInstanceRef.current.setCenter(center);
        }

        runGooglePlacesSearch(mapsApi, mapInstanceRef.current, keyword);
      })
      .catch((err) => {
        if (!cancelled) {
          setMapError(err?.message || 'No se pudo inicializar Google Maps.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [apiKey, selectedCity?.id, allies]);

  const filteredPlaces = placesList.filter((p) => {
    if (filterMode === 'affiliated') return p.isAffiliated;
    if (filterMode === 'non_affiliated') return !p.isAffiliated;
    return true;
  });

  useEffect(() => {
    const mapsApi = window.google?.maps;
    const map = mapInstanceRef.current;
    if (!mapsApi || !map) return;

    clearMarkers();

    filteredPlaces.forEach((place) => {
      const marker = new mapsApi.Marker({
        position: { lat: place.lat, lng: place.lng },
        map,
        title: place.isAffiliated ? `★ ${place.name} (Afiliado ÁPEX)` : place.name,
        icon: place.isAffiliated
          ? {
              path: mapsApi.SymbolPath.STAR,
              scale: 8,
              fillColor: '#FACC15',
              fillOpacity: 1,
              strokeColor: '#92400E',
              strokeWeight: 1.5
            }
          : undefined
      });

      marker.addListener('click', () => {
        handleSelectPlace(place, mapsApi);
      });

      markersRef.current.push(marker);
    });
  }, [filteredPlaces]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!window.google?.maps || !mapInstanceRef.current) {
      onToast?.('Configura VITE_GOOGLE_MAPS_API_KEY para buscar en Google', 'error');
      return;
    }
    runGooglePlacesSearch(window.google.maps, mapInstanceRef.current, keyword);
  };

  return (
    <div className="space-y-3.5 text-xs">
      <div className="bg-[#131317] border border-zinc-800 rounded-3xl p-4 space-y-3">
        <div>
          <span className="text-[10px] font-extrabold uppercase text-orange-400 block">
            Establecimientos Reales de Google • Red ÁPEX
          </span>
          <h2 className="text-sm font-black text-white">
            Mapa en {selectedCity?.name || 'Maracay'}
          </h2>
        </div>

        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Buscar rubro o comercio en Google..."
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
            Todos ({placesList.length})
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

      {mapError && (
        <div className="bg-amber-950/50 border border-amber-500/40 rounded-2xl p-3.5 text-amber-200 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed">{mapError}</p>
        </div>
      )}

      <div className="bg-[#131317] border border-zinc-800 rounded-3xl overflow-hidden">
        <div className="h-60 w-full bg-zinc-900 relative">
          <div ref={mapContainerRef} className="w-full h-full" />
          {loadingPlaces && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-bold">
              Cargando establecimientos reales de Google...
            </div>
          )}
        </div>

        {selectedPlace && (
          <div className="p-3.5 space-y-2.5 border-t border-zinc-800">
            <div className="flex items-start justify-between gap-2">
              <div>
                {selectedPlace.isAffiliated ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-black text-[10px]">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    AFILIADO ÁPEX
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300 font-bold text-[10px]">
                    <Building2 className="w-3 h-3" />
                    ESTABLECIMIENTO EN GOOGLE (NO AFILIADO)
                  </span>
                )}
                <h3 className="text-sm font-black text-white mt-1">
                  {selectedPlace.isAffiliated ? `★ ${selectedPlace.name}` : selectedPlace.name}
                </h3>
                <p className="text-[11px] text-zinc-400">{selectedPlace.address}</p>
              </div>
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
                  Teléfono no publicado
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400 block">
          Resultados del Mapa ({filteredPlaces.length})
        </span>
        {filteredPlaces.map((place) => {
          const active = selectedPlace?.id === place.id;
          return (
            <div
              key={place.id}
              onClick={() => handleSelectPlace(place)}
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
                  {place.address}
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
