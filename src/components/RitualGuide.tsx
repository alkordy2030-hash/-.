import React, { useState } from 'react';
import { LanguageCode, Madhhab, RitualLocationAlert } from '../types';
import { DUA_ITEMS } from '../data/duas';
import { FIQH_ISSUES } from '../data/fiqhIssues';
import { RitualSimulator } from './RitualSimulator';
import {
  getStoredRitualAlerts,
  saveStoredRitualAlerts,
  DEFAULT_RITUAL_LOCATION_ALERTS
} from '../utils/offlineStorage';
import {
  RotateCw,
  Plus,
  Minus,
  RefreshCw,
  Compass,
  ShieldAlert,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Calendar,
  HeartHandshake,
  Scissors,
  Landmark,
  Moon,
  Sun,
  Flame,
  CheckSquare,
  ChevronDown,
  Bell,
  BellRing,
  MapPin,
  Clock,
  Volume2,
  Navigation,
  Crosshair,
  Radio,
  Trash2,
  Play,
  X
} from 'lucide-react';

interface RitualGuideProps {
  currentLang: LanguageCode;
  selectedMadhhab: Madhhab;
  onSelectMadhhab: (m: Madhhab) => void;
}

export const RitualGuide: React.FC<RitualGuideProps> = ({
  currentLang,
  selectedMadhhab,
  onSelectMadhhab,
}) => {
  // Main Mode: Umrah (عمرة), Hajj (حج), Simulator (محاكي المناسك), Fiqh (المرشد الفقهي), or Scheduler (جدولة التنبيهات)
  const [activeMode, setActiveMode] = useState<'umrah' | 'hajj' | 'simulator' | 'fiqh' | 'scheduler'>('umrah');

  // Location-based Notification Scheduler state
  const [ritualAlerts, setRitualAlerts] = useState<RitualLocationAlert[]>(() => getStoredRitualAlerts());
  const [alertFilter, setAlertFilter] = useState<'all' | 'umrah' | 'hajj' | 'prayer'>('all');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number }>({ lat: 21.4225, lng: 39.8262 }); // Default to Makkah Haram
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [activeLocationName, setActiveLocationName] = useState<string>('الحرم المكي - الكعبة المشرفة');
  
  // Test/Active Trigger Popup
  const [activeAlertTrigger, setActiveAlertTrigger] = useState<RitualLocationAlert | null>(null);

  // Add Custom Alert Modal state
  const [showAddAlertModal, setShowAddAlertModal] = useState<boolean>(false);
  const [newAlertTitle, setNewAlertTitle] = useState<string>('');
  const [newAlertLocationName, setNewAlertLocationName] = useState<string>('');
  const [newAlertRitualType, setNewAlertRitualType] = useState<'umrah' | 'hajj' | 'prayer' | 'general'>('umrah');
  const [newAlertTime, setNewAlertTime] = useState<string>('12:00');
  const [newAlertRadius, setNewAlertRadius] = useState<number>(500);
  const [newAlertLat, setNewAlertLat] = useState<number>(21.4225);
  const [newAlertLng, setNewAlertLng] = useState<number>(39.8262);
  const [newAlertNotes, setNewAlertNotes] = useState<string>('');
  const [newAlertDua, setNewAlertDua] = useState<string>('');

  // Umrah Active Step (1 to 6)
  const [umrahStep, setUmrahStep] = useState<number>(1);

  // Hajj Active Stage (1 to 6)
  const [hajjStage, setHajjStage] = useState<number>(1);

  // Interactive Tawaf Counter State (1 to 7)
  const [tawafCircuit, setTawafCircuit] = useState<number>(1);
  const [tawafSteps, setTawafSteps] = useState<number>(120);

  // Interactive Sa'i Counter State (1 to 7)
  const [saiRound, setSaiRound] = useState<number>(1);
  const [isGreenZone, setIsGreenZone] = useState<boolean>(false);

  // Fiqh issue selected
  const [selectedIssueId, setSelectedIssueId] = useState<string>(FIQH_ISSUES[0].id);

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';
  const selectedIssue = FIQH_ISSUES.find((i) => i.id === selectedIssueId) || FIQH_ISSUES[0];

  // Calculate distance in meters using Haversine formula
  const getDistanceMeters = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371000;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  };

  // Toggle Alert enabled
  const handleToggleAlert = (id: string) => {
    const updated = ritualAlerts.map((a) => (a.id === id ? { ...a, isEnabled: !a.isEnabled } : a));
    setRitualAlerts(updated);
    saveStoredRitualAlerts(updated);
  };

  // Delete Alert
  const handleDeleteAlert = (id: string) => {
    const updated = ritualAlerts.filter((a) => a.id !== id);
    setRitualAlerts(updated);
    saveStoredRitualAlerts(updated);
  };

  // Reset to Defaults
  const handleResetAlerts = () => {
    setRitualAlerts(DEFAULT_RITUAL_LOCATION_ALERTS);
    saveStoredRitualAlerts(DEFAULT_RITUAL_LOCATION_ALERTS);
  };

  // Get GPS current location
  const handleGetCurrentGps = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setActiveLocationName(isRtl ? 'موقعي المباشر الحالي عبر GPS' : 'Current GPS Location');
          setIsLocating(false);
        },
        () => {
          setIsLocating(false);
        }
      );
    } else {
      setIsLocating(false);
    }
  };

  // Quick Makkah Location Simulator
  const handleSimulateLocation = (lat: number, lng: number, nameAr: string) => {
    setUserCoords({ lat, lng });
    setActiveLocationName(nameAr);
  };

  // Save new custom alert
  const handleAddCustomAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAlertTitle.trim()) return;

    const newAlert: RitualLocationAlert = {
      id: `custom-alert-${Date.now()}`,
      titleAr: newAlertTitle,
      titleEn: newAlertTitle,
      ritualType: newAlertRitualType,
      locationNameAr: newAlertLocationName || 'موقع مخصص بمكة المكرمة',
      locationNameEn: newAlertLocationName || 'Custom Makkah Location',
      latitude: newAlertLat,
      longitude: newAlertLng,
      radiusMeters: newAlertRadius,
      scheduledTime: newAlertTime,
      scheduledDays: 'حسب الجدول الإيماني',
      repeatType: 'location_entry',
      isEnabled: true,
      notesAr: newAlertNotes || 'تنبيه أداء المنسك عند الوصول للموقع الجغرافي.',
      notesEn: newAlertNotes || 'Perform ritual alert upon arrival at location.',
      duaToReciteAr: newAlertDua || '',
      duaToReciteEn: '',
    };

    const updated = [newAlert, ...ritualAlerts];
    setRitualAlerts(updated);
    saveStoredRitualAlerts(updated);

    // Reset form
    setNewAlertTitle('');
    setNewAlertLocationName('');
    setNewAlertNotes('');
    setNewAlertDua('');
    setShowAddAlertModal(false);
  };

  // Increment Tawaf
  const handleTawafNext = () => {
    if (tawafCircuit < 7) {
      setTawafCircuit((prev) => prev + 1);
      setTawafSteps(0);
    }
  };

  const handleTawafPrev = () => {
    if (tawafCircuit > 1) {
      setTawafCircuit((prev) => prev - 1);
      setTawafSteps(0);
    }
  };

  // Current circuit dua
  const currentTawafDua =
    DUA_ITEMS.find((d) => d.category === 'tawaf' && d.circuitOrRound === tawafCircuit) || DUA_ITEMS[0];
  const ruknYamaniDua = DUA_ITEMS.find((d) => d.id === 'tawaf-rukn-yamani') || DUA_ITEMS[0];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0A2218] via-[#0E3D2A] to-[#0A2218] border border-[#C5A059]/40 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] px-3 py-1 rounded-full font-bold">
                {isRtl ? 'دليل أداء المناسك التفاعلي' : 'Interactive Rituals Guide'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#D4AF37] font-display">
              {isRtl ? 'أداء المناسك خطوة بخطوة' : 'Performing Rituals Step by Step'}
            </h2>
            <p className="text-xs sm:text-sm text-[#A0C0B0] mt-1 max-w-2xl">
              {isRtl
                ? 'مرشدك الشامل والعداد التفاعلي لمناسك العمرة والحج بداية من النية والإحرام وحتى التحلل التام بحمد الله.'
                : 'Your comprehensive guide & interactive counters for Umrah and Hajj rituals, from Niyyah & Ihram to Tahallul.'}
            </p>
          </div>

          {/* Master Mode Nav Tabs */}
          <div className="bg-[#051810] border border-[#C5A059]/40 p-1.5 rounded-2xl flex items-center gap-1.5 w-full sm:w-auto shadow-inner">
            <button
              onClick={() => setActiveMode('umrah')}
              className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center justify-center gap-2 ${
                activeMode === 'umrah'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg scale-105 border border-[#FFF1C5]'
                  : 'text-[#A0C0B0] hover:text-white hover:bg-[#0B2C1F]'
              }`}
            >
              <span>🌙</span>
              <span>{isRtl ? 'أولاً: العمرة' : '1. Umrah'}</span>
            </button>

            <button
              onClick={() => setActiveMode('hajj')}
              className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center justify-center gap-2 ${
                activeMode === 'hajj'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg scale-105 border border-[#FFF1C5]'
                  : 'text-[#A0C0B0] hover:text-white hover:bg-[#0B2C1F]'
              }`}
            >
              <span>🕋</span>
              <span>{isRtl ? 'ثانياً: الحج' : '2. Hajj'}</span>
            </button>

            <button
              onClick={() => setActiveMode('simulator')}
              className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center justify-center gap-2 ${
                activeMode === 'simulator'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg scale-105 border border-[#FFF1C5]'
                  : 'text-[#A0C0B0] hover:text-white hover:bg-[#0B2C1F]'
              }`}
            >
              <span>🎬</span>
              <span>{isRtl ? 'محاكي المناسك' : 'Ritual Simulator'}</span>
            </button>

            <button
              onClick={() => setActiveMode('fiqh')}
              className={`flex-1 sm:flex-none px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center justify-center gap-1.5 ${
                activeMode === 'fiqh'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg scale-105 border border-[#FFF1C5]'
                  : 'text-[#A0C0B0] hover:text-white hover:bg-[#0B2C1F]'
              }`}
            >
              <span>📜</span>
              <span>{isRtl ? 'المرشد الفقهي' : 'Fiqh Checker'}</span>
            </button>

            <button
              onClick={() => setActiveMode('scheduler')}
              className={`flex-1 sm:flex-none px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center justify-center gap-1.5 ${
                activeMode === 'scheduler'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg scale-105 border border-[#FFF1C5]'
                  : 'text-[#A0C0B0] hover:text-white hover:bg-[#0B2C1F]'
              }`}
            >
              <Bell className="w-4 h-4 text-amber-300 fill-amber-300/30" />
              <span>{isRtl ? 'جدولة التنبيهات الجغرافية' : 'Location Scheduler'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* RITUAL SIMULATION MODE                                                    */}
      {/* ========================================================================= */}
      {activeMode === 'simulator' && (
        <RitualSimulator currentLang={currentLang} />
      )}

      {/* ========================================================================= */}
      {/* 1. SECTION: أولاً - العمرة (UMRAH STEP BY STEP FROM NIYYAH TO TAHALLUL)   */}
      {/* ========================================================================= */}
      {activeMode === 'umrah' && (
        <div className="space-y-6">
          {/* Umrah Stepper Navigator Bar */}
          <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-2xl p-3 shadow-xl overflow-x-auto no-scrollbar">
            <div className="flex items-center justify-between min-w-[650px] gap-2 text-xs">
              {[
                { id: 1, label: '1. النية والإحرام', icon: '🕋' },
                { id: 2, label: '2. دخول الحرم', icon: '🕌' },
                { id: 3, label: '3. الطواف (عداد 7)', icon: '🔄' },
                { id: 4, label: '4. صلاة ركعتين وزمزم', icon: '💧' },
                { id: 5, label: '5. السعي (عداد 7)', icon: '🏃' },
                { id: 6, label: '6. الحلق/التقصير والتحلل', icon: '✂️' },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setUmrahStep(s.id)}
                  className={`flex-1 py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 font-bold border ${
                    umrahStep === s.id
                      ? 'bg-[#D4AF37] text-black border-[#FFF1C5] shadow-lg font-extrabold'
                      : umrahStep > s.id
                      ? 'bg-[#0B2C1F] text-[#D4AF37] border-[#C5A059]/30'
                      : 'bg-[#051810] text-[#888888] border-[#C5A059]/10 hover:text-white'
                  }`}
                >
                  <span>{s.icon}</span>
                  <span className="whitespace-nowrap">{s.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 1: النية والإحرام */}
          {umrahStep === 1 && (
            <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                    1
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#D4AF37] text-lg font-display">الخطوة الأولى: النية والإحرام للعمرة</h3>
                    <p className="text-xs text-[#A0C0B0]">تنعقد العمرة بالنية والنية محلها القلب ثم التلفظ بالنية واللبية عند الميقات</p>
                  </div>
                </div>
                <span className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs px-3 py-1 rounded-full font-bold">
                  ركن أساسي
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Intention Card */}
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>صيغة نية العمرة والتلبيية المأثورة</span>
                  </h4>
                  <div className="bg-[#08281B] p-3 rounded-xl border border-[#C5A059]/20 text-center space-y-2">
                    <p className="text-base font-bold text-[#FFF1C5] font-serif leading-relaxed">
                      "لَبَّيْكَ اللَّهُمَّ عُمْرَةً"
                    </p>
                    <p className="text-xs text-[#A0C0B0]">
                      ثم يشرع بالتلبيية: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لا شَرِيكَ لَكَ لَبَّيْكَ، إنَّ الحَمْدَ وَالنِّعْمَةَ لَكَ وَالمُلْكُ، لا شَرِيكَ لَكَ"
                    </p>
                  </div>
                  <div className="bg-[#122A1F] p-3 rounded-xl border border-amber-500/30 text-amber-200 text-[11px] space-y-1">
                    <span className="font-bold block text-amber-300">الاشتراط لمن خاف عائقاً (مرض أو عذر):</span>
                    <p>"اللَّهُمَّ مَحِلِّي حَيْثُ حَبَسْتَنِي" (إذا حبسه عائق تحلل ولا شيء عليه).</p>
                  </div>
                </div>

                {/* Sunnah & Preparation */}
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                    <span>سنن الإحرام والتجهز عند الميقات</span>
                  </h4>
                  <ul className="space-y-2 text-[#E0E0E0] text-[11px]">
                    <li className="flex items-start gap-2">
                      <span className="text-[#D4AF37] font-bold">•</span>
                      <span>الاغتسال والتطيب في البدن للرجل قبل عقد النية (دون تطيب ملابس الإحرام).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#D4AF37] font-bold">•</span>
                      <span>تقليم الأظافر وحلق العانة والإبطين للتنظيف.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#D4AF37] font-bold">•</span>
                      <span>للبس إزار ورداء أبيضين طاهرين للرجال، ولبس المرأة ملابسها العادية الساترة بلا برقع ولا قفازين.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#D4AF37] font-bold">•</span>
                      <span>تجنب كافة محظورات الإحرام (قص الشعر، الطيب، تغطية الرأس للرجال، الخياط للرجال).</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setUmrahStep(2)}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-xs rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2"
                >
                  <span>التالي: دخول الحرم المكي</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: دخول الحرم */}
          {umrahStep === 2 && (
            <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                    2
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#D4AF37] text-lg font-display">الخطوة الثانية: دخول المسجد الحرام وقطع التلبية</h3>
                    <p className="text-xs text-[#A0C0B0]">السنة والدعاء المأثور عند رؤية الكعبة الشريفة والتهيؤ للطواف</p>
                  </div>
                </div>
                <span className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs px-3 py-1 rounded-full font-bold">
                  سُنّة وتهيؤ
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Landmark className="w-4 h-4 text-[#D4AF37]" />
                    <span>دعاء دخول المسجد الحرام</span>
                  </h4>
                  <p className="text-[11px] text-[#A0C0B0]">
                    يدخل بقدمه اليمنى ويقول: "أَعُوذُ بِاللَّهِ الْعَظِيمِ، وَبِوَجْهِهِ الْكَرِيمِ، وَسُلْطَانِهِ الْقَدِيمِ، مِنَ الشَّيْطَانِ الرَّجِيمِ.. اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ".
                  </p>
                </div>

                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>الإضطباع وقطع التلبية</span>
                  </h4>
                  <ul className="space-y-2 text-[#E0E0E0] text-[11px]">
                    <li>• **قطع التلبية**: تقطع التلبية فور البدء في الطواف واستلام الحجر الأسود.</li>
                    <li>• **الإضطباع (للرجال)**: كشف الكتف الأيمن وجعل وسط الرداء تحت الإبط الأيمن وطرفيه على الكتف الأيسر طوال أشواط الطواف فقط.</li>
                  </ul>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setUmrahStep(1)}
                  className="px-4 py-2 bg-[#051810] text-[#A0C0B0] hover:text-white rounded-xl border border-[#C5A059]/20 text-xs font-bold"
                >
                  السابق
                </button>
                <button
                  onClick={() => setUmrahStep(3)}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-xs rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2"
                >
                  <span>التالي: الطواف بالبيت (7 أشواط)</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: الطواف بالبيت مع العداد التفاعلي */}
          {umrahStep === 3 && (
            <div className="space-y-5">
              <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white shadow-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                      3
                    </span>
                    <div>
                      <h3 className="font-extrabold text-[#D4AF37] text-lg font-display">الخطوة الثالثة: الطواف بالبيت الحرام (7 أشواط كاملة)</h3>
                      <p className="text-xs text-[#A0C0B0]">البداية من محاذاة الحجر الأسود واستقباله ثم الطواف وجعل الكعبة عن اليسار</p>
                    </div>
                  </div>
                  <span className="bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] text-xs px-3 py-1 rounded-full font-bold">
                    ركن العمرة الأساسي
                  </span>
                </div>

                {/* TAWAF COUNTER & VISUAL STAGE */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Visual Kaaba & Circuit Controls */}
                  <div className="lg:col-span-5 bg-[#051810] border border-[#C5A059]/30 rounded-2xl p-6 text-white text-center shadow-xl flex flex-col items-center justify-between space-y-6">
                    <div className="w-full flex items-center justify-between text-xs text-[#A0C0B0] border-b border-[#C5A059]/20 pb-2">
                      <span className="flex items-center gap-1">
                        <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>محاذاة الحجر الأسود (الخط الأخضر)</span>
                      </span>
                      <span className="text-[#D4AF37] font-bold">عداد مباشر</span>
                    </div>

                    {/* Simulated Kaaba Stage */}
                    <div className="relative w-56 h-56 rounded-full border-4 border-dashed border-[#D4AF37]/40 flex items-center justify-center shadow-2xl p-4 bg-[#08281B]">
                      <div
                        className="absolute inset-0 rounded-full border-4 border-[#D4AF37] transition-all duration-700"
                        style={{ clipPath: `polygon(0 0, 100% 0, 100% ${(tawafCircuit / 7) * 100}%, 0 ${(tawafCircuit / 7) * 100}%)` }}
                      ></div>

                      <div className="w-24 h-24 bg-[#051810] border-2 border-[#D4AF37] rounded-lg shadow-2xl flex flex-col items-center justify-center relative">
                        <div className="w-full h-3 bg-[#D4AF37] absolute top-3 shadow"></div>
                        <span className="text-2xl mt-2">🕋</span>
                        <span className="text-[9px] text-[#D4AF37] font-bold tracking-wider uppercase mt-1">الكعبة المشرفة</span>
                      </div>

                      <div
                        className="absolute bottom-2 right-6 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white animate-ping"
                        title="بداية ونهاية الشوط (الحجر الأسود)"
                      ></div>
                    </div>

                    {/* Counter Controls */}
                    <div className="w-full space-y-3">
                      <div className="bg-[#08281B] border border-[#C5A059]/30 rounded-xl p-3 flex items-center justify-between">
                        <div>
                          <span className="text-xs text-[#A0C0B0] block">الشوط الحالي</span>
                          <span className="text-3xl font-extrabold text-[#D4AF37]">
                            {tawafCircuit} <span className="text-sm font-normal text-white">من 7</span>
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={handleTawafPrev}
                            disabled={tawafCircuit <= 1}
                            className="w-10 h-10 rounded-xl bg-[#051810] hover:bg-[#0E3A29] disabled:opacity-40 text-[#D4AF37] font-bold text-lg flex items-center justify-center border border-[#C5A059]/30"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <button
                            onClick={handleTawafNext}
                            disabled={tawafCircuit >= 7}
                            className="w-12 h-10 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#e5bf45] hover:to-[#d4af37] text-black font-extrabold text-lg flex items-center justify-center shadow"
                          >
                            <Plus className="w-5 h-5" />
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setTawafCircuit(1);
                        }}
                        className="w-full py-2 bg-[#051810] hover:bg-[#0E3A29] text-[#A0C0B0] hover:text-white rounded-xl border border-[#C5A059]/20 text-xs font-medium flex items-center justify-center gap-1.5 transition"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>إعادة ضبط العداد إلى الشوط الأول</span>
                      </button>
                    </div>
                  </div>

                  {/* Duas & Instructions */}
                  <div className="lg:col-span-7 bg-[#051810] border border-[#C5A059]/30 rounded-2xl p-5 text-white shadow-xl space-y-4">
                    <div className="border-b border-[#C5A059]/20 pb-3 flex items-center justify-between">
                      <div>
                        <span className="text-xs text-[#D4AF37] font-bold">الأذكار والدعاء المأثور (الشوط {tawafCircuit})</span>
                        <h4 className="font-bold text-white text-base font-display">{currentTawafDua.title}</h4>
                      </div>
                      <span className="text-xs bg-[#08281B] border border-[#C5A059]/30 px-3 py-1 rounded-full text-[#D4AF37] font-bold">
                        دعاء الشوط {tawafCircuit}
                      </span>
                    </div>

                    <div className="bg-[#08281B] border border-[#C5A059]/20 p-4 rounded-2xl space-y-2">
                      <p className="text-base sm:text-lg font-bold text-[#FFF1C5] leading-relaxed text-right font-serif">
                        "{currentTawafDua.arabic}"
                      </p>
                      <p className="text-xs text-[#A0C0B0] border-t border-[#C5A059]/10 pt-2">
                        {currentTawafDua.translation}
                      </p>
                    </div>

                    {/* Rukn Yamani Highlight */}
                    <div className="bg-[#122A1F] border border-[#D4AF37]/40 p-3.5 rounded-xl space-y-1.5 text-xs">
                      <span className="font-bold text-[#D4AF37] flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                        <span>الدعاء بين الركن اليماني والحجر الأسود (في كل شوط):</span>
                      </span>
                      <p className="text-sm font-bold text-white font-serif">
                        "{ruknYamaniDua.arabic}"
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between pt-2">
                  <button
                    onClick={() => setUmrahStep(2)}
                    className="px-4 py-2 bg-[#051810] text-[#A0C0B0] hover:text-white rounded-xl border border-[#C5A059]/20 text-xs font-bold"
                  >
                    السابق
                  </button>
                  <button
                    onClick={() => setUmrahStep(4)}
                    className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-xs rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2"
                  >
                    <span>التالي: صلاة ركعتي الطواف وشرب زمزم</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: صلاة ركعتين وشرب زمزم */}
          {umrahStep === 4 && (
            <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                    4
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#D4AF37] text-lg font-display">الخطوة الرابعة: صلاة ركعتي الطواف والشرب من زمزم</h3>
                    <p className="text-xs text-[#A0C0B0]">بعد تمام الطواف 7 أشواط يغطي الرجل كتفه وصلاة ركعتين خفيفتين والتضلع من زمزم</p>
                  </div>
                </div>
                <span className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs px-3 py-1 rounded-full font-bold">
                  سُنّة مؤكدة
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                    <span>صلاة ركعتين خلف مقام إبراهيم</span>
                  </h4>
                  <ul className="space-y-2 text-[#E0E0E0] text-[11px]">
                    <li>• التوجه خلف مقام إبراهيم (أو أي مكان في الحرم عند الزحام) وقراءة: **"وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى"**.</li>
                    <li>• صلاة ركعتين خفيفتين: يقرأ في الأولى بعد الفاتحة بـ (الكافرون)، وفي الثانية بـ (الإخلاص).</li>
                  </ul>
                </div>

                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>الشرب والتضلع من ماء زمزم المبارك</span>
                  </h4>
                  <p className="text-[11px] text-[#A0C0B0]">
                    الشرب من ماء زمزم قائمًا أو قاعدًا واستقبال القبلة والدعاء:
                  </p>
                  <div className="bg-[#08281B] p-3 rounded-xl border border-[#C5A059]/20 text-center">
                    <p className="text-sm font-bold text-[#FFF1C5] font-serif">
                      "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ"
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setUmrahStep(3)}
                  className="px-4 py-2 bg-[#051810] text-[#A0C0B0] hover:text-white rounded-xl border border-[#C5A059]/20 text-xs font-bold"
                >
                  السابق
                </button>
                <button
                  onClick={() => setUmrahStep(5)}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-xs rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2"
                >
                  <span>التالي: السعي بين الصفا والمروة (عداد 7)</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: السعي بين الصفا والمروة مع العداد التفاعلي */}
          {umrahStep === 5 && (
            <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                    5
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#D4AF37] text-lg font-display">الخطوة الخامسة: السعي بين الصفا والمروة (7 أشواط)</h3>
                    <p className="text-xs text-[#A0C0B0]">البداية من الصفا والختام بالمروة (الشوط 1 من الصفا للمروة، الشوط 2 من المروة للصفا...)</p>
                  </div>
                </div>
                <span className="bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] text-xs px-3 py-1 rounded-full font-bold">
                  ركن العمرة الثاني
                </span>
              </div>

              {/* SA'I COUNTER & VISUAL TRACK */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 bg-[#051810] border border-[#C5A059]/30 rounded-2xl p-6 text-white text-center shadow-xl space-y-6">
                  <h4 className="font-bold text-[#D4AF37] text-sm font-display">مسار السعي التفاعلي بين جبل الصفا والمروة</h4>

                  <div className="relative py-6 px-4 bg-[#08281B] border border-[#C5A059]/20 rounded-2xl space-y-5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="bg-[#D4AF37] text-black px-3 py-1 rounded-full shadow font-bold">جبل الصفا ⛰️</span>
                      <span className="bg-[#D4AF37] text-black px-3 py-1 rounded-full shadow font-bold">جبل المروة ⛰️</span>
                    </div>

                    <div className="relative w-full h-3 bg-[#051810] border border-[#C5A059]/30 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-[#D4AF37] via-[#FFF1C5] to-[#D4AF37] h-full transition-all duration-500"
                        style={{ width: `${(saiRound / 7) * 100}%` }}
                      ></div>
                    </div>

                    <div className="p-2.5 rounded-xl border border-[#C5A059]/30 bg-[#122A1F] text-xs text-center font-bold text-[#D4AF37]">
                      منطقة الميلين الأخضرين (يُسن للرجال الهرولة الخفيفة فيها)
                    </div>
                  </div>

                  <div className="bg-[#08281B] p-4 rounded-xl border border-[#C5A059]/30 flex items-center justify-between">
                    <div className="text-right">
                      <span className="text-xs text-[#A0C0B0] block">الشوط الحالي</span>
                      <span className="text-2xl font-extrabold text-[#D4AF37]">
                        الشوط {saiRound}{' '}
                        <span className="text-xs text-white font-normal block">
                          ({saiRound % 2 !== 0 ? 'من الصفا إلى المروة' : 'من المروة إلى الصفا'})
                        </span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSaiRound((r) => Math.max(1, r - 1))}
                        disabled={saiRound <= 1}
                        className="w-10 h-10 bg-[#051810] hover:bg-[#0E3A29] text-[#D4AF37] font-bold border border-[#C5A059]/30 rounded-xl disabled:opacity-40"
                      >
                        -
                      </button>
                      <button
                        onClick={() => setSaiRound((r) => Math.min(7, r + 1))}
                        disabled={saiRound >= 7}
                        className="w-12 h-10 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold rounded-xl shadow"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-[#051810] border border-[#C5A059]/30 rounded-2xl p-5 text-white shadow-xl space-y-4">
                  <h4 className="font-bold text-[#D4AF37] text-base border-b border-[#C5A059]/20 pb-2.5 font-display">
                    دعاء الصعود على الصفا والمروة والأذكار
                  </h4>

                  <div className="bg-[#08281B] border border-[#C5A059]/20 p-4 rounded-2xl space-y-3">
                    <span className="text-xs font-bold text-[#D4AF37]">عند الصعود على الصفا أول السعي:</span>
                    <p className="text-sm sm:text-base font-bold text-[#FFF1C5] leading-relaxed font-serif">
                      "إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ.. أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ"
                    </p>
                    <p className="text-xs text-[#A0C0B0] border-t border-[#C5A059]/10 pt-2">
                      ثم يستقبل القبلة ويكبر ثلاثاً ويقول: "لا إلَهَ إلاَّ اللهُ وَحْدَهُ لا شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.. لا إلَهَ إلاَّ اللهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الأحْزَابَ وَحْدَهُ".
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setUmrahStep(4)}
                  className="px-4 py-2 bg-[#051810] text-[#A0C0B0] hover:text-white rounded-xl border border-[#C5A059]/20 text-xs font-bold"
                >
                  السابق
                </button>
                <button
                  onClick={() => setUmrahStep(6)}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-xs rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2"
                >
                  <span>التالي: الحلق/التقصير والتحلل من العمرة</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 6: الحلق أو التقصير والتحلل الكامل */}
          {umrahStep === 6 && (
            <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                    6
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#D4AF37] text-lg font-display">الخطوة السادسة: الحلق أو التقصير والتحلل التام من العمرة</h3>
                    <p className="text-xs text-[#A0C0B0]">بذلك تتوج العمرة بالتحلل الكامل وتباح جميع محظورات الإحرام بحمد الله</p>
                  </div>
                </div>
                <span className="bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-xs px-3 py-1 rounded-full font-bold">
                  تمام العمرة والتحلل
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Men Haircut */}
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-[#D4AF37]" />
                    <span>للرجال: الحلق أو التقصير</span>
                  </h4>
                  <p className="text-[11px] text-[#E0E0E0]">
                    • **الحلق**: إزالة جميع شعر الرأس بالموس وهو الأفضل والمستحب لنيل دعوة النبي ﷺ (رحم الله المحلقين).
                  </p>
                  <p className="text-[11px] text-[#E0E0E0]">
                    • **التقصير**: تقصير شعر الرأس كله من جميع الجوانب بالتساوي.
                  </p>
                </div>

                {/* Women Haircut */}
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-[#D4AF37]" />
                    <span>للنساء: التقصير فقط</span>
                  </h4>
                  <p className="text-[11px] text-[#E0E0E0]">
                    • تقص المرأة من أطراف جميع ضفائر شعر رأسها قدر **أنملة** (حوالي 1.5 إلى 2 سم).
                  </p>
                  <p className="text-[11px] text-emerald-300 font-bold bg-emerald-950/60 p-2 rounded-xl border border-emerald-500/30">
                    ✓ بمجرد الحلق أو التقصير، تحل جميع محظورات الإحرام وتكتمل العمرة المبرورة بنجاح!
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-emerald-950 via-[#0E3D2A] to-emerald-950 border border-emerald-500/40 p-4 rounded-2xl text-center space-y-2">
                <p className="text-base font-extrabold text-[#FFF1C5] font-display">
                  🎉 تقبل الله عمرتكم وطاعتكم وغفر ذنوبكم!
                </p>
                <p className="text-xs text-emerald-200">
                  تم التحلل التام من العمرة بنجاح بفضل الله تعالى.
                </p>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setUmrahStep(5)}
                  className="px-4 py-2 bg-[#051810] text-[#A0C0B0] hover:text-white rounded-xl border border-[#C5A059]/20 text-xs font-bold"
                >
                  السابق
                </button>
                <button
                  onClick={() => setActiveMode('hajj')}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-xs rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2"
                >
                  <span>الانتقال لمناسك الحج</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. SECTION: ثانياً - الحج (HAJJ STEP BY STEP FROM NIYYAH TO TAHALLUL)     */}
      {/* ========================================================================= */}
      {activeMode === 'hajj' && (
        <div className="space-y-6">
          {/* Hajj Stages Stepper Bar */}
          <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-2xl p-3 shadow-xl overflow-x-auto no-scrollbar">
            <div className="flex items-center justify-between min-w-[700px] gap-2 text-xs">
              {[
                { id: 1, label: '1. النية والإحرام (8 ذو الحجة)', icon: '⛺' },
                { id: 2, label: '2. عرفة (9 ذو الحجة)', icon: '⛰️' },
                { id: 3, label: '3. مزدلفة (ليلة 10)', icon: '🌌' },
                { id: 4, label: '4. يوم النحر والتحلل (10)', icon: '🎯' },
                { id: 5, label: '5. أيام التشريق (11-13)', icon: '🧱' },
                { id: 6, label: '6. طواف الوداع والختام', icon: '🕋' },
              ].map((h) => (
                <button
                  key={h.id}
                  onClick={() => setHajjStage(h.id)}
                  className={`flex-1 py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 font-bold border ${
                    hajjStage === h.id
                      ? 'bg-[#D4AF37] text-black border-[#FFF1C5] shadow-lg font-extrabold'
                      : hajjStage > h.id
                      ? 'bg-[#0B2C1F] text-[#D4AF37] border-[#C5A059]/30'
                      : 'bg-[#051810] text-[#888888] border-[#C5A059]/10 hover:text-white'
                  }`}
                >
                  <span>{h.icon}</span>
                  <span className="whitespace-nowrap">{h.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* HAJJ STAGE 1: النية والإحرام بالحج (يوم التروية - 8 ذو الحجة) */}
          {hajjStage === 1 && (
            <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                    1
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#D4AF37] text-lg font-display">المرحلة الأولى: النية والإحرام بالحج (8 ذو الحجة - يوم التروية)</h3>
                    <p className="text-xs text-[#A0C0B0]">الإحرام بالحج صباح يوم 8 ذو الحجة من السكن بمكة المكرمة والتوجه إلى مشعر منى</p>
                  </div>
                </div>
                <span className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs px-3 py-1 rounded-full font-bold">
                  بداية أعمال الحج
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>نية الإحرام بالحج والتلبية</span>
                  </h4>
                  <div className="bg-[#08281B] p-3 rounded-xl border border-[#C5A059]/20 text-center space-y-2">
                    <p className="text-base font-bold text-[#FFF1C5] font-serif">
                      "لَبَّيْكَ اللَّهُمَّ حَجًّا"
                    </p>
                    <p className="text-xs text-[#A0C0B0]">
                      يحرم الحاج المتمتع من مكانه بمكة المكرمة ضحى يوم التروية (8 ذو الحجة) بالنية والتلبية.
                    </p>
                  </div>
                </div>

                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#D4AF37]" />
                    <span>أعمال يوم التروية بمشعر منى</span>
                  </h4>
                  <ul className="space-y-1.5 text-[#E0E0E0] text-[11px]">
                    <li>• التوجه إلى مشعر منى والمبيت بها ليلة 9 ذو الحجة.</li>
                    <li>• صلاة الظهر والعصر والمغرب والعشاء والفجر في منى **قصراً بلا جمع** (كل صلاة في وقتها ركعتين).</li>
                  </ul>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setHajjStage(2)}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-xs rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2"
                >
                  <span>التالي: الوقوف بعرفة (9 ذو الحجة)</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* HAJJ STAGE 2: الوقوف بعرفة (9 ذو الحجة - يوم عرفة العظيم) */}
          {hajjStage === 2 && (
            <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                    2
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#D4AF37] text-lg font-display">المرحلة الثانية: الوقوف بعرفة (9 ذو الحجة - ركن الحج الأعظم)</h3>
                    <p className="text-xs text-[#A0C0B0]">"الحَجُّ عَرَفَةُ".. التوجه لمشعر عرفة بعد شروق شمس يوم 9 ذو الحجة والتضرع بالدعاء حتى الغروب</p>
                  </div>
                </div>
                <span className="bg-[#D4AF37] text-black text-xs px-3 py-1 rounded-full font-extrabold shadow">
                  ركن الحج الأعظم
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Sun className="w-4 h-4 text-[#D4AF37]" />
                    <span>الصلاة والخطبة بمشعر نمرة وعرفة</span>
                  </h4>
                  <p className="text-[11px] text-[#E0E0E0]">
                    • صلاة الظهر والعصر في مسجد نمرة أو بمخيمات عرفة **جمع تقديم وقصراً** (ركعتين للظهر وركعتين للعصر بأذان وإقامتين) في وقت الظهر.
                  </p>
                </div>

                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <HeartHandshake className="w-4 h-4 text-[#D4AF37]" />
                    <span>خير الدعاء دعاء يوم عرفة</span>
                  </h4>
                  <div className="bg-[#08281B] p-3 rounded-xl border border-[#C5A059]/20 text-center">
                    <p className="text-[#FFF1C5] font-serif font-bold text-xs">
                      "خَيْرُ الدُّعَاءِ دُعَاءُ يَوْمِ عَرَفَةَ، وَخَيْرُ مَا قُلْتُ أَنَا وَالنَّبِيُّونَ مِنْ قَبْلِي: لا إلَهَ إلاَّ اللهُ وَحْدَهُ لا شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ"
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setHajjStage(1)}
                  className="px-4 py-2 bg-[#051810] text-[#A0C0B0] hover:text-white rounded-xl border border-[#C5A059]/20 text-xs font-bold"
                >
                  السابق
                </button>
                <button
                  onClick={() => setHajjStage(3)}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-xs rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2"
                >
                  <span>التالي: المبيت بمزدلفة (ليلة 10 ذو الحجة)</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* HAJJ STAGE 3: المبيت بمزدلفة والدفع إليها (ليلة 10 ذو الحجة) */}
          {hajjStage === 3 && (
            <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                    3
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#D4AF37] text-lg font-display">المرحلة الثالثة: الانصراف والمبيت بمزدلفة (ليلة 10 ذو الحجة)</h3>
                    <p className="text-xs text-[#A0C0B0]">الانصراف من عرفة بعد الغروب بفيض وسكينة إلى المشعر الحرام (مزدلفة)</p>
                  </div>
                </div>
                <span className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs px-3 py-1 rounded-full font-bold">
                  واجب من واجبات الحج
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Moon className="w-4 h-4 text-[#D4AF37]" />
                    <span>صلاة المغرب والعشاء بمزدلفة</span>
                  </h4>
                  <p className="text-[11px] text-[#E0E0E0]">
                    • فور الوصول لمزدلفة يصلي الحاج المغرب (3 ركعات) والعشاء (ركعتين) **جمع تأخير وقصراً** بأذان واحد وإقامتين قبل حط الرحال.
                  </p>
                </div>

                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>جمع حصى الجمار والمبيت</span>
                  </h4>
                  <p className="text-[11px] text-[#E0E0E0]">
                    • يجمع الحاج 7 حصيات لجمرة العقبة يوم النحر (أو 49 حصية لأيام التشريق كلها).
                  </p>
                  <p className="text-[11px] text-[#E0E0E0]">
                    • المبيت بمزدلفة حتى صلاة الفجر والدعاء عند المشعر الحرام (ويرخص للضعفاء والنساء الدفع بعد منتصف الليل).
                  </p>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setHajjStage(2)}
                  className="px-4 py-2 bg-[#051810] text-[#A0C0B0] hover:text-white rounded-xl border border-[#C5A059]/20 text-xs font-bold"
                >
                  السابق
                </button>
                <button
                  onClick={() => setHajjStage(4)}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-xs rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2"
                >
                  <span>التالي: يوم النحر والتحلل (10 ذو الحجة)</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* HAJJ STAGE 4: أعمال يوم النحر (10 ذو الحجة - يوم عيد الأضحى) والتحلل */}
          {hajjStage === 4 && (
            <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                    4
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#D4AF37] text-lg font-display">المرحلة الرابعة: أعمال يوم النحر (10 ذو الحجة) والتحلل الأصغر والأكبر</h3>
                    <p className="text-xs text-[#A0C0B0]">أعظم أيام الحج: رمي جمرة العقبة، ذبح الهدي، الحلق/التقصير (التحلل الأصغر)، طواف الإفاضة والسعي (التحلل الأكبر)</p>
                  </div>
                </div>
                <span className="bg-[#D4AF37] text-black text-xs px-3 py-1 rounded-full font-extrabold shadow">
                  يوم العيد الأكبر
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* 1. الرمي والهدي */}
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#D4AF37]" />
                    <span>1. رمي جمرة العقبة الكبرى وذبح الهدي</span>
                  </h4>
                  <ul className="space-y-1.5 text-[#E0E0E0] text-[11px]">
                    <li>• **رمي جمرة العقبة**: رمي الجمرة الكبرى بـ 7 حصيات متتالية مع التكبير عند كل حصاة (الله أكبر).</li>
                    <li>• **ذبح الهدي**: ذبح الهدي للمتمتع والقارن بمشعر منى أو توكيل الهدي.</li>
                  </ul>
                </div>

                {/* 2. الحلق والتحلل الأول */}
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-[#D4AF37]" />
                    <span>2. الحلق/التقصير ← التحلل الأول (الأصغر)</span>
                  </h4>
                  <p className="text-[11px] text-[#E0E0E0]">
                    • يحلق الرجل رأسه أو يقصر، وتقص المرأة قدر أنملة.
                  </p>
                  <div className="bg-emerald-950/80 p-2.5 rounded-xl border border-emerald-500/40 text-emerald-200 font-bold text-[11px]">
                    ✓ **التحلل الأصغر**: يُحل للحاج كل شيء حرم عليه بالإحرام (كالملابس والطيب) عدا النساء.
                  </div>
                </div>

                {/* 3. طواف الإفاضة والتحلل الأكبر */}
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3 md:col-span-2">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Landmark className="w-4 h-4 text-[#D4AF37]" />
                    <span>3. طواف الإفاضة والسعي بالحرم ← التحلل الثاني (الأكبر)</span>
                  </h4>
                  <p className="text-[11px] text-[#E0E0E0]">
                    • التوجه للحرم المكي وأداء **طواف الإفاضة** (7 أشواط) و**سعي الحج** (7 أشواط بين الصفا والمروة).
                  </p>
                  <div className="bg-[#08281B] p-2.5 rounded-xl border border-[#C5A059]/40 text-[#FFF1C5] font-bold text-xs">
                    🎉 **التحلل الأكبر**: بعد طواف الإفاضة والسعي، يكتمل التحلل الثاني وتُحل جميع محظورات الإحرام بلا استثناء.
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setHajjStage(3)}
                  className="px-4 py-2 bg-[#051810] text-[#A0C0B0] hover:text-white rounded-xl border border-[#C5A059]/20 text-xs font-bold"
                >
                  السابق
                </button>
                <button
                  onClick={() => setHajjStage(5)}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-xs rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2"
                >
                  <span>التالي: أيام التشريق بمنى (11-13)</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* HAJJ STAGE 5: أيام التشريق (11 و 12 و 13 ذو الحجة) والمبيت بمنى */}
          {hajjStage === 5 && (
            <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                    5
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#D4AF37] text-lg font-display">المرحلة الخامسة: أيام التشريق (11 و 12 و 13 ذو الحجة) بمنى</h3>
                    <p className="text-xs text-[#A0C0B0]">المبيت بمنى ورمي الجمار الثلاث (الصغرى، الوسطى، جمرة العقبة الكبرى) كل يوم بعد الزوال</p>
                  </div>
                </div>
                <span className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs px-3 py-1 rounded-full font-bold">
                  رمي الجمار الثلاث
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#D4AF37]" />
                    <span>ترتيب رمي الجمار الثلاث (21 حصية يومياً)</span>
                  </h4>
                  <ul className="space-y-1.5 text-[#E0E0E0] text-[11px]">
                    <li>1. **الجمرة الصغرى**: رمي 7 حصيات متتالية مع التكبير والدعاء بعدها.</li>
                    <li>2. **الجمرة الوسطى**: رمي 7 حصيات متتالية مع التكبير والدعاء بعدها.</li>
                    <li>3. **جمرة العقبة الكبرى**: رمي 7 حصيات متتالية مع التكبير بدون وقف للدعاء.</li>
                  </ul>
                </div>

                <div className="bg-[#051810] border border-[#C5A059]/30 p-4 rounded-2xl space-y-3">
                  <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#D4AF37]" />
                    <span>التعجل أو التأخر</span>
                  </h4>
                  <p className="text-[11px] text-[#E0E0E0]">
                    • **التعجل (12 ذو الحجة)**: يجوز للمتعجل المغادرة بعد الرمي يوم 12 وقبل غروب الشمس.
                  </p>
                  <p className="text-[11px] text-[#E0E0E0]">
                    • **التأخر (13 ذو الحجة)**: المبيت ليلة 13 والرمي يوم 13 وهو الأفضل والأعظم أجراً.
                  </p>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setHajjStage(4)}
                  className="px-4 py-2 bg-[#051810] text-[#A0C0B0] hover:text-white rounded-xl border border-[#C5A059]/20 text-xs font-bold"
                >
                  السابق
                </button>
                <button
                  onClick={() => setHajjStage(6)}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-xs rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2"
                >
                  <span>التالي: طواف الوداع والختام</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* HAJJ STAGE 6: طواف الوداع واكتمال الحج المبرور */}
          {hajjStage === 6 && (
            <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-lg">
                    6
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#D4AF37] text-lg font-display">المرحلة السادسة: طواف الوداع وختام مناسك الحج المبرور</h3>
                    <p className="text-xs text-[#A0C0B0]">آخر عهد بالبيت الحرام قبل مغادرة مكة المكرمة مباشرة</p>
                  </div>
                </div>
                <span className="bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-xs px-3 py-1 rounded-full font-bold">
                  تمام الحج المبرور
                </span>
              </div>

              <div className="bg-[#051810] border border-[#C5A059]/30 p-5 rounded-2xl space-y-3 text-xs">
                <h4 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-[#D4AF37]" />
                  <span>أحكام طواف الوداع</span>
                </h4>
                <p className="text-[11px] text-[#E0E0E0] leading-relaxed">
                  • طواف الوداع واجب على كل حاج عند مغادرة مكة المكرمة (يطوف 7 أشواط حول الكعبة الشريفة) ليكون آخر عهده بالبيت الحرام كما قال ﷺ: "لا يَنْفِرَنَّ أَحَدٌ حَتَّى يَكُونَ آخِرُ عَهْدِهِ بالبَيْتِ".
                </p>
                <p className="text-[11px] text-[#A0C0B0]">
                  • تُعفى الحائض والنفساء من طواف الوداع ولا شيء عليهما.
                </p>
              </div>

              <div className="bg-gradient-to-r from-emerald-950 via-[#0E3D2A] to-emerald-950 border border-emerald-500/40 p-5 rounded-2xl text-center space-y-2 shadow-xl">
                <p className="text-lg font-extrabold text-[#FFF1C5] font-display">
                  🎉 حج مبرور وذنب مغفور وسعي مشكور بإذن الله تعالى!
                </p>
                <p className="text-xs text-emerald-200 max-w-xl mx-auto">
                  هنيئاً لكم إتمام مناسك الحج، نسأل الله جل وعلا أن يتقبل منكم صالح الأعمال وأن يعيدكم إلى أهلكم سالمين غانمين.
                </p>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setHajjStage(5)}
                  className="px-4 py-2 bg-[#051810] text-[#A0C0B0] hover:text-white rounded-xl border border-[#C5A059]/20 text-xs font-bold"
                >
                  السابق
                </button>
                <button
                  onClick={() => setActiveMode('umrah')}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-xs rounded-xl shadow-lg hover:scale-105 transition flex items-center gap-2"
                >
                  <span>استعراض مناسك العمرة</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. SECTION: المرشد الفقهي ومحظورات الإحرام (FIQH CHECKER)               */}
      {/* ========================================================================= */}
      {activeMode === 'fiqh' && (
        <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white shadow-2xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A059]/20 pb-4">
            <div>
              <h3 className="font-bold text-[#D4AF37] text-lg flex items-center gap-2 font-display">
                <BookOpen className="w-5 h-5 text-[#D4AF37]" />
                <span>المرشد الفقهي ومحظورات الإحرام</span>
              </h3>
              <p className="text-xs text-[#A0C0B0]">
                اختر المذهب الفقهي المتبع لتستعرض الفتوى الشرعية المعتمدة والتفصيل الفقهي والفدية.
              </p>
            </div>

            {/* Madhhab Selector Pills */}
            <div className="flex items-center gap-1.5 bg-[#051810] p-1.5 rounded-2xl border border-[#C5A059]/30 text-xs">
              {(['general', 'hanafi', 'shafi', 'maliki', 'hanbali'] as Madhhab[]).map((m) => (
                <button
                  key={m}
                  onClick={() => onSelectMadhhab(m)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition ${
                    selectedMadhhab === m
                      ? 'bg-[#D4AF37] text-black shadow-lg font-extrabold'
                      : 'text-[#A0C0B0] hover:text-white hover:bg-[#0B2C1F]'
                  }`}
                >
                  {m === 'general' ? 'الجمهور' : m === 'hanafi' ? 'الحنفي' : m === 'shafi' ? 'الشافعي' : m === 'maliki' ? 'المالكي' : 'الحنبلي'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-5 space-y-2">
              <span className="text-xs font-bold text-[#D4AF37] block mb-1">اختر المسألة أو المحظور الفقهي:</span>
              {FIQH_ISSUES.map((issue) => (
                <button
                  key={issue.id}
                  onClick={() => setSelectedIssueId(issue.id)}
                  className={`w-full text-right p-3 rounded-xl border text-xs transition flex items-center justify-between ${
                    selectedIssueId === issue.id
                      ? 'bg-[#0E3A29] border-[#D4AF37] text-[#FFF1C5] font-bold shadow-lg'
                      : 'bg-[#051810] border-[#C5A059]/20 text-[#A0C0B0] hover:border-[#C5A059]/40'
                  }`}
                >
                  <span>{isRtl ? issue.titleAr : issue.titleEn}</span>
                  <span className="text-[#D4AF37]">←</span>
                </button>
              ))}
            </div>

            <div className="md:col-span-7 bg-[#051810] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 shadow-xl">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#D4AF37]/20 text-[#D4AF37] px-2.5 py-1 rounded-full border border-[#D4AF37]/40">
                  المذهب المختار: {selectedMadhhab === 'general' ? 'الجمهور' : selectedMadhhab}
                </span>
                <h4 className="font-bold text-white text-lg mt-2 font-display">{selectedIssue.titleAr}</h4>
                <p className="text-xs text-[#A0C0B0] mt-1">{selectedIssue.descriptionAr}</p>
              </div>

              <div className="bg-[#08281B] border border-[#C5A059]/30 p-4 rounded-xl space-y-2">
                <span className="text-xs font-bold text-[#D4AF37] block">الحكم الشرعي المعتمد:</span>
                <p className="text-sm font-semibold text-[#FFF1C5] leading-relaxed">
                  {selectedIssue.rulingAr[selectedMadhhab] || selectedIssue.rulingAr['general']}
                </p>
              </div>

              <div className="bg-[#122A1F] border border-amber-500/30 p-4 rounded-xl space-y-1 text-xs">
                <span className="font-bold text-amber-300 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  <span>الفدية / ما يلزم المحرم عند ارتكاب المحظور:</span>
                </span>
                <p className="text-[#E0E0E0] leading-relaxed">{selectedIssue.fidyaRequirementAr}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. SECTION: نظام جدولة تنبيهات المناسك الجغرافية (LOCATION SCHEDULER)   */}
      {/* ========================================================================= */}
      {activeMode === 'scheduler' && (
        <div className="space-y-6">
          {/* Top Panel: GPS Detection & Location Simulation in Makkah */}
          <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-3xl p-6 text-white shadow-2xl space-y-5">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#C5A059]/20 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <Radio className="w-3 h-3 text-amber-400 animate-pulse" />
                    <span>موقع الجغرافيا والحدود الشرعية بمكة</span>
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-[#D4AF37] font-display flex items-center gap-2">
                  <BellRing className="w-5 h-5 text-[#D4AF37]" />
                  <span>جدولة تنبيهات المناسك الجغرافية</span>
                </h3>
                <p className="text-xs text-[#A0C0B0] mt-1">
                  نظام ذكي يُفَعِّل التنبيهات الصوتية والدعاء المأثور تلقائياً فور دخول النطاق الجغرافي للمشاعر والمواقيت الشريفة بمكة المكرمة.
                </p>
              </div>

              {/* GPS Location Actions */}
              <div className="flex items-center gap-2 w-full md:w-auto">
                <button
                  onClick={handleGetCurrentGps}
                  disabled={isLocating}
                  className="flex-1 md:flex-none px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-extrabold text-xs rounded-xl shadow-lg transition flex items-center justify-center gap-2 border border-emerald-400/30"
                >
                  <Crosshair className={`w-4 h-4 ${isLocating ? 'animate-spin' : ''}`} />
                  <span>{isLocating ? 'جاري التحديد...' : 'تحديد موقعي GPS المباشر'}</span>
                </button>

                <button
                  onClick={() => setShowAddAlertModal(true)}
                  className="px-4 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:brightness-110 text-black font-extrabold text-xs rounded-xl shadow-lg transition flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>تنبيه مخصص</span>
                </button>
              </div>
            </div>

            {/* Active User Location Banner & Preset Simulator Buttons */}
            <div className="bg-[#051810] border border-[#C5A059]/20 rounded-2xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-[#FFF1C5]">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="font-bold">الموقع الحالي المحاكى/الفعلي:</span>
                  <span className="bg-[#0E3D2A] text-[#D4AF37] font-extrabold px-3 py-1 rounded-xl border border-[#D4AF37]/30">
                    {activeLocationName}
                  </span>
                  <span className="text-[10px] text-[#A0C0B0] dir-ltr font-mono">
                    ({userCoords.lat.toFixed(4)}, {userCoords.lng.toFixed(4)})
                  </span>
                </div>

                <div className="text-[11px] text-[#A0C0B0] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>تنبيهات جغرافية نشطة: {ritualAlerts.filter((a) => a.isEnabled).length} من {ritualAlerts.length}</span>
                </div>
              </div>

              {/* Makkah Simulator Chips */}
              <div>
                <span className="text-[11px] font-bold text-[#D4AF37] block mb-2">
                  اختبر النطاق الجغرافي بالضغط على أحد المشاعر المقدسة بمكة:
                </span>
                <div className="flex flex-wrap gap-2 text-xs">
                  <button
                    onClick={() => handleSimulateLocation(21.4225, 39.8262, 'الحرم المكي - الكعبة المشرفة')}
                    className="px-3 py-1.5 rounded-xl bg-[#08281B] hover:bg-[#0E3D2A] text-[#FFF1C5] border border-[#C5A059]/30 font-bold transition flex items-center gap-1.5"
                  >
                    <span>🕋 الحرم المكي</span>
                  </button>

                  <button
                    onClick={() => handleSimulateLocation(21.4647, 39.8080, 'مسجد عائشة - ميقات التنعيم')}
                    className="px-3 py-1.5 rounded-xl bg-[#08281B] hover:bg-[#0E3D2A] text-[#FFF1C5] border border-[#C5A059]/30 font-bold transition flex items-center gap-1.5"
                  >
                    <span>🕌 ميقات التنعيم</span>
                  </button>

                  <button
                    onClick={() => handleSimulateLocation(21.4133, 39.8933, 'مشعر منى - مخيمات ضيوف الرحمن')}
                    className="px-3 py-1.5 rounded-xl bg-[#08281B] hover:bg-[#0E3D2A] text-[#FFF1C5] border border-[#C5A059]/30 font-bold transition flex items-center gap-1.5"
                  >
                    <span>⛺ مشعر منى</span>
                  </button>

                  <button
                    onClick={() => handleSimulateLocation(21.3549, 39.9841, 'مشعر عرفات - جبل الرحمة')}
                    className="px-3 py-1.5 rounded-xl bg-[#08281B] hover:bg-[#0E3D2A] text-[#FFF1C5] border border-[#C5A059]/30 font-bold transition flex items-center gap-1.5"
                  >
                    <span>⛰️ مشعر عرفات</span>
                  </button>

                  <button
                    onClick={() => handleSimulateLocation(21.3891, 39.9142, 'مشعر مزدلفة')}
                    className="px-3 py-1.5 rounded-xl bg-[#08281B] hover:bg-[#0E3D2A] text-[#FFF1C5] border border-[#C5A059]/30 font-bold transition flex items-center gap-1.5"
                  >
                    <span>🌌 مشعر مزدلفة</span>
                  </button>

                  <button
                    onClick={() => handleSimulateLocation(21.4280, 39.8300, 'فندق الإقامة بمكة المكرمة')}
                    className="px-3 py-1.5 rounded-xl bg-[#08281B] hover:bg-[#0E3D2A] text-[#FFF1C5] border border-[#C5A059]/30 font-bold transition flex items-center gap-1.5"
                  >
                    <span>🏢 فندق الإقامة</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Bar & List Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#0A2218] border border-[#C5A059]/20 rounded-2xl p-3 shadow-lg">
            {/* Ritual Category Filters */}
            <div className="flex items-center gap-1 bg-[#051810] p-1 rounded-xl border border-[#C5A059]/30 text-xs w-full sm:w-auto">
              <button
                onClick={() => setAlertFilter('all')}
                className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-bold transition ${
                  alertFilter === 'all'
                    ? 'bg-[#D4AF37] text-black font-extrabold shadow'
                    : 'text-[#A0C0B0] hover:text-white'
                }`}
              >
                الكل ({ritualAlerts.length})
              </button>

              <button
                onClick={() => setAlertFilter('umrah')}
                className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-bold transition ${
                  alertFilter === 'umrah'
                    ? 'bg-[#D4AF37] text-black font-extrabold shadow'
                    : 'text-[#A0C0B0] hover:text-white'
                }`}
              >
                🌙 العمرة
              </button>

              <button
                onClick={() => setAlertFilter('hajj')}
                className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-bold transition ${
                  alertFilter === 'hajj'
                    ? 'bg-[#D4AF37] text-black font-extrabold shadow'
                    : 'text-[#A0C0B0] hover:text-white'
                }`}
              >
                🕋 الحج
              </button>

              <button
                onClick={() => setAlertFilter('prayer')}
                className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-bold transition ${
                  alertFilter === 'prayer'
                    ? 'bg-[#D4AF37] text-black font-extrabold shadow'
                    : 'text-[#A0C0B0] hover:text-white'
                }`}
              >
                🤲 الصلوات والمشاعر
              </button>
            </div>

            <button
              onClick={handleResetAlerts}
              className="text-xs text-[#A0C0B0] hover:text-[#D4AF37] underline transition self-end sm:self-center"
            >
              استعادة التنبيهات الافتراضية
            </button>
          </div>

          {/* Cards List of Scheduled Location Alerts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ritualAlerts
              .filter((alert) => (alertFilter === 'all' ? true : alert.ritualType === alertFilter))
              .map((alert) => {
                const distanceMeters = getDistanceMeters(
                  userCoords.lat,
                  userCoords.lng,
                  alert.latitude,
                  alert.longitude
                );
                const isWithinGeofence = distanceMeters <= alert.radiusMeters;

                return (
                  <div
                    key={alert.id}
                    className={`bg-[#0A2218] border rounded-2xl p-5 shadow-xl space-y-3 transition relative overflow-hidden ${
                      isWithinGeofence && alert.isEnabled
                        ? 'border-emerald-400/80 bg-gradient-to-b from-[#0E3D2A] to-[#0A2218] ring-2 ring-emerald-400/30'
                        : alert.isEnabled
                        ? 'border-[#C5A059]/40 hover:border-[#D4AF37]/60'
                        : 'border-gray-800 opacity-60'
                    }`}
                  >
                    {/* Top Header: Title & Enable Toggle */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                              alert.ritualType === 'umrah'
                                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                : alert.ritualType === 'hajj'
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                : 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                            }`}
                          >
                            {alert.ritualType === 'umrah' ? '🌙 مناسك العمرة' : alert.ritualType === 'hajj' ? '🕋 مناسك الحج' : '🤲 صلاة ومشاعر'}
                          </span>

                          <span className="text-[10px] text-[#A0C0B0] flex items-center gap-1 dir-ltr">
                            <Clock className="w-3 h-3 text-amber-400" />
                            <span>{alert.scheduledTime}</span>
                          </span>
                        </div>

                        <h4 className="font-extrabold text-white text-base font-display">
                          {isRtl ? alert.titleAr : alert.titleEn}
                        </h4>
                      </div>

                      {/* Enable/Disable Toggle */}
                      <button
                        onClick={() => handleToggleAlert(alert.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
                          alert.isEnabled
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : 'bg-gray-800/80 text-gray-400 border-gray-700'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${alert.isEnabled ? 'bg-emerald-400 animate-pulse' : 'bg-gray-500'}`} />
                        <span>{alert.isEnabled ? 'مُفَعَّل' : 'معطل'}</span>
                      </button>
                    </div>

                    {/* Target Holy Location & Geofence Status */}
                    <div className="bg-[#051810] border border-[#C5A059]/20 p-3 rounded-xl space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[#FFF1C5]">
                          <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                          <span className="font-bold">{isRtl ? alert.locationNameAr : alert.locationNameEn}</span>
                        </div>

                        {/* Distance Badge */}
                        <div
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold flex items-center gap-1 ${
                            isWithinGeofence
                              ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-400/50 animate-pulse'
                              : 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          <Navigation className="w-3 h-3" />
                          <span>
                            {isWithinGeofence
                              ? 'داخل النطاق الجغرافي!'
                              : `يبعد ${(distanceMeters / 1000).toFixed(2)} كم`}
                          </span>
                        </div>
                      </div>

                      <div className="text-[11px] text-[#A0C0B0] flex items-center justify-between">
                        <span>قطر نطاق التنبيه: {alert.radiusMeters} متر</span>
                        <span>جدول التكرار: {alert.scheduledDays || alert.repeatType}</span>
                      </div>
                    </div>

                    {/* Notes & Instructions */}
                    <p className="text-xs text-[#E0E0E0] leading-relaxed">
                      {isRtl ? alert.notesAr : alert.notesEn}
                    </p>

                    {/* Dua Text Preview if available */}
                    {alert.duaToReciteAr && (
                      <div className="bg-[#08281B] border border-[#D4AF37]/30 p-2.5 rounded-xl text-center">
                        <span className="text-[10px] font-bold text-[#D4AF37] block mb-0.5">الدعاء المأثور بالموقع:</span>
                        <p className="text-xs font-semibold text-[#FFF1C5] font-serif leading-relaxed">
                          « {alert.duaToReciteAr} »
                        </p>
                      </div>
                    )}

                    {/* Action Bar */}
                    <div className="flex items-center justify-between pt-2 border-t border-[#C5A059]/15 text-xs">
                      <button
                        onClick={() => setActiveAlertTrigger(alert)}
                        className="px-3.5 py-1.5 bg-[#08281B] hover:bg-[#0E3D2A] text-[#D4AF37] border border-[#D4AF37]/40 rounded-xl font-bold transition flex items-center gap-1.5"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>اختبار التنبيه الصوتي والمرئي</span>
                      </button>

                      {alert.id.startsWith('custom-') && (
                        <button
                          onClick={() => handleDeleteAlert(alert.id)}
                          className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition"
                          title="حذف التنبيه المخصص"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TRIGGERED / TEST ALERT POPUP MODAL                                       */}
      {/* ========================================================================= */}
      {activeAlertTrigger && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-gradient-to-b from-[#0E3D2A] via-[#0A2218] to-[#051810] border-2 border-[#D4AF37] rounded-3xl max-w-lg w-full p-6 text-white shadow-2xl space-y-5 relative overflow-hidden animate-scaleUp">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#D4AF37]/20 rounded-full blur-3xl pointer-events-none"></div>

            <button
              onClick={() => setActiveAlertTrigger(null)}
              className="absolute top-4 left-4 p-2 text-[#A0C0B0] hover:text-white rounded-full bg-black/30 transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header Icon & Sound Wave */}
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-[#D4AF37]/20 border-2 border-[#D4AF37] rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
                <BellRing className="w-8 h-8 text-[#D4AF37]" />
              </div>
              <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 px-3 py-1 rounded-full font-bold inline-block">
                🔔 تنبيه منسك جغرافي مباشر
              </span>
              <h3 className="text-xl font-extrabold text-[#D4AF37] font-display">
                {isRtl ? activeAlertTrigger.titleAr : activeAlertTrigger.titleEn}
              </h3>
              <p className="text-xs text-[#A0C0B0] flex items-center justify-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{isRtl ? activeAlertTrigger.locationNameAr : activeAlertTrigger.locationNameEn}</span>
              </p>
            </div>

            {/* Dua Box */}
            {activeAlertTrigger.duaToReciteAr && (
              <div className="bg-[#051810] border border-[#C5A059]/40 p-4 rounded-2xl text-center space-y-1 shadow-inner">
                <span className="text-xs font-bold text-[#D4AF37] block">الدعاء والذكر المستحب المأثور:</span>
                <p className="text-base font-bold text-[#FFF1C5] font-serif leading-relaxed">
                  « {activeAlertTrigger.duaToReciteAr} »
                </p>
              </div>
            )}

            {/* Instruction */}
            <div className="bg-[#08281B] border border-emerald-500/30 p-3.5 rounded-xl text-xs space-y-1">
              <span className="font-bold text-emerald-300 block">إرشادات أداء المنسك:</span>
              <p className="text-[#E0E0E0] leading-relaxed">
                {isRtl ? activeAlertTrigger.notesAr : activeAlertTrigger.notesEn}
              </p>
            </div>

            <button
              onClick={() => setActiveAlertTrigger(null)}
              className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold text-sm rounded-xl shadow-xl hover:brightness-110 transition flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5 text-black" />
              <span>تم الاطلاع وأداء المنسك بحمد الله</span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADD CUSTOM LOCATION ALERT                                         */}
      {/* ========================================================================= */}
      {showAddAlertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0A2218] border border-[#C5A059]/40 rounded-3xl max-w-lg w-full p-6 text-white shadow-2xl space-y-4 relative">
            <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
              <h3 className="text-lg font-bold text-[#D4AF37] font-display flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#D4AF37]" />
                <span>إضافة تنبيه جغرافي للمناسك</span>
              </h3>
              <button
                onClick={() => setShowAddAlertModal(false)}
                className="text-[#A0C0B0] hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCustomAlert} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#D4AF37] font-bold mb-1">عنوان التنبيه أو المنسك:</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: تنبيه الانتهاء من السعي والتحلل"
                  value={newAlertTitle}
                  onChange={(e) => setNewAlertTitle(e.target.value)}
                  className="w-full bg-[#051810] border border-[#C5A059]/30 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#D4AF37] font-bold mb-1">نوع المنسك:</label>
                  <select
                    value={newAlertRitualType}
                    onChange={(e) => setNewAlertRitualType(e.target.value as any)}
                    className="w-full bg-[#051810] border border-[#C5A059]/30 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="umrah">🌙 العمرة</option>
                    <option value="hajj">🕋 الحج</option>
                    <option value="prayer">🤲 صلاة/مشاعر</option>
                    <option value="general">عام</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#D4AF37] font-bold mb-1">الوقت المجدول:</label>
                  <input
                    type="time"
                    value={newAlertTime}
                    onChange={(e) => setNewAlertTime(e.target.value)}
                    className="w-full bg-[#051810] border border-[#C5A059]/30 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#D4AF37] font-bold mb-1">اسم الموقع في مكة المكرمة:</label>
                <input
                  type="text"
                  placeholder="مثال: صحن المطاف أو فندق أجياد"
                  value={newAlertLocationName}
                  onChange={(e) => setNewAlertLocationName(e.target.value)}
                  className="w-full bg-[#051810] border border-[#C5A059]/30 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#D4AF37] font-bold mb-1">نطاق التنبيه (متر):</label>
                  <select
                    value={newAlertRadius}
                    onChange={(e) => setNewAlertRadius(Number(e.target.value))}
                    className="w-full bg-[#051810] border border-[#C5A059]/30 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value={200}>200 متر (قريب جداً)</option>
                    <option value={500}>500 متر (النطاق القياسي)</option>
                    <option value={1000}>1000 متر (1 كم)</option>
                    <option value={2000}>2000 متر (2 كم)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#D4AF37] font-bold mb-1">الموقع المقترح:</label>
                  <select
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === 'haram') {
                        setNewAlertLat(21.4225);
                        setNewAlertLng(39.8262);
                      } else if (val === 'tanim') {
                        setNewAlertLat(21.4647);
                        setNewAlertLng(39.8080);
                      } else if (val === 'mina') {
                        setNewAlertLat(21.4133);
                        setNewAlertLng(39.8933);
                      } else if (val === 'arafat') {
                        setNewAlertLat(21.3549);
                        setNewAlertLng(39.9841);
                      }
                    }}
                    className="w-full bg-[#051810] border border-[#C5A059]/30 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="haram">🕋 الحرم المكي</option>
                    <option value="tanim">🕌 ميقات التنعيم</option>
                    <option value="mina">⛺ مشعر منى</option>
                    <option value="arafat">⛰️ مشعر عرفات</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#D4AF37] font-bold mb-1">الدعاء المأثور (اختياري):</label>
                <input
                  type="text"
                  placeholder="مثال: اللهم اجعله حجا مبرورا وذنبا مغفورا"
                  value={newAlertDua}
                  onChange={(e) => setNewAlertDua(e.target.value)}
                  className="w-full bg-[#051810] border border-[#C5A059]/30 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-[#D4AF37] font-bold mb-1">ملاحظات وإرشادات المنسك:</label>
                <textarea
                  rows={2}
                  placeholder="ملاحظات تفصيلية تظهر عند الوصول لهذا الموقع..."
                  value={newAlertNotes}
                  onChange={(e) => setNewAlertNotes(e.target.value)}
                  className="w-full bg-[#051810] border border-[#C5A059]/30 rounded-xl p-2.5 text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddAlertModal(false)}
                  className="px-4 py-2 bg-gray-800 text-gray-300 rounded-xl font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold rounded-xl shadow-lg hover:scale-105 transition"
                >
                  حفظ التنبيه
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
