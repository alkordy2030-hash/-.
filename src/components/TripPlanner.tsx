import React, { useState } from 'react';
import { LanguageCode, PilgrimProfile } from '../types';
import { Calculator, CheckCircle2, Circle, DollarSign, Calendar, MapPin, Sparkles, Plane, Hotel, Luggage, ShieldAlert, FileText, HeartPulse, RefreshCw, ArrowRightLeft, Coins, Info, TrendingUp, CreditCard, Building2 } from 'lucide-react';
import { PILGRIM_CURRENCIES, EXCHANGE_TIPS_AR, EXCHANGE_TIPS_EN, PilgrimCurrency } from '../data/currencies';
import { HotelComparison } from './HotelComparison';

interface TripPlannerProps {
  currentLang: LanguageCode;
  profile: PilgrimProfile;
  onUpdateProfile: (updates: Partial<PilgrimProfile>) => void;
}

interface ChecklistCategory {
  titleAr: string;
  titleEn: string;
  icon: string;
  items: Array<{ id: string; labelAr: string; labelEn: string }>;
}

const CHECKLIST_DATA: ChecklistCategory[] = [
  {
    titleAr: 'الاستعداد الروحي والإيماني',
    titleEn: 'Spiritual Readiness',
    icon: '✨',
    items: [
      { id: 'c1', labelAr: 'التوبة الصادقة والتخلص من المظالم والدين', labelEn: 'Sincere repentance & settling debts' },
      { id: 'c2', labelAr: 'تعلم أحكام صفة العمرة والحج وفق المذهب', labelEn: 'Learn Hajj/Umrah rituals according to Madhhab' },
      { id: 'c3', labelAr: 'إخلاص النية وكثرة الاستغفار', labelEn: 'Purifying intention & seeking forgiveness' },
    ],
  },
  {
    titleAr: 'التصاريح والأوراق الرسمية',
    titleEn: 'Permits & Official Papers',
    icon: '📄',
    items: [
      { id: 'c4', labelAr: 'صلاحية جواز السفر (أكثر من 6 أشهر)', labelEn: 'Passport validity (>6 months)' },
      { id: 'c5', labelAr: 'استخراج التأشيرة الإلكترونية وإثبات التأمين', labelEn: 'E-Visa & Medical Insurance proof' },
      { id: 'c6', labelAr: 'تحميل تطبيق (نسك) وحجز تصريح العمرة والروضة', labelEn: 'Download Nusuk app & book Umrah/Rawdah permits' },
    ],
  },
  {
    titleAr: 'الصحة والوقاية الوقائية',
    titleEn: 'Health & Vaccination',
    icon: '💉',
    items: [
      { id: 'c7', labelAr: 'أخذ تطعيمات الحمى الشوكية والانفلونزا الموسمية', labelEn: 'Meningococcal & Influenza vaccines' },
      { id: 'c8', labelAr: 'تجهيز صيدلية شخصية (مسكنات، كريمات التسلخات، مظلة)', labelEn: 'Personal medicines, skin cream, sun umbrella' },
      { id: 'c9', labelAr: 'تسجيل الحالة الطبية وفصيلة الدم بالتطبيق', labelEn: 'Log medical conditions & blood type in profile' },
    ],
  },
  {
    titleAr: 'حقيبة الإحرام والتجهيزات',
    titleEn: 'Ihram & Equipment Gear',
    icon: '🧳',
    items: [
      { id: 'c10', labelAr: 'طقم الإحرام القطني للرجال (بدون مخيط) وحزام الإحرام', labelEn: 'Unstitched cotton Ihram towels & belt' },
      { id: 'c11', labelAr: 'حذاء مريح وطبّي غير مغطى للكعبين', labelEn: 'Comfortable unstitched slippers/sandals' },
      { id: 'c12', labelAr: 'شاحن متنقل (Power Bank) وحقيبة خفيفة للأوراق', labelEn: 'Portable power bank & lightweight waist bag' },
    ],
  },
];

export const TripPlanner: React.FC<TripPlannerProps> = ({
  currentLang,
  profile,
  onUpdateProfile,
}) => {
  const [country, setCountry] = useState(profile.country || 'مصر');
  const [familySize, setFamilySize] = useState(profile.familySize || 2);
  const [budgetType, setBudgetType] = useState<'Budget' | 'Moderate' | 'VIP Luxury'>(profile.budgetType || 'Moderate');
  const [durationDays, setDurationDays] = useState(10);
  const [pilgrimageType, setPilgrimageType] = useState<'umrah' | 'hajj'>('umrah');
  
  const [loading, setLoading] = useState(false);
  const [planResult, setPlanResult] = useState<any>(null);

  // Currency Converter state
  const [selectedCurrencyCode, setSelectedCurrencyCode] = useState<string>('EGP');
  const [inputLocalAmount, setInputLocalAmount] = useState<number>(10000);
  const [calcAmountSAR, setCalcAmountSAR] = useState<number>(1000);
  const [conversionDirection, setConversionDirection] = useState<'LOCAL_TO_SAR' | 'SAR_TO_LOCAL'>('LOCAL_TO_SAR');

  // Checklist state
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  const selectedCurrency = PILGRIM_CURRENCIES.find((c) => c.code === selectedCurrencyCode) || PILGRIM_CURRENCIES[0];

  // Helper to format currency values
  const calculateConvertedVal = (amountSar: number, curr: PilgrimCurrency) => {
    const val = amountSar * curr.unitsPerSAR;
    if (val >= 1000) {
      return val.toLocaleString(undefined, { maximumFractionDigits: 0 });
    }
    return val.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  // Convert Local Currency Amount -> SAR
  const convertLocalToSAR = (localAmt: number, curr: PilgrimCurrency) => {
    if (!curr.unitsPerSAR || curr.unitsPerSAR <= 0) return 0;
    return localAmt / curr.unitsPerSAR;
  };

  // Convert SAR Amount -> Local Currency
  const convertSARToLocal = (sarAmt: number, curr: PilgrimCurrency) => {
    return sarAmt * curr.unitsPerSAR;
  };

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalChecklistCount = CHECKLIST_DATA.reduce((acc, cat) => acc + cat.items.length, 0);
  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;
  const progressPercent = Math.round((completedChecklistCount / totalChecklistCount) * 100);

  const handleCalculatePlan = async () => {
    setLoading(true);
    onUpdateProfile({ country, familySize, budgetType });

    try {
      const res = await fetch('/api/ai/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          country,
          familySize,
          budgetType,
          durationDays,
          type: pilgrimageType,
          language: currentLang,
        }),
      });
      const data = await res.json();
      setPlanResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#1A1A1A] via-[#141414] to-[#0F0F0F] rounded-2xl p-6 border border-[#2A2A2A] text-white shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40 text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>عرفات: وكيلك السياحي الشخصي ومصمم الباقات</span>
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#C5A059] flex items-center gap-2 font-display">
            <Calculator className="w-6 h-6 text-[#C5A059]" />
            <span>{isRtl ? 'تصميم باقة العمرة والحج وحاسبة التكاليف مع عرفات' : 'Custom Umrah & Hajj Package Agent'}</span>
          </h2>
          <p className="text-sm text-[#888888] mt-1 max-w-2xl">
            {isRtl
              ? 'يصمم لك عرفات باقة العمرة أو الحج المفصلة بالكامل على مقاس ميزانيتك المرصودة، وراحتك المطلوبة، ووقتك المتاح، مع تقسيم مالي وجداول طيران وفنادق الحرمين.'
              : 'Arafat crafts your custom Umrah or Hajj package according to your exact budget, schedule, and comfort preferences.'}
          </p>
        </div>

        <div className="bg-[#0F0F0F] border border-[#2A2A2A] rounded-xl p-3 text-center min-w-[140px]">
          <span className="text-xs text-[#888888] block font-medium">جاهزية التحضير</span>
          <span className="text-2xl font-extrabold text-[#C5A059]">{progressPercent}%</span>
          <div className="w-full bg-[#1A1A1A] rounded-full h-2 mt-1.5 overflow-hidden border border-[#2A2A2A]">
            <div
              className="bg-gradient-to-r from-[#C5A059] to-[#E6CA85] h-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: Planning Input Form */}
        <div className="lg:col-span-5 bg-[#111111] border border-[#222222] rounded-2xl p-5 space-y-4 text-white shadow-lg">
          <h3 className="font-bold text-[#C5A059] text-base border-b border-[#2A2A2A] pb-2.5 flex items-center gap-2 font-display">
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            <span>{isRtl ? 'مدخلات الرحلة المخصصة' : 'Trip Specifications'}</span>
          </h3>

          {/* Type Selector */}
          <div>
            <label className="text-xs text-[#C5A059] font-semibold block mb-1.5">
              {isRtl ? 'نوع النسك' : 'Pilgrimage Type'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPilgrimageType('umrah')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                  pilgrimageType === 'umrah'
                    ? 'bg-[#C5A059] text-black border-[#C5A059] shadow-md'
                    : 'bg-[#1A1A1A] text-[#AAA] border-[#2A2A2A] hover:bg-[#222222]'
                }`}
              >
                🕋 {isRtl ? 'عمرة مباركة' : 'Umrah'}
              </button>
              <button
                type="button"
                onClick={() => setPilgrimageType('hajj')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                  pilgrimageType === 'hajj'
                    ? 'bg-[#C5A059] text-black border-[#C5A059] shadow-md'
                    : 'bg-[#1A1A1A] text-[#AAA] border-[#2A2A2A] hover:bg-[#222222]'
                }`}
              >
                ⛺ {isRtl ? 'حج الفريضة' : 'Hajj'}
              </button>
            </div>
          </div>

          {/* Country */}
          <div>
            <label className="text-xs text-[#C5A059] font-semibold block mb-1">
              {isRtl ? 'بلد المغادرة / الإقامة' : 'Departure Country'}
            </label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="مثال: مصر، باكستان، إندونيسيا، فرنسا..."
              className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#C5A059]"
            />
          </div>

          {/* Family Size & Days */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-[#C5A059] font-semibold block mb-1">
                {isRtl ? 'عدد الأفراد' : 'Family Members'}
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={familySize}
                onChange={(e) => setFamilySize(parseInt(e.target.value) || 1)}
                className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#C5A059]"
              />
            </div>
            <div>
              <label className="text-xs text-[#C5A059] font-semibold block mb-1">
                {isRtl ? 'مدة الرحلة (أيام)' : 'Duration (Days)'}
              </label>
              <input
                type="number"
                min={3}
                max={40}
                value={durationDays}
                onChange={(e) => setDurationDays(parseInt(e.target.value) || 7)}
                className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#C5A059]"
              />
            </div>
          </div>

          {/* Budget Type */}
          <div>
            <label className="text-xs text-[#C5A059] font-semibold block mb-1.5">
              {isRtl ? 'مستوى الميزانية والإقامة' : 'Budget & Hotel Level'}
            </label>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {(['Budget', 'Moderate', 'VIP Luxury'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBudgetType(b)}
                  className={`py-2 px-2 rounded-xl font-medium border text-center transition ${
                    budgetType === b
                      ? 'bg-[#C5A059] text-black border-[#C5A059] shadow font-bold'
                      : 'bg-[#1A1A1A] text-[#AAA] border-[#2A2A2A] hover:bg-[#222222]'
                  }`}
                >
                  {b === 'Budget' ? 'اقتصادي' : b === 'Moderate' ? 'متوسط' : 'VIP فاخر'}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleCalculatePlan}
            disabled={loading}
            className="w-full py-3 bg-[#C5A059] hover:bg-[#d8b268] text-black font-bold rounded-xl shadow-lg transition flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-black" />
                <span>جاري حساب الميزانية بالذكاء الاصطناعي...</span>
              </>
            ) : (
              <>
                <Calculator className="w-4 h-4" />
                <span>حساب الميزانية وتنسيق الخطة</span>
              </>
            )}
          </button>
        </div>

        {/* Right Col: Generated Plan Output or Initial State */}
        <div className="lg:col-span-7 bg-[#111111] border border-[#222222] rounded-2xl p-5 text-white shadow-lg space-y-4">
          {planResult ? (
            <div className="space-y-4">
              <div className="bg-[#0F0F0F] border border-[#2A2A2A] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-[#888888] block font-medium">إجمالي التكلفة التقديرية</span>
                  <div className="text-2xl font-extrabold text-[#C5A059] mt-0.5">
                    {planResult.estimatedBudgetSAR?.toLocaleString()} <span className="text-sm font-normal text-[#E0E0E0]">ريال سعودي (SAR)</span>
                  </div>
                  <div className="text-xs font-bold text-emerald-400 mt-1 flex items-center gap-1">
                    <span>Equivalent:</span>
                    <span>
                      ~ {calculateConvertedVal(planResult.estimatedBudgetSAR || 0, selectedCurrency)} {selectedCurrency.symbol} ({selectedCurrency.nameAr})
                    </span>
                    <span className="text-[#888888]"> | (${planResult.estimatedBudgetUSD?.toLocaleString()} USD)</span>
                  </div>
                  <span className="text-[11px] text-[#888888] block mt-0.5">
                    لعدد {familySize} أفراد • {durationDays} أيام
                  </span>
                </div>
                <div className="text-xs bg-[#1A1A1A] px-3 py-1.5 rounded-lg border border-[#2A2A2A] text-[#C5A059]">
                  الأوقات المفضلة: {planResult.recommendedMonths?.join('، ')}
                </div>
              </div>

              {/* Breakdown */}
              <div>
                <h4 className="font-bold text-[#C5A059] text-xs uppercase tracking-wider mb-2 font-display">توزيع الميزانية التقديري</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {planResult.costBreakdown?.map((item: any, i: number) => (
                    <div key={i} className="bg-[#1A1A1A] border border-[#2A2A2A] p-3 rounded-xl text-xs space-y-1">
                      <div className="flex justify-between font-bold text-[#C5A059]">
                        <span>{item.category}</span>
                        <span>{item.amountSAR?.toLocaleString()} SAR</span>
                      </div>
                      <p className="text-[11px] text-emerald-400/80 font-medium">
                        ≈ {calculateConvertedVal(item.amountSAR || 0, selectedCurrency)} {selectedCurrency.symbol}
                      </p>
                      <p className="text-[11px] text-[#888888] leading-tight">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Itinerary */}
              <div>
                <h4 className="font-bold text-[#C5A059] text-xs uppercase tracking-wider mb-2 font-display">برنامج الأيام والأنشطة</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {planResult.itinerary?.map((day: any, idx: number) => (
                    <div key={idx} className="bg-[#1A1A1A] border border-[#2A2A2A] p-2.5 rounded-xl text-xs flex items-start gap-3">
                      <span className="bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 font-bold px-2 py-1 rounded-lg shrink-0">
                        اليوم {day.day}
                      </span>
                      <div>
                        <div className="font-bold text-white">
                          {day.city}: {day.title}
                        </div>
                        <p className="text-[11px] text-[#AAA] mt-0.5">
                          {day.keyActivities?.join(' • ')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-[#0F0F0F] border border-[#2A2A2A] flex items-center justify-center text-[#C5A059] text-3xl mx-auto shadow-inner">
                🕋
              </div>
              <h4 className="font-bold text-[#C5A059] text-base font-display">حاسبة الميزانية جاهزة للخدمة</h4>
              <p className="text-xs text-[#888888] max-w-md mx-auto">
                قم بتعبئة بيانات بلد المغادرة وعدد الأفراد والميزانية المطلوبة، وانقر على زر الحساب ليقوم الذكاء الاصطناعي بتنسيق خطتك الكاملة.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Hotel Comparison & Makkah/Madinah Hotels Matrix */}
      <HotelComparison
        currentLang={currentLang}
        userCurrencyCode={selectedCurrencyCode}
        onSelectMakkahHotel={(hotelName) => {
          onUpdateProfile({ makkahHotel: hotelName });
        }}
        onSelectMadinahHotel={(hotelName) => {
          onUpdateProfile({ madinahHotel: hotelName });
        }}
      />

      {/* Interactive Currency Converter & Exchange Rates Section */}
      <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 text-white shadow-xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2A2A2A] pb-3">
          <div className="flex items-center gap-2">
            <Coins className="w-6 h-6 text-[#C5A059]" />
            <div>
              <h3 className="font-bold text-[#C5A059] text-base font-display">
                {isRtl ? 'حاسبة أسعار صرف العملات مقابل الريال السعودي (SAR)' : 'Saudi Riyal (SAR) Live Currency Converter'}
              </h3>
              <p className="text-xs text-[#888888]">
                {isRtl
                  ? 'اعرف بالضبط كم يساوي الريال السعودي بعملة بلدك لتخطيط نفقاتك ومشترياتك بدقة ودون حيرة'
                  : 'Know exactly how much the Saudi Riyal is worth in your home currency for precise expense planning'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#1A1A1A] px-3 py-1.5 rounded-xl border border-[#2A2A2A] text-xs font-bold text-emerald-400">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>1 SAR = {selectedCurrency.unitsPerSAR} {selectedCurrency.code}</span>
          </div>
        </div>

        {/* Currency Selection Grid */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[#C5A059] block">
            {isRtl ? 'اختر عملة بلدك لمقارنة السعر بـ (الريال السعودي):' : 'Select Your Home Currency:'}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-1.5 text-xs">
            {PILGRIM_CURRENCIES.map((curr) => (
              <button
                key={curr.code}
                onClick={() => setSelectedCurrencyCode(curr.code)}
                className={`p-2 rounded-xl border font-bold transition flex flex-col items-center justify-center gap-0.5 ${
                  selectedCurrencyCode === curr.code
                    ? 'bg-[#C5A059] text-black border-[#C5A059] shadow-lg scale-105'
                    : 'bg-[#1A1A1A] text-[#AAA] border-[#2A2A2A] hover:border-[#C5A059]/60 hover:text-white'
                }`}
              >
                <span className="text-base">{curr.flag}</span>
                <span className="text-[11px] font-extrabold">{curr.code}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Calculator Input Box */}
        <div className="bg-[#0F0F0F] border border-[#2A2A2A] p-4 sm:p-5 rounded-xl space-y-4">
          {/* Direction Selector Tabs */}
          <div className="flex items-center justify-between gap-2 border-b border-[#222] pb-3">
            <span className="text-xs font-bold text-[#C5A059] flex items-center gap-1.5">
              <ArrowRightLeft className="w-4 h-4 text-[#C5A059]" />
              {isRtl ? 'اتجاه التحويل الحسابي:' : 'Conversion Direction:'}
            </span>
            <div className="flex items-center gap-2 text-xs font-bold">
              <button
                onClick={() => setConversionDirection('LOCAL_TO_SAR')}
                className={`px-3 py-1.5 rounded-lg border transition ${
                  conversionDirection === 'LOCAL_TO_SAR'
                    ? 'bg-[#C5A059] text-black border-[#C5A059] font-extrabold shadow'
                    : 'bg-[#1A1A1A] text-[#AAA] border-[#2A2A2A] hover:text-white'
                }`}
              >
                {selectedCurrency.flag} {selectedCurrency.code} ➔ 🇸🇦 SAR
              </button>
              <button
                onClick={() => setConversionDirection('SAR_TO_LOCAL')}
                className={`px-3 py-1.5 rounded-lg border transition ${
                  conversionDirection === 'SAR_TO_LOCAL'
                    ? 'bg-[#C5A059] text-black border-[#C5A059] font-extrabold shadow'
                    : 'bg-[#1A1A1A] text-[#AAA] border-[#2A2A2A] hover:text-white'
                }`}
              >
                🇸🇦 SAR ➔ {selectedCurrency.flag} {selectedCurrency.code}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Field A: Local Currency Input (or SAR depending on direction) */}
            {conversionDirection === 'LOCAL_TO_SAR' ? (
              <>
                {/* Local Currency Input */}
                <div className="md:col-span-5 space-y-1.5">
                  <label className="text-xs text-[#888888] font-semibold flex items-center justify-between">
                    <span>ادخل المبلغ بـ ({selectedCurrency.nameAr}) {selectedCurrency.flag}</span>
                    <span className="text-[10px] text-emerald-400 font-bold">{selectedCurrency.code}</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min={1}
                      value={inputLocalAmount}
                      onChange={(e) => {
                        const val = Math.max(0, parseFloat(e.target.value) || 0);
                        setInputLocalAmount(val);
                        setCalcAmountSAR(Number((val / selectedCurrency.unitsPerSAR).toFixed(2)));
                      }}
                      className="w-full bg-[#1A1A1A] border-2 border-emerald-500/60 rounded-xl px-4 py-2.5 text-lg font-extrabold text-emerald-400 focus:outline-none focus:border-emerald-400"
                    />
                    <span className="absolute end-3 top-3 text-xs text-[#888888] font-bold">{selectedCurrency.symbol}</span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="md:col-span-2 flex items-center justify-center pt-2 md:pt-4">
                  <button
                    onClick={() => setConversionDirection('SAR_TO_LOCAL')}
                    className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#333] text-[#C5A059] hover:border-[#C5A059] transition flex items-center justify-center shadow"
                    title="تبديل الاتجاه"
                  >
                    <ArrowRightLeft className="w-5 h-5 text-[#C5A059]" />
                  </button>
                </div>

                {/* Result in SAR */}
                <div className="md:col-span-5 space-y-1.5">
                  <label className="text-xs text-[#888888] font-semibold flex items-center justify-between">
                    <span>النتيجة بـ (الريال السعودي) 🇸🇦</span>
                    <span className="text-[10px] text-[#C5A059] font-bold">SAR</span>
                  </label>
                  <div className="bg-[#1A1A1A] border border-[#C5A059]/40 rounded-xl px-4 py-2.5 text-lg font-extrabold text-[#C5A059] flex items-center justify-between">
                    <span>{convertLocalToSAR(inputLocalAmount, selectedCurrency).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                    <span className="text-xs text-[#888888] font-bold">ريال سعودي</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* SAR Input */}
                <div className="md:col-span-5 space-y-1.5">
                  <label className="text-xs text-[#888888] font-semibold flex items-center justify-between">
                    <span>ادخل المبلغ بـ (الريال السعودي SAR) 🇸🇦</span>
                    <span className="text-[10px] text-[#C5A059] font-bold">SAR</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min={1}
                      value={calcAmountSAR}
                      onChange={(e) => {
                        const val = Math.max(0, parseFloat(e.target.value) || 0);
                        setCalcAmountSAR(val);
                        setInputLocalAmount(Number((val * selectedCurrency.unitsPerSAR).toFixed(2)));
                      }}
                      className="w-full bg-[#1A1A1A] border-2 border-[#C5A059] rounded-xl px-4 py-2.5 text-lg font-extrabold text-[#C5A059] focus:outline-none focus:border-[#C5A059]"
                    />
                    <span className="absolute end-3 top-3 text-xs text-[#888888] font-bold">SAR</span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="md:col-span-2 flex items-center justify-center pt-2 md:pt-4">
                  <button
                    onClick={() => setConversionDirection('LOCAL_TO_SAR')}
                    className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#333] text-[#C5A059] hover:border-[#C5A059] transition flex items-center justify-center shadow"
                    title="تبديل الاتجاه"
                  >
                    <ArrowRightLeft className="w-5 h-5 text-[#C5A059]" />
                  </button>
                </div>

                {/* Result in Local Currency */}
                <div className="md:col-span-5 space-y-1.5">
                  <label className="text-xs text-[#888888] font-semibold flex items-center justify-between">
                    <span>النتيجة بـ ({selectedCurrency.nameAr}) {selectedCurrency.flag}</span>
                    <span className="text-[10px] text-emerald-400 font-bold">{selectedCurrency.code}</span>
                  </label>
                  <div className="bg-[#1A1A1A] border border-emerald-500/40 rounded-xl px-4 py-2.5 text-lg font-extrabold text-emerald-400 flex items-center justify-between">
                    <span>{calculateConvertedVal(calcAmountSAR, selectedCurrency)}</span>
                    <span className="text-xs text-[#888888] font-bold">{selectedCurrency.symbol}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Quick Amounts Presets */}
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#222]">
            <span className="text-xs text-[#888888] font-bold">مبالغ سريعة للتحويل:</span>
            {conversionDirection === 'LOCAL_TO_SAR' ? (
              // Quick amounts in Local currency
              [1000, 5000, 10000, 25000, 50000, 100000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => {
                    setInputLocalAmount(amt);
                    setCalcAmountSAR(Number((amt / selectedCurrency.unitsPerSAR).toFixed(2)));
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition ${
                    inputLocalAmount === amt
                      ? 'bg-emerald-500 text-black border-emerald-400 font-extrabold'
                      : 'bg-[#1A1A1A] text-[#AAA] border-[#2A2A2A] hover:text-white'
                  }`}
                >
                  {amt.toLocaleString()} {selectedCurrency.symbol}
                </button>
              ))
            ) : (
              // Quick amounts in SAR
              [100, 500, 1000, 2500, 5000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => {
                    setCalcAmountSAR(amt);
                    setInputLocalAmount(Number((amt * selectedCurrency.unitsPerSAR).toFixed(2)));
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition ${
                    calcAmountSAR === amt
                      ? 'bg-[#C5A059] text-black border-[#C5A059] font-extrabold'
                      : 'bg-[#1A1A1A] text-[#AAA] border-[#2A2A2A] hover:text-white'
                  }`}
                >
                  {amt.toLocaleString()} ريال
                </button>
              ))
            )}
          </div>
        </div>

        {/* Currency Quick Matrix & Exchange Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Quick Matrix: What 100 SAR buys */}
          <div className="bg-[#0F0F0F] border border-[#2A2A2A] p-4 rounded-xl space-y-2.5">
            <h4 className="text-xs font-bold text-[#C5A059] flex items-center gap-1.5 font-display">
              <Coins className="w-4 h-4 text-[#C5A059]" />
              <span>جدول سريع: كم تساوي (100 ريال سعودي) بأبرز العملات؟</span>
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {PILGRIM_CURRENCIES.slice(0, 6).map((curr) => (
                <div key={'matrix-' + curr.code} className="bg-[#161616] p-2 rounded-lg border border-[#262626] flex items-center justify-between">
                  <span className="flex items-center gap-1 text-[#DDD]">
                    <span>{curr.flag}</span>
                    <span className="font-medium text-[11px]">{curr.nameAr.split(' ')[0]}</span>
                  </span>
                  <span className="font-extrabold text-[#C5A059]">
                    {(100 * curr.unitsPerSAR).toLocaleString(undefined, { maximumFractionDigits: 0 })} {curr.symbol}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Money Exchange Guidelines in Makkah & Madinah */}
          <div className="bg-[#0F0F0F] border border-[#2A2A2A] p-4 rounded-xl space-y-2.5">
            <h4 className="text-xs font-bold text-[#C5A059] flex items-center gap-1.5 font-display">
              <CreditCard className="w-4 h-4 text-[#C5A059]" />
              <span>إرشادات ونصائح الصرافة والتعامل المالي في مكة والمدينة</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-[#AAA] leading-relaxed">
              {(isRtl ? EXCHANGE_TIPS_AR : EXCHANGE_TIPS_EN).map((tip, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-[#C5A059] font-bold">▪</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Pre-Departure Checklist Section */}
      <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 text-white shadow-lg space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2A2A] pb-3">
          <div className="flex items-center gap-2">
            <Luggage className="w-5 h-5 text-[#C5A059]" />
            <h3 className="font-bold text-[#C5A059] text-base font-display">
              {isRtl ? 'قائمة الجاهزية والاستعداد الميداني' : 'Pre-Departure Readiness Checklist'}
            </h3>
          </div>
          <span className="text-xs text-[#C5A059] bg-[#0F0F0F] px-3 py-1 rounded-full border border-[#2A2A2A]">
            {completedChecklistCount} من {totalChecklistCount} مكتمل
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHECKLIST_DATA.map((cat, catIdx) => (
            <div key={catIdx} className="bg-[#0F0F0F] border border-[#222222] p-4 rounded-xl space-y-2.5">
              <h4 className="font-bold text-[#C5A059] text-xs flex items-center gap-2">
                <span>{cat.icon}</span>
                <span>{isRtl ? cat.titleAr : cat.titleEn}</span>
              </h4>

              <div className="space-y-2">
                {cat.items.map((item) => {
                  const isChecked = !!checkedItems[item.id];
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleCheck(item.id)}
                      className={`w-full text-right p-2.5 rounded-lg border text-xs flex items-start gap-2.5 transition ${
                        isChecked
                          ? 'bg-[#1A1A1A] border-[#C5A059]/50 text-[#C5A059] line-through opacity-80'
                          : 'bg-[#141414] border-[#2A2A2A] hover:border-[#C5A059]/60 text-[#E0E0E0]'
                      }`}
                    >
                      {isChecked ? (
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#555] shrink-0 mt-0.5" />
                      )}
                      <span className="leading-snug">{isRtl ? item.labelAr : item.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
