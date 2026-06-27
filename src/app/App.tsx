import { useState, useEffect, useRef } from "react";
import {
  Cloud, Shield, Upload, FolderOpen, Search, Lock,
  Users, RefreshCw, Share2, Activity, LayoutDashboard,
  HardDrive, BarChart2, FileUp, Archive, Settings,
  CheckCircle, Globe, Zap, Star, Database,
  ChevronDown, Mail, Phone, MapPin,
  Github, Code2, Briefcase,
  ArrowRight, Menu, X, Play,
} from "lucide-react";

/* ─── Global keyframe CSS ────────────────────────────────────────────────── */
const GLOBAL_CSS = `
  @keyframes floatA { 0%,100%{transform:translateY(0px) rotate(0deg)} 50%{transform:translateY(-14px) rotate(1.5deg)} }
  @keyframes floatB { 0%,100%{transform:translateY(0px) rotate(0deg)} 50%{transform:translateY(-10px) rotate(-1deg)} }
  @keyframes floatC { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-18px)} }
  @keyframes spinSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes pulseSoft { 0%,100%{opacity:0.35} 50%{opacity:0.65} }
  @keyframes slideUp { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
  @keyframes dashFlow { to{stroke-dashoffset:-24} }
  .float-a { animation: floatA 5s ease-in-out infinite; }
  .float-b { animation: floatB 6.5s ease-in-out infinite; }
  .float-c { animation: floatC 4.5s ease-in-out infinite; }
  .float-d { animation: floatA 7s ease-in-out infinite 1s; }
  .spin-slow { animation: spinSlow 22s linear infinite; }
  .pulse-soft { animation: pulseSoft 3s ease-in-out infinite; }
  .dash-flow { animation: dashFlow 1.8s linear infinite; }
  html { scroll-behavior: smooth; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 9999px; }
`;

/* ─── Data ───────────────────────────────────────────────────────────────── */

const FEATURES = [
  { icon: Shield,   color: "blue",   title: "Secure Cloud Storage",       desc: "AES-256 encryption at rest and TLS 1.3 in transit keeps every file protected." },
  { icon: Upload,   color: "indigo", title: "Fast Upload & Download",      desc: "Optimised multi-part transfer protocols handle files of any size at top speed." },
  { icon: FolderOpen,color:"violet", title: "Media Organisation",          desc: "Smart categorisation and AI-assisted tagging for every media type." },
  { icon: FolderOpen,color:"purple", title: "Folder Management",           desc: "Nested folder hierarchies keep your entire media library well-ordered." },
  { icon: Search,   color: "sky",    title: "Search & Filter Files",       desc: "Full-text search, metadata filters, and date ranges surface any file instantly." },
  { icon: Lock,     color: "teal",   title: "User Authentication",         desc: "Multi-factor authentication and SSO ensure only authorised access." },
  { icon: Users,    color: "cyan",   title: "Access Control",              desc: "Granular per-folder and per-file permissions for every team member." },
  { icon: RefreshCw,color:"emerald", title: "Automatic Backup",            desc: "Scheduled incremental backups with 30-day version history." },
  { icon: Share2,   color: "blue",   title: "File Sharing",                desc: "Expiring, password-protected share links you can revoke at any time." },
  { icon: Activity, color: "indigo", title: "Activity Logs",               desc: "Comprehensive audit trails log every action across your media library." },
];

const MODULES = [
  { icon: LayoutDashboard, title: "Dashboard",           desc: "Real-time storage usage, recent files, and system health at a glance." },
  { icon: Users,           title: "User Management",     desc: "Onboard, assign roles, and control access for every team member." },
  { icon: HardDrive,       title: "Media Library",       desc: "Centralised asset repository with thumbnail preview and metadata." },
  { icon: BarChart2,       title: "Storage Analytics",   desc: "Visual trends and consumption forecasts for proactive planning." },
  { icon: FileUp,          title: "File Upload Manager", desc: "Batch uploader with resumable transfers and queue management." },
  { icon: Archive,         title: "Backup & Recovery",   desc: "Point-in-time restore and disaster recovery for any data loss event." },
  { icon: Settings,        title: "Security Settings",   desc: "Configure encryption policies, MFA, and compliance controls." },
  { icon: Activity,        title: "Reports",             desc: "On-demand usage, access, and compliance reports in one click." },
];

const BENEFITS = [
  { icon: Shield,    title: "Secure Data Protection",   desc: "Zero-trust architecture and end-to-end encryption." },
  { icon: FolderOpen,title: "Easy Media Organisation",  desc: "Intuitive folder trees and AI-powered smart tagging." },
  { icon: Globe,     title: "Cloud Accessibility",      desc: "Any device, any browser, any location — always in sync." },
  { icon: Users,     title: "Faster Collaboration",     desc: "Real-time co-management and instant secure sharing." },
  { icon: RefreshCw, title: "Reliable Backups",         desc: "Daily incremental backups with 30-day rollback window." },
  { icon: Zap,       title: "User-Friendly Interface",  desc: "Designed for every skill level — zero technical knowledge needed." },
  { icon: Database,  title: "Scalable Storage",         desc: "Elastic plans that grow with your media library." },
  { icon: Activity,  title: "High System Performance",  desc: "99.9% SLA uptime backed by a global CDN infrastructure." },
];

const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    role: "Creative Director, Luminos Studio",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format",
    rating: 5,
    text: "Imperium Tech has completely transformed how we manage thousands of creative assets. The organisation tools and instant search save our studio hours every single week.",
  },
  {
    name: "Marcus Rivera",
    role: "IT Manager, HealthCore Solutions",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
    rating: 5,
    text: "The granular access controls are exactly what we needed for HIPAA compliance. Our clinicians collaborate seamlessly while sensitive patient media stays fully protected.",
  },
  {
    name: "Aisha Patel",
    role: "Senior Producer, Broadcast24",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&auto=format",
    rating: 5,
    text: "We push 4K video files daily and the platform never breaks a sweat. Transfer speeds are exceptional and the uptime record speaks for itself — we have not missed a deadline.",
  },
];

const FAQS = [
  { q: "Is my data secure?",
    a: "All data is encrypted with AES-256 at rest and TLS 1.3 in transit. We operate a zero-trust security model with quarterly third-party penetration tests and SOC 2 Type II certification." },
  { q: "Can I access files from any device?",
    a: "Yes. Imperium Cloud runs in any modern browser and offers native iOS and Android apps. Files sync automatically so every device always holds the latest version." },
  { q: "How are backups handled?",
    a: "Automatic incremental backups run nightly. We retain 30 days of version history and our disaster-recovery system can restore data to any point within that window in minutes." },
  { q: "Can multiple users collaborate?",
    a: "Teams of any size can collaborate using role-based access controls. Admins set granular permissions — view, comment, edit, share, or delete — at the folder or file level." },
  { q: "What file formats are supported?",
    a: "Imperium Cloud supports all major media formats including JPG, PNG, HEIC, GIF, MP4, MOV, MP3, WAV, PDF, DOCX, XLSX, and professional RAW camera formats such as CR3, NEF, and ARW." },
];

const STATS: { value: number; suffix: string; label: string; decimal?: boolean }[] = [
  { value: 10000, suffix: "+",   label: "Files Managed" },
  { value: 500,   suffix: "+",   label: "Active Users" },
  { value: 99.9,  suffix: "%",   label: "System Uptime", decimal: true },
  { value: 1,     suffix: "TB+", label: "Cloud Storage Utilised" },
];

const NAV = ["About", "Features", "How It Works", "Modules", "FAQ", "Contact"];

/* ─── Colour helpers ─────────────────────────────────────────────────────── */

const ICON_BG: Record<string, string> = {
  blue:    "bg-blue-50 group-hover:bg-blue-100 text-blue-600",
  indigo:  "bg-indigo-50 group-hover:bg-indigo-100 text-indigo-600",
  violet:  "bg-violet-50 group-hover:bg-violet-100 text-violet-600",
  purple:  "bg-purple-50 group-hover:bg-purple-100 text-purple-600",
  sky:     "bg-sky-50 group-hover:bg-sky-100 text-sky-600",
  teal:    "bg-teal-50 group-hover:bg-teal-100 text-teal-600",
  cyan:    "bg-cyan-50 group-hover:bg-cyan-100 text-cyan-600",
  emerald: "bg-emerald-50 group-hover:bg-emerald-100 text-emerald-600",
};

/* ─── Shared primitives ──────────────────────────────────────────────────── */

function SectionBadge({ dark, children }: { dark?: boolean; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase mb-5 ${
      dark
        ? "bg-blue-500/12 border border-blue-400/20 text-blue-300"
        : "bg-blue-50 border border-blue-100 text-blue-700"
    }`}>
      {children}
    </span>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

/* ─── Hero illustration ──────────────────────────────────────────────────── */

function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none">
      {/* Glow orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pulse-soft" />
      <div className="absolute top-1/4 right-1/4 w-40 h-40 bg-indigo-500/15 rounded-full blur-2xl pulse-soft" style={{ animationDelay: "1.5s" }} />

      <svg viewBox="0 0 540 520" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
          </linearGradient>
          <filter id="fs">
            <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#0D1B4B" floodOpacity="0.18" />
          </filter>
          <filter id="fc">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#1D4ED8" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6].flatMap(r => [0,1,2,3,4,5,6,7].map(c => (
          <circle key={`${r}-${c}`} cx={20 + c * 72} cy={20 + r * 74} r="2" fill="#93C5FD" opacity="0.18" />
        )))}

        {/* Orbital ring */}
        <ellipse cx="270" cy="240" rx="210" ry="98" stroke="url(#ring)" strokeWidth="1.5" strokeDasharray="10 8" className="spin-slow" style={{ transformOrigin: "270px 240px" }} />

        {/* Cloud ── animated group */}
        <g className="float-c" style={{ transformOrigin: "270px 230px" }}>
          <g filter="url(#fc)">
            <ellipse cx="270" cy="254" rx="122" ry="66" fill="url(#cg)" />
            <circle cx="206" cy="222" r="58" fill="url(#cg)" />
            <circle cx="318" cy="208" r="68" fill="url(#cg)" />
            <circle cx="262" cy="190" r="50" fill="url(#cg)" />
            {/* Shine */}
            <ellipse cx="258" cy="192" rx="38" ry="17" fill="white" opacity="0.13" />
          </g>
          {/* Upload indicators */}
          <g stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
            <line x1="220" y1="238" x2="220" y2="204" /><polyline points="209,218 220,202 231,218" />
            <line x1="265" y1="232" x2="265" y2="200" /><polyline points="254,214 265,198 276,214" />
            <line x1="312" y1="236" x2="312" y2="206" /><polyline points="301,220 312,204 323,220" />
          </g>
        </g>

        {/* ── File card: Image (top-left) ── */}
        <g className="float-a" style={{ transformOrigin: "88px 152px" }}>
          <g filter="url(#fs)" transform="translate(22,72)">
            <rect width="115" height="138" rx="16" fill="white" />
            {/* Colour header */}
            <rect width="115" height="60" rx="16" fill="#EFF6FF" />
            <rect y="46" width="115" height="14" fill="#EFF6FF" />
            {/* Image preview */}
            <rect x="14" y="12" width="87" height="42" rx="7" fill="#BFDBFE" />
            <polygon points="22,52 50,22 78,52" fill="#60A5FA" opacity="0.75" />
            <polygon points="48,52 68,30 88,52" fill="#3B82F6" opacity="0.5" />
            <circle cx="76" cy="22" r="8" fill="#FCD34D" />
            {/* Meta */}
            <text x="14" y="87" fontSize="11" fill="#475569" fontFamily="system-ui">photo_001.jpg</text>
            <text x="14" y="103" fontSize="9.5" fill="#94A3B8" fontFamily="system-ui">2.4 MB · JPG</text>
            {/* Progress */}
            <rect x="14" y="116" width="87" height="5.5" rx="2.75" fill="#EFF6FF" />
            <rect x="14" y="116" width="62" height="5.5" rx="2.75" fill="#3B82F6" />
            <text x="14" y="132" fontSize="8.5" fill="#22C55E" fontFamily="system-ui">✓ Uploaded</text>
          </g>
        </g>

        {/* ── File card: Video (top-right) ── */}
        <g className="float-b" style={{ transformOrigin: "452px 142px" }}>
          <g filter="url(#fs)" transform="translate(396,66)">
            <rect width="115" height="138" rx="16" fill="white" />
            <rect width="115" height="60" rx="16" fill="#FEF3C7" />
            <rect y="46" width="115" height="14" fill="#FEF3C7" />
            <rect x="14" y="12" width="87" height="42" rx="7" fill="#FDE68A" />
            <circle cx="57" cy="33" r="17" fill="rgba(245,158,11,0.88)" />
            <polygon points="51,24 51,42 70,33" fill="white" />
            <text x="14" y="87" fontSize="11" fill="#475569" fontFamily="system-ui">promo_clip.mp4</text>
            <text x="14" y="103" fontSize="9.5" fill="#94A3B8" fontFamily="system-ui">128 MB · MP4</text>
            <rect x="14" y="116" width="87" height="5.5" rx="2.75" fill="#FEF3C7" />
            <rect x="14" y="116" width="33" height="5.5" rx="2.75" fill="#F59E0B" />
            <text x="14" y="132" fontSize="8.5" fill="#94A3B8" fontFamily="system-ui">Uploading 38%</text>
          </g>
        </g>

        {/* ── File card: Document (bottom-right) ── */}
        <g className="float-d" style={{ transformOrigin: "452px 378px" }}>
          <g filter="url(#fs)" transform="translate(396,334)">
            <rect width="115" height="138" rx="16" fill="white" />
            <rect width="115" height="60" rx="16" fill="#F0FDF4" />
            <rect y="46" width="115" height="14" fill="#F0FDF4" />
            <rect x="14" y="16" width="87" height="7" rx="3.5" fill="#86EFAC" />
            <rect x="14" y="28" width="66" height="7" rx="3.5" fill="#86EFAC" />
            <rect x="14" y="40" width="78" height="7" rx="3.5" fill="#86EFAC" />
            <text x="14" y="87" fontSize="11" fill="#475569" fontFamily="system-ui">report_q4.pdf</text>
            <text x="14" y="103" fontSize="9.5" fill="#94A3B8" fontFamily="system-ui">1.8 MB · PDF</text>
            <rect x="14" y="116" width="87" height="5.5" rx="2.75" fill="#F0FDF4" />
            <rect x="14" y="116" width="80" height="5.5" rx="2.75" fill="#22C55E" />
            <text x="14" y="132" fontSize="8.5" fill="#22C55E" fontFamily="system-ui">✓ Complete</text>
          </g>
        </g>

        {/* ── Folder (bottom-left) ── */}
        <g className="float-b" style={{ transformOrigin: "80px 390px", animationDelay: "0.8s" }}>
          <g filter="url(#fs)" transform="translate(14,350)">
            <rect y="20" width="130" height="100" rx="14" fill="#DBEAFE" />
            <rect width="62" height="34" rx="12" fill="#DBEAFE" />
            <rect y="28" width="130" height="92" rx="14" fill="#BFDBFE" />
            <rect x="16" y="50" width="98" height="6" rx="3" fill="white" opacity="0.65" />
            <rect x="16" y="64" width="74" height="6" rx="3" fill="white" opacity="0.65" />
            <rect x="16" y="78" width="88" height="6" rx="3" fill="white" opacity="0.65" />
            <text x="16" y="130" fontSize="12" fill="#1D4ED8" fontFamily="system-ui" fontWeight="700">Media Files</text>
          </g>
        </g>

        {/* ── Shield badge (centre-bottom) ── */}
        <g className="float-a" style={{ transformOrigin: "270px 418px", animationDelay: "0.4s" }}>
          <g filter="url(#fs)" transform="translate(226,380)">
            <circle cx="44" cy="44" r="40" fill="#EEF2FF" />
            <circle cx="44" cy="44" r="30" fill="#DBEAFE" />
            <path d="M44 22 L66 32 L66 53 C66 63 55 70 44 74 C33 70 22 63 22 53 L22 32 Z" fill="url(#sg)" />
            <path d="M35 45 L42 52 L55 38" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        {/* ── Dashed connector lines ── */}
        <g stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="9 7" strokeOpacity="0.5">
          <line x1="137" y1="180" x2="192" y2="218" className="dash-flow" />
          <line x1="396" y1="165" x2="338" y2="215" className="dash-flow" style={{ animationDelay: "0.6s" }} />
          <line x1="396" y1="364" x2="340" y2="300" className="dash-flow" style={{ animationDelay: "1.2s" }} />
          <line x1="144" y1="374" x2="200" y2="308" className="dash-flow" style={{ animationDelay: "0.9s" }} />
          <line x1="270" y1="420" x2="270" y2="330" className="dash-flow" style={{ animationDelay: "0.3s" }} />
        </g>

        {/* Connector endpoint dots */}
        {([[137,180],[396,165],[396,364],[144,374],[270,420]] as [number,number][]).map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="5" fill="#3B82F6" opacity="0.8" />
        ))}

        {/* ── Status pill ── */}
        <g filter="url(#fs)" transform="translate(160,458)">
          <rect width="164" height="50" rx="25" fill="white" />
          <circle cx="25" cy="25" r="19" fill="#1D4ED8" />
          <path d="M17 25 L23 31 L34 19" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="52" y="20" fontSize="10" fill="#64748B" fontFamily="system-ui">System Status</text>
          <text x="52" y="35" fontSize="13" fill="#0F172A" fontFamily="system-ui" fontWeight="800">99.9% Uptime</text>
        </g>
      </svg>
    </div>
  );
}

/* ─── Animated counter ───────────────────────────────────────────────────── */

function Counter({ value, suffix, decimal }: { value: number; suffix: string; decimal?: boolean }) {
  const [n, setN] = useState(0);
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setOn(true); }, { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!on) return;
    const target = decimal ? value * 10 : value;
    const inc = target / 60;
    let cur = 0;
    const t = setInterval(() => {
      cur = Math.min(cur + inc, target);
      setN(Math.floor(cur));
      if (cur >= target) clearInterval(t);
    }, 1000 / 60);
    return () => clearInterval(t);
  }, [on, value, decimal]);

  return (
    <div ref={ref} className="text-5xl md:text-6xl font-extrabold text-white tracking-tight">
      {decimal ? (n / 10).toFixed(1) : n.toLocaleString()}{suffix}
    </div>
  );
}

/* ─── FAQ accordion item ─────────────────────────────────────────────────── */

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-2xl border transition-all duration-300 overflow-hidden ${open ? "border-blue-200 shadow-md shadow-blue-100" : "border-slate-200"}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-blue-50/40 transition-colors gap-4"
      >
        <span className="font-semibold text-slate-900 text-[15px]">{q}</span>
        <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${open ? "bg-blue-600 text-white rotate-180" : "bg-slate-100 text-slate-500"}`}>
          <ChevronDown size={15} />
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5 text-slate-600 leading-relaxed text-sm border-t border-slate-100 pt-4 bg-white">
          {a}
        </div>
      )}
    </div>
  );
}

/* ─── Main component ─────────────────────────────────────────────────────── */

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id.toLowerCase().replace(/ /g, "-"))?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <style>{GLOBAL_CSS}</style>

      <div className="text-slate-900 bg-white antialiased">

        {/* ── Navbar ─────────────────────────────────────────────────────── */}
        <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/96 backdrop-blur-xl shadow-sm border-b border-slate-100" : ""
        }`}>
          <div className="max-w-7xl mx-auto px-6 h-[66px] flex items-center justify-between">
            {/* Logo */}
            <button onClick={() => goTo("hero")} className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 bg-blue-600 rounded-[10px] flex items-center justify-center shadow-lg shadow-blue-600/30 group-hover:bg-blue-500 transition-colors">
                <Cloud size={18} className="text-white" />
              </div>
              <span className={`font-extrabold text-[17px] tracking-tight transition-colors ${scrolled ? "text-slate-900" : "text-white"}`}>
                Imperium Tech
              </span>
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV.map(l => (
                <button key={l} onClick={() => goTo(l)} className={`text-[13.5px] font-medium transition-colors ${scrolled ? "text-slate-600 hover:text-blue-600" : "text-white/70 hover:text-white"}`}>
                  {l}
                </button>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <button className={`text-[13.5px] font-medium px-4 py-2 rounded-xl transition-colors ${scrolled ? "text-slate-700 hover:text-blue-600" : "text-white/80 hover:text-white"}`}>
                Sign In
              </button>
              <button className="text-[13.5px] font-semibold px-5 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/30">
                Get Started
              </button>
            </div>

            {/* Mobile burger */}
            <button className={`md:hidden p-1 ${scrolled ? "text-slate-700" : "text-white"}`} onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile drawer */}
          {menuOpen && (
            <div className="md:hidden bg-white border-t border-slate-100 px-6 py-5 flex flex-col gap-1 shadow-xl">
              {NAV.map(l => (
                <button key={l} onClick={() => goTo(l)} className="text-slate-700 font-semibold py-3 text-left hover:text-blue-600 transition-colors text-sm">
                  {l}
                </button>
              ))}
              <button className="mt-3 bg-blue-600 text-white font-bold py-3.5 rounded-2xl text-sm hover:bg-blue-500 transition-colors">
                Get Started Free
              </button>
            </div>
          )}
        </header>

        {/* ── Hero ───────────────────────────────────────────────────────── */}
        <section id="hero" className="relative min-h-screen flex items-center bg-[#060D1F] overflow-hidden">
          {/* Background layers */}
          <div className="absolute inset-0">
            {/* Gradient blobs */}
            <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-blue-700/25 rounded-full blur-[120px]" />
            <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-indigo-800/20 rounded-full blur-[100px]" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-blue-500/12 rounded-full blur-3xl" />
            {/* Dot grid */}
            <div className="absolute inset-0 opacity-[0.035]"
              style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1.5px, transparent 0)", backgroundSize: "48px 48px" }} />
          </div>

          <div className="max-w-7xl mx-auto px-6 pt-28 pb-20 relative z-10 w-full">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Text */}
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-7">
                  <Cloud size={11} />  Secure Media Cloud Platform
                </div>
                <h1 className="text-[2.7rem] md:text-5xl lg:text-[3.6rem] font-extrabold text-white leading-[1.1] tracking-tight mb-6">
                  Secure Media Cloud{" "}
                  <span className="bg-gradient-to-r from-blue-400 to-blue-200 bg-clip-text text-transparent">
                    Storage Management
                  </span>{" "}
                  System
                </h1>
                <p className="text-[17px] text-slate-400 leading-relaxed mb-10 max-w-[440px]">
                  Store, organise, manage, and access your digital media anytime,
                  anywhere through a secure cloud platform built for modern teams.
                </p>

                <div className="flex flex-wrap gap-4 mb-12">
                  <button className="flex items-center gap-2.5 px-7 py-3.5 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-500 transition-all shadow-2xl shadow-blue-600/35 active:scale-[0.97] text-sm">
                    Get Started Free <ArrowRight size={17} />
                  </button>
                  <button className="flex items-center gap-2.5 px-7 py-3.5 bg-white/7 text-white font-semibold rounded-2xl border border-white/12 hover:bg-white/13 transition-all backdrop-blur-sm text-sm">
                    <Play size={14} className="fill-white text-white" /> Watch Demo
                  </button>
                </div>

                {/* Trust row */}
                <div className="flex flex-wrap gap-6">
                  {[
                    { icon: Shield,   label: "AES-256 Encryption" },
                    { icon: Globe,    label: "Global CDN Access" },
                    { icon: Activity, label: "99.9% SLA Uptime" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-2 text-slate-400 text-[13px]">
                      <Icon size={14} className="text-blue-400" />
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Illustration */}
              <div className="hidden md:block">
                <HeroIllustration />
              </div>
            </div>
          </div>

          {/* Fade to white */}
          <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-white to-transparent" />
        </section>

        {/* ── About ──────────────────────────────────────────────────────── */}
        <section id="about" className="py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-14 lg:gap-24 items-center">
              {/* Image side */}
              <div className="relative">
                <div className="rounded-3xl overflow-hidden aspect-[4/3] bg-blue-50 shadow-2xl shadow-blue-100">
                  <img
                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=760&h=570&fit=crop&auto=format"
                    alt="Global cloud network infrastructure"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent" />
                </div>
                {/* Stat chips */}
                <div className="absolute -bottom-6 -right-4 bg-white rounded-2xl shadow-xl border border-slate-100 px-5 py-4">
                  <div className="text-3xl font-extrabold text-blue-600">500+</div>
                  <div className="text-sm text-slate-500 font-medium mt-0.5">Organisations</div>
                </div>
                <div className="absolute -top-4 -left-4 bg-blue-600 rounded-2xl shadow-xl p-4 text-white">
                  <Cloud size={26} />
                </div>
              </div>

              {/* Copy */}
              <div>
                <SectionBadge>About Imperium Tech</SectionBadge>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-5">
                  Reliable Cloud Storage Built for the Modern Era
                </h2>
                <p className="text-slate-500 leading-[1.8] mb-5 text-[15px]">
                  Imperium Tech was founded on a singular mission: to provide organisations
                  and individuals with a cloud storage platform that unites enterprise-grade
                  security with consumer-grade simplicity. Every decision we make — from
                  infrastructure to interface — centres on reliability, accessibility, and trust.
                </p>
                <p className="text-slate-500 leading-[1.8] mb-10 text-[15px]">
                  Our Media Cloud Storage Management System brings your entire digital media
                  library under one roof — encrypted, organised, and instantly accessible
                  from any device on the planet.
                </p>
                <div className="grid grid-cols-2 gap-5">
                  {[
                    { label: "End-to-End Encryption",   desc: "AES-256 at rest, TLS 1.3 in transit" },
                    { label: "Global Accessibility",     desc: "Any device or browser, worldwide" },
                    { label: "Intelligent Organisation", desc: "Smart tagging and instant search" },
                    { label: "Team Collaboration",       desc: "Real-time sharing and access control" },
                  ].map(({ label, desc }) => (
                    <div key={label} className="flex gap-3">
                      <CheckCircle size={17} className="text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-slate-800 text-sm">{label}</div>
                        <div className="text-xs text-slate-500 mt-0.5 leading-snug">{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Features ───────────────────────────────────────────────────── */}
        <section id="features" className="py-28 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <SectionBadge>Platform Features</SectionBadge>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                Everything Your Team Needs
              </h2>
              <p className="text-[17px] text-slate-500 max-w-xl mx-auto leading-relaxed">
                Comprehensive tools for storing, organising, and collaborating on media — all in one secure platform.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {FEATURES.map(({ icon: Icon, color, title, desc }) => {
                const cls = ICON_BG[color] ?? ICON_BG.blue;
                const [bg, hover, text] = cls.split(" ");
                return (
                  <div key={title} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-200 group cursor-default">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-colors ${bg} ${hover}`}>
                      <Icon size={20} className={text} />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2 text-[13.5px] leading-snug">{title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── How It Works ───────────────────────────────────────────────── */}
        <section id="how-it-works" className="py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <SectionBadge>Getting Started</SectionBadge>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                Up and Running in Four Steps
              </h2>
              <p className="text-[17px] text-slate-500 max-w-xl mx-auto leading-relaxed">
                From sign-up to full media management in minutes — no technical expertise required.
              </p>
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-4 gap-10">
              {/* Connector line */}
              <div className="hidden md:block absolute top-[3.1rem] left-[calc(12.5%+36px)] right-[calc(12.5%+36px)] h-px">
                <div className="w-full h-full bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200" />
              </div>

              {[
                { n: 1, icon: Users,      title: "Create an Account",       desc: "Sign up with your email or connect via your organisation's SSO in seconds." },
                { n: 2, icon: Upload,     title: "Upload Media Files",       desc: "Drag-and-drop or batch-import your entire media library with resumable transfers." },
                { n: 3, icon: FolderOpen, title: "Organise into Folders",    desc: "Create nested folders, apply tags, and build smart collections instantly." },
                { n: 4, icon: Globe,      title: "Access Anywhere",          desc: "Open your library from any browser or mobile app — always in real-time sync." },
              ].map(({ n, icon: Icon, title, desc }) => (
                <div key={n} className="relative flex flex-col items-center text-center">
                  <div className="relative z-10 w-[4.5rem] h-[4.5rem] rounded-[18px] bg-blue-600 flex items-center justify-center mb-7 shadow-xl shadow-blue-600/30">
                    <Icon size={26} className="text-white" />
                    <span className="absolute -top-2.5 -right-2.5 w-6 h-6 bg-white border-2 border-blue-600 rounded-full text-blue-700 text-[11px] font-extrabold flex items-center justify-center">
                      {n}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2 text-[15px]">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed max-w-[200px]">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── System Modules ─────────────────────────────────────────────── */}
        <section id="modules" className="py-28 bg-[#060D1F] relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/3 w-[400px] h-[400px] bg-blue-700/15 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/3 w-[300px] h-[300px] bg-indigo-700/12 rounded-full blur-3xl" />
            <div className="absolute inset-0 opacity-[0.03]"
              style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1.5px, transparent 0)", backgroundSize: "40px 40px" }} />
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <SectionBadge dark>System Modules</SectionBadge>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
                Powerful Modules, One Platform
              </h2>
              <p className="text-[17px] text-slate-400 max-w-xl mx-auto leading-relaxed">
                Eight purpose-built modules work in concert to deliver a complete media management experience.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MODULES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="relative rounded-2xl border border-white/8 bg-white/4 p-6 backdrop-blur-sm hover:bg-white/8 hover:border-blue-500/30 transition-all duration-200 group overflow-hidden cursor-default">
                  {/* Subtle corner accent */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full -translate-y-8 translate-x-8 group-hover:bg-blue-500/10 transition-colors" />
                  <div className="w-11 h-11 bg-blue-500/12 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500/22 transition-colors">
                    <Icon size={20} className="text-blue-400" />
                  </div>
                  <h3 className="font-bold text-white mb-2 text-[15px]">{title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Benefits ───────────────────────────────────────────────────── */}
        <section id="benefits" className="py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">
              <div>
                <SectionBadge>Why Imperium Cloud</SectionBadge>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-5">
                  Built for Every Team, at Any Scale
                </h2>
                <p className="text-slate-500 leading-[1.8] mb-10 text-[15px]">
                  Whether you are a solo creator or a global enterprise, Imperium Tech delivers
                  the infrastructure, security, and simplicity to manage media at any scale.
                </p>
                <div className="grid grid-cols-1 gap-4">
                  {BENEFITS.map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="flex gap-4 items-start group">
                      <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                        <Icon size={16} className="text-blue-600" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{title}</div>
                        <div className="text-sm text-slate-500 mt-0.5 leading-snug">{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="rounded-3xl overflow-hidden aspect-square bg-blue-50 shadow-2xl shadow-blue-100">
                  <img
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=660&h=660&fit=crop&auto=format"
                    alt="Server infrastructure and digital data management"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-950/55 to-transparent" />
                </div>

                {/* Floating widgets */}
                <div className="absolute top-6 left-6 bg-white/94 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 px-4 py-3.5 max-w-[190px]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <CheckCircle size={16} className="text-green-600" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">Backup Complete</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">1,248 files synced</div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-6 right-6 bg-white/94 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 p-4">
                  <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wide mb-1">Storage Used</div>
                  <div className="text-2xl font-extrabold text-blue-600">847 GB</div>
                  <div className="mt-2 w-32 h-2 bg-blue-100 rounded-full overflow-hidden">
                    <div className="h-full w-[71%] bg-gradient-to-r from-blue-500 to-blue-400 rounded-full" />
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1.5">of 1.2 TB plan</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Testimonials ───────────────────────────────────────────────── */}
        <section id="testimonials" className="py-28 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <SectionBadge>Client Testimonials</SectionBadge>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                Trusted by Teams Worldwide
              </h2>
              <p className="text-[17px] text-slate-500 max-w-xl mx-auto leading-relaxed">
                Real professionals share their experience managing media with Imperium Cloud.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map(({ name, role, avatar, rating, text }) => (
                <div key={name} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                  {/* Quote mark */}
                  <div className="text-blue-100 text-7xl font-serif leading-none -mt-2 mb-1 select-none">&ldquo;</div>
                  <Stars n={rating} />
                  <p className="text-slate-600 leading-[1.75] mt-4 mb-7 text-sm">{text}</p>
                  <div className="flex items-center gap-3.5 pt-5 border-t border-slate-100">
                    <img src={avatar} alt={name} className="w-12 h-12 rounded-full object-cover bg-slate-100 ring-2 ring-blue-100" />
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{name}</div>
                      <div className="text-xs text-slate-500 mt-0.5 leading-snug">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Statistics ─────────────────────────────────────────────────── */}
        <section id="stats" className="py-28 bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.07]"
            style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1.5px, transparent 0)", backgroundSize: "36px 36px" }} />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Imperium by the Numbers</h2>
              <p className="text-blue-200 text-[17px] max-w-lg mx-auto leading-relaxed">
                Real metrics that reflect our commitment to performance, reliability, and growth.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
              {STATS.map(({ value, suffix, label, decimal }) => (
                <div key={label} className="text-center">
                  <Counter value={value} suffix={suffix} decimal={decimal} />
                  <div className="text-blue-200 mt-3 font-semibold text-sm">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────────────────────── */}
        <section id="faq" className="py-28 bg-white">
          <div className="max-w-2xl mx-auto px-6">
            <div className="text-center mb-14">
              <SectionBadge>FAQ</SectionBadge>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-[17px] text-slate-500 max-w-lg mx-auto leading-relaxed">
                Everything you need to know about Imperium Cloud Storage Management System.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {FAQS.map(faq => <FAQItem key={faq.q} {...faq} />)}
            </div>
          </div>
        </section>

        {/* ── Contact ────────────────────────────────────────────────────── */}
        <section id="contact" className="py-28 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <SectionBadge>Get in Touch</SectionBadge>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                We Would Love to Hear from You
              </h2>
              <p className="text-[17px] text-slate-500 max-w-lg mx-auto leading-relaxed">
                Have questions or ready to get started? Our team is here to help.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              {/* Form */}
              <div className="bg-white rounded-3xl p-9 shadow-sm border border-slate-100">
                <h3 className="font-extrabold text-slate-900 text-xl mb-7">Send a Message</h3>
                <form onSubmit={e => e.preventDefault()} className="flex flex-col gap-5">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { key: "name",  label: "Full Name",     type: "text",  ph: "John Smith" },
                      { key: "email", label: "Email Address", type: "email", ph: "john@company.com" },
                    ].map(({ key, label, type, ph }) => (
                      <div key={key}>
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block mb-2">{label}</label>
                        <input
                          type={type}
                          placeholder={ph}
                          value={form[key as keyof typeof form]}
                          onChange={e => setForm(s => ({ ...s, [key]: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[14px] bg-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Subject</label>
                    <input
                      type="text"
                      placeholder="How can we help?"
                      value={form.subject}
                      onChange={e => setForm(s => ({ ...s, subject: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[14px] bg-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Message</label>
                    <textarea
                      rows={5}
                      placeholder="Tell us about your project or question..."
                      value={form.message}
                      onChange={e => setForm(s => ({ ...s, message: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[14px] bg-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2.5 w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/25 active:scale-[0.98] text-sm"
                  >
                    Send Message <ArrowRight size={16} />
                  </button>
                </form>
              </div>

              {/* Info + map */}
              <div className="flex flex-col gap-6">
                <div className="bg-white rounded-3xl p-9 shadow-sm border border-slate-100">
                  <h3 className="font-extrabold text-slate-900 text-xl mb-7">Contact Information</h3>
                  <div className="flex flex-col gap-6">
                    {[
                      { icon: Mail,   label: "Email",   value: "hello@imperiumtech.io" },
                      { icon: Phone,  label: "Phone",   value: "+1 (800) 123-4567" },
                      { icon: MapPin, label: "Address", value: "123 Cloud Ave, Tech District, San Francisco, CA 94105" },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex gap-4 items-start">
                        <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Icon size={18} className="text-blue-600" />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{label}</div>
                          <div className="text-slate-700 font-semibold text-sm mt-1 leading-snug">{value}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 pt-7 border-t border-slate-100">
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">Follow Us</div>
                    <div className="flex gap-2.5">
                      {[
                        { icon: Globe,    label: "Web" },
                        { icon: Github,   label: "GitHub" },
                        { icon: Code2,    label: "Dev" },
                        { icon: Briefcase,label: "LinkedIn" },
                      ].map(({ icon: Icon, label }) => (
                        <button key={label} title={label}
                          className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all"
                        >
                          <Icon size={16} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Map placeholder */}
                <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm flex-1" style={{ minHeight: 220 }}>
                  <div className="relative w-full h-full bg-slate-100" style={{ minHeight: 220 }}>
                    {/* Stylised map */}
                    <div className="absolute inset-0 grid grid-cols-10 grid-rows-7 gap-0.5 p-2 opacity-40">
                      {Array.from({ length: 70 }).map((_, i) => (
                        <div key={i} className={`rounded-sm ${
                          i % 9 === 0 || i % 13 === 0 ? "bg-slate-400" : i % 5 === 0 ? "bg-slate-300" : "bg-slate-200"
                        }`} />
                      ))}
                    </div>
                    {/* Road lines */}
                    <div className="absolute inset-0">
                      <div className="absolute top-[38%] inset-x-0 h-2 bg-white/75 rounded" />
                      <div className="absolute top-[66%] inset-x-0 h-1 bg-white/55 rounded" />
                      <div className="absolute left-[32%] inset-y-0 w-2 bg-white/75 rounded" />
                      <div className="absolute left-[64%] inset-y-0 w-1 bg-white/55 rounded" />
                    </div>
                    {/* Pin */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex flex-col items-center drop-shadow-2xl">
                        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-xl shadow-blue-600/40">
                          <MapPin size={24} className="text-white" />
                        </div>
                        <div className="w-2 h-3 bg-blue-600 rounded-b-sm" />
                      </div>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur rounded-xl px-4 py-2 text-xs font-bold text-slate-700 shadow">
                      Imperium Tech HQ &nbsp;·&nbsp; San Francisco, CA
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Footer ─────────────────────────────────────────────────────── */}
        <footer className="bg-[#060D1F] text-slate-400">
          <div className="max-w-7xl mx-auto px-6 pt-18 pb-10">
            {/* Top grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-10 pb-14 border-b border-white/8 pt-16">
              {/* Brand column */}
              <div className="col-span-2">
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-9 h-9 bg-blue-600 rounded-[10px] flex items-center justify-center shadow-lg shadow-blue-600/30">
                    <Cloud size={18} className="text-white" />
                  </div>
                  <span className="font-extrabold text-white text-[17px] tracking-tight">Imperium Tech</span>
                </div>
                <p className="text-sm leading-[1.75] mb-7 max-w-xs">
                  Secure, scalable cloud storage and media management for modern organisations of every size.
                </p>
                <div className="flex gap-2.5">
                  {[Globe, Github, Code2, Briefcase].map((Icon, i) => (
                    <button key={i} className="w-9 h-9 bg-white/6 rounded-xl flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all">
                      <Icon size={15} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <div className="text-white font-bold text-sm mb-5">Quick Links</div>
                <ul className="flex flex-col gap-3">
                  {["Home", "About", "Features", "Pricing", "Contact"].map(l => (
                    <li key={l}><a href="#" className="text-sm hover:text-blue-400 transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>

              {/* Services */}
              <div>
                <div className="text-white font-bold text-sm mb-5">Services</div>
                <ul className="flex flex-col gap-3">
                  {["Cloud Storage", "Media Library", "File Backup", "Team Collaboration", "Analytics"].map(s => (
                    <li key={s}><a href="#" className="text-sm hover:text-blue-400 transition-colors">{s}</a></li>
                  ))}
                </ul>
              </div>

              {/* Legal */}
              <div>
                <div className="text-white font-bold text-sm mb-5">Legal</div>
                <ul className="flex flex-col gap-3">
                  {["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR Compliance", "Security"].map(l => (
                    <li key={l}><a href="#" className="text-sm hover:text-blue-400 transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
              <span>Copyright &copy; 2026 Imperium Tech. All rights reserved.</span>
              <div className="flex gap-6">
                <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-blue-400 transition-colors">Support</a>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}
