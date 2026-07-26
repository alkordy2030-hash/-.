import React, { useState, useEffect, useRef } from 'react';
import { LanguageCode } from '../types';
import { DUA_ITEMS } from '../data/duas';
import { speakWithMaleVoice, stopAllSpeech } from '../utils/maleVoiceTTS';
import {
  Bell,
  BellOff,
  Clock,
  Volume2,
  VolumeX,
  Sparkles,
  Check,
  X,
  Play,
  Pause,
  Repeat,
  Radio,
  Heart,
  ChevronRight,
  ShieldCheck,
  Sun,
  Moon,
  RotateCw
} from 'lucide-react';

export interface AthkarNotificationSettings {
  enabled: boolean;
  morningEvening: boolean;
  tawafSai: boolean;
  salawatReminder: boolean;
  prayerTimes: boolean;
  audioSound: boolean;
  voiceTTS: boolean;
  intervalMinutes: number; // e.g., 15, 30, 60
}

const DEFAULT_SETTINGS: AthkarNotificationSettings = {
  enabled: true,
  morningEvening: true,
  tawafSai: true,
  salawatReminder: true,
  prayerTimes: true,
  audioSound: true,
  voiceTTS: true,
  intervalMinutes: 30
};

interface ActiveAthkarAlert {
  id: string;
  type: 'morning' | 'evening' | 'tawaf' | 'sai' | 'salawat' | 'custom';
  titleAr: string;
  titleEn: string;
  arabicText: string;
  transliteration?: string;
  translation?: string;
  virtueAr?: string;
  timestamp: string;
}

interface AthkarNotificationManagerProps {
  currentLang: LanguageCode;
  onNavigateToTab?: (tab: string) => void;
}

export const MORNING_ATHKAR_ITEMS = [
  {
    titleAr: 'أذكار الصباح - آية الكرسي',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ...',
    virtue: 'من قالها حين يصبح أُجير من الجن حتى يمسي.'
  },
  {
    titleAr: 'أذكار الصباح - سيد الاستغفار',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ...',
    virtue: 'من قالها موقناً بها حين يصبح ومات من يومه دخل الجنة.'
  },
  {
    titleAr: 'أذكار الصباح - إقرار العافية والأمان',
    arabic: 'اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.',
    virtue: 'تقال 4 مرات صباحاً ومساءً - أعتقه الله من النار.'
  },
  {
    titleAr: 'أذكار الصباح والمساء - الوقاية التامة',
    arabic: 'بِسْمِ اللهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.',
    virtue: 'من قالها ثلاثاً إذا أصبح وثلاثاً إذا أُمسى لم يضره شيء.'
  }
];

export const EVENING_ATHKAR_ITEMS = [
  {
    titleAr: 'أذكار المساء - المعوذات والإخلاص',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ... قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ... قُلْ أَعُوذُ بِرَبِّ النَّاسِ...',
    virtue: 'تقال ثلاث مرات حين تمسي وتصبح تكفيك من كل شيء.'
  },
  {
    titleAr: 'أذكار المساء - استعاذة من الشرير',
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.',
    virtue: 'من قالها ثلاث مرات حين يمسي لم تضره حمة أو سوء في ليلته.'
  },
  {
    titleAr: 'أذكار المساء - الرضا بالله والرسول',
    arabic: 'رَضِيتُ بِاللهِ رَبًّا، وَبِالإِسْلاَمِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.',
    virtue: 'من قالها ثلاثاً كان حقاً على الله أن يرضيه يوم القيامة.'
  }
];

export const SALAWAT_REMINDERS = [
  {
    titleAr: 'الصلاة على النبي ﷺ',
    arabic: 'اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ، وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ.',
    virtue: 'من صلى عليّ صلاة واحدة صلى الله عليه بها عشراً، وحُطت عنه عشر خطيئات ورُفعت له عشر درجات.'
  },
  {
    titleAr: 'الصلاة الإبراهيمية المباركة',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ.',
    virtue: 'خير وأجلّ ما يُصلى به على النبي ﷺ في السائر والأوقات الشريفة بالحرمين.'
  }
];

export const AthkarNotificationManager: React.FC<AthkarNotificationManagerProps> = ({
  currentLang,
  onNavigateToTab
}) => {
  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  // Load Settings from localStorage
  const [settings, setSettings] = useState<AthkarNotificationSettings>(() => {
    try {
      const saved = localStorage.getItem('arafat_athkar_notification_settings');
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Current Notification Permission
  const [permission, setPermission] = useState<NotificationPermission>(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'default';
  });

  // Active Alert Toast / Banner (Push-Style in App)
  const [activeAlert, setActiveAlert] = useState<ActiveAthkarAlert | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [testSuccessMessage, setTestSuccessMessage] = useState<string | null>(null);

  // Save Settings
  useEffect(() => {
    try {
      localStorage.setItem('arafat_athkar_notification_settings', JSON.stringify(settings));
    } catch (err) {
      console.error('Error saving notification settings:', err);
    }
  }, [settings]);

  // Request Native Browser Notification Permission
  const requestNotificationPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const res = await Notification.requestPermission();
        setPermission(res);
        if (res === 'granted') {
          triggerPushNotification({
            id: 'permission-granted',
            type: 'salawat',
            titleAr: 'تم تفعيل التنبيهات الدورية بنجاح 🎉',
            titleEn: 'Push Notifications Enabled Successfully',
            arabicText: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ - ستصلك تذكيرات دورية بالأذكار والأدعية الشريفة.',
            timestamp: new Date().toLocaleTimeString('ar-SA')
          });
        }
      } catch (e) {
        console.error('Permission error:', e);
      }
    }
  };

  // Sound chime creator using Web Audio API (No external mp3 needed)
  const playNotificationChime = () => {
    if (!settings.audioSound) return;
    try {
      const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.15); // E5
      osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.3); // G5

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.8);
    } catch {
      // Ignore audio context errors
    }
  };

  // Trigger Push Notification (Native Browser + In-App Push Banner + Male Voice TTS)
  const triggerPushNotification = (alert: ActiveAthkarAlert) => {
    setActiveAlert(alert);
    playNotificationChime();

    // 1. Native Push Notification
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(alert.titleAr, {
          body: alert.arabicText,
          icon: '/favicon.ico',
          dir: 'rtl',
          lang: 'ar',
          badge: '/favicon.ico',
        });
      } catch (err) {
        console.log('Native notification suppressed:', err);
      }
    }

    // 2. Male Voice Readout
    if (settings.voiceTTS && alert.arabicText) {
      setIsPlayingAudio(true);
      speakWithMaleVoice(alert.arabicText, 'ar-SA', () => {
        setIsPlayingAudio(false);
      });
    }
  };

  // Periodic Timer Engine
  useEffect(() => {
    if (!settings.enabled) return;

    const intervalMs = settings.intervalMinutes * 60 * 1000;
    const timer = setInterval(() => {
      const currentHour = new Date().getHours();
      let alertToTrigger: ActiveAthkarAlert | null = null;

      // Smart Selection based on time & settings
      if (settings.morningEvening && currentHour >= 5 && currentHour <= 10) {
        // Morning Athkar time
        const randomMorning = MORNING_ATHKAR_ITEMS[Math.floor(Math.random() * MORNING_ATHKAR_ITEMS.length)];
        alertToTrigger = {
          id: `morning-${Date.now()}`,
          type: 'morning',
          titleAr: `☀️ ${randomMorning.titleAr}`,
          titleEn: 'Morning Athkar Reminder',
          arabicText: randomMorning.arabic,
          virtueAr: randomMorning.virtue,
          timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
        };
      } else if (settings.morningEvening && currentHour >= 16 && currentHour <= 21) {
        // Evening Athkar time
        const randomEvening = EVENING_ATHKAR_ITEMS[Math.floor(Math.random() * EVENING_ATHKAR_ITEMS.length)];
        alertToTrigger = {
          id: `evening-${Date.now()}`,
          type: 'evening',
          titleAr: `🌙 ${randomEvening.titleAr}`,
          titleEn: 'Evening Athkar Reminder',
          arabicText: randomEvening.arabic,
          virtueAr: randomEvening.virtue,
          timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
        };
      } else if (settings.tawafSai) {
        // Tawaf & Sa'i Athkar
        const tawafDuas = DUA_ITEMS.filter((d) => d.category === 'tawaf' || d.category === 'sai');
        const randomDua = tawafDuas[Math.floor(Math.random() * tawafDuas.length)];
        if (randomDua) {
          alertToTrigger = {
            id: `tawaf-${Date.now()}`,
            type: randomDua.category === 'tawaf' ? 'tawaf' : 'sai',
            titleAr: `🕋 ${randomDua.title}`,
            titleEn: 'Tawaf & Sa\'i Athkar',
            arabicText: randomDua.arabic,
            transliteration: randomDua.transliteration,
            translation: randomDua.translation,
            virtueAr: randomDua.virtue,
            timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
          };
        }
      } else if (settings.salawatReminder) {
        // Salawat Reminder
        const randomSalawat = SALAWAT_REMINDERS[Math.floor(Math.random() * SALAWAT_REMINDERS.length)];
        alertToTrigger = {
          id: `salawat-${Date.now()}`,
          type: 'salawat',
          titleAr: `✨ ${randomSalawat.titleAr}`,
          titleEn: 'Salawat Reminder',
          arabicText: randomSalawat.arabic,
          virtueAr: randomSalawat.virtue,
          timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
        };
      }

      if (alertToTrigger) {
        triggerPushNotification(alertToTrigger);
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [settings]);

  // Test Notification Handler
  const handleTestNotification = (type: 'morning' | 'evening' | 'tawaf' | 'salawat') => {
    let alert: ActiveAthkarAlert;

    if (type === 'morning') {
      const item = MORNING_ATHKAR_ITEMS[0];
      alert = {
        id: `test-morning-${Date.now()}`,
        type: 'morning',
        titleAr: `☀️ ${item.titleAr}`,
        titleEn: 'Morning Athkar Test',
        arabicText: item.arabic,
        virtueAr: item.virtue,
        timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
      };
    } else if (type === 'evening') {
      const item = EVENING_ATHKAR_ITEMS[0];
      alert = {
        id: `test-evening-${Date.now()}`,
        type: 'evening',
        titleAr: `🌙 ${item.titleAr}`,
        titleEn: 'Evening Athkar Test',
        arabicText: item.arabic,
        virtueAr: item.virtue,
        timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
      };
    } else if (type === 'tawaf') {
      const item = DUA_ITEMS.find((d) => d.id === 'tawaf-start') || DUA_ITEMS[0];
      alert = {
        id: `test-tawaf-${Date.now()}`,
        type: 'tawaf',
        titleAr: `🕋 ${item.title}`,
        titleEn: 'Tawaf Athkar Test',
        arabicText: item.arabic,
        virtueAr: item.virtue,
        timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
      };
    } else {
      const item = SALAWAT_REMINDERS[0];
      alert = {
        id: `test-salawat-${Date.now()}`,
        type: 'salawat',
        titleAr: `✨ ${item.titleAr}`,
        titleEn: 'Salawat Test',
        arabicText: item.arabic,
        virtueAr: item.virtue,
        timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
      };
    }

    triggerPushNotification(alert);
    setTestSuccessMessage('تم إرسال التنبيه التجريبي واختباره بنجاح!');
    setTimeout(() => setTestSuccessMessage(null), 4000);
  };

  const handleReadVoice = () => {
    if (!activeAlert) return;
    if (isPlayingAudio) {
      stopAllSpeech();
      setIsPlayingAudio(false);
    } else {
      setIsPlayingAudio(true);
      speakWithMaleVoice(activeAlert.arabicText, 'ar-SA', () => setIsPlayingAudio(false));
    }
  };

  return (
    <div className="space-y-6">
      {/* GLOBAL PUSH-STYLE FLOATING ALERT TOAST / BANNER */}
      {activeAlert && (
        <div className="fixed top-20 right-4 left-4 md:right-8 md:left-auto md:w-[480px] z-50 animate-bounce-once">
          <div className="bg-[#0A261A] border-2 border-[#D4AF37] rounded-2xl p-4 shadow-2xl space-y-3 text-white backdrop-blur-md relative overflow-hidden">
            {/* Ambient Gold Pulse Line */}
            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#FFF1C5] to-[#C5A059] animate-pulse" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-[#12422E] text-[#D4AF37] border border-[#D4AF37]/40 rounded-xl">
                  <Bell className="w-5 h-5 animate-pulse" />
                </span>
                <div>
                  <span className="text-[10px] text-[#A0C0B0] font-bold block">
                    تنبيه أذكار حي • {activeAlert.timestamp}
                  </span>
                  <h3 className="font-extrabold text-sm text-[#D4AF37] font-display">
                    {activeAlert.titleAr}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => {
                  stopAllSpeech();
                  setIsPlayingAudio(false);
                  setActiveAlert(null);
                }}
                className="p-1.5 hover:bg-white/10 text-white/70 hover:text-white rounded-lg transition"
                title="إغلاق التنبيه"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Arabic Athkar Text */}
            <div className="bg-[#051810] p-3.5 rounded-xl border border-[#C5A059]/30 text-center space-y-2">
              <p className="font-serif text-base sm:text-lg text-[#FFF1C5] leading-loose font-semibold">
                {activeAlert.arabicText}
              </p>

              {activeAlert.virtueAr && (
                <p className="text-[11px] text-[#A0C0B0] border-t border-white/10 pt-2 font-sans">
                  💡 {activeAlert.virtueAr}
                </p>
              )}
            </div>

            {/* Alert Action Buttons */}
            <div className="flex items-center justify-between gap-2 pt-1 text-xs font-bold">
              <button
                onClick={handleReadVoice}
                className={`flex-1 py-2 px-3 rounded-xl border transition flex items-center justify-center gap-1.5 ${
                  isPlayingAudio
                    ? 'bg-amber-500 text-black border-amber-300 font-black'
                    : 'bg-[#12422E] hover:bg-[#18533B] text-[#FFF1C5] border-[#C5A059]/40'
                }`}
              >
                <Volume2 className={`w-4 h-4 ${isPlayingAudio ? 'animate-bounce' : ''}`} />
                <span>{isPlayingAudio ? 'إيقاف الصوتي' : 'استماع بالصوت'}</span>
              </button>

              {onNavigateToTab && (
                <button
                  onClick={() => {
                    stopAllSpeech();
                    setIsPlayingAudio(false);
                    setActiveAlert(null);
                    onNavigateToTab('spiritual');
                  }}
                  className="py-2 px-3 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold rounded-xl transition flex items-center justify-center gap-1"
                >
                  <span>عرض بالأذكار الكاملة</span>
                  <ChevronRight className="w-4 h-4 rotate-180" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ATHKAR NOTIFICATION CONTROL PANEL CARD */}
      <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 sm:p-6 text-white space-y-6 shadow-2xl">
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#C5A059]/20 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>نظام التنبيهات الذكي التلقائي</span>
              </span>
            </div>
            <h2 className="font-extrabold text-xl text-[#D4AF37] font-display flex items-center gap-2">
              <Bell className="w-6 h-6 text-[#D4AF37]" />
              <span>إدارة تنبيهات أذكار الصباح والمساء والطواف</span>
            </h2>
            <p className="text-xs text-[#A0C0B0] mt-1">
              تصلك تذكيرات دورية صوتية ومرئية بالأذكار والأدعية حسب توقيتك وحالتك بالحرمين الشريفين.
            </p>
          </div>

          {/* Master Toggle */}
          <button
            onClick={() => setSettings((prev) => ({ ...prev, enabled: !prev.enabled }))}
            className={`px-4 py-2.5 rounded-xl font-extrabold text-xs transition flex items-center gap-2 border shadow-lg shrink-0 ${
              settings.enabled
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400'
                : 'bg-red-950/80 hover:bg-red-900 text-red-300 border-red-500/40'
            }`}
          >
            {settings.enabled ? (
              <>
                <Bell className="w-4 h-4 text-white" />
                <span>التنبيهات مفعلة</span>
              </>
            ) : (
              <>
                <BellOff className="w-4 h-4 text-red-400" />
                <span>التنبيهات معطلة</span>
              </>
            )}
          </button>
        </div>

        {/* Native Browser Notification Permission Status Box */}
        <div className="bg-[#051810] border border-[#C5A059]/30 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="text-xs font-bold text-[#D4AF37] block">
              صلاحية التنبيهات بالمتصفح والنظام (Push Permission):
            </span>
            <p className="text-xs text-[#A0C0B0]">
              {permission === 'granted'
                ? 'مفعلة بنجاح - ستصلك التنبيهات حتى في حال التصفح والتنقل.'
                : permission === 'denied'
                ? 'تم رفض الصلاحية في المتصفح - يمكنك تفعيلها من إعدادات الموقع بالمتصفح.'
                : 'لم يتم منح الصلاحية بعد - اضغط للتفعيل واستلام الأذكار فوراً.'}
            </p>
          </div>

          {permission !== 'granted' && (
            <button
              onClick={requestNotificationPermission}
              className="px-4 py-2 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold rounded-xl text-xs transition shadow shrink-0 border border-[#FFF1C5]"
            >
              تفعيل التنبيهات الآن
            </button>
          )}

          {permission === 'granted' && (
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>مصرّح بها</span>
            </span>
          )}
        </div>

        {/* Notification Types Checklist */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm text-[#FFF1C5] font-display flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#D4AF37]" />
            <span>اختر أنواع الأذكار والتنبيهات المطلوبة:</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Morning & Evening */}
            <label className="bg-[#051810] hover:bg-[#0B2C1F] border border-[#C5A059]/30 p-3.5 rounded-xl flex items-center justify-between cursor-pointer transition">
              <div className="flex items-center gap-2.5">
                <Sun className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <span className="text-xs font-bold text-white block">أذكار الصباح والمساء</span>
                  <span className="text-[10px] text-[#A0C0B0]">تنبيه في أوقات الفجر والعصر والغروب</span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.morningEvening}
                onChange={(e) => setSettings({ ...settings, morningEvening: e.target.checked })}
                className="w-4 h-4 accent-[#D4AF37] rounded cursor-pointer"
              />
            </label>

            {/* Tawaf & Sa'i */}
            <label className="bg-[#051810] hover:bg-[#0B2C1F] border border-[#C5A059]/30 p-3.5 rounded-xl flex items-center justify-between cursor-pointer transition">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <span className="text-xs font-bold text-white block">أذكار الطواف والسعي</span>
                  <span className="text-[10px] text-[#A0C0B0]">أدعية الأشواط ومقام إبراهيم والصفا والمروة</span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.tawafSai}
                onChange={(e) => setSettings({ ...settings, tawafSai: e.target.checked })}
                className="w-4 h-4 accent-[#D4AF37] rounded cursor-pointer"
              />
            </label>

            {/* Salawat */}
            <label className="bg-[#051810] hover:bg-[#0B2C1F] border border-[#C5A059]/30 p-3.5 rounded-xl flex items-center justify-between cursor-pointer transition">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-rose-400 shrink-0" />
                <div>
                  <span className="text-xs font-bold text-white block">الصلاة على النبي ﷺ</span>
                  <span className="text-[10px] text-[#A0C0B0]">تذكير دوري بالصلاة والتسليم</span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.salawatReminder}
                onChange={(e) => setSettings({ ...settings, salawatReminder: e.target.checked })}
                className="w-4 h-4 accent-[#D4AF37] rounded cursor-pointer"
              />
            </label>

            {/* Audio Voice Readout */}
            <label className="bg-[#051810] hover:bg-[#0B2C1F] border border-[#C5A059]/30 p-3.5 rounded-xl flex items-center justify-between cursor-pointer transition">
              <div className="flex items-center gap-2.5">
                <Volume2 className="w-5 h-5 text-sky-400 shrink-0" />
                <div>
                  <span className="text-xs font-bold text-white block">القراءة الصوتية التلقائية</span>
                  <span className="text-[10px] text-[#A0C0B0]">قراءة الذكر بصوت قارئ عند وصول التنبيه</span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.voiceTTS}
                onChange={(e) => setSettings({ ...settings, voiceTTS: e.target.checked })}
                className="w-4 h-4 accent-[#D4AF37] rounded cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Interval Selection */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[#FFF1C5] block">
            التكرار والمدة الزمنية للتنبيهات الدورية:
          </label>
          <div className="grid grid-cols-4 gap-2 text-xs">
            {[15, 30, 45, 60].map((mins) => (
              <button
                key={mins}
                onClick={() => setSettings({ ...settings, intervalMinutes: mins })}
                className={`py-2 px-3 rounded-xl border font-bold transition ${
                  settings.intervalMinutes === mins
                    ? 'bg-[#D4AF37] text-black border-[#FFF1C5] shadow-lg font-black'
                    : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/30 hover:border-[#D4AF37] hover:text-white'
                }`}
              >
                كل {mins} دقيقة
              </button>
            ))}
          </div>
        </div>

        {/* Test Immediate Notification Buttons */}
        <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#D4AF37]">اختبار التنبيهات الحية فوراً (Test Push Alert):</span>
            {testSuccessMessage && (
              <span className="text-[11px] text-emerald-300 font-bold animate-pulse">
                {testSuccessMessage}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              onClick={() => handleTestNotification('morning')}
              className="py-2 px-2 bg-[#0E3D2A] hover:bg-[#124C34] text-amber-300 border border-amber-500/30 rounded-xl text-xs font-bold transition"
            >
              ☀️ أذكار الصباح
            </button>
            <button
              onClick={() => handleTestNotification('evening')}
              className="py-2 px-2 bg-[#0E3D2A] hover:bg-[#124C34] text-purple-300 border border-purple-500/30 rounded-xl text-xs font-bold transition"
            >
              🌙 أذكار المساء
            </button>
            <button
              onClick={() => handleTestNotification('tawaf')}
              className="py-2 px-2 bg-[#0E3D2A] hover:bg-[#124C34] text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-bold transition"
            >
              🕋 أذكار الطواف
            </button>
            <button
              onClick={() => handleTestNotification('salawat')}
              className="py-2 px-2 bg-[#0E3D2A] hover:bg-[#124C34] text-rose-300 border border-rose-500/30 rounded-xl text-xs font-bold transition"
            >
              ✨ الصلاة على النبي
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
