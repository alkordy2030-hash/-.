import React, { useState, useEffect } from 'react';
import { LanguageCode } from '../types';
import {
  BookOpen,
  Plus,
  Trash2,
  Calendar,
  Sparkles,
  Heart,
  Share2,
  CheckCircle2,
  Search,
  Tag,
  PenTool,
  Clock,
  Camera,
  X,
  Copy,
  Check
} from 'lucide-react';

export interface JournalEntry {
  id: string;
  date: string;
  time: string;
  title: string;
  content: string;
  stage: string;
  mood: 'peaceful' | 'grateful' | 'moved' | 'hopeful' | 'blessed';
  duaRecorded?: string;
  location?: string;
  createdAt: number;
}

interface BlessedJournalProps {
  currentLang: LanguageCode;
}

const STORAGE_KEY = 'arafaat_blessed_journal_entries';

const DEFAULT_STAGES = [
  { id: 'ihram', nameAr: 'يوم الإحرام والنية', nameEn: 'Day of Ihram & Niyyah' },
  { id: 'tawaf', nameAr: 'طواف القدوم والعمرة', nameEn: 'Tawaf Al-Qudum / Umrah' },
  { id: 'sai', nameAr: 'السعي بين الصفا والمروة', nameEn: 'Sa’i (Safa & Marwah)' },
  { id: 'arafat', nameAr: 'يوم عرفة المشهود', nameEn: 'Blessed Day of Arafat' },
  { id: 'muzdalifah', nameAr: 'المبيت بمزدلفة', nameEn: 'Night in Muzdalifah' },
  { id: 'mina', nameAr: 'أيام التشريق ومخيمات منى', nameEn: 'Days of Tashreeq in Mina' },
  { id: 'madinah', nameAr: 'زيارة المسجد النبوي والروضة', nameEn: 'Madinah & Rawdah Visit' },
  { id: 'wadaa', nameAr: 'طواف الوداع واستكمال الرحلة', nameEn: 'Tawaf Al-Wadaa' }
];

const INITIAL_ENTRIES: JournalEntry[] = [
  {
    id: 'entry-1',
    date: new Date().toISOString().split('T')[0],
    time: '08:30 ص',
    title: 'وصول بحفظ الله إلى مكة المكرمة لبدء مناسك العمرة',
    content: 'شعور لا يوصف برؤية الكعبة المشرفة لأول مرة.. فاضت العينان بالدموع ولهج اللسان بالدعاء للوالدين والأهل والأمة الإسلامية. نسأل الله القبول والرضوان.',
    stage: 'طواف القدوم والعمرة',
    mood: 'moved',
    duaRecorded: 'اللهم زد هذا البيت تشريفاً وتعظيماً وتكريماً ومهابة، وزد من شرفه وكرمه ممن حجه أو اعتمره تشريفاً وتكريماً وتكريماً ورباً.',
    location: 'الصحن الشريف - المسجد الحرام',
    createdAt: Date.now() - 86400000
  }
];

export const BlessedJournal: React.FC<BlessedJournalProps> = ({ currentLang }) => {
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_ENTRIES;
  });

  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStageFilter, setSelectedStageFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // New Entry Form State
  const [newTitle, setNewTitle] = useState<string>('');
  const [newContent, setNewContent] = useState<string>('');
  const [newStage, setNewStage] = useState<string>(DEFAULT_STAGES[0].nameAr);
  const [newMood, setNewMood] = useState<'peaceful' | 'grateful' | 'moved' | 'hopeful' | 'blessed'>('peaceful');
  const [newDua, setNewDua] = useState<string>('');
  const [newLocation, setNewLocation] = useState<string>('المسجد الحرام - مكة المكرمة');

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (e) {
      console.error(e);
    }
  }, [entries]);

  const handleCreateEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const now = new Date();
    const formattedDate = now.toISOString().split('T')[0];
    const formattedTime = now.toLocaleTimeString(isRtl ? 'ar-SA' : 'en-US', { hour: '2-digit', minute: '2-digit' });

    const newEntry: JournalEntry = {
      id: `journal-${Date.now()}`,
      date: formattedDate,
      time: formattedTime,
      title: newTitle.trim(),
      content: newContent.trim(),
      stage: newStage,
      mood: newMood,
      duaRecorded: newDua.trim() || undefined,
      location: newLocation.trim() || undefined,
      createdAt: Date.now()
    };

    setEntries([newEntry, ...entries]);

    // Reset Form
    setNewTitle('');
    setNewContent('');
    setNewDua('');
    setShowAddModal(false);
  };

  const handleDeleteEntry = (id: string) => {
    if (window.confirm(isRtl ? 'هل أنت تأكد من حذف هذه الخاطرة من يومياتك المباركة؟' : 'Are you sure you want to delete this memory?')) {
      setEntries(entries.filter((e) => e.id !== id));
    }
  };

  const handleCopyEntry = (entry: JournalEntry) => {
    const textToCopy = `✨ ${entry.title}\n📅 ${entry.date} - ${entry.time} | 📍 ${entry.location || 'الحرمين الشريفين'}\n\n${entry.content}\n\n${entry.duaRecorded ? `🤲 دعائي المأثور: ${entry.duaRecorded}\n` : ''}— مدوّنة في يومياتي المباركة عبر تطبيق عرفات 🕋`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(entry.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredEntries = entries.filter((e) => {
    const matchesStage = selectedStageFilter === 'all' || e.stage === selectedStageFilter;
    const matchesSearch =
      searchQuery.trim() === '' ||
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (e.duaRecorded && e.duaRecorded.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStage && matchesSearch;
  });

  const getMoodBadge = (mood: JournalEntry['mood']) => {
    switch (mood) {
      case 'moved':
        return { labelAr: 'خاشع ومتأثر 😭', labelEn: 'Deeply Moved', color: 'bg-indigo-950 text-indigo-300 border-indigo-700/50' };
      case 'grateful':
        return { labelAr: 'حامد وشاكر 🤲', labelEn: 'Grateful', color: 'bg-emerald-950 text-emerald-300 border-emerald-700/50' };
      case 'blessed':
        return { labelAr: 'مستبشر ومحظوظ ✨', labelEn: 'Blessed', color: 'bg-amber-950 text-amber-300 border-amber-700/50' };
      case 'hopeful':
        return { labelAr: 'راجٍ ومستبشر 🌅', labelEn: 'Hopeful', color: 'bg-teal-950 text-teal-300 border-teal-700/50' };
      default:
        return { labelAr: 'مطمئن وساكن 🌿', labelEn: 'Peaceful', color: 'bg-emerald-900 text-emerald-200 border-emerald-600/40' };
    }
  };

  return (
    <div className="bg-gradient-to-b from-[#14231A] via-[#0E1B13] to-[#08120D] border-2 border-[#D4AF37]/60 rounded-3xl p-5 sm:p-6 text-white shadow-2xl relative overflow-hidden space-y-6">
      {/* Background Islamic Ornaments */}
      <div className="absolute -top-16 -right-16 w-52 h-52 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C5A059]/30 pb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shrink-0 shadow-lg">
            <BookOpen className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-black text-amber-300 text-lg sm:text-xl font-display">
                {isRtl ? 'يومياتي المباركة وخواطر الرحلة 📖' : 'My Blessed Journal & Pilgrim Memories'}
              </h2>
              <span className="bg-amber-400 text-black text-[10px] px-2.5 py-0.5 rounded-full font-black shadow">
                {isRtl ? 'حفظ محلي آمن 🔒' : 'Local Storage'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
              {isRtl
                ? 'دون خواطرك ودعواتك ولحظات التأثر الإيماني خلال رحلتك في المشاعر المقدسة لتظل ذكرى خالدة طوال العمر.'
                : 'Record your spiritual reflections, daily notes, and unforgettable prayers throughout your journey.'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs sm:text-sm rounded-xl shadow-xl transition flex items-center gap-2 active:scale-95 shrink-0"
        >
          <Plus className="w-5 h-5 text-black" />
          <span>{isRtl ? 'تدوين خاطر جديدة ✍️' : 'Add New Entry'}</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#05170F] p-3 rounded-2xl border border-[#C5A059]/30">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedStageFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              selectedStageFilter === 'all'
                ? 'bg-[#D4AF37] text-black shadow font-extrabold'
                : 'bg-[#0E281C] text-[#AAA] hover:text-white'
            }`}
          >
            {isRtl ? 'جميع المراحل 🌟' : 'All Stages'}
          </button>

          {DEFAULT_STAGES.map((st) => (
            <button
              key={st.id}
              onClick={() => setSelectedStageFilter(st.nameAr)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                selectedStageFilter === st.nameAr
                  ? 'bg-[#D4AF37] text-black shadow font-extrabold'
                  : 'bg-[#0E281C] text-[#AAA] hover:text-white'
              }`}
            >
              {isRtl ? st.nameAr : st.nameEn}
            </button>
          ))}
        </div>

        <div className="relative flex-1 max-w-xs min-w-[200px]">
          <Search className="w-4 h-4 text-[#888888] absolute left-3 top-2.5 rtl:right-3 rtl:left-auto" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isRtl ? 'البحث في الخواطر والأدعية...' : 'Search journal & duas...'}
            className="w-full bg-[#081F15] text-white placeholder-[#668877] text-xs rounded-xl pl-9 rtl:pr-9 rtl:pl-3 py-2 border border-[#1A4532] focus:outline-none focus:border-[#D4AF37]"
          />
        </div>
      </div>

      {/* Entries Grid */}
      {filteredEntries.length === 0 ? (
        <div className="text-center py-12 bg-[#051810] rounded-3xl border border-dashed border-[#C5A059]/40 space-y-3 p-6">
          <PenTool className="w-12 h-12 text-[#D4AF37] mx-auto opacity-60 animate-pulse" />
          <h3 className="text-base font-bold text-amber-200">
            {isRtl ? 'لا توجد خواطر أو مدونات حالياً' : 'No journal entries found'}
          </h3>
          <p className="text-xs text-emerald-200/80 max-w-md mx-auto">
            {isRtl
              ? 'اضغط على زر "تدوين خاطر جديدة" لإضافة أول ذكرى أو دعاء تم تدوينه أثناء تواجدك بالبيت الحرام أو المشاعر المقدسة.'
              : 'Click "Add New Entry" to write your first reflection or prayer during your trip.'}
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-amber-400 text-black font-extrabold text-xs rounded-xl shadow-lg hover:bg-amber-300 transition"
          >
            {isRtl ? 'ابدأ التدوين الآن 📝' : 'Start Writing Now'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredEntries.map((entry) => {
            const moodBadge = getMoodBadge(entry.mood);
            return (
              <div
                key={entry.id}
                className="bg-gradient-to-b from-[#091D13] to-[#05140D] border border-[#C5A059]/40 rounded-2xl p-5 space-y-3.5 shadow-xl hover:border-amber-400 transition relative group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Top Bar info */}
                  <div className="flex items-center justify-between border-b border-emerald-900/80 pb-2.5">
                    <span className="text-xs font-mono text-amber-300 bg-[#04160E] px-2.5 py-1 rounded-lg border border-amber-500/30 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-amber-300" />
                      <span>{entry.date}</span>
                      <span className="text-[#888888]">• {entry.time}</span>
                    </span>

                    <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold border ${moodBadge.color}`}>
                      {isRtl ? moodBadge.labelAr : moodBadge.labelEn}
                    </span>
                  </div>

                  {/* Stage & Title */}
                  <div>
                    <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider block mb-1">
                      📍 {entry.stage} {entry.location ? `• ${entry.location}` : ''}
                    </span>
                    <h3 className="font-extrabold text-amber-200 text-base font-display leading-snug">
                      {entry.title}
                    </h3>
                  </div>

                  {/* Content text */}
                  <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-sans whitespace-pre-line bg-[#04160E]/50 p-3 rounded-xl border border-emerald-950">
                    {entry.content}
                  </p>

                  {/* Dua Recorded if available */}
                  {entry.duaRecorded && (
                    <div className="bg-gradient-to-r from-amber-950/60 to-emerald-950/60 border border-amber-400/50 p-3 rounded-xl space-y-1">
                      <span className="text-[11px] font-bold text-amber-300 block">
                        🤲 دعاء وتضرع موثق:
                      </span>
                      <p className="text-xs text-amber-100 font-serif italic">
                        "{entry.duaRecorded}"
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer Controls */}
                <div className="pt-2 border-t border-emerald-900/60 flex items-center justify-between">
                  <button
                    onClick={() => handleCopyEntry(entry)}
                    className="text-xs text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1 transition"
                  >
                    {copiedId === entry.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">{isRtl ? 'تم النسخ!' : 'Copied!'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-amber-300" />
                        <span>{isRtl ? 'مشاركة الذكرى 📲' : 'Share Memory'}</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleDeleteEntry(entry.id)}
                    className="text-xs text-red-400 hover:text-red-300 font-medium flex items-center gap-1 transition opacity-70 group-hover:opacity-100"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{isRtl ? 'حذف' : 'Delete'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Form for Adding Entry */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gradient-to-b from-[#14231A] to-[#0A160F] border-2 border-[#D4AF37] rounded-3xl max-w-lg w-full p-6 text-white shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#C5A059]/40 pb-3">
              <div className="flex items-center gap-2">
                <PenTool className="w-5 h-5 text-amber-300" />
                <h3 className="font-extrabold text-amber-300 text-base font-display">
                  {isRtl ? 'تدوين خاطر جديدة في يومياتي المباركة ✍️' : 'Add New Journal Memory'}
                </h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-full bg-[#081F15] text-[#888] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEntry} className="space-y-4 text-xs sm:text-sm">
              {/* Title */}
              <div>
                <label className="block text-amber-200 font-bold mb-1">
                  {isRtl ? 'عنوان الخاطرة / الذكرى *' : 'Memory Title *'}
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={isRtl ? 'مثال: مشاعري فور دخول الصحن الشريف وطواف القدوم' : 'e.g. My feelings at Tawaf'}
                  className="w-full bg-[#081F15] text-white placeholder-[#557766] rounded-xl px-3.5 py-2.5 border border-[#1C4D38] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Stage & Mood */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-amber-200 font-bold mb-1">
                    {isRtl ? 'مرحلة الرحلة' : 'Journey Stage'}
                  </label>
                  <select
                    value={newStage}
                    onChange={(e) => setNewStage(e.target.value)}
                    className="w-full bg-[#081F15] text-white rounded-xl px-3 py-2 border border-[#1C4D38] focus:outline-none focus:border-[#D4AF37]"
                  >
                    {DEFAULT_STAGES.map((st) => (
                      <option key={st.id} value={st.nameAr}>
                        {isRtl ? st.nameAr : st.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-amber-200 font-bold mb-1">
                    {isRtl ? 'الشعور السائد' : 'Spiritual Mood'}
                  </label>
                  <select
                    value={newMood}
                    onChange={(e) => setNewMood(e.target.value as any)}
                    className="w-full bg-[#081F15] text-white rounded-xl px-3 py-2 border border-[#1C4D38] focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="peaceful">مطمئن وساكن 🌿</option>
                    <option value="grateful">حامد وشاكر 🤲</option>
                    <option value="moved">خاشع ومتأثر 😭</option>
                    <option value="blessed">مستبشر ومحظوظ ✨</option>
                    <option value="hopeful">راجٍ ومستبشر 🌅</option>
                  </select>
                </div>
              </div>

              {/* Content */}
              <div>
                <label className="block text-amber-200 font-bold mb-1">
                  {isRtl ? 'تفاصيل الخاطرة واليوميات *' : 'Journal Content *'}
                </label>
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder={isRtl ? 'اكتب ما تجيش به نفسك، أو ما شاهدته وتعلمته اليوم في المشاعر...' : 'Write your daily notes and spiritual reflections...'}
                  className="w-full bg-[#081F15] text-white placeholder-[#557766] rounded-xl p-3 border border-[#1C4D38] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Dua Recorded */}
              <div>
                <label className="block text-amber-200 font-bold mb-1">
                  {isRtl ? 'دعاء أثر فيك أو دعوت به (اختياري)' : 'Special Prayer / Dua (Optional)'}
                </label>
                <input
                  type="text"
                  value={newDua}
                  onChange={(e) => setNewDua(e.target.value)}
                  placeholder={isRtl ? 'مثال: اللهم آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار' : 'e.g. Rabbana atina fid-dunya hasanah...'}
                  className="w-full bg-[#081F15] text-white placeholder-[#557766] rounded-xl px-3.5 py-2 border border-[#1C4D38] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-amber-200 font-bold mb-1">
                  {isRtl ? 'الموقع أو المعلم' : 'Location'}
                </label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder={isRtl ? 'مثال: المسجد الحرام - باب الملك عبد العزيز' : 'e.g. Makkah - Haram'}
                  className="w-full bg-[#081F15] text-white placeholder-[#557766] rounded-xl px-3.5 py-2 border border-[#1C4D38] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-[#081F15] text-[#AAA] hover:text-white"
                >
                  {isRtl ? 'إلغاء' : 'Cancel'}
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold rounded-xl shadow-lg hover:from-amber-400 hover:to-amber-500 transition"
                >
                  {isRtl ? 'حفظ الخاطرة 💾' : 'Save Memory'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
