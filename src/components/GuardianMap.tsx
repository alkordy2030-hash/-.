import React, { useState, useEffect } from 'react';
import { LanguageCode, MapLocation, PilgrimProfile, GeofenceZone, GeofenceAlert } from '../types';
import { MAP_LOCATIONS } from '../data/mapLocations';
import {
  getStoredMapLocations,
  getStoredCustomLocations,
  addCustomLocation,
  getStoredSavedHotel
} from '../utils/offlineStorage';
import { CROWD_DATA } from '../data/crowdData';
import { GEOFENCE_ZONES } from '../data/geofenceZones';
import { speakWithMaleVoice } from '../utils/maleVoiceTTS';
import {
  Compass,
  MapPin,
  AlertTriangle,
  ShieldCheck,
  PhoneCall,
  Navigation,
  HeartPulse,
  Sparkles,
  Layers,
  Users,
  RefreshCw,
  Radio,
  Bell,
  ShieldAlert,
  CheckCircle2,
  Play,
  Zap,
  Crosshair,
  Volume2,
  VolumeX,
  X,
  Database,
  Plus,
  Save
} from 'lucide-react';

interface GuardianMapProps {
  currentLang: LanguageCode;
  profile: PilgrimProfile;
  onTriggerSOS: () => void;
}

export const GuardianMap: React.FC<GuardianMapProps> = ({
  currentLang,
  profile,
  onTriggerSOS,
}) => {
  const [activeCity, setActiveCity] = useState<'makkah' | 'madinah'>('makkah');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPin, setSelectedPin] = useState<MapLocation | null>(null);
  const [targetHome, setTargetHome] = useState<'hotelMakkah' | 'hotelMadinah' | 'tentMina'>('hotelMakkah');

  // LocalStorage cached locations & custom user pins
  const [allLocations, setAllLocations] = useState<MapLocation[]>(() => {
    const base = getStoredMapLocations();
    const custom = getStoredCustomLocations();
    return [...base, ...custom];
  });

  // Custom pin creation state
  const [showCustomPinModal, setShowCustomPinModal] = useState<boolean>(false);
  const [newPinTitle, setNewPinTitle] = useState<string>('');
  const [newPinDesc, setNewPinDesc] = useState<string>('');

  // Geofencing state
  const [isGeofenceEnabled, setIsGeofenceEnabled] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [pilgrimPos, setPilgrimPos] = useState<{ x: number; y: number }>({ x: 48, y: 52 }); // Percent on map stage
  const [activeAlert, setActiveAlert] = useState<GeofenceAlert | null>(null);
  const [alertsLog, setAlertsLog] = useState<GeofenceAlert[]>([]);
  const [activeZone, setActiveZone] = useState<GeofenceZone | null>(null);

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  // Filter locations by active city and category
  const filteredLocations = allLocations.filter((loc) => {
    const matchCity = loc.city ? loc.city === activeCity : activeCity === 'makkah';
    const matchCat = selectedCategory === 'all' || loc.category === selectedCategory;
    return matchCity && matchCat;
  });

  // Set default selected pin when city changes
  useEffect(() => {
    const firstLoc = allLocations.find((l) => l.city === activeCity);
    if (firstLoc) {
      setSelectedPin(firstLoc);
    }
  }, [activeCity, allLocations]);

  // Map zone coordinates on visual canvas (%)
  const zoneMapCoords: Record<string, { x: number; y: number }> = {
    'zone-bus-lane-danger': { x: 72, y: 35 },
    'zone-construction-gate': { x: 30, y: 25 },
    'zone-jamarat-ground-crowd': { x: 80, y: 75 },
    'zone-mataf-ground-peak': { x: 45, y: 50 },
    'zone-safe-mina-camp': { x: 20, y: 78 },
    'zone-safe-health-center': { x: 55, y: 40 },
  };

  // Evaluate geofence boundaries whenever pilgrim moves or geofence is toggled
  useEffect(() => {
    if (!isGeofenceEnabled) {
      setActiveZone(null);
      return;
    }

    let detectedZone: GeofenceZone | null = null;
    let minDistance = 9999;

    GEOFENCE_ZONES.forEach((zone) => {
      const coords = zoneMapCoords[zone.id] || { x: 50, y: 50 };
      // Convert map distance into simulated meters (1% roughly equals 10 meters)
      const dist = Math.round(Math.sqrt(Math.pow((pilgrimPos.x - coords.x) * 9, 2) + Math.pow((pilgrimPos.y - coords.y) * 9, 2)));

      if (dist <= zone.radiusMeters && dist < minDistance) {
        minDistance = dist;
        detectedZone = zone;
      }
    });

    if (detectedZone && detectedZone !== activeZone) {
      const currentZoneObj: GeofenceZone = detectedZone;
      setActiveZone(currentZoneObj);

      const newAlert: GeofenceAlert = {
        id: 'alert-' + Date.now(),
        zoneId: currentZoneObj.id,
        zoneNameAr: currentZoneObj.nameAr,
        zoneNameEn: currentZoneObj.nameEn,
        type: currentZoneObj.type,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        alertMsgAr: currentZoneObj.alertMsgAr,
        alertMsgEn: currentZoneObj.alertMsgEn,
        distanceMeters: minDistance,
        safeRouteAr: currentZoneObj.safeRouteAr,
        isRead: false,
      };

      setActiveAlert(newAlert);
      setAlertsLog((prev) => [newAlert, ...prev.slice(0, 9)]);

      // Audio warning with dignified male voice for forbidden/high_crowd zones
      if (!isMuted && (currentZoneObj.type === 'forbidden' || currentZoneObj.type === 'high_crowd')) {
        speakWithMaleVoice(currentZoneObj.alertMsgAr, 'ar-SA');
      }
    } else if (!detectedZone && activeZone) {
      setActiveZone(null);
    }
  }, [pilgrimPos, isGeofenceEnabled, isMuted]);

  // Simulation Presets
  const simulateMoveTo = (preset: string) => {
    switch (preset) {
      case 'bus':
        setPilgrimPos({ x: 70, y: 36 });
        break;
      case 'construction':
        setPilgrimPos({ x: 32, y: 26 });
        break;
      case 'jamarat':
        setPilgrimPos({ x: 78, y: 74 });
        break;
      case 'safeCamp':
        setPilgrimPos({ x: 22, y: 76 });
        break;
      case 'rawdah':
        setPilgrimPos({ x: 48, y: 48 });
        break;
      case 'baqi':
        setPilgrimPos({ x: 75, y: 55 });
        break;
      case 'uhud':
        setPilgrimPos({ x: 50, y: 18 });
        break;
      case 'quba':
        setPilgrimPos({ x: 25, y: 78 });
        break;
      case 'haram':
      default:
        setPilgrimPos({ x: 48, y: 52 });
        break;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top City Switcher Banner */}
      <div className="bg-[#072218] border border-[#C5A059]/40 rounded-2xl p-3 sm:p-4 text-white shadow-xl flex flex-wrap items-center justify-between gap-3 islamic-card">
        <div className="flex items-center gap-2">
          <Navigation className="w-6 h-6 text-[#D4AF37]" />
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#D4AF37] font-display">
              {isRtl ? 'الملاحة والقرب وتوجيه المعالم' : 'Navigation, Proximity & Sacred Landmarks'}
            </h2>
            <p className="text-[11px] text-[#A0C0B0]">
              {isRtl ? 'استكشف المعالم والخدمات في مكة المكرمة والمدينة المنورة' : 'Explore landmarks and services in Makkah & Madinah'}
            </p>
          </div>
        </div>

        {/* Makkah / Madinah City Selector Tabs */}
        <div className="flex items-center gap-2 bg-[#051810] p-1.5 rounded-xl border border-[#C5A059]/30">
          <button
            onClick={() => {
              setActiveCity('makkah');
              setPilgrimPos({ x: 48, y: 52 });
            }}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
              activeCity === 'makkah'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold shadow-md'
                : 'text-[#A0C0B0] hover:text-white'
            }`}
          >
            <span>🕋 مكة المكرمة</span>
          </button>
          <button
            onClick={() => {
              setActiveCity('madinah');
              setPilgrimPos({ x: 48, y: 48 });
            }}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
              activeCity === 'madinah'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold shadow-md'
                : 'text-[#A0C0B0] hover:text-white'
            }`}
          >
            <span>🕌 المدينة المنورة</span>
          </button>
        </div>
      </div>

      {/* Top Banner & Geofence Status Master Control */}
      <div className="bg-gradient-to-r from-[#072218] via-[#0B2C1F] to-[#051810] border border-[#C5A059]/40 rounded-2xl p-5 text-white shadow-2xl flex flex-wrap items-center justify-between gap-4 islamic-card">
        <div>
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-[#D4AF37]" />
            <h3 className="text-base sm:text-lg font-bold text-[#D4AF37] font-display">
              {isRtl ? 'تتبع السياج الجغرافي وتنبيهات القرب الذكية' : 'Geofence Tracking & Smart Proximity Warnings'}
            </h3>
          </div>
          <p className="text-xs text-[#E0E0E0] mt-1.5 max-w-2xl leading-relaxed">
            {isRtl
              ? 'تتبع جغرافي لحظي يحدد المناطق الآمنة والمحظورة وشديدة الازدحام مع إرسال تنبيهات صوتية فورية لحمايتك وإعادتك لمسارك السليم.'
              : 'Real-time geofence tracking classifying safe, restricted, and high-crowd zones with instant audio warnings.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Add Custom Offline Pin to LocalStorage */}
          <button
            onClick={() => setShowCustomPinModal(true)}
            className="px-3 py-2 rounded-xl text-xs font-bold bg-[#051810] hover:bg-[#0E3A29] text-[#D4AF37] border border-[#C5A059]/40 transition flex items-center gap-1.5 shadow"
            title="إضافة موقع أو دبوس مخصص وحفظه في التخزين المحلي"
          >
            <Plus className="w-4 h-4 text-[#D4AF37]" />
            <span>{isRtl ? 'حفظ موقع أوفلاين' : 'Pin Custom Location'}</span>
          </button>

          {/* Master Geofence Toggle Button */}
          <button
            onClick={() => setIsGeofenceEnabled(!isGeofenceEnabled)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-2 shadow-md ${
              isGeofenceEnabled
                ? 'bg-emerald-800/80 hover:bg-emerald-700 text-emerald-200 border-emerald-500/60'
                : 'bg-[#121212] hover:bg-[#1A1A1A] text-[#AAA] border-[#333]'
            }`}
          >
            <Radio className={`w-4 h-4 ${isGeofenceEnabled ? 'text-emerald-300 animate-pulse' : 'text-gray-500'}`} />
            <span>{isGeofenceEnabled ? 'السياج الجغرافي: مفعّل 🟢' : 'السياج الجغرافي: معطّل ⚪'}</span>
          </button>

          {/* Mute/Unmute Audio Warnings Toggle */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 rounded-xl bg-[#051810] border border-[#C5A059]/40 text-[#D4AF37] hover:bg-[#0E3A29] transition shadow"
            title={isMuted ? 'تفعيل التنبيهات الصوتية' : 'كتم التنبيهات الصوتية'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-[#D4AF37]" />}
          </button>

          {/* Emergency SOS Button */}
          <button
            onClick={onTriggerSOS}
            className="px-4 py-2 bg-gradient-to-r from-red-700 to-rose-900 hover:from-red-600 hover:to-rose-800 text-white font-extrabold text-xs rounded-xl shadow-lg border border-red-500/50 flex items-center gap-2 animate-pulse"
          >
            <AlertTriangle className="w-4 h-4 text-amber-300" />
            <span>{isRtl ? 'استغاثة عاجلة (SOS)' : 'Emergency SOS'}</span>
          </button>
        </div>
      </div>

      {/* Active Instant Geofence Warning Popup Banner (if inside forbidden or high_crowd zone) */}
      {activeAlert && (
        <div
          className={`p-4 rounded-2xl border-2 shadow-2xl flex flex-wrap items-center justify-between gap-4 transition-all animate-bounce-short ${
            activeAlert.type === 'forbidden'
              ? 'bg-rose-950/90 border-rose-500 text-rose-100 shadow-rose-950/50'
              : activeAlert.type === 'high_crowd'
              ? 'bg-amber-950/90 border-amber-500 text-amber-100 shadow-amber-950/50'
              : 'bg-emerald-950/90 border-emerald-500 text-emerald-100'
          }`}
        >
          <div className="flex items-start gap-3 max-w-3xl">
            <div className="p-2.5 rounded-xl bg-black/40 shrink-0 mt-0.5">
              {activeAlert.type === 'forbidden' ? (
                <ShieldAlert className="w-6 h-6 text-rose-400 animate-pulse" />
              ) : activeAlert.type === 'high_crowd' ? (
                <Users className="w-6 h-6 text-amber-300 animate-pulse" />
              ) : (
                <CheckCircle2 className="w-6 h-6 text-emerald-300" />
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm text-white">
                  {isRtl ? activeAlert.zoneNameAr : activeAlert.zoneNameEn}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-black/50 border border-white/20">
                  {activeAlert.type === 'forbidden' ? 'منطقة محظورة 🚫' : activeAlert.type === 'high_crowd' ? 'ازدحام شديد ⚡' : 'منطقة آمنة ✅'}
                </span>
              </div>
              <p className="text-xs font-semibold leading-relaxed">{isRtl ? activeAlert.alertMsgAr : activeAlert.alertMsgEn}</p>
              {activeAlert.safeRouteAr && (
                <p className="text-xs text-yellow-200 bg-black/40 p-2 rounded-lg border border-yellow-500/30 font-medium">
                  🧭 <strong>المسار البديل الآمن:</strong> {activeAlert.safeRouteAr}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => speakWithMaleVoice(activeAlert.alertMsgAr, 'ar-SA')}
              className="px-3 py-1.5 rounded-xl bg-black/50 hover:bg-black/70 border border-white/30 text-xs font-bold transition flex items-center gap-1.5"
            >
              <Volume2 className="w-4 h-4 text-yellow-300" />
              <span>إعادة النطق</span>
            </button>
            <button
              onClick={() => setActiveAlert(null)}
              className="p-1.5 rounded-xl bg-black/30 hover:bg-black/50 text-white/80 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Grid: Map & Geofence Simulation vs Controls & Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Visual Vector Map Stage with Geofence Rings */}
        <div className="lg:col-span-8 bg-[#072218] border border-[#C5A059]/40 rounded-2xl p-4 text-white shadow-2xl space-y-4 islamic-card">
          {/* Geofence Preset Movement Simulator Bar */}
          <div className="bg-[#051810] p-3 rounded-xl border border-[#C5A059]/30 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#D4AF37] flex items-center gap-1.5">
                <Crosshair className="w-4 h-4 text-[#D4AF37]" />
                محاكاة الانتقال بين معالم {activeCity === 'makkah' ? 'مكة المكرمة' : 'المدينة المنورة'}:
              </span>
              <span className="text-[11px] text-[#8AA396] font-mono">
                موقعك: ({pilgrimPos.x}%, {pilgrimPos.y}%)
              </span>
            </div>

            {activeCity === 'makkah' ? (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[11px] font-bold">
                <button
                  onClick={() => simulateMoveTo('haram')}
                  className="py-1.5 px-2 bg-[#0B2C1F] hover:bg-[#0E3A29] text-emerald-300 border border-emerald-500/40 rounded-lg transition text-center"
                >
                  🕋 ساحة الحرم
                </button>
                <button
                  onClick={() => simulateMoveTo('bus')}
                  className="py-1.5 px-2 bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-500/50 rounded-lg transition text-center"
                >
                  🚫 مسار الحافلات
                </button>
                <button
                  onClick={() => simulateMoveTo('construction')}
                  className="py-1.5 px-2 bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-500/50 rounded-lg transition text-center"
                >
                  🚧 الإنشاءات
                </button>
                <button
                  onClick={() => simulateMoveTo('jamarat')}
                  className="py-1.5 px-2 bg-amber-950/60 hover:bg-amber-900/80 text-amber-300 border border-amber-500/50 rounded-lg transition text-center"
                >
                  ⚡ الجمرات
                </button>
                <button
                  onClick={() => simulateMoveTo('safeCamp')}
                  className="py-1.5 px-2 bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-200 border border-emerald-500/50 rounded-lg transition text-center col-span-2 sm:col-span-1"
                >
                  ⛺ مخيم منى
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[11px] font-bold">
                <button
                  onClick={() => simulateMoveTo('haram')}
                  className="py-1.5 px-2 bg-[#0B2C1F] hover:bg-[#0E3A29] text-emerald-300 border border-emerald-500/40 rounded-lg transition text-center"
                >
                  🕌 المسجد النبوي
                </button>
                <button
                  onClick={() => simulateMoveTo('rawdah')}
                  className="py-1.5 px-2 bg-emerald-900/80 hover:bg-emerald-800 text-yellow-300 border border-yellow-500/50 rounded-lg transition text-center"
                >
                  🟢 الروضة الشريفة
                </button>
                <button
                  onClick={() => simulateMoveTo('baqi')}
                  className="py-1.5 px-2 bg-[#122A20] hover:bg-[#1A3A2D] text-emerald-200 border border-emerald-500/40 rounded-lg transition text-center"
                >
                  🪦 مقبرة البقيع
                </button>
                <button
                  onClick={() => simulateMoveTo('uhud')}
                  className="py-1.5 px-2 bg-[#1C2C1D] hover:bg-[#283C29] text-amber-200 border border-amber-500/40 rounded-lg transition text-center"
                >
                  🏔️ جبل أحد
                </button>
                <button
                  onClick={() => simulateMoveTo('quba')}
                  className="py-1.5 px-2 bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-200 border border-emerald-500/50 rounded-lg transition text-center col-span-2 sm:col-span-1"
                >
                  🕌 مسجد قباء
                </button>
              </div>
            )}
          </div>

          {/* Map Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
            {[
              { id: 'all', label: 'الجميع' },
              { id: 'haram', label: 'الحرمين والروضة' },
              { id: 'landmark', label: 'المعالم والمزارات' },
              { id: 'gateway', label: 'الأبواب' },
              { id: 'hotel', label: 'الفنادق' },
              { id: 'transport', label: 'المواصلات' },
              { id: 'health', label: 'المراكز الصحية' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1 rounded-full font-bold border transition whitespace-nowrap shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow font-extrabold'
                    : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/30 hover:border-[#C5A059]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Interactive Map Canvas Stage with Visual Geofence Rings */}
          <div className="relative w-full h-80 sm:h-96 rounded-2xl bg-gradient-to-tr from-[#03110B] via-[#072218] to-[#03110B] border border-[#C5A059]/40 p-4 overflow-hidden flex items-center justify-center shadow-inner">
            {/* Compass Rose Radial Grid */}
            <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
              <Compass className="w-80 h-80 text-[#D4AF37] animate-spin-slow" />
            </div>

            {/* Geofence Zones Radial Rings Render */}
            {GEOFENCE_ZONES.map((zone) => {
              const coords = zoneMapCoords[zone.id] || { x: 50, y: 50 };
              const isForbidden = zone.type === 'forbidden';
              const isHighCrowd = zone.type === 'high_crowd';

              return (
                <div
                  key={'geo-ring-' + zone.id}
                  className={`absolute rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 border-2 ${
                    isForbidden
                      ? 'border-rose-500/70 bg-rose-500/15 animate-pulse'
                      : isHighCrowd
                      ? 'border-amber-400/70 bg-amber-500/15'
                      : 'border-emerald-400/60 bg-emerald-500/10'
                  }`}
                  style={{
                    left: `${coords.x}%`,
                    top: `${coords.y}%`,
                    width: `${zone.radiusMeters * 1.1}px`,
                    height: `${zone.radiusMeters * 1.1}px`,
                  }}
                >
                  <span className="absolute top-1 start-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-black/70 text-white whitespace-nowrap shadow">
                    {zone.nameAr.split('(')[0]}
                  </span>
                </div>
              );
            })}

            {/* Simulated Pilgrim Live Avatar Pin */}
            <div
              className="absolute z-40 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-700 pointer-events-none"
              style={{ left: `${pilgrimPos.x}%`, top: `${pilgrimPos.y}%` }}
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute w-8 h-8 rounded-full bg-yellow-400/40 animate-ping"></span>
                <div className="w-7 h-7 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 border-2 border-white text-black font-extrabold text-xs flex items-center justify-center shadow-2xl">
                  🚶‍♂️
                </div>
                <span className="absolute -bottom-5 bg-black/90 text-yellow-300 font-extrabold text-[10px] px-2 py-0.5 rounded-md border border-yellow-500/50 whitespace-nowrap shadow-lg">
                  موقع الحاج {profile.name ? profile.name : ''}
                </span>
              </div>
            </div>

            {/* Simulated Sacred Landmarks Pins */}
            <div className="relative w-full h-full">
              {filteredLocations.map((loc, idx) => {
                const isSelected = selectedPin?.id === loc.id;
                const top = 20 + ((idx * 27) % 65);
                const left = 15 + ((idx * 33) % 70);

                return (
                  <button
                    key={loc.id}
                    onClick={() => {
                      setSelectedPin(loc);
                      // Move pilgrim towards clicked landmark
                      setPilgrimPos({ x: left, y: top });
                    }}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition duration-300 flex items-center gap-1.5 p-1.5 rounded-xl border text-xs font-bold shadow-lg ${
                      isSelected
                        ? 'bg-[#D4AF37] text-black border-[#D4AF37] z-30 scale-110 shadow-black/80 font-extrabold'
                        : 'bg-[#051810]/90 text-[#D4AF37] border-[#C5A059]/40 hover:scale-105 z-10'
                    }`}
                    style={{ top: `${top}%`, left: `${left}%` }}
                  >
                    <MapPin className={`w-4 h-4 ${isSelected ? 'text-black' : 'text-[#D4AF37]'}`} />
                    <span className="hidden sm:inline whitespace-nowrap">{isRtl ? loc.nameAr : loc.nameEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Landmark Details Card */}
          {selectedPin && (
            <div className="bg-[#051810] border border-[#C5A059]/40 p-4 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#D4AF37]">
                <span className="text-sm font-extrabold">{isRtl ? selectedPin.nameAr : selectedPin.nameEn}</span>
                <span className="text-[#8AA396] uppercase font-mono bg-[#0B2C1F] px-2 py-0.5 rounded border border-[#C5A059]/30">
                  {selectedPin.category}
                </span>
              </div>
              <p className="text-xs text-[#E0E0E0] leading-relaxed">{isRtl ? selectedPin.descriptionAr : selectedPin.descriptionEn}</p>
              {selectedPin.adviceAr && (
                <p className="text-xs text-[#FFF1C5] bg-[#0A291D] p-2 rounded-lg border border-[#C5A059]/30">
                  💡 إرشاد الميدان: {isRtl ? selectedPin.adviceAr : selectedPin.adviceEn}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Right 4 Cols: "Delni" Navigator & Geofence Log History */}
        <div className="lg:col-span-4 space-y-6">
          {/* "Delni" (Guide Me Home) Compass Navigator */}
          <div className="bg-[#072218] border border-[#C5A059]/40 rounded-2xl p-5 text-white shadow-2xl space-y-4 islamic-card">
            <h3 className="font-bold text-[#D4AF37] text-sm border-b border-[#C5A059]/30 pb-2 flex items-center gap-2 font-display">
              <Navigation className="w-4 h-4 text-[#D4AF37]" />
              <span>بوصلة "دلني على مقري والقرب"</span>
            </h3>

            {/* Target Location Toggle */}
            <div className="grid grid-cols-3 gap-1.5 text-[11px] font-bold">
              <button
                onClick={() => setTargetHome('hotelMakkah')}
                className={`py-1.5 px-1 rounded-lg border transition text-center ${
                  targetHome === 'hotelMakkah'
                    ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow font-extrabold'
                    : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/30'
                }`}
              >
                فندق مكة
              </button>
              <button
                onClick={() => setTargetHome('hotelMadinah')}
                className={`py-1.5 px-1 rounded-lg border transition text-center ${
                  targetHome === 'hotelMadinah'
                    ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow font-extrabold'
                    : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/30'
                }`}
              >
                فندق المدينة
              </button>
              <button
                onClick={() => setTargetHome('tentMina')}
                className={`py-1.5 px-1 rounded-lg border transition text-center ${
                  targetHome === 'tentMina'
                    ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow font-extrabold'
                    : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/30'
                }`}
              >
                مخيم منى
              </button>
            </div>

            {/* Compass Display */}
            <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/30 text-center space-y-3">
              <div className="w-24 h-24 rounded-full bg-[#0B2C1F] border-4 border-[#D4AF37] flex items-center justify-center mx-auto relative shadow-inner">
                <div className="transform -rotate-45 text-3xl font-extrabold text-[#D4AF37] animate-pulse">
                  ➔
                </div>
              </div>

              <div>
                <span className="text-xs text-[#8AA396] block font-medium">
                  المسافة المتبقية إلى {targetHome === 'hotelMakkah' ? profile.hotelNameMakkah : targetHome === 'hotelMadinah' ? profile.hotelNameMadinah : profile.tentNumberMina}
                </span>
                <span className="text-xl font-extrabold text-[#D4AF37]">
                  {targetHome === 'hotelMadinah' ? '290 متر' : '380 متر'} <span className="text-xs font-normal text-[#E0E0E0]">(4-5 دقائق مشياً)</span>
                </span>
              </div>
            </div>
          </div>

          {/* Geofence Alerts Log Drawer */}
          <div className="bg-[#072218] border border-[#C5A059]/40 rounded-2xl p-5 text-white shadow-2xl space-y-3 islamic-card">
            <div className="flex items-center justify-between border-b border-[#C5A059]/30 pb-2">
              <h3 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2 font-display">
                <Bell className="w-4 h-4 text-[#D4AF37]" />
                <span>سجل تنبيهات القرب والسياج الجغرافي</span>
              </h3>
              <span className="text-[10px] bg-[#D4AF37]/20 text-[#FFF1C5] px-2 py-0.5 rounded-full font-bold">
                {alertsLog.length} تنبيهات
              </span>
            </div>

            {alertsLog.length === 0 ? (
              <p className="text-xs text-[#8AA396] text-center py-4">لا توجد تنبيهات محظورة حتى الآن. أنت تحركت في نطاق آمن 🟢</p>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {alertsLog.map((log) => (
                  <div
                    key={log.id}
                    className={`p-2.5 rounded-xl border text-xs space-y-1 ${
                      log.type === 'forbidden'
                        ? 'bg-rose-950/60 border-rose-500/50 text-rose-200'
                        : log.type === 'high_crowd'
                        ? 'bg-amber-950/60 border-amber-500/50 text-amber-200'
                        : 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold">
                      <span>{log.zoneNameAr}</span>
                      <span className="text-[10px] opacity-80 font-mono">{log.timestamp}</span>
                    </div>
                    <p className="text-[11px] leading-tight opacity-90">{log.alertMsgAr}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Crowd Heatmap Density List */}
          <div className="bg-[#072218] border border-[#C5A059]/40 rounded-2xl p-5 text-white shadow-2xl space-y-3 islamic-card">
            <h3 className="font-bold text-[#D4AF37] text-sm border-b border-[#C5A059]/30 pb-2 flex items-center gap-2 font-display">
              <Users className="w-4 h-4 text-[#D4AF37]" />
              <span>مؤشرات الكثافة والازدحام الآن</span>
            </h3>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {CROWD_DATA.map((crowd) => (
                <div key={crowd.id} className="bg-[#051810] border border-[#C5A059]/30 p-2.5 rounded-xl text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold text-[#D4AF37]">
                    <span>{isRtl ? crowd.locationAr : crowd.locationEn}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] ${
                        crowd.level === 'low'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : crowd.level === 'moderate'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      }`}
                    >
                      {crowd.densityPercent}% كثافة
                    </span>
                  </div>
                  <p className="text-[11px] text-[#E0E0E0] leading-tight">{isRtl ? crowd.recommendationAr : crowd.recommendationEn}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Custom Pin Creation Modal */}
      {showCustomPinModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0A2218] border border-[#C5A059]/40 rounded-3xl p-6 max-w-md w-full text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-3">
              <h3 className="font-bold text-[#D4AF37] text-base flex items-center gap-2 font-display">
                <MapPin className="w-5 h-5 text-[#D4AF37]" />
                <span>حفظ موقع أو معلم مخصص (أوفلاين)</span>
              </h3>
              <button
                onClick={() => setShowCustomPinModal(false)}
                className="text-[#888] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#A0C0B0]">
              سيعاد حفظ هذا المعلم الجغرافي مباشرة في التخزين المحلي (LocalStorage) بهاتفك لتجده دائماً على الخريطة دون حاجة للإنترنت.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[#C5A059] font-bold block mb-1">اسم المكان أو المعلم (مثل: خيمتي في منى 42، موقف الحافلة)</label>
                <input
                  type="text"
                  value={newPinTitle}
                  onChange={(e) => setNewPinTitle(e.target.value)}
                  placeholder="مثال: مخيم القافلة - مربع 42 منى"
                  className="w-full bg-[#051810] border border-[#C5A059]/40 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="text-[#C5A059] font-bold block mb-1">وصف مخصص أو ملاحظات الوصول</label>
                <textarea
                  value={newPinDesc}
                  onChange={(e) => setNewPinDesc(e.target.value)}
                  placeholder="أدخل أي ملاحظات تساعدك على العودة إلى المكان..."
                  rows={3}
                  className="w-full bg-[#051810] border border-[#C5A059]/40 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setShowCustomPinModal(false)}
                className="flex-1 py-2.5 bg-[#051810] hover:bg-[#0E3A29] text-[#A0C0B0] font-bold text-xs rounded-xl border border-[#C5A059]/30 transition"
              >
                إلغاء
              </button>
              <button
                onClick={() => {
                  if (newPinTitle.trim()) {
                    const newLoc: MapLocation = {
                      id: 'custom-' + Date.now(),
                      city: activeCity,
                      nameAr: newPinTitle,
                      nameEn: newPinTitle,
                      category: 'landmark',
                      latitude: activeCity === 'makkah' ? 21.4225 : 24.4672,
                      longitude: activeCity === 'makkah' ? 39.8262 : 39.6112,
                      descriptionAr: newPinDesc || 'موقع مخصص تم حفظه في التخزين المحلي للاستخدام بدون إنترنت.',
                      descriptionEn: newPinDesc || 'Custom location saved to LocalStorage for offline use.',
                    };
                    addCustomLocation(newLoc);
                    setAllLocations((prev) => [newLoc, ...prev]);
                    setSelectedPin(newLoc);
                    setNewPinTitle('');
                    setNewPinDesc('');
                    setShowCustomPinModal(false);
                  }
                }}
                className="flex-1 py-2.5 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold text-xs rounded-xl shadow transition flex items-center justify-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                <span>حفظ في LocalStorage</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
