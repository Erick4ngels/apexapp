
import React, { useState, useMemo } from 'react';
import {
  MapPin,
  Star,
  Navigation,
  Phone,
  Plus,
  CheckCircle2,
  Building2,
  Compass
} from 'lucide-react';

const INITIAL_PROSPECTS = [
  {
    id: 'pros-1',
    name: 'Auto Repuestos Aragua Center',
    category: 'Automotriz',
    zone: 'Av. Aragua, Maracay',
    phone: '584140001111',
    lat: 10.2469,
    lng: -67.5958,
    isAffiliated: false,
    notes: 'Alto flujo de clientes, ideal para alianza lubricantes y escáner'
  },
  {
    id: 'pros-2',
    name: 'Ferretería Industrial Zona Sur',
    category: 'Seguridad Industrial',
    zone: 'Zona Industrial San Vicente',
    phone: '584140002222',
    lat: 10.2194,
    lng: -67.6251,
    isAffiliated: false,
    notes: 'Preguntar por encargado de compras EPP y extintores'
  }
];

export default function ApexDiscoveryMap({
  allies = [],
  selectedCity,
  onToast
}) {
  const [prospects, setProspects] = useState(() => {
    try {
      const saved = localStorage.getItem('apex_map_prospects_v1');
      return saved ? JSON.parse(saved) : INITIAL_PROSPECTS;
    } catch {
      return INITIAL_PROSPECTS;
    }
  });

  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'affiliated' | 'prospects'
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedPin, setSelectedPin] = useState(null);
  const [form, setForm] = useState({
    name: '',
    category: 'Automotriz',
    zone: '',
    phone: '',
    lat: '10.2469',
    lng: '-67.5958',
    notes: ''
  });

  const saveProspects = (next) => {
    setProspects(next);
    try {
      localStorage.setItem('apex_map_prospects_v1', JSON.stringify(next));
    } catch {
      // Ignora error de almacenamiento
    }
  };

  // Unifica afiliados (con estrella ★) + no afiliados (directorio/ruta)
  const combinedPlaces = useMemo(() => {
    const affiliatedPins = allies.map((a, idx) => ({
      id: a.id,
      name: a.brandName,
      category: a.subcategory || 'Aliado ÁPEX',
      zone: a.city || selectedCity?.name || 'Maracay',
      phone: (a.phone || '584141470773').replace(/[^0-9]/g, ''),
      lat: 10.244 + idx * 0.004,
      lng: -67.598 - idx * 0.004,
      isAffiliated: true,
      notes: a.bio || 'Comercio certificado con Sello Calidad Total ÁPEX'
    }));

    return [...affiliatedPins, ...prospects];
  }, [allies, prospects, selectedCity]);

  const visiblePlaces = useMemo(() => {
    if (filterMode === 'affiliated') {
      return combinedPlaces.filter((p) => p.isAffiliated);
    }
    if (filterMode === 'prospects') {
      return combinedPlaces.filter((p) => !p.isAffiliated);
    }
    return combinedPlaces;
  }, [combinedPlaces, filterMode]);

  const activePlace = selectedPin || visiblePlaces[0] || null;

  const handleCaptureCurrentGPS = () => {
    if (!navigator.geolocation) {
      onToast?.('GPS no disponible en este navegador', 'error');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((prev) => ({
          ...prev,
          lat: pos.coords.latitude.toFixed(6),
          lng: pos.coords.longitude.toFixed(6)
        }));
        onToast?.('Ubicación GPS actual capturada');
      },
      () => {
        onToast?.('Activa el permiso de ubicación en el teléfono', 'error');
      }
    );
  };

  const handleAddPlace = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const newPlace = {
      id: `pros-${Date.now()}`,
      name: form.name.trim(),
      category: form.category,
      zone: form.zone.trim() || selectedCity?.name || 'Maracay',
      phone: form.phone.replace(/[^0-9]/g, ''),
      lat: parseFloat(form.lat) || 10.2469,
      lng: parseFloat(form.lng) || -67.5958,
      isAffiliated: false,
      notes: form.notes.trim()
    };

    const updated = [newPlace, ...prospects];
    saveProspects(updated);
    setSelectedPin(newPlace);
    setShowAddForm(false);
    setForm({
      name: '',
      category: 'Automotriz',
      zone: '',
      phone: '',
      lat: '10.2469',
      lng: '-67.5958',
      notes: ''
    });
    onToast?.('Comercio agregado al mapa y ruta');
  };

  const toggleAffiliateStatus = (placeId) => {
    const updated = prospects.map((p) =>
      p.id === placeId ? { ...p, isAffiliated: !p.isAffiliated } : p
    );
    saveProspects(updated);
    if (selectedPin?.id === placeId) {
      setSelectedPin((prev) => ({ ...prev, isAffiliated: !prev.isAffiliated }));
    }
    onToast?.('Estado de afiliación (★) actualizado');
  };

  // URL de Google Maps embebido centrado en el comercio activo o ciudad
  const mapQuery = activePlace
    ? `${activePlace.lat},${activePlace.lng}`
    : encodeURIComponent(`${selectedCity?.name || 'Maracay'}, Venezuela`);

  return (
    <div className="space-y-3.5 text-xs">
      {/* Encabezado y filtros Afiliados (★) vs No Afiliados */}
      <div className="bg-[#131317] border border-zinc-800 rounded-3xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-extrabold uppercase text-orange-400 block">
              Mapa Comercial & Ruta ÁPEX
            </span>
            <h2 className="text-sm font-black text-white">
              Establecimientos en {selectedCity?.name || 'Maracay'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="px-3 py-2 rounded-xl bg-orange-500 text-zinc-950 font-black text-[11px] flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Capturar Local</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1.5 bg-[#09090B] p-1 rounded-2xl border border-zinc-800">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`py-1.5 rounded-xl font-extrabold text-[11px] ${
              filterMode === 'all' ? 'bg-zinc-800 text-white' : 'text-zinc-400'
            }`}
          >
            Todos ({combinedPlaces.length})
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
            <span>Afiliados</span>
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('prospects')}
            className={`py-1.5 rounded-xl font-extrabold text-[11px] ${
              filterMode === 'prospects' ? 'bg-zinc-800 text-white' : 'text-zinc-400'
            }`}
          >
            Por Afiliar
          </button>
        </div>
      </div>

      {/* Formulario rápido para levantar datos en la calle (GPS + Teléfono) */}
      {showAddForm && (
        <form
          onSubmit={handleAddPlace}
          className="bg-[#131317] border border-orange-500/40 rounded-3xl p-4 space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <strong className="text-white">Registrar Establecimiento en Ruta</strong>
            <button
              type="button"
              onClick={handleCaptureCurrentGPS}
              className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-bold text-[10px] flex items-center gap-1"
            >
              <Compass className="w-3 h-3" />
              <span>Usar mi GPS actual</span>
            </button>
          </div>

          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Nombre del comercio o taller *"
            className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
          />

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="Rubro (ej. Automotriz)"
              className="bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
            />
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Teléfono (ej. 0414...)"
              className="bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
            />
          </div>

          <input
            type="text"
            value={form.zone}
            onChange={(e) => setForm({ ...form, zone: e.target.value })}
            placeholder="Dirección o referencia (ej. Av. Bolívar)"
            className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
          />

          <input
            type="text"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Nota comercial (contacto, interés, productos)"
            className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-orange-500 text-zinc-950 font-black"
          >
            Guardar en Mapa y Ruta
          </button>
        </form>
      )}

      {/* Visor de Google Maps integrado */}
      <div className="bg-[#131317] border border-zinc-800 rounded-3xl overflow-hidden">
        <div className="h-56 w-full bg-zinc-900 relative">
          <iframe
            title="Mapa Google ÁPEX"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`}
          />
        </div>

        {activePlace && (
          <div className="p-3.5 space-y-2.5 border-t border-zinc-800">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  {activePlace.isAffiliated ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-black text-[10px]">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      AFILIADO ÁPEX
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 font-bold text-[10px]">
                      <Building2 className="w-3 h-3" />
                      NO AFILIADO (RUTA)
                    </span>
                  )}
                  <span className="text-[10px] text-zinc-400">{activePlace.category}</span>
                </div>
                <h3 className="text-sm font-black text-white mt-1">{activePlace.name}</h3>
                <p className="text-[11px] text-zinc-400">{activePlace.zone}</p>
              </div>
            </div>

            {activePlace.notes && (
              <p className="text-[11px] text-zinc-300 bg-[#09090B] p-2.5 rounded-xl border border-zinc-800/80">
                {activePlace.notes}
              </p>
            )}

            <div className="grid grid-cols-2 gap-2">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${activePlace.lat},${activePlace.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 rounded-xl bg-blue-600 text-white font-extrabold text-[11px] flex items-center justify-center gap-1.5"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Cómo llegar (Maps)</span>
              </a>

              {activePlace.phone ? (
                <a
                  href={`https://wa.me/${activePlace.phone}?text=${encodeURIComponent(
                    `Hola ${activePlace.name}, te contactamos del Ecosistema ÁPEX en ${selectedCity?.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 rounded-xl bg-emerald-500 text-zinc-950 font-black text-[11px] flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Contactar WhatsApp</span>
                </a>
              ) : (
                <span className="py-2 rounded-xl bg-zinc-800 text-zinc-400 text-center font-bold text-[11px]">
                  Sin teléfono
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Lista de ruta debajo del mapa */}
      <div className="space-y-2">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400 block">
          Listado en el Mapa ({visiblePlaces.length})
        </span>
        {visiblePlaces.map((place) => {
          const isSelected = activePlace?.id === place.id;
          return (
            <div
              key={place.id}
              onClick={() => setSelectedPin(place)}
              className={`p-3 rounded-2xl border flex items-center justify-between gap-2 cursor-pointer transition ${
                isSelected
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
                  {place.zone} {place.phone ? `• ${place.phone}` : ''}
                </span>
              </div>

              {!String(place.id).startsWith('ally-') && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleAffiliateStatus(place.id);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-[10px] font-extrabold shrink-0 flex items-center gap-1 ${
                    place.isAffiliated
                      ? 'bg-amber-400/20 text-amber-300'
                      : 'bg-zinc-800 text-zinc-300'
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{place.isAffiliated ? 'Con ★' : 'Marcar ★'}</span>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
