import React, { useState, useEffect } from 'react';
import { LanguageCode } from '../types';
import { QURAN_SURAHS } from '../data/quran';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  Clock,
  Bell,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Volume2,
  Play,
  RotateCw,
  Award,
  Calendar,
  Check
} from 'lucide-react';

interface QuranKhatmahTrackerProps {
  currentLang: LanguageCode;
}

const STORAGE_KHATMAH_KEY = 'arafaat_quran_khatmah_state';

interface KhatmahState {
  targetDays: number; // e.g. 7, 10, 30
  currentJuz: number; // 1 to 30
  currentPage: number; // 1 to 604
  bookmarkSurahId: string;
  bookmarkPage: number;
  bookmarkAyah: number;
  completedJuz: number[]; // e.g. [1, 2, 3]
  reminderEnabled: boolean;
  reminderTime: string; // "05:30"
}

export const QuranKhatmahTracker: React.FC<QuranKhatmahTrackerProps> = ({ currentLang }) => {
  const [khatmah, setKhatmah] = useState<KhatmahState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KHATMAH_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return {
      targetDays: 7,
      currentJuz: 1,
      currentPage: 1,
      bookmarkSurahId: '1',
      bookmarkPage: 1,
      bookmarkAyah: 1,
      completedJuz: [1],
      reminderEnabled: true,
      reminderTime: '05:30'
    };
  });

  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KHATMAH_KEY, JSON.stringify(khatmah));
    } catch (e) {
      console.error(e);
    }
  }, [khatmah]);

  const toggleJuzCompleted = (juzNumber: number) => {
    setKhatmah((prev) => {
      const isCompleted = prev.completedJuz.includes(juzNumber);
      const updated = isCompleted
        ? prev.completedJuz.filter((j) => j !== juzNumber)
        : [...prev.completedJuz, juzNumber];

      return { ...prev, completedJuz: updated };
    });
  };

  const setBookmark = (surahId: string, pageNum: number, ayahNum: number) => {
    setKhatmah((prev) => ({
      ...prev,
      bookmarkSurahId: surahId,
      bookmarkPage: pageNum,
      bookmarkAyah: ayahNum
    }));

    const surahObj = QURAN_SURAHS.find((s) => s.id === surahId);
    const surahName = surahObj ? (isRtl ? surahObj.nameAr : surahObj.nameEn) : 'سورة';

    setNotificationMsg(
      isRtl
        ? `تم حفظ العلامة المرجعية عند ${surahName} - آية ${ayahNum} (صفحة ${pageNum}) 📌`
        : `Bookmark saved at ${surahName} - Ayah ${ayahNum} (Page ${pageNum}) 📌`
    );

    setTimeout(() => setNotificationMsg(null), 3000);
  };

  const totalPages = 604;
  const completedCount = khatmah.completedJuz.length;
  const progressPercent = Math.round((completedCount / 30) * 100);
  const pagesPerDay = Math.ceil(totalPages / (khatmah.targetDays || 7));
  const juzPerDay = (30 / (khatmah.targetDays || 7)).toFixed(1);

  const bookmarkSurah = QURAN_SURAHS.find((s) => s.id === khatmah.bookmarkSurahId) || QURAN_SURAHS[0];

  return (
    <div className="bg-gradient-to-b from-[#101D16] via-[#0B1610] to-[#060D09] border-2 border-[#D4AF37]/60 rounded-3xl p-5 sm:p-6 text-white shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C5A059]/30 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shrink-0 shadow-lg">
            <Award className="w-6 h-6 text-amber-300 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-black text-amber-300 text-lg sm:text-xl font-display">
                {isRtl ? 'ختمة الحج والعمرة والورد اليومي 📖' : 'Hajj Quran Khatmah & Daily Wird Tracker'}
              </h2>
              <span className="bg-amber-400 text-black text-[10px] px-2.5 py-0.5 rounded-full font-black shadow">
                {isRtl ? 'تنبيهات ذكية 🔔' : 'Smart Reminders'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
              {isRtl
                ? 'نظم جدول قراءتك للقرآن الكريم أثناء الحج أو العمرة مع خاصية العلامة المرجعية والتنبيهات اليومية لمتابعة الورد.'
                : 'Plan your Quran reading during Hajj or Umrah with bookmarks and daily reminders.'}
            </p>
          </div>
        </div>

        {/* Target Selection */}
        <div className="bg-[#04160E] p-2 rounded-2xl border border-amber-500/30 flex items-center gap-2 text-xs font-bold">
          <Calendar className="w-4 h-4 text-amber-300" />
          <span>{isRtl ? 'هدف الختمة:' : 'Target:'}</span>
          <select
            value={khatmah.targetDays}
            onChange={(e) => setKhatmah({ ...khatmah, targetDays: Number(e.target.value) })}
            className="bg-[#082216] text-amber-300 font-extrabold rounded-lg px-2 py-1 border border-amber-400/40 focus:outline-none"
          >
            <option value={7}>{isRtl ? '7 أيام (ختمة الحج)' : '7 Days'}</option>
            <option value={10}>{isRtl ? '10 أيام' : '10 Days'}</option>
            <option value={15}>{isRtl ? '15 يوم' : '15 Days'}</option>
            <option value={30}>{isRtl ? '30 يوم' : '30 Days'}</option>
          </select>
        </div>
      </div>

      {/* Bookmark Banner */}
      {notificationMsg && (
        <div className="bg-emerald-900 text-emerald-100 p-3 rounded-2xl border border-emerald-400 text-xs font-bold flex items-center justify-between shadow-lg animate-fade-in">
          <span>{notificationMsg}</span>
          <Check className="w-4 h-4 text-emerald-300" />
        </div>
      )}

      {/* Progress & Bookmark Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Progress Box */}
        <div className="bg-gradient-to-r from-[#071E13] to-[#04130C] border border-[#C5A059]/40 rounded-2xl p-4 space-y-3 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-300" />
              {isRtl ? 'نسبة إنجاز الختمة المباركة' : 'Khatmah Completion Rate'}
            </span>
            <span className="text-lg font-black font-mono text-amber-300">{progressPercent}%</span>
          </div>

          <div className="w-full bg-[#030D08] h-3.5 rounded-full overflow-hidden border border-[#1B4B34] p-0.5">
            <div
              className="bg-gradient-to-r from-[#C5A059] to-[#D4AF37] h-full rounded-full transition-all duration-500 shadow-md"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-emerald-200/90 font-medium pt-1">
            <span>
              {isRtl ? `الأجزاء المكتملة: ${completedCount} من 30 أجزاء` : `Completed: ${completedCount} / 30 Juz`}
            </span>
            <span>
              {isRtl ? `المعدل اليومي: ${juzPerDay} جزء (${pagesPerDay} صفحة/يوم)` : `${pagesPerDay} pages/day`}
            </span>
          </div>
        </div>

        {/* Current Bookmark Card */}
        <div className="bg-gradient-to-r from-[#172E21] to-[#0D1F16] border border-amber-400/50 rounded-2xl p-4 space-y-2 shadow-xl relative flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-amber-300 fill-amber-300" />
              <div>
                <span className="text-[10px] text-amber-300 font-bold uppercase block">
                  {isRtl ? 'العلامة المرجعية الحالية 📌' : 'Current Bookmark'}
                </span>
                <h3 className="font-extrabold text-white text-base font-display">
                  {isRtl ? bookmarkSurah.nameAr : bookmarkSurah.nameEn}
                </h3>
              </div>
            </div>

            <span className="text-xs font-bold text-amber-200 bg-[#061810] px-2.5 py-1 rounded-lg border border-amber-400/30 font-mono">
              {isRtl ? `صفحة ${khatmah.bookmarkPage} • آية ${khatmah.bookmarkAyah}` : `Page ${khatmah.bookmarkPage}`}
            </span>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-emerald-900">
            <span className="text-xs text-emerald-200 font-medium">
              {isRtl ? 'مكان التوقف الأخير لتيسير العودة فور فتح التطبيق' : 'Quick resume point'}
            </span>

            <button
              onClick={() => {
                const nextAyah = khatmah.bookmarkAyah + 1;
                setBookmark(khatmah.bookmarkSurahId, khatmah.bookmarkPage, nextAyah);
              }}
              className="px-3 py-1 bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs rounded-xl shadow transition"
            >
              {isRtl ? 'تحديث العلامة للموقع الحالي 📍' : 'Update Bookmark'}
            </button>
          </div>
        </div>
      </div>

      {/* Daily Smart Reminders Settings */}
      <div className="bg-[#051810] border border-[#1C4D38] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
            <Bell className="w-5 h-5 text-amber-300 animate-bounce" />
          </div>
          <div>
            <h4 className="font-bold text-amber-300 text-sm">
              {isRtl ? 'التنبيهات الذكية لمتابعة الورد اليومي' : 'Smart Daily Wird Reminders'}
            </h4>
            <p className="text-xs text-emerald-200/80">
              {isRtl
                ? 'إرسال تنبيه ذكي لتذكيرك بقراءة ورد اليوم من القرآن في الأوقات الفاضلة.'
                : 'Get periodic reminders to stay consistent with your Quran reading.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="time"
            value={khatmah.reminderTime}
            onChange={(e) => setKhatmah({ ...khatmah, reminderTime: e.target.value })}
            className="bg-[#092317] text-amber-300 font-bold text-xs px-2.5 py-1.5 rounded-xl border border-amber-400/40 focus:outline-none font-mono"
          />

          <button
            onClick={() => {
              const updated = !khatmah.reminderEnabled;
              setKhatmah({ ...khatmah, reminderEnabled: updated });
              setNotificationMsg(
                updated
                  ? (isRtl ? 'تم تفعيل التنبيهات الذكية للورد اليومي 🔔' : 'Reminders Enabled')
                  : (isRtl ? 'تم إيقاف التنبيهات المؤقتة 🔕' : 'Reminders Disabled')
              );
              setTimeout(() => setNotificationMsg(null), 2500);
            }}
            className={`px-3.5 py-1.5 rounded-xl font-bold text-xs transition border ${
              khatmah.reminderEnabled
                ? 'bg-emerald-500 text-black border-emerald-400 font-extrabold shadow'
                : 'bg-[#152B1E] text-[#AAA] border-[#225239]'
            }`}
          >
            {khatmah.reminderEnabled
              ? isRtl ? 'مُفَعَّل 🔔' : 'Enabled'
              : isRtl ? 'معطل 🔕' : 'Disabled'}
          </button>
        </div>
      </div>

      {/* 30 Juz Interactive Checkbox Tracker */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-amber-300 text-sm font-display flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-amber-300" />
            <span>{isRtl ? 'متابعة قراءة أجزاء القرآن الثلاثين (1-30)' : '30 Juz Interactive Checklist'}</span>
          </h3>
          <span className="text-xs text-emerald-300 font-mono font-bold">
            {completedCount} / 30 {isRtl ? 'أجزاء مكتملة' : 'completed'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-2.5">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((juzNum) => {
            const isCompleted = khatmah.completedJuz.includes(juzNum);
            return (
              <button
                key={juzNum}
                onClick={() => toggleJuzCompleted(juzNum)}
                className={`p-3 rounded-2xl border transition-all duration-200 flex flex-col items-center justify-center space-y-1 ${
                  isCompleted
                    ? 'bg-gradient-to-b from-[#1C432E] to-[#0E281C] border-emerald-400 text-white shadow-lg ring-1 ring-emerald-400/40'
                    : 'bg-[#081F15] hover:bg-[#0E2C1E] border-[#1C4D38] text-[#AAAAAA]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[10px] font-mono text-amber-300/90 font-bold">
                    جزء {juzNum}
                  </span>
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-emerald-700/60"></div>
                  )}
                </div>

                <span className={`text-xs font-bold ${isCompleted ? 'text-amber-200' : 'text-[#888888]'}`}>
                  {isCompleted ? (isRtl ? 'تم المقروء ✔️' : 'Done') : (isRtl ? 'انقر للمتابعة' : 'Mark done')}
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const estimatedPage = (juzNum - 1) * 20 + 2;
                    setBookmark(String((juzNum * 4) % 114 || 1), estimatedPage, 1);
                  }}
                  className="text-[9px] text-amber-400/80 hover:text-amber-300 underline pt-1"
                >
                  {isRtl ? 'حفظ علامة هنا 📌' : 'Set bookmark'}
                </button>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
