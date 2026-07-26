import React, { useState } from 'react';
import { speakWithMaleVoice, stopAllSpeech } from '../utils/maleVoiceTTS';
import {
  Compass,
  Heart,
  Volume2,
  VolumeX,
  BookOpen,
  CheckCircle2,
  Sparkles,
  MapPin,
  Calendar,
  Info,
  ShieldCheck,
  Star,
  Building2,
  Ticket,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

interface MadinahVisitProps {
  currentLang: string;
}

export const MadinahVisit: React.FC<MadinahVisitProps> = ({ currentLang }) => {
  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';
  const [activeSubTab, setActiveSubTab] = useState<'mosque' | 'rawdah' | 'duas' | 'landmarks'>('mosque');
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const handleSpeak = (id: string, text: string) => {
    if (speakingId === id) {
      stopAllSpeech();
      setSpeakingId(null);
    } else {
      stopAllSpeech();
      setSpeakingId(id);
      speakWithMaleVoice(text, 'ar-SA', () => {
        setSpeakingId(null);
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-[#0C291B] via-[#091F14] to-[#05140D] border-2 border-[#C5A059]/40 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden islamic-card">
        <div className="absolute top-0 end-0 p-8 opacity-10 pointer-events-none text-[#D4AF37]">
          <Sparkles className="w-48 h-48" />
        </div>

        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shadow-inner">
                <Compass className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block">
                  {isRtl ? 'المدينة المنورة • دار الهجرة والنبوة' : 'Madinah Al-Munawwarah • Holy City'}
                </span>
                <h1 className="text-xl sm:text-2xl font-black text-white font-display">
                  {isRtl ? 'زيارة طيبة المباركة والمسجد النبوي الشريف' : 'Blessed Madinah Visit Guide'}
                </h1>
              </div>
            </div>

            <div className="bg-[#051810] px-3.5 py-1.5 rounded-full border border-[#C5A059]/40 text-xs font-extrabold text-[#D4AF37] flex items-center gap-2">
              <Star className="w-4 h-4 fill-[#D4AF37]" />
              <span>{isRtl ? 'الصلاة فيه بألف صلاة' : '1,000x Reward per Prayer'}</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#B0D0C0] max-w-3xl leading-relaxed">
            {isRtl
              ? 'دليل شامل لآداب وشعائر زيارة المسجد النبوي الشريف، والروضة الشريفة المباركة، والسلام على رسول الله ﷺ وصاحبيه، وأدعية الزيارة المأثورة والمعالم المباركة في طيبة الطيبة.'
              : 'Complete guide for visiting the Prophet\'s Mosque, Al-Rawdah Al-Sharifah, conveying peace upon Prophet Muhammad ﷺ, authentic supplications, and Madinah landmarks.'}
          </p>
        </div>
      </div>

      {/* Main Navigation Subtabs */}
      <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm font-bold text-white shadow-xl">
        <button
          onClick={() => setActiveSubTab('mosque')}
          className={`py-3 px-3 rounded-xl transition flex items-center justify-center gap-2 ${
            activeSubTab === 'mosque'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold shadow-lg scale-[1.02]'
              : 'text-[#A0C0B0] hover:text-white hover:bg-[#0B2C1F]'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>{isRtl ? 'المسجد النبوي الشريف' : 'Prophet\'s Mosque'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('rawdah')}
          className={`py-3 px-3 rounded-xl transition flex items-center justify-center gap-2 ${
            activeSubTab === 'rawdah'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold shadow-lg scale-[1.02]'
              : 'text-[#A0C0B0] hover:text-white hover:bg-[#0B2C1F]'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>{isRtl ? 'الروضة الشريفة والسلام' : 'Al-Rawdah & Greeting'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('duas')}
          className={`py-3 px-3 rounded-xl transition flex items-center justify-center gap-2 ${
            activeSubTab === 'duas'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold shadow-lg scale-[1.02]'
              : 'text-[#A0C0B0] hover:text-white hover:bg-[#0B2C1F]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>{isRtl ? 'الأدعية المأثورة' : 'Authentic Duas'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('landmarks')}
          className={`py-3 px-3 rounded-xl transition flex items-center justify-center gap-2 ${
            activeSubTab === 'landmarks'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold shadow-lg scale-[1.02]'
              : 'text-[#A0C0B0] hover:text-white hover:bg-[#0B2C1F]'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>{isRtl ? 'معالم وآثار طيبة' : 'Madinah Landmarks'}</span>
        </button>
      </div>

      {/* SUBTAB 1: المسجد النبوي الشريف */}
      {activeSubTab === 'mosque' && (
        <div className="space-y-6">
          {/* Virtues Card */}
          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
            <h2 className="text-base sm:text-lg font-bold text-[#D4AF37] font-display flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#D4AF37]" />
              <span>فضل زيارة المسجد النبوي الشريف وآدابها</span>
            </h2>

            <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/20 space-y-2 text-xs sm:text-sm leading-relaxed text-[#D0E0D8]">
              <p className="font-semibold text-amber-300">
                قال رسول الله ﷺ: «صَلاَةٌ فِي مَسْجِدِي هَذَا أَفْضَلُ مِنْ أَلْفِ صَلاَةٍ فِيمَا سِوَاهُ، إِلاَّ المَسْجِدَ الحَرَامَ» [متفق عليه].
              </p>
              <p>
                زيارة المسجد النبوي الشريف هي سنة مؤكدة ومستحبة في كل وقت، ويسن للزائر القصد بشد الرحال إلى المسجد النبوي للصلاة فيه والسلام على سيد الخلق رسول الله ﷺ وعلى صاحبيه أبي بكر وعمر رضي الله عنهما.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="bg-[#051810] p-3 rounded-xl border border-[#C5A059]/20 space-y-1">
                <span className="font-bold text-[#D4AF37] block">1. الطهارة والسكينة</span>
                <p className="text-[#A0C0B0]">التطيب ولبس أحسن الثياب والدخول بوقار وسكينة مع تقديم الرجل اليمنى.</p>
              </div>

              <div className="bg-[#051810] p-3 rounded-xl border border-[#C5A059]/20 space-y-1">
                <span className="font-bold text-[#D4AF37] block">2. صلاة تحية المسجد</span>
                <p className="text-[#A0C0B0]">صلاة ركعتين تحية المسجد فور الدخول، والأفضل أن تكون في الروضة الشريفة إن تيسر.</p>
              </div>

              <div className="bg-[#051810] p-3 rounded-xl border border-[#C5A059]/20 space-y-1">
                <span className="font-bold text-[#D4AF37] block">3. خفض الصوت والوقار</span>
                <p className="text-[#A0C0B0]">خفض الصوت عند الحجرة الشريفة وفي جنبات المسجد تعظيماً لمقام النبي ﷺ.</p>
              </div>
            </div>
          </div>

          {/* Landmarks Inside the Prophet's Mosque */}
          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
            <h3 className="text-sm sm:text-base font-bold text-[#D4AF37] font-display flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#D4AF37]" />
              <span>أبرز معالم وآثار المسجد النبوي من الداخل</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/20 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm">الحجرة النبویة الشريفة (المواجهة الشريفة)</h4>
                  <span className="text-[10px] bg-[#0B2C1F] text-[#D4AF37] px-2 py-0.5 rounded font-bold">مكان القبر الشريف</span>
                </div>
                <p className="text-xs text-[#A0C0B0] leading-relaxed">
                  تضم بيت النبي ﷺ وبيوت أمهات المؤمنين (عائشة رضي الله عنها) وفيها قبر الرسول ﷺ وقبر أبي بكر الصديق وقبر عمر بن الخطاب رضي الله عنهما.
                </p>
              </div>

              <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/20 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm">المنبر النبوي الشريف</h4>
                  <span className="text-[10px] bg-[#0B2C1F] text-[#D4AF37] px-2 py-0.5 rounded font-bold">على ترعة من حوضه</span>
                </div>
                <p className="text-xs text-[#A0C0B0] leading-relaxed">
                  قال النبي ﷺ: «مَا بَيْنَ بَيْتِي وَمِنْبَرِي رَوْضَةٌ مِنْ رِيَاضِ الجَنَّةِ، وَمِنْبَرِي عَلَى حَوْضِي».
                </p>
              </div>

              <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/20 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm">المحراب النبوي ومحراب عمر بن الخطاب</h4>
                  <span className="text-[10px] bg-[#0B2C1F] text-[#D4AF37] px-2 py-0.5 rounded font-bold">مصلى النبي ﷺ</span>
                </div>
                <p className="text-xs text-[#A0C0B0] leading-relaxed">
                  الموقع الذي كان يصلي فيه النبي ﷺ بالمسلمين بعد تحويل القبلة نحو الكعبة المشرفة.
                </p>
              </div>

              <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/20 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm">أسطوانات المسجد (أعمدة الروضة)</h4>
                  <span className="text-[10px] bg-[#0B2C1F] text-[#D4AF37] px-2 py-0.5 rounded font-bold">أعمدة تاريخية</span>
                </div>
                <p className="text-xs text-[#A0C0B0] leading-relaxed">
                  مثل أسطوانة عائشة، وأسطوانة التوبة (أبي لبابة)، وأسطوانة الوفود التي كان يستقبل عندها الرسول ﷺ وفود القبائل.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: الروضة الشريفة والسلام على الرسول ﷺ */}
      {activeSubTab === 'rawdah' && (
        <div className="space-y-6">
          {/* Rawdah Virtue & Nusuk Permit Info Banner */}
          <div className="bg-gradient-to-r from-[#0C291B] to-[#061810] border border-[#C5A059]/40 rounded-2xl p-5 text-white shadow-xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-lg font-bold text-[#D4AF37] font-display flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                <span>الروضة الشريفة المباركة وتصاريح الزيارة</span>
              </h2>
              <span className="text-xs font-bold bg-amber-950 text-amber-300 border border-amber-500/40 px-3 py-1 rounded-full">
                يتطلب تصريح مؤكد عبر تطبيق «نسك»
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#D0E0D8] leading-relaxed">
              تقع الروضة الشريفة بين البيت الشريف (حجرة أم المؤمنين عائشة) والمنبر النبوي. والصلاة والدعاء فيها مستجاب ومن أجمل نفحات الزيارة.
            </p>

            <div className="bg-[#051810] p-3.5 rounded-xl border border-[#C5A059]/30 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <Ticket className="w-5 h-5 text-[#D4AF37]" />
                <div>
                  <span className="font-bold text-white block">حجز موعد الزيارة للرجال والنساء</span>
                  <span className="text-[#A0C0B0]">تأكد من اختيار الوقت المخصص لجنسك (رجال / نساء) وتواجدك قبل الموعد بـ 15 دقيقة.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Salutation Greetings upon Prophet ﷺ and Companions */}
          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
            <h3 className="text-base font-bold text-[#D4AF37] font-display flex items-center justify-between">
              <span>صيغ السلام المأثورة عند الوقوف أمام المواجهة الشريفة</span>
              <span className="text-xs text-[#A0C0B0]">استمع بالصوت بالضغظ على الأيقونة</span>
            </h3>

            {/* Prophet Muhammad Salutation */}
            <div className="bg-[#051810] border border-[#C5A059]/30 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-2">
                <span className="font-bold text-[#D4AF37] text-sm">1. السلام على رسول الله ﷺ</span>
                <button
                  onClick={() =>
                    handleSpeak(
                      'prophet_salat',
                      'السلام عليك يا رسول الله ورحمة الله وبركاته. السلام عليك يا نبي الله، ويا خيرة الله من خلقه. أشهد أنك قد بلغت الرسالة، وأديت الأمانة، ونصحت الأمة، وجاهدت في الله حق جهاده.'
                    )
                  }
                  className="px-3 py-1.5 bg-[#0B2C1F] hover:bg-[#0E3A29] border border-[#C5A059]/40 rounded-xl text-xs font-bold text-[#D4AF37] transition flex items-center gap-1.5"
                >
                  {speakingId === 'prophet_salat' ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                  <span>{speakingId === 'prophet_salat' ? 'إيقاف الصوتي' : 'استماع بالصوت'}</span>
                </button>
              </div>

              <div className="text-sm sm:text-base font-serif text-[#FFF1C5] leading-loose bg-[#072218] p-3.5 rounded-xl border border-[#C5A059]/20 text-center">
                «السَّلَامُ عَلَيْكَ يَا رَسُولَ اللَّهِ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْكَ يَا نَبِيَّ اللَّهِ، وَيَا خِيَرَةَ اللَّهِ مِنْ خَلْقِهِ، أَشْهَدُ أَنَّكَ قَدْ بَلَّغْتَ الرِّسَالَةَ، وَأَدَّيْتَ الأَمَانَةَ، وَنَصَحْتَ الأُمَّةَ، وَجَاهَدْتَ فِي اللَّهِ حَقَّ جِهَادِهِ.»
              </div>
            </div>

            {/* Abu Bakr Al-Siddiq Salutation */}
            <div className="bg-[#051810] border border-[#C5A059]/30 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-2">
                <span className="font-bold text-[#D4AF37] text-sm">2. الخطوة يميناً: السلام على أبي بكر الصديق رضي الله عنه</span>
                <button
                  onClick={() =>
                    handleSpeak(
                      'abubakr_salat',
                      'السلام عليك يا أبا بكر الصديق، السلام عليك يا خليفة رسول الله، جزاك الله عن أمة محمد خيراً.'
                    )
                  }
                  className="px-3 py-1.5 bg-[#0B2C1F] hover:bg-[#0E3A29] border border-[#C5A059]/40 rounded-xl text-xs font-bold text-[#D4AF37] transition flex items-center gap-1.5"
                >
                  {speakingId === 'abubakr_salat' ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                  <span>{speakingId === 'abubakr_salat' ? 'إيقاف الصوتي' : 'استماع بالصوت'}</span>
                </button>
              </div>

              <div className="text-sm sm:text-base font-serif text-[#FFF1C5] leading-loose bg-[#072218] p-3.5 rounded-xl border border-[#C5A059]/20 text-center">
                «السَّلَامُ عَلَيْكَ يَا أَبَا بَكْرٍ الصِّدِّيقَ، السَّلَامُ عَلَيْكَ يَا خَلِيفَةَ رَسُولِ اللَّهِ، جَزَاكَ اللَّهُ عَنْ أُمَّةِ مُحَمَّدٍ خَيْراً.»
              </div>
            </div>

            {/* Umar Ibn Al-Khattab Salutation */}
            <div className="bg-[#051810] border border-[#C5A059]/30 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-2">
                <span className="font-bold text-[#D4AF37] text-sm">3. الخطوة يميناً: السلام على عمر بن الخطاب رضي الله عنه</span>
                <button
                  onClick={() =>
                    handleSpeak(
                      'umar_salat',
                      'السلام عليك يا عمر الفاروق، السلام عليك يا أمير المؤمنين، جزاك الله عن الإسلام والمسلمين خيراً.'
                    )
                  }
                  className="px-3 py-1.5 bg-[#0B2C1F] hover:bg-[#0E3A29] border border-[#C5A059]/40 rounded-xl text-xs font-bold text-[#D4AF37] transition flex items-center gap-1.5"
                >
                  {speakingId === 'umar_salat' ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                  <span>{speakingId === 'umar_salat' ? 'إيقاف الصوتي' : 'استماع بالصوت'}</span>
                </button>
              </div>

              <div className="text-sm sm:text-base font-serif text-[#FFF1C5] leading-loose bg-[#072218] p-3.5 rounded-xl border border-[#C5A059]/20 text-center">
                «السَّلَامُ عَلَيْكَ يَا عُمَرُ الْفَارُوقَ، السَّلَامُ عَلَيْكَ يَا أَمِيرَ الْمُؤْمِنِينَ، جَزَاكَ اللَّهُ عَنْ الإِسْلَامِ وَالْمُسْلِمِينَ خَيْراً.»
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: الأدعية المأثورة في زيارة المسجد النبوي */}
      {activeSubTab === 'duas' && (
        <div className="space-y-4">
          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
            <h2 className="text-base font-bold text-[#D4AF37] font-display flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#D4AF37]" />
              <span>الأدعية المأثورة والمستحبة في زيارة المسجد النبوي الشريف</span>
            </h2>

            {/* Dua 1: Entry Dua */}
            <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/20 space-y-2">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-2">
                <span className="font-bold text-[#D4AF37] text-xs">دعاء دخول المسجد النبوي الشريف</span>
                <button
                  onClick={() =>
                    handleSpeak(
                      'dua_entry',
                      'أعوذ بالله العظيم، وبوجهه الكريم، وسلطانه القديم، من الشيطان الرجيم. بسم الله والصلاة والسلام على رسول الله، اللهم افتح لي أبواب رحمتك.'
                    )
                  }
                  className="px-2.5 py-1 bg-[#0B2C1F] hover:bg-[#0E3A29] border border-[#C5A059]/40 rounded-lg text-xs font-bold text-[#D4AF37] flex items-center gap-1"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{speakingId === 'dua_entry' ? 'إيقاف' : 'استماع'}</span>
                </button>
              </div>
              <p className="text-sm font-serif text-[#FFF1C5] leading-relaxed text-center">
                «أَعُوذُ بِاللَّهِ الْعَظِيمِ، وَبِوَجْهِهِ الْكَرِيمِ، وَسُلْطَانِهِ الْقَدِيمِ، مِنَ الشَّيْطَانِ الرَّجِيمِ. بِسْمِ اللَّهِ وَالصَّلاَةُ وَالسَّلاَمُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.»
              </p>
            </div>

            {/* Dua 2: Rawdah Prayer & Dua */}
            <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/20 space-y-2">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-2">
                <span className="font-bold text-[#D4AF37] text-xs">الدعاء في الروضة الشريفة</span>
                <button
                  onClick={() =>
                    handleSpeak(
                      'dua_rawdah',
                      'اللهم إن هذا بيت نبيك وروضة من رياض جنتك، اللهم أسألك أن ترزقني شفاعته، وأن تسقني من حوضه الشريف شربة هنيئة لا أظمأ بعدها أبداً.'
                    )
                  }
                  className="px-2.5 py-1 bg-[#0B2C1F] hover:bg-[#0E3A29] border border-[#C5A059]/40 rounded-lg text-xs font-bold text-[#D4AF37] flex items-center gap-1"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{speakingId === 'dua_rawdah' ? 'إيقاف' : 'استماع'}</span>
                </button>
              </div>
              <p className="text-sm font-serif text-[#FFF1C5] leading-relaxed text-center">
                «اللَّهُمَّ إِنَّ هَذَا بَيْتُ نَبِيِّكَ وَرَوْضَةٌ مِنْ رِيَاضِ جَنَّتِكَ، اللَّهُمَّ أَسْأَلُكَ أَنْ تَرْزُقَنِي شَفَاعَتَهُ، وَأَنْ تَسْقِيَنِي مِنْ حَوْضِهِ الشَّرِيفِ شَرْبَةً هَنِيئَةً لاَ أَظْمَأُ بَعْدَهَا أَبَداً.»
              </p>
            </div>

            {/* Dua 3: Leaving Madinah Farewell */}
            <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/20 space-y-2">
              <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-2">
                <span className="font-bold text-[#D4AF37] text-xs">دعاء وداع المدينة المنورة والمسجد النبوي</span>
                <button
                  onClick={() =>
                    handleSpeak(
                      'dua_farewell',
                      'اللهم لا تجعل هذا آخر العهد بحرم نبيك الشريف، ويسر لي العودة إليه سالماً معافى يارب العالمين.'
                    )
                  }
                  className="px-2.5 py-1 bg-[#0B2C1F] hover:bg-[#0E3A29] border border-[#C5A059]/40 rounded-lg text-xs font-bold text-[#D4AF37] flex items-center gap-1"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{speakingId === 'dua_farewell' ? 'إيقاف' : 'استماع'}</span>
                </button>
              </div>
              <p className="text-sm font-serif text-[#FFF1C5] leading-relaxed text-center">
                «اللَّهُمَّ لاَ تَجْعَلْ هَذَا آخِرَ الْعَهْدِ بِحَرَمِ نَبِيِّكَ الشَّرِيفِ، وَيَسِّرْ لِي الْعَوْدَةَ إِلَيْهِ سَالِماً مُعَافَى يَا رَبَّ الْعَالَمِينَ.»
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: معالم وآثار طيبة الطيبة */}
      {activeSubTab === 'landmarks' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white">
          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-4 space-y-2 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#D4AF37] text-sm font-display">1. مسجد قباء</h3>
              <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
                أول مسجد أسس على التقوى
              </span>
            </div>
            <p className="text-xs text-[#A0C0B0] leading-relaxed">
              قال رسول الله ﷺ: «مَنْ تَطَهَّرَ فِي بَيْتِهِ ثُمَّ أَتَى مَسْجِدَ قُبَاءٍ فَصَلَّى فِيهِ صَلاَةً، كَانَ لَهُ كَأَجْرِ عُمْرَةٍ».
            </p>
          </div>

          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-4 space-y-2 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#D4AF37] text-sm font-display">2. جبل أُحد ومقبرة الشهداء</h3>
              <span className="text-[10px] bg-[#0B2C1F] text-[#D4AF37] border border-[#C5A059]/30 px-2 py-0.5 rounded font-bold">
                جبل يحبنا ونحبه
              </span>
            </div>
            <p className="text-xs text-[#A0C0B0] leading-relaxed">
              تسن زيارة شهداء أحد والسلام على سيد الشهداء حمزة بن عبد المطلب رضي الله عنه والتفكر في غزوة أحد المباركة.
            </p>
          </div>

          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-4 space-y-2 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#D4AF37] text-sm font-display">3. مقبرة بقيع الغرقد</h3>
              <span className="text-[10px] bg-[#0B2C1F] text-[#D4AF37] border border-[#C5A059]/30 px-2 py-0.5 rounded font-bold">
                مدفن 10,000 صحابي
              </span>
            </div>
            <p className="text-xs text-[#A0C0B0] leading-relaxed">
              ملاصقة للمسجد النبوي الشريف، تضم قبور أمهات المؤمنين وآل البيت وأجلاء الصحابة الكرام. يسن زيارتهم والدعاء لهم.
            </p>
          </div>

          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-4 space-y-2 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#D4AF37] text-sm font-display">4. مسجد القبلتين والمساجد السبعة</h3>
              <span className="text-[10px] bg-[#0B2C1F] text-[#D4AF37] border border-[#C5A059]/30 px-2 py-0.5 rounded font-bold">
                معالم تاريخية
              </span>
            </div>
            <p className="text-xs text-[#A0C0B0] leading-relaxed">
              شهد تحول القبلة من بيت المقدس إلى الكعبة المشرفة بمكة المكرمة، وموقع غزوة الخندق (الأحزاب).
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
