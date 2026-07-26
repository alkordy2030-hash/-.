import React, { useState } from 'react';
import { PilgrimProfile, LanguageCode } from '../types';
import {
  getOfflineSyncMetadata,
  forceSyncOfflineCache,
  getStoredCustomLocations,
  getStoredSavedHotel,
  getStoredMapLocations,
  OfflineSyncMetadata
} from '../utils/offlineStorage';
import {
  Database,
  Wifi,
  WifiOff,
  CheckCircle2,
  RefreshCw,
  X,
  MapPin,
  User,
  ShieldCheck,
  BedDouble,
  Compass,
  Sparkles,
  Download
} from 'lucide-react';

interface OfflineSyncModalProps {
  currentLang: LanguageCode;
  profile: PilgrimProfile;
  isOnline: boolean;
  isOpen: boolean;
  onClose: () => void;
  onSyncComplete?: () => void;
}

export const OfflineSyncModal: React.FC<OfflineSyncModalProps> = ({
  currentLang,
  profile,
  isOnline,
  isOpen,
  onClose,
  onSyncComplete,
}) => {
  if (!isOpen) return null;

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';
  const [syncMetadata, setSyncMetadata] = useState<OfflineSyncMetadata>(() => getOfflineSyncMetadata());
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncSuccessMsg, setSyncSuccessMsg] = useState<string | null>(null);

  const customLocations = getStoredCustomLocations();
  const mapLocations = getStoredMapLocations();
  const savedHotel = getStoredSavedHotel();

  const handleForceSync = () => {
    setIsSyncing(true);
    setSyncSuccessMsg(null);

    setTimeout(() => {
      const updatedMeta = forceSyncOfflineCache(profile);
      setSyncMetadata(updatedMeta);
      setIsSyncing(false);
      setSyncSuccessMsg(
        isRtl
          ? 'تم الحفظ والتحديث في التخزين المحلي (LocalStorage) بنجاح! جميع الخرائط والبيانات جاهزة للاستخدام أوفلاين دون إنترنت.'
          : 'Successfully saved and synced to LocalStorage! All maps and profile data are ready for offline use.'
      );

      if (onSyncComplete) {
        onSyncComplete();
      }
    }, 600);
  };

  const formattedDate = syncMetadata.lastSyncedAt
    ? new Date(syncMetadata.lastSyncedAt).toLocaleString(isRtl ? 'ar-SA' : 'en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : (isRtl ? 'الآن' : 'Just now');

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0A2218] border border-[#C5A059]/40 rounded-3xl p-6 max-w-lg w-full text-white space-y-5 shadow-2xl relative overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-[#C5A059]/20 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#0F3A28] border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-[#D4AF37] text-base font-display">
                {isRtl ? 'إدارة التخزين المحلي والخرائط أوفلاين' : 'LocalStorage & Offline Maps Manager'}
              </h3>
              <p className="text-xs text-[#A0C0B0]">
                {isRtl ? 'تخزين بياناتك ومعالم الخريطة للوصول إليها بدون إنترنت' : 'Access profile & maps offline without internet connection'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#888] hover:text-white p-1 rounded-xl bg-[#072218] border border-[#C5A059]/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Connection & Storage Status Banner */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className={`p-3 rounded-2xl border flex items-center gap-2.5 ${
            isOnline
              ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
              : 'bg-amber-950/60 border-amber-500/40 text-amber-200'
          }`}>
            {isOnline ? (
              <Wifi className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <WifiOff className="w-5 h-5 text-amber-400 shrink-0" />
            )}
            <div>
              <span className="font-bold block">
                {isOnline ? (isRtl ? 'متصل بالشبكة' : 'Online Mode') : (isRtl ? 'وضع أوفلاين (بدون إنترنت)' : 'Offline Mode')}
              </span>
              <span className="text-[10px] opacity-80">
                {isOnline
                  ? (isRtl ? 'الإنترنت متوفر الآن' : 'Network Available')
                  : (isRtl ? 'يعمل من التخزين المحلي' : 'Running from LocalStorage')}
              </span>
            </div>
          </div>

          <div className="bg-[#072218] p-3 rounded-2xl border border-[#C5A059]/30 text-[#FFF1C5] flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0" />
            <div>
              <span className="font-bold block">
                {isRtl ? 'حالة التخزين المحلي' : 'LocalStorage Status'}
              </span>
              <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 inline" />
                {isRtl ? 'نشط ومحفوظ محلياً' : 'Active & Saved'}
              </span>
            </div>
          </div>
        </div>

        {/* Cached Content Summary */}
        <div className="bg-[#051810] p-4 rounded-2xl border border-[#C5A059]/20 space-y-3 text-xs">
          <div className="flex items-center justify-between border-b border-[#C5A059]/15 pb-2">
            <span className="text-[#A0C0B0] font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              {isRtl ? 'البيانات المخزنة محلياً بالهاتف:' : 'Data Cached Locally:'}
            </span>
            <span className="text-[11px] text-[#D4AF37] font-mono">
              {isRtl ? `آخر مزامنة: ${formattedDate}` : `Synced: ${formattedDate}`}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div className="bg-[#0B2C1F] p-2.5 rounded-xl border border-[#C5A059]/20 flex items-center gap-2">
              <User className="w-4 h-4 text-[#D4AF37]" />
              <div>
                <p className="font-bold text-white">{profile.name}</p>
                <p className="text-[10px] text-[#A0C0B0]">{isRtl ? 'بيانات الملف والاتصال والطوارئ' : 'Profile & Emergency Data'}</p>
              </div>
            </div>

            <div className="bg-[#0B2C1F] p-2.5 rounded-xl border border-[#C5A059]/20 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#D4AF37]" />
              <div>
                <p className="font-bold text-white">
                  {mapLocations.length + customLocations.length} {isRtl ? 'معلم جغرافيا وخريطة' : 'Map Locations'}
                </p>
                <p className="text-[10px] text-[#A0C0B0]">
                  {customLocations.length > 0
                    ? (isRtl ? `منها ${customLocations.length} مواقع مخصصة` : `${customLocations.length} custom pins`)
                    : (isRtl ? 'أبواب الحرم والمشاعر ومحطات الحافلات' : 'Holy Sites, Gates & Busses')}
                </p>
              </div>
            </div>

            <div className="bg-[#0B2C1F] p-2.5 rounded-xl border border-[#C5A059]/20 flex items-center gap-2 col-span-1 sm:col-span-2">
              <BedDouble className="w-4 h-4 text-[#D4AF37]" />
              <div className="truncate">
                <p className="font-bold text-white truncate">{savedHotel.name || profile.hotelNameMakkah}</p>
                <p className="text-[10px] text-[#A0C0B0] truncate">{savedHotel.details || profile.hotelLocationMakkah}</p>
              </div>
            </div>
          </div>
        </div>

        {syncSuccessMsg && (
          <div className="p-3 bg-emerald-950/80 border border-emerald-500/50 rounded-xl text-emerald-200 text-xs flex items-start gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <p>{syncSuccessMsg}</p>
          </div>
        )}

        {/* Action Controls */}
        <div className="space-y-2">
          <button
            onClick={handleForceSync}
            disabled={isSyncing}
            className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#e5bf45] hover:to-[#d4af37] text-black font-extrabold text-xs rounded-xl transition shadow-xl flex items-center justify-center gap-2 border border-[#FFF1C5]"
          >
            <Download className={`w-4 h-4 ${isSyncing ? 'animate-bounce' : ''}`} />
            <span>
              {isSyncing
                ? (isRtl ? 'جاري حفظ البيانات في LocalStorage...' : 'Saving to LocalStorage...')
                : (isRtl ? 'تحديث وحفظ الحزمة الأوفلاين الآن' : 'Sync & Cache Offline Package')}
            </span>
          </button>

          <button
            onClick={onClose}
            className="w-full py-2.5 bg-[#072218] hover:bg-[#0B2C1F] text-[#A0C0B0] font-bold text-xs rounded-xl border border-[#C5A059]/20 transition"
          >
            {isRtl ? 'إغلاق النافذة' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
