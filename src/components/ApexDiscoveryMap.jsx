import React, { useEffect, useRef, useState } from 'react';
import {
  Star,
  Navigation,
  Phone,
  MapPin,
  Search,
  Building2,
  RefreshCw,
  UserPlus,
  Plus,
  X,
  Crosshair
} from 'lucide-react';
import { VERTICALS } from '../data/apexEcosystemData';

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
  onSaveAlly,
  selectedCity,
  onToast
}) {
  const mapDivRef = useRef(null);
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);
  const pickingCoordsRef = useRef(false);

  const [keyword, setKeyword] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'affiliated' | 'non_affiliated'
  const [places, setPlaces] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const [showAffiliateForm, setShowAffiliateForm] = useState(false);
  const [pickingOnMap, setPickingOnMap] = useState(false);
  const [formData, setFormData] = useState({
    editingAllyId: null,
    brandName: '',
    verticalId: VERTICALS[0]?.id || 'automotriz',
    subcategory: VERTICALS[0]?.subcategories?.[0] || 'Talleres mecánicos',
    phone: '',
    address: '',
    bio: '',
    lat: CITY_CENTERS.maracay.lat,
    lng: CITY_CENTERS.maracay.lng
  });

  useEffect(() => {
    pickingCoordsRef.current = pickingOnMap;
  }, [pickingOnMap]);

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

      const allyEntries = allies
        .filter((a) => a.qualityApproved !== false)
        .map((ally, idx) => ({
          id: `ally-${ally.id}`,
          allyId: ally.id,
          name: ally.brandName,
          category: ally.subcategory || 'Aliado ÁPEX',
          address: ally.city || selectedCity?.name || 'Venezuela',
          lat: typeof ally.lat === 'number' ? ally.lat : center.lat + idx * 0.0025,
          lng: typeof ally.lng === 'number' ? ally.lng : center.lng - idx * 0.0025,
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
            allyId: existing.allyId,
            lat: existing.lat ?? place.lat,
            lng: existing.lng ?? place.lng,
            isAffiliated: true,
            phone: place.phone || existing.phone
          });
        } else {
          mergedMap.set(key, {
            ...place,
            allyId: matched?.id || null,
            lat: typeof matched?.lat === 'number' ? matched.lat : place.lat,
            lng: typeof matched?.lng === 'number' ? matched.lng : place.lng,
            isAffiliated: Boolean(matched),
            phone: place.phone || String(matched?.phone || '').replace(/[^0-9]/g, '')
          });
        }
      });

      const finalList = Array.from(mergedMap.values());
      setPlaces(finalList);
      setSelectedPlace((prev) => {
        if (!prev) return finalList[0] || null;
        return (
          finalList.find((x) => normalizeText(x.name) === normalizeText(prev.name)) ||
          finalList[0] ||
          null
        );
      });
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

          map.on('click', (e) => {
            if (!pickingCoordsRef.current) return;
            const nextLat = Number(e.latlng.lat.toFixed(6));
            const nextLng = Number(e.latlng.lng.toFixed(6));
            setFormData((prev) => ({ ...prev, lat: nextLat, lng: nextLng }));
            setPickingOnMap(false);
            onToast?.(`Ubicación fijada en el mapa (${nextLat}, ${nextLng})`);
          });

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

  useEffect(() => {
    const cityKey = selectedCity?.id || 'maracay';
    const center = CITY_CENTERS[cityKey] || CITY_CENTERS.maracay;

    setPlaces((prev) => {
      const updated = prev.map((p) => {
        const matched = findMatchedAlly(p.name);
        return {
          ...p,
          allyId: matched?.id || p.allyId || null,
          lat: typeof matched?.lat === 'number' ? matched.lat : p.lat,
          lng: typeof matched?.lng === 'number' ? matched.lng : p.lng,
          isAffiliated: Boolean(matched)
        };
      });

      allies
        .filter((a) => a.qualityApproved !== false)
        .forEach((ally, idx) => {
          const exists = updated.some(
            (item) => normalizeText(item.name) === normalizeText(ally.brandName)
          );
          if (!exists) {
            updated.unshift({
              id: `ally-${ally.id}`,
              allyId: ally.id,
              name: ally.brandName,
              category: ally.subcategory || 'Aliado ÁPEX',
              address: ally.city || selectedCity?.name || 'Venezuela',
              lat: typeof ally.lat === 'number' ? ally.lat : center.lat + idx * 0.0025,
              lng: typeof ally.lng === 'number' ? ally.lng : center.lng - idx * 0.0025,
              phone: String(ally.phone || '').replace(/[^0-9]/g, ''),
              isAffiliated: true
            });
          }
        });

      return updated;
    });

    setSelectedPlace((prev) => {
      if (!prev) return null;
      const matched = findMatchedAlly(prev.name);
      return {
        ...prev,
        allyId: matched?.id || prev.allyId || null,
        lat: typeof matched?.lat === 'number' ? matched.lat : prev.lat,
        lng: typeof matched?.lng === 'number' ? matched.lng : prev.lng,
        isAffiliated: Boolean(matched)
      };
    });
  }, [allies, selectedCity?.id]);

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
        if (pickingCoordsRef.current) return;
        setSelectedPlace(place);
        map.setView([place.lat, place.lng], 16);
      });
    });
  }, [visiblePlaces]);

  const openAffiliateFormForPlace = (place = null) => {
    const center =
      CITY_CENTERS[selectedCity?.id || 'maracay'] || CITY_CENTERS.maracay;
    const matchedAlly = place ? findMatchedAlly(place.name) : null;
    const defaultVertical =
      VERTICALS.find((v) => v.id === matchedAlly?.verticalId) || VERTICALS[0];

    setFormData({
      editingAllyId: matchedAlly?.id || null,
      brandName: matchedAlly?.brandName || place?.name || '',
      verticalId: defaultVertical?.id || 'automotriz',
      subcategory:
        matchedAlly?.subcategory ||
        defaultVertical?.subcategories?.[0] ||
        'Talleres mecánicos',
      phone: matchedAlly?.phone || place?.phone || '',
      address: matchedAlly?.city || place?.address || selectedCity?.name || 'Maracay',
      bio:
        matchedAlly?.bio ||
        `Establecimiento afiliado a ÁPEX (${place?.category || 'Comercio local'})`,
      lat:
        typeof matchedAlly?.lat === 'number'
          ? matchedAlly.lat
          : typeof place?.lat === 'number'
          ? place.lat
          : center.lat,
      lng:
        typeof matchedAlly?.lng === 'number'
          ? matchedAlly.lng
          : typeof place?.lng === 'number'
          ? place.lng
          : center.lng
    });
    setPickingOnMap(false);
    setShowAffiliateForm(true);
  };

  const handleSaveAffiliatedPlace = (e) => {
    e.preventDefault();
    const cleanName = formData.brandName.trim();
    if (!cleanName) return;

    const existingAlly = formData.editingAllyId
      ? allies.find((a) => a.id === formData.editingAllyId)
      : findMatchedAlly(cleanName);

    const handleSlug =
      cleanName
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '')
        .slice(0, 14) || 'aliado';

    const latNum = Number(formData.lat);
    const lngNum = Number(formData.lng);
    const center =
      CITY_CENTERS[selectedCity?.id || 'maracay'] || CITY_CENTERS.maracay;
    const finalLat = Number.isFinite(latNum) ? latNum : center.lat;
    const finalLng = Number.isFinite(lngNum) ? lngNum : center.lng;

    const allyId = existingAlly?.id || `ally-${Date.now()}`;
    const savedAlly = {
      ...(existingAlly || {}),
      id: allyId,
      handle: existingAlly?.handle || `@${handleSlug}_apex`,
      brandName: cleanName,
      profileKind: existingAlly?.profileKind || 'store',
      verticalId: formData.verticalId,
      subcategory: formData.subcategory,
      specialtyRole: existingAlly?.specialtyRole || 'Establecimiento Afiliado ÁPEX',
      city: formData.address.trim() || selectedCity?.name || 'Maracay, Aragua',
      bio: formData.bio.trim() || 'Afiliado al Ecosistema ÁPEX con estrella dorada.',
      logoUrl:
        existingAlly?.logoUrl ||
        'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=400&q=80',
      phone: formData.phone.trim() || existingAlly?.phone || '+58 414-0000000',
      email: existingAlly?.email || 'afiliado@apex.ve',
      status: 'approved',
      qualityApproved: true,
      qualityAudit: {
        interview: true,
        technical: true,
        warranty: true,
        seal: true
      },
      pointsEarnedByAlly: existingAlly?.pointsEarnedByAlly || 0,
      lat: finalLat,
      lng: finalLng
    };

    onSaveAlly?.(savedAlly);
    setShowAffiliateForm(false);
    setPickingOnMap(false);

    const updatedPin = {
      id: `ally-${allyId}`,
      allyId,
      name: savedAlly.brandName,
      category: savedAlly.subcategory,
      address: savedAlly.city,
      lat: finalLat,
      lng: finalLng,
      phone: String(savedAlly.phone).replace(/[^0-9]/g, ''),
      isAffiliated: true
    };

    setPlaces((prev) => {
      const withoutDup = prev.filter(
        (item) => normalizeText(item.name) !== normalizeText(updatedPin.name)
      );
      return [updatedPin, ...withoutDup];
    });
    setSelectedPlace(updatedPin);

    if (mapRef.current) {
      mapRef.current.setView([finalLat, finalLng], 16);
    }

    onToast?.(`★ ${cleanName} ubicado en el mapa y afiliado a ÁPEX`);
  };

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

  const currentVerticalObj =
    VERTICALS.find((v) => v.id === formData.verticalId) || VERTICALS[0];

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

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => openAffiliateFormForPlace(null)}
              className="px-2.5 py-2 rounded-xl bg-amber-400 text-zinc-950 font-black text-[11px] flex items-center gap-1"
              title="Crear y ubicar afiliado con estrella dorada"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Afiliar ★</span>
            </button>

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

      {pickingOnMap && (
        <div className="bg-amber-950/60 border border-amber-400 rounded-2xl p-3 flex items-center justify-between gap-2 text-amber-200">
          <div className="flex items-center gap-2">
            <Crosshair className="w-4 h-4 text-amber-400 shrink-0 animate-pulse" />
            <span className="text-[11px] font-bold">
              Toca el punto exacto en el mapa para ubicar la estrella (★) del local.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPickingOnMap(false)}
            className="px-2 py-1 rounded-lg bg-zinc-900 text-white text-[10px] font-bold shrink-0"
          >
            Cancelar
          </button>
        </div>
      )}

      {showAffiliateForm && (
        <form
          onSubmit={handleSaveAffiliatedPlace}
          className="bg-[#131317] border border-amber-400/50 rounded-3xl p-4 space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-amber-300 font-black">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>
                {formData.editingAllyId
                  ? 'Editar Ubicación y Estrella (★)'
                  : 'Afiliar Local, Ubicar en Mapa y Dar ★'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowAffiliateForm(false);
                setPickingOnMap(false);
              }}
              className="text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <input
            type="text"
            required
            value={formData.brandName}
            onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
            placeholder="Nombre del establecimiento *"
            className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
          />

          <div className="grid grid-cols-2 gap-2">
            <select
              value={formData.verticalId}
              onChange={(e) => {
                const nextV = VERTICALS.find((v) => v.id === e.target.value);
                setFormData({
                  ...formData,
                  verticalId: e.target.value,
                  subcategory: nextV?.subcategories?.[0] || ''
                });
              }}
              className="bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
            >
              {VERTICALS.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>

            <select
              value={formData.subcategory}
              onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
              className="bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
            >
              {(currentVerticalObj?.subcategories || []).map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Teléfono / WhatsApp"
              className="bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
            />
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Dirección o zona"
              className="bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
            />
          </div>

          <div className="bg-[#09090B] border border-zinc-800 rounded-2xl p-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="text-[10px] text-zinc-400 block">
                Coordenadas en el mapa
              </span>
              <span className="text-[11px] font-mono text-amber-300 block truncate">
                {Number(formData.lat).toFixed(5)}, {Number(formData.lng).toFixed(5)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setPickingOnMap(true);
                onToast?.('Toca en el mapa el lugar donde queda el local');
              }}
              className={`px-2.5 py-1.5 rounded-xl font-extrabold text-[10px] flex items-center gap-1 shrink-0 ${
                pickingOnMap
                  ? 'bg-amber-400 text-zinc-950'
                  : 'bg-zinc-800 text-white'
              }`}
            >
              <Crosshair className="w-3 h-3" />
              <span>{pickingOnMap ? 'Tocando mapa...' : 'Marcar en mapa'}</span>
            </button>
          </div>

          <input
            type="text"
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            placeholder="Servicios o productos principales"
            className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-amber-400 text-zinc-950 font-black"
          >
            Guardar en Mapa con Estrella (★)
          </button>
        </form>
      )}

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

              <button
                type="button"
                onClick={() => openAffiliateFormForPlace(selectedPlace)}
                className="px-2.5 py-1.5 rounded-xl bg-amber-400 text-zinc-950 font-black text-[10px] flex items-center gap-1 shrink-0"
              >
                <UserPlus className="w-3 h-3" />
                <span>{selectedPlace.isAffiliated ? 'Mover ★' : 'Afiliar ★'}</span>
              </button>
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
