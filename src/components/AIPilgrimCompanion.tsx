import React, { useState, useRef, useEffect } from 'react';
import { LanguageCode, PilgrimPhase, PilgrimProfile } from '../types';
import { Send, Bot, User, Volume2, VolumeX, Sparkles, RefreshCw, MessageSquare, Compass, Heart, HelpCircle, ShieldCheck, Mic, MicOff, BookOpen, Clock, Building2, Bell, RotateCcw, Activity, CheckCircle2, ChevronDown, ChevronUp, Flame, X } from 'lucide-react';
import { speakWithMaleVoice, stopAllSpeech } from '../utils/maleVoiceTTS';

interface AIPilgrimCompanionProps {
  currentLang: LanguageCode;
  currentPhase: PilgrimPhase;
  profile: PilgrimProfile;
  onNavigateTab?: (tab: 'ai_companion' | 'planner' | 'bookings' | 'smart_agent' | 'rituals' | 'madinah_visit' | 'my_location' | 'logistics' | 'spiritual' | 'guardian' | 'translator' | 'health') => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

const QUICK_SUGGESTIONS: Record<LanguageCode, string[]> = {
  ar: [
    '🧳 صمم لي باقة عمرة تفصيلية 7 أيام بميزانية 3500 ريال مع الطيران وفنادق الحرم',
    '✈️🏨 فاوض لي على أفضل سعر حجز فندق قريب من الحرم المكي وتذاكر طيران',
    '🕋 كيف أستعد للعمرة خطوة بخطوة من المطار؟',
    '🤝 ما هي تكتيكات التفاوض المباشر للحصول على خصم في فنادق مكة والمدينة؟',
    '✨ ما هي أفضل الأوقات لتفادي زحام الطواف والسعي بالصحن؟',
  ],
  en: [
    'How do I prepare for Umrah step-by-step?',
    'What do I say at the Black Stone during Tawaf?',
    'I lost my group member, what should I do?',
    'Ruling on using scented soap by accident in Ihram',
    'Best times to avoid crowds during Tawaf?',
  ],
  ur: [
    'عمرہ کی تیاری کا طریقہ بتائیں؟',
    'حجرِ اسود پر کیا دعا پڑھیں؟',
    'اگر ساتھی گم ہو جائے تو کیا کریں؟',
    'احرام میں خوشبودار صابن کا حکم؟',
    'طواف کا بہترین وقت کون سا ہے؟',
  ],
  id: [
    'Bagaimana cara persiapan Umrah langkah demi langkah?',
    'Apa doa di Hajar Aswad saat Tawaf?',
    'Apa yang harus dilakukan jika terpisah dari rombongan?',
    'Hukum memakai sabun wangi saat Ihram?',
    'Waktu terbaik untuk Tawaf menghindari kerumunan?',
  ],
  tr: [
    'Umre hazırlığı adım adım nasıl yapılır?',
    'Hacer-ül Esved\'de ne okunur?',
    'Gruptan ayrılırsam ne yapmalıyım?',
    'İhramda kokulu sabun kullanmanın hükmü nedir?',
    'Tavaf için en sakin saatler nelerdir?',
  ],
  fr: [
    'Comment se préparer à l\'Omra étape par étape?',
    'Que dire devant la Pierre Noire pendant le Tawaf?',
    'Que faire si je perds mon groupe?',
    'Règle sur l\'utilisation de savon parfumé en Ihram?',
    'Meilleurs moments pour éviter la foule?',
  ],
  fa: [
    'چگونه گام به گام برای عمره آماده شوم؟',
    'در حجرالاسود چه دعایی بخوانم؟',
    'اگر از کاروان جدا شدم چه کنم؟',
    'حکم استفاده سهوی از صابون معطر در احرام؟',
    'بهترین زمان برای طواف چه ساعتی است؟',
  ],
  ha: [
    'Ta yaya zan shirya Omra mataki-mataki?',
    'Me zan ce a Dutsen Baƙi lokacin Tawafi?',
    'Menene zan yi idan na rasa rukunina?',
    'Hukuncin amfani da sabulun turare a Ihram?',
    'Wani lokaci ne ya fi kyau don guje wa turmutsisi?',
  ],
  bn: [
    'ধাপে ধাপে ওমরাহ প্রস্তুতি কীভাবে নেব?',
    'হাজরে আসওয়াদে কী দোয়া পড়ব?',
    'দল থেকে বিচ্ছিন্ন হলে কী করব?',
    'ইহরামে সুগন্ধি সাবান ব্যবহারের বিধান কী?',
    'তওয়াফে ভিড় এড়ানোর সেরা সময় কোনটি?',
  ],
};

function getWelcomeMessage(lang: LanguageCode, name: string, country: string): string {
  const userName = name || 'عبد الله بن أحمد';

  if (lang === 'ar') {
    return `مرحباً بك يا ضيف الرحمن [${userName}]! أنا «عرفات»، رفيقك وسندك وعونك الذكي في هذه الرحلة المباركة.
أنا هنا لأرشدك، أُنظّم معلوماتك واحتياجاتك، وأجيب عن كل استفساراتك لحظة بلحظة، لتؤدي مناسكك بكل سكينة وراحة وطمأنينة وأمان، وحتى عودتك سالماً بفضل الله. كيف يمكنني مساعدتك الآن؟`;
  }

  switch (lang) {
    case 'en':
      return `Welcome, guest of the Most Merciful [${userName}]! I am "Arafat", your smart companion and assistant on this blessed journey.
I am here to guide you, organize your information and needs, and answer all your questions moment by moment, so you perform your rituals with peace, comfort, and security until your safe return. How can I help you now?`;
    case 'ur':
      return `خوش آمدید، اے رحمان کے مہمان [${userName}]! میں «عرفات» ہوں، اس مبارک سفر میں آپ کا سمارٹ ساتھی اور مددگار۔`;
    case 'id':
      return `Selamat datang, tamu Allah [${userName}]! Saya «Arafat», pendamping cerdas Anda dalam perjalanan berkah ini.`;
    case 'tr':
      return `Hoş geldiniz, Rahman'ın misafiri [${userName}]! Ben «Arafat», bu mübarek yolculukta akıllı yoldaşınızım.`;
    case 'fr':
      return `Bienvenue, invité du Tout-Miséricordieux [${userName}] ! Je suis «Arafat», votre compagnon intelligent dans ce saint voyage.`;
    default:
      return `مرحباً بك يا ضيف الرحمن [${userName}]! أنا «عرفات»، رفيقك وسندك وعونك الذكي في هذه الرحلة المباركة.
أنا هنا لأرشدك، أُنظّم معلوماتك واحتياجاتك، وأجيب عن كل استفساراتك لحظة بلحظة، لتؤدي مناسكك بكل سكينة وراحة وطمأنينة وأمان، وحتى عودتك سالماً بفضل الله. كيف يمكنني مساعدتك الآن؟`;
  }
}

export const AIPilgrimCompanion: React.FC<AIPilgrimCompanionProps> = ({
  currentLang,
  currentPhase,
  profile,
  onNavigateTab,
}) => {
  const [selectedCountry, setSelectedCountry] = useState<string>(profile.country || 'مصر');
  const [inputText, setInputText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [autoSpeak, setAutoSpeak] = useState<boolean>(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: getWelcomeMessage(currentLang, profile.name, profile.country || 'مصر'),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);

  // Smart Tasbeeh & Istighfar Motion Sensor States
  const [showDhikrModal, setShowDhikrModal] = useState<boolean>(false);
  const [showPrayerModal, setShowPrayerModal] = useState<boolean>(false);
  const [prayerAlertEnabled, setPrayerAlertEnabled] = useState<boolean>(true);
  const [isRestingDetected, setIsRestingDetected] = useState<boolean>(true);
  const [tasbeehCount, setTasbeehCount] = useState<number>(0);
  const [tasbeehTarget, setTasbeehTarget] = useState<number>(33);
  const [selectedThikrIndex, setSelectedThikrIndex] = useState<number>(0);

  const THIKR_PRESETS = [
    { title: 'استغفار', arabic: 'أستغفر الله العظيم وأتوب إليه', reward: 'مغفرة الذنوب وتوسعة الرزق والبركة' },
    { title: 'تسبيح', arabic: 'سبحان الله وبحمده، سبحان الله العظيم', reward: 'خفيفتان على اللسان ثقيلتان في الميزان' },
    { title: 'تهليل وتكبير', arabic: 'لا إله إلا الله، والله أكبر، والحمد لله', reward: 'خير ما قال النبي ﷺ والنبيون قبله' },
    { title: 'الصلاة على النبي', arabic: 'اللهم صلِّ وسلم وبارك على نبينا محمد', reward: 'كفاية الهم وغفران الذنب وقضاء الحاجات' },
  ];

  const handleIncrementTasbeeh = () => {
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(35);
    }
    setTasbeehCount((prev) => prev + 1);
  };

  const getLangCodeForSpeech = (lang: LanguageCode, country?: string): string => {
    if (lang === 'ar') {
      const c = (country || selectedCountry || profile.country || '').toLowerCase();
      if (c.includes('مصر') || c.includes('egypt') || c.includes('مصري')) return 'ar-EG';
      if (c.includes('سعود') || c.includes('saudi') || c.includes('كويت') || c.includes('إمارات') || c.includes('قطر') || c.includes('بحرين') || c.includes('عمان') || c.includes('خليج')) return 'ar-SA';
      if (c.includes('أردن') || c.includes('فلسطين') || c.includes('سوريا') || c.includes('لبنان') || c.includes('شام') || c.includes('jordan') || c.includes('palestine') || c.includes('syria')) return 'ar-JO';
      if (c.includes('مغرب') || c.includes('جزائر') || c.includes('تونس') || c.includes('morocco') || c.includes('algeria')) return 'ar-MA';
      if (c.includes('عراق') || c.includes('iraq')) return 'ar-IQ';
      if (c.includes('سودان') || c.includes('sudan')) return 'ar-SD';
      return 'ar-EG'; // Default to Egyptian dialect if selected, or ar-SA
    }

    switch (lang) {
      case 'ur': return 'ur-PK';
      case 'id': return 'id-ID';
      case 'tr': return 'tr-TR';
      case 'fr': return 'fr-FR';
      case 'fa': return 'fa-IR';
      case 'ha': return 'ha-NG';
      case 'bn': return 'bn-BD';
      default: return 'en-US';
    }
  };

  const handleSpeech = (msgId: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingId === msgId) {
      stopAllSpeech();
      setSpeakingId(null);
      return;
    }

    setSpeakingId(msgId);
    const speechLocale = getLangCodeForSpeech(currentLang, selectedCountry || profile.country);

    speakWithMaleVoice(
      text,
      speechLocale,
      () => setSpeakingId(null),
      () => setSpeakingId(null)
    );
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          language: currentLang,
          context: {
            phase: currentPhase,
            madhhab: profile.madhhab,
            country: selectedCountry || profile.country || 'مصر',
            name: profile.name,
          },
        }),
      });

      const data = await response.json();
      const aiReply = data.reply || (isRtl ? 'أهلاً بك يا ضيف الرحمن. يسعدني إجابتك ومرافقتك في جميع خطوات رحلتك.' : 'Welcome, dear pilgrim. I am glad to assist you in every step.');

      const newAiMsgId = (Date.now() + 1).toString();
      const aiMsg: ChatMessage = {
        id: newAiMsgId,
        sender: 'ai',
        text: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);

      // Automatically speak out loud if autoSpeak is enabled
      if (autoSpeak) {
        setTimeout(() => {
          handleSpeech(newAiMsgId, aiReply);
        }, 300);
      }
    } catch (err) {
      console.error(err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: isRtl ? 'أهلاً بك يا ضيف الرحمن. يمكنك متابعة الطواف والسعي أو الرجوع لبوصلة الخريطة للأمان.' : 'Welcome pilgrim! You can continue Tawaf and Sa’i or check the GPS map.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    if (isListening) {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
      setIsListening(false);
      setVoiceFeedback(null);
      return;
    }

    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert(isRtl ? 'خاصية التعرف الصوتي غير مدعومة في متصفحك حالياً، يرجى كتابة سؤالك.' : 'Voice recognition is not supported on this browser.');
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.lang = getLangCodeForSpeech(currentLang, selectedCountry || profile.country);
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceFeedback(isRtl ? 'جاري الاستماع لسؤالك بالصوت... انطق سؤالك الآن 🎙️' : 'Listening to your voice question... speak now 🎙️');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onerror = (err: any) => {
        console.error('Speech recognition error:', err);
        setIsListening(false);
        setVoiceFeedback(null);
      };

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (transcript) {
          setInputText(transcript);
          setVoiceFeedback(isRtl ? `تم تحويل الصوت: "${transcript}"` : `Transcribed: "${transcript}"`);
          if (event.results[0].isFinal) {
            handleSendMessage(transcript);
            setVoiceFeedback(null);
          }
        }
      };

      recognition.start();
    } catch (e) {
      console.error(e);
      setIsListening(false);
      setVoiceFeedback(null);
    }
  };

  const suggestions = QUICK_SUGGESTIONS[currentLang] || QUICK_SUGGESTIONS['ar'];

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-w-5xl mx-auto bg-[#072218] rounded-2xl border border-[#C5A059]/40 shadow-2xl overflow-hidden islamic-card">
      {/* Top Banner / Companion Identity */}
      <div className="bg-gradient-to-r from-[#0B2C1F] via-[#092217] to-[#051810] p-3.5 border-b border-[#C5A059]/30 flex flex-wrap items-center justify-between gap-2 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shadow-md shrink-0">
            <Bot className="w-5 h-5 text-[#D4AF37] animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-[#D4AF37] text-sm sm:text-base font-display">
                {isRtl ? 'عرفات: مساعد ضيوف الرحمن الذكي' : 'Arafat: Smart Companion for Pilgrims'}
              </h2>
              <span className="text-[10px] bg-[#D4AF37]/20 text-[#FFF1C5] border border-[#D4AF37]/40 px-2 py-0.5 rounded-full flex items-center gap-1 font-semibold shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping"></span>
                يتحدث بلغتك 24/7
              </span>
            </div>
            <p className="text-xs text-[#E0E0E0] opacity-90">
              {isRtl ? 'مساعدك الشخصي الذكي في اداء مناسك الحج والعمره لحظه بلحظه' : 'Your personal smart assistant in performing Hajj & Umrah rituals moment by moment'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Auto-Speak toggle button */}
          <button
            onClick={() => {
              const nextState = !autoSpeak;
              setAutoSpeak(nextState);
              if (!nextState && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                setSpeakingId(null);
              }
            }}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition ${
              autoSpeak
                ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-bold shadow-md'
                : 'bg-[#0B2C1F] text-[#CCC] border-[#C5A059]/30 hover:border-[#D4AF37]'
            }`}
            title="الرد الصوتي الآلي"
          >
            {autoSpeak ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{autoSpeak ? 'الرد الصوتي: مفعل' : 'الرد الصوتي: معطل 🔇'}</span>
          </button>

          <button
            onClick={() => setMessages([messages[0]])}
            className="p-1.5 rounded-xl text-[#E0E0E0] bg-[#0B2C1F] border border-[#C5A059]/30 hover:text-white hover:bg-[#0E3A29] transition"
            title="محادثة جديدة"
          >
            <RefreshCw className="w-4 h-4 text-[#D4AF37]" />
          </button>
        </div>
      </div>

      {/* Dialect and Voice Persona Bar */}
      <div className="bg-[#051C13] border-b border-[#C5A059]/30 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-[#D4AF37] font-bold">
          <Volume2 className="w-4 h-4 text-[#D4AF37]" />
          <span>الصوت والنبرة: <strong className="text-white font-normal">صوت رجل وقور وحكيم (عرفات)</strong></span>
        </div>

        <div className="flex items-center gap-2 text-white">
          <span className="text-[#8AA396] font-medium">لهجة وجنسية الحاج:</span>
          <select
            value={selectedCountry}
            onChange={(e) => {
              const newC = e.target.value;
              setSelectedCountry(newC);
              setMessages([
                {
                  id: 'welcome',
                  sender: 'ai',
                  text: getWelcomeMessage(currentLang, profile.name, newC),
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                },
              ]);
            }}
            className="bg-[#0A291D] text-[#D4AF37] border border-[#C5A059]/50 rounded-lg px-2.5 py-1 text-xs font-bold focus:outline-none cursor-pointer hover:border-[#D4AF37] transition shadow-inner"
          >
            <option value="مصر">🇪🇬 مصر (اللهجة المصرية)</option>
            <option value="السعودية">🇸🇦 السعودية والخليج (اللهجة الخليجية)</option>
            <option value="سوريا">🇸🇾 الشام (سوريا، الأردن، فلسطين، لبنان)</option>
            <option value="المغرب">🇲🇦 المغرب العربي (المغرب، الجزائر، تونس)</option>
            <option value="السودان">🇸🇩 السودان (اللهجة السودانية)</option>
            <option value="العراق">🇮🇶 العراق (اللهجة العراقية)</option>
            <option value="اليمن">🇾🇪 اليمن (اللهجة اليمنية)</option>
            <option value="باكستان">🇵🇰 باكستان (Urdu / أوردو)</option>
            <option value="إندونيسيا">🇮🇩 إندونيسيا (Indonesian)</option>
            <option value="تركيا">🇹🇷 تركيا (Turkish)</option>
            <option value="دولة أخرى">🌐 لغة أخرى / فصحى مبسطة</option>
          </select>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#051810]/95">
        {messages.map((msg) => {
          const isAi = msg.sender === 'ai';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${isAi ? '' : 'flex-row-reverse'}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shrink-0 font-bold shadow-md ${
                  isAi
                    ? 'bg-[#0B2C1F] text-[#D4AF37] border-2 border-[#D4AF37]'
                    : 'bg-[#D4AF37] text-black border border-[#FFF1C5]'
                }`}
              >
                {isAi ? '🕋' : <User className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-3.5 shadow-xl text-sm leading-relaxed ${
                  isAi
                    ? 'bg-[#0A291D] border border-[#C5A059]/40 text-white rounded-tl-none'
                    : 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-bold rounded-tr-none shadow-goldPulse'
                }`}
              >
                <div className="whitespace-pre-line">{msg.text}</div>

                <div className={`mt-2 flex items-center justify-between text-[10px] ${isAi ? 'text-[#C5A059] border-t border-[#C5A059]/20 pt-1.5' : 'text-black/80 border-t border-black/20 pt-1.5'}`}>
                  <span>{msg.timestamp}</span>
                  {isAi && (
                    <button
                      onClick={() => handleSpeech(msg.id, msg.text)}
                      className="px-2 py-0.5 rounded-lg bg-[#072218] hover:bg-[#0E3A29] border border-[#C5A059]/40 text-[#D4AF37] transition flex items-center gap-1 font-semibold"
                      title="استماع صوتي بلغة الزائر"
                    >
                      {speakingId === msg.id ? (
                        <VolumeX className="w-3.5 h-3.5 text-amber-300 animate-bounce" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                      )}
                      <span>{speakingId === msg.id ? 'إيقاف الصوتي' : 'استماع بالصوت'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 text-[#D4AF37] text-xs bg-[#0A291D] border border-[#C5A059]/50 p-3 rounded-2xl w-fit animate-pulse shadow-lg">
            <Sparkles className="w-4 h-4 animate-spin text-[#D4AF37]" />
            <span className="font-semibold text-white">عرفات يتحدث ويحلل إجابتك بلغتك...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Action Navigation Buttons */}
      <div className="p-3 bg-[#082217] border-t border-[#C5A059]/30 flex flex-wrap items-center justify-between sm:justify-start gap-2">
        {/* Button 1: أين موقعي */}
        <button
          onClick={() => {
            if (onNavigateTab) {
              onNavigateTab('my_location');
            } else {
              handleSendMessage('أين موقعي ومكاني الحالي بالنسبة للحرم الفندق؟');
            }
          }}
          className="px-3 py-2 bg-[#0B2C1F] hover:bg-[#0E3A29] text-[#FFF1C5] hover:text-white border border-[#C5A059]/40 hover:border-[#D4AF37] rounded-xl text-xs font-extrabold transition shadow-md flex items-center gap-1.5 shrink-0"
        >
          <Compass className="w-4 h-4 text-[#D4AF37]" />
          <span>{isRtl ? 'أين موقعي' : 'Where Am I'}</span>
        </button>

        {/* Button 2: أداء المناسك */}
        <button
          onClick={() => {
            if (onNavigateTab) {
              onNavigateTab('rituals');
            } else {
              handleSendMessage('ما هي خطوات وخطة أداء المناسك بالترتيب الصحيح؟');
            }
          }}
          className="px-3 py-2 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#E5BF47] hover:to-[#D4AF37] text-black font-extrabold rounded-xl text-xs transition shadow-lg flex items-center gap-1.5 shrink-0 border border-[#FFF1C5]"
        >
          <BookOpen className="w-4 h-4 text-black" />
          <span>{isRtl ? 'أداء المناسك' : 'Rituals Guide'}</span>
        </button>

        {/* Button 3: العداد الذكي للذكر */}
        <button
          onClick={() => setShowDhikrModal(true)}
          className="px-3 py-2 bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 hover:from-emerald-700 hover:to-teal-700 text-amber-200 border border-amber-400/60 rounded-xl text-xs font-extrabold transition shadow-md flex items-center gap-1.5 shrink-0 active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
          <span>{isRtl ? 'العداد الذكي للذكر 📿' : 'Smart Dhikr Counter'}</span>
        </button>

        {/* Button 4: اسأل بصوتك (التسجيل الصوتي) */}
        <button
          onClick={toggleVoiceInput}
          className={`px-3 py-2 border rounded-xl text-xs font-extrabold transition shadow-md flex items-center gap-1.5 shrink-0 ${
            isListening
              ? 'bg-red-600 text-white border-red-400 animate-pulse'
              : 'bg-gradient-to-r from-amber-950 via-amber-900 to-emerald-950 text-amber-200 border-amber-400/70 hover:from-amber-900 hover:to-emerald-900'
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="w-4 h-4 text-white animate-spin" />
              <span>{isRtl ? 'إيقاف التسجيل...' : 'Stop Recording...'}</span>
            </>
          ) : (
            <>
              <Mic className="w-4 h-4 text-amber-300 animate-bounce" />
              <span>{isRtl ? '🎙️ اسأل بالصوت' : '🎙️ Ask by Voice'}</span>
            </>
          )}
        </button>

        {/* Button 5: تنبيهات المناسك ومواقيت الصلاة */}
        <button
          onClick={() => setShowPrayerModal(true)}
          className="px-3 py-2 bg-[#0B2C1F] hover:bg-[#0E3A29] text-amber-200 border border-amber-400/50 rounded-xl text-xs font-extrabold transition shadow-md flex items-center gap-1.5 shrink-0"
        >
          <Bell className="w-4 h-4 text-amber-300" />
          <span>{isRtl ? 'تنبيهات المناسك والصلاة' : 'Ritual Alerts & Prayers'}</span>
          <span className="bg-amber-400 text-black text-[9px] px-1.5 py-0.5 rounded-full font-black">
            12:22م 🔔
          </span>
        </button>

        {/* Button 6: صمم باقتك */}
        <button
          onClick={() => {
            if (onNavigateTab) {
              onNavigateTab('smart_agent');
            } else {
              handleSendMessage('صمم لي باقة عمرة تفصيلية ممتازة بميزانية وخدمات متكاملة');
            }
          }}
          className="px-3 py-2 bg-[#0A291D] hover:bg-[#0E3A29] text-[#FFF1C5] border border-[#C5A059]/40 rounded-xl text-xs font-extrabold transition shadow-md flex items-center gap-1.5 shrink-0"
        >
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>{isRtl ? 'صمم باقتك' : 'Design Package'}</span>
        </button>
      </div>

      {/* Voice Recording Status Bar / Live Audio Wave Indicator */}
      {(isListening || voiceFeedback) && (
        <div className="bg-gradient-to-r from-red-950 via-[#1F0808] to-amber-950 border-t border-red-500/60 px-4 py-2.5 flex items-center justify-between text-xs text-white animate-pulse shadow-inner">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <div className="font-bold text-amber-200">
              {voiceFeedback || (isRtl ? '🎙️ جاري الاستماع لسؤالك بالصوت... انطق سؤالك لعرفات وسيحوله لنص فوراً في الشات' : '🎙️ Listening to your voice... speak your question to Arafat now')}
            </div>
          </div>

          <button
            type="button"
            onClick={toggleVoiceInput}
            className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-extrabold text-[11px] transition shadow flex items-center gap-1"
          >
            <MicOff className="w-3.5 h-3.5" />
            <span>{isRtl ? 'إيقاف التسجيل ⏹️' : 'Stop Recording ⏹️'}</span>
          </button>
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-3 bg-[#072218] border-t border-[#C5A059]/40 flex items-center gap-2"
      >
        {/* Voice Microphone Input button */}
        <button
          type="button"
          onClick={toggleVoiceInput}
          className={`px-3 py-2.5 rounded-xl border transition shadow-md flex items-center gap-1.5 shrink-0 ${
            isListening
              ? 'bg-red-600 border-red-400 text-white animate-pulse'
              : 'bg-[#0B2C1F] hover:bg-[#0E3A29] border-[#C5A059]/40 text-[#D4AF37]'
          }`}
          title={isListening ? 'إيقاف التسجيل الصوتي' : 'اسأل بالصوت (تسجيل صوتي)'}
        >
          {isListening ? (
            <>
              <MicOff className="w-5 h-5 text-white" />
              <span className="text-xs font-black text-white hidden sm:inline">جاري الاستماع...</span>
            </>
          ) : (
            <>
              <Mic className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-xs font-bold text-amber-300 hidden sm:inline">تسجيل صوتي 🎙️</span>
            </>
          )}
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={
            isRtl
              ? 'تحدث بالصوت أو اكتب لعرفات (تصميم باقة العمرة/الحج، أحكام المناسك، تفاوض الفنادق...)'
              : 'Speak or type to Arafat (Umrah/Hajj packages, hotel & flight negotiations...)'
          }
          className="flex-1 bg-[#051810] text-white placeholder-[#8AA396] text-sm rounded-xl px-4 py-2.5 border border-[#C5A059]/40 focus:outline-none focus:border-[#D4AF37] transition font-medium"
        />

        <button
          type="submit"
          disabled={!inputText.trim() || loading}
          className="px-4 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#E5BF47] hover:to-[#D4AF37] text-black font-extrabold rounded-xl transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shrink-0"
        >
          <Send className="w-4 h-4 transform rotate-180" />
        </button>
      </form>

      {/* Smart Tasbeeh & Istighfar Modal Window */}
      {showDhikrModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gradient-to-b from-[#0B2C1F] via-[#072419] to-[#04160F] border-2 border-[#D4AF37] rounded-3xl p-5 max-w-lg w-full shadow-2xl text-white relative animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#C5A059]/40 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                  <Sparkles className="w-5 h-5 text-amber-300 animate-spin" />
                </div>
                <div>
                  <h3 className="font-bold text-amber-300 text-base font-display">
                    العداد الذكي للاستغفار والتسبيح 📿
                  </h3>
                  <p className="text-[11px] text-emerald-200">
                    مستشعر التوقف والانتظار الذكي واستثمار الأوقات بالحرمين
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowDhikrModal(false)}
                className="p-1.5 rounded-full bg-[#051C13] hover:bg-red-950/80 text-amber-200 hover:text-red-300 border border-[#C5A059]/40 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Rest sensor indicator */}
            <div className="flex items-center justify-between bg-[#04160F] p-2.5 rounded-xl border border-emerald-500/30 mb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span>مستشعر التوقف والانتظار:</span>
                <span className="bg-emerald-950/90 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/40 text-[11px]">
                  {isRestingDetected ? 'تم استشعار التوقف والانتظار 🧘‍♂️' : 'حركة تنقل'}
                </span>
              </div>
              <button
                onClick={() => setIsRestingDetected(!isRestingDetected)}
                className="text-[11px] text-amber-200/80 hover:text-amber-200 underline font-medium"
              >
                {isRestingDetected ? 'محاكاة الحركة' : 'حالة الجلوس/الانتظار'}
              </button>
            </div>

            {/* Thikr presets */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              {THIKR_PRESETS.map((preset, idx) => (
                <button
                  key={preset.title}
                  onClick={() => {
                    setSelectedThikrIndex(idx);
                    setTasbeehCount(0);
                  }}
                  className={`p-2 rounded-xl text-xs font-extrabold transition text-center border ${
                    selectedThikrIndex === idx
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black border-[#FFF1C5] shadow-goldPulse'
                      : 'bg-[#0A291D] text-emerald-200 hover:text-white border-[#C5A059]/30 hover:border-[#D4AF37]'
                  }`}
                >
                  {preset.title}
                </button>
              ))}
            </div>

            {/* Active Thikr Display & Reward */}
            <div className="text-center py-3 bg-[#082217] rounded-2xl border border-[#C5A059]/30 mb-4 px-3 shadow-inner">
              <div className="text-amber-300 font-bold text-base sm:text-lg mb-1 leading-relaxed font-serif">
                "{THIKR_PRESETS[selectedThikrIndex].arabic}"
              </div>
              <div className="text-xs text-emerald-300 font-medium">
                ✨ {THIKR_PRESETS[selectedThikrIndex].reward}
              </div>
            </div>

            {/* Target Selection */}
            <div className="flex items-center justify-between mb-4 bg-[#051C13] p-2.5 rounded-xl border border-[#C5A059]/30">
              <span className="text-xs text-amber-200 font-bold">تحديد الهدف:</span>
              <div className="flex items-center gap-1.5">
                {[33, 100, 0].map((target) => (
                  <button
                    key={target}
                    onClick={() => setTasbeehTarget(target)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition border ${
                      tasbeehTarget === target
                        ? 'bg-[#D4AF37] text-black border-amber-300'
                        : 'bg-[#0A291D] text-amber-200/80 border-emerald-800'
                    }`}
                  >
                    {target === 0 ? 'مفتوح' : `${target}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Counter Clicker */}
            <div className="flex items-center justify-center gap-3 my-2">
              <button
                onClick={handleIncrementTasbeeh}
                className="w-full py-4 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold rounded-2xl border-2 border-amber-400 shadow-2xl active:scale-95 transition flex items-center justify-center gap-3 text-lg sm:text-xl"
              >
                <Sparkles className="w-6 h-6 text-amber-300 animate-spin" />
                <span>اضغط للذكر ({tasbeehCount})</span>
              </button>

              <button
                onClick={() => setTasbeehCount(0)}
                className="p-4 rounded-2xl bg-[#0A291D] hover:bg-red-950/60 text-amber-300 hover:text-red-300 border border-[#C5A059]/40 transition shrink-0"
                title="تصفير العداد"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>

            {/* Goal Completion Badge */}
            {tasbeehTarget > 0 && tasbeehCount >= tasbeehTarget && (
              <div className="mt-3 p-2.5 bg-amber-500/20 border border-amber-400/60 rounded-xl text-center text-xs text-amber-200 font-bold flex items-center justify-center gap-2 animate-bounce">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>ما شاء الله! أتممت هدف الذكر ({tasbeehTarget}) تقبل الله طاعتك وأجزل ثوابك 🌟</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Makkah Prayer Times & Ritual Alerts Modal */}
      {showPrayerModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gradient-to-b from-[#0B2C1F] via-[#072419] to-[#04160F] border-2 border-[#D4AF37] rounded-3xl p-5 max-w-lg w-full shadow-2xl text-white relative animate-in fade-in zoom-in-95 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#C5A059]/40">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Bell className="w-5 h-5 text-amber-300 animate-bounce" />
                </div>
                <div>
                  <h3 className="font-bold text-amber-300 text-base font-display flex items-center gap-2">
                    <span>تنبيهات المناسك ومواقيت الصلاة 🕌</span>
                  </h3>
                  <p className="text-[11px] text-emerald-200">
                    الحرم المكي الشريف • التوقيت المحلي الرسمي وجداول الشعائر
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowPrayerModal(false)}
                className="p-1.5 rounded-full bg-[#051C13] hover:bg-red-950/80 text-amber-200 hover:text-red-300 border border-[#C5A059]/40 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Live Prayer Ticker Bar */}
            <div className="bg-gradient-to-r from-emerald-950 via-[#0B3323] to-emerald-950 p-2.5 rounded-xl border border-amber-400/50 flex items-center justify-between text-xs font-bold text-amber-300">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                </span>
                <span>شريط أوقات الصلاة المباشر بالمسجد الحرام:</span>
              </div>
              <span className="bg-amber-400 text-black px-2 py-0.5 rounded-md font-black text-[11px]">
                الظهر 12:22 م (متبقي 24د)
              </span>
            </div>

            {/* Approaching Prayer Alert Card */}
            <div className="bg-gradient-to-r from-amber-950/90 via-[#1A1508] to-[#092B1D] border-2 border-amber-400/80 p-3.5 rounded-2xl shadow-lg flex items-center justify-between gap-3 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-300 shrink-0">
                  <Clock className="w-5 h-5 text-amber-300 animate-spin" />
                </div>
                <div>
                  <div className="text-xs font-black text-amber-200">
                    تنبيه اقتراب موعد الصلاة بالحرم! 🔔
                  </div>
                  <div className="text-[11px] text-emerald-200 mt-0.5">
                    صلاة الظهر بالحرم المكي بعد <strong className="text-amber-300 font-bold">24 دقيقة</strong> (12:22 م)
                  </div>
                </div>
              </div>

              <button
                onClick={() => setPrayerAlertEnabled(!prayerAlertEnabled)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold transition shrink-0 ${
                  prayerAlertEnabled
                    ? 'bg-amber-400 text-black border-amber-300 shadow-md'
                    : 'bg-[#051C13] text-gray-300 border-gray-600'
                }`}
              >
                {prayerAlertEnabled ? 'التنبيه مفعل 🔔' : 'تفعيل التنبيه'}
              </button>
            </div>

            {/* Prayer Times Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { name: 'الفجر', time: '04:32 ص', icon: '🌅', isNext: false },
                { name: 'الشروق', time: '05:54 ص', icon: '☀️', isNext: false },
                { name: 'الظهر', time: '12:22 م', icon: '☀️', isNext: true },
                { name: 'العصر', time: '03:45 م', icon: '🌤️', isNext: false },
                { name: 'المغرب', time: '07:02 م', icon: '🌆', isNext: false },
                { name: 'العشاء', time: '08:32 م', icon: '🌙', isNext: false },
              ].map((p) => (
                <div
                  key={p.name}
                  className={`p-3 rounded-2xl border transition text-center relative ${
                    p.isNext
                      ? 'bg-gradient-to-b from-amber-500/20 to-emerald-900/60 border-amber-400 shadow-goldPulse'
                      : 'bg-[#061F14] border-emerald-800/60 text-gray-200'
                  }`}
                >
                  {p.isNext && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-amber-400 text-black text-[9px] px-2 py-0.5 rounded-full font-black shadow">
                      الصلاة القادمة
                    </span>
                  )}
                  <div className="text-lg mb-1">{p.icon}</div>
                  <div className="font-bold text-xs text-amber-200">{p.name}</div>
                  <div className="text-sm font-black text-white mt-0.5">{p.time}</div>
                </div>
              ))}
            </div>

            {/* Geofenced Ritual Alerts Section */}
            <div className="bg-[#051C13] border border-amber-400/40 p-3.5 rounded-2xl space-y-2">
              <div className="text-xs font-bold text-amber-300 flex items-center justify-between border-b border-emerald-800 pb-2">
                <span>🔔 تنبيهات وإشارات المناسك الجغرافية:</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-600/40">
                  تتبع مباشر 🛰️
                </span>
              </div>

              <div className="space-y-1.5 text-[11px] text-emerald-100">
                <div className="flex items-center justify-between p-2 rounded-xl bg-[#082419] border border-emerald-800/50">
                  <span className="flex items-center gap-1.5 font-medium">
                    <span>🕋 تنبيه الميقات ودخول حدود الإحرام</span>
                  </span>
                  <span className="text-amber-300 font-bold bg-amber-950/60 px-2 py-0.5 rounded border border-amber-400/30">نشط 🟢</span>
                </div>

                <div className="flex items-center justify-between p-2 rounded-xl bg-[#082419] border border-emerald-800/50">
                  <span className="flex items-center gap-1.5 font-medium">
                    <span>🔄 تنبيه شوط الطواف المكتمل واكتظاظ المطاف</span>
                  </span>
                  <span className="text-amber-300 font-bold bg-amber-950/60 px-2 py-0.5 rounded border border-amber-400/30">نشط 🟢</span>
                </div>

                <div className="flex items-center justify-between p-2 rounded-xl bg-[#082419] border border-emerald-800/50">
                  <span className="flex items-center gap-1.5 font-medium">
                    <span>⛰️ تنبيه مواقيت الإفاضة من عرفات ومزدلفة</span>
                  </span>
                  <span className="text-amber-300 font-bold bg-amber-950/60 px-2 py-0.5 rounded border border-amber-400/30">نشط 🟢</span>
                </div>
              </div>
            </div>

            {/* Audio Adhan & Reminders */}
            <div className="bg-[#04160F] border border-[#C5A059]/30 p-3 rounded-2xl flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span className="text-xs text-amber-200 font-bold">تذكير عرفات قبل الأذان:</span>
              </div>
              <button
                onClick={() => {
                  speakWithMaleVoice(
                    'تنبيه من عرفات: اقترب موعد صلاة الظهر بالحرم المكي الشريف، يرجى التوجه إلى صحن المطاف أو التوسعة السعودية للظفر بصفوف المصلين الأولى.',
                    getLangCodeForSpeech(currentLang, profile.country)
                  );
                }}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-600 hover:to-teal-600 text-amber-200 text-xs font-bold border border-amber-400/40 transition flex items-center gap-1.5 active:scale-95 shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5 text-amber-300" />
                <span>استماع للتنبيه الصوتي 🎙️</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
