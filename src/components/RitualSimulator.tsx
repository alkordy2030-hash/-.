import React, { useState, useEffect } from 'react';
import { LanguageCode } from '../types';
import { speakWithMaleVoice, stopAllSpeech } from '../utils/maleVoiceTTS';
import {
  Play,
  Pause,
  RotateCw,
  Volume2,
  VolumeX,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Info,
  CheckCircle2,
  Compass,
  Zap,
  Check
} from 'lucide-react';

interface RitualSimulatorProps {
  currentLang: LanguageCode;
}

export interface RitualStepSim {
  id: string;
  number: number;
  titleAr: string;
  titleEn: string;
  locationAr: string;
  type: 'tawaf' | 'sai' | 'arafat' | 'ihram' | 'jamarat' | 'muzdalifah';
  lapsCount?: number;
  duaAr: string;
  duaEn: string;
  explanationAr: string;
  explanationEn: string;
  sunanAr: string[];
  mistakesAr: string[];
}

const SIMULATOR_STEPS: RitualStepSim[] = [
  {
    id: 'step-ihram',
    number: 1,
    titleAr: 'الإحرام والنية من الميقات',
    titleEn: 'Ihram & Intention at Miqat',
    locationAr: 'الميقات المعتمد (مثل ذو الحليفة / يلملم / قرن المنازل)',
    type: 'ihram',
    duaAr: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً.. لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَك لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْك، لَا شَرِيكَ لَك.',
    duaEn: 'Labbayk Allahumma Umrah.. Labbayk Allahumma Labbayk...',
    explanationAr: 'الاغتسال والتطيب للبدن قبل لُبس ملابس الإحرام (إزار ورداء أبيضين للرجل، ولباَس ساتر للمرأة)، ثم عقد النية والتلبية عند تجاوز الميقات.',
    explanationEn: 'Ghusl, wearing clean Ihram garments, stating intention, and chanting Talbiyah at Miqat boundary.',
    sunanAr: ['الاغتسال والتطيب للبدن قبل الإحرام', 'صلاة ركعتين قبل عقد النية', 'الإكثار من التلبية بصوت مرتفع للرجال'],
    mistakesAr: ['تغطيّة رأس الرجل بملاصق كالقلنسوة', 'قص الشعر أو الأظافر بعد النية', 'تجاوز الميقات دون إحرام']
  },
  {
    id: 'step-tawaf',
    number: 2,
    titleAr: 'طواف القدوم والعمرة (7 أشواط حول الكعبة)',
    titleEn: 'Tawaf (7 Circuits around the Kaaba)',
    locationAr: 'صحن المطاف - المسجد الحرام',
    type: 'tawaf',
    lapsCount: 7,
    duaAr: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ (بين الركن اليماني والحجر الأسود).',
    duaEn: 'Rabbana atina fid-dunya hasanah wa fil-akhirati hasanah wa qina adhab an-nar.',
    explanationAr: 'بدء الطواف من خط الحجر الأسود وجعل الكعبة عن يسار الحاج والطواف 7 أشواط كاملة عكس عقارب الساعة، ثم صلاة ركعتين خلف مقام إبراهيم.',
    explanationEn: 'Circumambulate the Kaaba 7 times counter-clockwise starting from the Black Stone line, then pray 2 Rakaats behind Maqam Ibrahim.',
    sunanAr: ['الاضطباع للرجال (كشف الكتف الأيمن) في طواف القدوم', 'الرَّمَل (الهرولة) في الأشواط الثلاثة الأولى', 'استلام الحجر الأسود أو الإشارة إليه مع التكبير'],
    mistakesAr: ['المزاحمة الشديدة للوصول للحجر الأسود', 'رفع الصوت بالدعاء الجماعي المزعج للطائفين', 'قطع الطواف دون عذر']
  },
  {
    id: 'step-sai',
    number: 3,
    titleAr: 'السعي بين الصفا والمروة (7 أشواط)',
    titleEn: 'Sa’i between Safa & Marwah (7 Rounds)',
    locationAr: 'مبنى المسعى (الممر المكي الممتد بين الصفا والمروة)',
    type: 'sai',
    lapsCount: 7,
    duaAr: 'إِنَّ الصَّفَا وَالْمَروَةَ مِن شَعَائِرِ اللَّهِ.. أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ. (لا إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لا شَرِيكَ لَهُ).',
    duaEn: 'Innas-Safa wal-Marwata min sha’a’irillah...',
    explanationAr: 'البدء من جبل الصفا بالصعود واستقبال القبلة، ثم المشي نحو المروة (شوط 1)، ثم العودة للصفا (شوط 2) حتى إكمال 7 أشواط والانتهاء بالمروة.',
    explanationEn: 'Walk 7 rounds starting from Safa to Marwah (round 1), back to Safa (round 2), finishing at Marwah on round 7.',
    sunanAr: ['الهرولة للرجال بين العلمين الأخضرين', 'الوقوف على الصفا والمروة والدعاء واستقبال القبلة', 'الموالاة والطهارة أثناء السعي'],
    mistakesAr: ['احتساب الذهاب والاياب شوطاً واحداً (الصواب: الذهاب شوط والعودة شوط)', 'عدم استكمال المسار كاملاً بين الجبلين']
  },
  {
    id: 'step-arafat',
    number: 4,
    titleAr: 'الوقوف بعرفة (ركن الحج الأعظم - يوم 9 ذو الحجة)',
    titleEn: 'Standing at Arafat (9th Dhul Hijjah)',
    locationAr: 'صعيد عرفات الطاهر (جبل الرحمة ومسجد نمرة)',
    type: 'arafat',
    duaAr: 'لا إِلهَ إِلاَّ اللَّهُ وَحْدَهُ لا شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    duaEn: 'La ilaha illallahu wahdahu la sharika lahu...',
    explanationAr: 'التواجد بصعيد عرفات من بعد زوال الشمس (الظهر) يوم التاسع حتى غروب الشمس، والجمع والقصر لصلاة الظهر والعصر، والتفرغ التام للدعاء والتضرع.',
    explanationEn: 'Remain in Arafat boundaries from noon until sunset on 9th Dhul Hijjah, offering combined prayers and engaging in earnest Dua.',
    sunanAr: ['الجمع والقصر بين الظهر والعصر في وقت الظهر', 'الوقوف عند جبل الرحمة أو داخل المخيم مع استقبال القبلة', 'رفع اليدين بالإلحاح في الدعاء والتضرع'],
    mistakesAr: ['الخروج من عرفات قبل غروب الشمس', 'الظن بأن تسلق جبل الرحمة واجب شرعي', 'الاشتغال بالتصوير واللغو عن الدعاء']
  },
  {
    id: 'step-muzdalifah',
    number: 5,
    titleAr: 'المبيت بمزدلفة وجمع الحصى (ليلة 10 ذو الحجة)',
    titleEn: 'Night at Muzdalifah & Gathering Pebbles',
    locationAr: 'المشعر الحرام - مزدلفة',
    type: 'muzdalifah',
    duaAr: 'فَإِذَا أَفَضْتُم مِّنْ عَرَفَاتٍ فَاذْكُرُوا اللَّهَ عِندَ الْمَشْعَرِ الْحَرَامِ.',
    duaEn: 'Faidha afadtum min Arafatin fadhkurullaha indal-Mash’aril-Haram...',
    explanationAr: 'الانطلاق من عرفات بعد الغروب إلى مزدلفة، وصلاة المغرب والعشاء جمعاً وقصراً، والمبيت بها حتى الفجر، وجمع الجمار (الحصى) لرمي جمرة العقبة.',
    explanationEn: 'Proceed to Muzdalifah after sunset, offer Maghrib & Isha combined, spend the night, and gather pebbles for Jamarat.',
    sunanAr: ['صلاة المغرب والعشاء فور الوصول لمزدلفة', 'النوم والراحة لالتقاط الأنفاس ليوم النحر', 'جمع 7 حصيات لجمرة العقبة الكبرى'],
    mistakesAr: ['غسل الحصى بالماء (لا يشرع)', 'ترك المبيت بمزدلفة لغير أصحاب الأعذار']
  },
  {
    id: 'step-jamarat',
    number: 6,
    titleAr: 'رمي جمرة العقبة والتحلل من الإحرام',
    titleEn: 'Ramy al-Jamarat & Tahallul (10th Dhul Hijjah)',
    locationAr: 'منشأة الجمرات بمنى',
    type: 'jamarat',
    duaAr: 'اللَّهُ أَكْبَرُ (مع كل حصاة)، اللَّهُمَّ اجْعَلْهُ حَجًّا مَبْرُورًا وَذَنْبًا مَغْفُورًا.',
    duaEn: 'Allahu Akbar with each pebble thrown...',
    explanationAr: 'رمي جمرة العقبة الكبرى بسبع حصيات متعاقبة مع التكبير مع كل حصاة، ثم ذبح الهدي، ثم الحلق أو التقصير للتحلل الأصغر.',
    explanationEn: 'Throw 7 pebbles at Jamarat al-Aqaba with Takbeer, sacrifice livestock, shave/trim hair to achieve first Tahallul.',
    sunanAr: ['الرمي من بطن الوادي وجعل مكة عن اليسار ومنا عن اليمين', 'التكبير مع كل حصاة', 'الحلق للرجال أفضل من التقصير'],
    mistakesAr: ['رمي الأحذية أو الحجارة الكبيرة', 'رمي الحصى دفعة واحدة بدلاً من حصاة حصاة']
  }
];

export const RitualSimulator: React.FC<RitualSimulatorProps> = ({ currentLang }) => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(1); // 0-based
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [animProgress, setAnimProgress] = useState<number>(10); // 0 to 100%
  const [currentLap, setCurrentLap] = useState<number>(1);
  const [simSpeed, setSimSpeed] = useState<number>(1);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';
  const activeStep = SIMULATOR_STEPS[activeStepIndex];

  // Animation interval loop
  useEffect(() => {
    let interval: any = null;

    if (isPlaying) {
      interval = setInterval(() => {
        setAnimProgress((prev) => {
          if (prev >= 100) {
            // Check if step has laps (e.g. Tawaf or Sa'i)
            if (activeStep.lapsCount && currentLap < activeStep.lapsCount) {
              setCurrentLap((l) => l + 1);
              return 0;
            } else {
              setIsPlaying(false);
              return 100;
            }
          }
          return prev + 2 * simSpeed;
        });
      }, 100);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isPlaying, activeStepIndex, currentLap, simSpeed, activeStep.lapsCount]);

  const handleSelectStep = (index: number) => {
    stopAllSpeech();
    setIsPlayingAudio(false);
    setActiveStepIndex(index);
    setAnimProgress(0);
    setCurrentLap(1);
    setIsPlaying(false);
  };

  const togglePlayAudioDua = () => {
    if (isPlayingAudio) {
      stopAllSpeech();
      setIsPlayingAudio(false);
      return;
    }

    setIsPlayingAudio(true);
    const speechText = `${isRtl ? 'دعاء وتلبية الخطوة:' : 'Ritual prayer:'} ${activeStep.duaAr}. ${activeStep.explanationAr}`;

    speakWithMaleVoice(
      speechText,
      'ar-SA',
      () => setIsPlayingAudio(false),
      () => setIsPlayingAudio(false)
    );
  };

  // Render 2D Visual Canvas for active step type
  const renderVisualCanvas = () => {
    switch (activeStep.type) {
      case 'tawaf':
        return (
          <div className="relative w-full h-64 bg-gradient-to-b from-[#101E17] via-[#0B1711] to-[#060D09] rounded-2xl border border-[#D4AF37]/50 flex items-center justify-center overflow-hidden shadow-inner">
            {/* Concentric Circles around Kaaba */}
            <div className="absolute w-52 h-52 border border-dashed border-[#C5A059]/30 rounded-full animate-spin-slow"></div>
            <div className="absolute w-40 h-40 border border-emerald-500/20 rounded-full"></div>
            <div className="absolute w-28 h-28 border border-[#D4AF37]/40 rounded-full"></div>

            {/* The Kaaba Centerpiece */}
            <div className="w-16 h-16 bg-black border-2 border-[#D4AF37] rounded-lg shadow-2xl flex flex-col items-center justify-center relative z-10">
              <div className="w-full h-2.5 bg-gradient-to-r from-[#D4AF37] via-[#FFF1C5] to-[#D4AF37]"></div>
              <span className="text-[10px] font-black text-[#D4AF37] mt-1 font-display">الكعبة</span>
            </div>

            {/* Black Stone Starting Line */}
            <div className="absolute bottom-6 right-1/2 w-0.5 h-20 bg-gradient-to-t from-red-500 to-amber-400 z-0 opacity-80"></div>
            <span className="absolute bottom-2 text-[10px] font-bold text-amber-300 font-mono">
              خط الحجر الأسود (البداية)
            </span>

            {/* Moving Pilgrim Dot */}
            {(() => {
              const angleRad = ((animProgress / 100) * 360 - 90) * (Math.PI / 180);
              const radius = 75; // px
              const x = Math.cos(angleRad) * radius;
              const y = Math.sin(angleRad) * radius;

              return (
                <div
                  className="absolute w-7 h-7 bg-amber-400 border-2 border-white rounded-full flex items-center justify-center shadow-lg transition-all duration-100 z-20"
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                >
                  <span className="text-[9px] font-black text-black">👤</span>
                </div>
              );
            })()}

            {/* Circuit Counter */}
            <div className="absolute top-3 left-3 bg-[#04160E] px-3 py-1.5 rounded-xl border border-amber-400/40 text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <span>{isRtl ? `الشوط ${currentLap} من 7` : `Circuit ${currentLap} / 7`}</span>
            </div>
          </div>
        );

      case 'sai':
        return (
          <div className="relative w-full h-64 bg-gradient-to-b from-[#0F1E17] to-[#07130D] rounded-2xl border border-[#D4AF37]/50 p-4 flex flex-col justify-between overflow-hidden shadow-inner">
            {/* Safa & Marwah Corridor */}
            <div className="flex items-center justify-between z-10">
              <div className="bg-[#1C3D2B] border-2 border-amber-400 p-2.5 rounded-2xl text-center shadow">
                <span className="text-xl block">⛰️</span>
                <span className="text-xs font-extrabold text-amber-300">جبل الصفا</span>
              </div>

              <div className="bg-[#1C3D2B] border-2 border-amber-400 p-2.5 rounded-2xl text-center shadow">
                <span className="text-xl block">⛰️</span>
                <span className="text-xs font-extrabold text-amber-300">جبل المروة</span>
              </div>
            </div>

            {/* Green Zone Indicator in Middle */}
            <div className="relative w-full bg-[#082216] h-20 rounded-xl border border-[#1B4B34] flex items-center justify-center my-2">
              <div className="absolute w-1/3 bg-emerald-500/20 border-x-2 border-emerald-400 h-full flex items-center justify-center">
                <span className="text-[10px] font-bold text-emerald-300 animate-pulse">
                  الميلين الأخضرين (موضع الهرولة) 🏃
                </span>
              </div>

              {/* Pilgrim Position */}
              <div
                className="absolute w-8 h-8 bg-amber-400 border-2 border-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-100 z-20"
                style={{
                  left: `${animProgress}%`,
                  transform: 'translateX(-50%)'
                }}
              >
                <span className="text-xs">🚶</span>
              </div>
            </div>

            {/* Sa'i Round Counter */}
            <div className="flex items-center justify-between text-xs font-bold text-amber-300 bg-[#051810] p-2 rounded-xl border border-amber-500/30">
              <span>{isRtl ? `الشوط الحركي الحالي: ${currentLap} من 7` : `Round ${currentLap} / 7`}</span>
              <span>{animProgress < 50 ? (isRtl ? 'الانطلاق نحو المروة ➡️' : 'Heading to Marwah') : (isRtl ? 'العودة نحو الصفا ⬅️' : 'Heading to Safa')}</span>
            </div>
          </div>
        );

      case 'arafat':
        return (
          <div className="relative w-full h-64 bg-gradient-to-b from-[#221A0F] via-[#18110A] to-[#0D0905] rounded-2xl border border-amber-500/50 p-4 flex flex-col items-center justify-center overflow-hidden shadow-inner space-y-3">
            <div className="text-center space-y-1">
              <span className="text-4xl block animate-bounce">⛰️☀️</span>
              <h4 className="font-extrabold text-amber-300 text-sm font-display">
                صعيد عرفات الطاهر • جبل الرحمة
              </h4>
              <p className="text-xs text-amber-100/80">
                التضرع والإكثار من الدعاء والابتهال من الزوال حتى غروب الشمس
              </p>
            </div>

            <div className="w-full bg-[#3D2C1A]/60 h-3 rounded-full overflow-hidden border border-amber-500/40">
              <div
                className="bg-gradient-to-r from-[#D4AF37] to-amber-300 h-full rounded-full transition-all duration-300"
                style={{ width: `${animProgress}%` }}
              ></div>
            </div>

            <span className="text-xs font-mono font-bold text-amber-300">
              {isRtl ? `مرحلة الوقوف والدعاء: ${Math.round(animProgress)}%` : `Standing Progress: ${Math.round(animProgress)}%`}
            </span>
          </div>
        );

      default:
        return (
          <div className="relative w-full h-64 bg-gradient-to-b from-[#12221A] to-[#0A1610] rounded-2xl border border-[#D4AF37]/50 p-6 flex flex-col items-center justify-center text-center space-y-3 shadow-inner">
            <div className="w-16 h-16 rounded-3xl bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-amber-300 text-3xl shadow">
              🕋
            </div>
            <h4 className="font-extrabold text-amber-300 text-base font-display">
              {activeStep.titleAr}
            </h4>
            <p className="text-xs text-emerald-200 max-w-md">
              {activeStep.explanationAr}
            </p>
          </div>
        );
    }
  };

  return (
    <div className="bg-gradient-to-b from-[#0F1E16] via-[#09160E] to-[#050D08] border-2 border-[#D4AF37]/60 rounded-3xl p-5 sm:p-6 text-white shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C5A059]/30 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shrink-0 shadow-lg">
            <Sparkles className="w-6 h-6 text-amber-300 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-black text-amber-300 text-lg sm:text-xl font-display">
                {isRtl ? 'محاكي المناسك الرسومي التفاعلي 🎬' : 'Interactive Rituals Motion Simulator'}
              </h2>
              <span className="bg-amber-400 text-black text-[10px] px-2.5 py-0.5 rounded-full font-black shadow">
                {isRtl ? 'توضيح رسومي متقدم 🎥' : 'Visual Animation'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
              {isRtl
                ? 'محاكي تفاعلي يعرض كل خطوة من خطوات الحج والعمرة مع حركة افتراضية تفاعلية لتسهيل الفهم قبل البدء.'
                : 'Visual animated simulator displaying step-by-step Hajj and Umrah procedures.'}
            </p>
          </div>
        </div>
      </div>

      {/* Step Selector Horizontal Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {SIMULATOR_STEPS.map((st, idx) => (
          <button
            key={st.id}
            onClick={() => handleSelectStep(idx)}
            className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap shrink-0 flex items-center gap-2 border ${
              activeStepIndex === idx
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black border-amber-300 shadow-lg font-extrabold scale-105'
                : 'bg-[#061810] text-[#A0C0B0] border-[#184532] hover:bg-[#0C2A1C] hover:text-white'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-black/20 flex items-center justify-center text-[10px] font-mono">
              {st.number}
            </span>
            <span>{isRtl ? st.titleAr : st.titleEn}</span>
          </button>
        ))}
      </div>

      {/* Main Simulation View Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: 2D Visual Canvas & Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {renderVisualCanvas()}

          {/* Simulation Controls Bar */}
          <div className="bg-[#051810] border border-[#1A4B34] rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 text-black font-extrabold text-xs rounded-xl shadow hover:bg-amber-300 transition flex items-center gap-1.5"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black" />}
                <span>{isPlaying ? (isRtl ? 'إيقاف مؤقت ⏸️' : 'Pause') : (isRtl ? 'تشغيل المحاكاة ▶️' : 'Play Simulation')}</span>
              </button>

              <button
                onClick={() => {
                  setAnimProgress(0);
                  setCurrentLap(1);
                  setIsPlaying(false);
                }}
                className="p-2 bg-[#092518] text-amber-300 rounded-xl border border-amber-500/30 hover:bg-[#0E3523] transition"
                title={isRtl ? 'إعادة تعيين' : 'Reset'}
              >
                <RotateCw className="w-4 h-4" />
              </button>
            </div>

            {/* Speed Control */}
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-200">
              <span>{isRtl ? 'سرعة المحاكاة:' : 'Speed:'}</span>
              {[1, 2, 4].map((spd) => (
                <button
                  key={spd}
                  onClick={() => setSimSpeed(spd)}
                  className={`px-2 py-1 rounded-lg font-mono text-[11px] ${
                    simSpeed === spd ? 'bg-amber-400 text-black font-extrabold' : 'bg-[#082216] text-[#888]'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Step Fiqh & Audio Dua (5 cols) */}
        <div className="lg:col-span-5 bg-[#071810] border border-[#C5A059]/40 rounded-2xl p-5 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-emerald-900 pb-3">
            <div>
              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block">
                📍 {activeStep.locationAr}
              </span>
              <h3 className="font-black text-amber-200 text-base font-display">
                {activeStep.titleAr}
              </h3>
            </div>

            <button
              onClick={togglePlayAudioDua}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow ${
                isPlayingAudio
                  ? 'bg-amber-400 text-black border border-amber-300 animate-pulse font-extrabold'
                  : 'bg-[#153324] text-amber-300 border border-amber-500/30 hover:bg-[#1D4430]'
              }`}
            >
              {isPlayingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isPlayingAudio ? (isRtl ? 'إيقاف الصوت ⏸️' : 'Stop') : (isRtl ? 'استماع للدعاء 🔊' : 'Listen Dua')}</span>
            </button>
          </div>

          {/* Explanation */}
          <div className="space-y-1">
            <span className="text-xs font-bold text-emerald-300 block">
              💡 {isRtl ? 'شرح وطريقة الأداء الصحيحة:' : 'Step Explanation:'}
            </span>
            <p className="text-xs text-emerald-100/90 leading-relaxed font-sans bg-[#04120C] p-3 rounded-xl border border-emerald-950">
              {activeStep.explanationAr}
            </p>
          </div>

          {/* Dua Text */}
          <div className="bg-gradient-to-r from-amber-950/50 to-emerald-950/50 border border-amber-400/40 p-3.5 rounded-xl space-y-1">
            <span className="text-[11px] font-bold text-amber-300 block">
              🤲 {isRtl ? 'الدعاء والتكبير المأثور:' : 'Recommended Dua:'}
            </span>
            <p className="text-xs sm:text-sm text-amber-100 font-serif leading-relaxed font-bold">
              "{activeStep.duaAr}"
            </p>
          </div>

          {/* Sunan & Mistakes */}
          <div className="space-y-2 text-xs">
            <div className="space-y-1">
              <span className="font-bold text-emerald-300 block">✨ {isRtl ? 'من مستحبات وسنن هذه الخطوة:' : 'Sunan:'}</span>
              <ul className="list-disc list-inside text-emerald-100/80 space-y-0.5">
                {activeStep.sunanAr.map((sn, idx) => (
                  <li key={idx}>{sn}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-1 pt-1">
              <span className="font-bold text-red-300 block">⚠️ {isRtl ? 'أخطاء شائعة يجب تجنبها:' : 'Common Mistakes:'}</span>
              <ul className="list-disc list-inside text-red-200/80 space-y-0.5">
                {activeStep.mistakesAr.map((mst, idx) => (
                  <li key={idx}>{mst}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
