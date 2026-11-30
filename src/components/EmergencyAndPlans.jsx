import React, { useState } from 'react';
import {
  AlertTriangle,
  Compass,
  MapPin,
  Star,
  X,
  Ambulance,
  Truck,
  PawPrint,
  Wrench,
  MessageSquareWarning,
  ArrowLeft,
  Stethoscope,
  HeartPulse,
  Crosshair,
  ShieldCheck
} from 'lucide-react';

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

export const EMERGENCY_TYPES = [
  {
    id: 'asistencia-medica',
    label: 'Asistencia Médica de emergencia',
    shortDesc: 'Primeros auxilios y clínica afiliada más cercana (con o sin seguro/dinero)',
    placeholder: 'Describe síntomas, emergencia médica o condición del paciente...',
    requiresLocation: true,
    policyNote:
      'Atención médica y primeros auxilios por clínica o servicio afiliado más cercano (con o sin seguro o dinero).',
    Icon: Stethoscope,
    badgeClass: 'bg-red-500/15 text-red-400 border-red-500/30'
  },
  {
    id: 'ambulancia',
    label: 'Ambulancia',
    shortDesc: 'Traslado y unidad de ambulancia afiliada más cercana',
    placeholder: 'Indica urgencia del traslado, estado del paciente y punto de acceso...',
    requiresLocation: true,
    policyNote: 'Despacho hacia la clínica o ambulancia afiliada más cercana a tu ubicación.',
    Icon: Ambulance,
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30'
  },
  {
    id: 'grua-asistencia-vial',
    label: 'Grúa y asistencia vial',
    shortDesc: 'Grúa o auxilio vial afiliado más cercano a tu ubicación',
    placeholder: 'Indica vehículo, falla o si necesitas grúa de plataforma/arrastre...',
    requiresLocation: true,
    policyNote: 'Cubierto con Póliza ÁPEX • Asignación a la grúa afiliada más cercana.',
    Icon: Truck,
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30'
  },
  {
    id: 'veterinaria-emergencia',
    label: 'Veterinaria de emergencia',
    shortDesc: 'Solo mascotas registradas en tu Póliza ÁPEX',
    placeholder: 'Describe el síntoma o emergencia de tu mascota registrada...',
    requiresLocation: true,
    requiresRegisteredPet: true,
    policyNote:
      'Válido únicamente para animales domésticos registrados al comprar/activar tu Póliza ÁPEX.',
    Icon: HeartPulse,
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
  },
  {
    id: 'proteccion-animal',
    label: 'Protección animal',
    shortDesc: 'Reporte abierto sin póliza para atención de equipos cercanos',
    placeholder: 'Indica ubicación, condición del animal y cómo pueden ayudar...',
    requiresLocation: true,
    policyNote:
      'No entra en la póliza: cualquier usuario puede reportar para que un equipo cercano atienda el llamado.',
    Icon: PawPrint,
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
  },
  {
    id: 'reportes-fallas',
    label: 'Reportes de fallas',
    shortDesc: 'Fallas técnicas, operativas o de servicio',
    placeholder: 'Describe la falla detectada y dónde ocurrió...',
    requiresLocation: false,
    Icon: Wrench,
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30'
  },
  {
    id: 'reclamos',
    label: 'Reclamos',
    shortDesc: 'Seguimiento de pedidos, comercios o atención',
    placeholder: 'Detalla tu reclamo o número de referencia...',
    requiresLocation: false,
    Icon: MessageSquareWarning,
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/30'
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
  allies = [],
  currentUser = null,
  onSavePublicReport,
  reportsList = [],
  onToast
}) {
  const [selectedType, setSelectedType] = useState(null);
  const [locationText, setLocationText] = useState('');
  const [selectedPetId, setSelectedPetId] = useState('');
  const [detail, setDetail] = useState('');

  if (!open) return null;

  const registeredPets = Array.isArray(currentUser?.policy?.pets)
    ? currentUser.policy.pets
    : [];
  const hasActivePolicy = Boolean(currentUser?.policy?.active);

  const nearbyAlly =
    allies.find((a) => {
      const cityNorm = (selectedCity?.name || '').toLowerCase();
      return (a.city || '').toLowerCase().includes(cityNorm);
    }) || allies[0] || null;

  const handleClose = () => {
    setSelectedType(null);
    setLocationText('');
    setSelectedPetId('');
    setDetail('');
    onClose?.();
  };

  const handleUseGPS = () => {
    if (!navigator.geolocation) {
      onToast?.('GPS no disponible en este dispositivo', 'error');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = `GPS ${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`;
        setLocationText(coords);
        onToast?.('Ubicación GPS capturada para ubicar el servicio más cercano');
      },
      () => {
        onToast?.('Escribe tu ubicación o punto de referencia manualmente', 'error');
      }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedType || !detail.trim()) return;

    if (selectedType.requiresLocation && !locationText.trim()) {
      onToast?.('Indica la ubicación para ubicar el servicio afiliado más cercano', 'error');
      return;
    }

    if (selectedType.requiresRegisteredPet) {
      if (!hasActivePolicy) {
        onToast?.('Activa tu Póliza ÁPEX en Perfil para veterinaria de emergencia', 'error');
        return;
      }
      if (!selectedPetId) {
        onToast?.('Selecciona una mascota registrada en tu póliza', 'error');
        return;
      }
    }

    const chosenPet = registeredPets.find((p) => p.id === selectedPetId);
    const petLabel = chosenPet
      ? ` [Mascota registrada: ${chosenPet.name} (${chosenPet.species})]`
      : '';
    const locLabel = locationText.trim() ? ` | Ubicación: ${locationText.trim()}` : '';

    const report = {
      id: `rep-${Date.now()}`,
      city: selectedCity?.name || 'Venezuela',
      emergencyType: selectedType.label,
      detail: `${detail.trim()}${petLabel}${locLabel}`,
      nearestAllyName: nearbyAlly?.brandName || 'Red de Respuesta ÁPEX',
      createdAt: new Date().toLocaleTimeString('es-VE', {
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    onSavePublicReport?.(report);
    setDetail('');
    onToast?.(`${selectedType.label} registrada (+15 pts)`);
  };

  const chosenPetObj = registeredPets.find((p) => p.id === selectedPetId);
  const whatsappMessage = selectedType
    ? `[${selectedType.label.toUpperCase()}] en ${selectedCity?.name || 'Venezuela'}` +
      (locationText.trim() ? `\nUbicación: ${locationText.trim()}` : '') +
      (chosenPetObj
        ? `\nMascota registrada: ${chosenPetObj.name} (${chosenPetObj.species})`
        : '') +
      (nearbyAlly ? `\nAliado de referencia más cercano: ${nearbyAlly.brandName}` : '') +
      (detail.trim() ? `\nDetalle: ${detail.trim()}` : '')
    : '';

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-3"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#131317] border border-red-500/40 rounded-3xl w-full max-w-md max-h-[88vh] overflow-y-auto p-4 space-y-3 text-xs"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-red-400 min-w-0">
            {selectedType ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedType(null);
                  setDetail('');
                }}
                className="p-1.5 rounded-xl bg-[#09090B] text-zinc-200 shrink-0"
                title="Volver al menú de emergencias"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0" />
            )}
            <h3 className="text-sm font-black text-white truncate">
              {selectedType
                ? `${selectedType.label} • ${selectedCity?.name || 'Venezuela'}`
                : `Emergencias y Atención • ${selectedCity?.name || 'Venezuela'}`}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-xl bg-[#09090B] text-zinc-400 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!selectedType ? (
          <div className="space-y-2">
            <p className="text-[11px] text-zinc-400">
              Selecciona el tipo de emergencia o reporte:
            </p>

            {EMERGENCY_TYPES.map((item) => {
              const IconComp = item.Icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedType(item);
                    setDetail('');
                  }}
                  className="w-full p-3 rounded-2xl bg-[#09090B] hover:bg-zinc-900 border border-zinc-800/90 flex items-center gap-3 text-left transition active:scale-[0.99]"
                >
                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${item.badgeClass}`}
                  >
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <strong className="text-white block truncate">{item.label}</strong>
                    <span className="text-[10px] text-zinc-400 block truncate">
                      {item.shortDesc}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2.5">
            {selectedType.policyNote && (
              <div className="bg-[#09090B] border border-zinc-800 rounded-2xl p-2.5 text-[11px] text-zinc-300 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{selectedType.policyNote}</span>
              </div>
            )}

            {selectedType.requiresLocation && (
              <div className="bg-[#09090B] border border-zinc-800 rounded-2xl p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase text-orange-400">
                    Ubicación para asignar servicio más cercano *
                  </span>
                  <button
                    type="button"
                    onClick={handleUseGPS}
                    className="px-2 py-1 rounded-lg bg-zinc-800 text-zinc-200 text-[10px] font-bold flex items-center gap-1"
                  >
                    <Crosshair className="w-3 h-3 text-orange-400" />
                    <span>GPS</span>
                  </button>
                </div>

                <input
                  type="text"
                  value={locationText}
                  onChange={(e) => setLocationText(e.target.value)}
                  placeholder="Dirección exacta, avenida o punto de referencia *"
                  className="w-full bg-[#131317] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none focus:border-orange-500/60"
                />

                {nearbyAlly && (
                  <p className="text-[10px] text-emerald-400">
                    Aliado afiliado más cercano en zona: <strong>{nearbyAlly.brandName}</strong>{' '}
                    ({nearbyAlly.city})
                  </p>
                )}
              </div>
            )}

            {selectedType.requiresRegisteredPet && (
              <div className="bg-[#09090B] border border-zinc-800 rounded-2xl p-3 space-y-2">
                <span className="text-[10px] font-extrabold uppercase text-cyan-400 block">
                  Mascota registrada en tu Póliza ÁPEX *
                </span>
                {!hasActivePolicy ? (
                  <p className="text-[11px] text-amber-300">
                    No tienes una Póliza ÁPEX activa en tu perfil. Actívala en la pestaña{' '}
                    <strong>Perfil</strong> y registra a tu mascota.
                  </p>
                ) : registeredPets.length === 0 ? (
                  <p className="text-[11px] text-amber-300">
                    Tu póliza está activa pero aún no tienes animales domésticos registrados en{' '}
                    <strong>Perfil</strong>.
                  </p>
                ) : (
                  <select
                    value={selectedPetId}
                    onChange={(e) => setSelectedPetId(e.target.value)}
                    className="w-full bg-[#131317] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                  >
                    <option value="">Selecciona mascota registrada...</option>
                    {registeredPets.map((pet) => (
                      <option key={pet.id} value={pet.id}>
                        {pet.name} — {pet.species} {pet.breed ? `(${pet.breed})` : ''}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}

            <a
              href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
                whatsappMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-2.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-center font-black transition"
            >
              Solicitar {selectedType.label} por WhatsApp
            </a>

            <form onSubmit={handleSubmit} className="space-y-2">
              <input
                type="text"
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                placeholder={selectedType.placeholder}
                className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none focus:border-red-500/60"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-extrabold transition"
              >
                Registrar Solicitud (+15 pts)
              </button>
            </form>
          </div>
        )}

        {reportsList.length > 0 && (
          <div className="space-y-1.5 pt-2 border-t border-zinc-800">
            <span className="text-[10px] font-extrabold uppercase text-zinc-400 block">
              Solicitudes y reportes recientes
            </span>
            {reportsList.slice(0, 5).map((r) => (
              <div
                key={r.id}
                className="bg-[#09090B] border border-zinc-800/80 rounded-xl p-2.5 text-[11px]"
              >
                <span className="text-red-400 font-bold">
                  {r.emergencyType || 'Emergencia'} • {r.city}
                </span>{' '}
                • <span className="text-zinc-400">{r.createdAt}</span>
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
0
