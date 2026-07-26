import React, { useState, useRef, useEffect } from 'react';
import { LanguageCode } from '../types';
import { DUA_ITEMS } from '../data/duas';
import { QURAN_SURAHS } from '../data/quran';
import { RECITERS, LIVE_STREAMS, TALBIYAH_TEXTS, TALBIYAH_LINES, Reciter, LiveStream, TalbiyahLine } from '../data/recitersAndStreams';
import { SPIRITUAL_INSIGHTS, SpiritualInsight, getDailyInsight } from '../data/spiritualInsights';
import { speakWithMaleVoice, stopAllSpeech } from '../utils/maleVoiceTTS';
import { AthkarNotificationManager } from './AthkarNotificationManager';
import { QuranKhatmahTracker } from './QuranKhatmahTracker';
import { BlessedJournal } from './BlessedJournal';
import {
  Volume2,
  VolumeX,
  RotateCw,
  Radio,
  Play,
  Pause,
  Repeat,
  Mic,
  Disc,
  Bell,
  Sparkles,
  BookOpen,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SpiritualCompanionProps {
  currentLang: LanguageCode;
}

export const SpiritualCompanion: React.FC<SpiritualCompanionProps> = ({ currentLang }) => {
  const [subTab, setSubTab] = useState<'insights' | 'khatmah' | 'journal' | 'athkar_notifications' | 'talbiyah' | 'live_streams' | 'quran' | 'duas' | 'tasbeeh'>('insights');

  // Daily Spiritual Insight State
  const [insightIndex, setInsightIndex] = useState<number>(() => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
    return Math.abs(dayOfYear) % SPIRITUAL_INSIGHTS.length;
  });
  const [isPlayingInsight, setIsPlayingInsight] = useState<boolean>(false);

  // Duas Filter Category
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Quran & Reciter State
  const [selectedSurahId, setSelectedSurahId] = useState<string>(QURAN_SURAHS[0].id);
  const [selectedReciterId, setSelectedReciterId] = useState<string>('sudais');
  const [isPlayingSurah, setIsPlayingSurah] = useState<boolean>(false);
  const surahAudioRef = useRef<HTMLAudioElement | null>(null);

  // Live Stream State
  const [activeLiveStream, setActiveLiveStream] = useState<LiveStream>(LIVE_STREAMS[0]);
  const [isLivePlaying, setIsLivePlaying] = useState<boolean>(false);
  const liveAudioRef = useRef<HTMLAudioElement | null>(null);

  // Talbiyah State
  const [isTalbiyahPlaying, setIsTalbiyahPlaying] = useState<boolean>(false);
  const [talbiyahRepeatCount, setTalbiyahRepeatCount] = useState<number>(0);
  const [isTalbiyahAutoLoop, setIsTalbiyahAutoLoop] = useState<boolean>(true);
  const [talbiyahMode, setTalbiyahMode] = useState<'lineByLine' | 'continuous'>('lineByLine');
  const [activeTalbiyahLineId, setActiveTalbiyahLineId] = useState<number | null>(null);
  const [isUserTurn, setIsUserTurn] = useState<boolean>(false);
  const [userCountdown, setUserCountdown] = useState<number>(0);

  // Digital Tasbeeh State
  const [tasbeehTarget, setTasbeehTarget] = useState<number>(33);
  const [tasbeehCount, setTasbeehCount] = useState<number>(0);
  const [tasbeehPhrase, setTasbeehPhrase] = useState<string>('سُبْحَانَ اللَّهِ');

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  const stopAllAudioAndSpeech = () => {
    stopAllSpeech();
    if (liveAudioRef.current) {
      liveAudioRef.current.pause();
    }
    if (surahAudioRef.current) {
      surahAudioRef.current.pause();
    }
    setIsLivePlaying(false);
    setIsPlayingSurah(false);
    setIsTalbiyahPlaying(false);
    setIsPlayingInsight(false);
    setActiveTalbiyahLineId(null);
    setIsUserTurn(false);
  };

  const currentInsight = SPIRITUAL_INSIGHTS[insightIndex] || SPIRITUAL_INSIGHTS[0];

  const handlePlayInsightAudio = () => {
    if (isPlayingInsight) {
      stopAllSpeech();
      setIsPlayingInsight(false);
      return;
    }
    stopAllAudioAndSpeech();
    setIsPlayingInsight(true);

    const textToRecite = `${currentInsight.type === 'quran' ? 'آية قرآنية خاشعة عن الصبر والسكينة:' : 'حديث نبوي شريف:'} ${currentInsight.arabicText}. ${currentInsight.lessonAr}`;
    speakWithMaleVoice(
      textToRecite,
      'ar-SA',
      () => setIsPlayingInsight(false),
      () => setIsPlayingInsight(false)
    );
  };

  const handleNextInsight = () => {
    stopAllSpeech();
    setIsPlayingInsight(false);
    setInsightIndex((prev) => (prev + 1) % SPIRITUAL_INSIGHTS.length);
  };

  const handlePrevInsight = () => {
    stopAllSpeech();
    setIsPlayingInsight(false);
    setInsightIndex((prev) => (prev - 1 + SPIRITUAL_INSIGHTS.length) % SPIRITUAL_INSIGHTS.length);
  };

  // Ensure all audio and speech are cancelled when unmounting or switching tabs
  useEffect(() => {
    return () => {
      stopAllAudioAndSpeech();
    };
  }, []);

  const filteredDuas = selectedCategory === 'all'
    ? DUA_ITEMS
    : DUA_ITEMS.filter((d) => d.category === selectedCategory);

  const activeSurah = QURAN_SURAHS.find((s) => s.id === selectedSurahId) || QURAN_SURAHS[0];
  const activeReciter = RECITERS.find((r) => r.id === selectedReciterId) || RECITERS[0];

  // Format Surah ID into 3-digit string for MP3 Quran servers (e.g., "1" -> "001", "114" -> "114")
  const getPaddedSurahId = (id: string): string => {
    const num = parseInt(id, 10) || 1;
    return num.toString().padStart(3, '0');
  };

  // Handle Live Radio Stream Toggle
  const toggleLiveStream = (stream: LiveStream) => {
    stopAllSpeech();
    if (surahAudioRef.current) surahAudioRef.current.pause();
    setIsPlayingSurah(false);

    if (activeLiveStream.id === stream.id && isLivePlaying) {
      if (liveAudioRef.current) {
        liveAudioRef.current.pause();
      }
      setIsLivePlaying(false);
    } else {
      setActiveLiveStream(stream);
      setIsLivePlaying(true);
      if (liveAudioRef.current) {
        liveAudioRef.current.src = stream.streamUrl;
        liveAudioRef.current.play().catch((err) => {
          console.warn('Live stream play failed:', err);
          setIsLivePlaying(false);
        });
      }
    }
  };

  // Handle Surah Recitation Playback (MP3 Stream with Fallback to Voice Synthesis)
  const handlePlaySurahRecitation = () => {
    if (isPlayingSurah) {
      stopAllAudioAndSpeech();
      return;
    }

    stopAllAudioAndSpeech();
    setIsPlayingSurah(true);

    const paddedId = getPaddedSurahId(activeSurah.id);
    const mp3Url = `${activeReciter.serverUrl}/${paddedId}.mp3`;

    if (surahAudioRef.current) {
      surahAudioRef.current.src = mp3Url;
      surahAudioRef.current.play().catch((err) => {
        console.warn('MP3 stream load fallback to Speech Synthesis:', err);
        // Speech synthesis fallback
        const fullText = activeSurah.verses.map((v) => v.textArabic).join(' . ');
        const chantText = `سورة ${activeSurah.nameArabic} . بصوت ${activeReciter.nameAr} . ${fullText}`;

        speakWithMaleVoice(
          chantText,
          'ar-SA',
          () => setIsPlayingSurah(false),
          () => setIsPlayingSurah(false)
        );
      });
    }
  };

  // Interactive Talbiyah Line-By-Line Sequence Engine
  const playTalbiyahLineSequence = (index: number) => {
    if (index >= TALBIYAH_LINES.length) {
      setTalbiyahRepeatCount((prev) => prev + 1);
      if (isTalbiyahAutoLoop) {
        setTimeout(() => {
          playTalbiyahLineSequence(0);
        }, 1500);
      } else {
        setIsTalbiyahPlaying(false);
        setActiveTalbiyahLineId(null);
        setIsUserTurn(false);
      }
      return;
    }

    const currentLine = TALBIYAH_LINES[index];
    setActiveTalbiyahLineId(currentLine.id);
    setIsUserTurn(false);

    speakWithMaleVoice(
      currentLine.textAr,
      'ar-SA',
      () => {
        // Line spoken, now prompt user to repeat!
        setIsUserTurn(true);
        setUserCountdown(4);

        let count = 4;
        const interval = setInterval(() => {
          count -= 1;
          setUserCountdown(count);
          if (count <= 0) {
            clearInterval(interval);
            setIsUserTurn(false);
            // Move to next line
            playTalbiyahLineSequence(index + 1);
          }
        }, 1000);
      },
      () => {
        setIsTalbiyahPlaying(false);
        setActiveTalbiyahLineId(null);
        setIsUserTurn(false);
      }
    );
  };

  // Handle Interactive Talbiyah Toggle
  const handlePlayTalbiyah = () => {
    if (isTalbiyahPlaying) {
      stopAllAudioAndSpeech();
      return;
    }

    stopAllAudioAndSpeech();
    setIsTalbiyahPlaying(true);

    if (talbiyahMode === 'lineByLine') {
      playTalbiyahLineSequence(0);
    } else {
      triggerContinuousTalbiyah();
    }
  };

  const triggerContinuousTalbiyah = () => {
    speakWithMaleVoice(
      TALBIYAH_TEXTS.mainAr,
      'ar-SA',
      () => {
        setTalbiyahRepeatCount((prev) => prev + 1);
        if (isTalbiyahAutoLoop) {
          setTimeout(() => {
            triggerContinuousTalbiyah();
          }, 1200);
        } else {
          setIsTalbiyahPlaying(false);
        }
      },
      () => setIsTalbiyahPlaying(false)
    );
  };

  const handleTasbeehClick = () => {
    setTasbeehCount((prev) => {
      const next = prev + 1;
      if ('vibrate' in navigator) {
        navigator.vibrate(50);
      }
      return next;
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Hidden Audio Elements */}
      <audio ref={liveAudioRef} className="hidden" crossOrigin="anonymous" preload="none" />
      <audio
        ref={surahAudioRef}
        className="hidden"
        onEnded={() => {
          setIsPlayingSurah(false);
        }}
        onError={() => {
          setIsPlayingSurah(false);
        }}
      />

      {/* Global Sound Control Banner */}
      <div className="bg-[#111111] border border-[#C5A059]/30 rounded-2xl p-3.5 px-5 flex flex-wrap items-center justify-between gap-3 text-white shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#D4AF37]">
            <Volume2 className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-xs sm:text-sm font-bold text-[#E0E0E0] block">
              {isRtl ? 'المحرك الصوتي البثي والتلاوات الخاشعة' : 'Audio Engine & Spiritual Recitations'}
            </span>
            <span className="text-[11px] text-[#A0C0B0] block">
              {isRtl ? 'تلاوات كبار المشايخ، البث الحي من الحرمين الشريفين، والتلبية التفاعلية بالصوت' : 'Quranic Recitations, Live Haramain Streams & Interactive Talbiyah'}
            </span>
          </div>
        </div>

        <button
          onClick={stopAllAudioAndSpeech}
          className="px-4 py-2 bg-[#0B2C1F] hover:bg-[#0E3A29] border border-[#C5A059]/40 rounded-xl text-[#D4AF37] text-xs font-bold transition flex items-center gap-2 shadow-md shrink-0"
        >
          <VolumeX className="w-4 h-4 text-[#D4AF37]" />
          <span>{isRtl ? 'إيقاف الأصوات الحالية' : 'Stop Playing Audio'}</span>
        </button>
      </div>

      {/* Main Top Navigation Subtabs Bar */}
      <div className="bg-[#111111] border border-[#222222] rounded-2xl p-2 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-9 gap-1.5 text-xs sm:text-sm font-bold text-white shadow-xl">
        <button
          onClick={() => {
            stopAllAudioAndSpeech();
            setSubTab('insights');
          }}
          className={`py-3 px-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
            subTab === 'insights'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-bold scale-105'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0 animate-pulse" />
          <span className="font-display truncate">{isRtl ? 'إشراقة إيمانية' : 'Insight'}</span>
        </button>

        <button
          onClick={() => {
            stopAllAudioAndSpeech();
            setSubTab('khatmah');
          }}
          className={`py-3 px-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
            subTab === 'khatmah'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-bold scale-105'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <span>📖</span>
          <span className="font-display truncate">{isRtl ? 'ختمة الحج' : 'Khatmah'}</span>
        </button>

        <button
          onClick={() => {
            stopAllAudioAndSpeech();
            setSubTab('journal');
          }}
          className={`py-3 px-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
            subTab === 'journal'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-bold scale-105'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <span>✍️</span>
          <span className="font-display truncate">{isRtl ? 'يومياتي' : 'Journal'}</span>
        </button>

        <button
          onClick={() => {
            stopAllAudioAndSpeech();
            setSubTab('athkar_notifications');
          }}
          className={`py-3 px-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
            subTab === 'athkar_notifications'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-bold scale-105'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <Bell className="w-4 h-4 text-amber-400 shrink-0 animate-pulse" />
          <span className="font-display truncate">{isRtl ? 'الأذكار' : 'Athkar'}</span>
        </button>

        <button
          onClick={() => {
            stopAllAudioAndSpeech();
            setSubTab('talbiyah');
          }}
          className={`py-3 px-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
            subTab === 'talbiyah'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-bold scale-105'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <span>📢</span>
          <span className="font-display truncate">{isRtl ? 'التلبية التفاعلية' : 'Interactive Talbiyah'}</span>
        </button>

        <button
          onClick={() => {
            stopAllAudioAndSpeech();
            setSubTab('live_streams');
          }}
          className={`py-3 px-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
            subTab === 'live_streams'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-bold scale-105'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <Radio className="w-4 h-4 text-rose-500 animate-pulse shrink-0" />
          <span className="font-display truncate">{isRtl ? 'بث الحرمين' : 'Live Streams'}</span>
        </button>

        <button
          onClick={() => {
            stopAllAudioAndSpeech();
            setSubTab('quran');
          }}
          className={`py-3 px-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
            subTab === 'quran'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-bold scale-105'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <span>📖</span>
          <span className="font-display truncate">{isRtl ? 'التلاوات' : 'Reciters'}</span>
        </button>

        <button
          onClick={() => {
            stopAllAudioAndSpeech();
            setSubTab('duas');
          }}
          className={`py-3 px-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
            subTab === 'duas'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-bold scale-105'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <span>🤲</span>
          <span className="font-display truncate">{isRtl ? 'أدعية المناسك' : 'Duas'}</span>
        </button>

        <button
          onClick={() => {
            stopAllAudioAndSpeech();
            setSubTab('tasbeeh');
          }}
          className={`py-3 px-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
            subTab === 'tasbeeh'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-bold scale-105'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <span>📿</span>
          <span className="font-display truncate">{isRtl ? 'السبحة الذكية' : 'Tasbeeh'}</span>
        </button>
      </div>

      {/* KHATMAH TRACKER TAB */}
      {subTab === 'khatmah' && (
        <QuranKhatmahTracker currentLang={currentLang} />
      )}

      {/* BLESSED JOURNAL TAB */}
      {subTab === 'journal' && (
        <BlessedJournal currentLang={currentLang} />
      )}

      {/* 0. DAILY SPIRITUAL INSIGHT TAB (إشراقة إيمانية يومية عن الصبر والسكينة في الحج والعمرة) */}
      {subTab === 'insights' && (
        <div className="bg-gradient-to-b from-[#16291E] via-[#0D1C14] to-[#08120D] border-2 border-[#D4AF37]/60 rounded-3xl p-5 sm:p-6 text-white shadow-2xl relative overflow-hidden space-y-5">
          {/* Background Decorative Pattern */}
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A059]/30 pb-4 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shrink-0 shadow-lg">
                <Sparkles className="w-6 h-6 text-amber-300 animate-spin" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-extrabold text-amber-300 text-lg sm:text-xl font-display">
                    {isRtl ? 'إشراقة إيمانية يومية (الصبر والسكينة في الحج) 🌿' : 'Daily Spiritual Insight (Patience & Serenity)'}
                  </h2>
                  <span className="text-[10px] bg-amber-400 text-black px-2.5 py-0.5 rounded-full font-black animate-pulse shadow">
                    {isRtl ? 'متجددة يومياً 📅' : 'Daily Rotating'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-emerald-200 mt-1">
                  {isRtl ? 'قبس من القرآن الكريم والسنة النبوية الشريفة لبث الطمأنينة والوقار في نفوس ضيوف الرحمن' : 'Daily Quranic Verses & Hadiths fostering peace, patience & tranquility during Hajj'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-amber-200 bg-[#051C13] px-3.5 py-1.5 rounded-xl border border-amber-400/40 font-mono shadow">
                {currentInsight.type === 'quran' ? (isRtl ? '📖 آية قرآنية كريمة' : '📖 Quranic Verse') : (isRtl ? '🕌 حديث نبوي شريف' : '🕌 Prophetic Hadith')}
              </span>
              <span className="text-xs text-amber-300 font-bold bg-[#051C13] px-3 py-1.5 rounded-xl border border-emerald-800">
                {insightIndex + 1} / {SPIRITUAL_INSIGHTS.length}
              </span>
            </div>
          </div>

          {/* Main Content Box: Title + Verse/Hadith */}
          <div className="bg-[#04160F] border border-[#C5A059]/40 p-6 rounded-2xl space-y-4 relative shadow-inner">
            <div className="text-xs font-bold text-amber-300 font-display flex items-center justify-between border-b border-emerald-900/80 pb-2.5">
              <span className="text-sm">{isRtl ? currentInsight.titleAr : currentInsight.titleEn}</span>
              <span className="text-xs text-emerald-300 font-mono bg-[#082419] px-2.5 py-1 rounded-lg border border-emerald-700/50">
                {isRtl ? currentInsight.referenceAr : currentInsight.referenceEn}
              </span>
            </div>

            {/* Arabic Quran/Hadith text */}
            <div className="text-xl sm:text-2xl font-bold text-amber-100 leading-relaxed text-center font-serif py-4 px-3 bg-gradient-to-r from-transparent via-amber-950/30 to-transparent rounded-2xl border border-amber-500/10">
              « {currentInsight.arabicText} »
            </div>

            {/* English translation */}
            <div className="text-xs sm:text-sm text-emerald-200/90 italic text-center border-t border-emerald-900/50 pt-3 font-sans">
              "{currentInsight.translationEn}"
            </div>
          </div>

          {/* Spiritual Lesson / Reflections Box */}
          <div className="bg-gradient-to-r from-amber-950/90 via-[#1A1408] to-[#082217] border border-amber-400/60 p-4 rounded-2xl flex items-start gap-3.5 shadow-lg">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/40 shrink-0">
              <BookOpen className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <span className="text-xs sm:text-sm font-extrabold text-amber-300 block mb-1">
                {isRtl ? '💡 قبس وطمأنينة النفس في المناسك:' : '💡 Reflection & Spiritual Lesson:'}
              </span>
              <p className="text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed">
                {isRtl ? currentInsight.lessonAr : currentInsight.lessonEn}
              </p>
            </div>
          </div>

          {/* Controls: Audio Recitation & Rotation Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              onClick={handlePlayInsightAudio}
              className={`px-5 py-3 rounded-xl border font-bold text-xs sm:text-sm transition flex items-center gap-2.5 shadow-xl active:scale-95 ${
                isPlayingInsight
                  ? 'bg-amber-400 text-black border-amber-300 animate-pulse font-extrabold'
                  : 'bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-700 hover:to-teal-700 text-amber-200 border-amber-400/60'
              }`}
            >
              {isPlayingInsight ? (
                <>
                  <VolumeX className="w-5 h-5 text-black animate-spin" />
                  <span>{isRtl ? 'إيقاف التلاوة الصوتي ⏸️' : 'Stop Recitation ⏸️'}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-5 h-5 text-amber-300" />
                  <span>{isRtl ? 'استماع للتلاوة الخاشعة (صوت رجل وقور) 🎙️' : 'Play Audio Recitation 🎙️'}</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevInsight}
                className="p-3 rounded-xl bg-[#051C13] hover:bg-[#0A2D20] text-amber-200 border border-amber-400/40 transition active:scale-95"
                title={isRtl ? 'الإشراقة السابقة' : 'Previous Insight'}
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleNextInsight}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-950 via-amber-900 to-emerald-950 hover:from-amber-900 hover:to-emerald-900 text-amber-300 border border-amber-400/60 text-xs font-extrabold transition flex items-center gap-2 shadow-md active:scale-95"
              >
                <RotateCw className="w-4 h-4 text-amber-300" />
                <span>{isRtl ? 'إشراقة أخرى 🔄' : 'Next Insight 🔄'}</span>
              </button>

              <button
                onClick={handleNextInsight}
                className="p-3 rounded-xl bg-[#051C13] hover:bg-[#0A2D20] text-amber-200 border border-amber-400/40 transition active:scale-95"
                title={isRtl ? 'الإشراقة التالية' : 'Next Insight'}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 0. ATHKAR NOTIFICATIONS TAB */}
      {subTab === 'athkar_notifications' && (
        <AthkarNotificationManager currentLang={currentLang} />
      )}

      {/* 1. INTERACTIVE TALBIYAH CHANTING TAB (التلبية التفاعلية والترديد مع المساعد) */}
      {subTab === 'talbiyah' && (
        <div className="bg-gradient-to-b from-[#181309] via-[#0F0F0F] to-[#0A0A0A] border border-[#C5A059]/40 rounded-2xl p-6 text-white shadow-2xl space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2A2A2A] pb-4">
            <div>
              <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider block font-mono">
                {isRtl ? 'شعيرة التلبية الصوتية التفاعلية مع عرفات' : 'Interactive Talbiyah Repeat-After-Me Engine'}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#C5A059] font-display mt-0.5">
                {isRtl ? 'التلبية التفاعلية (استمع وردد جملة بـ جملة مع المساعد)' : 'Interactive Talbiyah Chanting'}
              </h2>
            </div>

            <div className="flex items-center gap-2 bg-[#1A1A1A] px-3.5 py-2 rounded-xl border border-[#C5A059]/30 text-xs text-[#C5A059]">
              <Volume2 className="w-4 h-4 text-[#C5A059]" />
              <span>نبرة رجل وقور - أداء خاشع ومتقن</span>
            </div>
          </div>

          {/* Mode Switcher Buttons */}
          <div className="flex items-center justify-center gap-2 bg-[#0A0A0A] p-2 rounded-2xl border border-[#222] max-w-md mx-auto">
            <button
              onClick={() => {
                stopAllAudioAndSpeech();
                setTalbiyahMode('lineByLine');
              }}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                talbiyahMode === 'lineByLine'
                  ? 'bg-[#C5A059] text-black font-extrabold shadow-lg'
                  : 'text-[#AAA] hover:text-white'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>ترديد تفاعلي (جملة بـ جملة)</span>
            </button>

            <button
              onClick={() => {
                stopAllAudioAndSpeech();
                setTalbiyahMode('continuous');
              }}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                talbiyahMode === 'continuous'
                  ? 'bg-[#C5A059] text-black font-extrabold shadow-lg'
                  : 'text-[#AAA] hover:text-white'
              }`}
            >
              <Volume2 className="w-4 h-4" />
              <span>تلبية مستمرة متصلة</span>
            </button>
          </div>

          {/* Line-By-Line Interactive Chanting Display */}
          {talbiyahMode === 'lineByLine' ? (
            <div className="bg-[#0A0A0A] border-2 border-[#C5A059]/50 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
              <div className="text-center space-y-2">
                <span className="text-xs text-[#C5A059] font-mono font-bold">
                  💡 المساعد يلقي الجملة بصوت وقور، ثم يمنحك فرصة الترديد خلفه:
                </span>
              </div>

              {/* Line cards */}
              <div className="grid grid-cols-1 gap-3 max-w-3xl mx-auto">
                {TALBIYAH_LINES.map((line) => {
                  const isActive = activeTalbiyahLineId === line.id;
                  return (
                    <div
                      key={line.id}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all text-center space-y-1 relative ${
                        isActive
                          ? 'bg-gradient-to-r from-[#211B0C] via-[#1A1509] to-[#211B0C] border-[#D4AF37] shadow-2xl scale-[1.02]'
                          : 'bg-[#121212] border-[#222222] opacity-80'
                      }`}
                    >
                      <p className={`text-xl sm:text-2xl font-extrabold font-serif leading-relaxed ${
                        isActive ? 'text-[#FFE28A] drop-shadow-md' : 'text-white'
                      }`}>
                        «{line.textAr}»
                      </p>
                      <p className="text-xs text-[#C5A059] italic font-mono">{line.phonetic}</p>

                      {isActive && (
                        <div className="pt-2 flex items-center justify-center gap-2">
                          {isUserTurn ? (
                            <span className="px-3.5 py-1.5 bg-emerald-950 text-emerald-300 border border-emerald-500/50 rounded-full text-xs font-bold animate-pulse flex items-center gap-1.5">
                              <Mic className="w-4 h-4 text-emerald-400" />
                              <span>دورك الآن: كرر بصوت عالٍ خلف عرفات... ({userCountdown} ث)</span>
                            </span>
                          ) : (
                            <span className="px-3.5 py-1.5 bg-[#C5A059]/20 text-[#FFF1C5] border border-[#C5A059]/40 rounded-full text-xs font-bold animate-pulse flex items-center gap-1.5">
                              <Volume2 className="w-4 h-4 text-[#D4AF37]" />
                              <span>عرفات يتلو الجملة بصوت وقور...</span>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Controls */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={handlePlayTalbiyah}
                  className={`px-7 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base border transition flex items-center gap-3 shadow-2xl ${
                    isTalbiyahPlaying
                      ? 'bg-rose-700 hover:bg-rose-800 text-white border-rose-500 animate-pulse'
                      : 'bg-gradient-to-r from-[#C5A059] to-[#D4AF37] hover:from-[#d8b268] hover:to-[#e6c24d] text-black border-[#C5A059]'
                  }`}
                >
                  {isTalbiyahPlaying ? (
                    <>
                      <VolumeX className="w-5 h-5" />
                      <span>إيقاف الترديد</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-5 h-5 text-black" />
                      <span>🎙️ بدء الترديد التفاعلي (انطق مع عرفات)</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setIsTalbiyahAutoLoop(!isTalbiyahAutoLoop)}
                  className={`px-4 py-3.5 rounded-2xl font-bold text-xs border transition flex items-center gap-2 ${
                    isTalbiyahAutoLoop
                      ? 'bg-[#1F190E] text-[#C5A059] border-[#C5A059]'
                      : 'bg-[#141414] text-[#AAA] border-[#333]'
                  }`}
                >
                  <Repeat className={`w-4 h-4 ${isTalbiyahAutoLoop ? 'text-[#C5A059] animate-spin-slow' : 'text-gray-500'}`} />
                  <span>{isTalbiyahAutoLoop ? 'تكرار الدورة تلقائياً: مفعل ♾️' : 'تكرار الدورة: معطل'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#222] max-w-2xl mx-auto text-xs">
                <div className="bg-[#141414] p-3 rounded-xl border border-[#222] text-center space-y-1">
                  <span className="text-[#888] block">عدد التكرارات المكتملة</span>
                  <span className="text-xl font-extrabold text-[#C5A059]">{talbiyahRepeatCount} مرات</span>
                </div>
                <div className="bg-[#141414] p-3 rounded-xl border border-[#222] text-center space-y-1 col-span-2">
                  <span className="text-[#888] block">فضل التلبية في المناسك</span>
                  <span className="text-[#E0E0E0] font-medium leading-tight block">
                    «ما أَهَلَّ مُهِلٌّ قَطُّ إِلاَّ بُشِّرَ، وَلاَ كَبَّرَ مُكَبِّرٌ قَطُّ إِلاَّ بُشِّرَ قِيلَ: يَا رَسُولَ اللَّهِ بِالْجَنَّةِ؟ قَالَ: نَعَمْ»
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Continuous Talbiyah Box */
            <div className="bg-[#0A0A0A] border-2 border-[#C5A059]/50 rounded-2xl p-6 sm:p-8 text-center space-y-6 shadow-2xl relative overflow-hidden">
              <p className="text-2xl sm:text-4xl font-extrabold text-[#C5A059] leading-loose font-serif tracking-wide drop-shadow-md">
                «{TALBIYAH_TEXTS.mainAr}»
              </p>

              <div className="text-xs text-[#AAA] space-y-1 bg-[#141414] p-4 rounded-xl border border-[#222] max-w-2xl mx-auto">
                <p className="italic text-[#C5A059] font-semibold">{TALBIYAH_TEXTS.mainEn}</p>
                <p className="text-[#E0E0E0]">{TALBIYAH_TEXTS.translationAr}</p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={handlePlayTalbiyah}
                  className={`px-7 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base border transition flex items-center gap-3 shadow-2xl ${
                    isTalbiyahPlaying
                      ? 'bg-rose-700 hover:bg-rose-800 text-white border-rose-500 animate-pulse'
                      : 'bg-gradient-to-r from-[#C5A059] to-[#D4AF37] hover:from-[#d8b268] hover:to-[#e6c24d] text-black border-[#C5A059]'
                  }`}
                >
                  {isTalbiyahPlaying ? (
                    <>
                      <VolumeX className="w-5 h-5" />
                      <span>إيقاف الصوت</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-5 h-5 text-black" />
                      <span>🔊 تشغيل التلبية المستمرة (صوت رجل وقور)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. LIVE RADIO STREAMS TAB (البث القرآني المباشر لإذاعة القرآن وبث الحرمين) */}
      {subTab === 'live_streams' && (
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 text-white shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
                <h3 className="font-bold text-[#C5A059] text-lg font-display">البث القرآني المباشر من مكة المكرمة والمدينة المنورة</h3>
              </div>
              <p className="text-xs text-[#AAA] mt-1">
                استمع الآن للبث الصوتي المباشر لإذاعة القرآن الكريم والصلوات الخمس والأذان مباشرة من المسجد الحرام والمسجد النبوي.
              </p>
            </div>

            {isLivePlaying && (
              <span className="px-3.5 py-1.5 bg-rose-950/90 text-rose-300 border border-rose-500/50 rounded-full text-xs font-extrabold animate-pulse flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
                <span>🔴 بث حي مباشر متصل</span>
              </span>
            )}
          </div>

          {/* Stream Selector Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LIVE_STREAMS.map((stream) => {
              const isSelected = activeLiveStream.id === stream.id;
              const isCurrentPlaying = isSelected && isLivePlaying;

              return (
                <div
                  key={stream.id}
                  className={`p-5 rounded-2xl border transition space-y-3 relative ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#1A160E] to-[#0A0A0A] border-[#C5A059] shadow-2xl'
                      : 'bg-[#0F0F0F] border border-[#222] hover:border-[#333]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] text-[#C5A059] font-bold uppercase tracking-wider block font-mono">
                        📍 {stream.locationAr}
                      </span>
                      <h4 className="font-bold text-white text-base font-display mt-0.5">{stream.titleAr}</h4>
                    </div>
                    <span className="p-2 rounded-xl bg-[#1A1A1A] border border-[#333] text-lg">
                      {stream.type === 'makkah' ? '🕋' : stream.type === 'madinah' ? '🕌' : '📻'}
                    </span>
                  </div>

                  <p className="text-xs text-[#AAA] leading-relaxed">{stream.descriptionAr}</p>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      onClick={() => toggleLiveStream(stream)}
                      className={`px-4 py-2 rounded-xl font-extrabold text-xs border transition flex items-center gap-2 ${
                        isCurrentPlaying
                          ? 'bg-rose-700 hover:bg-rose-800 text-white border-rose-500'
                          : 'bg-[#C5A059] hover:bg-[#d8b268] text-black border-[#C5A059]'
                      }`}
                    >
                      {isCurrentPlaying ? (
                        <>
                          <Pause className="w-4 h-4" />
                          <span>إيقاف البث</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current" />
                          <span>تشغيل البث المباشر</span>
                        </>
                      )}
                    </button>

                    {isCurrentPlaying && (
                      <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold animate-pulse">
                        <Disc className="w-4 h-4 animate-spin-slow" />
                        <span>متصل بالبث الحي</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. QURAN & RECITERS TAB (تلاوات كبار المشايخ وقراء العالم الإسلامي) */}
      {subTab === 'quran' && (
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 text-white shadow-xl space-y-6">
          {/* Reciters Selection Bar */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#C5A059] block font-display">
              🎙️ قائمة كبار المشايخ والقراء (تلاوات صوتية مسجلة وخاشعة):
            </label>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {RECITERS.map((r) => (
                <button
                  key={r.id}
                  onClick={() => {
                    stopAllAudioAndSpeech();
                    setSelectedReciterId(r.id);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    selectedReciterId === r.id
                      ? 'bg-[#C5A059] text-black border-[#C5A059] shadow-lg font-extrabold scale-105'
                      : 'bg-[#0F0F0F] text-[#AAA] border-[#222222] hover:border-[#333]'
                  }`}
                >
                  <span>{r.avatar}</span>
                  <span>{r.nameAr}</span>
                </button>
              ))}
            </div>
            <div className="bg-[#18150F] p-3 rounded-xl border border-[#C5A059]/30 text-xs text-[#D4AF37] flex items-center justify-between gap-2">
              <div>
                <strong>القارئ المختار:</strong> {activeReciter.nameAr} — <span className="text-[#AAA]">{activeReciter.titleAr}</span>
              </div>
              <span className="text-[10px] bg-[#C5A059]/20 border border-[#C5A059]/40 px-2 py-0.5 rounded-lg text-[#FFF1C5]">
                MP3 Audio Stream
              </span>
            </div>
          </div>

          {/* Surah Picker Pills */}
          <div className="space-y-1">
            <span className="text-xs text-[#AAA] font-bold block">اختر السورة للاستماع:</span>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {QURAN_SURAHS.map((surah) => (
                <button
                  key={surah.id}
                  onClick={() => {
                    stopAllAudioAndSpeech();
                    setSelectedSurahId(surah.id);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition whitespace-nowrap shrink-0 ${
                    selectedSurahId === surah.id
                      ? 'bg-[#C5A059] text-black border-[#C5A059] shadow font-bold'
                      : 'bg-[#0F0F0F] text-[#AAA] border-[#222222] hover:border-[#333]'
                  }`}
                >
                  سورة {surah.nameArabic} ({surah.nameEnglish})
                </button>
              ))}
            </div>
          </div>

          {/* Active Surah View & Reciter Audio Control */}
          <div className="bg-[#0F0F0F] border border-[#222222] rounded-2xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2A2A2A] pb-4">
              <div>
                <h3 className="text-2xl font-bold text-[#C5A059] font-serif">سورة {activeSurah.nameArabic}</h3>
                <p className="text-xs text-[#888888] mt-1">
                  {activeSurah.nameEnglish} • {activeSurah.revelationType} • {activeSurah.versesCount} آيات
                </p>
              </div>

              {/* Recitation Audio Play Button */}
              <button
                onClick={handlePlaySurahRecitation}
                className={`px-5 py-3 rounded-xl font-extrabold text-xs sm:text-sm border transition flex items-center gap-2.5 shadow-lg ${
                  isPlayingSurah
                    ? 'bg-rose-700 hover:bg-rose-800 text-white border-rose-500 animate-pulse'
                    : 'bg-[#C5A059] hover:bg-[#d8b268] text-black border-[#C5A059]'
                }`}
              >
                {isPlayingSurah ? (
                  <>
                    <VolumeX className="w-4 h-4" />
                    <span>إيقاف التلاوة</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>استمع لسورة {activeSurah.nameArabic} بصوت ({activeReciter.nameAr})</span>
                  </>
                )}
              </button>
            </div>

            {/* Verses */}
            <div className="space-y-4">
              {activeSurah.verses.map((v) => (
                <div key={v.number} className="bg-[#1A1A1A] border border-[#2A2A2A] p-4.5 rounded-xl space-y-2 text-right hover:border-[#C5A059]/40 transition">
                  <div className="flex items-center justify-between text-xs text-[#C5A059] font-mono">
                    <span>﴿ {v.number} ﴾</span>
                  </div>
                  <p className="text-lg sm:text-2xl font-bold text-white leading-loose font-serif">
                    {v.textArabic}
                  </p>
                  <p className="text-xs italic text-[#C5A059] text-left">{v.transliteration}</p>
                  <p className="text-xs text-[#AAA] text-left">{v.translation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. DUAS TAB */}
      {subTab === 'duas' && (
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 text-white shadow-xl space-y-5">
          {/* Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {[
              { id: 'all', label: 'الجميع' },
              { id: 'tawaf', label: 'طواف' },
              { id: 'sai', label: 'سعي' },
              { id: 'arafat', label: 'عرفة' },
              { id: 'madinah', label: 'الروضة/المدينة' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition whitespace-nowrap shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#C5A059] text-black border-[#C5A059] shadow font-bold'
                    : 'bg-[#0F0F0F] text-[#AAA] border-[#222222] hover:border-[#333]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Dua Cards Feed */}
          <div className="space-y-4">
            {filteredDuas.map((dua) => (
              <div key={dua.id} className="bg-[#0F0F0F] border border-[#222222] rounded-2xl p-4.5 space-y-3 shadow-lg">
                <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-2">
                  <h4 className="font-bold text-[#C5A059] text-sm font-display">{dua.title}</h4>
                  <span className="text-[10px] bg-[#1A1A1A] text-[#C5A059] border border-[#2A2A2A] px-2 py-0.5 rounded-full font-bold">
                    {dua.category.toUpperCase()}
                  </span>
                </div>

                <p className="text-base sm:text-lg font-bold text-[#C5A059] leading-relaxed font-serif text-right">
                  "{dua.arabic}"
                </p>

                <div className="text-xs text-[#AAA] space-y-1 bg-[#1A1A1A] p-3 rounded-xl border border-[#2A2A2A]">
                  <p className="italic text-[#C5A059]">{dua.transliteration}</p>
                  <p className="text-[#E0E0E0]">{dua.translation}</p>
                </div>

                {dua.virtue && (
                  <p className="text-xs text-[#C5A059]/90 bg-[#181510] border border-[#C5A059]/30 p-2 rounded-lg">
                    ✨ {dua.virtue}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. TASBEEH TAB */}
      {subTab === 'tasbeeh' && (
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 text-white shadow-xl max-w-xl mx-auto space-y-6 text-center">
          <h3 className="font-bold text-[#C5A059] text-lg font-display">السبحة الرقمية للذاكرين</h3>

          {/* Preset Phrase Picker */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['سُبْحَانَ اللَّهِ', 'الْحَمْدُ لِلَّهِ', 'اللَّهُ أَكْبَرُ', 'أَسْتَغْفِرُ اللَّهَ', 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ'].map((p) => (
              <button
                key={p}
                onClick={() => {
                  setTasbeehPhrase(p);
                  setTasbeehCount(0);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                  tasbeehPhrase === p
                    ? 'bg-[#C5A059] text-black border-[#C5A059] shadow font-bold'
                    : 'bg-[#0F0F0F] text-[#AAA] border-[#222222] hover:border-[#333]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Active Phrase Display */}
          <div className="bg-[#0F0F0F] border border-[#2A2A2A] rounded-2xl p-6 space-y-4 shadow-inner">
            <span className="text-2xl font-extrabold text-[#C5A059] font-serif block">{tasbeehPhrase}</span>

            {/* Giant Circular Click Button */}
            <button
              onClick={handleTasbeehClick}
              className="w-48 h-48 rounded-full bg-gradient-to-tr from-[#1A1A1A] via-[#2A2A2A] to-[#C5A059] hover:from-[#222] hover:to-[#d8b268] border-8 border-[#0A0A0A] shadow-2xl flex flex-col items-center justify-center mx-auto transition transform active:scale-95 text-white"
            >
              <span className="text-5xl font-black tracking-tight drop-shadow text-[#C5A059]">{tasbeehCount}</span>
              <span className="text-xs text-white font-bold mt-1">انقر للتسبيح</span>
            </button>

            {/* Target Progress */}
            <div className="flex items-center justify-between text-xs text-[#AAA] max-w-xs mx-auto border-t border-[#2A2A2A] pt-3">
              <span>الهدف: {tasbeehTarget}</span>
              <button
                onClick={() => setTasbeehCount(0)}
                className="text-[#C5A059] hover:underline flex items-center gap-1"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>إعادة تصفير العداد</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
