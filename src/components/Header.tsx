import React from 'react';
import { LanguageCode, PilgrimPhase, PilgrimProfile } from '../types';
import { SUPPORTED_LANGUAGES, UI_STRINGS } from '../data/languages';
import { Globe, AlertTriangle, Compass, HeartPulse, User, Sparkles, PhoneCall, Database, Wifi, WifiOff, MessageSquare, Share2 } from 'lucide-react';
import logoImg from '../assets/images/arafat_logo_1784946655188.jpg';

interface HeaderProps {
  currentLang: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  currentPhase: PilgrimPhase;
  onPhaseChange: (phase: PilgrimPhase) => void;
  profile: PilgrimProfile;
  isOnline?: boolean;
  onOpenProfile: () => void;
  onOpenOfflineSync?: () => void;
  onOpenJourneyShare?: () => void;
  onTriggerSOS: () => void;
}

const PHASE_NAMES: Record<PilgrimPhase, Record<LanguageCode, string>> = {
  planning: { ar: 'التخطيط والتحضير', en: 'Planning & Prep', ur: 'منصوبہ بندی', id: 'Perencanaan', tr: 'Planlama', fr: 'Planification', fa: 'برنامه‌ریزی', ha: 'Tsara da Shirye-shirye', bn: 'পরিকল্পনা' },
  pre_trip: { ar: 'قبل السفر والتأشيرة', en: 'Pre-Departure', ur: 'سفر سے پہلے', id: 'Sebelum Berangkat', tr: 'Yolculuk Öncesi', fr: 'Avant Départ', fa: 'قبل از سفر', ha: 'Kafin Tafiya', bn: 'যাত্রার আগে' },
  ihram: { ar: 'الإحرام والميقات', en: 'Ihram & Miqat', ur: 'احرام و میقات', id: 'Ihram & Miqat', tr: 'İhram ve Mikat', fr: 'Ihram & Miqat', fa: 'احرام و میقات', ha: 'Harami da Mikat', bn: 'ইহরাম ও মিকাত' },
  tawaf: { ar: 'أداء الطواف الآن', en: 'Performing Tawaf', ur: 'طواف کا مرحلہ', id: 'Sedang Tawaf', tr: 'Tavaf Yapılıyor', fr: 'En Tawaf', fa: 'در حال طواف', ha: 'Yana Tawafi', bn: 'তওয়াফ চলছে' },
  sai: { ar: 'أداء السعي الآن', en: 'Performing Sa\'i', ur: 'سعی کا مرحلہ', id: 'Sedang Sa\'i', tr: 'Sa\'y Yapılıyor', fr: 'En Sa\'i', fa: 'در حال سعی', ha: 'Yana Sa\'i', bn: 'সাঈ চলছে' },
  arafat: { ar: 'الوقوف بعرفة', en: 'Standing at Arafat', ur: 'وقوفِ عرفات', id: 'Wukuf di Arafah', tr: 'Arafat Vakfesi', fr: 'Station à Arafat', fa: 'وقوف در عرفات', ha: 'Arafat', bn: 'আরাফাতে অবস্থান' },
  muzdalifah: { ar: 'المبيت بمزدلفة', en: 'Muzdalifah Stay', ur: 'مزدلفہ', id: 'Muzdalifah', tr: 'Müzdelife', fr: 'Muzdalifah', fa: 'مزدلفه', ha: 'Muzdalifah', bn: 'মুজদালিফায় অবস্থান' },
  mina: { ar: 'أيام منى والجمرات', en: 'Mina & Jamarat', ur: 'منیٰ و جمرات', id: 'Mina & Jamarat', tr: 'Mina ve Cemat', fr: 'Mina & Jamarat', fa: 'منا و جمرات', ha: 'Mina da Jamarat', bn: 'মিনায় জমারাত' },
  madinah: { ar: 'المدينة والروضة', en: 'Madinah & Rawdah', ur: 'مدینہ و روضہ', id: 'Madinah & Rawdah', tr: 'Medine ve Ravza', fr: 'Médine & Rawdah', fa: 'مدینه و روضه', ha: 'Madina da Rawdah', bn: 'মদীনা ও রওজা' },
  completed: { ar: 'تمت العمرة / الحج بنجاح', en: 'Completed Pilgrimage', ur: 'مناسک مکمل', id: 'Selesai Ibadah', tr: 'Tamamlandı', fr: 'Pèlerinage Terminé', fa: 'تکمیل مناسک', ha: 'An Kammala', bn: 'সম্পন্ন হয়েছে' },
};

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  currentPhase,
  onPhaseChange,
  profile,
  isOnline = true,
  onOpenProfile,
  onOpenOfflineSync,
  onOpenJourneyShare,
  onTriggerSOS,
}) => {
  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  return (
    <header className="sticky top-0 z-40 bg-[#061A11]/95 backdrop-blur-md border-b border-[#C5A059]/30 text-white shadow-2xl">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
        {/* Logo & App Branding */}
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-11 rounded-2xl overflow-hidden border-2 border-[#D4AF37] shadow-lg bg-[#051810] shrink-0">
            <img
              src={logoImg}
              alt="عرفات - رفيقك المخلص في رحلة العمر ودليلك الروحاني نحو خشوع القلوب"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h1 className="font-bold text-lg sm:text-xl tracking-tight text-[#FFF] font-display leading-tight flex items-center gap-2">
              <span className="text-[#D4AF37] font-extrabold">{UI_STRINGS.appName[currentLang] || UI_STRINGS.appName['ar']}</span>
            </h1>
            <p className="text-xs text-[#E0E0E0] font-medium leading-tight opacity-90">
              {UI_STRINGS.tagline[currentLang] || UI_STRINGS.tagline['ar']}
            </p>
          </div>
        </div>

        {/* Center: Active Phase Selector Dropdown */}
        <div className="flex items-center gap-2 bg-[#0B2C1F] border border-[#C5A059]/40 rounded-xl px-3 py-1.5 text-xs text-white shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
          <span className="hidden md:inline text-[#FFF1C5] font-medium">
            {isRtl ? 'المرحلة الحالية:' : 'Active Phase:'}
          </span>
          <select
            value={currentPhase}
            onChange={(e) => onPhaseChange(e.target.value as PilgrimPhase)}
            className="bg-transparent text-[#D4AF37] font-bold cursor-pointer focus:outline-none"
          >
            {Object.keys(PHASE_NAMES).map((p) => (
              <option key={p} value={p} className="bg-[#072218] text-white">
                {PHASE_NAMES[p as PilgrimPhase][currentLang] || PHASE_NAMES[p as PilgrimPhase]['ar']}
              </option>
            ))}
          </select>
        </div>

        {/* Right side: Offline Sync, Language, Profile, Emergency SOS */}
        <div className="flex items-center space-x-1.5 sm:space-x-2 space-x-reverse">
          {/* LocalStorage Offline Status Badge & Manager */}
          {onOpenOfflineSync && (
            <button
              onClick={onOpenOfflineSync}
              className="p-1.5 px-2.5 rounded-xl bg-[#08281B] hover:bg-[#0E3D2A] border border-[#C5A059]/40 text-[#FFF1C5] transition flex items-center gap-1.5 text-xs font-semibold shadow-md"
              title={isOnline ? 'البيانات والخرائط محفوظة محلياً (أوفلاين)' : 'يعمل من التخزين المحلي (أوفلاين)'}
            >
              <Database className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="relative flex h-2 w-2 me-0.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="hidden sm:inline text-[11px] font-bold">
                {isOnline ? 'أوفلاين محفوظ' : 'حالة الأوفلاين'}
              </span>
            </button>
          )}

          {/* Universal Language Selector */}
          <div className="relative flex items-center bg-[#0B2C1F] border border-[#C5A059]/40 rounded-xl px-2.5 py-1 text-xs shadow-inner">
            <Globe className="w-3.5 h-3.5 text-[#D4AF37] me-1" />
            <select
              value={currentLang}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              className="bg-transparent text-white font-medium cursor-pointer focus:outline-none"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-[#072218] text-white">
                  {lang.flag} {lang.nativeName}
                </option>
              ))}
            </select>
          </div>

          {/* Direct WhatsApp Business Contact Button */}
          <a
            href={`https://wa.me/966546068859?text=${encodeURIComponent('السلام عليكم ورحمة الله وبركاته، أود الاستفسار والتواصل بخصوص خدمات العمرة والحج عبر واتساب الأعمال لتطبيق عرفات.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 px-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-extrabold transition flex items-center gap-1 text-xs shadow-md"
            title="واتساب الأعمال - 00966546068859"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-current text-black" />
            <span className="hidden sm:inline">واتساب الأعمال</span>
          </a>

          {/* Share Journey Progress Button */}
          {onOpenJourneyShare && (
            <button
              onClick={onOpenJourneyShare}
              className="p-1.5 px-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#e5bd42] hover:to-[#d4af37] text-black font-extrabold transition flex items-center gap-1.5 text-xs shadow-md border border-[#FFF1C5]"
              title="مشاركة مسار الرحلة وطمأنة الأهل"
            >
              <Share2 className="w-3.5 h-3.5 text-black" />
              <span className="hidden md:inline">مشاركة المسار</span>
            </button>
          )}

          {/* User Profile Button */}
          <button
            onClick={onOpenProfile}
            className="p-1.5 px-2.5 rounded-xl bg-[#0B2C1F] hover:bg-[#0E3A29] border border-[#C5A059]/40 text-white transition flex items-center gap-1.5 text-xs font-semibold"
            title={profile.name || 'الملف الشخصي'}
          >
            <User className="w-4 h-4 text-[#D4AF37]" />
            <span className="hidden lg:inline text-[#FFF] max-w-[80px] truncate">
              {profile.name || 'ضيف الرحمن'}
            </span>
          </button>

          {/* High Priority Emergency SOS Trigger */}
          <button
            onClick={onTriggerSOS}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-800 to-rose-900 hover:from-red-700 hover:to-rose-800 text-white border border-red-400/60 font-bold text-xs shadow-lg flex items-center gap-1.5 animate-pulse"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
            <span>{UI_STRINGS.sosButton[currentLang] || 'SOS'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
