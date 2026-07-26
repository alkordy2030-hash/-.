import React, { useState, useEffect } from 'react';
import { LanguageCode, VitalStats } from '../types';
import { HeartPulse, Thermometer, Flame, Droplets, Footprints, ShieldAlert, Sparkles, RefreshCw, Plus, Volume2, VolumeX, Sun, ShieldCheck, Activity, Search, Play, Pause } from 'lucide-react';
import { HealthFacilitiesDirectory } from './HealthFacilitiesDirectory';
import { speakWithMaleVoice, stopAllSpeech } from '../utils/maleVoiceTTS';

interface HealthMonitorProps {
  currentLang: LanguageCode;
}

interface HealthTip {
  id: string;
  category: 'sun' | 'hydration' | 'feet' | 'crowd' | 'general';
  categoryAr: string;
  categoryEn: string;
  icon: string;
  titleAr: string;
  titleEn: string;
  textAr: string;
  textEn: string;
  importance: 'critical' | 'high' | 'normal';
}

const PREVENTIVE_TIPS: HealthTip[] = [
  {
    id: 'tip_1',
    category: 'sun',
    categoryAr: 'الوقاية من الشمس',
    categoryEn: 'Sun Protection',
    icon: '☀️',
    titleAr: 'استخدام المظلة فاتحة اللون',
    titleEn: 'Use Light-Colored Umbrellas',
    textAr: 'احرص دائماً على حمل مظلة شمسية بيضاء أو فاتحة اللون أثناء الحركة في المشاعر المقدسة نهاراً للوقاية المباشرة من الضربات الشمسية.',
    textEn: 'Always carry a white or light-colored umbrella while moving in the Holy Sites during daylight to prevent direct heatstrokes.',
    importance: 'critical'
  },
  {
    id: 'tip_2',
    category: 'hydration',
    categoryAr: 'الترطيب والماء',
    categoryEn: 'Hydration & Water',
    icon: '💧',
    titleAr: 'شرب ماء زمزم بانتظام',
    titleEn: 'Drink Zamzam Water Regularly',
    textAr: 'اشرب كميات كافية من ماء زمزم والسوائل النظيفة بمعدل كوب كل نصف ساعة، حتى لو لم تشعر بالظمأ الشديد لتفادي الجفاف.',
    textEn: 'Drink adequate Zamzam water and clean fluids every 30 minutes, even if you do not feel intensely thirsty, to avoid dehydration.',
    importance: 'critical'
  },
  {
    id: 'tip_3',
    category: 'feet',
    categoryAr: 'العناية بالقدمين',
    categoryEn: 'Foot Care',
    icon: '👣',
    titleAr: 'ارتداء أحذية مريحة وغير ضيقة',
    titleEn: 'Wear Comfortable Footwear',
    textAr: 'استخدم أحذية طبية مريحة ومرنة في الطواف والسعي والمرور بين المشاعر لمنع التسلخات وتورم القدمين مع الإكثار من غسلهما بالماء الفاتر.',
    textEn: 'Use comfortable, flexible shoes during Tawaf, Sa’i and walking to prevent chafing and swelling.',
    importance: 'high'
  },
  {
    id: 'tip_4',
    category: 'crowd',
    categoryAr: 'السلامة في التزاحم',
    categoryEn: 'Crowd Safety',
    icon: '👥',
    titleAr: 'تجنب أوقات الذروة والتدافع',
    titleEn: 'Avoid Peak Hours & Crowds',
    textAr: 'اختر الأوقات الأقل ازدحاماً لرمي الجمار والطواف، واتبع مسارات التوجيه المعتمدة من القوات الأمنية للسلامة والراحة.',
    textEn: 'Choose non-peak hours for Jamarat and Tawaf, and follow official security guidance pathways for safety.',
    importance: 'high'
  },
  {
    id: 'tip_5',
    category: 'general',
    categoryAr: 'الراحة والتغذية',
    categoryEn: 'Rest & Nutrition',
    icon: '🍏',
    titleAr: 'أخذ قسط كافٍ من النوم والغذاء الصحي',
    titleEn: 'Ensure Adequate Rest & Healthy Meals',
    textAr: 'تناول الفواكه الخفيفة الغنية بالماء كالبطيخ والبرتقال، وخذ قسطاً من الراحة والنوم داخل المخيمات بين المناسك لتجديد الطاقة.',
    textEn: 'Eat water-rich fruits like watermelon and oranges, and take restful naps between rituals to recharge energy.',
    importance: 'normal'
  },
  {
    id: 'tip_6',
    category: 'sun',
    categoryAr: 'الوقاية من الشمس',
    categoryEn: 'Sun Protection',
    icon: '🕶️',
    titleAr: 'ترطيب الوجه وتجنب إجهاد العينين',
    titleEn: 'Moisturize & Protect Eyes',
    textAr: 'ارتدِ النظارات الشمسية المعتمدة لحماية عينيك من الأشعة فوق البنفسجية واغسل وجهك ورأسك برذاذ الماء البارد بشكل مستمر.',
    textEn: 'Wear UV sunglasses to protect your eyes from intense sunlight and spray cool water on face and head periodically.',
    importance: 'normal'
  }
];

export const HealthMonitor: React.FC<HealthMonitorProps> = ({ currentLang }) => {
  const [vitals, setVitals] = useState<VitalStats>({
    heartRate: 88,
    bodyTempC: 37.1,
    stepsToday: 12450,
    distanceKm: 8.7,
    hydrationPercent: 65,
    heatstrokeRisk: 'moderate',
    lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  });

  const [waterDrunkMl, setWaterDrunkMl] = useState<number>(1500);
  const [playingTipId, setPlayingTipId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  useEffect(() => {
    return () => {
      stopAllSpeech();
    };
  }, []);

  const addWater = () => {
    setWaterDrunkMl((prev) => prev + 250);
    setVitals((v) => ({ ...v, hydrationPercent: Math.min(100, v.hydrationPercent + 8) }));
  };

  const refreshVitals = () => {
    setVitals((v) => ({
      ...v,
      heartRate: 75 + Math.floor(Math.random() * 25),
      bodyTempC: Number((36.8 + Math.random() * 0.6).toFixed(1)),
      stepsToday: v.stepsToday + 120,
      distanceKm: Number((v.distanceKm + 0.1).toFixed(1)),
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }));
  };

  const handlePlayTipAudio = (tip: HealthTip) => {
    if (playingTipId === tip.id) {
      stopAllSpeech();
      setPlayingTipId(null);
      return;
    }

    stopAllSpeech();
    setPlayingTipId(tip.id);

    const speechText = `${isRtl ? 'نصيحة وقائية صحية للحاج والمعتمر:' : 'Preventive health tip:'} ${tip.titleAr}. ${tip.textAr}`;

    speakWithMaleVoice(
      speechText,
      'ar-SA',
      () => setPlayingTipId(null),
      () => setPlayingTipId(null)
    );
  };

  const filteredTips = PREVENTIVE_TIPS.filter((tip) => {
    const matchesCat = selectedCategory === 'all' || tip.category === selectedCategory;
    const matchesQuery =
      searchQuery.trim() === '' ||
      tip.titleAr.includes(searchQuery) ||
      tip.textAr.includes(searchQuery) ||
      tip.titleEn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#1A1A1A] via-[#141414] to-[#0F0F0F] border border-[#2A2A2A] rounded-2xl p-5 text-white shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 flex items-center justify-center font-bold text-xl">
            <HeartPulse className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#C5A059] font-display">
              {isRtl ? 'المراقب الصحي والنصائح الوقائية المسموعة' : 'Health Monitor & Audio Preventive Tips'}
            </h2>
            <p className="text-xs text-[#888888] mt-0.5">
              {isRtl
                ? 'مراقبة المؤشرات الحيوية مع خدمة القراءة الصوتية للنصائح الوقائية لحماية الحاج والمعتمر لحظة بلحظة.'
                : 'Vital stats monitoring with audio-read preventive health guidance to ensure pilgrim safety.'}
            </p>
          </div>
        </div>

        <button
          onClick={refreshVitals}
          className="px-3.5 py-2 bg-[#1A1A1A] hover:bg-[#252525] text-[#C5A059] text-xs font-bold rounded-xl border border-[#C5A059]/40 transition flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>تحديث القياسات الحيوية</span>
        </button>
      </div>

      {/* Vital Stats Dashboard Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Heart Rate */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-4 text-white shadow space-y-2">
          <div className="flex items-center justify-between text-xs text-[#888888]">
            <span>نبضات القلب</span>
            <HeartPulse className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-extrabold text-[#C5A059]">
            {vitals.heartRate} <span className="text-xs font-normal text-[#888888]">BPM</span>
          </div>
          <span className="text-[11px] text-[#AAA] block">معدل طبيعي أثناء المشي</span>
        </div>

        {/* Body Temp */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-4 text-white shadow space-y-2">
          <div className="flex items-center justify-between text-xs text-[#888888]">
            <span>حرارة الجسم</span>
            <Thermometer className="w-4 h-4 text-[#C5A059]" />
          </div>
          <div className="text-2xl font-extrabold text-[#C5A059]">
            {vitals.bodyTempC}°C
          </div>
          <span className="text-[11px] text-[#AAA] block">ضمن النطاق الآمن</span>
        </div>

        {/* Steps Today */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-4 text-white shadow space-y-2">
          <div className="flex items-center justify-between text-xs text-[#888888]">
            <span>خطوات اليوم</span>
            <Footprints className="w-4 h-4 text-[#C5A059]" />
          </div>
          <div className="text-2xl font-extrabold text-[#C5A059]">
            {vitals.stepsToday.toLocaleString()}
          </div>
          <span className="text-[11px] text-[#888888] block">مسافة: {vitals.distanceKm} كم</span>
        </div>

        {/* Hydration */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-4 text-white shadow space-y-2">
          <div className="flex items-center justify-between text-xs text-[#888888]">
            <span>مستوى الإرواء (الماء)</span>
            <Droplets className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-extrabold text-[#C5A059]">
            {vitals.hydrationPercent}%
          </div>
          <span className="text-[11px] text-[#AAA] block">{waterDrunkMl} مل مستهلك اليوم</span>
        </div>
      </div>

      {/* NEW FEATURE: PREVENTIVE HEALTH TIPS WITH AUDIO TTS PLAYBACK */}
      <div className="bg-gradient-to-b from-[#181510] via-[#120F0B] to-[#0A0907] border-2 border-[#D4AF37]/50 rounded-3xl p-5 sm:p-6 text-white shadow-2xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A059]/30 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-[#D4AF37] flex items-center justify-center text-amber-300 font-bold text-xl shadow">
              <ShieldCheck className="w-6 h-6 text-amber-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-extrabold text-amber-300 font-display">
                  {isRtl ? 'نصائح وقائية وصحية مسموعة للحجاج والمعتمرين 🔊' : 'Preventive Health Tips with Audio Reading'}
                </h3>
                <span className="bg-amber-400 text-black text-[10px] px-2.5 py-0.5 rounded-full font-black animate-bounce shadow">
                  {isRtl ? 'قراءة صوتية 🎧' : 'TTS Audio'}
                </span>
              </div>
              <p className="text-xs text-amber-100/80 mt-0.5">
                {isRtl
                  ? 'نصائح صحية موثوقة ومحدثة مع خاصية الاستماع الصوتي بصوت رجل وقور لضمان السلامة أثناء أداء المناسك.'
                  : 'Updated medical & safety advice with audio recitation to ensure pilgrim well-being.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-amber-200 bg-[#051810] px-3 py-1.5 rounded-xl border border-amber-400/30">
              {filteredTips.length} {isRtl ? 'نصيحة وقائية' : 'tips'}
            </span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#080808] p-3 rounded-2xl border border-[#222222]">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {[
              { id: 'all', label: isRtl ? 'الكل 🌟' : 'All' },
              { id: 'sun', label: isRtl ? '☀️ الوقاية من الشمس' : 'Sun Protection' },
              { id: 'hydration', label: isRtl ? '💧 الترطيب والماء' : 'Hydration' },
              { id: 'feet', label: isRtl ? '👣 العناية بالقدمين' : 'Foot Care' },
              { id: 'crowd', label: isRtl ? '👥 سلامة التزاحم' : 'Crowd Safety' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[#D4AF37] text-black shadow font-extrabold'
                    : 'bg-[#1A1A1A] text-[#AAA] hover:bg-[#252525] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative flex-1 max-w-xs min-w-[180px]">
            <Search className="w-4 h-4 text-[#888888] absolute left-3 top-2.5 rtl:right-3 rtl:left-auto" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isRtl ? 'بحث في النصائح الصحية...' : 'Search health tips...'}
              className="w-full bg-[#141414] text-white placeholder-[#666666] text-xs rounded-xl pl-9 rtl:pr-9 rtl:pl-3 py-2 border border-[#333333] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {/* Tips List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTips.map((tip) => {
            const isPlaying = playingTipId === tip.id;
            return (
              <div
                key={tip.id}
                className={`p-4 rounded-2xl border transition-all duration-300 relative flex flex-col justify-between space-y-3 ${
                  isPlaying
                    ? 'bg-gradient-to-r from-amber-950 via-[#261E0B] to-[#120F0A] border-amber-400 shadow-xl ring-2 ring-amber-400/50'
                    : 'bg-[#111111] hover:bg-[#161616] border-[#2A2A2A]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{tip.icon}</span>
                      <h4 className="font-bold text-amber-300 text-sm font-display">
                        {isRtl ? tip.titleAr : tip.titleEn}
                      </h4>
                    </div>

                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                        tip.importance === 'critical'
                          ? 'bg-red-950 text-red-300 border border-red-500/50'
                          : tip.importance === 'high'
                          ? 'bg-amber-950 text-amber-300 border border-amber-500/50'
                          : 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                      }`}
                    >
                      {tip.importance === 'critical'
                        ? isRtl ? 'هام جداً ⚠️' : 'Critical'
                        : tip.importance === 'high'
                        ? isRtl ? 'موصى به 💡' : 'Recommended'
                        : isRtl ? 'نصيحة عامة ✨' : 'General'}
                    </span>
                  </div>

                  <p className="text-xs text-[#DDDDDD] leading-relaxed font-medium">
                    {isRtl ? tip.textAr : tip.textEn}
                  </p>
                </div>

                {/* Audio Button */}
                <div className="pt-2 border-t border-[#222222] flex items-center justify-between">
                  <span className="text-[11px] text-[#888888] font-mono">
                    {isRtl ? tip.categoryAr : tip.categoryEn}
                  </span>

                  <button
                    onClick={() => handlePlayTipAudio(tip)}
                    className={`px-3.5 py-1.5 rounded-xl font-bold text-xs transition flex items-center gap-1.5 shadow ${
                      isPlaying
                        ? 'bg-amber-400 text-black border border-amber-300 animate-pulse font-extrabold'
                        : 'bg-[#1D180F] hover:bg-amber-950 text-amber-300 border border-amber-500/40'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5 text-black animate-spin" />
                        <span>{isRtl ? 'إيقاف الاستماع ⏸️' : 'Stop Audio'}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-amber-300" />
                        <span>{isRtl ? 'استماع بصوت وقور 🔊' : 'Listen Advice 🔊'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hydration Tracker & Heatstroke advice */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hydration Logger */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 text-white shadow-xl space-y-4">
          <h3 className="font-bold text-[#C5A059] text-sm border-b border-[#2A2A2A] pb-2 flex items-center gap-2 font-display">
            <Droplets className="w-4 h-4 text-[#C5A059]" />
            <span>مسجل شرب الماء للوقاية من الجفاف</span>
          </h3>

          <div className="bg-[#0F0F0F] p-4 rounded-xl border border-[#2A2A2A] text-center space-y-3">
            <span className="text-xs text-[#888888] block">الهدف اليومي: 2,500 مل</span>
            <div className="text-3xl font-extrabold text-[#C5A059]">{waterDrunkMl} / 2500 مل</div>

            <div className="w-full bg-[#1A1A1A] rounded-full h-3 overflow-hidden border border-[#222222]">
              <div
                className="bg-[#C5A059] h-full transition-all duration-500"
                style={{ width: `${Math.min(100, (waterDrunkMl / 2500) * 100)}%` }}
              ></div>
            </div>

            <button
              onClick={addWater}
              className="w-full py-2.5 bg-[#C5A059] hover:bg-[#d8b268] text-black font-bold text-xs rounded-xl shadow transition flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>تسجيل كوب ماء زمزم / ماء نقي (+ 250 مل)</span>
            </button>
          </div>
        </div>

        {/* Heatstroke Advice */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 text-white shadow-xl space-y-4">
          <h3 className="font-bold text-[#C5A059] text-sm border-b border-[#2A2A2A] pb-2 flex items-center gap-2 font-display">
            <ShieldAlert className="w-4 h-4 text-[#C5A059]" />
            <span>نظام الوقاية والتنبيهات الصحية</span>
          </h3>

          <div className="bg-[#181510] border border-[#C5A059]/30 p-4 rounded-xl space-y-2 text-xs">
            <span className="font-bold text-[#C5A059] flex items-center gap-1">
              ☀️ نصائح الأجواء الحارة بمكة والمدينة:
            </span>
            <ul className="list-disc list-inside text-[#E0E0E0] space-y-1 leading-relaxed">
              <li>استخدم المظلة الشمسية فاتحة اللون دائماً أثناء المشي نهاراً.</li>
              <li>اشرب ماء زمزم باستمرار حتى دون الشعور بالظمأ الشديد.</li>
              <li>توجه لأقرب مركز رعاية صحية بالحرم فور الشعور بدوار أو إجهاد.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Hospitals, Health Centers & Pharmacies Directory */}
      <HealthFacilitiesDirectory currentLang={currentLang} />
    </div>
  );
};

