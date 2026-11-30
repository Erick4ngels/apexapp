import React, { useState } from 'react';
import { AlertTriangle, Compass, MapPin, Star, X } from 'lucide-react';

export const VENEZUELA_CITIES = [
  { id: 'maracay', name: 'Maracay', state: 'Aragua' },
  { id: 'caracas', name: 'Caracas', state: 'Distrito Capital' },
  { id: 'valencia', name: 'Valencia', state: 'Carabobo' },
  { id: 'barquisimeto', name: 'Barquisimeto', state: 'Lara' },
  { id: 'maracaibo', name: 'Maracaibo', state: 'Zulia' },
  { id: 'merida', name: 'Mérida', state: 'Mérida' },
  { id: 'lecheria', name: 'Lechería', state: 'Anzoátegui' },
  { id: 'porlamar', name: 'Porlamar', state: 'Nueva Esparta' }
];

export const INITIAL_DESTINATIONS = [
  {
    id: 'dest-choroni',
    title: 'Choroni y Cuyagua',
    city: 'Maracay',
    category: 'Playa y Montaña',
    description:
      'Ruta costera, posadas verificadas y planes de fin de semana con respaldo ÁPEX.',
    agencyPackages: [
      {
        agency: 'Turismo ÁPEX',
        title: 'Full Day Choroni + Transporte',
        price: '$25',
        promo: 'Incluye puntos ÁPEX'
      }
    ]
  },
  {
    id: 'dest-colonias-tovar',
    title: 'Colonia Tovar',
    city: 'Maracay',
    category: 'Clima de Montaña',
    description: 'Miradores, gastronomía local y rutas de fin de semana.',
    agencyPackages: [
      {
        agency: 'Rutas ÁPEX',
        title: 'Ruta Colonia Tovar',
        price: '$20',
        promo: 'Aliados verificados'
      }
    ]
  }
];

export function EmergencyFloatingTrigger({ onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="fixed bottom-20 right-4 z-40 px-3.5 py-2.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white shadow-xl shadow-red-600/30 flex items-center gap-1.5 text-xs font-black transition active:scale-95"
      title="Emergencia y Reportes"
    >
      <AlertTriangle className="w-4 h-4 stroke-[2.3]" />
      <span>Emergencia</span>
    </button>
  );
}

export function EmergencyModal({
  open,
  onClose,
  selectedCity,
  whatsappPhone,
  onSavePublicReport,
  reportsList = [],
  onToast
}) {
  const [detail, setDetail] = useState('');

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!detail.trim()) return;
    const report = {
      id: `rep-${Date.now()}`,
      city: selectedCity?.name || 'Venezuela',
      detail: detail.trim(),
      createdAt: new Date().toLocaleTimeString('es-VE', {
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    onSavePublicReport?.(report);
    setDetail('');
    onToast?.('Reporte registrado (+15 pts)');
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-3"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#131317] border border-red-500/40 rounded-3xl w-full max-w-md max-h-[85vh] overflow-y-auto p-4 space-y-3 text-xs"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-red-400">
            <AlertTriangle className="w-4 h-4" />
            <h3 className="text-sm font-black text-white">
              Emergencia y Reportes • {selectedCity?.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#09090B] text-zinc-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <a
          href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
            `EMERGENCIA / REPORTE en ${selectedCity?.name}: `
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-2.5 rounded-2xl bg-red-600 text-white text-center font-black"
        >
          Reportar por WhatsApp Directo
        </a>

        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="text"
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="Describe la emergencia o incidencia vial..."
            className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
          />
          <button
            type="submit"
            className="w-full py-2 rounded-xl bg-zinc-800 text-white font-extrabold"
          >
            Guardar Reporte Público (+15 pts)
          </button>
        </form>

        {reportsList.length > 0 && (
          <div className="space-y-1.5 pt-2 border-t border-zinc-800">
            <span className="text-[10px] font-extrabold uppercase text-zinc-400 block">
              Reportes recientes
            </span>
            {reportsList.slice(0, 5).map((r) => (
              <div
                key={r.id}
                className="bg-[#09090B] border border-zinc-800/80 rounded-xl p-2.5 text-[11px]"
              >
                <span className="text-red-400 font-bold">{r.city}</span> •{' '}
                <span className="text-zinc-400">{r.createdAt}</span>
                <p className="text-zinc-200 mt-0.5">{r.detail}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function WhereToGoView({
  selectedCity,
  onSelectCity,
  destinations = INITIAL_DESTINATIONS,
  onGoToTourismWithAI,
  onRatePlaceForPoints
}) {
  return (
    <div className="space-y-3.5 text-xs">
      <div className="bg-[#131317] border border-zinc-800 rounded-3xl p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-orange-400" />
            <h2 className="text-sm font-black text-white">¿A dónde ir hoy?</h2>
          </div>
          <select
            value={selectedCity?.id || 'maracay'}
            onChange={(e) => {
              const found = VENEZUELA_CITIES.find((c) => c.id === e.target.value);
              if (found) onSelectCity?.(found);
            }}
            className="bg-[#09090B] border border-zinc-800 rounded-xl px-2.5 py-1 text-[11px] font-bold text-zinc-200 outline-none"
          >
            {VENEZUELA_CITIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <p className="text-[11px] text-zinc-400">
          Destinos y planes conectados con aliados y paquetes turísticos en{' '}
          {selectedCity?.name}.
        </p>
      </div>

      {destinations.map((dest) => (
        <div
          key={dest.id}
          className="bg-[#131317] border border-zinc-800 rounded-3xl p-4 space-y-2.5"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-extrabold text-orange-400 flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {dest.category} • {selectedCity?.name}
              </span>
              <h3 className="text-sm font-black text-white mt-0.5">{dest.title}</h3>
            </div>
            <button
              type="button"
              onClick={() =>
                onRatePlaceForPoints?.({ targetName: dest.title, stars: 5 })
              }
              className="px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-300 font-extrabold text-[10px] flex items-center gap-1"
            >
              <Star className="w-3 h-3" />
              <span>+25 pts</span>
            </button>
          </div>
          <p className="text-[11px] text-zinc-300">{dest.description}</p>
          <button
            type="button"
            onClick={() => onGoToTourismWithAI?.(dest)}
            className="w-full py-2 rounded-xl bg-orange-500 text-zinc-950 font-black text-[11px]"
          >
            Ver paquetes y Asistente IA de Turismo
          </button>
        </div>
      ))}
    </div>
  );
}
