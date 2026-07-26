import React, { useState, useEffect } from 'react';
import { LanguageCode, PilgrimPhase, PilgrimProfile } from './types';
import { Header } from './components/Header';
import { AIPilgrimCompanion } from './components/AIPilgrimCompanion';
import { TripPlanner } from './components/TripPlanner';
import { BookingTimeline } from './components/BookingTimeline';
import { RitualGuide } from './components/RitualGuide';
import { SpiritualCompanion } from './components/SpiritualCompanion';
import { GuardianMap } from './components/GuardianMap';
import { NegotiatorTranslator } from './components/NegotiatorTranslator';
import { HealthMonitor } from './components/HealthMonitor';
import { MadinahVisit } from './components/MadinahVisit';
import { MyLocationMap } from './components/MyLocationMap';
import { LogisticsServices } from './components/LogisticsServices';
import { SmartAgentView } from './components/SmartAgentView';
import { OfflineSyncModal } from './components/OfflineSyncModal';
import { JourneyShareModal } from './components/JourneyShareModal';
import {
  getStoredProfile,
  saveStoredProfile,
  getStoredAppState,
  saveStoredAppState,
  getOfflineSyncMetadata,
  updateOfflineSyncMetadata
} from './utils/offlineStorage';
import { UI_STRINGS } from './data/languages';
import { Bot, Calculator, Ticket, BookOpen, Heart, Compass, Languages, HeartPulse, AlertTriangle, User, Check, X, Phone, ShieldCheck, Sparkles, Crosshair, Bus, Utensils, Database, Wifi, WifiOff } from 'lucide-react';

export default function App() {
  // Load initial app state from LocalStorage
  const [currentLang, setCurrentLang] = useState<LanguageCode>(() => getStoredAppState().lang);
  const [currentPhase, setCurrentPhase] = useState<PilgrimPhase>(() => getStoredAppState().phase);
  const [activeTab, setActiveTab] = useState<
    'ai_companion' | 'planner' | 'bookings' | 'smart_agent' | 'rituals' | 'madinah_visit' | 'my_location' | 'logistics' | 'spiritual' | 'guardian' | 'translator' | 'health'
  >('ai_companion');

  // Pilgrim Profile State initialized from LocalStorage
  const [profile, setProfile] = useState<PilgrimProfile>(() => getStoredProfile());

  // Offline / LocalStorage State
  const [isOnline, setIsOnline] = useState<boolean>(() => typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [showProfileModal, setShowProfileModal] = useState<boolean>(false);
  const [showSOSModal, setShowSOSModal] = useState<boolean>(false);
  const [showOfflineModal, setShowOfflineModal] = useState<boolean>(false);
  const [showJourneyShareModal, setShowJourneyShareModal] = useState<boolean>(false);
  const [syncMetadata, setSyncMetadata] = useState(() => getOfflineSyncMetadata());

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  // Network connection status listener
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Initial sync check
    updateOfflineSyncMetadata();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleUpdateProfile = (updates: Partial<PilgrimProfile>) => {
    setProfile((prev) => {
      const updated = { ...prev, ...updates };
      saveStoredProfile(updated);
      setSyncMetadata(getOfflineSyncMetadata());
      return updated;
    });
  };

  const handleLanguageChange = (lang: LanguageCode) => {
    setCurrentLang(lang);
    saveStoredAppState({ lang });
  };

  const handlePhaseChange = (phase: PilgrimPhase) => {
    setCurrentPhase(phase);
    saveStoredAppState({ phase });
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#051810] text-white font-sans selection:bg-[#D4AF37] selection:text-black flex flex-col"
    >
      {/* Top Main Navigation Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        currentPhase={currentPhase}
        onPhaseChange={handlePhaseChange}
        profile={profile}
        isOnline={isOnline}
        onOpenProfile={() => setShowProfileModal(true)}
        onOpenOfflineSync={() => setShowOfflineModal(true)}
        onOpenJourneyShare={() => setShowJourneyShareModal(true)}
        onTriggerSOS={() => setShowSOSModal(true)}
      />

      {/* Main Tab Bar Controls */}
      <div className="bg-[#061A11]/95 border-b border-[#C5A059]/30 sticky top-[57px] z-30 shadow-2xl backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto py-2.5 no-scrollbar text-xs sm:text-sm font-bold">
          <button
            onClick={() => setActiveTab('ai_companion')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'ai_companion'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-extrabold scale-105 border border-[#FFF1C5]'
                : 'text-white/90 hover:text-white hover:bg-[#0B2C1F] border border-[#C5A059]/20'
            }`}
          >
            <Bot className="w-4 h-4 text-inherit" />
            <span>{UI_STRINGS.tabAiAdvisor[currentLang] || 'الرفيق الذكي'}</span>
          </button>

          <button
            onClick={() => setActiveTab('planner')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'planner'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-extrabold scale-105 border border-[#FFF1C5]'
                : 'text-white/90 hover:text-white hover:bg-[#0B2C1F] border border-[#C5A059]/20'
            }`}
          >
            <Calculator className="w-4 h-4 text-inherit" />
            <span>{UI_STRINGS.tabPlanner[currentLang] || 'خطتي وميزانيتي'}</span>
          </button>

          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'bookings'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-extrabold scale-105 border border-[#FFF1C5]'
                : 'text-white/90 hover:text-white hover:bg-[#0B2C1F] border border-[#C5A059]/20'
            }`}
          >
            <Ticket className="w-4 h-4 text-inherit" />
            <span>{isRtl ? 'حجوزاتي وتصاريحي' : 'Bookings & Permits'}</span>
          </button>

          <button
            onClick={() => setActiveTab('smart_agent')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'smart_agent'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-extrabold scale-105 border border-[#FFF1C5]'
                : 'text-white/90 hover:text-white hover:bg-[#0B2C1F] border border-[#C5A059]/20'
            }`}
          >
            <Sparkles className="w-4 h-4 text-inherit text-[#FFE28A]" />
            <span>{UI_STRINGS.tabSmartAgent?.[currentLang] || (isRtl ? 'الوكيل الذكي' : 'Smart Agent')}</span>
          </button>

          <button
            onClick={() => setActiveTab('rituals')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'rituals'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-extrabold scale-105 border border-[#FFF1C5]'
                : 'text-white/90 hover:text-white hover:bg-[#0B2C1F] border border-[#C5A059]/20'
            }`}
          >
            <BookOpen className="w-4 h-4 text-inherit" />
            <span>{UI_STRINGS.tabRituals[currentLang] || 'أداء المناسك'}</span>
          </button>

          <button
            onClick={() => setActiveTab('madinah_visit')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'madinah_visit'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-extrabold scale-105 border border-[#FFF1C5]'
                : 'text-white/90 hover:text-white hover:bg-[#0B2C1F] border border-[#C5A059]/20'
            }`}
          >
            <Sparkles className="w-4 h-4 text-inherit" />
            <span>{UI_STRINGS.tabMadinahVisit[currentLang] || 'زيارة طيبة'}</span>
          </button>

          <button
            onClick={() => setActiveTab('my_location')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'my_location'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-extrabold scale-105 border border-[#FFF1C5]'
                : 'text-white/90 hover:text-white hover:bg-[#0B2C1F] border border-[#C5A059]/20'
            }`}
          >
            <Crosshair className="w-4 h-4 text-inherit" />
            <span>{UI_STRINGS.tabMyLocation[currentLang] || 'أين مكاني'}</span>
          </button>

          <button
            onClick={() => setActiveTab('logistics')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'logistics'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-extrabold scale-105 border border-[#FFF1C5]'
                : 'text-white/90 hover:text-white hover:bg-[#0B2C1F] border border-[#C5A059]/20'
            }`}
          >
            <Bus className="w-4 h-4 text-inherit" />
            <span>{UI_STRINGS.tabLogistics[currentLang] || 'خدمات لوجستية'}</span>
          </button>

          <button
            onClick={() => setActiveTab('spiritual')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'spiritual'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-extrabold scale-105 border border-[#FFF1C5]'
                : 'text-white/90 hover:text-white hover:bg-[#0B2C1F] border border-[#C5A059]/20'
            }`}
          >
            <Heart className="w-4 h-4 text-inherit" />
            <span>{UI_STRINGS.tabSpiritual[currentLang] || 'الأذكار والقرآن'}</span>
          </button>

          <button
            onClick={() => setActiveTab('guardian')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'guardian'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-extrabold scale-105 border border-[#FFF1C5]'
                : 'text-white/90 hover:text-white hover:bg-[#0B2C1F] border border-[#C5A059]/20'
            }`}
          >
            <Compass className="w-4 h-4 text-inherit" />
            <span>{UI_STRINGS.tabGuardian[currentLang] || 'الملاحة والحارس SOS'}</span>
          </button>

          <button
            onClick={() => setActiveTab('translator')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'translator'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-extrabold scale-105 border border-[#FFF1C5]'
                : 'text-white/90 hover:text-white hover:bg-[#0B2C1F] border border-[#C5A059]/20'
            }`}
          >
            <Languages className="w-4 h-4 text-inherit" />
            <span>{UI_STRINGS.tabTranslator[currentLang] || 'المفاوض والمترجم'}</span>
          </button>

          <button
            onClick={() => setActiveTab('health')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'health'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-extrabold scale-105 border border-[#FFF1C5]'
                : 'text-white/90 hover:text-white hover:bg-[#0B2C1F] border border-[#C5A059]/20'
            }`}
          >
            <HeartPulse className="w-4 h-4 text-inherit" />
            <span>{UI_STRINGS.tabHealth[currentLang] || 'المراقب الصحي'}</span>
          </button>
        </div>
      </div>

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6">
        {activeTab === 'ai_companion' && (
          <AIPilgrimCompanion
            currentLang={currentLang}
            currentPhase={currentPhase}
            profile={profile}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'planner' && (
          <TripPlanner
            currentLang={currentLang}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {activeTab === 'bookings' && (
          <BookingTimeline currentLang={currentLang} />
        )}

        {activeTab === 'smart_agent' && (
          <SmartAgentView
            currentLang={currentLang}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {activeTab === 'rituals' && (
          <RitualGuide
            currentLang={currentLang}
            selectedMadhhab={profile.madhhab}
            onSelectMadhhab={(m) => handleUpdateProfile({ madhhab: m })}
          />
        )}

        {activeTab === 'madinah_visit' && (
          <MadinahVisit currentLang={currentLang} />
        )}

        {activeTab === 'my_location' && (
          <MyLocationMap currentLang={currentLang} />
        )}

        {activeTab === 'logistics' && (
          <LogisticsServices currentLang={currentLang} />
        )}

        {activeTab === 'spiritual' && (
          <SpiritualCompanion currentLang={currentLang} />
        )}

        {activeTab === 'guardian' && (
          <GuardianMap
            currentLang={currentLang}
            profile={profile}
            onTriggerSOS={() => setShowSOSModal(true)}
          />
        )}

        {activeTab === 'translator' && (
          <NegotiatorTranslator currentLang={currentLang} />
        )}

        {activeTab === 'health' && (
          <HealthMonitor currentLang={currentLang} />
        )}
      </main>

      {/* User Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-[#2A2A2A] rounded-3xl p-6 max-w-md w-full text-[#E0E0E0] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-3">
              <h3 className="font-bold text-[#C5A059] text-base flex items-center gap-2 font-display">
                <User className="w-5 h-5 text-[#C5A059]" />
                <span>ملف الحاج / المعتمر</span>
              </h3>
              <button
                onClick={() => setShowProfileModal(false)}
                className="text-[#888] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[#C5A059] font-semibold block mb-1">الاسم الكامل</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => handleUpdateProfile({ name: e.target.value })}
                  className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[#C5A059] font-semibold block mb-1">بلد الإقامة</label>
                  <input
                    type="text"
                    value={profile.country}
                    onChange={(e) => handleUpdateProfile({ country: e.target.value })}
                    className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="text-[#C5A059] font-semibold block mb-1">فصيلة الدم</label>
                  <input
                    type="text"
                    value={profile.bloodType}
                    onChange={(e) => handleUpdateProfile({ bloodType: e.target.value })}
                    className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[#C5A059] font-semibold block mb-1">اسم وفندق مكة</label>
                <input
                  type="text"
                  value={profile.hotelNameMakkah}
                  onChange={(e) => handleUpdateProfile({ hotelNameMakkah: e.target.value })}
                  className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="text-[#C5A059] font-semibold block mb-1">رقم مشرف الحملة / القافلة</label>
                <input
                  type="text"
                  value={profile.groupLeaderPhone}
                  onChange={(e) => handleUpdateProfile({ groupLeaderPhone: e.target.value })}
                  className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#C5A059]"
                />
              </div>
            </div>

            <div className="bg-[#0A2218] border border-[#C5A059]/30 rounded-2xl p-3 text-xs flex items-center gap-2 text-emerald-300">
              <Database className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>{isRtl ? 'بياناتك محفوظة تلقائياً في التخزين المحلي (LocalStorage) وتعمل بدون إنترنت' : 'Profile auto-saved to LocalStorage for offline use.'}</span>
            </div>

            <button
              onClick={() => setShowProfileModal(false)}
              className="w-full py-2.5 bg-[#C5A059] hover:bg-[#d8b268] text-black font-bold text-xs rounded-xl transition shadow-md"
            >
              حفظ وإغلاق
            </button>
          </div>
        </div>
      )}

      {/* Journey Share & Reassurance Modal */}
      <JourneyShareModal
        isOpen={showJourneyShareModal}
        onClose={() => setShowJourneyShareModal(false)}
        currentLang={currentLang}
        currentPhase={currentPhase}
        profile={profile}
      />

      {/* Offline Sync & LocalStorage Manager Modal */}
      <OfflineSyncModal
        currentLang={currentLang}
        profile={profile}
        isOnline={isOnline}
        isOpen={showOfflineModal}
        onClose={() => setShowOfflineModal(false)}
        onSyncComplete={() => {
          setSyncMetadata(getOfflineSyncMetadata());
        }}
      />

      {/* High Priority Emergency SOS Modal */}
      {showSOSModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#111111] border-2 border-red-700/80 rounded-3xl p-6 max-w-md w-full text-white text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-red-950/60 text-red-400 border-2 border-red-700 flex items-center justify-center text-3xl mx-auto shadow-lg animate-pulse">
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>

            <h3 className="font-extrabold text-red-400 text-lg font-display">
              {isRtl ? 'تم إرسال نداء الاستغاثة الطارئ (SOS)' : 'Emergency SOS Signal Sent'}
            </h3>

            <p className="text-xs text-[#AAA] leading-relaxed">
              {isRtl
                ? 'تم مشاركة إحداثيات موقعك الجغرافي الدقيق، ومعلوماتك الطبية، ورقم فندقك تلقائياً مع مشرف الحملة وفرق الطوارئ الميدانية.'
                : 'GPS coordinates, medical conditions, and hotel details shared with group leader and emergency services.'}
            </p>

            <div className="bg-[#1A1A1A] p-3 rounded-xl border border-[#2A2A2A] text-xs text-right space-y-1">
              <p><strong className="text-[#C5A059]">الاسم:</strong> {profile.name}</p>
              <p><strong className="text-[#C5A059]">الموقع الحالي:</strong> ساحة الحرم المكي (بوابة الملك عبد العزيز)</p>
              <p><strong className="text-[#C5A059]">هاتف مشرف القافلة:</strong> {profile.groupLeaderPhone}</p>
              <p><strong className="text-[#C5A059]">فصيلة الدم:</strong> {profile.bloodType}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSOSModal(false)}
                className="flex-1 py-2.5 bg-[#222222] hover:bg-[#2A2A2A] text-[#AAA] font-bold text-xs rounded-xl transition border border-[#333]"
              >
                إلغاء التنبيه
              </button>
              <a
                href="tel:911"
                className="flex-1 py-2.5 bg-red-800 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center justify-center gap-1.5"
              >
                <Phone className="w-4 h-4" />
                <span>اتصال بطوارئ 911</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
