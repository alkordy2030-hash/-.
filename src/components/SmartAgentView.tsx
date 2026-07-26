import React, { useState } from 'react';
import { LanguageCode, PilgrimProfile } from '../types';
import { PILGRIM_CURRENCIES } from '../data/currencies';
import {
  Sparkles,
  Plane,
  Hotel,
  Compass,
  Building2,
  Calendar,
  MapPin,
  CheckCircle2,
  Calculator,
  Luggage,
  Clock,
  Bus,
  Car,
  Star,
  Check,
  ShieldCheck,
  Utensils,
  ShoppingBag,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Coins,
  FileText,
  Bookmark,
  Share2
} from 'lucide-react';

interface SmartAgentViewProps {
  currentLang: LanguageCode;
  profile: PilgrimProfile;
  onUpdateProfile?: (updates: Partial<PilgrimProfile>) => void;
}

export const SmartAgentView: React.FC<SmartAgentViewProps> = ({
  currentLang,
  profile,
  onUpdateProfile,
}) => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  // --- SECTION 1: Package Design State ---
  const [packageType, setPackageType] = useState<'umrah_standard' | 'umrah_ramadan' | 'umrah_transit' | 'hajj_family' | 'vip_custom'>('umrah_standard');
  const [totalDays, setTotalDays] = useState<number>(10);
  const [makkahDays, setMakkahDays] = useState<number>(6);
  const [madinahDays, setMadinahDays] = useState<number>(4);
  const [passengersCount, setPassengersCount] = useState<number>(profile.familySize || 2);
  const [packageTier, setPackageTier] = useState<'economy' | 'moderate' | 'vip'>('moderate');
  const [originCountry, setOriginCountry] = useState<string>(profile.country || 'مصر');

  // --- SECTION 2: Flight Booking State ---
  const [airline, setAirline] = useState<string>('saudia');
  const [flightClass, setFlightClass] = useState<'economy' | 'business' | 'first'>('economy');
  const [flightType, setFlightType] = useState<'direct' | 'transit'>('direct');
  const [departureCity, setDepartureCity] = useState<string>('القاهرة (CAI)');
  const [arrivalAirport, setArrivalAirport] = useState<'JED' | 'MED'>('JED');
  const [selectedFlightPriceSAR, setSelectedFlightPriceSAR] = useState<number>(1850);

  // --- SECTION 3: Hotel Booking State ---
  const [makkahHotelTier, setMakkahHotelTier] = useState<'close_5star' | 'courtyard_4star' | 'budget_shuttle'>('close_5star');
  const [makkahView, setMakkahView] = useState<'kaaba' | 'haram' | 'city'>('haram');
  const [selectedMakkahHotelName, setSelectedMakkahHotelName] = useState<string>('فندق فيرمونت برج الساعة - مكة');
  const [makkahHotelPriceNightSAR, setMakkahHotelPriceNightSAR] = useState<number>(850);

  const [madinahHotelTier, setMadinahHotelTier] = useState<'central_5star' | 'central_4star' | 'budget'>('central_5star');
  const [selectedMadinahHotelName, setSelectedMadinahHotelName] = useState<string>('فندق دار التقوى - المدينة');
  const [madinahHotelPriceNightSAR, setMadinahHotelPriceNightSAR] = useState<number>(600);

  // --- SECTION 4: Stay & Accommodation Style State ---
  const [stayStyle, setStayStyle] = useState<'luxury_suite' | 'family_apartment' | 'shuttle_hotel' | 'shared_room'>('luxury_suite');
  const [mealPlan, setMealPlan] = useState<'breakfast' | 'half_board' | 'full_board' | 'none'>('half_board');
  const [specialServices, setSpecialServices] = useState<string[]>([
    'توصيل حقائب مجاني',
    'استقبال خاص بالمطار',
    'حافلات الحرم على مدار الساعة',
  ]);

  // --- SECTION 5: Tourism, Sightseeing & Leisure Options State ---
  const [selectedMazarat, setSelectedMazarat] = useState<string[]>([
    'جولة مزارات مكة (جبل ثور، غار حراء، المشاعر)',
    'جولة مزارات المدينة (مسجد قبا، جبل أحد، المصحف)',
    'قطار الحرمين السريع VIP (مكة - المدينة)',
  ]);
  const [selectedLeisure, setSelectedLeisure] = useState<string[]>([
    'جولة تسوق ومأكولات حجازية شعبية',
    'زيارة متحف السلام والتاريخ الإسلامي بالمدنية',
  ]);

  // Pricing calculations
  const totalFlightsSAR = selectedFlightPriceSAR * passengersCount;
  const totalMakkahHotelSAR = makkahHotelPriceNightSAR * makkahDays;
  const totalMadinahHotelSAR = madinahHotelPriceNightSAR * madinahDays;
  const totalHotelsSAR = totalMakkahHotelSAR + totalMadinahHotelSAR;
  const mazaratCostSAR = selectedMazarat.length * 150 * passengersCount;
  const leisureCostSAR = selectedLeisure.length * 200 * passengersCount;
  const totalTourismSAR = mazaratCostSAR + leisureCostSAR;

  const estimatedTotalPackageSAR = totalFlightsSAR + totalHotelsSAR + totalTourismSAR;

  const userCurrency = PILGRIM_CURRENCIES.find((c) => c.code === 'EGP') || PILGRIM_CURRENCIES[0];

  const stepsList = [
    { id: 1, title: 'أولاً: صمم باقتك براحتك', subtitle: 'نوع النسك والدول والميزانية', icon: '✨' },
    { id: 2, title: 'احجز طيرانك', subtitle: 'الخطوط والوجهات ومعدات السفر', icon: '✈️' },
    { id: 3, title: 'احجز فندقك حسب ميزانيتك', subtitle: 'فنادق مكة والمدينة والإطلالة', icon: '🏨' },
    { id: 4, title: 'واختار إقامتك براحتك', subtitle: 'نمط السكن ونوع الوجبات والخدمات', icon: '🛋️' },
    { id: 5, title: 'واختار سياحتك ورفاهيتك بنفسك', subtitle: 'المزارات، القطار، والتجارب الثقافية', icon: '🌴' },
  ];

  const toggleService = (list: string[], setList: (v: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Header Banner for Smart Agent */}
      <div className="bg-gradient-to-r from-[#18130B] via-[#120F08] to-[#0A0A0A] border-2 border-[#C5A059]/40 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="bg-[#C5A059]/20 text-[#FFF1C5] border border-[#C5A059]/50 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>الوكيل السياحي المباشر بالذكاء الاصطناعي</span>
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#C5A059] font-display">
              🤖 الوكيل الذكي: مصمم الرحلات والباقات الشخصية
            </h2>
            <p className="text-xs sm:text-sm text-[#CCCCCC] leading-relaxed">
              صمم باقة عمرتك أو حجتك بكل حرية ودقة. اختر طيرانك، فنادقك، نمط إقامتك، وجولاتك السياحية بنفسك مع تقدير مالي مباشر وتحكم كامل في كافة التفاصيل.
            </p>
          </div>

          <div className="bg-[#0F0F0F] border border-[#C5A059]/40 p-4 rounded-2xl text-center space-y-1 min-w-[200px] shadow-xl">
            <span className="text-xs text-[#888888] font-bold block">إجمالي التكلفة التقديرية للباقة</span>
            <span className="text-2xl font-black text-[#D4AF37] block">
              {estimatedTotalPackageSAR.toLocaleString()} <span className="text-xs font-normal text-[#E0E0E0]">ريال</span>
            </span>
            <span className="text-[11px] font-bold text-emerald-400 block">
              ≈ {(estimatedTotalPackageSAR * userCurrency.unitsPerSAR).toLocaleString()} {userCurrency.symbol}
            </span>
          </div>
        </div>

        {/* Navigation Step Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-6 border-t border-[#2A2A2A] mt-6 relative z-10">
          {stepsList.map((step) => (
            <button
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className={`p-3 rounded-2xl border text-right transition flex flex-col justify-between ${
                activeStep === step.id
                  ? 'bg-gradient-to-br from-[#D4AF37] to-[#C5A059] text-black border-[#FFF1C5] shadow-xl font-bold scale-105'
                  : 'bg-[#141414] text-[#AAA] border-[#222222] hover:bg-[#1A1A1A] hover:text-white'
              }`}
            >
              <div className="flex items-center justify-between text-base">
                <span>{step.icon}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                  activeStep === step.id ? 'bg-black text-[#D4AF37]' : 'bg-[#222] text-[#888]'
                }`}>
                  0{step.id}
                </span>
              </div>
              <div className="mt-2">
                <span className="text-xs font-bold block truncate font-display">{step.title}</span>
                <span className={`text-[10px] block truncate ${activeStep === step.id ? 'text-black/80 font-medium' : 'text-[#777]'}`}>
                  {step.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* STEP CONTENT SWITCHER */}

      {/* 1. أولاً: صمم باقتك براحتك */}
      {activeStep === 1 && (
        <div className="bg-[#111111] border border-[#222222] rounded-3xl p-6 text-white shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#D4AF37]">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#C5A059] font-display">أولاً: صمم باقتك براحتك</h3>
                <p className="text-xs text-[#AAA]">حدد نوع النسك المطلوب، عدد الأفراد، ومدة الإقامة في مكة والمدينة</p>
              </div>
            </div>
            <span className="text-xs text-[#C5A059] bg-[#1A1A1A] px-3.5 py-1.5 rounded-xl border border-[#2A2A2A] font-mono">
              الخطوة 1 من 5
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Package Type Cards */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-[#C5A059] block">اختر نوع الباقة أو النسك:</label>
              {[
                { id: 'umrah_standard', title: 'عمرة نموذجية (مكة + المدينة)', desc: 'برنامج متكامل يجمع بين الطواف وزيارة الروضة الشريفة', tag: 'الأكثر طلباً ⭐' },
                { id: 'umrah_ramadan', title: 'عمرة شهر رمضان المبارك', desc: 'برنامج صيام وتراويح واعتكاف في رحاب الحرمين', tag: 'روحانية عالية 🌙' },
                { id: 'umrah_transit', title: 'عمرة ترانزيت سريعة (4 أيام)', desc: 'مناسبة لأصحاب الأعمال وتأشيرات المرور السريعة', tag: 'اقتصادية وسريعة ⚡' },
                { id: 'hajj_family', title: 'برنامج الحج والعائلة', desc: 'خدمة كاملة للمشاعر المقدسة (عرفات، منى، مزدلفة)', tag: 'حج الفريضة 🕋' },
                { id: 'vip_custom', title: 'باقة VIP كبار الشخصيات Custom', desc: 'سيارات خاصة، استقبال بالمطار، وأجنحة مطلة مباشرة', tag: 'رفاهية المطلقة 👑' },
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => setPackageType(item.id as any)}
                  className={`p-4 rounded-2xl border cursor-pointer transition space-y-1 ${
                    packageType === item.id
                      ? 'bg-gradient-to-r from-[#1F180A] to-[#121212] border-[#D4AF37] shadow-xl'
                      : 'bg-[#141414] border-[#222222] hover:border-[#333]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-sm">{item.title}</h4>
                    <span className="text-[10px] bg-[#C5A059]/20 text-[#FFF1C5] border border-[#C5A059]/40 px-2 py-0.5 rounded-lg font-bold">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-xs text-[#888888]">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Duration & Passengers Form */}
            <div className="bg-[#0A0A0A] border border-[#222222] rounded-2xl p-5 space-y-4">
              <h4 className="font-bold text-[#C5A059] text-sm border-b border-[#222] pb-2 font-display">تفاصيل الأفراد والأيام:</h4>

              <div>
                <label className="text-xs text-[#AAA] font-semibold block mb-1">بلد المغادرة الإقامة:</label>
                <input
                  type="text"
                  value={originCountry}
                  onChange={(e) => setOriginCountry(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-[#AAA] font-semibold block mb-1">عدد الأفراد (المعتمرين):</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={passengersCount}
                    onChange={(e) => setPassengersCount(parseInt(e.target.value) || 1)}
                    className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="text-xs text-[#AAA] font-semibold block mb-1">إجمالي أيام الرحلة:</label>
                  <input
                    type="number"
                    min={3}
                    max={30}
                    value={totalDays}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 7;
                      setTotalDays(val);
                      setMakkahDays(Math.ceil(val * 0.6));
                      setMadinahDays(Math.floor(val * 0.4));
                    }}
                    className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              {/* Makkah / Madinah Days Split */}
              <div className="bg-[#141414] p-3 rounded-xl border border-[#222] space-y-2">
                <span className="text-xs text-[#C5A059] font-bold block">توزيع الأيام بين العاصمتين المقدستين:</span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-[#1A1A1A] p-2 rounded-lg border border-[#333] text-center">
                    <span className="text-[#888] block text-[10px]">ليالي مكة المكرمة</span>
                    <span className="text-base font-extrabold text-[#D4AF37]">{makkahDays} أيام</span>
                  </div>
                  <div className="bg-[#1A1A1A] p-2 rounded-lg border border-[#333] text-center">
                    <span className="text-[#888] block text-[10px]">ليالي المدينة المنورة</span>
                    <span className="text-base font-extrabold text-[#D4AF37]">{madinahDays} أيام</span>
                  </div>
                </div>
              </div>

              {/* Package Tier Selection */}
              <div>
                <label className="text-xs text-[#AAA] font-semibold block mb-2">مستوى الراحة والميزانية:</label>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {[
                    { id: 'economy', label: 'اقتصادي ⭐⭐⭐' },
                    { id: 'moderate', label: 'متميز ⭐⭐⭐⭐' },
                    { id: 'vip', label: 'فاخر VIP ⭐⭐⭐⭐⭐' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setPackageTier(t.id as any)}
                      className={`py-2 px-2 rounded-xl font-bold border text-center transition ${
                        packageTier === t.id
                          ? 'bg-[#C5A059] text-black border-[#C5A059]'
                          : 'bg-[#1A1A1A] text-[#AAA] border-[#333]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setActiveStep(2)}
                className="w-full py-3 bg-[#C5A059] hover:bg-[#d8b268] text-black font-extrabold rounded-xl transition flex items-center justify-center gap-2 shadow-lg"
              >
                <span>الانتقال إلى حجز الطيران ✈️</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. احجز طيرانك */}
      {activeStep === 2 && (
        <div className="bg-[#111111] border border-[#222222] rounded-3xl p-6 text-white shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#D4AF37]">
                <Plane className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#C5A059] font-display">ثانياً: احجز طيرانك</h3>
                <p className="text-xs text-[#AAA]">اختر شركتك المفضلة، مطار الوصول، ودرجة السفر التي تناسب راحتك وميزانيتك</p>
              </div>
            </div>
            <span className="text-xs text-[#C5A059] bg-[#1A1A1A] px-3.5 py-1.5 rounded-xl border border-[#2A2A2A] font-mono">
              الخطوة 2 من 5
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Flight options cards */}
            {[
              {
                id: 'saudia',
                name: 'الخطوط السعودية (Saudia)',
                logo: '✈️',
                type: 'طيران مباشر رسمي',
                priceSAR: 2200,
                perks: 'وجبات حلال، دعاء السفر، مصلى متنقل بالكتف، أوزان 46 كجم',
              },
              {
                id: 'nas',
                name: 'طيران ناس (flynas)',
                logo: '🛩️',
                type: 'طيران اقتصادي متميز',
                priceSAR: 1650,
                perks: 'رحلات مباشرة إلى جدة والمدينة، أوزان 30 كجم، رحلات مرنة',
              },
              {
                id: 'egyptair',
                name: 'مصر للطيران (EGYPTAIR)',
                logo: '🦅',
                type: 'طيران مباشر دولي',
                priceSAR: 1950,
                perks: 'أوزان 46 كجم، صالات انتظار VIP، مواعيد منتظمة يومية',
              },
              {
                id: 'emirates',
                name: 'طيران الإمارات (Emirates)',
                logo: '🌟',
                type: 'طيران فاخر ترانزيت',
                priceSAR: 3400,
                perks: 'خدمة فاخرة VIP، شاشات ترفيه، أجنحة خاصة، أوزان مفتوحة',
              },
              {
                id: 'adeal',
                name: 'طيران أديل (flyadeal)',
                logo: '⚡',
                type: 'طيران اقتصادي جداً',
                priceSAR: 1350,
                perks: 'أسعار موفرة، رحلات سريعة لجدة، حقائب ظهر وحقيبة سفر',
              },
              {
                id: 'qatar',
                name: 'الخطوط القطرية (Qatar Airways)',
                logo: '🇶🇦',
                type: 'درجة رجال أعمال ممتازة',
                priceSAR: 3200,
                perks: 'درجة Qsuite الشهيرة، استقبال بالصالة، مقاعد سرير كامل',
              },
            ].map((item) => {
              const isSelected = airline === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    setAirline(item.id);
                    setSelectedFlightPriceSAR(item.priceSAR);
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition space-y-3 relative ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#1E170B] via-[#14120B] to-[#0A0A0A] border-[#D4AF37] shadow-2xl scale-[1.02]'
                      : 'bg-[#0F0F0F] border-[#222222] hover:border-[#333]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{item.logo}</span>
                      <h4 className="font-bold text-white text-sm">{item.name}</h4>
                    </div>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />}
                  </div>

                  <span className="text-[10px] text-[#C5A059] bg-[#1A1A1A] px-2.5 py-1 rounded-lg border border-[#2A2A2A] font-bold block w-max">
                    {item.type}
                  </span>

                  <p className="text-xs text-[#888888] leading-relaxed">{item.perks}</p>

                  <div className="pt-2 border-t border-[#222] flex items-center justify-between">
                    <span className="text-xs text-[#AAA]">السعر التقديري للفرد:</span>
                    <span className="text-sm font-black text-[#D4AF37]">{item.priceSAR} ريال</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Departure Airport & Class selection */}
          <div className="bg-[#0A0A0A] border border-[#222] p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-[#AAA] font-semibold block mb-1">مطار المغادرة:</label>
              <input
                type="text"
                value={departureCity}
                onChange={(e) => setDepartureCity(e.target.value)}
                className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            <div>
              <label className="text-xs text-[#AAA] font-semibold block mb-1">مطار الوصول الأول بالسعودية:</label>
              <select
                value={arrivalAirport}
                onChange={(e) => setArrivalAirport(e.target.value as any)}
                className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
              >
                <option value="JED">مطار الملك عبد العزيز - جدة (JED)</option>
                <option value="MED">مطار الأمير محمد بن عبد العزيز - المدينة (MED)</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-[#AAA] font-semibold block mb-1">درجة المقاعد:</label>
              <select
                value={flightClass}
                onChange={(e) => setFlightClass(e.target.value as any)}
                className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A059]"
              >
                <option value="economy">الدرجة السياحية (Economy)</option>
                <option value="business">درجة الأعمال (Business Class)</option>
                <option value="first">الدرجة الأولى (First Class VIP)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => setActiveStep(1)}
              className="px-5 py-2.5 bg-[#1A1A1A] text-[#AAA] hover:text-white rounded-xl border border-[#333] text-xs font-bold"
            >
              السابق
            </button>
            <button
              onClick={() => setActiveStep(3)}
              className="px-6 py-3 bg-[#C5A059] hover:bg-[#d8b268] text-black font-extrabold rounded-xl transition flex items-center gap-2 shadow-lg text-xs"
            >
              <span>الانتقال إلى اختيار الفنادق 🏨</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 3. واحجز فندقك حسب ميزانيتك */}
      {activeStep === 3 && (
        <div className="bg-[#111111] border border-[#222222] rounded-3xl p-6 text-white shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#D4AF37]">
                <Hotel className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#C5A059] font-display">ثالثاً: احجز فندقك حسب ميزانيتك</h3>
                <p className="text-xs text-[#AAA]">اختر فنادق مكة المكرمة والمدينة المنورة المطلة والقريبة من ساحات الحرمين</p>
              </div>
            </div>
            <span className="text-xs text-[#C5A059] bg-[#1A1A1A] px-3.5 py-1.5 rounded-xl border border-[#2A2A2A] font-mono">
              الخطوة 3 من 5
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* MAKKAH HOTELS */}
            <div className="bg-[#0A0A0A] border border-[#222] rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#222] pb-2">
                <h4 className="font-bold text-[#C5A059] text-sm flex items-center gap-2">
                  <span>🕋</span>
                  <span>فنادق مكة المكرمة ({makkahDays} ليالي)</span>
                </h4>
                <span className="text-[11px] text-[#888]">القرب من الحرم المكي</span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    tier: 'close_5star',
                    name: 'فندق فيرمونت أبراج الساعة (5 نجوم)',
                    dist: 'أمام ساحة الحرم مباشرة (صف أول)',
                    price: 850,
                    tag: 'إطلالة كعبة VIP',
                  },
                  {
                    tier: 'courtyard_4star',
                    name: 'فندق أنجم مكة / الماسة (4 نجوم)',
                    dist: '300 متر عن ساحات الشبيكة',
                    price: 450,
                    tag: 'ممتاز وعائلي',
                  },
                  {
                    tier: 'budget_shuttle',
                    name: 'فنادق العزيزية ومحبس الجن',
                    dist: 'مع حافلات توصيل للحرم على مدار الساعة',
                    price: 220,
                    tag: 'اقتصادي موفر',
                  },
                ].map((item) => (
                  <div
                    key={item.tier}
                    onClick={() => {
                      setMakkahHotelTier(item.tier as any);
                      setSelectedMakkahHotelName(item.name);
                      setMakkahHotelPriceNightSAR(item.price);
                    }}
                    className={`p-3.5 rounded-xl border cursor-pointer transition space-y-1 ${
                      selectedMakkahHotelName === item.name
                        ? 'bg-[#1E180B] border-[#D4AF37] shadow-lg'
                        : 'bg-[#141414] border-[#222] hover:border-[#333]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-white text-xs">{item.name}</h5>
                      <span className="text-[10px] text-[#C5A059] bg-[#1A1A1A] px-2 py-0.5 rounded font-bold">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#888]">{item.dist}</p>
                    <div className="text-left text-xs font-bold text-[#D4AF37]">
                      {item.price} ريال / ليلة
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* MADINAH HOTELS */}
            <div className="bg-[#0A0A0A] border border-[#222] rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#222] pb-2">
                <h4 className="font-bold text-[#C5A059] text-sm flex items-center gap-2">
                  <span>🕌</span>
                  <span>فنادق المدينة المنورة ({madinahDays} ليالي)</span>
                </h4>
                <span className="text-[11px] text-[#888]">القرب من المسجد النبوي</span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    tier: 'central_5star',
                    name: 'فندق دار التقوى / الأوبروي (5 نجوم)',
                    dist: 'أمام ساحة النساء والمحراب الشريف مباشرة',
                    price: 600,
                    tag: 'المركزية الشمالية',
                  },
                  {
                    tier: 'central_4star',
                    name: 'فندق سجى المدينة / جولدن أليت',
                    dist: '250 متر عن ساحة المسجد النبوي',
                    price: 350,
                    tag: 'مريح وقريب',
                  },
                  {
                    tier: 'budget',
                    name: 'فنادق المنطقة المركزية الغربية',
                    dist: 'سير 5 دقائق للصحن الشريف',
                    price: 180,
                    tag: 'اقتصادي',
                  },
                ].map((item) => (
                  <div
                    key={item.tier}
                    onClick={() => {
                      setMadinahHotelTier(item.tier as any);
                      setSelectedMadinahHotelName(item.name);
                      setMadinahHotelPriceNightSAR(item.price);
                    }}
                    className={`p-3.5 rounded-xl border cursor-pointer transition space-y-1 ${
                      selectedMadinahHotelName === item.name
                        ? 'bg-[#1E180B] border-[#D4AF37] shadow-lg'
                        : 'bg-[#141414] border-[#222] hover:border-[#333]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-white text-xs">{item.name}</h5>
                      <span className="text-[10px] text-[#C5A059] bg-[#1A1A1A] px-2 py-0.5 rounded font-bold">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#888]">{item.dist}</p>
                    <div className="text-left text-xs font-bold text-[#D4AF37]">
                      {item.price} ريال / ليلة
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => setActiveStep(2)}
              className="px-5 py-2.5 bg-[#1A1A1A] text-[#AAA] hover:text-white rounded-xl border border-[#333] text-xs font-bold"
            >
              السابق
            </button>
            <button
              onClick={() => setActiveStep(4)}
              className="px-6 py-3 bg-[#C5A059] hover:bg-[#d8b268] text-black font-extrabold rounded-xl transition flex items-center gap-2 shadow-lg text-xs"
            >
              <span>الانتقال إلى اختيار نمط الإقامة 🛋️</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 4. واختار إقامتك براحتك */}
      {activeStep === 4 && (
        <div className="bg-[#111111] border border-[#222222] rounded-3xl p-6 text-white shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#D4AF37]">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#C5A059] font-display">رابعاً: اختار إقامتك براحتك</h3>
                <p className="text-xs text-[#AAA]">تخصيص أسلوب السكن، نوع الوجبات الغذائية، والخدمات الخاصة للإقامة</p>
              </div>
            </div>
            <span className="text-xs text-[#C5A059] bg-[#1A1A1A] px-3.5 py-1.5 rounded-xl border border-[#2A2A2A] font-mono">
              الخطوة 4 من 5
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Stay style */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-[#C5A059] block">نمط ونوع السكن المفضل:</label>
              {[
                { id: 'luxury_suite', title: 'جناح ملكي / VIP شاهق الإطلالة', desc: 'خدمة خادم خاص، إفطار في الغرفة، ومصعد خاص' },
                { id: 'family_apartment', title: 'شقة فندقية عائلية متصلة', desc: 'تضم غرفتي نوم وصالة ومطبخ صغير تحضيري' },
                { id: 'shuttle_hotel', title: 'غرفة ثنائية/ثلاثية فندقية مع توصيل', desc: 'سكن مريح وهادئ بعيداً عن التزاحم مع باصات الحرم' },
                { id: 'shared_room', title: 'سكن مشترك اقتصادي', desc: 'مناسب للشباب والمجموعات الاقتصادية' },
              ].map((style) => (
                <div
                  key={style.id}
                  onClick={() => setStayStyle(style.id as any)}
                  className={`p-4 rounded-2xl border cursor-pointer transition space-y-1 ${
                    stayStyle === style.id
                      ? 'bg-gradient-to-r from-[#1E170B] to-[#121212] border-[#D4AF37] shadow-lg'
                      : 'bg-[#141414] border-[#222] hover:border-[#333]'
                  }`}
                >
                  <h4 className="font-bold text-white text-xs">{style.title}</h4>
                  <p className="text-[11px] text-[#888]">{style.desc}</p>
                </div>
              ))}
            </div>

            {/* Meal Plan & Special Services */}
            <div className="bg-[#0A0A0A] border border-[#222] rounded-2xl p-5 space-y-4">
              <div>
                <label className="text-xs font-bold text-[#C5A059] block mb-2">نظام الوجبات بجميع الفنادق:</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { id: 'breakfast', label: 'إفطار بوفيه فقط 🍳' },
                    { id: 'half_board', label: 'إفطار + عشاء (Half-Board) 🍲' },
                    { id: 'full_board', label: 'ثلاث وجبات كاملة (Full) 🍱' },
                    { id: 'none', label: 'بدون وجبات (سكن فقط) ☕' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setMealPlan(m.id as any)}
                      className={`py-2 px-2 rounded-xl font-bold border text-center transition ${
                        mealPlan === m.id
                          ? 'bg-[#C5A059] text-black border-[#C5A059]'
                          : 'bg-[#1A1A1A] text-[#AAA] border-[#333]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#C5A059] block mb-2">خدمات وتسهيلات الإقامة الإضافية:</label>
                <div className="space-y-2">
                  {[
                    'توصيل واستلام الحقائب بالمطار مجاناً',
                    'استقبال خاص بسيارة غولف بساحات الحرم',
                    'غرف مجهزة بالكامل لكبار السن وذوي الإعاقة',
                    'خدمة غسيل وكوي ملابس الإحرام السريعة',
                    'وجبات سحور وإفطار رمضاني فاخرة',
                  ].map((srv) => {
                    const isChecked = specialServices.includes(srv);
                    return (
                      <button
                        key={srv}
                        onClick={() => toggleService(specialServices, setSpecialServices, srv)}
                        className={`w-full text-right p-2.5 rounded-xl border text-xs flex items-center gap-2.5 transition ${
                          isChecked
                            ? 'bg-[#1E180B] border-[#D4AF37] text-[#FFF1C5]'
                            : 'bg-[#141414] border-[#222] text-[#888]'
                        }`}
                      >
                        <CheckCircle2 className={`w-4 h-4 shrink-0 ${isChecked ? 'text-[#D4AF37]' : 'text-gray-600'}`} />
                        <span>{srv}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => setActiveStep(3)}
              className="px-5 py-2.5 bg-[#1A1A1A] text-[#AAA] hover:text-white rounded-xl border border-[#333] text-xs font-bold"
            >
              السابق
            </button>
            <button
              onClick={() => setActiveStep(5)}
              className="px-6 py-3 bg-[#C5A059] hover:bg-[#d8b268] text-black font-extrabold rounded-xl transition flex items-center gap-2 shadow-lg text-xs"
            >
              <span>الانتقال إلى السياحة والرفاهية 🌴</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 5. واختار سياحتك ورفاهيتك بنفسك */}
      {activeStep === 5 && (
        <div className="bg-[#111111] border border-[#222222] rounded-3xl p-6 text-white shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#D4AF37]">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#C5A059] font-display">خامساً: واختار سياحتك ورفاهيتك بنفسك</h3>
                <p className="text-xs text-[#AAA]">أضف المزارات الإيمانية، قطار الحرمين السريع، الجولات التاريخية، والتجارب الترفيهية</p>
              </div>
            </div>
            <span className="text-xs text-[#C5A059] bg-[#1A1A1A] px-3.5 py-1.5 rounded-xl border border-[#2A2A2A] font-mono">
              الخطوة 5 من 5
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Religious Sightseeing Mazarat */}
            <div className="bg-[#0A0A0A] border border-[#222] rounded-2xl p-5 space-y-3">
              <h4 className="font-bold text-[#C5A059] text-sm flex items-center gap-2 font-display">
                <span>🕌</span>
                <span>المزارات الإيمانية والتاريخية (مكة والمدينة):</span>
              </h4>

              {[
                'جولة مزارات مكة (جبل ثور، غار حراء، المشاعر)',
                'جولة مزارات المدينة (مسجد قبا، جبل أحد، المصحف)',
                'قطار الحرمين السريع VIP (مكة - المدينة)',
                'زيارة معرض السلام ومعلم الوحي بمكة',
                'جولة المساجد السبعة ومسجد القبلتين بالمدينة',
              ].map((tour) => {
                const isSelected = selectedMazarat.includes(tour);
                return (
                  <button
                    key={tour}
                    onClick={() => toggleService(selectedMazarat, setSelectedMazarat, tour)}
                    className={`w-full text-right p-3 rounded-xl border text-xs flex items-center justify-between transition ${
                      isSelected
                        ? 'bg-[#1E180B] border-[#D4AF37] text-white shadow'
                        : 'bg-[#141414] border-[#222] text-[#888]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#D4AF37]' : 'text-gray-600'}`} />
                      <span>{tour}</span>
                    </div>
                    <span className="text-[10px] text-[#C5A059] font-mono">+150 ريال/فرد</span>
                  </button>
                );
              })}
            </div>

            {/* Leisure & Experiences */}
            <div className="bg-[#0A0A0A] border border-[#222] rounded-2xl p-5 space-y-3">
              <h4 className="font-bold text-[#C5A059] text-sm flex items-center gap-2 font-display">
                <span>🌴</span>
                <span>أنشطة السياحة والرفاهية والتسوق:</span>
              </h4>

              {[
                'جولة تسوق ومأكولات حجازية شعبية',
                'زيارة متحف السلام والتاريخ الإسلامي بالمدنية',
                'رحلة يوم إلى مدينة جدة والبلد التاريخية والكورنيش',
                'جولات تسوق بأسواق مكة والمدينة الفاخرة',
                'سيارة خاصة بسائق خاص متفرغ طوال الرحلة',
              ].map((act) => {
                const isSelected = selectedLeisure.includes(act);
                return (
                  <button
                    key={act}
                    onClick={() => toggleService(selectedLeisure, setSelectedLeisure, act)}
                    className={`w-full text-right p-3 rounded-xl border text-xs flex items-center justify-between transition ${
                      isSelected
                        ? 'bg-[#1E180B] border-[#D4AF37] text-white shadow'
                        : 'bg-[#141414] border-[#222] text-[#888]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#D4AF37]' : 'text-gray-600'}`} />
                      <span>{act}</span>
                    </div>
                    <span className="text-[10px] text-[#C5A059] font-mono">+200 ريال/فرد</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* FINAL OVERALL SUMMARY & EXPORT CARD */}
          <div className="bg-gradient-to-r from-[#1E170B] via-[#120F08] to-[#0A0A0A] border-2 border-[#D4AF37] rounded-3xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-3">
              <h4 className="font-extrabold text-[#D4AF37] text-base font-display flex items-center gap-2">
                <span>📋</span>
                <span>ملخص باقتك المخصصة المصممة عبر الوكيل الذكي</span>
              </h4>
              <span className="text-xs bg-emerald-950 text-emerald-300 border border-emerald-500/50 px-3 py-1 rounded-full font-bold">
                جاهز للاعتماد والتنفيذ
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="bg-[#0F0F0F] p-3 rounded-xl border border-[#222]">
                <span className="text-[#888] block text-[10px]">نوع النسك والأفراد:</span>
                <span className="font-bold text-white block mt-0.5">{passengersCount} أفراد • {totalDays} أيام</span>
              </div>
              <div className="bg-[#0F0F0F] p-3 rounded-xl border border-[#222]">
                <span className="text-[#888] block text-[10px]">الطيران المختار:</span>
                <span className="font-bold text-white block mt-0.5">{airline.toUpperCase()} ({flightClass})</span>
              </div>
              <div className="bg-[#0F0F0F] p-3 rounded-xl border border-[#222]">
                <span className="text-[#888] block text-[10px]">فنادق الحرمين:</span>
                <span className="font-bold text-white block truncate mt-0.5">{selectedMakkahHotelName.split('(')[0]}</span>
              </div>
              <div className="bg-[#0F0F0F] p-3 rounded-xl border border-[#222]">
                <span className="text-[#888] block text-[10px]">المزارات والرفاهية:</span>
                <span className="font-bold text-[#D4AF37] block mt-0.5">{selectedMazarat.length + selectedLeisure.length} أنشطة مختارة</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div>
                <span className="text-xs text-[#AAA] block">الإجمالي المالي المعتمد لجميع الخدمات:</span>
                <span className="text-2xl font-black text-[#D4AF37]">
                  {estimatedTotalPackageSAR.toLocaleString()} ريال سعودي
                </span>
                <span className="text-xs text-emerald-400 block font-bold">
                  ≈ {(estimatedTotalPackageSAR * userCurrency.unitsPerSAR).toLocaleString()} {userCurrency.symbol}
                </span>
              </div>

              <button
                onClick={() => {
                  alert('تم حفظ وترشيح باقتك المخصصة بنجاح! يمكنك الآن المتابعة لحجز التذاكر والتصاريح.');
                }}
                className="px-8 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#e6c24d] hover:to-[#d8b268] text-black font-extrabold text-sm rounded-2xl shadow-2xl transition flex items-center gap-2"
              >
                <span>حفظ واعتماد الباقة بالذكاء الاصطناعي ✨</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
