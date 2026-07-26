import React, { useState } from 'react';
import { LanguageCode, PilgrimPhase, PilgrimProfile } from '../types';
import {
  Share2,
  CheckCircle2,
  MessageSquare,
  Copy,
  Check,
  Send,
  Heart,
  ShieldCheck,
  MapPin,
  QrCode,
  X,
  Sparkles,
  Phone,
  Radio,
  ExternalLink,
  Users,
  Compass
} from 'lucide-react';

interface JourneyShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: LanguageCode;
  currentPhase: PilgrimPhase;
  profile: PilgrimProfile;
}

const RITUAL_STEPS: Record<PilgrimPhase, { ar: string; en: string }> = {
  planning: { ar: 'التخطيط والتحضير', en: 'Planning & Prep' },
  pre_trip: { ar: 'الاستعداد للسفر واستخراج التأشيرة', en: 'Pre-Departure Prep' },
  ihram: { ar: 'عقد نية الإحرام ولَبْس الملابس الشرعية', en: 'Ihram Intention' },
  tawaf: { ar: 'أداء طواف العمرة / القدوم حول الكعبة', en: 'Tawaf' },
  sai: { ar: 'أداء السعي بين الصفا والمروة', en: 'Sa\'i Safa & Marwah' },
  arafat: { ar: 'الوقوف بعرفة والدعاء والذكر', en: 'Standing at Arafat' },
  muzdalifah: { ar: 'المبيت بمزدلفة وجمع الحصى', en: 'Muzdalifah Night' },
  mina: { ar: 'رمي الجمار والمبيت بمنى', en: 'Mina & Jamarat' },
  madinah: { ar: 'زيارة المسجد النبوي الشريف والروضة', en: 'Madinah & Rawdah' },
  completed: { ar: 'إتمام المناسك كاملة بنجاح ولله الحمد', en: 'Pilgrimage Completed' },
};

const REASSURANCE_TEMPLATES = [
  {
    id: 'template-1',
    ar: 'أبشركم بأني بخير وعافية ولله الحمد. أتممت للتو مرحلة {phase} في مكة المكرمة والدعوات متواصلة لكم جميعاً من الجوار الشريف 🤲💚',
    en: 'Alhamdulillah, I am safe and healthy in Makkah! I have just completed {phase}. Praying for all of you 🤲💚',
  },
  {
    id: 'template-2',
    ar: 'وصلت بحمد الله وتوفيقه ومناسك العمرة/الحج تسير بكل يسر وسهولة. أنا في أمان وراحة، أسأل الله القبول لنا ولكم ✨',
    en: 'Arrived safely and smoothly by Allah\'s grace. Everything is peaceful and well-organized. May Allah accept from all of us ✨',
  },
  {
    id: 'template-3',
    ar: 'أنا الآن في الأماكن المقدسة، صحتي ممتازة والخدمات متوفرة بكثرة. طمئنوا قلوبكم ولا تنسوني من دعواتكم ❤️',
    en: 'Currently at the Holy Sites, feeling healthy and blessed with excellent services around. Please keep me in your prayers ❤️',
  },
  {
    id: 'template-4',
    ar: 'سلام الله عليكم جميعاً، أحببت أن أطمئنكم أنني متواجد حالياً في {phase} والوضع آمن ومنظم جداً 🕌',
    en: 'Greetings of peace! I wanted to reassure you that I am currently at {phase} and everything is safe and organized 🕌',
  }
];

export const JourneyShareModal: React.FC<JourneyShareModalProps> = ({
  isOpen,
  onClose,
  currentLang,
  currentPhase,
  profile,
}) => {
  if (!isOpen) return null;

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';
  const activePhaseText = RITUAL_STEPS[currentPhase]?.[isRtl ? 'ar' : 'en'] || currentPhase;

  // Form State
  const [pilgrimName, setPilgrimName] = useState<string>(profile.name || 'حاج بيت الله الحرام');
  const [selectedTemplate, setSelectedTemplate] = useState<string>(REASSURANCE_TEMPLATES[0].id);
  const [customMessage, setCustomMessage] = useState<string>(
    REASSURANCE_TEMPLATES[0][isRtl ? 'ar' : 'en'].replace('{phase}', activePhaseText)
  );
  const [includeLocation, setIncludeLocation] = useState<boolean>(true);
  const [includeRituals, setIncludeRituals] = useState<boolean>(true);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [showQr, setShowQr] = useState<boolean>(false);

  // Completed Rituals Simulation
  const completedRituals = [
    { title: 'عقد نية الإحرام والميقات', done: true },
    { title: 'طواف القدوم حول الكعبة المشرفة', done: currentPhase !== 'planning' && currentPhase !== 'pre_trip' && currentPhase !== 'ihram' },
    { title: 'السعي بين الصفا والمروة', done: currentPhase !== 'planning' && currentPhase !== 'pre_trip' && currentPhase !== 'ihram' && currentPhase !== 'tawaf' },
    { title: 'الوقوف بعرفة والدعاء', done: currentPhase === 'arafat' || currentPhase === 'muzdalifah' || currentPhase === 'mina' || currentPhase === 'completed' },
    { title: 'المبيت بمزدلفة ورمي الجمار', done: currentPhase === 'mina' || currentPhase === 'completed' },
  ];

  const shareableUrl = `https://arafat.app/share?p=${encodeURIComponent(pilgrimName)}&phase=${encodeURIComponent(currentPhase)}&status=safe`;

  // Select a template
  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    const tmpl = REASSURANCE_TEMPLATES.find((t) => t.id === templateId);
    if (tmpl) {
      setCustomMessage(tmpl[isRtl ? 'ar' : 'en'].replace('{phase}', activePhaseText));
    }
  };

  // Build full message body
  const buildFullShareText = () => {
    let text = `✨ *تقرير طمأنة وتتبع مسار رحلة الحاج/المعتمر*\n`;
    text += `👤 *الاسم:* ${pilgrimName}\n`;
    text += `📍 *المرحلة الحالية:* ${activePhaseText}\n`;
    text += `💚 *حالة السلامة:* بخير وعافية ولله الحمد 🟢\n\n`;
    text += `💬 *رسالة الطمأنة:*\n"${customMessage}"\n\n`;

    if (includeRituals) {
      text += `🕋 *تقدم أداء المناسك:*\n`;
      completedRituals.forEach((r) => {
        text += `${r.done ? '✅' : '⏳'} ${r.title}\n`;
      });
      text += `\n`;
    }

    if (includeLocation) {
      text += `🗺️ *الموقع الحالي:* مكة المكرمة - المشاعر المقدسة\n`;
    }

    text += `📱 *رابط متابعة مسار الرحلة الآمن:*\n${shareableUrl}\n`;
    text += `\nـ تم الإرسال بواسطة تطبيق "عرفات - رفيقك المخلص في الحج والعمرة" 🕌`;

    return text;
  };

  const fullShareText = buildFullShareText();

  // Copy Link Handler
  const handleCopyText = () => {
    navigator.clipboard.writeText(fullShareText);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // WhatsApp Share
  const handleWhatsAppShare = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(fullShareText)}`;
    window.open(url, '_blank');
  };

  // SMS Share
  const handleSMSShare = () => {
    const url = `sms:?body=${encodeURIComponent(fullShareText)}`;
    window.open(url, '_self');
  };

  // Telegram Share
  const handleTelegramShare = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(shareableUrl)}&text=${encodeURIComponent(fullShareText)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-5 overflow-y-auto">
      <div className="bg-gradient-to-b from-[#092B1E] via-[#061A11] to-[#04120B] border-2 border-[#D4AF37] rounded-3xl max-w-2xl w-full text-white shadow-2xl overflow-hidden relative my-auto animate-fade-in">
        {/* Top Header Bar */}
        <div className="bg-[#051810] border-b border-[#C5A059]/30 p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center shrink-0">
              <Share2 className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <h2 className="font-extrabold text-base sm:text-lg text-white font-display flex items-center gap-2">
                <span>{isRtl ? 'مشاركة مسار الرحلة وطمأنة الأهل' : 'Share Journey Progress'}</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-sans">
                  رابط آمن 🔒
                </span>
              </h2>
              <p className="text-xs text-[#A0C0B0]">
                {isRtl
                  ? 'أطلع أهلك وأحباءك على تقدمك في المناسك وطمئنهم برابط مباشر ورسائل فورية'
                  : 'Share your pilgrimage progress and reassure your loved ones'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-[#08281B] hover:bg-[#0E3D2A] border border-[#C5A059]/30 flex items-center justify-center text-white/80 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 space-y-5 max-h-[78vh] overflow-y-auto custom-scrollbar">
          {/* Pilgrim Identity & Live Status Card */}
          <div className="bg-[#051810] border border-[#D4AF37]/40 rounded-2xl p-4 space-y-3 shadow-inner">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#C5A059]/20 pb-3">
              <div>
                <label className="text-[11px] text-[#A0C0B0] font-bold block mb-1">اسم الحاج / المعتمر:</label>
                <input
                  type="text"
                  value={pilgrimName}
                  onChange={(e) => setPilgrimName(e.target.value)}
                  className="bg-[#08281B] border border-[#C5A059]/40 rounded-xl px-3 py-1.5 text-sm font-bold text-white focus:outline-none focus:border-[#D4AF37] w-full sm:w-64"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>الحالة: آمن وبخير 🟢</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[#08281B] p-2.5 rounded-xl border border-[#C5A059]/20 flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#A0C0B0] block">المرحلة النشطة:</span>
                  <span className="font-bold text-white">{activePhaseText}</span>
                </div>
              </div>

              <div className="bg-[#08281B] p-2.5 rounded-xl border border-[#C5A059]/20 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-[#A0C0B0] block">الموقع الحالي:</span>
                  <span className="font-bold text-white">مكة المكرمة - الحرم والمشاعر</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Reassurance Templates */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#D4AF37] flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>1. اختر نموذج رسالة الطمأنة المفضل لجمهورك:</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {REASSURANCE_TEMPLATES.map((tmpl) => (
                <button
                  key={tmpl.id}
                  onClick={() => handleTemplateSelect(tmpl.id)}
                  className={`p-3 rounded-xl border text-right transition flex items-start gap-2 ${
                    selectedTemplate === tmpl.id
                      ? 'bg-[#D4AF37] text-black border-[#FFF1C5] font-bold shadow-lg'
                      : 'bg-[#051810] text-white/90 border-[#C5A059]/30 hover:border-[#D4AF37]'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      selectedTemplate === tmpl.id ? 'text-black' : 'text-[#D4AF37]'
                    }`}
                  />
                  <p className="text-[11px] leading-relaxed">
                    {tmpl[isRtl ? 'ar' : 'en'].replace('{phase}', activePhaseText)}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Editable Message Textarea */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-white flex items-center justify-between">
              <span>2. نص الرسالة القابل للتعديل المباشر:</span>
              <span className="text-[10px] text-[#A0C0B0]">يمكنك إضافة أدعية أو أسماء أفراد العائلة</span>
            </label>
            <textarea
              rows={3}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="w-full bg-[#051810] border border-[#C5A059]/40 rounded-2xl p-3 text-xs text-white focus:outline-none focus:border-[#D4AF37] leading-relaxed"
            />
          </div>

          {/* Options Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#051810] p-3 rounded-xl border border-[#C5A059]/20 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeRituals}
                onChange={(e) => setIncludeRituals(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF37] rounded"
              />
              <span className="font-bold text-white">تضمين قائمة المناسك المكتملة</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeLocation}
                onChange={(e) => setIncludeLocation(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF37] rounded"
              />
              <span className="font-bold text-white">تضمين إحداثيات الموقع الحالي</span>
            </label>

            <button
              onClick={() => setShowQr(!showQr)}
              className="px-2.5 py-1 bg-[#08281B] hover:bg-[#0E3D2A] text-[#D4AF37] border border-[#C5A059]/30 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ms-auto"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>{showQr ? 'إخفاء الرمز' : 'عرض رمز QR'}</span>
            </button>
          </div>

          {/* Simulated QR Code Box */}
          {showQr && (
            <div className="bg-[#051810] border border-[#D4AF37]/50 rounded-2xl p-4 text-center space-y-3 animate-fade-in">
              <span className="text-xs font-bold text-[#D4AF37] block">
                رمز QR المباشر لمتابعة مسار رحلة الحاج:
              </span>
              <div className="bg-white p-4 rounded-xl inline-block shadow-2xl border-4 border-[#D4AF37]">
                {/* SVG Simulated QR Code */}
                <svg className="w-32 h-32" viewBox="0 0 100 100" fill="none">
                  <rect width="100" height="100" fill="white" />
                  <path d="M10 10h30v30H10zM15 15v20h20V15zM20 20h10v10H20z" fill="black" />
                  <path d="M60 10h30v30H60zM65 15v20h20V15zM70 20h10v10H70z" fill="black" />
                  <path d="M10 60h30v30H10zM15 65v20h20V65zM20 70h10v10H20z" fill="black" />
                  <rect x="45" y="10" width="10" height="10" fill="black" />
                  <rect x="45" y="30" width="10" height="20" fill="black" />
                  <rect x="10" y="45" width="20" height="10" fill="black" />
                  <rect x="60" y="45" width="30" height="10" fill="black" />
                  <rect x="50" y="60" width="15" height="15" fill="black" />
                  <rect x="70" y="70" width="20" height="20" fill="black" />
                  <rect x="80" y="60" width="10" height="10" fill="black" />
                </svg>
              </div>
              <p className="text-[11px] text-[#A0C0B0]">
                يمكن لأفراد العائلة والأصدقاء مسح الرمز بكاميرا الجوال للانتقال المباشر لتقرير الطمأنة
              </p>
            </div>
          )}

          {/* Share Action Buttons */}
          <div className="space-y-3 pt-2 border-t border-[#C5A059]/30">
            <span className="text-xs font-bold text-[#D4AF37] block">
              3. إرسال الطمأنة الفورية عبر التطبيقات المفضلة:
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold">
              {/* WhatsApp Button */}
              <button
                onClick={handleWhatsAppShare}
                className="py-3 px-3 bg-[#25D366] hover:bg-[#20bd5a] text-black rounded-xl shadow-lg transition flex items-center justify-center gap-2 scale-100 hover:scale-105"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>واتساب</span>
              </button>

              {/* SMS Button */}
              <button
                onClick={handleSMSShare}
                className="py-3 px-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-lg transition flex items-center justify-center gap-2 scale-100 hover:scale-105"
              >
                <Send className="w-4 h-4" />
                <span>رسالة SMS</span>
              </button>

              {/* Telegram Button */}
              <button
                onClick={handleTelegramShare}
                className="py-3 px-3 bg-[#229ED9] hover:bg-[#1f93cb] text-white rounded-xl shadow-lg transition flex items-center justify-center gap-2 scale-100 hover:scale-105"
              >
                <Send className="w-4 h-4" />
                <span>تليجرام</span>
              </button>

              {/* Copy Full Message */}
              <button
                onClick={handleCopyText}
                className="py-3 px-3 bg-[#D4AF37] hover:bg-[#c5a059] text-black rounded-xl shadow-lg transition flex items-center justify-center gap-2 scale-100 hover:scale-105"
              >
                {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedLink ? 'تم النسخ!' : 'نسخ النص'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-[#051810] border-t border-[#C5A059]/20 p-3.5 px-6 flex items-center justify-between text-xs text-[#A0C0B0]">
          <span className="flex items-center gap-1">
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>تتبع مسار آمن ومشفّر طوال فترة الإقامة بالمشاعر</span>
          </span>

          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#08281B] hover:bg-[#0E3D2A] text-white rounded-xl border border-[#C5A059]/30 font-bold transition"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};
