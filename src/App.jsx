import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag,
  User,
  ShieldCheck,
  Search,
  MessageCircle,
  Sparkles,
  X,
  Plus,
  Minus,
  Trash2,
  Award,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Car,
  HeartPulse,
  Stethoscope,
  Building2,
  Home,
  Cpu,
  Shirt,
  PawPrint,
  Wine,
  Ticket,
  Hotel,
  Utensils,
  Compass,
  Navigation,
  Recycle,
  LayoutGrid,
  Users,
  HardHat,
  Dumbbell,
  Trophy,
  Music,
  HeartHandshake,
  Link2,
  CheckCircle2,
  Briefcase,
  Store
} from 'lucide-react';
import {
  VERTICALS,
  INITIAL_ALLIES_PROFILES,
  INITIAL_ECOSYSTEM_ITEMS,
  INITIAL_VERIFIED_POSTS
} from './data/apexEcosystemData';
import SocialAndTracking from './components/SocialAndTracking';
import AdminEcosystemPanel from './components/AdminEcosystemPanel';
import {
  VENEZUELA_CITIES,
  INITIAL_DESTINATIONS,
  EmergencyFloatingTrigger,
  EmergencyModal,
  WhereToGoView
} from './components/EmergencyAndPlans';
import ApexDiscoveryMap from './components/ApexDiscoveryMap';

const STORAGE_KEYS = {
  items: 'apex_eco_items_v2',
  allies: 'apex_eco_allies_v2',
  ads: 'apex_eco_ads_v2',
  posts: 'apex_eco_posts_v2',
  users: 'apex_eco_users_v2',
  session: 'apex_eco_session_v2',
  orders: 'apex_eco_orders_v2',
  settings: 'apex_eco_settings_v2',
  reports: 'apex_eco_public_reports_v2',
  proRequests: 'apex_eco_pro_requests_v2'
};

const DEFAULT_SETTINGS = {
  brandName: 'APEX',
  tagline: 'Ecosistema de Calidad Total • Venezuela',
  whatsappPhone: '584141470773',
  exchangeRateBs: 52.0,
  pointsPerDollar: 5,
  adminPin: '2026'
};

const DEFAULT_ADS = [
  {
    id: 'ad-megafreeze-launch',
    advertiser: 'Megafreeze Venezuela',
    tag: 'Aliado Oficial',
    title: 'Red Interdependiente de Calidad Total',
    description: 'Tiendas, clínicas, talleres y profesionales respaldados por APEX.',
    image:
      'https://images.unsplash.com/photo-1635437536607-b8572f443763?auto=format&fit=crop&w=1000&q=80',
    ctaText: 'Ver Aliado',
    targetSection: 'allies',
    isLaunch: true,
    launchNote: 'APEX Venezuela: Calidad verificada + puntos por consumo y reciclaje',
    active: true
  }
];

const CATEGORY_STYLES = {
  medico: {
    Icon: Stethoscope,
    iconBg: 'from-cyan-500/25 to-sky-500/15 text-cyan-400 border-cyan-500/30'
  },
  hogar: {
    Icon: Home,
    iconBg: 'from-emerald-500/25 to-teal-500/15 text-emerald-400 border-emerald-500/30'
  },
  'seguridad-industrial': {
    Icon: HardHat,
    iconBg: 'from-amber-500/25 to-yellow-500/15 text-amber-300 border-amber-500/30'
  },
  automotriz: {
    Icon: Car,
    iconBg: 'from-orange-500/25 to-amber-500/15 text-orange-400 border-orange-500/30'
  },
  'viajes-taxi': {
    Icon: Navigation,
    iconBg: 'from-yellow-500/25 to-amber-500/15 text-yellow-300 border-yellow-500/30'
  },
  'restaurantes-comida-rapida': {
    Icon: Utensils,
    iconBg: 'from-orange-500/25 to-red-500/15 text-amber-400 border-orange-500/30'
  },
  electronica: {
    Icon: Cpu,
    iconBg: 'from-indigo-500/25 to-blue-500/15 text-indigo-400 border-indigo-500/30'
  },
  belleza: {
    Icon: HeartPulse,
    iconBg: 'from-pink-500/25 to-rose-500/15 text-pink-400 border-pink-500/30'
  },
  'ropa-zapatos': {
    Icon: Shirt,
    iconBg: 'from-fuchsia-500/25 to-purple-500/15 text-fuchsia-400 border-fuchsia-500/30'
  },
  fitness: {
    Icon: Dumbbell,
    iconBg: 'from-lime-500/25 to-emerald-500/15 text-lime-300 border-lime-500/30'
  },
  deportes: {
    Icon: Trophy,
    iconBg: 'from-sky-500/25 to-blue-500/15 text-sky-300 border-sky-500/30'
  },
  mascotas: {
    Icon: PawPrint,
    iconBg: 'from-lime-500/25 to-green-500/15 text-lime-400 border-lime-500/30'
  },
  turismo: {
    Icon: Compass,
    iconBg: 'from-teal-500/25 to-cyan-500/15 text-teal-300 border-teal-500/30'
  },
  'hoteles-hospedaje': {
    Icon: Hotel,
    iconBg: 'from-sky-500/25 to-indigo-500/15 text-sky-300 border-sky-500/30'
  },
  entretenimiento: {
    Icon: Ticket,
    iconBg: 'from-violet-500/25 to-fuchsia-500/15 text-violet-400 border-violet-500/30'
  },
  musica: {
    Icon: Music,
    iconBg: 'from-purple-500/25 to-pink-500/15 text-purple-300 border-purple-500/30'
  },
  licores: {
    Icon: Wine,
    iconBg: 'from-red-500/25 to-orange-500/15 text-red-400 border-red-500/30'
  },
  'bienes-raices': {
    Icon: Building2,
    iconBg: 'from-amber-500/25 to-yellow-500/15 text-amber-300 border-amber-500/30'
  },
  'reciclaje-ecologia': {
    Icon: Recycle,
    iconBg: 'from-green-500/25 to-emerald-500/15 text-green-400 border-green-500/30'
  },
  'aportes-donaciones': {
    Icon: HeartHandshake,
    iconBg: 'from-rose-500/25 to-pink-500/15 text-rose-300 border-rose-500/30'
  }
};

function getCategoryStyle(verticalId) {
  return (
    CATEGORY_STYLES[verticalId] || {
      Icon: Compass,
      iconBg: 'from-orange-500/25 to-amber-500/15 text-orange-300 border-orange-500/30'
    }
  );
}

function ApexOrangeLogo({ size = 'md' }) {
  const boxClass =
    size === 'xl'
      ? 'w-28 h-28 rounded-[2rem] shadow-2xl shadow-orange-500/40 border border-orange-400/50'
      : size === 'lg'
      ? 'w-20 h-20 rounded-3xl shadow-2xl shadow-orange-500/35 border border-orange-400/50'
      : 'w-9 h-9 rounded-xl shadow-lg shadow-orange-500/30 border border-orange-400/40';
  const svgClass =
    size === 'xl' ? 'w-16 h-16' : size === 'lg' ? 'w-11 h-11' : 'w-5 h-5';

  return (
    <div
      className={`${boxClass} bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shrink-0`}
    >
      <svg
        viewBox="0 0 32 32"
        className={svgClass}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M16 5L26.5 25.5H20.8L16 15.8L11.2 25.5H5.5L16 5Z"
          fill="#09090B"
        />
        <path
          d="M11.5 20.5H20.5"
          stroke="#09090B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function safeLoad(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [settings, setSettings] = useState(() =>
    safeLoad(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );
  const [allies, setAllies] = useState(() =>
    safeLoad(STORAGE_KEYS.allies, INITIAL_ALLIES_PROFILES)
  );
  const [items, setItems] = useState(() =>
    safeLoad(STORAGE_KEYS.items, INITIAL_ECOSYSTEM_ITEMS)
  );
  const [ads, setAds] = useState(() => safeLoad(STORAGE_KEYS.ads, DEFAULT_ADS));
  const [posts, setPosts] = useState(() =>
    safeLoad(STORAGE_KEYS.posts, INITIAL_VERIFIED_POSTS)
  );
  const [users, setUsers] = useState(() =>
    safeLoad(STORAGE_KEYS.users, [
      {
        id: 'usr-1',
        name: 'Carlos Mendoza',
        handle: '@carlosm_apex',
        email: 'carlos@ejemplo.com',
        role: 'consumer',
        points: 240,
        ecoPoints: 60,
        referralCode: 'CARLOS-APEX',
        currentMileage: 78200,
        socialLinks: {
          instagram: 'https://instagram.com/carlosm_apex',
          tiktok: '',
          youtube: ''
        },
        policy: {
          active: false,
          pets: []
        },
        linkedAllyId: 'ally-taller-master',
        following: ['ally-megafreeze'],
        followers: []
      }
    ])
  );
  const [currentUserId, setCurrentUserId] = useState(() =>
    safeLoad(STORAGE_KEYS.session, null)
  );
  const [ordersHistory, setOrdersHistory] = useState(() =>
    safeLoad(STORAGE_KEYS.orders, [])
  );
  const [publicReports, setPublicReports] = useState(() =>
    safeLoad(STORAGE_KEYS.reports, [])
  );
  const [proRequests, setProRequests] = useState(() =>
    safeLoad(STORAGE_KEYS.proRequests, [])
  );

  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState('catalog');
  const [selectedCity, setSelectedCity] = useState(VENEZUELA_CITIES[0]);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [selectedVertical, setSelectedVertical] = useState('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [selectedAllyFilter, setSelectedAllyFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRole, setPriceRole] = useState('consumer');

  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [tourismAiDest, setTourismAiDest] = useState(null);

  const [activeProfileMode, setActiveProfileMode] = useState('consumer');
  const [petNameInput, setPetNameInput] = useState('');
  const [petSpeciesInput, setPetSpeciesInput] = useState('');
  const [verifyRequestForm, setVerifyRequestForm] = useState({
    profileKind: 'professional',
    businessOrSpecialtyName: '',
    verticalId: 'hogar',
    subcategory: 'Técnicos y afiliados',
    toolsAndEpp: '',
    trainingAndExperience: '',
    apexSuppliersCommitment: ''
  });

  const [detailItem, setDetailItem] = useState(null);
  const [detailPhotoIdx, setDetailPhotoIdx] = useState(0);
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('Pago Móvil');
  const [paymentRef, setPaymentRef] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');

  const [authModalMode, setAuthModalMode] = useState(null);
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    instagram: '',
    tiktok: ''
  });
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminSubView, setAdminSubView] = useState('ecosystem');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
      localStorage.setItem(STORAGE_KEYS.allies, JSON.stringify(allies));
      localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(items));
      localStorage.setItem(STORAGE_KEYS.ads, JSON.stringify(ads));
      localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(posts));
      localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
      localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(currentUserId));
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(ordersHistory));
      localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(publicReports));
      localStorage.setItem(STORAGE_KEYS.proRequests, JSON.stringify(proRequests));
    } catch {
      // Ignora errores de cuota
    }
  }, [
    settings,
    allies,
    items,
    ads,
    posts,
    users,
    currentUserId,
    ordersHistory,
    publicReports,
    proRequests
  ]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  };

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) || null,
    [users, currentUserId]
  );

  const linkedVerifiedAlly = useMemo(() => {
    if (!currentUser?.linkedAllyId) return null;
    return allies.find((a) => a.id === currentUser.linkedAllyId) || null;
  }, [currentUser, allies]);

  const activeVerticalObj = useMemo(
    () => VERTICALS.find((v) => v.id === selectedVertical) || null,
    [selectedVertical]
  );

  const activeAds = useMemo(() => ads.filter((a) => a.active !== false), [ads]);
  const launchAd = useMemo(
    () => activeAds.find((a) => a.isLaunch && a.launchNote),
    [activeAds]
  );

  const getUnitPrice = (item) => {
    const base = Number(item.price || 0);
    if (priceRole === 'dealer') {
      const disc = Number(item.dealerDiscountPercent || 20) / 100;
      return Math.max(0.5, base * (1 - disc));
    }
    const promo = Number(item.consumerPromoPercent || 0) / 100;
    return Math.max(0.5, base * (1 - promo));
  };

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (selectedVertical !== 'all' && item.verticalId !== selectedVertical) {
        return false;
      }
      if (
        selectedVertical !== 'all' &&
        selectedSubcategory !== 'all' &&
        selectedSubcategory !== 'Mapa y locales' &&
        selectedSubcategory !== 'A dónde ir' &&
        item.subcategory !== selectedSubcategory
      ) {
        return false;
      }
      if (selectedAllyFilter !== 'all' && item.allyId !== selectedAllyFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const allyName =
          allies.find((a) => a.id === item.allyId)?.brandName?.toLowerCase() || '';
        return (
          item.name.toLowerCase().includes(q) ||
          (item.spec || '').toLowerCase().includes(q) ||
          (item.subcategory || '').toLowerCase().includes(q) ||
          allyName.includes(q)
        );
      }
      return true;
    });
  }, [items, allies, selectedVertical, selectedSubcategory, selectedAllyFilter, searchQuery]);

  const visibleAllies = useMemo(() => {
    const approvedOnly = allies.filter((a) => a.qualityApproved !== false);
    const byVertical =
      selectedVertical === 'all'
        ? approvedOnly
        : approvedOnly.filter((a) => a.verticalId === selectedVertical);

    if (
      selectedVertical !== 'all' &&
      selectedSubcategory !== 'all' &&
      selectedSubcategory !== 'Mapa y locales' &&
      selectedSubcategory !== 'A dónde ir'
    ) {
      const exactSub = byVertical.filter((a) => a.subcategory === selectedSubcategory);
      return exactSub.length > 0 ? exactSub : byVertical;
    }
    return byVertical;
  }, [allies, selectedVertical, selectedSubcategory]);

  const addToCart = (item, qty = 1) => {
    if (Number(item.stock || 0) <= 0) {
      showToast('Sin stock disponible', 'error');
      return;
    }
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        const nextQty = Math.min(Number(item.stock), existing.qty + qty);
        return prev.map((c) =>
          c.item.id === item.id ? { ...c, qty: nextQty } : c
        );
      }
      return [...prev, { item, qty: Math.min(Number(item.stock), qty) }];
    });
    showToast(`Agregado: ${item.name}`);
  };

  const updateCartQty = (itemId, delta) => {
    setCart((prev) =>
      prev
        .map((c) => {
          if (c.item.id !== itemId) return c;
          const next = c.qty + delta;
          if (next <= 0) return null;
          return { ...c, qty: Math.min(Number(c.item.stock || 99), next) };
        })
        .filter(Boolean)
    );
  };

  const cartTotals = useMemo(() => {
    let subtotal = 0;
    let buyerPoints = 0;
    let sellerPoints = 0;
    for (const row of cart) {
      const unit = getUnitPrice(row.item);
      subtotal += unit * row.qty;
      const bPts =
        Number(row.item.buyerPoints) ||
        Math.max(10, Math.round(unit * row.qty * (settings.pointsPerDollar || 5)));
      const sPts =
        Number(row.item.sellerPoints) || Math.max(10, Math.round(bPts * 0.45));
      buyerPoints += bPts * row.qty;
      sellerPoints += sPts * row.qty;
    }
    return {
      subtotal,
      totalBs: subtotal * Number(settings.exchangeRateBs || 52),
      buyerPoints,
      sellerPoints
    };
  }, [cart, priceRole, settings]);

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const firstAllyId = cart[0]?.item?.allyId;
    const allyObj = allies.find((a) => a.id === firstAllyId);
    const orderId = `APX-${Math.floor(100000 + Math.random() * 899999)}`;
    const summaryText = cart.map((c) => `${c.qty}x ${c.item.name}`).join(', ');

    const newOrder = {
      id: orderId,
      userId: currentUser?.id || 'guest',
      customerName: currentUser?.name || 'Cliente APEX',
      customerPhone: customerPhone.trim() || 'No indicado',
      allyId: allyObj?.id || null,
      allyName: allyObj?.brandName || 'Ecosistema APEX',
      itemsSummary: summaryText,
      total: cartTotals.subtotal,
      totalBs: cartTotals.totalBs,
      buyerPoints: cartTotals.buyerPoints,
      sellerPoints: cartTotals.sellerPoints,
      paymentMethod,
      paymentRef: paymentRef.trim() || 'Por confirmar',
      notes: customerNotes.trim(),
      createdAt: new Date().toLocaleString('es-VE')
    };

    setOrdersHistory((prev) => [newOrder, ...prev]);

    setItems((prev) =>
      prev.map((it) => {
        const bought = cart.find((c) => c.item.id === it.id);
        if (!bought) return it;
        return { ...it, stock: Math.max(0, Number(it.stock || 0) - bought.qty) };
      })
    );

    if (currentUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id
            ? { ...u, points: Number(u.points || 0) + cartTotals.buyerPoints }
            : u
        )
      );
    }

    if (allyObj) {
      setAllies((prev) =>
        prev.map((a) =>
          a.id === allyObj.id
            ? {
                ...a,
                pointsEarnedByAlly:
                  Number(a.pointsEarnedByAlly || 0) + cartTotals.sellerPoints
              }
            : a
        )
      );
    }

    const waText = encodeURIComponent(
      `Hola ${settings.brandName}, confirmo pedido *${orderId}* (${selectedCity.name}):\n` +
        `• Aliado: ${newOrder.allyName}\n` +
        `• Detalle: ${summaryText}\n` +
        `• Total: $${cartTotals.subtotal.toFixed(2)} (Bs. ${cartTotals.totalBs.toFixed(2)})\n` +
        `• Pago: ${paymentMethod} | Ref: ${newOrder.paymentRef}`
    );
    window.open(
      `https://wa.me/${settings.whatsappPhone}?text=${waText}`,
      '_blank',
      'noopener,noreferrer'
    );

    setCart([]);
    setPaymentRef('');
    setCustomerNotes('');
    showToast(`Pedido ${orderId} confirmado (+${cartTotals.buyerPoints} pts)`);
    setActiveTab('social');
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = authForm.email.trim().toLowerCase();
    if (!cleanEmail) return;

    if (authModalMode === 'login') {
      const found = users.find((u) => u.email.toLowerCase() === cleanEmail);
      if (!found) {
        showToast('Correo no registrado', 'error');
        return;
      }
      setCurrentUserId(found.id);
      setAuthModalMode(null);
      showToast(`Hola, ${found.name}`);
      return;
    }

    const cleanName = (authForm.name.trim() || cleanEmail.split('@')[0]).slice(0, 40);
    const cleanHandle = `@${cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 12)}_apex`;

    const newUser = {
      id: `usr-${Date.now()}`,
      name: cleanName,
      handle: cleanHandle,
      email: cleanEmail,
      role: 'consumer',
      points: 50,
      ecoPoints: 0,
      referralCode: `${cleanName.replace(/[^A-Z0-9]/gi, '').toUpperCase().slice(0, 6) || 'APEX'}-${Math.floor(
        100 + Math.random() * 899
      )}`,
      socialLinks: {
        instagram: authForm.instagram.trim(),
        tiktok: authForm.tiktok.trim(),
        youtube: ''
      },
      policy: {
        active: false,
        pets: []
      },
      linkedAllyId: null,
      currentMileage: null,
      following: [],
      followers: []
    };

    setUsers((prev) => [newUser, ...prev]);
    setCurrentUserId(newUser.id);
    setAuthModalMode(null);
    setAuthForm({ name: '', email: '', instagram: '', tiktok: '' });
    showToast('Perfil Consumidor y QR único creados (+50 pts)');
  };

  const handleRequestVerification = (e) => {
    e.preventDefault();
    if (!currentUser) return;
    if (!verifyRequestForm.businessOrSpecialtyName.trim()) return;

    const req = {
      id: `REQ-${Math.floor(1000 + Math.random() * 8999)}`,
      userId: currentUser.id,
      userName: currentUser.name,
      city: `${selectedCity.name}, ${selectedCity.state}`,
      ...verifyRequestForm,
      status: 'pending_interview',
      createdAt: new Date().toLocaleString('es-VE')
    };

    setProRequests((prev) => [req, ...prev]);
    setVerifyRequestForm({
      profileKind: 'professional',
      businessOrSpecialtyName: '',
      verticalId: 'hogar',
      subcategory: 'Técnicos y afiliados',
      toolsAndEpp: '',
      trainingAndExperience: '',
      apexSuppliersCommitment: ''
    });
    showToast(`Solicitud ${req.id} enviada al Equipo de Calidad Total APEX`);
  };

  const handleApproveProRequest = (req) => {
    const newAllyId = `ally-${Date.now()}`;
    const newAlly = {
      id: newAllyId,
      handle: `@${req.businessOrSpecialtyName
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '')
        .slice(0, 14)}`,
      brandName: req.businessOrSpecialtyName,
      profileKind: req.profileKind,
      verticalId: req.verticalId,
      subcategory: req.subcategory,
      specialtyRole:
        req.profileKind === 'professional'
          ? 'Profesional Independiente Verificado APEX'
          : 'Tienda / Comercio Certificado APEX',
      city: req.city,
      bio: `${req.trainingAndExperience}. Herramientas y EPP verificados: ${req.toolsAndEpp}.`,
      logoUrl:
        'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=400&q=80',
      bannerUrl:
        'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1000&q=80',
      phone: '+58 414-0000000',
      email: 'verificado@apex.com',
      status: 'approved',
      qualityApproved: true,
      b2bSuppliers: [req.apexSuppliersCommitment || 'Seguridad Industrial APEX'],
      b2bServicesOffered: req.trainingAndExperience,
      ecoRecyclingEnabled: true,
      qualityAudit: {
        interview: true,
        technical: true,
        warranty: true,
        seal: true,
        auditorNote: `Auditado y aprobado: ${req.toolsAndEpp}`
      },
      pointsEarnedByAlly: 100,
      followers: []
    };

    setAllies((prev) => [newAlly, ...prev]);
    setUsers((prev) =>
      prev.map((u) => (u.id === req.userId ? { ...u, linkedAllyId: newAllyId } : u))
    );
    setProRequests((prev) =>
      prev.map((r) => (r.id === req.id ? { ...r, status: 'approved' } : r))
    );
    showToast(`Perfil Verificado aprobado para ${req.businessOrSpecialtyName}`);
  };

  const handleToggleFollow = ({ id, label }) => {
    if (!currentUser) return;
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        const list = u.following || [];
        const exists = list.includes(id);
        showToast(exists ? `Dejaste de seguir a ${label}` : `Siguiendo a ${label}`);
        return {
          ...u,
          following: exists ? list.filter((x) => x !== id) : [...list, id]
        };
      })
    );
  };

  const handleCreateVerifiedPost = (payload) => {
    if (!currentUser) return;
    setPosts((prev) => [
      {
        id: `post-${Date.now()}`,
        userId: currentUser.id,
        userName: currentUser.name,
        userHandle: currentUser.handle || '@miembro_apex',
        likes: [],
        baseLikes: 0,
        createdAt: 'Justo ahora',
        ...payload
      },
      ...prev
    ]);
  };

  const handleToggleLikePost = (postId) => {
    if (!currentUser) {
      setAuthModalMode('login');
      return;
    }
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const likes = p.likes || [];
        const liked = likes.includes(currentUser.id);
        return {
          ...p,
          likes: liked ? likes.filter((id) => id !== currentUser.id) : [...likes, currentUser.id]
        };
      })
    );
  };

  const handleUpdateMileage = (km) => {
    if (!currentUser || !km) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, currentMileage: km } : u))
    );
    showToast(`Kilometraje: ${Number(km).toLocaleString()} km`);
  };

  const handleRegisterRecycling = () => {
    if (!currentUser) {
      setAuthModalMode('login');
      return;
    }
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              points: Number(u.points || 0) + 30,
              ecoPoints: Number(u.ecoPoints || 0) + 30
            }
          : u
      )
    );
    showToast('Entrega en Contenedor / Punto Ecológico APEX registrada (+30 pts)');
  };

  const handleRatePlaceForPoints = ({ targetName, stars }) => {
    if (!currentUser) {
      setAuthModalMode('login');
      return;
    }
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id ? { ...u, points: Number(u.points || 0) + 25 } : u
      )
    );
    showToast(`Calificaste a ${targetName} (${stars}★) • +25 pts acreditados`);
  };

  const handleSaveAlly = (allyData) => {
    setAllies((prev) => {
      const exists = prev.some((a) => a.id === allyData.id);
      if (exists) {
        return prev.map((a) => (a.id === allyData.id ? { ...a, ...allyData } : a));
      }
      return [{ ...allyData, pointsEarnedByAlly: 0, followers: [] }, ...prev];
    });
  };

  const handleToggleAuditStage = (allyId, stageKey) => {
    setAllies((prev) =>
      prev.map((a) => {
        if (a.id !== allyId) return a;
        const audit = { ...(a.qualityAudit || {}), [stageKey]: !a.qualityAudit?.[stageKey] };
        const allApproved =
          Boolean(audit.interview) &&
          Boolean(audit.technical) &&
          Boolean(audit.warranty) &&
          Boolean(audit.seal);
        return {
          ...a,
          qualityAudit: audit,
          qualityApproved: allApproved,
          status: allApproved ? 'approved' : 'pending'
        };
      })
    );
  };

  const handleSaveItem = (itemData) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.id === itemData.id);
      if (exists) {
        return prev.map((i) => (i.id === itemData.id ? itemData : i));
      }
      return [itemData, ...prev];
    });
  };

  const selectVerticalFromDrawer = (verticalId, sub = 'all') => {
    const verticalObj = VERTICALS.find((v) => v.id === verticalId);
    setSelectedVertical(verticalId);
    setSelectedSubcategory(sub);
    setSelectedAllyFilter('all');
    setCategoryMenuOpen(false);

    if (verticalId === 'turismo' || sub === 'A dónde ir' || sub === 'Mapa y locales') {
      setActiveTab('where');
      showToast(verticalObj ? `Abriendo ${verticalObj.name}` : 'Abriendo A dónde ir');
      return;
    }

    setActiveTab('catalog');
    if (verticalObj) {
      showToast(`${verticalObj.name}`);
    } else {
      showToast('Mostrando las 20 categorías');
    }
  };

  const detailPhotos = useMemo(() => {
    if (!detailItem) return [];
    return Array.isArray(detailItem.images) && detailItem.images.length > 0
      ? detailItem.images
      : ['https://images.unsplash.com/photo-1635437536607-b8572f443763?auto=format&fit=crop&w=800&q=80'];
  }, [detailItem]);

  if (showSplash) {
    return (
      <div
        onClick={() => setShowSplash(false)}
        className="min-h-screen bg-[#09090B] text-white flex flex-col items-center justify-center p-6 cursor-pointer select-none"
      >
        <div className="flex flex-col items-center gap-4">
          <ApexOrangeLogo size="xl" />
          <div className="text-center">
            <span className="text-3xl font-black tracking-tight text-white block">
              {settings.brandName}
            </span>
            <span className="text-xs font-bold text-orange-400 block mt-1">
              Calidad Total • Venezuela
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 pb-28 antialiased">
      {toast && (
        <div
          className={`fixed top-4 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-2xl text-xs font-extrabold shadow-2xl border backdrop-blur-md transition-all ${
            toast.type === 'error'
              ? 'bg-red-950/90 border-red-500/40 text-red-200'
              : 'bg-zinc-900/90 border-orange-500/40 text-white'
          }`}
        >
          {toast.message}
        </div>
      )}

      {launchAd && (
        <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 text-zinc-950 px-4 py-1.5 text-center text-[11px] font-black tracking-wide">
          {launchAd.launchNote}
        </div>
      )}

      <header className="sticky top-0 z-30 bg-[#09090B]/85 backdrop-blur-xl border-b border-zinc-800/70">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div
            onClick={() => {
              setActiveTab('catalog');
              setSelectedVertical('all');
              setSelectedSubcategory('all');
              setSelectedAllyFilter('all');
            }}
            className="cursor-pointer flex items-center gap-2.5"
          >
            <ApexOrangeLogo />
            <div>
              <span className="text-base font-black tracking-tight text-white leading-none block">
                {settings.brandName}
              </span>
              <span className="text-[10px] text-orange-400 font-bold leading-tight block">
                ✓ Calidad Total
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <select
              value={selectedCity.id}
              onChange={(e) => {
                const found = VENEZUELA_CITIES.find((c) => c.id === e.target.value);
                if (found) setSelectedCity(found);
              }}
              className="bg-[#131317] border border-zinc-800 rounded-xl px-2 py-1.5 text-[11px] font-bold text-zinc-200 outline-none max-w-[115px] truncate"
              title="Ciudad en Venezuela"
            >
              {VENEZUELA_CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <a
              href={`https://wa.me/${settings.whatsappPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#131317] border border-zinc-800 text-emerald-400"
              title="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <button
              onClick={() => setActiveTab('cart')}
              className="relative p-2 rounded-xl bg-[#131317] border border-zinc-800 text-white"
              title="Pedido"
            >
              <ShoppingBag className="w-4 h-4 text-orange-400" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-orange-500 text-white text-[10px] font-black flex items-center justify-center shadow">
                  {cart.reduce((acc, c) => acc + c.qty, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 pt-4 space-y-4">
        {activeTab === 'catalog' && (
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar tiendas, médicos, técnicos..."
                  className="w-full bg-[#131317] border border-zinc-800/90 rounded-2xl pl-9 pr-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 outline-none focus:border-orange-500/70 transition"
                />
              </div>

              <button
                onClick={() =>
                  setPriceRole((r) => (r === 'consumer' ? 'dealer' : 'consumer'))
                }
                className={`px-3 py-2.5 rounded-2xl text-[11px] font-extrabold border shrink-0 transition ${
                  priceRole === 'dealer'
                    ? 'bg-amber-400 border-amber-400 text-zinc-950'
                    : 'bg-[#131317] border-zinc-800/90 text-zinc-200'
                }`}
              >
                {priceRole === 'dealer' ? 'Aliado B2B' : 'Particular'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setActiveTab('where')}
                className="p-3 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/10 border border-orange-500/40 text-left flex items-center gap-2.5 transition active:scale-[0.99]"
              >
                <Compass className="w-5 h-5 text-orange-400 shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs font-black text-white block truncate">
                    ¿A dónde ir hoy?
                  </span>
                  <span className="text-[10px] text-orange-300 block truncate">
                    {selectedCity.name} + Mapa
                  </span>
                </div>
              </button>

              <button
                onClick={handleRegisterRecycling}
                className="p-3 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-green-500/10 border border-emerald-500/40 text-left flex items-center gap-2.5 transition active:scale-[0.99]"
              >
                <Recycle className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs font-black text-white block truncate">
                    Reciclar (+30 pts)
                  </span>
                  <span className="text-[10px] text-emerald-300 block truncate">
                    Contenedores APEX
                  </span>
                </div>
              </button>
            </div>

            {activeVerticalObj && (
              <div className="bg-[#131317] border border-orange-500/30 rounded-3xl p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase text-orange-400 block">
                      Sección activa • Entrelazada B2B/B2C
                    </span>
                    <h2 className="text-sm font-black text-white">
                      {activeVerticalObj.name}
                    </h2>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedVertical('all');
                      setSelectedSubcategory('all');
                      setSelectedAllyFilter('all');
                    }}
                    className="text-[11px] font-extrabold text-white bg-orange-500/20 px-3 py-1 rounded-xl shrink-0"
                  >
                    Ver todo
                  </button>
                </div>

                {activeVerticalObj.subcategories?.length > 0 && (
                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                    <button
                      onClick={() => setSelectedSubcategory('all')}
                      className={`px-3 py-1 rounded-xl text-[11px] font-extrabold whitespace-nowrap border ${
                        selectedSubcategory === 'all'
                          ? 'bg-orange-500 border-orange-500 text-white'
                          : 'bg-[#09090B] border-zinc-800 text-zinc-300'
                      }`}
                    >
                      Todo
                    </button>
                    {activeVerticalObj.subcategories.map((sub) => (
                      <button
                        key={sub}
                        onClick={() => {
                          if (sub === 'Mapa y locales' || sub === 'A dónde ir') {
                            setActiveTab('where');
                          } else {
                            setSelectedSubcategory(sub);
                          }
                        }}
                        className={`px-3 py-1 rounded-xl text-[11px] font-extrabold whitespace-nowrap border ${
                          selectedSubcategory === sub
                            ? 'bg-orange-500 border-orange-500 text-white'
                            : 'bg-[#09090B] border-zinc-800 text-zinc-300'
                        }`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                  Tiendas y Profesionales Verificados ({visibleAllies.length})
                </span>
                {selectedAllyFilter !== 'all' && (
                  <button
                    onClick={() => setSelectedAllyFilter('all')}
                    className="text-[10px] font-bold text-orange-400 underline"
                  >
                    Todos
                  </button>
                )}
              </div>

              {visibleAllies.length === 0 ? (
                <div className="bg-[#131317] border border-zinc-800/90 rounded-2xl p-3.5 text-[11px] text-zinc-400 flex items-center justify-between gap-2">
                  <span>Sin perfiles aprobados aún en esta subsección.</span>
                  <button
                    onClick={() => setActiveTab('admin')}
                    className="px-3 py-1 rounded-xl bg-orange-500 text-white font-extrabold shrink-0"
                  >
                    + Crear en Admin
                  </button>
                </div>
              ) : (
                <div className="flex gap-2.5 overflow-x-auto pb-1">
                  {visibleAllies.map((ally) => {
                    const active = selectedAllyFilter === ally.id;
                    return (
                      <button
                        key={ally.id}
                        onClick={() =>
                          setSelectedAllyFilter(active ? 'all' : ally.id)
                        }
                        className={`min-w-[235px] p-3 rounded-2xl border text-left transition space-y-1 ${
                          active
                            ? 'bg-orange-500/20 border-orange-500 text-white'
                            : 'bg-[#131317] border-zinc-800/90 text-zinc-200 hover:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-extrabold truncate">
                            {ally.brandName}
                          </span>
                          <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 shrink-0">
                            ✓ Calidad Total
                          </span>
                        </div>
                        <span className="text-[10px] text-orange-300 font-semibold block truncate">
                          {ally.subcategory} • {ally.city}
                        </span>
                        {ally.b2bSuppliers?.length > 0 && (
                          <span className="text-[9px] text-zinc-400 flex items-center gap-1 truncate">
                            <Link2 className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                            <span>Respaldado con: {ally.b2bSuppliers[0]}</span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="space-y-3">
              {filteredItems.map((item) => {
                const ally = allies.find((a) => a.id === item.allyId);
                const unitPrice = getUnitPrice(item);
                const photoCount = Array.isArray(item.images) ? item.images.length : 1;
                const coverImg =
                  item.images?.[0] ||
                  'https://images.unsplash.com/photo-1635437536607-b8572f443763?auto=format&fit=crop&w=800&q=80';

                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      setDetailItem(item);
                      setDetailPhotoIdx(0);
                    }}
                    className="bg-[#131317] border border-zinc-800/90 hover:border-orange-500/40 rounded-3xl p-3 flex gap-3.5 cursor-pointer transition active:scale-[0.99]"
                  >
                    <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-zinc-900 shrink-0">
                      <img
                        src={coverImg}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      {photoCount > 1 && (
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-black/75 text-[9px] font-bold text-white">
                          {photoCount} fotos
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                      <div>
                        <span className="text-[10px] font-extrabold text-orange-400 block truncate">
                          {ally?.brandName || 'APEX'} • {item.subcategory}
                        </span>
                        <h3 className="text-xs font-extrabold text-white line-clamp-1 mt-0.5">
                          {item.name}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div>
                          <span className="text-sm font-black text-white">
                            ${unitPrice.toFixed(2)}
                          </span>
                          <span className="text-[10px] text-amber-400 font-bold ml-2">
                            +{item.buyerPoints || Math.round(unitPrice * 5)} pts
                          </span>
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(item, 1);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-[11px] font-extrabold transition"
                        >
                          + Pedir
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'where' && (
          <div className="space-y-4">
            <ApexDiscoveryMap
              allies={allies}
              onSaveAlly={handleSaveAlly}
              selectedCity={selectedCity}
              onToast={showToast}
            />

            {tourismAiDest && (
              <div className="bg-gradient-to-br from-emerald-950/80 to-[#131317] border border-emerald-500/40 rounded-3xl p-4 space-y-2.5 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                    <strong className="text-white">
                      Asistente IA de Turismo APEX • {tourismAiDest.title}
                    </strong>
                  </div>
                  <button
                    onClick={() => setTourismAiDest(null)}
                    className="text-zinc-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-[11px] text-zinc-300 leading-relaxed">
                  Hemos conectado este destino con la categoría <strong>Turismo</strong>.
                  Paquetes con respaldo APEX disponibles:{' '}
                  {(tourismAiDest.agencyPackages || [])
                    .map((p) => `${p.agency}: ${p.title} (${p.price} — ${p.promo})`)
                    .join(' | ')}
                </p>
                <div className="flex gap-2">
                  <a
                    href={`https://wa.me/${settings.whatsappPhone}?text=${encodeURIComponent(
                      `Hola IA Turismo APEX, quiero cotizar el paquete de agencia para: ${tourismAiDest.title} saliendo desde ${selectedCity.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-black text-[11px]"
                  >
                    Cotizar paquete con IA / Agencia
                  </a>
                </div>
              </div>
            )}

            <WhereToGoView
              selectedCity={selectedCity}
              onSelectCity={setSelectedCity}
              destinations={INITIAL_DESTINATIONS}
              allies={allies}
              onGoToTourismWithAI={(dest) => {
                setTourismAiDest(dest);
                setSelectedVertical('turismo');
                showToast(`Asistente IA activado para ${dest.title}`);
              }}
              onRatePlaceForPoints={handleRatePlaceForPoints}
            />
          </div>
        )}

        {activeTab === 'social' && (
          <SocialAndTracking
            currentUser={currentUser}
            allUsers={users}
            allies={allies}
            ordersHistory={ordersHistory}
            posts={posts}
            onToggleFollow={handleToggleFollow}
            onCreateVerifiedPost={handleCreateVerifiedPost}
            onToggleLikePost={handleToggleLikePost}
            onUpdateMileage={handleUpdateMileage}
            onOpenAuth={(mode) => setAuthModalMode(mode)}
            onToast={showToast}
          />
        )}

        {activeTab === 'cart' && (
          <div className="space-y-4 text-xs">
            <h2 className="text-base font-black text-white">Tu Pedido Protegido APEX</h2>
            {cart.length === 0 ? (
              <div className="bg-[#131317] border border-zinc-800 rounded-3xl p-6 text-center space-y-3">
                <p className="text-zinc-400">Tu carrito está vacío.</p>
                <button
                  onClick={() => setActiveTab('catalog')}
                  className="px-4 py-2 rounded-xl bg-orange-500 text-white font-extrabold"
                >
                  Ir al catálogo
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  {cart.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="bg-[#131317] border border-zinc-800 rounded-2xl p-3 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <h4 className="font-bold text-white truncate">{item.name}</h4>
                        <p className="text-[11px] text-zinc-400">
                          ${(getUnitPrice(item) * qty).toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateCartQty(item.id, -1)}
                          className="p-1.5 rounded-lg bg-[#09090B] text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center font-black">{qty}</span>
                        <button
                          onClick={() => updateCartQty(item.id, 1)}
                          className="p-1.5 rounded-lg bg-[#09090B] text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => updateCartQty(item.id, -qty)}
                          className="p-1.5 rounded-lg bg-[#09090B] text-red-400"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-[#131317] border border-zinc-800 rounded-3xl p-4 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Total USD</span>
                    <span className="font-black text-white">
                      ${cartTotals.subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Total Bs.</span>
                    <span className="font-bold text-emerald-400">
                      Bs. {cartTotals.totalBs.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 border-t border-zinc-800 text-[11px]">
                    <span className="text-amber-400 font-bold">
                      +{cartTotals.buyerPoints} pts comprador
                    </span>
                    <span className="text-emerald-400 font-bold">
                      +{cartTotals.sellerPoints} pts aliado
                    </span>
                  </div>
                </div>

                <form
                  onSubmit={handleConfirmOrder}
                  className="bg-[#131317] border border-zinc-800 rounded-3xl p-4 space-y-2.5"
                >
                  <input
                    type="text"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Teléfono de contacto *"
                    className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                  />
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                  >
                    <option value="Pago Móvil">Pago Móvil</option>
                    <option value="Transferencia">Transferencia</option>
                    <option value="Efectivo">Efectivo</option>
                  </select>
                  <input
                    type="text"
                    value={paymentRef}
                    onChange={(e) => setPaymentRef(e.target.value)}
                    placeholder="Referencia (opcional)"
                    className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                  />
                  <input
                    type="text"
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    placeholder="Nota de entrega (opcional)"
                    className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-2xl bg-emerald-500 text-zinc-950 font-black"
                  >
                    Confirmar Pedido
                  </button>
                </form>
              </>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="space-y-4 text-xs">
            {!currentUser ? (
              <div className="bg-[#131317] border border-zinc-800 rounded-3xl p-6 text-center space-y-3">
                <User className="w-8 h-8 text-orange-400 mx-auto" />
                <h2 className="text-base font-black text-white">Doble Perfil APEX</h2>
                <p className="text-[11px] text-zinc-400">
                  Crea tu Perfil Consumidor con QR único y redes sociales, o solicita tu
                  Perfil Verificado como Tienda o Profesional Independiente.
                </p>
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => setAuthModalMode('register')}
                    className="px-4 py-2 rounded-xl bg-orange-500 text-white font-extrabold"
                  >
                    Crear Cuenta
                  </button>
                  <button
                    onClick={() => setAuthModalMode('login')}
                    className="px-4 py-2 rounded-xl bg-zinc-800 text-white font-extrabold"
                  >
                    Entrar
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2 bg-[#131317] border border-zinc-800 p-1.5 rounded-2xl">
                  <button
                    onClick={() => setActiveProfileMode('consumer')}
                    className={`py-2 rounded-xl font-extrabold flex items-center justify-center gap-1.5 ${
                      activeProfileMode === 'consumer'
                        ? 'bg-orange-500 text-white'
                        : 'text-zinc-400'
                    }`}
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Perfil Consumidor</span>
                  </button>
                  <button
                    onClick={() => setActiveProfileMode('verified')}
                    className={`py-2 rounded-xl font-extrabold flex items-center justify-center gap-1.5 ${
                      activeProfileMode === 'verified'
                        ? 'bg-emerald-500 text-zinc-950'
                        : 'text-zinc-400'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>
                      {linkedVerifiedAlly ? 'Perfil Verificado' : 'Solicitar Sello'}
                    </span>
                  </button>
                </div>

                {activeProfileMode === 'consumer' ? (
                  <div className="bg-[#131317] border border-zinc-800 rounded-3xl p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase text-orange-400">
                          Consumidor Protegido APEX
                        </span>
                        <h2 className="text-base font-black text-white">{currentUser.name}</h2>
                        <p className="text-zinc-400">{currentUser.handle}</p>
                      </div>
                      <button
                        onClick={() => setCurrentUserId(null)}
                        className="p-2 rounded-xl bg-[#09090B] text-zinc-400"
                      >
                        <LogOut className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-[#09090B] border border-zinc-800 rounded-2xl p-3">
                        <span className="text-[10px] text-zinc-400 block">Puntos Totales</span>
                        <span className="text-lg font-black text-amber-400">
                          {Number(currentUser.points || 0)} pts
                        </span>
                      </div>
                      <div className="bg-[#09090B] border border-zinc-800 rounded-2xl p-3">
                        <span className="text-[10px] text-zinc-400 block">Puntos Ecología</span>
                        <span className="text-lg font-black text-emerald-400">
                          {Number(currentUser.ecoPoints || 0)} pts
                        </span>
                      </div>
                    </div>

                    <div className="bg-[#09090B] border border-zinc-800 rounded-2xl p-3 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-extrabold uppercase text-emerald-400 block">
                            Póliza Opcional APEX
                          </span>
                          <strong className="text-white text-xs block">
                            Médica, Ambulancia, Grúa y Veterinaria
                          </strong>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const nextActive = !currentUser.policy?.active;
                            setUsers((prev) =>
                              prev.map((u) =>
                                u.id === currentUser.id
                                  ? {
                                      ...u,
                                      policy: {
                                        active: nextActive,
                                        pets: u.policy?.pets || []
                                      }
                                    }
                                  : u
                              )
                            );
                            showToast(
                              nextActive
                                ? 'Póliza APEX activada'
                                : 'Póliza APEX desactivada'
                            );
                          }}
                          className={`px-3 py-1.5 rounded-xl font-black text-[11px] shrink-0 ${
                            currentUser.policy?.active
                              ? 'bg-emerald-500 text-zinc-950'
                              : 'bg-zinc-800 text-zinc-200'
                          }`}
                        >
                          {currentUser.policy?.active ? 'Póliza Activa ✓' : 'Póliza'}
                        </button>
                      </div>

                      {currentUser.policy?.active && (
                        <div className="space-y-2 pt-1 border-t border-zinc-800/80">
                          <span className="text-[10px] text-zinc-400 block">
                            Mascotas registradas en tu póliza (cubiertas en veterinaria de emergencia):
                          </span>

                          {(currentUser.policy?.pets || []).map((pet) => (
                            <div
                              key={pet.id}
                              className="flex items-center justify-between bg-[#131317] border border-zinc-800 rounded-xl px-2.5 py-1.5 text-[11px]"
                            >
                              <span className="text-white font-semibold">
                                {pet.name} • {pet.species}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setUsers((prev) =>
                                    prev.map((u) =>
                                      u.id === currentUser.id
                                        ? {
                                            ...u,
                                            policy: {
                                              ...u.policy,
                                              pets: (u.policy?.pets || []).filter(
                                                (p) => p.id !== pet.id
                                              )
                                            }
                                          }
                                        : u
                                    )
                                  )
                                }
                                className="text-red-400 text-[10px] font-bold"
                              >
                                Quitar
                              </button>
                            </div>
                          ))}

                          <div className="grid grid-cols-2 gap-1.5">
                            <input
                              type="text"
                              value={petNameInput}
                              onChange={(e) => setPetNameInput(e.target.value)}
                              placeholder="Nombre mascota"
                              className="bg-[#131317] border border-zinc-800 rounded-xl px-2.5 py-1.5 text-white outline-none"
                            />
                            <input
                              type="text"
                              value={petSpeciesInput}
                              onChange={(e) => setPetSpeciesInput(e.target.value)}
                              placeholder="Perro / Gato / Raza"
                              className="bg-[#131317] border border-zinc-800 rounded-xl px-2.5 py-1.5 text-white outline-none"
                            />
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              const cleanPetName = petNameInput.trim();
                              if (!cleanPetName) {
                                showToast('Escribe el nombre de la mascota', 'error');
                                return;
                              }
                              const newPet = {
                                id: `pet-${Date.now()}`,
                                name: cleanPetName,
                                species: petSpeciesInput.trim() || 'Mascota doméstica',
                                breed: ''
                              };
                              setUsers((prev) =>
                                prev.map((u) =>
                                  u.id === currentUser.id
                                    ? {
                                        ...u,
                                        policy: {
                                          active: true,
                                          pets: [...(u.policy?.pets || []), newPet]
                                        }
                                      }
                                    : u
                                )
                              );
                              setPetNameInput('');
                              setPetSpeciesInput('');
                              showToast(`${cleanPetName} registrada en tu Póliza APEX`);
                            }}
                            className="w-full py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 font-extrabold text-[11px]"
                          >
                            + Registrar mascota en póliza
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="bg-[#09090B] border border-zinc-800 rounded-2xl p-3 space-y-2">
                      <span className="text-[10px] font-extrabold uppercase text-zinc-400 block">
                        Redes Sociales en tu QR Único APEX
                      </span>
                      <input
                        type="text"
                        value={currentUser.socialLinks?.instagram || ''}
                        onChange={(e) =>
                          setUsers((prev) =>
                            prev.map((u) =>
                              u.id === currentUser.id
                                ? {
                                    ...u,
                                    socialLinks: {
                                      ...(u.socialLinks || {}),
                                      instagram: e.target.value
                                    }
                                  }
                                : u
                            )
                          )
                        }
                        placeholder="Instagram (@usuario o enlace)"
                        className="w-full bg-[#131317] border border-zinc-800 rounded-xl px-3 py-1.5 text-white outline-none"
                      />
                      <input
                        type="text"
                        value={currentUser.socialLinks?.tiktok || ''}
                        onChange={(e) =>
                          setUsers((prev) =>
                            prev.map((u) =>
                              u.id === currentUser.id
                                ? {
                                    ...u,
                                    socialLinks: {
                                      ...(u.socialLinks || {}),
                                      tiktok: e.target.value
                                    }
                                  }
                                : u
                            )
                          )
                        }
                        placeholder="TikTok / YouTube / X"
                        className="w-full bg-[#131317] border border-zinc-800 rounded-xl px-3 py-1.5 text-white outline-none"
                      />
                      <button
                        onClick={() => setActiveTab('social')}
                        className="w-full py-2 rounded-xl bg-orange-500/20 text-orange-300 font-extrabold text-[11px]"
                      >
                        Ver mi Tarjeta QR con Redes →
                      </button>
                    </div>
                  </div>
                ) : linkedVerifiedAlly ? (
                  <div className="bg-[#131317] border border-emerald-500/40 rounded-3xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                        ✓ PERFIL VERIFICADO POR CALIDAD TOTAL APEX
                      </span>
                      <Award className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-base font-black text-white">
                        {linkedVerifiedAlly.brandName}
                      </h3>
                      <p className="text-[11px] text-orange-300 font-bold">
                        {linkedVerifiedAlly.specialtyRole} • {linkedVerifiedAlly.city}
                      </p>
                    </div>
                    <p className="text-[11px] text-zinc-300">{linkedVerifiedAlly.bio}</p>
                    <div className="bg-[#09090B] border border-zinc-800 rounded-2xl p-3 space-y-1 text-[11px]">
                      <span className="text-zinc-400 block">
                        Puntos acumulados por ventas/servicios:
                      </span>
                      <strong className="text-amber-400 text-base">
                        {linkedVerifiedAlly.pointsEarnedByAlly || 0} pts corporativos
                      </strong>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleRequestVerification}
                    className="bg-[#131317] border border-zinc-800 rounded-3xl p-4 space-y-3"
                  >
                    <div>
                      <span className="text-[10px] font-extrabold uppercase text-emerald-400 block">
                        Auditoría de Calidad Total APEX
                      </span>
                      <h3 className="text-sm font-black text-white mt-0.5">
                        Solicitar Perfil Profesional o Tienda Verificada
                      </h3>
                      <p className="text-[11px] text-zinc-400 mt-1">
                        Para prestar servicios o afiliar tu tienda, nuestro equipo verificará
                        tus herramientas, EPP, capacitación y abastecimiento dentro de la red
                        APEX.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setVerifyRequestForm({
                            ...verifyRequestForm,
                            profileKind: 'professional'
                          })
                        }
                        className={`p-2.5 rounded-xl border text-left ${
                          verifyRequestForm.profileKind === 'professional'
                            ? 'bg-emerald-500/20 border-emerald-500 text-white'
                            : 'bg-[#09090B] border-zinc-800 text-zinc-400'
                        }`}
                      >
                        <Briefcase className="w-4 h-4 text-emerald-400 mb-1" />
                        <strong className="block text-[11px]">Profesional sin tienda</strong>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setVerifyRequestForm({
                            ...verifyRequestForm,
                            profileKind: 'store'
                          })
                        }
                        className={`p-2.5 rounded-xl border text-left ${
                          verifyRequestForm.profileKind === 'store'
                            ? 'bg-orange-500/20 border-orange-500 text-white'
                            : 'bg-[#09090B] border-zinc-800 text-zinc-400'
                        }`}
                      >
                        <Store className="w-4 h-4 text-orange-400 mb-1" />
                        <strong className="block text-[11px]">Tienda / Establecimiento</strong>
                      </button>
                    </div>

                    <input
                      type="text"
                      required
                      value={verifyRequestForm.businessOrSpecialtyName}
                      onChange={(e) =>
                        setVerifyRequestForm({
                          ...verifyRequestForm,
                          businessOrSpecialtyName: e.target.value
                        })
                      }
                      placeholder="Nombre comercial o especialidad *"
                      className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                    />

                    <select
                      value={verifyRequestForm.verticalId}
                      onChange={(e) => {
                        const v = VERTICALS.find((x) => x.id === e.target.value);
                        setVerifyRequestForm({
                          ...verifyRequestForm,
                          verticalId: e.target.value,
                          subcategory: v?.subcategories?.[0] || ''
                        });
                      }}
                      className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                    >
                      {VERTICALS.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.name}
                        </option>
                      ))}
                    </select>

                    <input
                      type="text"
                      required
                      value={verifyRequestForm.toolsAndEpp}
                      onChange={(e) =>
                        setVerifyRequestForm({
                          ...verifyRequestForm,
                          toolsAndEpp: e.target.value
                        })
                      }
                      placeholder="Herramientas, extintores e indumentaria/EPP que posees *"
                      className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                    />

                    <input
                      type="text"
                      required
                      value={verifyRequestForm.trainingAndExperience}
                      onChange={(e) =>
                        setVerifyRequestForm({
                          ...verifyRequestForm,
                          trainingAndExperience: e.target.value
                        })
                      }
                      placeholder="Capacitación técnica, certificaciones y experiencia *"
                      className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                    />

                    <input
                      type="text"
                      value={verifyRequestForm.apexSuppliersCommitment}
                      onChange={(e) =>
                        setVerifyRequestForm({
                          ...verifyRequestForm,
                          apexSuppliersCommitment: e.target.value
                        })
                      }
                      placeholder="Insumos/repuestos que abastecerás dentro de la red APEX"
                      className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                    />

                    <button
                      type="submit"
                      className="w-full py-3 rounded-2xl bg-emerald-500 text-zinc-950 font-black"
                    >
                      Solicitar Reunión y Verificación APEX
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="space-y-4 text-xs">
            {!adminUnlocked ? (
              <div className="bg-[#131317] border border-zinc-800 rounded-3xl p-6 space-y-3 text-center">
                <ShieldCheck className="w-8 h-8 text-orange-400 mx-auto" />
                <h2 className="text-base font-black text-white">Equipo Calidad Total APEX</h2>
                <input
                  type="password"
                  value={adminPinInput}
                  onChange={(e) => setAdminPinInput(e.target.value)}
                  placeholder="PIN (2026)"
                  className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-center text-white outline-none"
                />
                <button
                  onClick={() => {
                    if (adminPinInput.trim() === String(settings.adminPin || '2026')) {
                      setAdminUnlocked(true);
                      setAdminPinInput('');
                    } else {
                      showToast('PIN incorrecto', 'error');
                    }
                  }}
                  className="w-full py-2.5 rounded-xl bg-orange-500 text-white font-extrabold"
                >
                  Desbloquear
                </button>
              </div>
            ) : (
              <>
                <div className="flex gap-1.5 bg-[#131317] border border-zinc-800 p-1.5 rounded-2xl">
                  <button
                    onClick={() => setAdminSubView('ecosystem')}
                    className={`flex-1 py-2 rounded-xl font-extrabold ${
                      adminSubView === 'ecosystem'
                        ? 'bg-orange-500 text-white'
                        : 'text-zinc-400'
                    }`}
                  >
                    Aliados y Stock
                  </button>
                  <button
                    onClick={() => setAdminSubView('requests')}
                    className={`flex-1 py-2 rounded-xl font-extrabold ${
                      adminSubView === 'requests'
                        ? 'bg-emerald-500 text-zinc-950'
                        : 'text-zinc-400'
                    }`}
                  >
                    Solicitudes ({proRequests.filter((r) => r.status !== 'approved').length})
                  </button>
                  <button
                    onClick={() => setAdminSubView('settings')}
                    className={`flex-1 py-2 rounded-xl font-extrabold ${
                      adminSubView === 'settings'
                        ? 'bg-orange-500 text-white'
                        : 'text-zinc-400'
                    }`}
                  >
                    Ajustes
                  </button>
                </div>

                {adminSubView === 'requests' && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-black text-white">
                      Solicitudes de Verificación (Tiendas y Profesionales)
                    </h3>
                    {proRequests.length === 0 ? (
                      <div className="bg-[#131317] border border-zinc-800 rounded-2xl p-4 text-zinc-400">
                        Aún no hay solicitudes pendientes.
                      </div>
                    ) : (
                      proRequests.map((req) => (
                        <div
                          key={req.id}
                          className="bg-[#131317] border border-zinc-800 rounded-2xl p-3.5 space-y-2"
                        >
                          <div className="flex justify-between items-center">
                            <strong className="text-white">
                              {req.businessOrSpecialtyName}
                            </strong>
                            <span className="text-[10px] font-mono text-amber-400">
                              {req.id}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-400">
                            Solicitante: {req.userName} • {req.city}
                          </p>
                          <p className="text-[11px] text-zinc-300">
                            <strong>Herramientas/EPP:</strong> {req.toolsAndEpp}
                          </p>
                          <p className="text-[11px] text-zinc-300">
                            <strong>Capacitación:</strong> {req.trainingAndExperience}
                          </p>
                          {req.status === 'approved' ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Aprobado y activo
                            </span>
                          ) : (
                            <button
                              onClick={() => handleApproveProRequest(req)}
                              className="w-full py-2 rounded-xl bg-emerald-500 text-zinc-950 font-black"
                            >
                              Aprobar Entrevista, Herramientas y Sello APEX
                            </button>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}

                {adminSubView === 'ecosystem' && (
                  <AdminEcosystemPanel
                    allies={allies}
                    items={items}
                    ads={ads}
                    ordersHistory={ordersHistory}
                    onSaveAlly={handleSaveAlly}
                    onToggleAuditStage={handleToggleAuditStage}
                    onDeleteAlly={(id) =>
                      setAllies((prev) => prev.filter((a) => a.id !== id))
                    }
                    onSaveItem={handleSaveItem}
                    onDeleteItem={(id) =>
                      setItems((prev) => prev.filter((i) => i.id !== id))
                    }
                    onCreateAd={(ad) => setAds((prev) => [ad, ...prev])}
                    onToggleAd={(id) =>
                      setAds((prev) =>
                        prev.map((a) =>
                          a.id === id ? { ...a, active: a.active === false ? true : false } : a
                        )
                      )
                    }
                    onDeleteAd={(id) => setAds((prev) => prev.filter((a) => a.id !== id))}
                    onToast={showToast}
                  />
                )}

                {adminSubView === 'settings' && (
                  <div className="bg-[#131317] border border-zinc-800 rounded-3xl p-4 space-y-3">
                    <div>
                      <label className="text-[10px] text-zinc-400 block mb-1">WhatsApp</label>
                      <input
                        type="text"
                        value={settings.whatsappPhone}
                        onChange={(e) =>
                          setSettings({ ...settings, whatsappPhone: e.target.value })
                        }
                        className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-zinc-400 block mb-1">Tasa Bs.</label>
                      <input
                        type="number"
                        step="0.01"
                        value={settings.exchangeRateBs}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            exchangeRateBs: parseFloat(e.target.value) || 52
                          })
                        }
                        className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                      />
                    </div>
                    <button
                      onClick={() => setAdminUnlocked(false)}
                      className="w-full py-2 rounded-xl bg-zinc-800 text-zinc-200 font-bold"
                    >
                      Bloquear
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>

      {categoryMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#09090B]/95 backdrop-blur-2xl text-white flex flex-col">
          <div className="px-5 py-4 border-b border-zinc-800/80 flex items-center justify-between max-w-md w-full mx-auto">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-400 block">
                Ecosistema Interdependiente APEX
              </span>
              <h2 className="text-base font-black text-white">Explorar Categorías (20)</h2>
            </div>

            <button
              onClick={() => setCategoryMenuOpen(false)}
              className="p-2.5 rounded-2xl bg-[#131317] border border-zinc-800 text-zinc-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5 max-w-md w-full mx-auto space-y-4">
            <button
              onClick={() => selectVerticalFromDrawer('all', 'all')}
              className={`w-full px-4 py-3 rounded-2xl border flex items-center justify-between text-xs font-extrabold ${
                selectedVertical === 'all'
                  ? 'bg-orange-500/15 border-orange-500/50 text-orange-300'
                  : 'bg-[#131317] border-zinc-800/90 text-zinc-300'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <LayoutGrid className="w-4 h-4 text-orange-400" />
                <span>Todas las secciones (20)</span>
              </span>
              <span className="text-[10px] uppercase opacity-75">Ver todo</span>
            </button>

            <div className="grid grid-cols-3 gap-3">
              {VERTICALS.map((v) => {
                const { Icon, iconBg } = getCategoryStyle(v.id);
                const isSelected = selectedVertical === v.id;

                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => selectVerticalFromDrawer(v.id, 'all')}
                    className={`group rounded-3xl p-3 border flex flex-col items-center text-center justify-center gap-2 min-h-[108px] transition active:scale-95 ${
                      isSelected
                        ? 'bg-[#18181F] border-orange-500 shadow-lg'
                        : 'bg-[#131317] border-zinc-800/90 hover:border-zinc-700'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br border flex items-center justify-center transition-transform group-hover:scale-105 ${iconBg}`}
                    >
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </div>
                    <span className="text-[11px] font-extrabold text-white leading-tight line-clamp-2">
                      {v.shortName || v.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {detailItem && (
        <div
          onClick={() => setDetailItem(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#131317] border border-zinc-800 rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto p-4 space-y-3.5 text-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-extrabold text-emerald-400">
                  ✓ Sello Calidad Total APEX
                </span>
                <h3 className="text-sm font-black text-white mt-0.5">{detailItem.name}</h3>
              </div>
              <button
                onClick={() => setDetailItem(null)}
                className="p-1.5 rounded-xl bg-[#09090B] text-zinc-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative h-56 rounded-2xl overflow-hidden bg-zinc-900">
              <img
                src={detailPhotos[detailPhotoIdx] || detailPhotos[0]}
                alt={detailItem.name}
                className="w-full h-full object-cover"
              />
              {detailPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setDetailPhotoIdx((prev) =>
                        prev === 0 ? detailPhotos.length - 1 : prev - 1
                      )
                    }
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/70 text-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDetailPhotoIdx((prev) => (prev + 1) % detailPhotos.length)
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/70 text-white"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
              <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-lg bg-black/75 text-[10px] font-bold">
                {detailPhotoIdx + 1} / {detailPhotos.length}
              </span>
            </div>

            <div className="bg-[#09090B] border border-zinc-800 rounded-2xl p-3 space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-zinc-400">Especificación</span>
                <span className="text-white font-semibold">
                  {detailItem.techSpecs?.gradeOrMaterial || detailItem.spec}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Norma / Respaldo</span>
                <span className="text-emerald-400 font-semibold">
                  {detailItem.techSpecs?.normOrCert || 'Verificado APEX'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Stock</span>
                <span className="text-white font-bold">{detailItem.stock}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div>
                <span className="text-lg font-black text-white block">
                  ${getUnitPrice(detailItem).toFixed(2)}
                </span>
                <span className="text-[10px] text-amber-400 font-bold">
                  +{detailItem.buyerPoints || Math.round(getUnitPrice(detailItem) * 5)} pts
                </span>
              </div>
              <button
                onClick={() => {
                  addToCart(detailItem, 1);
                  setDetailItem(null);
                }}
                className="px-5 py-2.5 rounded-2xl bg-orange-500 text-white font-black"
              >
                Agregar
              </button>
            </div>
          </div>
        </div>
      )}

      {authModalMode && (
        <div
          onClick={() => setAuthModalMode(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAuthSubmit}
            className="bg-[#131317] border border-zinc-800 rounded-3xl w-full max-w-sm p-5 space-y-3 text-xs"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-white">
                {authModalMode === 'login' ? 'Entrar a APEX' : 'Crear Perfil Consumidor'}
              </h3>
              <button
                type="button"
                onClick={() => setAuthModalMode(null)}
                className="text-zinc-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {authModalMode === 'register' && (
              <>
                <input
                  type="text"
                  required
                  value={authForm.name}
                  onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                  placeholder="Nombre completo *"
                  className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                />
                <input
                  type="text"
                  value={authForm.instagram}
                  onChange={(e) => setAuthForm({ ...authForm, instagram: e.target.value })}
                  placeholder="Instagram para tu QR (opcional)"
                  className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                />
                <input
                  type="text"
                  value={authForm.tiktok}
                  onChange={(e) => setAuthForm({ ...authForm, tiktok: e.target.value })}
                  placeholder="TikTok / YouTube para tu QR (opcional)"
                  className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
                />
              </>
            )}

            <input
              type="email"
              required
              value={authForm.email}
              onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
              placeholder="Correo electrónico *"
              className="w-full bg-[#09090B] border border-zinc-800 rounded-xl px-3 py-2 text-white outline-none"
            />

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-orange-500 text-white font-extrabold"
            >
              Continuar
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setCategoryMenuOpen(true)}
        className="fixed bottom-20 left-4 z-40 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-zinc-950 shadow-xl shadow-orange-500/25 flex items-center gap-2 text-xs font-black transition active:scale-95"
      >
        <LayoutGrid className="w-4 h-4 stroke-[2.3]" />
        <span>Categorías</span>
      </button>

      <EmergencyFloatingTrigger onOpen={() => setEmergencyOpen(true)} />

      <EmergencyModal
        open={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
        selectedCity={selectedCity}
        whatsappPhone={settings.whatsappPhone}
        allies={allies}
        currentUser={currentUser}
        onSavePublicReport={(rep) => {
          setPublicReports((prev) => [rep, ...prev]);
          if (currentUser) {
            setUsers((prev) =>
              prev.map((u) =>
                u.id === currentUser.id
                  ? { ...u, points: Number(u.points || 0) + 15 }
                  : u
              )
            );
          }
        }}
        reportsList={publicReports}
        onToast={showToast}
      />

      <nav className="fixed bottom-0 inset-x-0 z-30 bg-[#09090B]/90 backdrop-blur-xl border-t border-zinc-800/80">
        <div className="max-w-md mx-auto grid grid-cols-5 px-2 py-1.5 text-[10px] font-extrabold">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`py-1.5 rounded-xl flex flex-col items-center gap-0.5 transition ${
              activeTab === 'catalog' ? 'text-orange-400' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Inicio</span>
          </button>

          <button
            onClick={() => setActiveTab('where')}
            className={`py-1.5 rounded-xl flex flex-col items-center gap-0.5 transition ${
              activeTab === 'where' ? 'text-orange-400' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>A dónde ir</span>
          </button>

          <button
            onClick={() => setActiveTab('social')}
            className={`py-1.5 rounded-xl flex flex-col items-center gap-0.5 transition ${
              activeTab === 'social' ? 'text-orange-400' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Red / QR</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`py-1.5 rounded-xl flex flex-col items-center gap-0.5 transition ${
              activeTab === 'profile' ? 'text-orange-400' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Perfil</span>
          </button>

          <button
            onClick={() => setActiveTab('admin')}
            className={`py-1.5 rounded-xl flex flex-col items-center gap-0.5 transition ${
              activeTab === 'admin' ? 'text-orange-400' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Admin</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
