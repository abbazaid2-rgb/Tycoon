import React, { useState, useEffect, useMemo, useContext, createContext, useRef } from "react";
import {
  Home, ShoppingBag, Clock, User, BadgeCheck, Heart, MessageCircle,
  Share2, Repeat2, Plus, Package, BarChart2, Wallet as WalletIcon, ChevronRight,
  Bell, Search, Play, Eye, ShoppingCart, Lock, MapPin, X, SlidersHorizontal, Check,
  MoreVertical, Inbox as InboxIcon, ArrowUpCircle, Settings as SettingsIcon,
  ArrowLeft, Shield, Link2, Megaphone, Receipt, ThumbsUp, ThumbsDown,
  Image as ImageIcon, Video as VideoIcon, Smile, Paperclip, LogOut,
  Store, Mail, KeyRound, Gift, Star, Moon, Sun, Radio, Link as LinkIcon,
  Globe, ArrowLeftRight, Send, Tag, PenSquare, UploadCloud
} from "lucide-react";

// ---------- Mock data ----------
const PEOPLE = {
  mara: { name: "Mara Studio", handle: "@marastudio", verified: true, isSeller: true, followers: 512, following: 38, category: "handmade", country: "NG", region: "Lagos", rating: 4.9, tenureMonths: 14 },
  fen: { name: "Fen & Co", handle: "@fenandco", verified: true, isSeller: true, followers: 340, following: 22, category: "home", country: "GH", region: "Greater Accra", rating: 4.7, tenureMonths: 9 },
  lio: { name: "Lio Roasters", handle: "@lioroasters", verified: true, isSeller: true, followers: 410, following: 15, category: "food", country: "CI", region: "Abidjan", rating: 4.8, tenureMonths: 11 },
  tom: { name: "Tom's Garage Finds", handle: "@tomsgarage", verified: false, isSeller: true, followers: 58, following: 120, category: "vintage", country: "NG", region: "Rivers", rating: 4.2, tenureMonths: 3 },
  priyan: { name: "@priyan", handle: "@priyan", verified: false, isSeller: false, followers: 210, following: 180, country: "NG", region: "Lagos" },
  diegom: { name: "@diegom", handle: "@diegom", verified: false, isSeller: false, followers: 95, following: 140, country: "GH", region: "Ashanti" },
  aishaw: { name: "@aishaw", handle: "@aishaw", verified: false, isSeller: false, followers: 63, following: 90, country: "SN", region: "Dakar" },
};

// ---------- ECOWAS: countries, currencies, regions ----------
const ECOWAS_COUNTRIES = [
  { code: "BJ", name: "Benin", currency: "XOF", regions: ["Alibori", "Atacora", "Atlantique", "Borgou", "Collines", "Kouffo", "Donga", "Littoral", "Mono", "Ouémé", "Plateau", "Zou"] },
  { code: "BF", name: "Burkina Faso", currency: "XOF", regions: ["Boucle du Mouhoun", "Cascades", "Centre", "Centre-Est", "Centre-Nord", "Centre-Ouest", "Centre-Sud", "Est", "Hauts-Bassins", "Nord", "Plateau-Central", "Sahel", "Sud-Ouest"] },
  { code: "CV", name: "Cabo Verde", currency: "CVE", regions: ["Santiago", "São Vicente", "Santo Antão", "Fogo", "Sal", "Boa Vista", "Maio"] },
  { code: "CI", name: "Côte d'Ivoire", currency: "XOF", regions: ["Abidjan", "Yamoussoukro", "Bas-Sassandra", "Comoé", "Denguélé", "Gôh-Djiboua", "Lacs", "Lagunes", "Montagnes", "Sassandra-Marahoué", "Savanes", "Vallée du Bandama", "Woroba", "Zanzan"] },
  { code: "GM", name: "Gambia", currency: "GMD", regions: ["Banjul", "Kanifing", "West Coast", "Lower River", "North Bank", "Central River", "Upper River"] },
  { code: "GH", name: "Ghana", currency: "GHS", regions: ["Greater Accra", "Ashanti", "Western", "Eastern", "Central", "Volta", "Northern", "Upper East", "Upper West", "Bono", "Ahafo", "Savannah", "Oti", "Western North", "Bono East", "North East"] },
  { code: "GN", name: "Guinea", currency: "GNF", regions: ["Conakry", "Boké", "Faranah", "Kankan", "Kindia", "Labé", "Mamou", "Nzérékoré"] },
  { code: "GW", name: "Guinea-Bissau", currency: "XOF", regions: ["Bissau", "Bafatá", "Biombo", "Bolama", "Cacheu", "Gabú", "Oio", "Quinara", "Tombali"] },
  { code: "LR", name: "Liberia", currency: "LRD", regions: ["Montserrado", "Bong", "Nimba", "Lofa", "Grand Bassa", "Margibi", "Grand Gedeh", "Sinoe", "Maryland", "Bomi", "Grand Cape Mount", "Grand Kru", "River Cess", "River Gee", "Gbarpolu"] },
  { code: "ML", name: "Mali", currency: "XOF", regions: ["Bamako", "Kayes", "Koulikoro", "Sikasso", "Ségou", "Mopti", "Tombouctou", "Gao", "Kidal", "Ménaka", "Taoudénit"] },
  { code: "NE", name: "Niger", currency: "XOF", regions: ["Niamey", "Agadez", "Diffa", "Dosso", "Maradi", "Tahoua", "Tillabéri", "Zinder"] },
  { code: "NG", name: "Nigeria", currency: "NGN", regions: ["Abuja (FCT)", "Lagos", "Rivers", "Kano", "Oyo", "Kaduna", "Ogun", "Enugu", "Delta", "Edo", "Anambra", "Imo", "Plateau", "Cross River", "Akwa Ibom", "Bayelsa", "Borno", "Katsina", "Sokoto", "Osun"] },
  { code: "SN", name: "Senegal", currency: "XOF", regions: ["Dakar", "Thiès", "Diourbel", "Fatick", "Kaolack", "Kaffrine", "Kédougou", "Kolda", "Louga", "Matam", "Saint-Louis", "Sédhiou", "Tambacounda", "Ziguinchor"] },
  { code: "SL", name: "Sierra Leone", currency: "SLE", regions: ["Western Area", "Bo", "Bonthe", "Moyamba", "Pujehun", "Bombali", "Falaba", "Karene", "Koinadugu", "Port Loko", "Tonkolili", "Kailahun", "Kenema", "Kono"] },
  { code: "TG", name: "Togo", currency: "XOF", regions: ["Maritime", "Plateaux", "Centrale", "Kara", "Savanes"] },
  { code: "CM", name: "Cameroon", currency: "XAF", regions: ["Adamawa", "Centre", "East", "Far North", "Littoral", "North", "Northwest", "West", "South", "Southwest"], nonEcowas: true },
];

const CURRENCY_SYMBOLS = { XOF: "CFA", XAF: "FCFA", CVE: "$", GMD: "D", GHS: "₵", GNF: "FG", LRD: "L$", NGN: "₦", SLE: "Le", USD: "$" };
const CURRENCY_NAMES = { XOF: "West African CFA franc", XAF: "Central African CFA franc", CVE: "Cape Verdean escudo", GMD: "Gambian dalasi", GHS: "Ghanaian cedi", GNF: "Guinean franc", LRD: "Liberian dollar", NGN: "Nigerian naira", SLE: "Sierra Leonean leone", USD: "US dollar" };
// Mock rates: 1 USD = X currency
const EXCHANGE_RATES = { XOF: 610, XAF: 610, CVE: 101, GMD: 68, GHS: 15.2, GNF: 8600, LRD: 190, NGN: 1550, SLE: 22.5, USD: 1 };

// Per-seller transaction fee: verified sellers pay less, cross-border sales carry a +2% corridor surcharge.
function computeFeePct(sellerId, buyerCountryCode) {
  const seller = PEOPLE[sellerId];
  const base = seller.verified ? 5 : 7;
  const buyerCountry = ECOWAS_COUNTRIES.find((c) => c.code === buyerCountryCode);
  const products = [...INITIAL_MARKET_PRODUCTS, ...INITIAL_DAILY_PRODUCTS].find((p) => p.person === sellerId);
  const sellerLocation = products ? products.location : "";
  const isDomestic = buyerCountry && sellerLocation && sellerLocation.includes(buyerCountry.name);
  return isDomestic ? base : base + 2;
}

// Groups a flat cart into one sub-order per seller — each with its own fee, payout, and escrow status.
function buildSubOrders(cartItems, buyerCountryCode) {
  const bySeller = {};
  cartItems.forEach((item) => {
    if (!bySeller[item.person]) bySeller[item.person] = [];
    bySeller[item.person].push(item);
  });
  return Object.entries(bySeller).map(([sellerId, items]) => {
    const subtotal = items.reduce((s, i) => s + i.price, 0);
    const feePct = computeFeePct(sellerId, buyerCountryCode);
    const feeAmount = +(subtotal * feePct / 100).toFixed(2);
    const payout = +(subtotal - feeAmount).toFixed(2);
    return { subOrderId: genId("sub"), sellerId, items, subtotal, feePct, feeAmount, payout, status: "Paid — in escrow" };
  });
}


function currencyOf(countryCode) { const c = ECOWAS_COUNTRIES.find((c) => c.code === countryCode); return c ? c.currency : "USD"; }
function usdToLocal(usd, currencyCode) { return usd * (EXCHANGE_RATES[currencyCode] || 1); }
function localToUsd(amount, currencyCode) { return amount / (EXCHANGE_RATES[currencyCode] || 1); }
function fmtLocal(usd, currencyCode) {
  const v = usdToLocal(usd, currencyCode);
  const sym = CURRENCY_SYMBOLS[currencyCode] || currencyCode;
  return `${sym}${v.toLocaleString(undefined, { maximumFractionDigits: v > 1000 ? 0 : 2 })}`;
}

// ---------- Seller categories ----------
const SELLER_CATEGORIES = [
  { id: "fashion", label: "Fashion & Apparel", icon: "👗", extraLabel: "Size" },
  { id: "beauty", label: "Beauty & Personal Care", icon: "💄", extraLabel: "Suited skin/hair type" },
  { id: "home", label: "Home & Living", icon: "🏠", extraLabel: "Material" },
  { id: "food", label: "Food & Beverage", icon: "☕", extraLabel: "Best before / perishable" },
  { id: "electronics", label: "Electronics & Gadgets", icon: "🔌", extraLabel: "Warranty period" },
  { id: "handmade", label: "Handmade & Crafts", icon: "🧶", extraLabel: "Materials used" },
  { id: "vintage", label: "Vintage & Secondhand", icon: "🕰️", extraLabel: "Condition" },
  { id: "health", label: "Health & Wellness", icon: "💊", extraLabel: "Usage / dosage" },
  { id: "kids", label: "Baby & Kids", icon: "🧸", extraLabel: "Age range" },
  { id: "books", label: "Books, Media & Stationery", icon: "📚", extraLabel: "Format" },
  { id: "sports", label: "Sports & Outdoors", icon: "⚽", extraLabel: "Size / fit" },
  { id: "auto", label: "Automotive & Tools", icon: "🔧", extraLabel: "Compatibility" },
  { id: "pets", label: "Pet Supplies", icon: "🐾", extraLabel: "Pet type" },
  { id: "digital", label: "Digital Products & Services", icon: "💻", extraLabel: "Delivery method" },
  { id: "other", label: "Other / General", icon: "📦", extraLabel: "Notes" },
];
function categoryOf(id) { return SELLER_CATEGORIES.find((c) => c.id === id) || SELLER_CATEGORIES[SELLER_CATEGORIES.length - 1]; }

// ---------- Store Chapters ----------
// Tycoon's answer to "communities": not chat groups, but curated sub-catalogs.
// A seller can branch their store into themed Chapters (e.g. "Bridal Line", "Clearance").
// Each Chapter has its own followers and its own product drops, but inherits the
// parent store's verification — chapters aren't separately trusted, they ride on the store.
const CHAPTER_BANNERS = ["minimal", "bold", "neon", "navy"];

const INITIAL_CHAPTERS = [
  { id: "ch-bridal", storeId: "mara", name: "Bridal Linens", description: "Wedding-ready linens and gifting sets.", bannerId: "neon", productIds: ["mkt-103", "dm-201"], followerSeed: 64 },
  { id: "ch-everyday", storeId: "mara", name: "Everyday Home", description: "Restocked staples for daily use.", bannerId: "minimal", productIds: ["dm-203"], followerSeed: 41 },
];


const INITIAL_TIMELINE_POSTS = [
  { id: "post-1", person: "mara", kind: "video", text: "Behind the scenes: how we dye the linen wraps.", likes: 88, comments: 9, views: "3.2k", time: "1h", tags: ["HandmadeCrafts", "LagosMakers"] },
  { id: "post-2", person: "priyan", kind: "text", text: "The ceramic pour-over from Lio Roasters is stupidly good. Ten out of ten.", likes: 18, comments: 2, time: "4h" },
  { id: "post-3", person: "fen", kind: "photo", text: "Restocked the walnut trays — back in the Market, no time limit this round.", likes: 29, comments: 4, time: "6h", tags: ["HomeAndLiving", "AccraFinds"] },
  { id: "post-4", person: "diegom", kind: "video", text: "Unboxing my Tycoon order this week.", likes: 41, comments: 5, views: "1.8k", time: "7h" },
  { id: "post-5", person: "diegom", kind: "text", text: "Fast shipping from Mara Studio, packaging was beautiful.", likes: 11, comments: 1, time: "9h" },
  { id: "post-6", person: "tom", kind: "photo", text: "Cleared out the garage — vintage tools now up in the Market.", likes: 14, comments: 3, time: "11h", tags: ["VintageFinds", "PortHarcourt"] },
];

const INITIAL_MARKET_PRODUCTS = [
  { id: "mkt-101", person: "fen", name: "Walnut Serving Tray", price: 68, stock: 14, location: "Accra, Ghana", openForAds: false, category: "home", extraAttr: "Solid walnut", rating: 4.6, ratingCount: 21 },
  { id: "mkt-102", person: "lio", name: "Ceramic Pour-Over Set", price: 54, stock: 22, location: "Abidjan, Côte d'Ivoire", openForAds: true, category: "food", extraAttr: "Best before 6 months", rating: 4.9, ratingCount: 58 },
  { id: "mkt-103", person: "mara", name: "Linen Table Runner", price: 39, stock: 31, location: "Lagos, Nigeria", openForAds: true, category: "handmade", extraAttr: "100% linen", rating: 4.8, ratingCount: 34 },
  { id: "mkt-104", person: "tom", name: "Vintage Hand Plane", price: 22, stock: 3, location: "Port Harcourt, Nigeria", openForAds: false, category: "vintage", extraAttr: "Good condition", rating: 4.2, ratingCount: 9 },
  { id: "mkt-105", person: "fen", name: "Oak Cutting Board", price: 45, stock: 9, location: "Accra, Ghana", openForAds: false, category: "home", extraAttr: "Solid oak", rating: 4.5, ratingCount: 16 },
  { id: "mkt-106", person: "tom", name: "Brass Pulley Set", price: 15, stock: 6, location: "Port Harcourt, Nigeria", openForAds: false, category: "vintage", extraAttr: "Fair condition", rating: 4.0, ratingCount: 5 },
];

const INITIAL_DAILY_PRODUCTS = [
  { id: "dm-201", person: "mara", name: "Linen Wrap Set", price: 89, stock: 6, kind: "video", views: "4.1k", comments: 12, likes: 96, location: "Lagos, Nigeria", category: "handmade", extraAttr: "100% linen", rating: 4.9, ratingCount: 41 },
  { id: "dm-202", person: "lio", name: "Single-Origin Sampler", price: 28, stock: 17, kind: "photo", views: "2.3k", comments: 5, likes: 51, location: "Abidjan, Côte d'Ivoire", category: "food", extraAttr: "Best before 12 months", rating: 4.7, ratingCount: 27 },
  { id: "dm-203", person: "mara", name: "Handmade Candle Trio", price: 33, stock: 4, kind: "video", views: "1.9k", comments: 4, likes: 40, location: "Lagos, Nigeria", category: "handmade", extraAttr: "Soy wax", rating: 4.6, ratingCount: 18 },
];

const INITIAL_INVENTORY = [
  { id: "mkt-103", name: "Linen Table Runner", channel: "Market", stock: 31, sold: 8 },
  { id: "dm-201", name: "Linen Wrap Set", channel: "DailyMarket", stock: 6, sold: 12 },
  { id: "dm-999", name: "Candle Trio (restock needed)", channel: "DailyMarket", stock: 0, sold: 40 },
];

const SELLER_STATS = { revenue: 2140, orders: 37, views: 1890, followers: 512 };
const INITIAL_SALES = [
  { subOrderId: "TYC-88213", sellerId: "mara", buyer: "@priyan", item: "Linen Table Runner", subtotal: 39, feePct: 5, feeAmount: 1.95, payout: 37.05, status: "Delivered" },
  { subOrderId: "TYC-88190", sellerId: "mara", buyer: "@aishaw", item: "Linen Wrap Set", subtotal: 89, feePct: 5, feeAmount: 4.45, payout: 84.55, status: "Shipped" },
  { subOrderId: "TYC-88176", sellerId: "mara", buyer: "@diegom", item: "Linen Wrap Set", subtotal: 89, feePct: 7, feeAmount: 6.23, payout: 82.77, status: "Delivered" },
];

const INITIAL_COMMENTS = [
  { user: "@priyan", text: "Need this in my life." },
  { user: "@diegom", text: "How's the sizing on this?" },
  { user: "@aishaw", text: "Ordered one last week, worth it." },
];

const NOTIFICATIONS = [
  { id: 1, type: "mention", text: "@diegom mentioned you in a comment.", time: "20m" },
  { id: 2, type: "drop", text: "Mara Studio just dropped a new listing you follow.", time: "1h" },
  { id: 3, type: "drop", text: "Lio Roasters posted in DailyMarket.", time: "3h" },
  { id: 4, type: "mention", text: "@aishaw mentioned you in a post.", time: "1d" },
];

function genTxnId() { return "TYC-" + Math.floor(10000 + Math.random() * 89999); }
function genId(prefix) { return prefix + "-" + Date.now() + Math.floor(Math.random() * 999); }

const INITIAL_INBOX = [
  { id: 1, kind: "receipt", txnId: "TYC-88213", subject: "Order delivered: Linen Table Runner", amount: 39, time: "2d" },
  { id: 2, kind: "message", from: "Fen & Co", subject: "Your Walnut Tray order has shipped.", time: "3d" },
];

const INITIAL_AD_REQUESTS = [
  { id: 1, productId: "dm-201", product: "Linen Wrap Set", sellerId: "mara", requesterId: "priyan", price: "25", metric: "views", target: 1000, current: 640, status: "active" },
];

const EMOJIS = ["😀", "🔥", "❤️", "🎉", "👍", "✨", "📦", "☕"];

const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "fr", label: "French", native: "Français" },
  { code: "pt", label: "Portuguese", native: "Português" },
  { code: "ar", label: "Arabic", native: "العربية" },
];

const TRANSLATIONS = {
  en: {
    welcomeTo: "Welcome to", tagline: "Your perfect tool to discover endless opportunities in a digital marketplace.",
    login: "Login", createAccount: "Create Account", getStarted: "Get Started", signIn: "Sign In",
    joinTitle: "Join Tycoon Today", joinSubtitle: "Choose your account type to get started", back: "Back",
    normalTitle: "Normal Account", normalSubtitle: "Shop from sellers, follow your favorites, and post on the timeline.",
    sellerTitle: "Seller Account", sellerSubtitle: "Start your own store and reach buyers on Market and DailyMarket.",
    createNormal: "Create Normal Account", createSeller: "Create Seller Account",
    alreadyHave: "Already have an account?", signInHere: "Sign in here",
    signInTitle: "Sign in to Tycoon", signInSubtitle: "Welcome back — pick up where you left off.",
    email: "Email", password: "Password", signInAsSeller: "Sign in as a seller account",
    noAccount: "Don't have an account?", register: "Register",
    navTimeline: "Explore", navMarket: "Market", navDaily: "DailyMarket", navChat: "Chat", navDashboard: "Dashboard",
    language: "Language",
  },
  fr: {
    welcomeTo: "Bienvenue sur", tagline: "Votre outil idéal pour découvrir des opportunités infinies sur une place de marché numérique.",
    login: "Connexion", createAccount: "Créer un compte", getStarted: "Commencer", signIn: "Se connecter",
    joinTitle: "Rejoignez Tycoon aujourd'hui", joinSubtitle: "Choisissez votre type de compte pour commencer", back: "Retour",
    normalTitle: "Compte normal", normalSubtitle: "Achetez auprès des vendeurs, suivez vos favoris et publiez sur le fil d'actualité.",
    sellerTitle: "Compte vendeur", sellerSubtitle: "Lancez votre boutique et touchez des acheteurs sur Market et DailyMarket.",
    createNormal: "Créer un compte normal", createSeller: "Créer un compte vendeur",
    alreadyHave: "Vous avez déjà un compte ?", signInHere: "Connectez-vous ici",
    signInTitle: "Connexion à Tycoon", signInSubtitle: "Content de vous revoir — reprenez là où vous en étiez.",
    email: "E-mail", password: "Mot de passe", signInAsSeller: "Se connecter en tant que vendeur",
    noAccount: "Vous n'avez pas de compte ?", register: "S'inscrire",
    navTimeline: "Explorer", navMarket: "Marché", navDaily: "Marché du jour", navChat: "Discussion", navDashboard: "Tableau de bord",
    language: "Langue",
  },
  pt: {
    welcomeTo: "Bem-vindo ao", tagline: "Sua ferramenta perfeita para descobrir oportunidades infinitas num mercado digital.",
    login: "Entrar", createAccount: "Criar conta", getStarted: "Começar", signIn: "Entrar",
    joinTitle: "Junte-se à Tycoon hoje", joinSubtitle: "Escolha o tipo de conta para começar", back: "Voltar",
    normalTitle: "Conta normal", normalSubtitle: "Compre de vendedores, siga seus favoritos e publique na linha do tempo.",
    sellerTitle: "Conta de vendedor", sellerSubtitle: "Abra sua loja e alcance compradores no Market e no DailyMarket.",
    createNormal: "Criar conta normal", createSeller: "Criar conta de vendedor",
    alreadyHave: "Já tem uma conta?", signInHere: "Entre aqui",
    signInTitle: "Entrar na Tycoon", signInSubtitle: "Bem-vindo de volta — continue de onde parou.",
    email: "E-mail", password: "Senha", signInAsSeller: "Entrar como conta de vendedor",
    noAccount: "Não tem uma conta?", register: "Registar",
    navTimeline: "Explorar", navMarket: "Mercado", navDaily: "Mercado diário", navChat: "Chat", navDashboard: "Painel",
    language: "Idioma",
  },
  ar: {
    welcomeTo: "مرحبًا بك في", tagline: "أداتك المثالية لاكتشاف فرص لا حصر لها في سوق رقمي.",
    login: "تسجيل الدخول", createAccount: "إنشاء حساب", getStarted: "ابدأ الآن", signIn: "تسجيل الدخول",
    joinTitle: "انضم إلى Tycoon اليوم", joinSubtitle: "اختر نوع حسابك للبدء", back: "رجوع",
    normalTitle: "حساب عادي", normalSubtitle: "تسوّق من البائعين، تابع المفضلين لديك، وانشر في الخط الزمني.",
    sellerTitle: "حساب بائع", sellerSubtitle: "أنشئ متجرك وتواصل مع المشترين في Market و DailyMarket.",
    createNormal: "إنشاء حساب عادي", createSeller: "إنشاء حساب بائع",
    alreadyHave: "هل لديك حساب بالفعل؟", signInHere: "سجّل الدخول هنا",
    signInTitle: "تسجيل الدخول إلى Tycoon", signInSubtitle: "مرحبًا بعودتك — تابع من حيث توقفت.",
    email: "البريد الإلكتروني", password: "كلمة المرور", signInAsSeller: "تسجيل الدخول كحساب بائع",
    noAccount: "ليس لديك حساب؟", register: "التسجيل",
    navTimeline: "استكشف", navMarket: "السوق", navDaily: "السوق اليومي", navChat: "الدردشة", navDashboard: "لوحة التحكم",
    language: "اللغة",
  },
};

function makeT(lang) {
  return (key) => (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;
}

function LanguageSwitcher({ lang, setLang, compact }) {
  const [open, setOpen] = useState(false);
  const current = LANGUAGES.find((l) => l.code === lang);
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className={`flex items-center gap-1 font-mono uppercase rounded-full border ${compact ? "text-[10px] px-2 py-1" : "text-xs px-3 py-1.5"} bg-white border-[#E4E7EC] text-[#667085]`}>
        <Globe size={compact ? 11 : 13} />{lang}
      </button>
      {open && (
        <div className="absolute right-0 top-9 z-30 w-40 bg-white rounded-xl border border-[#E4E7EC] shadow-lg overflow-hidden">
          {LANGUAGES.map((l) => (
            <button key={l.code} onClick={() => { setLang(l.code); setOpen(false); }} className={`w-full flex items-center justify-between px-3 py-2 text-left hover:bg-[#F6F7F9] ${lang === l.code ? "bg-[#EAF0FF]" : ""}`}>
              <span className="font-body text-sm text-[#101828]">{l.native}</span>
              {lang === l.code && <Check size={13} className="text-[#1E4FD6]" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}


const LEADERBOARD = [
  { id: "mara", revenue: 2140 },
  { id: "lio", revenue: 1870 },
  { id: "fen", revenue: 1540 },
  { id: "tom", revenue: 410 },
];

const INITIAL_GROUP_BUYS = {
  "mkt-102": { target: 8, joined: ["diegom", "aishaw"], discountPct: 20 },
  "mkt-105": { target: 6, joined: ["priyan"], discountPct: 15 },
};

const REVIEWS_SEED = [
  { id: "mkt-103", user: "diegom", rating: 5, text: "Beautiful weave, exactly as pictured.", verified: true, media: "photo" },
  { id: "dm-201", user: "aishaw", rating: 4, text: "Soft and warm, runs slightly small.", verified: true, media: null },
];

// ---------- Contexts ----------
const EngagementContext = createContext(null);
const CartContext = createContext(null);
const UIContext = createContext(null);
const DataContext = createContext(null);

function buildInitialEngagement() {
  const state = {};
  [...INITIAL_TIMELINE_POSTS, ...INITIAL_DAILY_PRODUCTS].forEach((item) => {
    state[item.id] = { likeCount: item.likes, liked: false, commentCount: item.comments, redropped: false };
  });
  return state;
}

// ---------- Helpers ----------
function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  return now;
}
function pad(n) { return String(n).padStart(2, "0"); }
function useDailyMarketWindow() {
  const now = useClock();
  const hour = now.getHours();
  const isOpen = hour >= 9 && hour < 21;
  const target = new Date(now);
  if (isOpen) target.setHours(21, 0, 0, 0);
  else if (hour < 9) target.setHours(9, 0, 0, 0);
  else { target.setDate(target.getDate() + 1); target.setHours(9, 0, 0, 0); }
  const diff = Math.max(0, target - now);
  const h = Math.floor(diff / 3600000), m = Math.floor((diff % 3600000) / 60000), s = Math.floor((diff % 60000) / 1000);
  return { isOpen, countdown: `${pad(h)}:${pad(m)}:${pad(s)}` };
}

const fonts = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');
.font-display { font-family: 'Fraunces', serif; }
.font-body { font-family: 'Inter', sans-serif; }
.font-mono { font-family: 'IBM Plex Mono', monospace; }
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
@keyframes tycoon-fab-in { from { opacity: 0; transform: translateY(8px) scale(0.9); } to { opacity: 1; transform: translateY(0) scale(1); } }
`;

// ---------- Tycoon brand mark ----------
// Five-petal pinwheel: a continuous warm-to-cool sweep (amber -> orange -> magenta -> purple -> blue).
const TYCOON_PETAL_COLORS = [
  ["#FBBF24", "#F97316"],
  ["#FB923C", "#EC1E79"],
  ["#E0249F", "#7C3AED"],
  ["#7C3AED", "#1E4FD6"],
  ["#4C1D95", "#EC1E79"],
];

function TycoonMark({ size = 36, spinning = false, className = "" }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 100 100"
      className={`${className} ${spinning ? "animate-spin" : ""}`}
    >
      <defs>
        {TYCOON_PETAL_COLORS.map(([c1, c2], i) => (
          <linearGradient key={i} id={`tycoon-petal-${i}`} x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </linearGradient>
        ))}
      </defs>
      <g>
        {TYCOON_PETAL_COLORS.map((_, i) => (
          <path
            key={i}
            d="M50,50 C50,26 63,13 83,17 C94,32 90,49 50,50 Z"
            fill={`url(#tycoon-petal-${i})`}
            transform={`rotate(${i * 72}, 50, 50)`}
          />
        ))}
      </g>
    </svg>
  );
}

function ProcessingOverlay({ message }) {
  if (!message) return null;
  return (
    <div className="fixed inset-0 z-[80] bg-white/92 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
      <TycoonMark size={64} spinning />
      <p className="font-body text-sm text-[#101828] font-medium">{message}</p>
    </div>
  );
}

// ---------- Small shared components ----------
// ---------- Verification badges — deliberately distinct per account type ----------
// VSB (Verified Seller Badge): navy shield, signals a KYC'd business (NIN+CAC+subscription).
// Verified Member: teal circle, signals a lighter-touch trusted individual (phone check+subscription).
// Different shape AND color on purpose — a shield reads "business," a circle reads "person."
function VSBBadge({ size = "sm" }) {
  const big = size === "lg";
  return (
    <span title="Verified Seller Badge (VSB)" className={`inline-flex items-center gap-1 font-mono font-semibold text-white bg-[#1E245C] rounded-md ${big ? "text-[10px] px-2 py-1" : "text-[8px] px-1.5 py-0.5"}`}>
      <Shield size={big ? 12 : 9} fill="#3868E0" className="text-white" />
      {big ? "Verified Seller" : "VSB"}
    </span>
  );
}

function VerifiedMemberBadge({ size = "sm" }) {
  const big = size === "lg";
  return (
    <span title="Verified Member" className={`inline-flex items-center gap-1 font-mono font-semibold text-white bg-[#0D9488] rounded-full ${big ? "text-[10px] px-2 py-1" : "text-[8px] px-1.5 py-0.5"}`}>
      <BadgeCheck size={big ? 12 : 9} />
      {big ? "Verified Member" : "Verified"}
    </span>
  );
}

function PersonTag({ id }) {
  const p = PEOPLE[id];
  return (
    <span className="inline-flex items-center gap-1 font-body text-sm text-[#101828]/90">
      {p.name}
      {p.isSeller && p.verified && <VSBBadge />}
      {p.isSeller && <span className="font-mono text-[8px] text-[#B45309] bg-[#FEF3C7] rounded-full px-1.5 py-0.5">Store</span>}
    </span>
  );
}

function SellerRatingBadge({ id }) {
  const p = PEOPLE[id];
  if (!p.rating) return null;
  return (
    <span className="flex items-center gap-1 font-mono text-[9px] text-[#667085] w-fit">
      <Star size={10} className="text-[#F59E0B]" fill="currentColor" />{p.rating}
      <span className="text-[#C4C9D4]">·</span>{p.tenureMonths} mo on Tycoon
    </span>
  );
}

function EngagementBar({ itemId, views, compact, onComment }) {
  const eng = useEngagement();
  const ui = useContext(UIContext);
  const e = eng.state[itemId] || { likeCount: 0, liked: false, commentCount: 0, redropped: false };
  return (
    <div className={`flex items-center gap-4 text-[#667085] ${compact ? "mt-1" : "mt-3"}`} onClick={(ev) => ev.stopPropagation()}>
      {views && <span className="flex items-center gap-1"><Eye size={14} /><span className="font-mono text-xs">{views}</span></span>}
      <button onClick={() => eng.toggleLike(itemId)} className={`flex items-center gap-1 transition-colors ${e.liked ? "text-[#DC2626]" : "hover:text-[#1E4FD6]"}`}>
        <Heart size={14} fill={e.liked ? "currentColor" : "none"} /><span className="font-mono text-xs">{e.likeCount}</span>
      </button>
      <button onClick={onComment} className="flex items-center gap-1 hover:text-[#1E4FD6] transition-colors"><MessageCircle size={14} /><span className="font-mono text-xs">{e.commentCount}</span></button>
      <button title="Redrop" onClick={() => eng.toggleRedrop(itemId)} className={`flex items-center gap-1 transition-colors ${e.redropped ? "text-[#0F9D58]" : "hover:text-[#1E4FD6]"}`}><Repeat2 size={14} /></button>
      <button onClick={() => ui.share()} className="flex items-center gap-1 hover:text-[#1E4FD6] transition-colors ml-auto"><Share2 size={14} /></button>
    </div>
  );
}
function useEngagement() { return useContext(EngagementContext); }

function FilterBar({ value, onChange, options }) {
  return (
    <div className="flex gap-1.5 mb-3">
      {options.map((opt) => (
        <button key={opt.value} onClick={() => onChange(opt.value)}
          className={`font-body text-xs font-medium rounded-full px-3 py-1.5 border transition-colors ${value === opt.value ? "bg-[#1E4FD6] border-[#1E4FD6] text-white" : "bg-white border-[#E4E7EC] text-[#667085]"}`}>
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function PriceLocationTag({ price, location, size = "sm" }) {
  const big = size === "lg";
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      <span className={`font-mono font-bold text-white bg-[#1E4FD6] rounded-md shadow-sm ${big ? "text-base px-2.5 py-1" : "text-sm px-2 py-0.5"}`}>${price}</span>
      {location && <span className={`flex items-center gap-0.5 font-mono text-[#1E4FD6] bg-[#EAF0FF] border border-[#C9D8FA] rounded-md ${big ? "text-xs px-2 py-1" : "text-[10px] px-1.5 py-0.5"}`}><MapPin size={big ? 12 : 10} />{location}</span>}
    </div>
  );
}

function AdBadge({ onClick }) {
  return (
    <button onClick={(e) => { e.stopPropagation(); onClick(); }} className="flex items-center gap-1 font-mono text-[9px] text-[#B45309] bg-[#FEF3C7] border border-[#FDE68A] rounded-full px-2 py-0.5 w-fit">
      <Megaphone size={9} /> Open for ads
    </button>
  );
}

function BuyAddButtons({ product, size = "sm" }) {
  const cart = useContext(CartContext);
  return (
    <div className="flex gap-1.5 mt-2" onClick={(e) => e.stopPropagation()}>
      <button onClick={() => cart.buyNow(product)} className={`flex-1 bg-[#1E4FD6] text-white font-body font-semibold rounded-md hover:bg-[#3868E0] transition-colors ${size === "sm" ? "text-xs py-1.5" : "text-sm py-2"}`}>
        {cart.justBought === product.id ? "Added ✓" : "Buy now"}
      </button>
      <button onClick={() => cart.addToCart(product)} className={`flex items-center justify-center bg-[#EEF1F6] rounded-md text-[#101828]/80 hover:text-[#1E4FD6] transition-colors relative ${size === "sm" ? "w-8" : "w-11"}`}>
        <ShoppingCart size={size === "sm" ? 14 : 16} />
      </button>
    </div>
  );
}

function ActionRail({ itemId, isProduct, onComment }) {
  const eng = useEngagement();
  const ui = useContext(UIContext);
  const e = eng.state[itemId] || { likeCount: 0, liked: false, commentCount: 0, redropped: false };
  const item = "flex flex-col items-center gap-1 text-white drop-shadow";
  return (
    <div className="absolute right-3 bottom-24 flex flex-col items-center gap-4" onClick={(ev) => ev.stopPropagation()}>
      <button onClick={() => eng.toggleLike(itemId)} className={item}><div className={`w-10 h-10 rounded-full flex items-center justify-center ${e.liked ? "bg-[#DC2626]" : "bg-black/30"}`}><Heart size={19} fill={e.liked ? "currentColor" : "none"} /></div><span className="font-mono text-[10px]">{e.likeCount}</span></button>
      <button onClick={onComment} className={item}><div className="w-10 h-10 rounded-full bg-black/30 flex items-center justify-center"><MessageCircle size={19} /></div><span className="font-mono text-[10px]">{e.commentCount}</span></button>
      <button title="Redrop" onClick={() => eng.toggleRedrop(itemId)} className={item}><div className={`w-10 h-10 rounded-full flex items-center justify-center ${e.redropped ? "bg-[#0F9D58]" : "bg-black/30"}`}><Repeat2 size={19} /></div><span className="font-mono text-[10px]">Redrop</span></button>
      <button onClick={() => ui.share()} className={item}><div className="w-10 h-10 rounded-full bg-black/30 flex items-center justify-center"><Share2 size={19} /></div><span className="font-mono text-[10px]">Share</span></button>
      {isProduct && <button className={item}><div className="w-10 h-10 rounded-full bg-[#1E4FD6] flex items-center justify-center"><ShoppingCart size={18} /></div><span className="font-mono text-[10px]">Cart</span></button>}
    </div>
  );
}

function ShortSlide({ item, isProduct, onOpen, onOpenProfile }) {
  const p = PEOPLE[item.person];
  return (
    <div onClick={() => onOpen(item)} className="snap-start shrink-0 w-full h-full relative rounded-xl overflow-hidden bg-gradient-to-br from-[#1B2436] to-[#0E1420] cursor-pointer">
      <div className="absolute inset-0 flex items-center justify-center"><Play size={40} className="text-white/25" /></div>
      <div className="absolute top-3 left-3 right-3">
        <button onClick={(e) => { e.stopPropagation(); onOpenProfile(item.person); }} className="inline-flex items-center gap-1 font-body text-sm text-white font-medium">
          {p.name}{p.isSeller && p.verified && <VSBBadge />}
        </button>
      </div>
      <div className="absolute left-3 right-16 bottom-4 flex flex-col gap-2">
        <p className="font-body text-sm text-white/95 leading-snug drop-shadow">{item.text || item.name}</p>
        {isProduct && <PriceLocationTag price={item.price} location={item.location} size="lg" />}
        {isProduct && <div className="w-fit"><BuyAddButtons product={item} size="lg" /></div>}
      </div>
      <ActionRail itemId={item.id} isProduct={isProduct} onComment={(e) => { e && e.stopPropagation(); onOpen(item); }} />
    </div>
  );
}

function ShortsFeed({ items, isProduct, onOpen, onOpenProfile }) {
  return (
    <div className="h-[68vh] overflow-y-scroll snap-y snap-mandatory no-scrollbar rounded-xl flex flex-col gap-3">
      {items.map((item) => <div key={item.id} className="h-full shrink-0 snap-start"><ShortSlide item={item} isProduct={isProduct} onOpen={onOpen} onOpenProfile={onOpenProfile} /></div>)}
      {items.length === 0 && <p className="font-body text-sm text-[#667085] text-center py-8">Nothing here yet.</p>}
    </div>
  );
}

function MediaThumb({ kind }) {
  return (
    <div className="h-40 bg-gradient-to-br from-[#EEF1F6] to-[#E3E7EE] rounded-lg flex items-center justify-center relative">
      {kind === "video" ? (<><div className="w-10 h-10 rounded-full bg-[#101828]/70 flex items-center justify-center"><Play size={16} className="text-white ml-0.5" fill="currentColor" /></div><span className="absolute bottom-2 right-2 font-mono text-[9px] text-white bg-[#101828]/70 rounded px-1.5 py-0.5">SHORT</span></>) : <Package size={26} className="text-[#1E4FD6]/60" />}
    </div>
  );
}

function StarRating({ value, onChange }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} onClick={() => onChange && onChange(n)} type="button">
          <Star size={16} className={n <= value ? "text-[#F59E0B]" : "text-[#E4E7EC]"} fill={n <= value ? "currentColor" : "none"} />
        </button>
      ))}
    </div>
  );
}

function DetailModal({ item, isProduct, onClose, onOpenProfile, onAdvertise, purchasedIds }) {
  const eng = useEngagement();
  const [commentDraft, setCommentDraft] = useState("");
  const [localComments, setLocalComments] = useState(INITIAL_COMMENTS);
  const [reviews, setReviews] = useState(REVIEWS_SEED);
  const [reviewDraft, setReviewDraft] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [attachMedia, setAttachMedia] = useState(false);
  const inputRef = useRef(null);
  if (!item) return null;
  const p = PEOPLE[item.person];
  const itemReviews = reviews.filter((r) => r.id === item.id);
  const verifiedPurchase = purchasedIds && purchasedIds.has(item.name);

  const postComment = () => {
    if (!commentDraft.trim()) return;
    setLocalComments((c) => [...c, { user: "@you", text: commentDraft.trim() }]);
    eng.bumpComment(item.id);
    setCommentDraft("");
  };
  const postReview = () => {
    if (!reviewDraft.trim()) return;
    setReviews((r) => [...r, { id: item.id, user: "you", rating: reviewRating, text: reviewDraft.trim(), verified: !!verifiedPurchase, media: attachMedia ? "photo" : null }]);
    setReviewDraft(""); setAttachMedia(false); setReviewRating(5);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-center">
      <div className="w-full max-w-md h-full bg-[#F6F7F9] overflow-y-auto relative">
        <div className="sticky top-0 bg-[#F6F7F9]/95 backdrop-blur border-b border-[#E4E7EC] px-4 py-3 flex items-center justify-between z-10">
          <span className="font-body text-sm font-semibold text-[#101828]">Post</span>
          <button onClick={onClose} className="text-[#667085]"><X size={20} /></button>
        </div>
        {(item.kind === "video" || item.kind === "photo") && <div className="p-4 pb-0"><MediaThumb kind={item.kind} /></div>}
        <div className="p-4 flex flex-col gap-3">
          <button onClick={() => onOpenProfile(item.person)} className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-[#EEF1F6] flex items-center justify-center"><User size={16} className="text-[#667085]" /></div>
            <span className="inline-flex items-center gap-1 font-body text-sm font-medium text-[#101828]">{p.name}{p.isSeller && p.verified && <VSBBadge />}</span>
          </button>
          <p className="font-body text-sm text-[#101828]/85 leading-relaxed">{item.text || item.name}</p>
          {isProduct && (
            <div className="flex items-center justify-between">
              <PriceLocationTag price={item.price} location={item.location} size="lg" />
              <span className="font-mono text-[10px] text-[#667085]">{item.stock} left</span>
            </div>
          )}
          {isProduct && item.openForAds && (
            <button onClick={() => onAdvertise(item.id)} className="flex items-center gap-1 font-mono text-xs text-[#B45309] bg-[#FEF3C7] border border-[#FDE68A] rounded-md px-3 py-1.5 w-fit">
              <Megaphone size={12} /> Open for ads — request to advertise
            </button>
          )}
          {isProduct && <BuyAddButtons product={item} size="lg" />}
          <EngagementBar itemId={item.id} views={item.views} onComment={() => inputRef.current && inputRef.current.focus()} />

          {isProduct && (
            <div className="border-t border-[#E4E7EC] pt-3 flex flex-col gap-3">
              <span className="font-body text-xs font-semibold text-[#101828]">Reviews ({itemReviews.length})</span>
              {itemReviews.map((r, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#EEF1F6] flex items-center justify-center shrink-0"><User size={13} className="text-[#667085]" /></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[11px] text-[#667085]">{r.user === "you" ? "@you" : PEOPLE[r.user]?.name || r.user}</span>
                      {r.verified && <span className="flex items-center gap-0.5 font-mono text-[8px] text-[#0F9D58] bg-[#EAF9F0] rounded px-1 py-0.5"><BadgeCheck size={8} />verified purchase</span>}
                      {r.media && <ImageIcon size={11} className="text-[#98A2B3]" />}
                    </div>
                    <StarRating value={r.rating} />
                    <p className="font-body text-sm text-[#101828]/85">{r.text}</p>
                  </div>
                </div>
              ))}
              <div className="flex flex-col gap-2 bg-white border border-[#E4E7EC] rounded-md p-2">
                <div className="flex items-center justify-between">
                  <StarRating value={reviewRating} onChange={setReviewRating} />
                  <button onClick={() => setAttachMedia(!attachMedia)} className={`flex items-center gap-1 font-mono text-[9px] rounded px-1.5 py-0.5 ${attachMedia ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#667085]"}`}><ImageIcon size={10} /> photo</button>
                </div>
                <div className="flex items-center gap-2">
                  <input value={reviewDraft} onChange={(e) => setReviewDraft(e.target.value)} placeholder={verifiedPurchase ? "Write a verified review" : "Write a review"} className="flex-1 border border-[#E4E7EC] rounded-full px-3 py-1.5 font-body text-sm outline-none" />
                  <button onClick={postReview} className="font-body text-xs font-semibold text-[#1E4FD6]">Post</button>
                </div>
              </div>
            </div>
          )}

          <div className="border-t border-[#E4E7EC] pt-3 flex flex-col gap-3">
            <span className="font-body text-xs font-semibold text-[#101828]">Comments</span>
            {localComments.map((c, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-7 h-7 rounded-full bg-[#EEF1F6] flex items-center justify-center shrink-0"><User size={13} className="text-[#667085]" /></div>
                <div><span className="font-mono text-[11px] text-[#667085]">{c.user}</span><p className="font-body text-sm text-[#101828]/85">{c.text}</p></div>
              </div>
            ))}
            <div className="flex items-center gap-2">
              <input ref={inputRef} value={commentDraft} onChange={(e) => setCommentDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && postComment()} placeholder="Add a comment" className="flex-1 border border-[#E4E7EC] rounded-full px-3 py-1.5 font-body text-sm outline-none" />
              <button onClick={postComment} className="font-body text-xs font-semibold text-[#1E4FD6]">Post</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelinePost({ post, onOpen, onOpenProfile }) {
  const frame = post.sponsored ? FRAME_STYLES.find((f) => f.id === post.frameId) : null;
  return (
    <div onClick={() => onOpen(post)} className="bg-white rounded-xl p-4 border border-[#E4E7EC] cursor-pointer">
      <div className="flex items-center justify-between mb-2">
        <button onClick={(e) => { e.stopPropagation(); onOpenProfile(post.person); }}><PersonTag id={post.person} /></button>
        <span className="font-mono text-[10px] text-[#667085]">{post.time}</span>
      </div>
      {post.sponsored && (
        <div className="flex items-center gap-1 font-mono text-[9px] rounded-full px-2 py-0.5 w-fit mb-2" style={{ backgroundColor: frame ? frame.bg : "#101828", color: frame ? frame.fg : "#fff" }}>
          <Megaphone size={9} /> Sponsored · Tycoon Ads
        </div>
      )}
      <p className="font-body text-sm text-[#101828]/80 leading-relaxed mb-2">{post.text}</p>
      {post.promoCode && (
        <button onClick={(e) => { e.stopPropagation(); try { navigator.clipboard.writeText(post.promoCode); } catch (err) {} }} className="flex items-center gap-1.5 font-mono text-[10px] text-[#0F9D58] bg-[#EAF9F0] border border-[#BEEBD3] rounded-md px-2 py-1 w-fit mb-2">
          <Tag size={10} /> Use code <b>{post.promoCode}</b>
        </button>
      )}
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2">
          {post.tags.map((t) => <span key={t} className="font-mono text-[10px] text-[#1E4FD6]">#{t}</span>)}
        </div>
      )}
      {(post.kind === "video" || post.kind === "photo") && <MediaThumb kind={post.kind} />}
      <EngagementBar itemId={post.id} views={post.views} onComment={(e) => { e.stopPropagation(); onOpen(post); }} />
    </div>
  );
}

function GroupBuyBar({ groupBuy, onJoin, myId, price }) {
  const joined = groupBuy.joined.includes(myId);
  const count = groupBuy.joined.length + (joined ? 0 : 0);
  const pct = Math.min(100, (groupBuy.joined.length / groupBuy.target) * 100);
  const unlocked = groupBuy.joined.length >= groupBuy.target;
  const discounted = (price * (1 - groupBuy.discountPct / 100)).toFixed(2);
  return (
    <div className="mt-1.5 bg-[#F3F0FF] border border-[#E4DBFF] rounded-md p-2" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center justify-between mb-1">
        <span className="font-mono text-[9px] text-[#7C3AED] flex items-center gap-1"><User size={10} /> {groupBuy.joined.length}/{groupBuy.target} joined</span>
        <span className="font-mono text-[9px] text-[#7C3AED] font-bold">{unlocked ? `$${discounted} unlocked!` : `${groupBuy.discountPct}% off at goal`}</span>
      </div>
      <div className="h-1.5 bg-white rounded-full overflow-hidden mb-1.5"><div className="h-full bg-[#7C3AED]" style={{ width: `${pct}%` }} /></div>
      <button onClick={() => onJoin(groupBuy.productId)} disabled={joined} className={`w-full font-body text-[10px] font-semibold rounded-md py-1 ${joined ? "bg-[#EEF1F6] text-[#98A2B3]" : "bg-[#7C3AED] text-white"}`}>{joined ? "You've joined" : "Join group buy"}</button>
    </div>
  );
}

function MarketCard({ p, onOpen, onOpenProfile, onAdvertise, showAdCta, groupBuy, onJoinGroupBuy, myId }) {
  return (
    <div onClick={() => onOpen(p)} className="bg-white rounded-xl overflow-hidden border border-[#E4E7EC] flex flex-col cursor-pointer">
      <div className="h-28 bg-gradient-to-br from-[#EEF1F6] to-[#E3E7EE] flex items-center justify-center"><Package size={28} className="text-[#1E4FD6]/60" /></div>
      <div className="p-3 flex flex-col gap-1">
        <button onClick={(e) => { e.stopPropagation(); onOpenProfile(p.person); }} className="w-fit"><PersonTag id={p.person} /></button>
        <SellerRatingBadge id={p.person} />
        <div className="font-body text-[#101828] text-sm font-medium leading-snug">{p.name}</div>
        {p.category && <span className="font-mono text-[9px] text-[#667085] w-fit">{categoryOf(p.category).icon} {p.extraAttr || categoryOf(p.category).label}</span>}
        {p.openForAds && showAdCta && <AdBadge onClick={() => onAdvertise(p.id)} />}
        <div className="flex items-center justify-between mt-1.5"><PriceLocationTag price={p.price} location={p.location} /></div>
        <div className="flex items-center justify-end mt-0.5"><span className="font-mono text-[10px] text-[#667085]">{p.stock} left</span></div>
        {groupBuy && <GroupBuyBar groupBuy={{ ...groupBuy, productId: p.id }} onJoin={onJoinGroupBuy} myId={myId} price={p.price} />}
        <BuyAddButtons product={p} />
      </div>
    </div>
  );
}

function DailyCard({ p, onOpen, onOpenProfile }) {
  return (
    <div onClick={() => onOpen(p)} className="bg-white rounded-xl overflow-hidden border border-[#E4E7EC] flex flex-col cursor-pointer">
      <MediaThumb kind={p.kind} />
      <div className="p-3 flex flex-col gap-1">
        <button onClick={(e) => { e.stopPropagation(); onOpenProfile(p.person); }} className="w-fit"><PersonTag id={p.person} /></button>
        <SellerRatingBadge id={p.person} />
        <div className="font-body text-[#101828] text-sm font-medium leading-snug">{p.name}</div>
        {p.category && <span className="font-mono text-[9px] text-[#667085] w-fit">{categoryOf(p.category).icon} {categoryOf(p.category).label}</span>}
        <div className="flex items-center justify-between mt-1.5"><PriceLocationTag price={p.price} location={p.location} /></div>
        <div className="flex items-center justify-end mt-0.5"><span className="font-mono text-[10px] text-[#667085]">{p.stock} left</span></div>
        <EngagementBar itemId={p.id} views={p.views} compact onComment={(e) => { e.stopPropagation(); onOpen(p); }} />
        <BuyAddButtons product={p} />
      </div>
    </div>
  );
}

// ---------- Composer (FAB modal) ----------
function QuickPostModal({ onClose, onSubmit }) {
  const [text, setText] = useState("");
  const MAX = 180;
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-center items-end">
      <div className="w-full max-w-md bg-white rounded-t-2xl overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-[#E4E7EC] px-4 py-3 flex items-center justify-between">
          <span className="font-body text-sm font-semibold text-[#101828]">Say something in DailyMarket</span>
          <button onClick={onClose} className="text-[#667085]"><X size={20} /></button>
        </div>
        <div className="p-4 flex flex-col gap-3">
          <div className="bg-[#EAF0FF] rounded-md px-3 py-2 font-body text-xs text-[#101828]/80">Buyers get a short written post here — no photos, video, or product listings. Product listings and live selling are reserved for verified sellers.</div>
          <textarea value={text} onChange={(e) => setText(e.target.value.slice(0, MAX))} placeholder="What's on your mind about today's DailyMarket?" rows={3} className="w-full border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none resize-none" />
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-[#98A2B3]">{text.length}/{MAX}</span>
            <button onClick={() => text.trim() && onSubmit(text.trim())} disabled={!text.trim()} className={`font-body text-sm font-semibold rounded-md px-5 py-2 ${text.trim() ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}>Post</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComposerModal({ mode, onClose, onSubmit, restriction, sellerCategory, initialMedia }) {
  const [text, setText] = useState("");
  const [media, setMedia] = useState(initialMedia || "none"); // none | photo | video
  const [showEmoji, setShowEmoji] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [extraAttr, setExtraAttr] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [promoCode, setPromoCode] = useState("");

  const isListing = mode === "dailymarket" || mode === "market";
  const catInfo = sellerCategory ? categoryOf(sellerCategory) : null;
  const canPost = !restriction && text.trim() && (!isListing || (name.trim() && price));

  const submit = () => {
    if (!canPost) return;
    const tags = hashtags.trim() ? hashtags.trim().split(/[\s,]+/).map((t) => t.replace(/^#/, "")).filter(Boolean) : [];
    onSubmit({ text: text.trim(), kind: media === "none" ? "text" : media, name: name.trim(), price: Number(price) || 0, location: location.trim(), extraAttr: extraAttr.trim(), category: sellerCategory || null, tags, promoCode: promoCode.trim() || null });
    onClose();
  };

  const titleMap = { timeline: "New post", dailymarket: "New DailyMarket listing", market: "New Market listing" };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-center items-end">
      <div className="w-full max-w-md bg-white rounded-t-2xl overflow-y-auto max-h-[85vh]">
        <div className="sticky top-0 bg-white border-b border-[#E4E7EC] px-4 py-3 flex items-center justify-between">
          <span className="font-body text-sm font-semibold text-[#101828]">{titleMap[mode]}</span>
          <button onClick={onClose} className="text-[#667085]"><X size={20} /></button>
        </div>

        <div className="p-4 flex flex-col gap-3">
          {restriction && <div className="bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] font-body text-xs rounded-md px-3 py-2">{restriction}</div>}
          {isListing && catInfo && (
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#1E4FD6] bg-[#EAF0FF] rounded-md px-2 py-1.5 w-fit"><Tag size={11} />{catInfo.icon} {catInfo.label}</div>
          )}

          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={isListing ? "Describe the listing..." : "Write something..."} rows={3} className="w-full border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none resize-none" />

          {isListing && (
            <div className="flex flex-col gap-2">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Product name" className="w-full border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" />
              <div className="flex gap-2">
                <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price ($)" className="flex-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" />
                <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" className="flex-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" />
              </div>
              {catInfo && (
                <input value={extraAttr} onChange={(e) => setExtraAttr(e.target.value)} placeholder={catInfo.extraLabel} className="w-full border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" />
              )}
            </div>
          )}

          <input value={hashtags} onChange={(e) => setHashtags(e.target.value)} placeholder="Hashtags (e.g. #handmade #lagos)" className="w-full border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" />
          {sellerCategory && <input value={promoCode} onChange={(e) => setPromoCode(e.target.value.toUpperCase())} placeholder="Promo code (optional, e.g. SAVE20)" className="w-full border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" />}

          <div className="flex items-center gap-2">
            <button onClick={() => setMedia(media === "photo" ? "none" : "photo")} title="Attach photo" className={`w-9 h-9 rounded-full flex items-center justify-center border ${media === "photo" ? "bg-[#1E4FD6] border-[#1E4FD6] text-white" : "bg-white border-[#E4E7EC] text-[#667085]"}`}><ImageIcon size={16} /></button>
            <button onClick={() => setMedia(media === "video" ? "none" : "video")} title="Attach video" className={`w-9 h-9 rounded-full flex items-center justify-center border ${media === "video" ? "bg-[#1E4FD6] border-[#1E4FD6] text-white" : "bg-white border-[#E4E7EC] text-[#667085]"}`}><VideoIcon size={16} /></button>
            <button title="Attachment" className="w-9 h-9 rounded-full flex items-center justify-center border bg-white border-[#E4E7EC] text-[#667085]"><Paperclip size={16} /></button>
            <div className="relative">
              <button onClick={() => setShowEmoji(!showEmoji)} title="Emoji" className="w-9 h-9 rounded-full flex items-center justify-center border bg-white border-[#E4E7EC] text-[#667085]"><Smile size={16} /></button>
              {showEmoji && (
                <div className="absolute bottom-11 left-0 bg-white border border-[#E4E7EC] rounded-xl shadow-lg p-2 flex gap-1 flex-wrap w-44 z-10">
                  {EMOJIS.map((em) => <button key={em} onClick={() => { setText((t) => t + em); setShowEmoji(false); }} className="text-lg hover:scale-110 transition-transform">{em}</button>)}
                </div>
              )}
            </div>
            {media !== "none" && <span className="font-mono text-[10px] text-[#667085]">{media} attached</span>}
          </div>

          <button onClick={submit} disabled={!canPost} className={`font-body text-sm font-semibold rounded-md py-2.5 mt-1 ${canPost ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}>
            {isListing ? "Publish listing" : "Post"}
          </button>
        </div>
      </div>
    </div>
  );
}

function FAB({ actions }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/20" onClick={close} />}
      <div className="fixed bottom-20 right-1/2 translate-x-[calc(50%-1rem)] sm:translate-x-0 sm:right-[calc(50%-14rem)] z-40 flex flex-col items-end gap-3">
        {open && actions.map((a, i) => (
          <button
            key={a.id}
            onClick={() => { a.onClick(); close(); }}
            className="flex items-center gap-2.5 transition-all duration-200"
            style={{ animation: `tycoon-fab-in 0.18s ease ${i * 0.03}s both` }}
          >
            <span className="font-body text-xs font-medium text-white bg-[#101828] rounded-full px-3 py-1.5 shadow">{a.label}</span>
            <span className="w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center border border-[#E4E7EC]" style={a.disabled ? { opacity: 0.5 } : undefined}>
              <a.icon size={18} className={a.color || "text-[#1E4FD6]"} />
            </span>
          </button>
        ))}
        <button
          onClick={() => setOpen(!open)}
          className={`w-14 h-14 rounded-full text-white shadow-lg flex items-center justify-center transition-all duration-200 ${open ? "bg-[#101828] rotate-45" : "bg-[#1E4FD6] hover:bg-[#3868E0]"}`}
        >
          <Plus size={26} />
        </button>
      </div>
    </>
  );
}

// ---------- Tab views ----------
const TIMELINE_FILTERS = [{ value: "all", label: "All" }, { value: "written", label: "Written" }, { value: "video", label: "Short videos" }];

function TimelineView({ onOpenProfile, socialLiveSessions }) {
  const { timelinePosts } = useContext(DataContext);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [openLive, setOpenLive] = useState(null);
  const loading = useTabLoading("timeline-" + filter);
  const posts = timelinePosts.filter((post) => filter === "all" ? true : filter === "video" ? post.kind === "video" : post.kind === "text" || post.kind === "photo");
  return (
    <div className="px-4 pb-24 pt-3">
      <FilterBar value={filter} onChange={setFilter} options={TIMELINE_FILTERS} />
      {loading ? <SkeletonCards rows count={3} /> : filter === "video" ? (
        <ShortsFeed items={posts} isProduct={false} onOpen={setSelected} onOpenProfile={onOpenProfile} />
      ) : (
        <div className="flex flex-col gap-3">
          {filter === "all" && socialLiveSessions.map((s) => <LiveCard key={s.id} session={s} onOpen={setOpenLive} onOpenProfile={onOpenProfile} />)}
          {posts.length ? posts.map((post) => <TimelinePost key={post.id} post={post} onOpen={setSelected} onOpenProfile={onOpenProfile} />) : <EmptyState icon={Home} text="No posts match this filter yet. Follow more people or switch filters." />}
        </div>
      )}
      {openLive && <LiveSessionView session={openLive} onClose={() => setOpenLive(null)} onOpenProfile={onOpenProfile} />}
      <DetailModal item={selected} isProduct={false} onClose={() => setSelected(null)} onOpenProfile={onOpenProfile} />
    </div>
  );
}

const SORT_OPTIONS = [{ value: "relevance", label: "Relevance" }, { value: "price_asc", label: "Price: low to high" }, { value: "price_desc", label: "Price: high to low" }];

function MarketFilterPanel({ sort, setSort, verifiedOnly, setVerifiedOnly, category, setCategory, onClose }) {
  return (
    <div className="absolute right-4 top-14 z-20 w-64 bg-white rounded-xl border border-[#E4E7EC] shadow-lg p-4 max-h-[70vh] overflow-y-auto">
      <div className="flex items-center justify-between mb-3"><span className="font-body text-sm font-semibold text-[#101828]">Filter search</span><button onClick={onClose} className="text-[#667085]"><X size={16} /></button></div>
      <div className="mb-4">
        <span className="font-mono text-[10px] text-[#667085] uppercase">Sort by</span>
        <div className="flex flex-col gap-1.5 mt-2">
          {SORT_OPTIONS.map((opt) => (<button key={opt.value} onClick={() => setSort(opt.value)} className="flex items-center justify-between font-body text-sm text-[#101828] py-1">{opt.label}{sort === opt.value && <Check size={15} className="text-[#1E4FD6]" />}</button>))}
        </div>
      </div>
      <div className="mb-4">
        <span className="font-mono text-[10px] text-[#667085] uppercase">Sellers</span>
        <button onClick={() => setVerifiedOnly(!verifiedOnly)} className="flex items-center justify-between w-full font-body text-sm text-[#101828] py-2 mt-1">
          Verified sellers only
          <div className={`w-9 h-5 rounded-full flex items-center px-0.5 transition-colors ${verifiedOnly ? "bg-[#1E4FD6] justify-end" : "bg-[#E4E7EC] justify-start"}`}><div className="w-4 h-4 rounded-full bg-white" /></div>
        </button>
      </div>
      <div>
        <span className="font-mono text-[10px] text-[#667085] uppercase">Category</span>
        <div className="flex flex-col gap-1 mt-2">
          <button onClick={() => setCategory(null)} className="flex items-center justify-between font-body text-sm text-[#101828] py-1">All categories{!category && <Check size={15} className="text-[#1E4FD6]" />}</button>
          {SELLER_CATEGORIES.map((c) => (<button key={c.id} onClick={() => setCategory(c.id)} className="flex items-center justify-between font-body text-sm text-[#101828] py-1"><span>{c.icon} {c.label}</span>{category === c.id && <Check size={15} className="text-[#1E4FD6]" />}</button>))}
        </div>
      </div>
    </div>
  );
}

function MarketView({ onOpenProfile, onAdvertise, accountType, groupBuys, onJoinGroupBuy, myId, purchasedIds }) {
  const { marketProducts } = useContext(DataContext);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [sort, setSort] = useState("relevance");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [category, setCategory] = useState(null);
  const loading = useTabLoading("market");

  const products = useMemo(() => {
    let list = marketProducts.filter((p) => {
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || p.name.toLowerCase().includes(q) || PEOPLE[p.person].name.toLowerCase().includes(q);
      const matchesVerified = !verifiedOnly || PEOPLE[p.person].verified;
      const matchesCategory = !category || p.category === category;
      return matchesQuery && matchesVerified && matchesCategory;
    });
    if (sort === "price_asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [marketProducts, query, sort, verifiedOnly, category]);

  const activeFilterCount = (verifiedOnly ? 1 : 0) + (sort !== "relevance" ? 1 : 0) + (category ? 1 : 0);

  return (
    <div className="px-4 pb-24 pt-3 relative">
      <div className="flex items-center justify-between mb-3"><h2 className="font-display text-lg text-[#101828]">Market</h2><span className="font-mono text-[10px] text-[#667085]">any seller, verified or not</span></div>
      <div className="flex items-center gap-2 mb-3">
        <div className="flex-1 flex items-center gap-2 bg-white border border-[#E4E7EC] rounded-full px-3 py-2">
          <Search size={16} className="text-[#667085]" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products or stores" className="flex-1 bg-transparent outline-none font-body text-sm text-[#101828] placeholder:text-[#98A2B3]" />
          {query && <button onClick={() => setQuery("")} className="text-[#667085]"><X size={14} /></button>}
        </div>
        <button onClick={() => setFilterOpen(!filterOpen)} className={`relative flex items-center justify-center w-10 h-10 rounded-full border ${filterOpen || activeFilterCount ? "bg-[#1E4FD6] border-[#1E4FD6] text-white" : "bg-white border-[#E4E7EC] text-[#667085]"}`}>
          <SlidersHorizontal size={16} />
          {activeFilterCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#0F9D58] text-white font-mono text-[9px] flex items-center justify-center">{activeFilterCount}</span>}
        </button>
      </div>
      {filterOpen && <MarketFilterPanel sort={sort} setSort={setSort} verifiedOnly={verifiedOnly} setVerifiedOnly={setVerifiedOnly} category={category} setCategory={setCategory} onClose={() => setFilterOpen(false)} />}
      {loading ? <SkeletonCards count={4} /> : (
        <div className="grid grid-cols-2 gap-3">
          {products.length ? products.map((p) => <MarketCard key={p.id} p={p} onOpen={setSelected} onOpenProfile={onOpenProfile} onAdvertise={onAdvertise} showAdCta={accountType === "normal"} groupBuy={groupBuys[p.id]} onJoinGroupBuy={onJoinGroupBuy} myId={myId} />) : <div className="col-span-2"><EmptyState icon={Search} text="No products match your search. Try a different term or clear filters." /></div>}
        </div>
      )}
      <DetailModal item={selected} isProduct={true} onClose={() => setSelected(null)} onOpenProfile={onOpenProfile} onAdvertise={onAdvertise} purchasedIds={purchasedIds} />
    </div>
  );
}

const DAILY_FILTERS = [{ value: "all", label: "All" }, { value: "photo", label: "Photos" }, { value: "video", label: "Short videos" }];

function LiveBadge() {
  return (
    <div className="absolute top-2 left-2 flex items-center gap-1 bg-[#DC2626] rounded-full px-2 py-0.5">
      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
      <span className="font-mono text-[9px] text-white font-bold">LIVE</span>
    </div>
  );
}

function useLiveViewers(base) {
  const [viewers, setViewers] = useState(base);
  useEffect(() => { const t = setInterval(() => setViewers((v) => Math.max(3, v + Math.floor(Math.random() * 7) - 3)), 2000); return () => clearInterval(t); }, []);
  return viewers;
}

function LiveCard({ session, onOpen, onOpenProfile }) {
  const viewers = useLiveViewers(session.viewers);
  return (
    <div onClick={() => onOpen(session)} className="col-span-2 bg-gradient-to-br from-[#1B2436] to-[#0E1420] rounded-xl overflow-hidden relative h-40 cursor-pointer">
      <LiveBadge />
      <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/40 rounded-full px-2 py-0.5"><Eye size={10} className="text-white" /><span className="font-mono text-[9px] text-white">{viewers}</span></div>
      <div className="absolute inset-0 flex items-center justify-center"><Play size={34} className="text-white/25" /></div>
      <div className="absolute left-3 right-3 bottom-3">
        <button onClick={(e) => { e.stopPropagation(); onOpenProfile(session.person); }} className="font-body text-sm text-white font-medium">{PEOPLE[session.person].name}</button>
        <p className="font-body text-xs text-white/80">{session.product ? `${session.product} · live now` : "Live now"}</p>
      </div>
    </div>
  );
}

function LiveSessionView({ session, onClose, onOpenProfile }) {
  const viewers = useLiveViewers(session.viewers);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([{ user: "diegom", text: session.product ? "how much for shipping?" : "hey! good to see you live" }, { user: "aishaw", text: "🔥🔥" }]);
  return (
    <div className="fixed inset-0 z-50 bg-black flex justify-center">
      <div className="w-full max-w-md h-full relative bg-gradient-to-br from-[#1B2436] to-[#0E1420]">
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <LiveBadge />
            <div className="flex items-center gap-1 bg-black/40 rounded-full px-2 py-0.5"><Eye size={10} className="text-white" /><span className="font-mono text-[9px] text-white">{viewers}</span></div>
          </div>
          <button onClick={onClose} className="text-white"><X size={22} /></button>
        </div>
        <div className="absolute inset-0 flex items-center justify-center"><Play size={44} className="text-white/20" /></div>
        <div className="absolute left-3 right-3 bottom-24 flex flex-col gap-1.5 max-h-40 overflow-y-auto no-scrollbar">
          {comments.map((c, i) => <div key={i} className="font-body text-xs text-white/90 bg-black/30 rounded-full px-2 py-1 w-fit"><b>{c.user}:</b> {c.text}</div>)}
        </div>
        <div className="absolute left-3 right-3 bottom-16">
          <button onClick={(e) => { e.stopPropagation(); onOpenProfile(session.person); }} className="font-body text-sm text-white font-semibold">{PEOPLE[session.person].name}</button>
          {session.product ? (
            <>
              <p className="font-body text-xs text-white/80 mb-2">{session.product} — <span className="font-mono">${session.price}</span></p>
              <button className="bg-white text-[#101828] font-body text-xs font-semibold rounded-md px-4 py-1.5">Buy now — live price</button>
            </>
          ) : (
            <p className="font-body text-xs text-white/80 mb-2">Live on Explore</p>
          )}
        </div>
        <div className="absolute left-3 right-3 bottom-3 flex items-center gap-2">
          <input value={comment} onChange={(e) => setComment(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && comment.trim()) { setComments((c) => [...c, { user: "you", text: comment.trim() }]); setComment(""); } }} placeholder="Say something..." className="flex-1 bg-black/40 text-white placeholder:text-white/50 rounded-full px-3 py-2 font-body text-sm outline-none" />
        </div>
      </div>
    </div>
  );
}

function StreakBadge({ streak }) {
  return (
    <div className="flex items-center gap-1 bg-[#FEF3C7] border border-[#FDE68A] rounded-full px-2 py-0.5">
      <span className="text-xs">🔥</span><span className="font-mono text-[9px] text-[#B45309] font-bold">{streak}-day streak</span>
    </div>
  );
}

function DailyMarketView({ accountType, onOpenProfile, onAdvertise, sellerVerified, streak, liveSessions, onGoLive, myId, purchasedIds, dailyPosts }) {
  const { dailyProducts } = useContext(DataContext);
  const { isOpen, countdown } = useDailyMarketWindow();
  const [filter, setFilter] = useState("all");
  const [category, setCategory] = useState("");
  const [selected, setSelected] = useState(null);
  const [openLive, setOpenLive] = useState(null);
  const loading = useTabLoading("daily-" + filter + category);
  const products = dailyProducts.filter((p) => (filter === "all" || p.kind === filter) && (!category || p.category === category));
  const isVerifiedSeller = accountType === "seller" && sellerVerified;

  return (
    <div className="px-4 pb-24 pt-3">
      <div className="flex items-center justify-between mb-1"><h2 className="font-display text-lg text-[#101828]">DailyMarket</h2><span className={`font-mono text-[10px] ${isOpen ? "text-[#0F9D58]" : "text-[#667085]"}`}>{isOpen ? "open · closes in" : "closed · opens in"} {countdown}</span></div>
      <div className="flex items-center justify-between mb-3">
        <p className="font-body text-xs text-[#667085]">The stalls of Tycoon — verified sellers list & flaunt here. Everyone else can shop, comment, and post a quick word.</p>
        {streak > 0 && <StreakBadge streak={streak} />}
      </div>
      <div className="flex items-center gap-2 mb-3">
        <FilterBar value={filter} onChange={setFilter} options={DAILY_FILTERS} />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="font-mono text-[10px] border border-[#E4E7EC] rounded-full px-2 py-1.5 text-[#667085] bg-white mb-3 h-fit">
          <option value="">All categories</option>
          {SELLER_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
        </select>
      </div>
      {!isOpen && (
        <div className="bg-white rounded-xl p-6 border border-[#E4E7EC] flex flex-col items-center text-center mb-4">
          <Lock size={22} className="text-[#667085] mb-2" />
          <p className="font-body text-sm text-[#101828]/80">DailyMarket is closed right now.</p>
          <p className="font-mono text-xs text-[#1E4FD6] mt-1">Reopens in {countdown}</p>
        </div>
      )}
      <div className={!isOpen ? "opacity-40 pointer-events-none" : ""}>
        {loading ? <SkeletonCards count={4} /> : filter === "video" ? (
          <ShortsFeed items={products} isProduct={true} onOpen={setSelected} onOpenProfile={onOpenProfile} />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {liveSessions.filter((s) => s.product).length > 0 && filter === "all" && liveSessions.filter((s) => s.product).map((s) => <LiveCard key={s.id} session={s} onOpen={setOpenLive} onOpenProfile={onOpenProfile} />)}
            {products.length ? products.map((p) => <DailyCard key={p.id} p={p} onOpen={setSelected} onOpenProfile={onOpenProfile} />) : (liveSessions.length === 0 || filter !== "all") && <div className="col-span-2"><EmptyState icon={Clock} text="No listings match this filter." /></div>}
          </div>
        )}
      </div>

      {filter === "all" && (
        <div className="mt-4">
          <SectionLabel>Stall chatter</SectionLabel>
          {dailyPosts.length === 0 ? (
            <p className="font-body text-xs text-[#667085] text-center py-3">No comments from shoppers yet today.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {dailyPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-xl p-3 border border-[#E4E7EC]">
                  <div className="flex items-center justify-between mb-1">
                    <button onClick={() => onOpenProfile(post.person)}><PersonTag id={post.person} /></button>
                    <span className="font-mono text-[10px] text-[#667085]">{post.time}</span>
                  </div>
                  {post.sponsored && (() => {
                    const frame = FRAME_STYLES.find((f) => f.id === post.frameId);
                    return (
                      <div className="flex items-center gap-1 font-mono text-[9px] rounded-full px-2 py-0.5 w-fit mb-1.5" style={{ backgroundColor: frame ? frame.bg : "#101828", color: frame ? frame.fg : "#fff" }}>
                        <Megaphone size={9} /> Sponsored · Tycoon Ads
                      </div>
                    );
                  })()}
                  <p className="font-body text-sm text-[#101828]/80">{post.text}</p>
                  <EngagementBar itemId={post.id} onComment={() => {}} compact />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {openLive && <LiveSessionView session={openLive} onClose={() => setOpenLive(null)} onOpenProfile={onOpenProfile} />}
      <DetailModal item={selected} isProduct={true} onClose={() => setSelected(null)} onOpenProfile={onOpenProfile} onAdvertise={onAdvertise} purchasedIds={purchasedIds} />
      {accountType === "seller" && (
        <div className="mt-4 bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-center justify-between">
          <span className="font-body text-xs text-[#101828]/80">{isVerifiedSeller ? "You're verified — flaunt it with listings, ads, and live selling." : "Get verified to unlock listings, ads, and live selling here."}</span>
          {isVerifiedSeller ? (
            <button onClick={onGoLive} className="flex items-center gap-1 font-body text-xs font-semibold text-white bg-[#DC2626] rounded-full px-3 py-1.5"><span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />Go Live</button>
          ) : <BadgeCheck size={14} className="text-[#667085]" />}
        </div>
      )}
    </div>
  );
}

function SectionLabel({ children }) { return <h3 className="font-mono text-[10px] text-[#667085] uppercase tracking-wide mb-2">{children}</h3>; }

function EmptyState({ icon: Icon, text }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 gap-2">
      <div className="w-12 h-12 rounded-full bg-[#EEF1F6] flex items-center justify-center"><Icon size={20} className="text-[#98A2B3]" /></div>
      <p className="font-body text-sm text-[#667085] text-center max-w-[220px]">{text}</p>
    </div>
  );
}

function SkeletonCards({ count = 4, rows = false }) {
  return (
    <div className={rows ? "flex flex-col gap-3" : "grid grid-cols-2 gap-3"}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`bg-white rounded-xl border border-[#E4E7EC] overflow-hidden animate-pulse ${rows ? "p-4" : ""}`}>
          {!rows && <div className="h-28 bg-[#EEF1F6]" />}
          <div className={rows ? "flex flex-col gap-2" : "p-3 flex flex-col gap-2"}>
            <div className="h-3 bg-[#EEF1F6] rounded w-2/3" />
            <div className="h-3 bg-[#EEF1F6] rounded w-1/2" />
            {rows && <div className="h-3 bg-[#EEF1F6] rounded w-full" />}
          </div>
        </div>
      ))}
    </div>
  );
}

function useTabLoading(dep) {
  const [loading, setLoading] = useState(true);
  useEffect(() => { setLoading(true); const t = setTimeout(() => setLoading(false), 450); return () => clearTimeout(t); }, [dep]);
  return loading;
}

// ---------- Dashboard ----------
function DashboardView({ accountType, myId, onOpenProfile, onNavigate, adRequests, respondToAd, adEligible, toggleAdEligible, onNewListing, onOpenFollowers, sellerVerified, normalVerified, myDisplayName, kyc, loyaltyPoints, myCategory, myCountry, myRegion, myCurrency, sales, tycoonAds }) {
  const { inventory } = useContext(DataContext);
  const me = PEOPLE[myId];
  const displayName = myDisplayName || me.name;
  const countryObj = ECOWAS_COUNTRIES.find((c) => c.code === myCountry);
  const catInfo = myCategory ? categoryOf(myCategory) : null;

  if (accountType === "seller") {
    const incoming = adRequests.filter((r) => r.sellerId === myId);
    const mySales = sales.filter((s) => s.sellerId === myId);
    const myAds = tycoonAds.filter((a) => a.sellerId === myId);
    return (
      <div className="px-4 pb-24 pt-3 flex flex-col gap-5">
        <h2 className="font-display text-lg text-[#101828]">Dashboard</h2>

        <div>
          <SectionLabel>Profile</SectionLabel>
          <div className="bg-white rounded-xl p-4 border border-[#E4E7EC] flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-[#EEF1F6] flex items-center justify-center"><User size={22} className="text-[#1E4FD6]" /></div>
            <div className="flex-1"><div className="flex items-center gap-1 font-display text-base text-[#101828]">{displayName}{sellerVerified && <VSBBadge size="lg" />}</div><div className="font-mono text-xs text-[#667085]">{me.handle} · {sellerVerified ? "verified seller" : "unverified seller"}</div></div>
            <button onClick={() => onOpenProfile(myId)} className="font-body text-xs text-[#1E4FD6]">View page</button>
          </div>
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            {catInfo && <span className="flex items-center gap-1 font-mono text-[9px] text-[#1E4FD6] bg-[#EAF0FF] rounded-full px-2 py-0.5">{catInfo.icon} {catInfo.label}</span>}
            {countryObj && <span className="flex items-center gap-1 font-mono text-[9px] text-[#667085] bg-[#EEF1F6] rounded-full px-2 py-0.5"><Globe size={9} /> {myRegion}, {countryObj.name} · {myCurrency}</span>}
          </div>
          {!sellerVerified && (
            <button onClick={() => onNavigate("verification")} className="w-full mt-2 flex items-center justify-between bg-[#FEF3C7] border border-[#FDE68A] rounded-xl px-3 py-2">
              <span className="font-body text-xs text-[#B45309]">{kyc && kyc.nin ? "KYC on file — subscribe to get verified" : "Complete NIN & CAC KYC to get verified"}</span>
              <ChevronRight size={14} className="text-[#B45309]" />
            </button>
          )}
          <div className="flex items-center gap-4 mt-2 px-1">
            <button onClick={() => onOpenFollowers(myId, "followers")} className="font-body text-xs text-[#667085]"><b className="text-[#101828]">{me.followers}</b> followers</button>
            <button onClick={() => onOpenFollowers(myId, "following")} className="font-body text-xs text-[#667085]"><b className="text-[#101828]">{me.following}</b> following</button>
          </div>
        </div>

        <div>
          <SectionLabel>Performance</SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-3 border border-[#E4E7EC]"><div className="flex items-center gap-1 text-[#667085] mb-1"><WalletIcon size={13} /><span className="font-mono text-[10px]">REVENUE</span></div><div className="font-mono text-lg text-[#1E4FD6]">${SELLER_STATS.revenue}</div></div>
            <div className="bg-white rounded-xl p-3 border border-[#E4E7EC]"><div className="flex items-center gap-1 text-[#667085] mb-1"><Package size={13} /><span className="font-mono text-[10px]">ORDERS</span></div><div className="font-mono text-lg text-[#101828]">{SELLER_STATS.orders}</div></div>
            <div className="bg-white rounded-xl p-3 border border-[#E4E7EC]"><div className="flex items-center gap-1 text-[#667085] mb-1"><BarChart2 size={13} /><span className="font-mono text-[10px]">VIEWS</span></div><div className="font-mono text-lg text-[#101828]">{SELLER_STATS.views}</div></div>
            <div className="bg-white rounded-xl p-3 border border-[#E4E7EC]"><div className="flex items-center gap-1 text-[#667085] mb-1"><User size={13} /><span className="font-mono text-[10px]">FOLLOWERS</span></div><div className="font-mono text-lg text-[#101828]">{SELLER_STATS.followers}</div></div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2"><SectionLabel>Inventory</SectionLabel><button onClick={onNewListing} className="flex items-center gap-1 text-[#1E4FD6] font-body text-xs"><Plus size={13} /> New listing</button></div>
          <div className="flex flex-col gap-2">
            {inventory.map((l) => {
              const marketMatch = l.marketId;
              return (
                <div key={l.id} className="bg-white rounded-xl p-3 border border-[#E4E7EC]">
                  <div className="flex items-center justify-between">
                    <div><div className="font-body text-sm text-[#101828]">{l.name}</div><div className="font-mono text-[10px] text-[#667085]">{l.channel} · {l.stock} in stock · {l.sold} sold</div></div>
                    {l.stock === 0 ? <span className="font-mono text-[9px] text-white bg-[#DC2626] rounded px-1.5 py-0.5">RESTOCK</span> : <ChevronRight size={16} className="text-[#667085]" />}
                  </div>
                  {marketMatch && (
                    <button onClick={() => toggleAdEligible(marketMatch)} className="flex items-center justify-between w-full mt-2 pt-2 border-t border-[#E4E7EC]">
                      <span className="flex items-center gap-1 font-body text-xs text-[#101828]"><Megaphone size={12} className="text-[#B45309]" /> Open to advertising requests</span>
                      <div className={`w-9 h-5 rounded-full flex items-center px-0.5 transition-colors ${adEligible.has(marketMatch) ? "bg-[#1E4FD6] justify-end" : "bg-[#E4E7EC] justify-start"}`}><div className="w-4 h-4 rounded-full bg-white" /></div>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <SectionLabel>Sales</SectionLabel>
          <div className="flex flex-col gap-2">
            {mySales.length === 0 && <p className="font-body text-sm text-[#667085] text-center py-4">No sales yet.</p>}
            {mySales.map((s) => (
              <div key={s.subOrderId} className="bg-white rounded-xl p-3 border border-[#E4E7EC]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-body text-sm text-[#101828] font-medium">{s.item}</span>
                  <span className={`font-mono text-[9px] rounded px-1.5 py-0.5 ${s.status.includes("escrow") ? "text-[#B45309] bg-[#FEF3C7]" : "text-white bg-[#0F9D58]"}`}>{s.status}</span>
                </div>
                <div className="font-mono text-[10px] text-[#667085] mb-1.5">{s.subOrderId} · {s.buyer}</div>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#667085]">Sold for ${s.subtotal.toFixed(2)} − {s.feePct}% fee (${s.feeAmount.toFixed(2)})</span>
                  <span className="text-[#0F9D58] font-bold">${s.payout.toFixed(2)} to you</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Your Tycoon Ads</SectionLabel>
          <div className="flex flex-col gap-2">
            {myAds.length === 0 && <p className="font-body text-sm text-[#667085] text-center py-4">No ads running — boost a listing from Tycoon Ads Studio.</p>}
            {myAds.map((ad) => {
              const ageMs = Date.now() - ad.publishedAt;
              const live = ageMs < 120000;
              const cpm = ad.reach > 0 ? (ad.fee / ad.reach * 1000).toFixed(2) : "—";
              return (
                <div key={ad.id} className="bg-white rounded-xl p-3 border border-[#E4E7EC]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-body text-sm text-[#101828] font-medium">{ad.productName}</span>
                    <span className={`font-mono text-[9px] rounded px-1.5 py-0.5 ${live ? "text-white bg-[#0F9D58]" : "text-[#667085] bg-[#EEF1F6]"}`}>{live ? "Live" : "Settled"}</span>
                  </div>
                  <div className="font-mono text-[10px] text-[#667085] mb-1.5 capitalize">{ad.placement} · ${ad.fee.toFixed(2)} spent</div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="flex items-center gap-1 text-[#1E4FD6]"><Eye size={12} />{ad.reach.toLocaleString()} reach</span>
                    <span className="text-[#667085]">${cpm} per 1,000 reach</span>
                  </div>
                  {live && <div className="mt-2 h-1 bg-[#EEF1F6] rounded-full overflow-hidden"><div className="h-full bg-[#1E4FD6] transition-all" style={{ width: `${Math.min(100, (ageMs / 120000) * 100)}%` }} /></div>}
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2"><SectionLabel>Ad requests from buyers</SectionLabel>{incoming.some((r) => r.status === "pending") && <span className="font-mono text-[9px] text-white bg-[#DC2626] rounded-full px-1.5 py-0.5">{incoming.filter((r) => r.status === "pending").length} new</span>}</div>
          <div className="flex flex-col gap-2">
            {incoming.length === 0 && <p className="font-body text-sm text-[#667085] text-center py-4">No advertising requests yet.</p>}
            {incoming.map((r) => (
              <div key={r.id} className="bg-white rounded-xl p-3 border border-[#E4E7EC]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-body text-sm text-[#101828] font-medium">{r.product}</span>
                  <span className={`font-mono text-[9px] rounded px-1.5 py-0.5 uppercase ${r.status === "active" ? "text-white bg-[#0F9D58]" : r.status === "declined" ? "text-white bg-[#DC2626]" : "text-[#B45309] bg-[#FEF3C7]"}`}>{r.status}</span>
                </div>
                <div className="font-mono text-[11px] text-[#667085]">{PEOPLE[r.requesterId].name} bids ${r.price} per {r.target} {r.metric}</div>
                {r.status === "active" && (<><div className="mt-2 h-1.5 bg-[#EEF1F6] rounded-full overflow-hidden"><div className="h-full bg-[#1E4FD6]" style={{ width: `${Math.min(100, (r.current / r.target) * 100)}%` }} /></div><div className="font-mono text-[10px] text-[#667085] mt-1">{r.current} / {r.target} {r.metric} (live)</div></>)}
                {r.status === "pending" && (<div className="flex gap-2 mt-2"><button onClick={() => respondToAd(r.id, "active")} className="flex items-center gap-1 flex-1 justify-center bg-[#0F9D58] text-white font-body text-xs font-semibold rounded-md py-1.5"><ThumbsUp size={12} /> Accept</button><button onClick={() => respondToAd(r.id, "declined")} className="flex items-center gap-1 flex-1 justify-center bg-[#EEF1F6] text-[#101828] font-body text-xs font-semibold rounded-md py-1.5"><ThumbsDown size={12} /> Decline</button></div>)}
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Seller of the week</SectionLabel>
          <div className="bg-white rounded-xl border border-[#E4E7EC] divide-y divide-[#E4E7EC]">
            {[...LEADERBOARD].sort((a, b) => b.revenue - a.revenue).map((row, i) => (
              <div key={row.id} className={`flex items-center gap-3 px-3 py-2.5 ${row.id === myId ? "bg-[#EAF0FF]" : ""}`}>
                <span className="font-mono text-xs text-[#98A2B3] w-4">{i + 1}</span>
                <span className="flex-1 font-body text-sm text-[#101828]">{PEOPLE[row.id].name}{row.id === myId && <span className="font-mono text-[9px] text-[#1E4FD6] ml-1">(you)</span>}</span>
                <span className="font-mono text-xs text-[#0F9D58]">${row.revenue}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Storefront</SectionLabel>
          <div className="bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-center justify-between">
            <span className="font-body text-xs text-[#101828]">Customize your banner & accent color</span>
            <button onClick={() => onNavigate("storefront")} className="font-body text-xs font-semibold text-[#1E4FD6]">Edit</button>
          </div>
          <div className="bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-center justify-between mt-2">
            <span className="font-body text-xs text-[#101828]">Branch into themed Store Chapters</span>
            <button onClick={() => onOpenProfile(myId)} className="font-body text-xs font-semibold text-[#1E4FD6]">Manage</button>
          </div>
        </div>

        <QuickLinksRow onNavigate={onNavigate} accountType={accountType} />
      </div>
    );
  }

  const mine = adRequests.filter((r) => r.requesterId === myId);
  return (
    <div className="px-4 pb-24 pt-3 flex flex-col gap-5">
      <h2 className="font-display text-lg text-[#101828]">Dashboard</h2>
      <div>
        <SectionLabel>Profile</SectionLabel>
        <div className="bg-white rounded-xl p-4 border border-[#E4E7EC] flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-[#EEF1F6] flex items-center justify-center"><User size={22} className="text-[#101828]/70" /></div>
          <div className="flex-1"><div className="flex items-center gap-1 font-display text-base text-[#101828]">{displayName}{normalVerified && <VerifiedMemberBadge />}</div><div className="font-mono text-xs text-[#667085]">{normalVerified ? "verified · normal account" : "normal account"}</div></div>
          <button onClick={() => onOpenProfile(myId)} className="font-body text-xs text-[#1E4FD6]">View page</button>
        </div>
        {!normalVerified && (
          <button onClick={() => onNavigate("verification")} className="w-full mt-2 flex items-center justify-between bg-[#EAF0FF] border border-[#C9D8FA] rounded-xl px-3 py-2">
            <span className="font-body text-xs text-[#1E4FD6]">Get verified for higher ad-earning limits</span>
            <ChevronRight size={14} className="text-[#1E4FD6]" />
          </button>
        )}
        <div className="flex items-center gap-4 mt-2 px-1">
          <button onClick={() => onOpenFollowers(myId, "followers")} className="font-body text-xs text-[#667085]"><b className="text-[#101828]">{me.followers}</b> followers</button>
          <button onClick={() => onOpenFollowers(myId, "following")} className="font-body text-xs text-[#667085]"><b className="text-[#101828]">{me.following}</b> following</button>
        </div>
      </div>

      <div>
        <SectionLabel>Sell on Tycoon</SectionLabel>
        <div className="bg-white rounded-xl p-4 border border-[#E4E7EC]">
          <div className="font-body text-sm text-[#101828] mb-1">Become a seller</div>
          <p className="font-body text-xs text-[#667085] mb-2">List in the Market right away. Get verified to unlock DailyMarket.</p>
          <button onClick={() => onNavigate("upgrade")} className="text-xs font-body font-semibold text-white bg-[#1E4FD6] rounded-md px-3 py-1.5">Apply now</button>
        </div>
      </div>

      <div>
        <SectionLabel>Advertise & earn</SectionLabel>
        <div className="bg-white rounded-xl p-4 border border-[#E4E7EC]">
          <div className="flex items-center gap-1 font-body text-sm text-[#101828] mb-1"><Megaphone size={14} className="text-[#1E4FD6]" /> Get paid to promote a product</div>
          <p className="font-body text-xs text-[#667085] mb-2">Bid to advertise a seller's product at a price you set per views or engagement, then track live feedback once they accept.</p>
          <button onClick={() => onNavigate("advertise")} className="text-xs font-body font-semibold text-white bg-[#1E4FD6] rounded-md px-3 py-1.5">Start a request</button>
        </div>
        {mine.length > 0 && (
          <div className="flex flex-col gap-2 mt-2">
            {mine.map((r) => (
              <div key={r.id} className="bg-white rounded-xl p-3 border border-[#E4E7EC]">
                <div className="flex items-center justify-between mb-1"><span className="font-body text-sm text-[#101828] font-medium">{r.product}</span><span className={`font-mono text-[9px] rounded px-1.5 py-0.5 uppercase ${r.status === "active" ? "text-white bg-[#0F9D58]" : r.status === "declined" ? "text-white bg-[#DC2626]" : "text-[#B45309] bg-[#FEF3C7]"}`}>{r.status}</span></div>
                <div className="font-mono text-[11px] text-[#667085]">${r.price} per {r.target} {r.metric}</div>
                {r.status === "active" && <><div className="mt-2 h-1.5 bg-[#EEF1F6] rounded-full overflow-hidden"><div className="h-full bg-[#1E4FD6]" style={{ width: `${Math.min(100, (r.current / r.target) * 100)}%` }} /></div><div className="font-mono text-[10px] text-[#667085] mt-1">{r.current} / {r.target} {r.metric} (live)</div></>}
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <SectionLabel>Referral & loyalty</SectionLabel>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => onNavigate("referral")} className="bg-white rounded-xl border border-[#E4E7EC] p-3 flex flex-col gap-1 text-left">
            <span className="flex items-center gap-1 font-body text-xs font-semibold text-[#101828]"><Gift size={13} className="text-[#7C3AED]" /> Invite & earn</span>
            <span className="font-body text-[10px] text-[#667085]">Get wallet credit per friend</span>
          </button>
          <button onClick={() => onNavigate("wallet")} className="bg-white rounded-xl border border-[#E4E7EC] p-3 flex flex-col gap-1 text-left">
            <span className="flex items-center gap-1 font-body text-xs font-semibold text-[#101828]"><Star size={13} className="text-[#F59E0B]" /> {loyaltyPoints} points</span>
            <span className="font-body text-[10px] text-[#667085]">Redeem in Wallet</span>
          </button>
        </div>
      </div>

      <div>
        <SectionLabel>Recent orders</SectionLabel>
        <div className="flex flex-col gap-2">
          {[{ n: "Ceramic Pour-Over Set", s: "Delivered" }, { n: "Walnut Serving Tray", s: "In transit" }].map((o, i) => (
            <div key={i} className="bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-center justify-between"><span className="font-body text-sm text-[#101828]">{o.n}</span><span className="font-mono text-[10px] text-[#0F9D58]">{o.s}</span></div>
          ))}
        </div>
      </div>
      <QuickLinksRow onNavigate={onNavigate} accountType={accountType} />
    </div>
  );
}

function QuickLinksRow({ onNavigate, accountType }) {
  const links = accountType === "seller"
    ? [{ id: "inbox", label: "Inbox", icon: InboxIcon }, { id: "wallet", label: "TycoonPay", icon: WalletIcon }, { id: "tycoonads", label: "Tycoon Ads", icon: Megaphone }]
    : [{ id: "inbox", label: "Inbox", icon: InboxIcon }, { id: "cart", label: "Cart", icon: ShoppingCart }, { id: "wallet", label: "TycoonPay", icon: WalletIcon }];
  return (
    <div>
      <SectionLabel>Quick links</SectionLabel>
      <div className="grid grid-cols-3 gap-2">
        {links.map(({ id, label, icon: Icon }) => (<button key={id} onClick={() => onNavigate(id)} className="bg-white rounded-xl border border-[#E4E7EC] py-3 flex flex-col items-center gap-1"><Icon size={17} className="text-[#1E4FD6]" /><span className="font-body text-xs text-[#101828]">{label}</span></button>))}
      </div>
    </div>
  );
}

// ---------- Full-screen pages ----------
function PageShell({ title, onBack, children }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-center">
      <div className="w-full max-w-md h-full bg-[#F6F7F9] overflow-y-auto relative">
        <div className="sticky top-0 bg-[#F6F7F9]/95 backdrop-blur border-b border-[#E4E7EC] px-4 py-3 flex items-center gap-2 z-10"><button onClick={onBack} className="text-[#667085]"><ArrowLeft size={19} /></button><span className="font-body text-sm font-semibold text-[#101828]">{title}</span></div>
        <div className="p-4 flex flex-col gap-4">{children}</div>
      </div>
    </div>
  );
}

function NotificationsPage({ onBack }) {
  return (
    <PageShell title="Notifications" onBack={onBack}>
      {NOTIFICATIONS.map((n) => (
        <div key={n.id} className="bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-start gap-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${n.type === "mention" ? "bg-[#EAF0FF] text-[#1E4FD6]" : "bg-[#EAF9F0] text-[#0F9D58]"}`}>{n.type === "mention" ? <MessageCircle size={14} /> : <Megaphone size={14} />}</div>
          <div className="flex-1"><p className="font-body text-sm text-[#101828]">{n.text}</p><span className="font-mono text-[10px] text-[#667085]">{n.time}</span></div>
        </div>
      ))}
    </PageShell>
  );
}

function InboxPage({ onBack, inbox }) {
  return (
    <PageShell title="Inbox" onBack={onBack}>
      {inbox.length === 0 && <p className="font-body text-sm text-[#667085] text-center py-8">Nothing here yet.</p>}
      {inbox.map((m) => (
        <div key={m.id} className="bg-white rounded-xl p-3 border border-[#E4E7EC]">
          <div className="flex items-center gap-2 mb-1">{m.kind === "receipt" ? <Receipt size={14} className="text-[#0F9D58]" /> : <MessageCircle size={14} className="text-[#1E4FD6]" />}<span className="font-body text-sm text-[#101828] font-medium">{m.subject}</span></div>
          {m.kind === "receipt" ? <div className="font-mono text-[11px] text-[#667085] flex justify-between"><span>Txn ID: {m.txnId}</span><span className="text-[#1E4FD6]">${m.amount}</span></div> : <div className="font-mono text-[11px] text-[#667085]">{m.from}</div>}
          {m.subOrders && m.subOrders.length > 1 && (
            <div className="mt-2 pt-2 border-t border-[#F6F7F9] flex flex-col gap-1">
              {m.subOrders.map((so, i) => (
                <div key={i} className="flex justify-between font-mono text-[10px] text-[#667085]"><span>{so.seller}</span><span>${so.subtotal}</span></div>
              ))}
            </div>
          )}
          <span className="font-mono text-[9px] text-[#98A2B3]">{m.time}</span>
        </div>
      ))}
    </PageShell>
  );
}

function CartPage({ onBack, cart, onCheckout, onRemove }) {
  const total = cart.reduce((s, i) => s + i.price, 0);
  const sellerIds = [...new Set(cart.map((i) => i.person))];
  const grouped = sellerIds.map((sid) => ({ sid, items: cart.map((it, idx) => ({ ...it, idx })).filter((it) => it.person === sid) }));

  return (
    <PageShell title="Cart" onBack={onBack}>
      {cart.length === 0 ? <p className="font-body text-sm text-[#667085] text-center py-8">Your cart is empty.</p> : (
        <>
          {sellerIds.length > 1 && (
            <div className="bg-[#EAF0FF] rounded-xl p-3 flex items-start gap-2">
              <Package size={15} className="text-[#1E4FD6] mt-0.5 shrink-0" />
              <p className="font-body text-xs text-[#101828]/80">Items from <b>{sellerIds.length} sellers</b> — you'll pay once, but each seller's items ship and track separately.</p>
            </div>
          )}
          {grouped.map(({ sid, items }) => {
            const subtotal = items.reduce((s, i) => s + i.price, 0);
            return (
              <div key={sid} className="bg-white rounded-xl border border-[#E4E7EC] overflow-hidden">
                <div className="px-3 py-2 bg-[#F6F7F9] border-b border-[#E4E7EC] flex items-center justify-between">
                  <PersonTag id={sid} />
                  <span className="font-mono text-[10px] text-[#667085]">Sub-order · ${subtotal}</span>
                </div>
                {items.map((item) => (
                  <div key={item.idx} className="px-3 py-2.5 flex items-center justify-between border-b border-[#F6F7F9] last:border-0">
                    <span className="font-body text-sm text-[#101828]">{item.name}</span>
                    <div className="flex items-center gap-3"><span className="font-mono text-sm text-[#1E4FD6]">${item.price}</span><button onClick={() => onRemove(item.idx)} className="text-[#98A2B3]"><X size={14} /></button></div>
                  </div>
                ))}
              </div>
            );
          })}
          <div className="flex items-center justify-between px-1"><span className="font-body text-sm text-[#101828] font-semibold">Total</span><span className="font-mono text-base text-[#1E4FD6] font-bold">${total}</span></div>
          <button onClick={onCheckout} className="bg-[#1E4FD6] text-white font-body text-sm font-semibold rounded-md py-2.5">Checkout — generate receipt</button>
          <p className="font-body text-[10px] text-[#667085] text-center">Escrow-protected. No extra fees added at checkout — the price you see is the price you pay.</p>
        </>
      )}
    </PageShell>
  );
}

function CurrencyExchangeCard({ wallet, setWallet, myId }) {
  const [mode, setMode] = useState("convert"); // convert | send
  const [toCurrency, setToCurrency] = useState("NGN");
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState(Object.keys(PEOPLE).find((k) => k !== myId));
  const [processing, setProcessing] = useState(false);
  const FEE_PCT = 0.01;

  const recipientCountry = ECOWAS_COUNTRIES.find((c) => c.code === PEOPLE[recipient].country);
  const sendCurrency = recipientCountry ? recipientCountry.currency : "USD";
  const activeCurrency = mode === "convert" ? toCurrency : sendCurrency;

  const usdAmount = Number(amount) || 0;
  const gross = usdToLocal(usdAmount, activeCurrency);
  const fee = usdAmount * FEE_PCT;
  const net = usdToLocal(usdAmount - fee, activeCurrency);

  const canSubmit = usdAmount > 0 && usdAmount <= wallet.balance;

  const submit = () => {
    if (!canSubmit) return;
    setProcessing(true);
    setTimeout(() => {
      if (mode === "convert") {
        setWallet((w) => ({
          ...w,
          balance: w.balance - usdAmount,
          foreignBalances: { ...w.foreignBalances, [toCurrency]: (w.foreignBalances[toCurrency] || 0) + net },
          transactions: [{ label: `Converted to ${toCurrency}`, amount: -usdAmount }, ...w.transactions],
        }));
      } else {
        setWallet((w) => ({
          ...w,
          balance: w.balance - usdAmount,
          transactions: [{ label: `Sent to ${PEOPLE[recipient].name} (${recipientCountry.name}) — ${net.toFixed(2)} ${sendCurrency}`, amount: -usdAmount }, ...w.transactions],
        }));
      }
      setAmount("");
      setProcessing(false);
    }, 1100);
  };

  return (
    <div className="bg-white rounded-xl p-4 border border-[#E4E7EC] flex flex-col gap-3">
      <ProcessingOverlay message={processing ? (mode === "convert" ? "Converting currency..." : "Sending money abroad...") : null} />
      <div className="flex items-center gap-1 font-body text-sm font-semibold text-[#101828]"><Globe size={15} className="text-[#1E4FD6]" /> Currency exchange</div>
      <p className="font-mono text-[9px] text-[#98A2B3] -mt-2">Preview of cross-border transfers — Tycoon launches in Nigeria first, with other ECOWAS countries and Cameroon to follow.</p>
      <div className="flex gap-1.5">
        <button onClick={() => setMode("convert")} className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md text-xs font-body font-medium ${mode === "convert" ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#667085]"}`}><ArrowLeftRight size={12} /> Convert</button>
        <button onClick={() => setMode("send")} className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md text-xs font-body font-medium ${mode === "send" ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#667085]"}`}><Send size={12} /> Send abroad</button>
      </div>

      {mode === "convert" ? (
        <div>
          <label className="font-mono text-[10px] text-[#667085] uppercase">Convert to</label>
          <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none">
            {ECOWAS_COUNTRIES.map((c) => <option key={c.code} value={c.currency}>{c.currency} — {CURRENCY_NAMES[c.currency]} ({c.name})</option>)}
          </select>
        </div>
      ) : (
        <div>
          <label className="font-mono text-[10px] text-[#667085] uppercase">Recipient</label>
          <select value={recipient} onChange={(e) => setRecipient(e.target.value)} className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none">
            {Object.keys(PEOPLE).filter((k) => k !== myId).map((id) => <option key={id} value={id}>{PEOPLE[id].name} — {ECOWAS_COUNTRIES.find((c) => c.code === PEOPLE[id].country)?.name}</option>)}
          </select>
          <p className="font-mono text-[10px] text-[#667085] mt-1">Receives in {sendCurrency}</p>
        </div>
      )}

      <div>
        <label className="font-mono text-[10px] text-[#667085] uppercase">Amount (USD, from wallet)</label>
        <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 20" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" />
      </div>

      {usdAmount > 0 && (
        <div className="bg-[#EAF0FF] rounded-md p-2 font-mono text-[11px] text-[#101828]/80 flex flex-col gap-0.5">
          <div className="flex justify-between"><span>Rate</span><span>1 USD = {EXCHANGE_RATES[activeCurrency].toLocaleString()} {activeCurrency}</span></div>
          <div className="flex justify-between"><span>Fee (1%)</span><span>${fee.toFixed(2)}</span></div>
          <div className="flex justify-between font-bold text-[#1E4FD6]"><span>{mode === "convert" ? "You receive" : "They receive"}</span><span>{net.toLocaleString(undefined, { maximumFractionDigits: 2 })} {activeCurrency}</span></div>
        </div>
      )}

      <button onClick={submit} disabled={!canSubmit || processing} className={`font-body text-sm font-semibold rounded-md py-2.5 ${canSubmit && !processing ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}>
        {mode === "convert" ? "Convert now" : "Send money"}
      </button>
      {usdAmount > wallet.balance && <p className="font-body text-xs text-[#DC2626] text-center">Amount exceeds your USD balance.</p>}

      {Object.keys(wallet.foreignBalances || {}).length > 0 && (
        <div>
          <span className="font-mono text-[10px] text-[#667085] uppercase mb-1 block">Foreign balances</span>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(wallet.foreignBalances).filter(([, v]) => v > 0).map(([cur, val]) => (
              <span key={cur} className="font-mono text-[10px] text-[#1E4FD6] bg-[#EAF0FF] border border-[#C9D8FA] rounded-full px-2 py-1">{val.toLocaleString(undefined, { maximumFractionDigits: 2 })} {cur}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function WalletPage({ onBack, wallet, setWallet, loyaltyPoints, onRedeemPoints, myId }) {
  const [linkGenerated, setLinkGenerated] = useState("");
  const [activating, setActivating] = useState(false);
  const activate = () => {
    setActivating(true);
    setTimeout(() => { setWallet({ ...wallet, activated: true, walletId: wallet.walletId || genWalletId() }); setActivating(false); }, 1100);
  };
  return (
    <PageShell title="TycoonPay" onBack={onBack}>
      <ProcessingOverlay message={activating ? "Activating your TycoonPay wallet..." : null} />
      <div className="flex items-center gap-2 -mt-1 mb-1">
        <div className="w-8 h-8 rounded-lg bg-[#1E4FD6] flex items-center justify-center"><WalletIcon size={15} className="text-white" /></div>
        <div>
          <span className="font-display text-base text-[#101828] block leading-tight">TycoonPay</span>
          <span className="font-mono text-[9px] text-[#667085]">your wallet, powered securely behind the scenes</span>
        </div>
      </div>
      {!wallet.activated ? (
        <div className="bg-white rounded-xl p-4 border border-[#E4E7EC] text-center">
          <WalletIcon size={24} className="text-[#1E4FD6] mx-auto mb-2" />
          <p className="font-body text-sm text-[#101828] mb-1">Activate TycoonPay</p>
          <p className="font-body text-xs text-[#667085] mb-3">Send and receive instantly, with zero fees on wallet-to-wallet transfers. A unique wallet ID is generated for you.</p>
          <button onClick={activate} className="bg-[#1E4FD6] text-white font-body text-xs font-semibold rounded-md px-4 py-2">Activate TycoonPay</button>
        </div>
      ) : (
        <>
          <div className="bg-[#101828] rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-white/60 uppercase">Balance</span>
              <span className="font-mono text-[9px] text-white/50">{wallet.walletId}</span>
            </div>
            <div className="font-mono text-2xl text-white mt-1">${wallet.balance.toFixed(2)}</div>
            <button onClick={() => setWallet({ ...wallet, balance: wallet.balance + 50, transactions: [{ label: "Added funds (demo)", amount: 50 }, ...wallet.transactions] })} className="mt-2 font-mono text-[10px] text-[#1E4FD6] bg-white rounded-md px-2 py-1">+ Add $50 (demo)</button>
          </div>
          <div className="bg-white rounded-xl p-4 border border-[#E4E7EC] flex items-center justify-between">
            <div><span className="flex items-center gap-1 font-mono text-[10px] text-[#667085] uppercase"><Star size={11} className="text-[#F59E0B]" /> Loyalty points</span><div className="font-mono text-lg text-[#101828] mt-0.5">{loyaltyPoints} pts</div></div>
            <button onClick={onRedeemPoints} disabled={loyaltyPoints < 100} className={`font-body text-xs font-semibold rounded-md px-3 py-1.5 ${loyaltyPoints >= 100 ? "bg-[#F59E0B] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}>Redeem 100 → $1</button>
          </div>
          <div className="bg-white rounded-xl p-4 border border-[#E4E7EC]">
            <span className="font-mono text-[10px] text-[#667085] uppercase">Linked account</span>
            {wallet.linked ? (<div className="flex items-center justify-between mt-1"><span className="font-body text-sm text-[#101828]">{wallet.linked}</span><button onClick={() => setWallet({ ...wallet, linked: null })} className="font-body text-xs text-[#DC2626]">Unlink</button></div>) : (<button onClick={() => setWallet({ ...wallet, linked: "Chase •••• 4821" })} className="flex items-center gap-1 mt-2 font-body text-xs text-[#1E4FD6]"><Link2 size={13} /> Link a preferred account</button>)}
          </div>
          <div className="bg-white rounded-xl p-4 border border-[#E4E7EC]">
            <span className="font-mono text-[10px] text-[#667085] uppercase mb-2 block">Generate payment link</span>
            <button onClick={() => setLinkGenerated(`https://tycoon.app/pay/${genTxnId()}`)} className="font-body text-xs font-semibold text-white bg-[#1E4FD6] rounded-md px-3 py-1.5">Create link</button>
            {linkGenerated && <div className="mt-2 font-mono text-[11px] text-[#1E4FD6] bg-[#EAF0FF] rounded-md px-2 py-1.5 break-all">{linkGenerated}</div>}
          </div>
          <CurrencyExchangeCard wallet={wallet} setWallet={setWallet} myId={myId} />
          <div>
            <SectionLabel>TycoonPay transactions</SectionLabel>
            <div className="flex flex-col gap-2">{wallet.transactions.map((t, i) => (<div key={i} className="bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-center justify-between"><span className="font-body text-sm text-[#101828]">{t.label}</span><span className={`font-mono text-sm ${t.amount > 0 ? "text-[#0F9D58]" : "text-[#101828]"}`}>{t.amount > 0 ? "+" : ""}{t.amount.toFixed(2)}</span></div>))}</div>
          </div>
        </>
      )}
      <div className="bg-[#EAF0FF] rounded-xl p-3 flex items-start gap-2"><Shield size={16} className="text-[#1E4FD6] mt-0.5 shrink-0" /><p className="font-body text-xs text-[#101828]/80">Every wallet and transaction is protected with encryption and fraud monitoring. TycoonPay-to-TycoonPay transfers on Tycoon are free. Purchases are held in escrow with Tycoon admin until delivery is confirmed.</p></div>
      <p className="font-mono text-[9px] text-[#98A2B3] text-center">TycoonPay payments are processed via licensed payment partners.</p>
    </PageShell>
  );
}

function UpgradePage({ onBack, onSubmit }) {
  const [business, setBusiness] = useState("");
  const [category, setCategory] = useState("");
  const [sent, setSent] = useState(false);
  const submit = () => { if (!business.trim()) return; setSent(true); setTimeout(() => onSubmit(), 900); };
  return (
    <PageShell title="Upgrade to seller" onBack={onBack}>
      <div className="bg-white rounded-xl p-4 border border-[#E4E7EC] flex flex-col gap-3">
        <div><label className="font-mono text-[10px] text-[#667085] uppercase">Business / store name</label><input value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="e.g. Priya's Pottery" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
        <div><label className="font-mono text-[10px] text-[#667085] uppercase">What will you sell?</label><input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. Handmade ceramics" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
        <button onClick={submit} disabled={!business.trim()} className={`font-body text-sm font-semibold rounded-md py-2.5 mt-1 ${business.trim() ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}>{sent ? "Approved ✓" : "Submit application"}</button>
        <p className="font-body text-xs text-[#667085]">Once approved you can list in the Market. Get verified to also unlock DailyMarket.</p>
      </div>
    </PageShell>
  );
}

function SettingsPage({ onBack, onLogout, darkMode, setDarkMode, lang, setLang }) {
  const [openRow, setOpenRow] = useState(null);
  const [langOpen, setLangOpen] = useState(false);
  const rows = ["Account & security", "Notification preferences", "Privacy", "Linked devices"];
  const t = makeT(lang);
  return (
    <PageShell title="Settings" onBack={onBack}>
      <div className="bg-white rounded-xl border border-[#E4E7EC]">
        <button onClick={() => setLangOpen(!langOpen)} className="w-full flex items-center justify-between px-4 py-3">
          <span className="flex items-center gap-2 font-body text-sm text-[#101828]"><Globe size={16} className="text-[#1E4FD6]" /> {t("language")}</span>
          <span className="flex items-center gap-1 font-body text-sm text-[#667085]">{LANGUAGES.find((l) => l.code === lang).native}<ChevronRight size={16} className={`transition-transform ${langOpen ? "rotate-90" : ""}`} /></span>
        </button>
        {langOpen && (
          <div className="border-t border-[#E4E7EC]">
            {LANGUAGES.map((l) => (
              <button key={l.code} onClick={() => { setLang(l.code); setLangOpen(false); }} className={`w-full flex items-center justify-between px-4 py-2.5 ${lang === l.code ? "bg-[#EAF0FF]" : ""}`}>
                <span className="font-body text-sm text-[#101828]">{l.native} <span className="text-[#98A2B3]">({l.label})</span></span>
                {lang === l.code && <Check size={14} className="text-[#1E4FD6]" />}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="bg-white rounded-xl border border-[#E4E7EC] px-4 py-3 flex items-center justify-between">
        <span className="flex items-center gap-2 font-body text-sm text-[#101828]">{darkMode ? <Moon size={16} className="text-[#1E4FD6]" /> : <Sun size={16} className="text-[#F59E0B]" />} Dark mode</span>
        <button onClick={() => setDarkMode(!darkMode)} className={`w-10 h-5 rounded-full flex items-center px-0.5 transition-colors ${darkMode ? "bg-[#1E4FD6] justify-end" : "bg-[#E4E7EC] justify-start"}`}><div className="w-4 h-4 rounded-full bg-white" /></button>
      </div>
      <div className="bg-white rounded-xl border border-[#E4E7EC] divide-y divide-[#E4E7EC]">
        {rows.map((r) => (
          <div key={r}>
            <button onClick={() => setOpenRow(openRow === r ? null : r)} className="w-full flex items-center justify-between px-4 py-3"><span className="font-body text-sm text-[#101828]">{r}</span><ChevronRight size={16} className={`text-[#667085] transition-transform ${openRow === r ? "rotate-90" : ""}`} /></button>
            {openRow === r && <div className="px-4 pb-3 font-body text-xs text-[#667085]">Nothing to configure yet — this section is a placeholder in the prototype.</div>}
          </div>
        ))}
        <button onClick={onLogout} className="w-full flex items-center gap-2 px-4 py-3 text-[#DC2626]"><LogOut size={16} /><span className="font-body text-sm">Log out</span></button>
      </div>
    </PageShell>
  );
}

function ReferralPage({ onBack, myId, referralCode, referrals, onSimulateReferral }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { try { navigator.clipboard.writeText(referralCode); } catch (e) {} setCopied(true); setTimeout(() => setCopied(false), 1500); };
  const earned = referrals.length * 5;
  return (
    <PageShell title="Invite & earn" onBack={onBack}>
      <div className="bg-white rounded-xl p-4 border border-[#E4E7EC] text-center">
        <Gift size={22} className="text-[#7C3AED] mx-auto mb-2" />
        <p className="font-body text-sm text-[#101828] mb-1">Give $5, get $5</p>
        <p className="font-body text-xs text-[#667085] mb-3">Share your code — you both get wallet credit once they complete a purchase.</p>
        <div className="flex items-center gap-2 bg-[#F3F0FF] border border-[#E4DBFF] rounded-md px-3 py-2 justify-between">
          <span className="font-mono text-sm text-[#7C3AED] font-bold">{referralCode}</span>
          <button onClick={copy} className="font-body text-xs font-semibold text-[#7C3AED]">{copied ? "Copied ✓" : "Copy"}</button>
        </div>
      </div>
      <div className="bg-white rounded-xl p-4 border border-[#E4E7EC] flex items-center justify-between">
        <span className="font-body text-xs text-[#101828]">Total earned from referrals</span>
        <span className="font-mono text-sm text-[#0F9D58] font-bold">${earned}</span>
      </div>
      <div>
        <SectionLabel>Your referrals</SectionLabel>
        {referrals.length === 0 ? (
          <EmptyState icon={Gift} text="No referrals yet — share your code to start earning." />
        ) : (
          <div className="flex flex-col gap-2">
            {referrals.map((r, i) => <div key={i} className="bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-center justify-between"><span className="font-body text-sm text-[#101828]">{r}</span><span className="font-mono text-[10px] text-[#0F9D58]">+$5 credited</span></div>)}
          </div>
        )}
        <button onClick={onSimulateReferral} className="mt-2 w-full border border-dashed border-[#E4E7EC] rounded-md py-2 font-body text-xs text-[#667085]">Simulate a friend joining (demo)</button>
      </div>
    </PageShell>
  );
}

function StorefrontPage({ onBack, storefront, setStorefront }) {
  return (
    <PageShell title="Storefront" onBack={onBack}>
      <div>
        <span className="font-mono text-[10px] text-[#667085] uppercase mb-2 block">Banner style</span>
        <div className="grid grid-cols-4 gap-2">
          {FRAME_STYLES.map((f) => (
            <button key={f.id} onClick={() => setStorefront({ ...storefront, bannerId: f.id })} className={`h-14 rounded-lg border-2 flex items-center justify-center ${storefront.bannerId === f.id ? "border-[#1E4FD6]" : "border-transparent"}`} style={{ backgroundColor: f.bg }}>
              <span className="font-mono text-[8px]" style={{ color: f.fg }}>{f.label.split(" ")[0]}</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <span className="font-mono text-[10px] text-[#667085] uppercase mb-2 block">Preview</span>
        <div className="rounded-xl overflow-hidden h-24 flex items-end p-3" style={{ backgroundColor: FRAME_STYLES.find((f) => f.id === storefront.bannerId).bg }}>
          <span className="font-display text-sm" style={{ color: FRAME_STYLES.find((f) => f.id === storefront.bannerId).fg }}>Your storefront banner</span>
        </div>
      </div>
      <p className="font-body text-xs text-[#667085]">This banner appears at the top of your public seller page.</p>
    </PageShell>
  );
}

function AdvertisePage({ onBack, submitAd, myId, prefillProductId, marketProducts }) {
  const eligibleProducts = marketProducts.filter((p) => p.openForAds);
  const [productId, setProductId] = useState(prefillProductId || (eligibleProducts[0] && eligibleProducts[0].id) || "");
  const [price, setPrice] = useState("");
  const [metric, setMetric] = useState("views");
  const [target, setTarget] = useState("");
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (!price || !target || !productId) return;
    const product = marketProducts.find((p) => p.id === productId);
    submitAd({ productId, product: product.name, sellerId: product.person, requesterId: myId, price, metric, target: Number(target) });
    setSent(true);
    setPrice(""); setTarget("");
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <PageShell title="Advertise & earn" onBack={onBack}>
      {eligibleProducts.length === 0 ? (
        <p className="font-body text-sm text-[#667085] text-center py-8">No products are currently open for advertising. Check back soon.</p>
      ) : (
        <div className="bg-white rounded-xl p-4 border border-[#E4E7EC] flex flex-col gap-3">
          <div>
            <label className="font-mono text-[10px] text-[#667085] uppercase">Product (open for ads only)</label>
            <select value={productId} onChange={(e) => setProductId(e.target.value)} className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none">
              {eligibleProducts.map((p) => <option key={p.id} value={p.id}>{p.name} — {PEOPLE[p.person].name}</option>)}
            </select>
          </div>
          <div className="flex gap-2">
            <div className="flex-1"><label className="font-mono text-[10px] text-[#667085] uppercase">Your bid ($)</label><input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g. 25" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
            <div className="flex-1"><label className="font-mono text-[10px] text-[#667085] uppercase">Metric</label><select value={metric} onChange={(e) => setMetric(e.target.value)} className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none"><option value="views">Views</option><option value="engagement">Engagement</option></select></div>
          </div>
          <div><label className="font-mono text-[10px] text-[#667085] uppercase">Target amount</label><input value={target} onChange={(e) => setTarget(e.target.value)} placeholder="e.g. 1000" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
          <button onClick={submit} className="bg-[#1E4FD6] text-white font-body text-sm font-semibold rounded-md py-2.5 mt-1">{sent ? "Request sent ✓" : "Send bid to seller"}</button>
          <p className="font-body text-xs text-[#667085]">The seller reviews your bid and can accept or decline it from their Dashboard.</p>
        </div>
      )}
    </PageShell>
  );
}

function ChapterComposerModal({ onClose, onCreate }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [bannerId, setBannerId] = useState(CHAPTER_BANNERS[0]);
  const canCreate = name.trim().length > 0;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-center items-end">
      <div className="w-full max-w-md bg-white rounded-t-2xl overflow-y-auto max-h-[85vh]">
        <div className="sticky top-0 bg-white border-b border-[#E4E7EC] px-4 py-3 flex items-center justify-between">
          <span className="font-body text-sm font-semibold text-[#101828]">New Store Chapter</span>
          <button onClick={onClose} className="text-[#667085]"><X size={20} /></button>
        </div>
        <div className="p-4 flex flex-col gap-3">
          <p className="font-body text-xs text-[#667085]">A Chapter is a themed corner of your store — its own name, banner, and followers, without needing a whole new account.</p>
          <div><label className="font-mono text-[10px] text-[#667085] uppercase">Chapter name</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Bridal Line, Clearance Corner" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
          <div><label className="font-mono text-[10px] text-[#667085] uppercase">Description</label><input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What's this chapter about?" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
          <div>
            <span className="font-mono text-[10px] text-[#667085] uppercase mb-2 block">Banner style</span>
            <div className="grid grid-cols-4 gap-2">
              {FRAME_STYLES.map((f) => (
                <button key={f.id} onClick={() => setBannerId(f.id)} className={`h-12 rounded-lg border-2 flex items-center justify-center ${bannerId === f.id ? "border-[#1E4FD6]" : "border-transparent"}`} style={{ backgroundColor: f.bg }}>
                  <span className="font-mono text-[8px]" style={{ color: f.fg }}>{f.label.split(" ")[0]}</span>
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => canCreate && onCreate({ name: name.trim(), description: description.trim(), bannerId })} disabled={!canCreate} className={`font-body text-sm font-semibold rounded-md py-2.5 mt-1 ${canCreate ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}>Create Chapter</button>
        </div>
      </div>
    </div>
  );
}

function ChapterCard({ chapter, followerCount, onOpen }) {
  const banner = FRAME_STYLES.find((f) => f.id === chapter.bannerId) || FRAME_STYLES[0];
  return (
    <button onClick={() => onOpen(chapter.id)} className="shrink-0 w-36 rounded-xl overflow-hidden border border-[#E4E7EC] text-left">
      <div className="h-14 flex items-end p-2" style={{ backgroundColor: banner.bg }}>
        <span className="font-display text-sm leading-tight" style={{ color: banner.fg }}>{chapter.name}</span>
      </div>
      <div className="bg-white p-2">
        <span className="font-mono text-[10px] text-[#667085]">{followerCount} followers · {chapter.productIds.length} items</span>
      </div>
    </button>
  );
}

function ChapterPage({ chapter, storeName, followed, onToggleFollow, onBack, onOpenProduct }) {
  const { marketProducts, dailyProducts } = useContext(DataContext);
  const banner = FRAME_STYLES.find((f) => f.id === chapter.bannerId) || FRAME_STYLES[0];
  const allProducts = [...marketProducts, ...dailyProducts].filter((p) => chapter.productIds.includes(p.id));
  const followerCount = chapter.followerSeed + (followed ? 1 : 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-center">
      <div className="w-full max-w-md h-full bg-[#F6F7F9] overflow-y-auto relative">
        <div className="sticky top-0 bg-[#F6F7F9]/95 backdrop-blur border-b border-[#E4E7EC] px-4 py-3 flex items-center gap-2 z-10">
          <button onClick={onBack} className="text-[#667085]"><ArrowLeft size={19} /></button>
          <span className="font-body text-sm font-semibold text-[#101828]">Chapter</span>
        </div>
        <div className="h-24 flex items-end p-4" style={{ backgroundColor: banner.bg }}>
          <div>
            <span className="font-mono text-[10px]" style={{ color: banner.fg, opacity: 0.75 }}>A chapter of {storeName}</span>
            <h2 className="font-display text-xl" style={{ color: banner.fg }}>{chapter.name}</h2>
          </div>
        </div>
        <div className="p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-body text-sm text-[#101828]/80">{chapter.description}</p>
              <span className="font-mono text-xs text-[#667085]">{followerCount} followers</span>
            </div>
            <button onClick={onToggleFollow} className={`font-body text-xs font-semibold rounded-full px-3 py-1.5 shrink-0 ${followed ? "bg-[#EEF1F6] text-[#101828]" : "bg-[#1E4FD6] text-white"}`}>{followed ? "Following" : "Follow"}</button>
          </div>
          <div>
            <SectionLabel>Chapter drops</SectionLabel>
            {allProducts.length === 0 ? (
              <EmptyState icon={Package} text="No items assigned to this chapter yet." />
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {allProducts.map((prod) => (
                  <button key={prod.id} onClick={() => onOpenProduct(prod)} className="bg-white rounded-xl overflow-hidden border border-[#E4E7EC] text-left">
                    <div className="h-20 bg-gradient-to-br from-[#EEF1F6] to-[#E3E7EE] flex items-center justify-center"><Package size={22} className="text-[#1E4FD6]/60" /></div>
                    <div className="p-2"><div className="font-body text-xs text-[#101828]">{prod.name}</div><PriceLocationTag price={prod.price} /></div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function UserPage({ id, myId, following, toggleFollow, onOpenProfile, onBack, stackDepth, onOpenFollowers, storefront, chapters, followedChapters, onToggleFollowChapter, onOpenChapter, onNewChapter }) {
  const { timelinePosts, marketProducts } = useContext(DataContext);
  const p = PEOPLE[id];
  const posts = timelinePosts.filter((post) => post.person === id);
  const products = p.isSeller ? marketProducts.filter((m) => m.person === id) : [];
  const isFollowing = following.has(id);
  const isMe = id === myId;
  const suggested = Object.keys(PEOPLE).filter((k) => k !== id).slice(0, 3);
  const banner = p.isSeller && isMe ? FRAME_STYLES.find((f) => f.id === storefront.bannerId) : (p.isSeller ? FRAME_STYLES[0] : null);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-center">
      <div className="w-full max-w-md h-full bg-[#F6F7F9] overflow-y-auto relative">
        <div className="sticky top-0 bg-[#F6F7F9]/95 backdrop-blur border-b border-[#E4E7EC] px-4 py-3 flex items-center gap-2 z-10"><button onClick={onBack} className="text-[#667085]"><ArrowLeft size={19} /></button><span className="font-body text-sm font-semibold text-[#101828]">{stackDepth > 1 ? "Back" : "Page"}</span></div>
        {banner && <div className="h-16" style={{ backgroundColor: banner.bg }} />}
        <div className="p-4 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-[#EEF1F6] flex items-center justify-center"><User size={26} className="text-[#1E4FD6]" /></div>
            <div className="flex-1"><div className="flex items-center gap-1 font-display text-base text-[#101828]">{p.name}{p.isSeller && p.verified && <VSBBadge size="lg" />}</div><div className="font-mono text-xs text-[#667085]">{p.handle} · {p.isSeller ? (p.verified ? "verified seller" : "seller") : "normal account"}</div></div>
            {!isMe && <button onClick={() => toggleFollow(id)} className={`font-body text-xs font-semibold rounded-full px-3 py-1.5 ${isFollowing ? "bg-[#EEF1F6] text-[#101828]" : "bg-[#1E4FD6] text-white"}`}>{isFollowing ? "Following" : "Follow"}</button>}
          </div>
          <div className="flex items-center gap-4 px-1">
            <button onClick={() => onOpenFollowers(id, "followers")} className="font-body text-xs text-[#667085]"><b className="text-[#101828]">{p.followers}</b> followers</button>
            <button onClick={() => onOpenFollowers(id, "following")} className="font-body text-xs text-[#667085]"><b className="text-[#101828]">{p.following}</b> following</button>
          </div>
          {p.isSeller && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <SectionLabel>Store Chapters</SectionLabel>
                {isMe && <button onClick={onNewChapter} className="flex items-center gap-1 text-[#1E4FD6] font-body text-xs"><Plus size={13} /> New chapter</button>}
              </div>
              {chapters.length === 0 ? (
                isMe ? <p className="font-body text-xs text-[#667085]">Branch your store into themed Chapters — a "Bridal Line" or "Clearance Corner" buyers can follow on their own.</p> : null
              ) : (
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                  {chapters.map((ch) => <ChapterCard key={ch.id} chapter={ch} followerCount={ch.followerSeed + (followedChapters.has(ch.id) ? 1 : 0)} onOpen={onOpenChapter} />)}
                </div>
              )}
            </div>
          )}
          {products.length > 0 && (
            <div>
              <SectionLabel>Listings</SectionLabel>
              <div className="grid grid-cols-2 gap-3">
                {products.map((prod) => (<div key={prod.id} className="bg-white rounded-xl overflow-hidden border border-[#E4E7EC]"><div className="h-20 bg-gradient-to-br from-[#EEF1F6] to-[#E3E7EE] flex items-center justify-center"><Package size={22} className="text-[#1E4FD6]/60" /></div><div className="p-2"><div className="font-body text-xs text-[#101828]">{prod.name}</div><PriceLocationTag price={prod.price} /></div></div>))}
              </div>
            </div>
          )}
          <div>
            <SectionLabel>Posts</SectionLabel>
            <div className="flex flex-col gap-2">
              {posts.length ? posts.map((post) => (<div key={post.id} className="bg-white rounded-xl p-3 border border-[#E4E7EC]"><p className="font-body text-sm text-[#101828]/85">{post.text}</p><span className="font-mono text-[10px] text-[#667085]">{post.time}</span></div>)) : <p className="font-body text-sm text-[#667085] text-center py-4">No posts yet.</p>}
            </div>
          </div>
          <div>
            <SectionLabel>Also on Tycoon</SectionLabel>
            <div className="flex gap-3 overflow-x-auto no-scrollbar">
              {suggested.map((sid) => (<button key={sid} onClick={() => onOpenProfile(sid)} className="flex flex-col items-center gap-1 shrink-0 w-16"><div className="w-12 h-12 rounded-full bg-[#EEF1F6] flex items-center justify-center"><User size={18} className="text-[#667085]" /></div><span className="font-body text-[10px] text-[#101828] truncate w-full text-center">{PEOPLE[sid].name}</span></button>))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Global search ----------
function SearchPage({ onBack, onOpenProfile, onGoTab }) {
  const { timelinePosts, marketProducts, dailyProducts } = useContext(DataContext);
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  const people = query ? Object.entries(PEOPLE).filter(([id, p]) => p.name.toLowerCase().includes(query) || p.handle.toLowerCase().includes(query)) : [];
  const products = query ? [...marketProducts, ...dailyProducts].filter((p) => p.name.toLowerCase().includes(query)) : [];
  const posts = query ? timelinePosts.filter((p) => p.text.toLowerCase().includes(query)) : [];
  const hasResults = people.length || products.length || posts.length;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-center">
      <div className="w-full max-w-md h-full bg-[#F6F7F9] overflow-y-auto relative">
        <div className="sticky top-0 bg-[#F6F7F9]/95 backdrop-blur border-b border-[#E4E7EC] px-4 py-3 flex items-center gap-2 z-10">
          <button onClick={onBack} className="text-[#667085]"><ArrowLeft size={19} /></button>
          <div className="flex-1 flex items-center gap-2 bg-white border border-[#E4E7EC] rounded-full px-3 py-1.5">
            <Search size={15} className="text-[#667085]" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search Tycoon" className="flex-1 bg-transparent outline-none font-body text-sm text-[#101828]" />
          </div>
        </div>
        <div className="p-4 flex flex-col gap-4">
          {!query && <p className="font-body text-sm text-[#667085] text-center py-8">Search for people, stores, products, or posts.</p>}
          {query && !hasResults && <p className="font-body text-sm text-[#667085] text-center py-8">No results for "{q}".</p>}

          {people.length > 0 && (
            <div>
              <SectionLabel>People & stores</SectionLabel>
              <div className="flex flex-col gap-2">
                {people.map(([id, p]) => (<button key={id} onClick={() => onOpenProfile(id)} className="bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-center gap-2 text-left"><div className="w-8 h-8 rounded-full bg-[#EEF1F6] flex items-center justify-center"><User size={14} className="text-[#667085]" /></div><span className="inline-flex items-center gap-1 font-body text-sm text-[#101828]">{p.name}{p.isSeller && p.verified && <VSBBadge />}</span></button>))}
              </div>
            </div>
          )}
          {products.length > 0 && (
            <div>
              <SectionLabel>Products</SectionLabel>
              <div className="flex flex-col gap-2">
                {products.map((p) => (<button key={p.id} onClick={() => onGoTab(p.id.startsWith("dm") ? "daily" : "market")} className="bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-center justify-between text-left"><span className="font-body text-sm text-[#101828]">{p.name}</span><span className="font-mono text-sm text-[#1E4FD6]">${p.price}</span></button>))}
              </div>
            </div>
          )}
          {posts.length > 0 && (
            <div>
              <SectionLabel>Posts</SectionLabel>
              <div className="flex flex-col gap-2">
                {posts.map((p) => (<button key={p.id} onClick={() => onGoTab("timeline")} className="bg-white rounded-xl p-3 border border-[#E4E7EC] text-left"><p className="font-body text-sm text-[#101828]/85">{p.text}</p></button>))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Followers / Following ----------
function FollowersPage({ id, type, following, toggleFollow, myId, onBack, onOpenProfile }) {
  const p = PEOPLE[id];
  // Mock relationship lists — followers/following drawn from the people directory
  const allOthers = Object.keys(PEOPLE).filter((k) => k !== id);
  const list = type === "following" ? allOthers.slice(0, p.following > 3 ? 5 : 3) : allOthers.slice(0, p.followers > 3 ? 6 : 3);

  return (
    <PageShell title={`${type === "following" ? "Following" : "Followers"} · ${p.name}`} onBack={onBack}>
      {list.map((pid) => {
        const person = PEOPLE[pid];
        const isFollowing = following.has(pid);
        const isMe = pid === myId;
        return (
          <div key={pid} className="bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-center gap-3">
            <button onClick={() => onOpenProfile(pid)} className="flex items-center gap-2 flex-1 text-left">
              <div className="w-9 h-9 rounded-full bg-[#EEF1F6] flex items-center justify-center"><User size={16} className="text-[#667085]" /></div>
              <span className="inline-flex items-center gap-1 font-body text-sm text-[#101828]">{person.name}{person.isSeller && person.verified && <BadgeCheck size={13} className="text-[#0F9D58]" />}</span>
            </button>
            {!isMe && <button onClick={() => toggleFollow(pid)} className={`font-body text-xs font-semibold rounded-full px-3 py-1.5 ${isFollowing ? "bg-[#EEF1F6] text-[#101828]" : "bg-[#1E4FD6] text-white"}`}>{isFollowing ? "Following" : "Follow"}</button>}
          </div>
        );
      })}
    </PageShell>
  );
}

// ---------- Chat ----------
function NewGroupModal({ myId, onClose, onCreate }) {
  const [name, setName] = useState("");
  const [members, setMembers] = useState(new Set());
  const options = Object.keys(PEOPLE).filter((k) => k !== myId);
  const toggleMember = (id) => setMembers((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-center items-end">
      <div className="w-full max-w-md bg-white rounded-t-2xl max-h-[85vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-[#E4E7EC] px-4 py-3 flex items-center justify-between">
          <span className="font-body text-sm font-semibold text-[#101828]">New group</span>
          <button onClick={onClose} className="text-[#667085]"><X size={20} /></button>
        </div>
        <div className="p-4 flex flex-col gap-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Group name" className="w-full border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" />
          <SectionLabel>Add members</SectionLabel>
          <div className="flex flex-col gap-1.5">
            {options.map((id) => (
              <button key={id} onClick={() => toggleMember(id)} className="flex items-center justify-between px-3 py-2 rounded-md border border-[#E4E7EC]">
                <span className="inline-flex items-center gap-2 font-body text-sm text-[#101828]"><div className="w-7 h-7 rounded-full bg-[#EEF1F6] flex items-center justify-center"><User size={13} className="text-[#667085]" /></div>{PEOPLE[id].name}</span>
                <div className={`w-4 h-4 rounded border flex items-center justify-center ${members.has(id) ? "bg-[#1E4FD6] border-[#1E4FD6]" : "border-[#E4E7EC]"}`}>{members.has(id) && <Check size={11} className="text-white" />}</div>
              </button>
            ))}
          </div>
          <button
            onClick={() => { if (!name.trim() || members.size === 0) return; onCreate(name.trim(), [...members]); }}
            disabled={!name.trim() || members.size === 0}
            className={`font-body text-sm font-semibold rounded-md py-2.5 mt-1 ${name.trim() && members.size > 0 ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}
          >
            Create group
          </button>
        </div>
      </div>
    </div>
  );
}

function ChatThreadView({ chat, myId, onBack, onSend, onOpenProfile }) {
  const [draft, setDraft] = useState("");
  const send = () => { if (!draft.trim()) return; onSend(chat.id, draft.trim()); setDraft(""); };
  const title = chat.type === "group" ? chat.name : PEOPLE[chat.members[0]].name;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-center">
      <div className="w-full max-w-md h-full bg-[#F6F7F9] flex flex-col">
        <div className="bg-[#F6F7F9]/95 backdrop-blur border-b border-[#E4E7EC] px-4 py-3 flex items-center gap-2">
          <button onClick={onBack} className="text-[#667085]"><ArrowLeft size={19} /></button>
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: chat.type === "group" ? "#EAF0FF" : "#EEF1F6" }}>
            {chat.type === "group" ? <MessageCircle size={14} className="text-[#1E4FD6]" /> : <User size={14} className="text-[#667085]" />}
          </div>
          <button onClick={() => chat.type === "dm" && onOpenProfile(chat.members[0])} className="font-body text-sm font-semibold text-[#101828]">{title}</button>
          {chat.type === "group" && <span className="font-mono text-[10px] text-[#667085] ml-1">{chat.members.length + 1} members</span>}
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {chat.messages.length === 0 && <p className="font-body text-sm text-[#667085] text-center py-8">Say hello 👋</p>}
          {chat.messages.map((m, i) => (
            <div key={i} className={`max-w-[75%] rounded-2xl px-3 py-2 ${m.from === "you" ? "self-end bg-[#1E4FD6] text-white" : "self-start bg-white border border-[#E4E7EC] text-[#101828]"}`}>
              {chat.type === "group" && m.from !== "you" && <div className="font-mono text-[9px] text-[#1E4FD6] mb-0.5">{PEOPLE[m.from]?.name || m.from}</div>}
              <p className="font-body text-sm">{m.text}</p>
              <div className={`font-mono text-[9px] mt-1 ${m.from === "you" ? "text-white/70" : "text-[#98A2B3]"}`}>{m.time}</div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#E4E7EC] bg-white px-3 py-2.5 flex items-center gap-2">
          <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Message" className="flex-1 border border-[#E4E7EC] rounded-full px-3 py-2 font-body text-sm outline-none" />
          <button onClick={send} className="w-9 h-9 rounded-full bg-[#1E4FD6] text-white flex items-center justify-center"><ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  );
}

function ChatView({ myId, chats, onSend, onCreateGroup, onOpenProfile }) {
  const [openChatId, setOpenChatId] = useState(null);
  const [newGroupOpen, setNewGroupOpen] = useState(false);
  const dms = chats.filter((c) => c.type === "dm");
  const groups = chats.filter((c) => c.type === "group");
  const openChat = chats.find((c) => c.id === openChatId);

  const lastMessage = (c) => c.messages.length ? c.messages[c.messages.length - 1] : null;

  return (
    <div className="px-4 pb-24 pt-3">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display text-lg text-[#101828]">Chat</h2>
        <button onClick={() => setNewGroupOpen(true)} className="flex items-center gap-1 font-body text-xs font-semibold text-white rounded-full px-3 py-1.5" style={{ backgroundColor: NAVY }}><Plus size={13} /> New group</button>
      </div>

      <div className="mb-5">
        <SectionLabel>Direct messages</SectionLabel>
        <div className="flex flex-col gap-2">
          {dms.map((c) => {
            const last = lastMessage(c);
            const person = PEOPLE[c.members[0]];
            return (
              <button key={c.id} onClick={() => setOpenChatId(c.id)} className="w-full bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-full bg-[#EEF1F6] flex items-center justify-center shrink-0"><User size={16} className="text-[#667085]" /></div>
                <div className="flex-1 min-w-0">
                  <div className="inline-flex items-center gap-1 font-body text-sm font-medium text-[#101828]">{person.name}{person.isSeller && person.verified && <BadgeCheck size={12} className="text-[#0F9D58]" />}</div>
                  <div className="font-body text-xs text-[#667085] truncate">{last ? (last.from === "you" ? "You: " : "") + last.text : "No messages yet"}</div>
                </div>
                {last && <span className="font-mono text-[9px] text-[#98A2B3] shrink-0">{last.time}</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <SectionLabel>Groups</SectionLabel>
        <div className="flex flex-col gap-2">
          {groups.length === 0 && <p className="font-body text-sm text-[#667085] text-center py-4">No groups yet — create one for a project, a drop, or a community.</p>}
          {groups.map((c) => {
            const last = lastMessage(c);
            return (
              <button key={c.id} onClick={() => setOpenChatId(c.id)} className="w-full bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#EAF0FF" }}><MessageCircle size={16} className="text-[#1E4FD6]" /></div>
                <div className="flex-1 min-w-0">
                  <div className="font-body text-sm font-medium text-[#101828]">{c.name}</div>
                  <div className="font-body text-xs text-[#667085] truncate">{last ? (last.from === "you" ? "You: " : "") + last.text : `${c.members.length + 1} members`}</div>
                </div>
                {last && <span className="font-mono text-[9px] text-[#98A2B3] shrink-0">{last.time}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {openChat && <ChatThreadView chat={openChat} myId={myId} onBack={() => setOpenChatId(null)} onSend={onSend} onOpenProfile={onOpenProfile} />}
      {newGroupOpen && <NewGroupModal myId={myId} onClose={() => setNewGroupOpen(false)} onCreate={(name, members) => { const id = onCreateGroup(name, members); setNewGroupOpen(false); setOpenChatId(id); }} />}
    </div>
  );
}

// ---------- 3-dot menu ----------
function ThreeDotMenu({ onSelect, onClose }) {
  const items = [{ id: "profile", label: "Profile", icon: User }, { id: "inbox", label: "Inbox", icon: InboxIcon }, { id: "cart", label: "Cart", icon: ShoppingCart }, { id: "wallet", label: "TycoonPay", icon: WalletIcon }, { id: "referral", label: "Invite & earn", icon: Gift }, { id: "storefront", label: "Storefront", icon: Store }, { id: "verification", label: "Verification", icon: BadgeCheck }, { id: "trust", label: "Trust & Safety", icon: Shield }, { id: "tycoonads", label: "Tycoon Ads", icon: Megaphone }, { id: "upgrade", label: "Upgrade", icon: ArrowUpCircle }, { id: "settings", label: "Settings", icon: SettingsIcon }];
  return (
    <div className="absolute right-4 top-14 z-30 w-52 bg-white rounded-xl border border-[#E4E7EC] shadow-lg overflow-hidden">
      {items.map(({ id, label, icon: Icon }) => (<button key={id} onClick={() => { onSelect(id); onClose(); }} className="w-full flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#F6F7F9] text-left"><Icon size={16} className="text-[#1E4FD6]" /><span className="font-body text-sm text-[#101828]">{label}</span></button>))}
    </div>
  );
}

function Toast({ message }) {
  if (!message) return null;
  return <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[60] bg-[#101828] text-white font-body text-xs rounded-full px-4 py-2 shadow-lg">{message}</div>;
}

// ---------- Landing / Auth flow ----------
const NAVY = "#1E245C";

function LandingScreen({ onGetStarted, onSignIn, onCreateAccount, onLogin, lang, setLang }) {
  const t = makeT(lang);
  return (
    <div className="min-h-screen bg-[#F6F7F9] flex justify-center font-body sm:bg-gradient-to-br sm:from-[#EEF1F6] sm:to-[#DCE1E8] sm:py-6" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style>{fonts}</style>
      <div className="w-full max-w-md min-h-screen flex flex-col sm:min-h-0 sm:h-[860px] sm:max-h-[92vh] sm:rounded-[28px] sm:shadow-2xl sm:border sm:border-[#E4E7EC] sm:overflow-y-auto sm:[transform:translateZ(0)]">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <TycoonMark size={36} />
            <span className="font-display text-lg text-[#101828] font-semibold">Tycoon</span>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher lang={lang} setLang={setLang} compact />
            <button onClick={onLogin} className="font-body text-xs font-semibold text-white rounded-full px-4 py-2" style={{ backgroundColor: NAVY }}>{t("login")}</button>
            <button onClick={onCreateAccount} className="font-body text-xs font-semibold text-white rounded-full px-4 py-2" style={{ backgroundColor: NAVY }}>{t("createAccount")}</button>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
          <h1 className="font-display text-3xl text-[#101828] leading-tight mb-3">{t("welcomeTo")} <span className="text-[#1E4FD6]">Tycoon</span></h1>
          <p className="font-body text-sm text-[#667085] max-w-xs mb-6">{t("tagline")}</p>
          <div className="flex items-center gap-3">
            <button onClick={onGetStarted} className="bg-[#1E4FD6] text-white font-body text-sm font-semibold rounded-lg px-6 py-3 hover:bg-[#3868E0] transition-colors">{t("getStarted")}</button>
            <button onClick={onSignIn} className="bg-white text-[#101828] font-body text-sm font-semibold rounded-lg px-6 py-3 border border-[#E4E7EC]">{t("signIn")}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AccountCard({ accent, icon: Icon, title, subtitle, features, cta, onCreate }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E4E7EC] overflow-hidden flex flex-col">
      <div className="h-1.5" style={{ backgroundColor: accent }} />
      <div className="p-5 flex flex-col items-center text-center flex-1">
        <div className="w-14 h-14 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: accent + "1A" }}>
          <Icon size={24} style={{ color: accent }} />
        </div>
        <h3 className="font-display text-lg text-[#101828] mb-1">{title}</h3>
        <p className="font-body text-xs text-[#667085] mb-4">{subtitle}</p>
        <div className="flex flex-col gap-1.5 items-start w-full mb-5">
          {features.map((f) => (
            <div key={f} className="flex items-center gap-2 font-body text-xs text-[#101828]/80"><Check size={13} style={{ color: accent }} />{f}</div>
          ))}
        </div>
        <button onClick={onCreate} className="mt-auto w-full text-white font-body text-sm font-semibold rounded-lg py-2.5" style={{ backgroundColor: accent }}>{cta}</button>
      </div>
    </div>
  );
}

function RegisterScreen({ onBack, onCreate, onSignIn, lang, setLang }) {
  const t = makeT(lang);
  return (
    <div className="min-h-screen bg-[#F6F7F9] flex justify-center font-body sm:bg-gradient-to-br sm:from-[#EEF1F6] sm:to-[#DCE1E8] sm:py-6" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style>{fonts}</style>
      <div className="w-full max-w-md min-h-screen flex flex-col sm:min-h-0 sm:h-[860px] sm:max-h-[92vh] sm:rounded-[28px] sm:shadow-2xl sm:border sm:border-[#E4E7EC] sm:overflow-y-auto sm:[transform:translateZ(0)]">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <TycoonMark size={36} />
            <span className="font-display text-lg text-[#101828] font-semibold">Tycoon</span>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher lang={lang} setLang={setLang} compact />
            <button onClick={onBack} className="font-body text-xs font-semibold text-[#1E4FD6]">← {t("back")}</button>
          </div>
        </div>

        <div className="px-6 pt-2 pb-6 text-center">
          <h1 className="font-display text-2xl text-[#101828] mb-1">{t("joinTitle")}</h1>
          <p className="font-body text-sm text-[#667085]">{t("joinSubtitle")}</p>
        </div>

        <div className="px-4 flex flex-col gap-4 pb-8">
          <AccountCard
            accent="#0F9D58"
            icon={User}
            title={t("normalTitle")}
            subtitle={t("normalSubtitle")}
            features={["Browse & purchase products", "Track your orders", "Post on Explore & follow others", "Apply to upgrade to seller anytime"]}
            cta={t("createNormal")}
            onCreate={() => onCreate("normal")}
          />
          <AccountCard
            accent="#1E4FD6"
            icon={Store}
            title={t("sellerTitle")}
            subtitle={t("sellerSubtitle")}
            features={["Create & manage your store", "List unlimited products in Market", "Get verified for DailyMarket access", "Analytics, inventory & sales tools"]}
            cta={t("createSeller")}
            onCreate={() => onCreate("seller")}
          />
        </div>

        <div className="text-center pb-8">
          <span className="font-body text-sm text-[#667085]">{t("alreadyHave")} </span>
          <button onClick={onSignIn} className="font-body text-sm font-semibold text-[#1E4FD6]">{t("signInHere")}</button>
        </div>
      </div>
    </div>
  );
}

const WALKTHROUGH_SLIDES = [
  { icon: Clock, title: "DailyMarket", text: "A fresh set of listings drops every day from 9am–9pm. Verified sellers only — check in daily to build your streak." },
  { icon: Plus, title: "Create anything", text: "Tap the floating + button on Explore or DailyMarket to post, upload a short video, or list a product." },
  { icon: WalletIcon, title: "Your Wallet", text: "Activate your wallet for free wallet-to-wallet transfers, escrow-protected purchases, and instant payouts." },
  { icon: Megaphone, title: "Advertise & earn", text: "Bid to promote a seller's product, or boost your own with Tycoon Ads — both pay out straight to your wallet." },
];

function WalkthroughModal({ onDone }) {
  const [i, setI] = useState(0);
  const slide = WALKTHROUGH_SLIDES[i];
  const last = i === WALKTHROUGH_SLIDES.length - 1;
  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-6">
      <div className="w-full max-w-sm bg-white rounded-2xl p-6 flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-full bg-[#EAF0FF] flex items-center justify-center mb-3"><slide.icon size={24} className="text-[#1E4FD6]" /></div>
        <h3 className="font-display text-lg text-[#101828] mb-1">{slide.title}</h3>
        <p className="font-body text-sm text-[#667085] mb-5">{slide.text}</p>
        <div className="flex items-center gap-1.5 mb-4">
          {WALKTHROUGH_SLIDES.map((_, idx) => <div key={idx} className={`h-1.5 rounded-full transition-all ${idx === i ? "w-6 bg-[#1E4FD6]" : "w-1.5 bg-[#E4E7EC]"}`} />)}
        </div>
        <div className="flex gap-2 w-full">
          {!last && <button onClick={onDone} className="flex-1 font-body text-sm text-[#667085] py-2">Skip</button>}
          <button onClick={() => (last ? onDone() : setI(i + 1))} className="flex-1 bg-[#1E4FD6] text-white font-body text-sm font-semibold rounded-lg py-2">{last ? "Get started" : "Next"}</button>
        </div>
      </div>
    </div>
  );
}

function SignInScreen({ onBack, onSignIn, onRegister, lang, setLang }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [asSeller, setAsSeller] = useState(false);
  const t = makeT(lang);

  return (
    <div className="min-h-screen bg-[#F6F7F9] flex justify-center font-body sm:bg-gradient-to-br sm:from-[#EEF1F6] sm:to-[#DCE1E8] sm:py-6" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style>{fonts}</style>
      <div className="w-full max-w-md min-h-screen flex flex-col sm:min-h-0 sm:h-[860px] sm:max-h-[92vh] sm:rounded-[28px] sm:shadow-2xl sm:border sm:border-[#E4E7EC] sm:overflow-y-auto sm:[transform:translateZ(0)]">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <TycoonMark size={36} />
            <span className="font-display text-lg text-[#101828] font-semibold">Tycoon</span>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher lang={lang} setLang={setLang} compact />
            <button onClick={onBack} className="font-body text-xs font-semibold text-[#1E4FD6]">← {t("back")}</button>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center px-6">
          <h1 className="font-display text-2xl text-[#101828] mb-1 text-center">{t("signInTitle")}</h1>
          <p className="font-body text-sm text-[#667085] text-center mb-6">{t("signInSubtitle")}</p>

          <div className="bg-white rounded-2xl border border-[#E4E7EC] p-5 flex flex-col gap-3">
            <div className="flex items-center gap-2 border border-[#E4E7EC] rounded-md px-3 py-2">
              <Mail size={15} className="text-[#667085]" />
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("email")} className="flex-1 outline-none font-body text-sm" />
            </div>
            <div className="flex items-center gap-2 border border-[#E4E7EC] rounded-md px-3 py-2">
              <KeyRound size={15} className="text-[#667085]" />
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder={t("password")} className="flex-1 outline-none font-body text-sm" />
            </div>
            <div className="flex items-center justify-between -mt-1">
              <button onClick={() => setAsSeller(!asSeller)} className="flex items-center gap-2 font-body text-xs text-[#101828]/80">
                <div className={`w-4 h-4 rounded border flex items-center justify-center ${asSeller ? "bg-[#1E4FD6] border-[#1E4FD6]" : "border-[#E4E7EC]"}`}>{asSeller && <Check size={11} className="text-white" />}</div>
                {t("signInAsSeller")}
              </button>
              <button type="button" className="font-body text-[11px] text-[#1E4FD6]">Forgot password?</button>
            </div>
            <button onClick={() => onSignIn(asSeller ? "seller" : "normal")} className="bg-[#1E4FD6] text-white font-body text-sm font-semibold rounded-lg py-2.5 mt-1">{t("signIn")}</button>
            <div className="flex items-center gap-2 my-1"><div className="flex-1 h-px bg-[#E4E7EC]" /><span className="font-mono text-[9px] text-[#98A2B3]">OR CONTINUE WITH</span><div className="flex-1 h-px bg-[#E4E7EC]" /></div>
            <button onClick={() => onSignIn(asSeller ? "seller" : "normal")} className="flex items-center justify-center gap-2 border border-[#E4E7EC] rounded-lg py-2.5 font-body text-sm font-medium text-[#101828]">
              <span className="font-display font-bold text-[15px]" style={{ color: "#4285F4" }}>G</span> Continue with Google
            </button>
          </div>

          <div className="text-center mt-4">
            <span className="font-body text-sm text-[#667085]">{t("noAccount")} </span>
            <button onClick={onRegister} className="font-body text-sm font-semibold text-[#1E4FD6]">{t("register")}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Onboarding: 2-step verification, KYC, Terms, Wallet ----------
const FRAME_STYLES = [
  { id: "minimal", label: "Minimal White", bg: "#FFFFFF", fg: "#101828", accent: "#1E4FD6" },
  { id: "bold", label: "Bold Sale", bg: "#DC2626", fg: "#FFFFFF", accent: "#FEF3C7" },
  { id: "neon", label: "Neon Drop", bg: "#1B1036", fg: "#FFFFFF", accent: "#C084FC" },
  { id: "navy", label: "Classic Navy", bg: NAVY, fg: "#FFFFFF", accent: "#4A90D9" },
];

function StepDots({ step, total }) {
  return (
    <div className="flex items-center justify-center gap-1.5 mb-4">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className={`h-1.5 rounded-full transition-all ${i === step ? "w-6 bg-[#1E4FD6]" : "w-1.5 bg-[#E4E7EC]"}`} />
      ))}
    </div>
  );
}

function TermsContent({ accountType }) {
  return (
    <div className="flex flex-col gap-3 font-body text-xs text-[#101828]/80 leading-relaxed">
      <div>
        <p className="font-semibold text-[#101828] mb-1">1. Your account</p>
        <p>You agree to provide accurate information and keep your login credentials secure. Tycoon may suspend accounts that violate these terms or provide false KYC information.</p>
      </div>
      {accountType === "seller" ? (
        <>
          <div>
            <p className="font-semibold text-[#101828] mb-1">2. Transaction fees</p>
            <p>Tycoon charges a commission on every completed sale, deducted automatically before payout to TycoonPay: <b>5%</b> for verified sellers on domestic sales, <b>7%</b> for unverified sellers. Cross-border sales (buyer and seller in different countries) carry a <b>+2%</b> corridor surcharge to cover international payment processing (7% verified / 9% unverified). A small minimum fee applies to very low-value sales.</p>
          </div>
          <div>
            <p className="font-semibold text-[#101828] mb-1">3. Verification & KYC</p>
            <p>DailyMarket access and the verified badge require a valid <b>NIN</b> and <b>CAC registration number</b>. Providing false KYC details may result in permanent suspension.</p>
          </div>
          <div>
            <p className="font-semibold text-[#101828] mb-1">4. Advertising payouts</p>
            <p>When a buyer's ad request is accepted, Tycoon retains a platform fee from the agreed bid before it is paid out (see Verification plans for reduced rates).</p>
          </div>
          <div>
            <p className="font-semibold text-[#101828] mb-1">5. Payments infrastructure</p>
            <p>TycoonPay payments are processed via licensed third-party payment partners. TycoonPay-to-TycoonPay transfers and wallet top-ups are always free.</p>
          </div>
        </>
      ) : (
        <>
          <div>
            <p className="font-semibold text-[#101828] mb-1">2. Advertise & earn</p>
            <p>When you advertise a seller's product through Advertise & Earn, Tycoon retains a <b>15% platform fee</b> from your ad earnings before crediting your wallet. Verified accounts pay a reduced 10% fee.</p>
          </div>
          <div>
            <p className="font-semibold text-[#101828] mb-1">3. Purchases & escrow</p>
            <p>Payments for purchases are held in escrow with Tycoon admin until delivery is confirmed. TycoonPay-to-TycoonPay transfers between users are always free, and currency conversion carries a 1% fee.</p>
          </div>
          <div>
            <p className="font-semibold text-[#101828] mb-1">4. Identity</p>
            <p>Basic identity verification (phone, optional NIN) helps keep the community safe and may be required to raise your advertising earning limits.</p>
          </div>
          <div>
            <p className="font-semibold text-[#101828] mb-1">5. Payments infrastructure</p>
            <p>TycoonPay payments are processed via licensed third-party payment partners. No card or bank fee is ever shown to you separately — the price you see is the price you pay.</p>
          </div>
        </>
      )}
      <div>
        <p className="font-semibold text-[#101828] mb-1">6. Prohibited activity</p>
        <p>Illegal goods, counterfeit items, and fraudulent listings are prohibited and will result in account removal without refund of fees already collected.</p>
      </div>
    </div>
  );
}

function genWalletId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 10; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return "TP-" + s.slice(0, 4) + "-" + s.slice(4, 8) + s.slice(8);
}

function OnboardingFlow({ accountType, onComplete, onCancel, showToast }) {
  const [step, setStep] = useState(0); // 0 verify-info, 1 otp, 2 account details, 3 kyc, 4 terms, 5 tycoonpay
  const [fullName, setFullName] = useState("");
  const [verifyPhone, setVerifyPhone] = useState("");
  const [email, setEmail] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [nameField, setNameField] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("NG");
  const [region, setRegion] = useState(ECOWAS_COUNTRIES.find((c) => c.code === "NG").regions[0]);
  const [category, setCategory] = useState(SELLER_CATEGORIES[0].id);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState(false);
  const [nin, setNin] = useState("");
  const [cac, setCac] = useState("");
  const [bizAddress, setBizAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [walletActivated, setWalletActivated] = useState(false);
  const [walletId, setWalletId] = useState("");
  const [activating, setActivating] = useState(false);

  const isSeller = accountType === "seller";
  const totalSteps = 6;
  const countryObj = ECOWAS_COUNTRIES.find((c) => c.code === country);
  const currency = countryObj.currency;

  const verifyInfoValid = fullName.trim() && verifyPhone.trim().length >= 7 && email.trim().includes("@");
  const accountValid = nameField.trim() && password.trim().length >= 4 && region;
  const kycValid = isSeller ? nin.trim().length === 11 && cac.trim() && bizAddress.trim() : phone.trim().length >= 7;

  const sendCode = () => { if (verifyInfoValid) { setCodeSent(true); setStep(1); } };
  const verifyOtp = () => {
    if (otp.trim() === "123456") { setOtpError(false); setStep(2); }
    else setOtpError(true);
  };
  const activateTycoonPay = () => {
    setActivating(true);
    setTimeout(() => { setWalletId(genWalletId()); setWalletActivated(true); setActivating(false); }, 1100);
  };

  const finish = () => {
    onComplete({
      nameField: nameField.trim(), fullName: fullName.trim(), phone: phone.trim() || verifyPhone.trim(), email: email.trim(),
      kyc: isSeller ? { nin, cac, bizAddress } : { phone: phone || verifyPhone },
      walletActivated, walletId: walletActivated ? walletId : null,
      country, region, currency, category: isSeller ? category : null,
    });
  };

  const titles = ["Verify your email", "Enter the code", "Account details", isSeller ? "Seller KYC" : "Identity check", "Terms & Conditions", "Activate TycoonPay"];

  return (
    <div className="min-h-screen bg-[#F6F7F9] flex justify-center font-body sm:bg-gradient-to-br sm:from-[#EEF1F6] sm:to-[#DCE1E8] sm:py-6">
      <style>{fonts}</style>
      <ProcessingOverlay message={activating ? "Activating your TycoonPay wallet..." : null} />
      <div className="w-full max-w-md min-h-screen flex flex-col sm:min-h-0 sm:h-[860px] sm:max-h-[92vh] sm:rounded-[28px] sm:shadow-2xl sm:border sm:border-[#E4E7EC] sm:overflow-y-auto sm:[transform:translateZ(0)]">
        <div className="flex items-center justify-between px-4 py-4">
          <button onClick={() => (step === 0 ? onCancel() : setStep(step - 1))} className="text-[#667085]"><ArrowLeft size={19} /></button>
          <span className="font-body text-sm font-semibold text-[#101828]">{titles[step]}</span>
          <span className="font-mono text-[10px] text-[#667085]">{step + 1}/{totalSteps}</span>
        </div>

        <div className="px-6 pt-2 flex-1 flex flex-col">
          <StepDots step={step} total={totalSteps} />

          <div className="flex items-center gap-2 mb-3">
            {isSeller ? <Store size={16} className="text-[#1E4FD6]" /> : <User size={16} className="text-[#1E4FD6]" />}
            <span className="font-body text-xs text-[#667085]">{isSeller ? "Registering a Seller Account" : "Registering a Normal Account"}</span>
          </div>

          {step === 0 && (
            <div className="flex flex-col gap-3">
              <div><label className="font-mono text-[10px] text-[#667085] uppercase">Full name</label><input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="e.g. Priya Nair" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
              <div><label className="font-mono text-[10px] text-[#667085] uppercase">Phone number</label><input value={verifyPhone} onChange={(e) => setVerifyPhone(e.target.value)} placeholder="e.g. 080..." className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
              <div><label className="font-mono text-[10px] text-[#667085] uppercase">Email address</label><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
              <p className="font-body text-xs text-[#667085]">We'll send a 6-digit verification code to this email.</p>
              <button onClick={sendCode} disabled={!verifyInfoValid} className={`font-body text-sm font-semibold rounded-lg py-2.5 mt-2 ${verifyInfoValid ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}>Send verification code</button>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-3">
              <div className="bg-[#EAF0FF] rounded-xl p-3 flex items-start gap-2">
                <Shield size={16} className="text-[#1E4FD6] mt-0.5 shrink-0" />
                <p className="font-body text-xs text-[#101828]/80">Two-step verification: we sent a 6-digit code to <b>{email || "your email"}</b>. (Demo code: <span className="font-mono">123456</span>)</p>
              </div>
              <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter 6-digit code" maxLength={6} className={`w-full border rounded-md px-3 py-2 font-body text-sm outline-none tracking-[0.3em] text-center ${otpError ? "border-[#DC2626]" : "border-[#E4E7EC]"}`} />
              {otpError && <p className="font-body text-xs text-[#DC2626]">Incorrect code — try 123456 for this demo.</p>}
              <button onClick={verifyOtp} disabled={otp.trim().length !== 6} className={`font-body text-sm font-semibold rounded-lg py-2.5 mt-1 ${otp.trim().length === 6 ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}>Verify code</button>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-3">
              <div>
                <label className="font-mono text-[10px] text-[#667085] uppercase">{isSeller ? "Business / store name" : "Username"}</label>
                <input value={nameField} onChange={(e) => setNameField(e.target.value)} placeholder={isSeller ? "e.g. Priya's Pottery" : "e.g. @priya"} className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" />
              </div>
              <div>
                <label className="font-mono text-[10px] text-[#667085] uppercase">Password</label>
                <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Create a password" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" />
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="font-mono text-[10px] text-[#667085] uppercase">Country</label>
                  <select value={country} disabled className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none bg-[#F6F7F9] text-[#667085]">
                    <option value="NG">Nigeria</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="font-mono text-[10px] text-[#667085] uppercase">State</label>
                  <select value={region} onChange={(e) => setRegion(e.target.value)} className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none">
                    {countryObj.regions.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>
              <p className="font-mono text-[9px] text-[#98A2B3]">Tycoon is launching in Nigeria first — more ECOWAS countries and Cameroon coming soon.</p>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#667085]"><Globe size={11} /> Your TycoonPay currency will be <b className="text-[#101828]">{currency}</b> ({CURRENCY_SYMBOLS[currency]})</div>
              {isSeller && (
                <div>
                  <label className="font-mono text-[10px] text-[#667085] uppercase">Store category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none">
                    {SELLER_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                  </select>
                  <p className="font-body text-[10px] text-[#667085] mt-1">Your listing form will adapt to this category (e.g. {categoryOf(category).extraLabel.toLowerCase()}).</p>
                </div>
              )}
              <button onClick={() => accountValid && setStep(3)} disabled={!accountValid} className={`font-body text-sm font-semibold rounded-lg py-2.5 mt-2 ${accountValid ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}>Continue</button>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-3">
              {isSeller ? (
                <>
                  <div className="bg-[#FEF3C7] border border-[#FDE68A] rounded-xl p-3 font-body text-xs text-[#B45309]">NIN and CAC are compulsory for seller accounts to unlock verification and DailyMarket.</div>
                  <div><label className="font-mono text-[10px] text-[#667085] uppercase">NIN (National ID Number)</label><input value={nin} onChange={(e) => setNin(e.target.value.replace(/\D/g, "").slice(0, 11))} placeholder="11-digit NIN" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
                  <div><label className="font-mono text-[10px] text-[#667085] uppercase">CAC registration number</label><input value={cac} onChange={(e) => setCac(e.target.value)} placeholder="e.g. RC1234567" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
                  <div><label className="font-mono text-[10px] text-[#667085] uppercase">Business address</label><input value={bizAddress} onChange={(e) => setBizAddress(e.target.value)} placeholder="Street, city, state" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
                  <button disabled className="border border-dashed border-[#E4E7EC] rounded-md py-2.5 font-body text-xs text-[#98A2B3]">Upload ID / CAC certificate (disabled in preview)</button>
                </>
              ) : (
                <>
                  <div className="bg-[#EAF0FF] rounded-xl p-3 font-body text-xs text-[#101828]/80">A lighter identity check keeps the community safe. NIN is optional for normal accounts.</div>
                  <div><label className="font-mono text-[10px] text-[#667085] uppercase">Phone number</label><input value={phone || verifyPhone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 080..." className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
                  <div><label className="font-mono text-[10px] text-[#667085] uppercase">NIN (optional)</label><input value={nin} onChange={(e) => setNin(e.target.value.replace(/\D/g, "").slice(0, 11))} placeholder="11-digit NIN" className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none" /></div>
                </>
              )}
              <button onClick={() => kycValid && setStep(4)} disabled={!kycValid} className={`font-body text-sm font-semibold rounded-lg py-2.5 mt-1 ${kycValid ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}>Continue</button>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col gap-3">
              <div className="border border-[#E4E7EC] rounded-xl p-3 max-h-64 overflow-y-auto">
                <TermsContent accountType={accountType} />
              </div>
              <button onClick={() => setAgreed(!agreed)} className="flex items-center gap-2 font-body text-xs text-[#101828]">
                <div className={`w-4 h-4 rounded border flex items-center justify-center ${agreed ? "bg-[#1E4FD6] border-[#1E4FD6]" : "border-[#E4E7EC]"}`}>{agreed && <Check size={11} className="text-white" />}</div>
                I have read and agree to Tycoon's Terms & Conditions
              </button>
              <button onClick={() => agreed && setStep(5)} disabled={!agreed} className={`font-body text-sm font-semibold rounded-lg py-2.5 mt-1 ${agreed ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}>Accept & continue</button>
            </div>
          )}

          {step === 5 && (
            <div className="flex flex-col gap-3">
              <div className="bg-white rounded-xl p-5 border border-[#E4E7EC] text-center">
                <div className="w-12 h-12 rounded-xl bg-[#1E4FD6] flex items-center justify-center mx-auto mb-2"><WalletIcon size={20} className="text-white" /></div>
                <p className="font-body text-sm text-[#101828] mb-1">Activate TycoonPay</p>
                <p className="font-body text-xs text-[#667085] mb-3">Zero fees on wallet-to-wallet transfers, escrow-protected purchases, and instant payouts — secured by bank-grade payment infrastructure.</p>
                <button onClick={activateTycoonPay} disabled={activating} className={`font-body text-xs font-semibold rounded-md px-4 py-2 ${walletActivated ? "bg-[#0F9D58] text-white" : "bg-[#1E4FD6] text-white"}`}>{walletActivated ? "Activated ✓" : activating ? "Activating..." : "Activate now"}</button>
                {walletActivated && <div className="mt-3 bg-[#EAF0FF] rounded-md p-2 font-mono text-xs text-[#1E4FD6]">Wallet ID: {walletId}</div>}
              </div>
              <button onClick={finish} className="bg-[#1E4FD6] text-white font-body text-sm font-semibold rounded-lg py-2.5 mt-1">{walletActivated ? "Finish" : "Skip for now & finish"}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Verification subscription ----------
function PolicyAccordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl border border-[#E4E7EC] overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-4 py-3">
        <span className="font-body text-sm font-semibold text-[#101828]">{title}</span>
        <ChevronRight size={16} className={`text-[#667085] transition-transform ${open ? "rotate-90" : ""}`} />
      </button>
      {open && <div className="px-4 pb-4 flex flex-col gap-2 font-body text-xs text-[#667085] leading-relaxed">{children}</div>}
    </div>
  );
}

function LegalPoliciesPage({ onBack }) {
  return (
    <PageShell title="Legal & Policies" onBack={onBack}>
      <p className="font-body text-xs text-[#667085]">These govern how Tycoon, TycoonPay, and everyone using the platform operate together. Terms & Conditions are shown during account creation — the policies below cover the rest.</p>

      <PolicyAccordion title="Privacy Policy">
        <p><b>What we collect:</b> account details, KYC documents (NIN/CAC where applicable), location, transaction and browsing history, device information.</p>
        <p><b>Why:</b> to verify identity, process payments securely, prevent fraud, and improve the marketplace experience.</p>
        <p><b>Who it's shared with:</b> licensed payment processors (for transactions only), and never sold to third-party advertisers.</p>
        <p><b>Your rights:</b> you can request a copy of your data or ask for account deletion at any time via Settings.</p>
      </PolicyAccordion>

      <PolicyAccordion title="Refund & Dispute Resolution Policy">
        <p>If an item isn't delivered, doesn't match its listing, or arrives damaged, buyers have <b>7 days after expected delivery</b> to open a dispute from the order's detail page.</p>
        <p>Escrowed funds stay held during a dispute — sellers cannot be paid out until it's resolved.</p>
        <p>Tycoon's trust team reviews evidence from both sides and issues a decision within 3–5 business days: full refund, partial refund, or release to seller.</p>
        <p>Digital goods and perishable DailyMarket items may have shorter or no refund windows, disclosed on the listing itself.</p>
      </PolicyAccordion>

      <PolicyAccordion title="Seller Agreement">
        <p>Sellers must provide accurate listing information, honor stated prices and stock, and ship within the timeframe stated at checkout.</p>
        <p>Prohibited: counterfeit goods, illegal items, items requiring licenses you don't hold, and misleading pricing.</p>
        <p>Repeated disputes, fake tracking claims, or false KYC information can result in suspension and forfeiture of pending payouts tied to the violation.</p>
        <p>Fees and verification tiers are governed by the Terms & Conditions shown at signup.</p>
      </PolicyAccordion>

      <PolicyAccordion title="AML & Fraud Prevention Policy">
        <p>Tycoon monitors TycoonPay for patterns consistent with money laundering or fraud — unusual transaction volume, rapid wallet-to-wallet transfers, or mismatched KYC details.</p>
        <p>Large or suspicious transactions may be held for manual review before funds are released.</p>
        <p>Accounts found in violation may be reported to relevant financial authorities as required by law in the applicable ECOWAS member state.</p>
        <p>Daily and monthly transaction limits apply based on verification tier — unverified accounts have lower limits.</p>
      </PolicyAccordion>

      <PolicyAccordion title="Community Guidelines">
        <p>Be respectful in Explore posts, comments, DMs, and groups. No harassment, hate speech, or spam.</p>
        <p>Don't impersonate other sellers or use another business's branding without permission.</p>
        <p>Promotional posts and promo codes must reflect genuine offers — misleading discounts can be removed.</p>
        <p>Reports are reviewed by Tycoon's trust team; repeated violations may result in an Explore posting restriction or account suspension.</p>
      </PolicyAccordion>

      <PolicyAccordion title="Cookie Policy">
        <p>Tycoon uses essential cookies/local storage to keep you signed in and remember preferences like language and dark mode.</p>
        <p>No third-party advertising cookies are used — Tycoon and Tycoon Ads do not sell browsing data to outside advertisers.</p>
      </PolicyAccordion>
    </PageShell>
  );
}

function TrustSafetyPage({ onBack }) {
  const points = [
    { icon: Shield, title: "Escrow protection", text: "Every purchase is held in escrow with Tycoon admin and only released to the seller once you confirm delivery." },
    { icon: BadgeCheck, title: "Verified sellers", text: "Verified badges mean a seller has completed NIN and CAC checks. Only verified sellers can list in DailyMarket or go live." },
    { icon: Receipt, title: "Transaction IDs & receipts", text: "Every completed order generates a unique transaction ID and receipt, delivered straight to your Inbox." },
    { icon: WalletIcon, title: "TycoonPay security", text: "Wallets are encrypted and monitored for fraud. Payments are processed through licensed payment partners." },
    { icon: ThumbsUp, title: "Reviews you can trust", text: "Reviews from confirmed purchases carry a verified-purchase badge, so you know it's from someone who actually bought the item." },
    { icon: Megaphone, title: "Report a problem", text: "Flag a listing, seller, or transaction any time from its detail page — our trust team reviews reports within 24 hours." },
  ];
  return (
    <PageShell title="Trust & Safety" onBack={onBack}>
      <div className="bg-[#EAF0FF] rounded-xl p-3 text-center">
        <Shield size={22} className="text-[#1E4FD6] mx-auto mb-1" />
        <p className="font-body text-sm text-[#101828]">Buy and sell with confidence on Tycoon</p>
      </div>
      {points.map((p, i) => (
        <div key={i} className="bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-[#EEF1F6] flex items-center justify-center shrink-0"><p.icon size={15} className="text-[#1E4FD6]" /></div>
          <div><span className="font-body text-sm font-semibold text-[#101828] block">{p.title}</span><span className="font-body text-xs text-[#667085]">{p.text}</span></div>
        </div>
      ))}
      <div>
        <SectionLabel>Transaction fee schedule</SectionLabel>
        <div className="bg-white rounded-xl border border-[#E4E7EC] divide-y divide-[#E4E7EC]">
          {[
            ["Domestic sale — verified seller", "5%"],
            ["Domestic sale — unverified seller", "7%"],
            ["Cross-border sale — verified seller", "7%"],
            ["Cross-border sale — unverified seller", "9%"],
            ["Ad payout — verified", "10%"],
            ["Ad payout — unverified", "15%"],
            ["TycoonPay-to-TycoonPay transfer", "Free"],
            ["Wallet top-up", "Free"],
            ["Currency conversion / send abroad", "1%"],
          ].map(([label, fee]) => (
            <div key={label} className="flex items-center justify-between px-4 py-2.5">
              <span className="font-body text-xs text-[#101828]">{label}</span>
              <span className={`font-mono text-xs font-semibold ${fee === "Free" ? "text-[#0F9D58]" : "text-[#1E4FD6]"}`}>{fee}</span>
            </div>
          ))}
        </div>
        <p className="font-body text-[10px] text-[#667085] mt-2">Fees cover payment processing (via licensed partners), escrow, and platform costs. Buyers never see a separate checkout fee — the listed price is what you pay.</p>
      </div>
    </PageShell>
  );
}

function SubscriptionPage({ onBack, accountType, sellerTier, normalTier, renewsAt, kycDone, onSubscribe, onGoKyc }) {
  const plans = accountType === "seller" ? [
    { id: "free", name: "Free", price: "$0", badge: null, perks: ["List in Market", "Standard support", "Standard commission (7% domestic / 9% cross-border)"] },
    { id: "pro", name: "Verified Pro", price: "$9.99/mo", badge: "VSB", perks: ["Verified Seller Badge (VSB)", "DailyMarket access & Go Live", "Priority placement in search", "Commission reduced to 5% / 7%", "Advertise & Earn platform fee reduced to 10%"] },
    { id: "business", name: "Business Elite", price: "$24.99/mo", badge: "VSB", perks: ["Everything in Verified Pro", "20% off all Tycoon Ads boost fees", "Advanced sales & ad analytics", "Unlimited Store Chapters", "Priority support response"] },
  ] : [
    { id: "free", name: "Free", price: "$0", badge: null, perks: ["Buy & follow", "Standard Advertise & Earn limits (15% platform fee)"] },
    { id: "plus", name: "Plus", price: "$2.99/mo", badge: "Member", perks: ["Verified Member badge", "Higher Advertise & Earn limits", "Platform fee reduced to 10%", "Faster payouts", "Zero currency-conversion fee (vs. 1%)", "Early access to DailyMarket drops"] },
  ];
  const activeTier = accountType === "seller" ? sellerTier : normalTier;
  const activePlan = plans.find((p) => p.id === activeTier);

  return (
    <PageShell title="Verification & plans" onBack={onBack}>
      <div className="bg-white rounded-xl p-3 border border-[#E4E7EC] flex items-start gap-2">
        {accountType === "seller" ? <VSBBadge size="lg" /> : <VerifiedMemberBadge size="lg" />}
        <p className="font-body text-xs text-[#667085]">
          {accountType === "seller"
            ? "The VSB marks a real, KYC-verified business — NIN and CAC checked. It only ever appears on seller accounts."
            : "The Verified Member badge marks a trusted individual buyer — a lighter phone-based check. It's a different badge from a seller's VSB on purpose: buyers aren't businesses."}
        </p>
      </div>

      {activeTier !== "free" && renewsAt && (
        <div className="bg-[#101828] rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="font-mono text-[9px] text-white/50 uppercase block mb-0.5">Current plan</span>
            <span className="font-body text-sm text-white font-semibold">{activePlan.name} — {activePlan.price}</span>
            <div className="font-mono text-[10px] text-white/60 mt-1">Renews {new Date(renewsAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</div>
          </div>
          <button onClick={() => onSubscribe("free")} className="font-body text-xs font-semibold text-white bg-white/10 rounded-md px-3 py-1.5 hover:bg-white/20">Cancel plan</button>
        </div>
      )}

      {accountType === "seller" && !kycDone && (
        <div className="bg-[#FEF3C7] border border-[#FDE68A] rounded-xl p-3 flex items-center justify-between">
          <span className="font-body text-xs text-[#B45309]">Complete NIN & CAC KYC to unlock Verified Pro or Business Elite.</span>
          <button onClick={onGoKyc} className="font-body text-xs font-semibold text-[#B45309] underline">Complete KYC</button>
        </div>
      )}
      {plans.map((p) => {
        const isActive = p.id === activeTier;
        const locked = p.id !== "free" && accountType === "seller" && !kycDone;
        const isDowngrade = !isActive && plans.findIndex((x) => x.id === p.id) < plans.findIndex((x) => x.id === activeTier);
        return (
          <div key={p.id} className={`bg-white rounded-xl p-4 border ${isActive ? "border-[#1E4FD6]" : "border-[#E4E7EC]"}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-1.5 font-body text-sm font-semibold text-[#101828]">{p.name}{p.badge === "VSB" && <VSBBadge />}{p.badge === "Member" && <VerifiedMemberBadge />}</span>
              <span className="font-mono text-sm text-[#1E4FD6]">{p.price}</span>
            </div>
            <div className="flex flex-col gap-1 mb-3">
              {p.perks.map((f) => <div key={f} className="flex items-center gap-2 font-body text-xs text-[#101828]/80"><Check size={12} className="text-[#0F9D58]" />{f}</div>)}
            </div>
            {isActive ? (
              <span className="font-mono text-[10px] text-white bg-[#0F9D58] rounded px-2 py-1">CURRENT PLAN</span>
            ) : (
              <button
                onClick={() => onSubscribe(p.id)}
                disabled={locked}
                className={`w-full font-body text-xs font-semibold rounded-md py-2 ${locked ? "bg-[#EEF1F6] text-[#98A2B3]" : "bg-[#1E4FD6] text-white"}`}
              >
                {p.id === "free" ? "Downgrade to Free" : isDowngrade ? `Downgrade to ${p.name}` : "Subscribe"}
              </button>
            )}
          </div>
        );
      })}
    </PageShell>
  );
}

// ---------- Tycoon Ads Studio (monetized ad creator) ----------
function TycoonAdsStudioPage({ onBack, marketProducts, myId, wallet, onPublish, sellerVerified, sellerTier }) {
  const myProducts = marketProducts.filter((p) => p.person === myId);
  const [productId, setProductId] = useState(myProducts[0] && myProducts[0].id);
  const [frameId, setFrameId] = useState(FRAME_STYLES[0].id);
  const [format, setFormat] = useState("photo"); // photo | video
  const [placement, setPlacement] = useState(sellerVerified ? "dailymarket" : "explore");
  const isBusiness = sellerTier === "business";
  const PLACEMENT_FEE = { explore: isBusiness ? 7.99 : 9.99, dailymarket: isBusiness ? 3.99 : 4.99 };
  const FEE = PLACEMENT_FEE[placement];
  const frame = FRAME_STYLES.find((f) => f.id === frameId);
  const product = myProducts.find((p) => p.id === productId);

  return (
    <PageShell title="Tycoon Ads Studio" onBack={onBack}>
      {isBusiness && <div className="bg-[#EAF0FF] border border-[#C9D8FA] rounded-xl p-2 flex items-center gap-1.5 font-mono text-[10px] text-[#1E4FD6]"><Star size={11} />Business plan discount applied — 20% off boost fees</div>}
      {myProducts.length === 0 ? (
        <p className="font-body text-sm text-[#667085] text-center py-8">List a product in the Market first to create an ad for it.</p>
      ) : (
        <>
          <div>
            <span className="font-mono text-[10px] text-[#667085] uppercase mb-2 block">Placement</span>
            <div className="flex flex-col gap-2">
              <button onClick={() => setPlacement("dailymarket")} disabled={!sellerVerified} className={`flex items-center justify-between p-3 rounded-lg border text-left ${placement === "dailymarket" ? "border-[#1E4FD6] bg-[#EAF0FF]" : "border-[#E4E7EC] bg-white"} ${!sellerVerified ? "opacity-50" : ""}`}>
                <div>
                  <span className="font-body text-sm text-[#101828] font-medium block">DailyMarket</span>
                  <span className="font-body text-[10px] text-[#667085]">Shoppers only, verified sellers · narrower reach</span>
                </div>
                <span className="font-mono text-sm font-bold text-[#1E4FD6]">${PLACEMENT_FEE.dailymarket}</span>
              </button>
              {!sellerVerified && <p className="font-body text-[10px] text-[#B45309] -mt-1">Get verified to advertise in DailyMarket.</p>}
              <button onClick={() => setPlacement("explore")} className={`flex items-center justify-between p-3 rounded-lg border text-left ${placement === "explore" ? "border-[#1E4FD6] bg-[#EAF0FF]" : "border-[#E4E7EC] bg-white"}`}>
                <div>
                  <span className="font-body text-sm text-[#101828] font-medium block">Explore</span>
                  <span className="font-body text-[10px] text-[#667085]">Open to everyone on Tycoon · widest reach, costs more</span>
                </div>
                <span className="font-mono text-sm font-bold text-[#1E4FD6]">${PLACEMENT_FEE.explore}</span>
              </button>
            </div>
          </div>

          <div>
            <label className="font-mono text-[10px] text-[#667085] uppercase">Product</label>
            <select value={productId} onChange={(e) => setProductId(e.target.value)} className="w-full mt-1 border border-[#E4E7EC] rounded-md px-3 py-2 font-body text-sm outline-none">
              {myProducts.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>

          <div>
            <span className="font-mono text-[10px] text-[#667085] uppercase mb-2 block">Frame style</span>
            <div className="grid grid-cols-4 gap-2">
              {FRAME_STYLES.map((f) => (
                <button key={f.id} onClick={() => setFrameId(f.id)} className={`h-12 rounded-lg border-2 flex items-center justify-center ${frameId === f.id ? "border-[#1E4FD6]" : "border-transparent"}`} style={{ backgroundColor: f.bg }}>
                  <span className="font-mono text-[8px]" style={{ color: f.fg }}>{f.label.split(" ")[0]}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="font-mono text-[10px] text-[#667085] uppercase mb-2 block">Format</span>
            <div className="flex gap-2">
              <button onClick={() => setFormat("photo")} className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-md border font-body text-xs ${format === "photo" ? "bg-[#1E4FD6] text-white border-[#1E4FD6]" : "bg-white border-[#E4E7EC] text-[#667085]"}`}><ImageIcon size={13} /> Photo ad</button>
              <button onClick={() => setFormat("video")} className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-md border font-body text-xs ${format === "video" ? "bg-[#1E4FD6] text-white border-[#1E4FD6]" : "bg-white border-[#E4E7EC] text-[#667085]"}`}><VideoIcon size={13} /> Short video ad</button>
            </div>
          </div>

          {product && (
            <div>
              <span className="font-mono text-[10px] text-[#667085] uppercase mb-2 block">Preview</span>
              <div className="rounded-xl overflow-hidden relative h-52 flex flex-col items-center justify-center" style={{ backgroundColor: frame.bg }}>
                {format === "video" && <Play size={30} style={{ color: frame.accent }} className="mb-2" />}
                <span className="font-display text-lg text-center px-6" style={{ color: frame.fg }}>{product.name}</span>
                <span className="font-mono text-xl font-bold mt-1" style={{ color: frame.accent }}>${product.price}</span>
                <div className="absolute bottom-2 right-2 bg-black/40 rounded px-2 py-1 flex items-center gap-1">
                  <Megaphone size={10} className="text-white" /><span className="font-mono text-[8px] text-white">Tycoon Ads</span>
                </div>
                {format === "video" && <span className="absolute bottom-2 left-2 font-mono text-[8px] text-white/70">ends with "Tycoon Ads" outro</span>}
              </div>
            </div>
          )}

          <div className="bg-[#EAF0FF] rounded-xl p-3 flex items-center justify-between">
            <span className="font-body text-xs text-[#101828]">Boost fee (paid to Tycoon)</span>
            <span className="font-mono text-sm text-[#1E4FD6] font-bold">${FEE}</span>
          </div>

          <button
            onClick={() => onPublish({ product, frame, format, fee: FEE, placement })}
            disabled={!wallet.activated || wallet.balance < FEE}
            className={`font-body text-sm font-semibold rounded-md py-2.5 ${wallet.activated && wallet.balance >= FEE ? "bg-[#1E4FD6] text-white" : "bg-[#EEF1F6] text-[#98A2B3]"}`}
          >
            Publish sponsored ad — ${FEE}
          </button>
          {(!wallet.activated || wallet.balance < FEE) && <p className="font-body text-xs text-[#DC2626] text-center">{!wallet.activated ? "Activate your wallet first." : "Insufficient wallet balance — add funds in Wallet."}</p>}
        </>
      )}
    </PageShell>
  );
}

// ---------- App shell ----------
export default function Tycoon() {
  const [screen, setScreen] = useState("landing"); // landing | register | onboarding | signin | app
  const [pendingAccountType, setPendingAccountType] = useState("normal");
  const [tab, setTab] = useState("timeline");
  const [accountType, setAccountType] = useState("normal");
  const [menuOpen, setMenuOpen] = useState(false);
  const [page, setPage] = useState(null);
  const [advertisePrefill, setAdvertisePrefill] = useState(null);
  const [userStack, setUserStack] = useState([]);
  const [following, setFollowing] = useState(new Set(["mara", "lio"]));
  const [inbox, setInbox] = useState(INITIAL_INBOX);
  const [cartItems, setCartItems] = useState([]);
  const [sales, setSales] = useState(INITIAL_SALES);
  const [myDisplayName, setMyDisplayName] = useState("");
  const [myFullName, setMyFullName] = useState("");
  const [myEmail, setMyEmail] = useState("");
  const [myPhone, setMyPhone] = useState("");
  const [myCountry, setMyCountry] = useState("NG");
  const [myRegion, setMyRegion] = useState("Lagos");
  const [myCurrency, setMyCurrency] = useState("NGN");
  const [myCategory, setMyCategory] = useState(null);
  const [kyc, setKyc] = useState(null);
  const [sellerVerified, setSellerVerified] = useState(false);
  const [normalVerified, setNormalVerified] = useState(false);
  const [sellerTier, setSellerTier] = useState("free"); // free | pro | business
  const [normalTier, setNormalTier] = useState("free"); // free | plus
  const [renewsAt, setRenewsAt] = useState(null);
  const [justBought, setJustBought] = useState(null);
  const [adRequests, setAdRequests] = useState(INITIAL_AD_REQUESTS);
  const [adEligible, setAdEligible] = useState(new Set(INITIAL_MARKET_PRODUCTS.filter((p) => p.openForAds).map((p) => p.id)));
  const [wallet, setWallet] = useState({ activated: false, walletId: null, linked: null, balance: 128.5, foreignBalances: {}, transactions: [{ label: "Received from @diegom", amount: 15 }, { label: "Order: Walnut Tray", amount: -68 }] });
  const [engagement, setEngagement] = useState(buildInitialEngagement);
  const [toast, setToast] = useState("");
  const [processing, setProcessing] = useState(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [composerInitialMedia, setComposerInitialMedia] = useState("none");
  const [followersView, setFollowersView] = useState(null); // { id, type }
  const [chats, setChats] = useState([
    { id: "dm-diegom", type: "dm", members: ["diegom"], messages: [{ from: "diegom", text: "Hey! Did the order ship yet?", time: "10:14" }] },
    { id: "dm-aishaw", type: "dm", members: ["aishaw"], messages: [] },
    { id: "grp-sellers", type: "group", name: "Portland Makers", members: ["fen", "tom"], messages: [{ from: "fen", text: "Anyone up for a pop-up next month?", time: "Mon" }] },
  ]);

  const [timelinePosts, setTimelinePosts] = useState(INITIAL_TIMELINE_POSTS);
  const [marketProducts, setMarketProducts] = useState(INITIAL_MARKET_PRODUCTS.map((p) => ({ ...p, openForAds: p.openForAds })));
  const [dailyProducts, setDailyProducts] = useState(INITIAL_DAILY_PRODUCTS);
  const [inventory, setInventory] = useState(INITIAL_INVENTORY.map((i) => ({ ...i, marketId: i.id.startsWith("mkt") ? i.id : null })));

  // New feature state
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState("en");
  const t = makeT(lang);
  const [groupBuys, setGroupBuys] = useState(INITIAL_GROUP_BUYS);
  const [liveSessions, setLiveSessions] = useState([]);
  const [dailyPosts, setDailyPosts] = useState([]);
  const [tycoonAds, setTycoonAds] = useState([]);
  const tycoonAdsRef = useRef([]);
  useEffect(() => { tycoonAdsRef.current = tycoonAds; }, [tycoonAds]);
  const [quickPostOpen, setQuickPostOpen] = useState(false);
  const [streak, setStreak] = useState(0);
  const [streakSeenToday, setStreakSeenToday] = useState(false);
  const [loyaltyPoints, setLoyaltyPoints] = useState(240);
  const [referralCode] = useState("TYCOON-" + Math.random().toString(36).slice(2, 7).toUpperCase());
  const [referrals, setReferrals] = useState([]);
  const [storefront, setStorefront] = useState({ bannerId: "navy" });
  const [chapters, setChapters] = useState(INITIAL_CHAPTERS);
  const [followedChapters, setFollowedChapters] = useState(new Set());
  const [chapterComposerOpen, setChapterComposerOpen] = useState(false);
  const [openChapterId, setOpenChapterId] = useState(null);
  const [purchasedIds, setPurchasedIds] = useState(new Set());

  const myId = accountType === "seller" ? "mara" : "priyan";

  const openFollowers = (id, type) => setFollowersView({ id, type });

  const joinGroupBuy = (productId) => {
    setGroupBuys((prev) => {
      const gb = prev[productId];
      if (!gb || gb.joined.includes(myId)) return prev;
      const updated = { ...gb, joined: [...gb.joined, myId] };
      if (updated.joined.length === updated.target) showToast("Group buy unlocked! Discount now active.");
      else showToast("Joined the group buy");
      return { ...prev, [productId]: updated };
    });
  };

  const goLive = () => {
    const myProduct = marketProducts.find((p) => p.person === myId);
    if (!myProduct) { showToast("List a product first to go live."); return; }
    const session = { id: genId("live"), person: myId, product: myProduct.name, price: myProduct.price, viewers: 24 };
    setLiveSessions((prev) => [session, ...prev]);
    showToast("You're live!");
  };
  const goLiveSocial = () => {
    const session = { id: genId("live"), person: myId, product: null, price: null, viewers: 12 };
    setLiveSessions((prev) => [session, ...prev]);
    showToast("You're live on Explore!");
  };
  const submitQuickPost = (text) => {
    setDailyPosts((prev) => [{ id: genId("dp"), person: myId, text, time: "now" }, ...prev]);
    setQuickPostOpen(false);
    showToast("Posted to DailyMarket");
  };

  const redeemPoints = () => {
    if (loyaltyPoints < 100) return;
    setLoyaltyPoints((p) => p - 100);
    setWallet((w) => ({ ...w, balance: w.balance + 1, transactions: [{ label: "Redeemed 100 loyalty points", amount: 1 }, ...w.transactions] }));
    showToast("Redeemed 100 points for $1");
  };

  const simulateReferral = () => {
    const names = ["@newuser42", "@jordan_k", "@mika.b"];
    const name = names[referrals.length % names.length];
    setReferrals((prev) => [...prev, name]);
    setWallet((w) => ({ ...w, balance: w.balance + 5, transactions: [{ label: `Referral bonus — ${name} joined`, amount: 5 }, ...w.transactions] }));
    showToast(`${name} joined with your code — $5 credited`);
  };

  const sendChatMessage = (chatId, text) => {
    setChats((prev) => prev.map((c) => c.id === chatId ? { ...c, messages: [...c.messages, { from: "you", text, time: "now" }] } : c));
  };
  const createGroup = (name, members) => {
    const id = genId("grp");
    setChats((prev) => [...prev, { id, type: "group", name, members, messages: [] }]);
    showToast(`Group "${name}" created`);
    return id;
  };

  useEffect(() => {
    const t = setInterval(() => {
      setAdRequests((prev) => prev.map((r) => r.status === "active" && r.current < r.target ? { ...r, current: Math.min(r.target, r.current + Math.floor(Math.random() * 30) + 5) } : r));
    }, 2500);
    return () => clearInterval(t);
  }, []);

  // Simulate paid reach for Tycoon Ads: views/reach tick upward for ~2 minutes after publish, then settle.
  useEffect(() => {
    const t = setInterval(() => {
      setTycoonAds((prev) => prev.map((ad) => {
        const ageMs = Date.now() - ad.publishedAt;
        if (ageMs > 120000) return ad; // stops climbing after ~2 min, like a real campaign settling
        const bump = Math.floor(Math.random() * (ad.placement === "explore" ? 60 : 25)) + 8;
        return { ...ad, reach: ad.reach + bump, views: ad.views + bump };
      }));
      setTimelinePosts((prev) => prev.map((p) => {
        const ad = tycoonAdsRef.current.find((a) => a.postId === p.id);
        return ad ? { ...p, views: String(ad.views) } : p;
      }));
      setDailyPosts((prev) => prev.map((p) => {
        const ad = tycoonAdsRef.current.find((a) => a.postId === p.id);
        return ad ? { ...p, views: String(ad.views) } : p;
      }));
    }, 2200);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (tab === "daily" && !streakSeenToday) {
      setStreak((s) => s + 1);
      setStreakSeenToday(true);
      showToast("DailyMarket streak +1 🔥");
    }
  }, [tab]);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2000); };

  const toggleFollow = (id) => setFollowing((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleFollowChapter = (id) => setFollowedChapters((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const createChapter = ({ name, description, bannerId }) => {
    const newChapter = { id: genId("ch"), storeId: myId, name, description, bannerId, productIds: [], followerSeed: 0 };
    setChapters((prev) => [...prev, newChapter]);
    setChapterComposerOpen(false);
    showToast(`Chapter "${name}" created`);
  };
  const openProfile = (id) => { setUserStack((s) => [...s, id]); setPage(null); };
  const popProfile = () => setUserStack((s) => s.slice(0, -1));
  const toggleAdEligible = (productId) => {
    setAdEligible((prev) => { const n = new Set(prev); n.has(productId) ? n.delete(productId) : n.add(productId); return n; });
    setMarketProducts((prev) => prev.map((p) => p.id === productId ? { ...p, openForAds: !p.openForAds } : p));
  };

  const engagementApi = {
    state: engagement,
    toggleLike: (id) => setEngagement((prev) => { const e = prev[id] || { likeCount: 0, liked: false, commentCount: 0, redropped: false }; return { ...prev, [id]: { ...e, liked: !e.liked, likeCount: e.likeCount + (e.liked ? -1 : 1) } }; }),
    toggleRedrop: (id) => setEngagement((prev) => { const e = prev[id] || { likeCount: 0, liked: false, commentCount: 0, redropped: false }; const wasOff = !e.redropped; if (wasOff) showToast("Redropped to your followers"); return { ...prev, [id]: { ...e, redropped: !e.redropped } }; }),
    bumpComment: (id) => setEngagement((prev) => { const e = prev[id] || { likeCount: 0, liked: false, commentCount: 0, redropped: false }; return { ...prev, [id]: { ...e, commentCount: e.commentCount + 1 } }; }),
  };

  const cartApi = {
    justBought,
    addToCart: (product) => { setCartItems((c) => [...c, { id: product.id, name: product.name, price: product.price, person: product.person, location: product.location }]); showToast("Added to cart"); },
    buyNow: (product) => { setCartItems((c) => [...c, { id: product.id, name: product.name, price: product.price, person: product.person, location: product.location }]); setJustBought(product.id); setTimeout(() => setJustBought(null), 1200); },
  };

  const uiApi = { showToast, share: () => { try { navigator.clipboard.writeText("https://tycoon.app/share/" + genTxnId()); } catch (e) {} showToast("Link copied to clipboard"); } };

  const dataApi = {
    timelinePosts, marketProducts, dailyProducts, inventory,
    addPost: (post) => setTimelinePosts((prev) => [post, ...prev]),
    addMarketProduct: (product) => { setMarketProducts((prev) => [product, ...prev]); setInventory((prev) => [{ id: product.id, marketId: product.id, name: product.name, channel: "Market", stock: product.stock, sold: 0 }, ...prev]); },
    addDailyProduct: (product) => { setDailyProducts((prev) => [product, ...prev]); setInventory((prev) => [{ id: product.id, marketId: null, name: product.name, channel: "DailyMarket", stock: product.stock, sold: 0 }, ...prev]); },
  };

  const handleCheckout = () => {
    setProcessing("Processing payment via TycoonPay...");
    setTimeout(() => {
      const txnId = genTxnId();
      const total = cartItems.reduce((s, i) => s + i.price, 0);
      const subOrders = buildSubOrders(cartItems, myCountry);
      const sellerCount = subOrders.length;

      setSales((prev) => [
        ...subOrders.map((so) => ({
          subOrderId: so.subOrderId, sellerId: so.sellerId, buyer: PEOPLE[myId].name,
          item: so.items.map((i) => i.name).join(", "), subtotal: so.subtotal,
          feePct: so.feePct, feeAmount: so.feeAmount, payout: so.payout, status: so.status,
        })),
        ...prev,
      ]);

      setInbox((prev) => [{
        id: Date.now(), kind: "receipt", txnId, subject: sellerCount > 1 ? `Order confirmed — ${sellerCount} sellers, tracked separately` : "Order confirmed — receipt",
        amount: total, time: "just now", subOrders: subOrders.map((so) => ({ seller: PEOPLE[so.sellerId].name, subtotal: so.subtotal })),
      }, ...prev]);

      setPurchasedIds((prev) => { const n = new Set(prev); cartItems.forEach((i) => n.add(i.name)); return n; });
      const earnedPoints = Math.round(total * 5);
      setLoyaltyPoints((p) => p + earnedPoints);
      setCartItems([]);
      setProcessing(null);
      setPage("inbox");
      showToast(`Receipt sent to Inbox · +${earnedPoints} loyalty points`);
    }, 1100);
  };

  const handleAdvertise = (productId) => { setAdvertisePrefill(productId); setPage("advertise"); };
  const submitAd = ({ productId, product, sellerId, requesterId, price, metric, target }) => {
    setAdRequests((prev) => [{ id: Date.now(), productId, product, sellerId, requesterId, price, metric, target, current: 0, status: "pending" }, ...prev]);
  };
  const respondToAd = (id, status) => { setAdRequests((prev) => prev.map((r) => r.id === id ? { ...r, status, current: status === "active" ? 0 : r.current } : r)); showToast(status === "active" ? "Ad request accepted" : "Ad request declined"); };

  const handleUpgrade = () => { setAccountType("seller"); setPage(null); showToast("You're now a seller!"); };
  const handleLogout = () => { setAccountType("normal"); setTab("timeline"); setPage(null); setUserStack([]); setCartItems([]); setScreen("landing"); showToast("Logged out"); };
  const publishTycoonAd = ({ product, frame, format, fee, placement }) => {
    setWallet((w) => ({ ...w, balance: w.balance - fee, transactions: [{ label: `Tycoon Ads boost (${placement}) — ${product.name}`, amount: -fee }, ...w.transactions] }));
    const base = { id: genId("post"), person: myId, kind: format === "video" ? "video" : "photo", text: `Sponsored: ${product.name} — $${product.price}`, likes: 0, comments: 0, views: "0", time: "now", sponsored: true, frameId: frame.id };
    if (placement === "dailymarket") {
      setDailyPosts((prev) => [base, ...prev]);
      showToast("Ad published — live in DailyMarket for shoppers");
    } else {
      setTimelinePosts((prev) => [base, ...prev]);
      showToast("Ad published — reaching everyone on Explore");
    }
    setTycoonAds((prev) => [...prev, { id: genId("ad"), postId: base.id, sellerId: myId, productName: product.name, placement, fee, format, publishedAt: Date.now(), reach: 0, views: 0 }]);
    setEngagement((prev) => ({ ...prev, [base.id]: { likeCount: 0, liked: false, commentCount: 0, redropped: false } }));
    setPage(null);
  };

  const submitComposer = ({ text, kind, name, price, location, extraAttr, category, tags, promoCode }) => {
    if (composerOpen === "timeline") {
      const newPost = { id: genId("post"), person: myId, kind, text, likes: 0, comments: 0, views: kind === "video" ? "0" : undefined, time: "now", tags, promoCode };
      dataApi.addPost(newPost);
      setEngagement((prev) => ({ ...prev, [newPost.id]: { likeCount: 0, liked: false, commentCount: 0, redropped: false } }));
      showToast("Posted to Explore");
    } else if (composerOpen === "dailymarket") {
      const newProduct = { id: genId("dm"), person: myId, name, price, stock: 10, kind: kind === "text" ? "photo" : kind, views: "0", comments: 0, likes: 0, location: location || "—", category, extraAttr, tags };
      dataApi.addDailyProduct(newProduct);
      setEngagement((prev) => ({ ...prev, [newProduct.id]: { likeCount: 0, liked: false, commentCount: 0, redropped: false } }));
      showToast("Listed on DailyMarket");
    } else if (composerOpen === "market") {
      const newProduct = { id: genId("mkt"), person: myId, name, price, stock: 10, location: location || "—", openForAds: false, category, extraAttr, tags };
      dataApi.addMarketProduct(newProduct);
      showToast("Listed on Market");
    }
    setComposerOpen(false);
  };

  const composerRestriction = composerOpen === "dailymarket" && !(accountType === "seller" && sellerVerified) ? "Only verified sellers can upload to DailyMarket. Get verified from your Dashboard." : null;

  const tabs = [{ id: "timeline", label: t("navTimeline"), icon: Home }, { id: "market", label: t("navMarket"), icon: ShoppingBag }, { id: "daily", label: t("navDaily"), icon: Clock }, { id: "chat", label: t("navChat"), icon: MessageCircle }, { id: "dashboard", label: t("navDashboard"), icon: BarChart2 }];

  if (screen === "landing") {
    return <LandingScreen onGetStarted={() => setScreen("register")} onSignIn={() => setScreen("signin")} onCreateAccount={() => setScreen("register")} onLogin={() => setScreen("signin")} lang={lang} setLang={setLang} />;
  }
  if (screen === "register") {
    return <RegisterScreen onBack={() => setScreen("landing")} onSignIn={() => setScreen("signin")} onCreate={(type) => { setPendingAccountType(type); setScreen("onboarding"); }} lang={lang} setLang={setLang} />;
  }
  if (screen === "onboarding") {
    return (
      <OnboardingFlow
        accountType={pendingAccountType}
        onCancel={() => setScreen("register")}
        showToast={showToast}
        onComplete={({ nameField, fullName, phone, email, kyc: kycData, walletActivated, walletId, country, region, currency, category }) => {
          setAccountType(pendingAccountType);
          setMyDisplayName(nameField);
          setMyFullName(fullName);
          setMyEmail(email);
          setMyPhone(phone);
          setKyc(kycData);
          setMyCountry(country);
          setMyRegion(region);
          setMyCurrency(currency);
          if (pendingAccountType === "seller") setMyCategory(category);
          if (pendingAccountType === "seller" && kycData.nin && kycData.cac) setSellerVerified(true);
          setWallet((w) => ({ ...w, activated: walletActivated || w.activated, walletId: walletId || w.walletId }));
          setScreen("app");
          setShowWalkthrough(true);
          showToast(pendingAccountType === "seller" ? "Seller account created!" : "Account created!");
        }}
      />
    );
  }
  if (screen === "signin") {
    return <SignInScreen onBack={() => setScreen("landing")} onRegister={() => setScreen("register")} onSignIn={(type) => { setAccountType(type); setScreen("app"); showToast("Signed in"); }} lang={lang} setLang={setLang} />;
  }

  return (
    <EngagementContext.Provider value={engagementApi}>
    <CartContext.Provider value={cartApi}>
    <UIContext.Provider value={uiApi}>
    <DataContext.Provider value={dataApi}>
    <div className="min-h-screen bg-[#F6F7F9] flex justify-center font-body sm:bg-gradient-to-br sm:from-[#EEF1F6] sm:to-[#DCE1E8] sm:py-6" dir={lang === "ar" ? "rtl" : "ltr"} style={darkMode ? { filter: "invert(1) hue-rotate(180deg)" } : undefined}>
      <style>{fonts}</style>
      <div className="w-full max-w-md min-h-screen relative sm:min-h-0 sm:h-[860px] sm:max-h-[92vh] sm:rounded-[28px] sm:shadow-2xl sm:border sm:border-[#E4E7EC] sm:overflow-y-auto sm:[transform:translateZ(0)]">
        <div className="sticky top-0 z-10 bg-[#F6F7F9]/95 backdrop-blur border-b border-[#E4E7EC] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TycoonMark size={26} />
            <span className="font-display text-xl text-[#101828] tracking-tight">Tycoon</span>
          </div>
          <div className="flex items-center gap-3 relative">
            <button onClick={() => setDarkMode(!darkMode)} title="Toggle dark mode">{darkMode ? <Moon size={17} className="text-[#1E4FD6]" /> : <Sun size={17} className="text-[#667085]" />}</button>
            <button onClick={() => setPage("search")}><Search size={18} className="text-[#667085]" /></button>
            <button onClick={() => setPage("notifications")} className="relative"><Bell size={18} className="text-[#667085]" /><span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#DC2626]" /></button>
            <button onClick={() => setPage("cart")} className="relative"><ShoppingCart size={18} className="text-[#667085]" />{cartItems.length > 0 && <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#1E4FD6] text-white font-mono text-[9px] flex items-center justify-center">{cartItems.length}</span>}</button>
            <button onClick={() => setMenuOpen(!menuOpen)}><MoreVertical size={18} className="text-[#667085]" /></button>
            <button onClick={() => setAccountType(accountType === "normal" ? "seller" : "normal")} className="font-mono text-[10px] uppercase tracking-wide bg-[#EEF1F6] border border-[#DCE1E8] rounded-full px-2.5 py-1 text-[#1E4FD6]">{accountType === "normal" ? "Normal" : "Seller"} · switch</button>
            {menuOpen && <ThreeDotMenu onSelect={(id) => (id === "profile" ? openProfile(myId) : setPage(id))} onClose={() => setMenuOpen(false)} />}
          </div>
        </div>

        {tab === "timeline" && <TimelineView onOpenProfile={openProfile} socialLiveSessions={liveSessions.filter((s) => !s.product)} />}
        {tab === "market" && <MarketView onOpenProfile={openProfile} onAdvertise={handleAdvertise} accountType={accountType} groupBuys={groupBuys} onJoinGroupBuy={joinGroupBuy} myId={myId} purchasedIds={purchasedIds} />}
        {tab === "daily" && <DailyMarketView accountType={accountType} onOpenProfile={openProfile} onAdvertise={handleAdvertise} sellerVerified={sellerVerified} streak={streak} liveSessions={liveSessions} onGoLive={goLive} myId={myId} purchasedIds={purchasedIds} dailyPosts={dailyPosts} />}
        {tab === "dashboard" && <DashboardView accountType={accountType} myId={myId} onOpenProfile={openProfile} onNavigate={setPage} adRequests={adRequests} respondToAd={respondToAd} adEligible={adEligible} toggleAdEligible={toggleAdEligible} onNewListing={() => setComposerOpen("market")} onOpenFollowers={openFollowers} sellerVerified={sellerVerified} normalVerified={normalVerified} myDisplayName={myDisplayName} kyc={kyc} loyaltyPoints={loyaltyPoints} sales={sales} tycoonAds={tycoonAds} />}
        {tab === "chat" && <ChatView myId={myId} chats={chats} onSend={sendChatMessage} onCreateGroup={createGroup} onOpenProfile={openProfile} />}

        {(tab === "timeline" || tab === "daily") && (
          <FAB
            actions={
              tab === "timeline" ? [
                { id: "post", label: "Post", icon: PenSquare, onClick: () => { setComposerInitialMedia("none"); setComposerOpen("timeline"); } },
                { id: "upload", label: "Upload video", icon: UploadCloud, onClick: () => { setComposerInitialMedia("video"); setComposerOpen("timeline"); } },
                { id: "attach", label: "Attach photo", icon: Paperclip, onClick: () => { setComposerInitialMedia("photo"); setComposerOpen("timeline"); } },
                { id: "golive", label: "Go Live", icon: Radio, color: "text-[#DC2626]", onClick: goLiveSocial },
              ] : [
                { id: "quickpost", label: "Say something", icon: PenSquare, onClick: () => setQuickPostOpen(true) },
                ...(accountType === "seller" && sellerVerified ? [
                  { id: "golive", label: "Go Live", icon: Radio, color: "text-[#DC2626]", onClick: goLive },
                  { id: "list", label: "List product", icon: Store, onClick: () => { setComposerInitialMedia("none"); setComposerOpen("dailymarket"); } },
                ] : []),
              ]
            }
          />
        )}

        <div className="fixed bottom-0 w-full max-w-md bg-white/95 backdrop-blur border-t border-[#E4E7EC] flex justify-around py-2">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)} className="flex flex-col items-center gap-1 px-2 py-1">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${tab === id ? "" : ""}`} style={tab === id ? { backgroundColor: NAVY } : {}}>
                <Icon size={17} className={tab === id ? "text-white" : "text-[#667085]"} />
              </div>
              <span className={`font-mono text-[9px] ${tab === id ? "text-[#1E4FD6]" : "text-[#667085]"}`}>{label}</span>
            </button>
          ))}
        </div>

        {page === "search" && <SearchPage onBack={() => setPage(null)} onOpenProfile={openProfile} onGoTab={(t) => { setTab(t); setPage(null); }} />}
        {page === "notifications" && <NotificationsPage onBack={() => setPage(null)} />}
        {page === "inbox" && <InboxPage onBack={() => setPage(null)} inbox={inbox} />}
        {page === "cart" && <CartPage onBack={() => setPage(null)} cart={cartItems} onCheckout={handleCheckout} onRemove={(i) => setCartItems((c) => c.filter((_, idx) => idx !== i))} />}
        {page === "wallet" && <WalletPage onBack={() => setPage(null)} wallet={wallet} setWallet={setWallet} loyaltyPoints={loyaltyPoints} onRedeemPoints={redeemPoints} myId={myId} />}
        {page === "upgrade" && <UpgradePage onBack={() => setPage(null)} onSubmit={handleUpgrade} />}
        {page === "settings" && <SettingsPage onBack={() => setPage(null)} onLogout={handleLogout} darkMode={darkMode} setDarkMode={setDarkMode} lang={lang} setLang={setLang} />}
        {page === "verification" && (
          <SubscriptionPage
            onBack={() => setPage(null)}
            accountType={accountType}
            sellerTier={sellerTier}
            normalTier={normalTier}
            renewsAt={renewsAt}
            kycDone={!!(kyc && kyc.nin && kyc.cac)}
            onGoKyc={() => showToast("Complete KYC during onboarding, or contact support to update it.")}
            onSubscribe={(tierId) => {
              const isFree = tierId === "free";
              if (accountType === "seller") { setSellerTier(tierId); setSellerVerified(!isFree); }
              else { setNormalTier(tierId); setNormalVerified(!isFree); }
              setRenewsAt(isFree ? null : Date.now() + 30 * 24 * 60 * 60 * 1000);
              showToast(isFree ? "Downgraded to Free — no more charges" : `Subscribed — renews in 30 days`);
            }}
          />
        )}
        {page === "trust" && <TrustSafetyPage onBack={() => setPage(null)} />}
        {page === "tycoonads" && <TycoonAdsStudioPage onBack={() => setPage(null)} marketProducts={marketProducts} myId={myId} wallet={wallet} onPublish={publishTycoonAd} sellerVerified={sellerVerified} sellerTier={sellerTier} />}
        {page === "advertise" && <AdvertisePage onBack={() => { setPage(null); setAdvertisePrefill(null); }} submitAd={submitAd} myId={myId} prefillProductId={advertisePrefill} marketProducts={marketProducts} />}
        {page === "referral" && <ReferralPage onBack={() => setPage(null)} myId={myId} referralCode={referralCode} referrals={referrals} onSimulateReferral={simulateReferral} />}
        {page === "storefront" && <StorefrontPage onBack={() => setPage(null)} storefront={storefront} setStorefront={setStorefront} />}

        {composerOpen && <ComposerModal mode={composerOpen} onClose={() => setComposerOpen(false)} onSubmit={submitComposer} restriction={composerRestriction} sellerCategory={accountType === "seller" ? myCategory : null} initialMedia={composerInitialMedia} />}
        {quickPostOpen && <QuickPostModal onClose={() => setQuickPostOpen(false)} onSubmit={submitQuickPost} />}

        {userStack.length > 0 && (
          <UserPage
            id={userStack[userStack.length - 1]} myId={myId} following={following} toggleFollow={toggleFollow}
            onOpenProfile={openProfile} onBack={popProfile} stackDepth={userStack.length} onOpenFollowers={openFollowers} storefront={storefront}
            chapters={chapters.filter((ch) => ch.storeId === userStack[userStack.length - 1])}
            followedChapters={followedChapters} onToggleFollowChapter={toggleFollowChapter}
            onOpenChapter={setOpenChapterId} onNewChapter={() => setChapterComposerOpen(true)}
          />
        )}
        {chapterComposerOpen && <ChapterComposerModal onClose={() => setChapterComposerOpen(false)} onCreate={createChapter} />}
        {openChapterId && (() => {
          const ch = chapters.find((c) => c.id === openChapterId);
          if (!ch) return null;
          return (
            <ChapterPage
              chapter={ch} storeName={PEOPLE[ch.storeId].name} followed={followedChapters.has(ch.id)}
              onToggleFollow={() => toggleFollowChapter(ch.id)} onBack={() => setOpenChapterId(null)}
              onOpenProduct={() => showToast("Open the product from Market or DailyMarket to buy it")}
            />
          );
        })()}
        {followersView && <FollowersPage id={followersView.id} type={followersView.type} following={following} toggleFollow={toggleFollow} myId={myId} onBack={() => setFollowersView(null)} onOpenProfile={(id) => { setFollowersView(null); openProfile(id); }} />}

        <Toast message={toast} />
        <ProcessingOverlay message={processing} />
        {showWalkthrough && <WalkthroughModal onDone={() => setShowWalkthrough(false)} />}
      </div>
    </div>
    </DataContext.Provider>
    </UIContext.Provider>
    </CartContext.Provider>
    </EngagementContext.Provider>
  );
}
