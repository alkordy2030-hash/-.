import { PilgrimProfile, MapLocation, LanguageCode, PilgrimPhase } from '../types';
import { MAP_LOCATIONS } from '../data/mapLocations';

const PROFILE_KEY = 'arafat_pilgrim_profile';
const MAP_LOCATIONS_KEY = 'arafat_offline_map_locations';
const CUSTOM_LOCATIONS_KEY = 'arafat_custom_map_locations';
const SAVED_HOTEL_KEY = 'arafat_saved_hotel_location';
const APP_STATE_KEY = 'arafat_app_state';
const OFFLINE_SYNC_INFO_KEY = 'arafat_offline_sync_info';

export const DEFAULT_PROFILE: PilgrimProfile = {
  name: 'عبد الله بن أحمد',
  country: 'مصر',
  familySize: 2,
  budgetType: 'Moderate',
  language: 'ar',
  madhhab: 'general',
  hotelNameMakkah: 'فندق أبراج الحرم - مكة',
  hotelLocationMakkah: 'طريق أجياد - مكة المكرمة',
  hotelNameMadinah: 'فندق دار التقوى - المدينة',
  tentNumberMina: 'مربع 42 - مشعر منى',
  groupLeaderPhone: '+966 54 606 8859',
  emergencyContactPhone: '+20 10 987 6543',
  medicalConditions: 'لا يوجد أمراض مزمنة',
  bloodType: 'O+',
};

export interface SavedHotelData {
  name: string;
  lat?: number;
  lng?: number;
  details: string;
  city?: 'makkah' | 'madinah';
}

export interface OfflineSyncMetadata {
  lastSyncedAt: string;
  profileSaved: boolean;
  totalLocationsCount: number;
  customLocationsCount: number;
  isOfflineReady: boolean;
}

// Safely get item from localStorage
function safeGetItem(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem(key);
    }
  } catch (err) {
    console.warn(`[LocalStorage] Error reading ${key}:`, err);
  }
  return null;
}

// Safely set item in localStorage
function safeSetItem(key: string, value: string): boolean {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(key, value);
      return true;
    }
  } catch (err) {
    console.warn(`[LocalStorage] Error writing ${key}:`, err);
  }
  return false;
}

/**
 * Load Pilgrim Profile from LocalStorage with default fallback
 */
export function getStoredProfile(): PilgrimProfile {
  const raw = safeGetItem(PROFILE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_PROFILE, ...parsed };
    } catch (e) {
      console.warn('[LocalStorage] Error parsing stored profile, using default', e);
    }
  }
  return DEFAULT_PROFILE;
}

/**
 * Save Pilgrim Profile to LocalStorage
 */
export function saveStoredProfile(profile: PilgrimProfile): boolean {
  const success = safeSetItem(PROFILE_KEY, JSON.stringify(profile));
  updateOfflineSyncMetadata();
  return success;
}

/**
 * Load cached Map Locations from LocalStorage or default MAP_LOCATIONS
 */
export function getStoredMapLocations(): MapLocation[] {
  const raw = safeGetItem(MAP_LOCATIONS_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch (e) {
      console.warn('[LocalStorage] Error parsing map locations', e);
    }
  }
  // Fallback to default MAP_LOCATIONS and auto-cache them
  saveStoredMapLocations(MAP_LOCATIONS);
  return MAP_LOCATIONS;
}

/**
 * Save Map Locations to LocalStorage
 */
export function saveStoredMapLocations(locations: MapLocation[]): boolean {
  const success = safeSetItem(MAP_LOCATIONS_KEY, JSON.stringify(locations));
  updateOfflineSyncMetadata();
  return success;
}

/**
 * Load custom pinned locations created by the user
 */
export function getStoredCustomLocations(): MapLocation[] {
  const raw = safeGetItem(CUSTOM_LOCATIONS_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch (e) {
      console.warn('[LocalStorage] Error parsing custom locations', e);
    }
  }
  return [];
}

/**
 * Save custom user locations to LocalStorage
 */
export function saveStoredCustomLocations(locations: MapLocation[]): boolean {
  const success = safeSetItem(CUSTOM_LOCATIONS_KEY, JSON.stringify(locations));
  updateOfflineSyncMetadata();
  return success;
}

/**
 * Add a new custom pinned location
 */
export function addCustomLocation(location: MapLocation): MapLocation[] {
  const existing = getStoredCustomLocations();
  const updated = [location, ...existing.filter((l) => l.id !== location.id)];
  saveStoredCustomLocations(updated);
  return updated;
}

/**
 * Load saved hotel location details
 */
export function getStoredSavedHotel(): SavedHotelData {
  const raw = safeGetItem(SAVED_HOTEL_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      return parsed;
    } catch (e) {
      console.warn('[LocalStorage] Error parsing saved hotel', e);
    }
  }
  const defaultHotel: SavedHotelData = {
    name: 'فندق أبراج الحرم - مكة المكرمة',
    details: 'طريق أجياد - يبعد 500 متر عن ساحات الحرم المكي',
    city: 'makkah',
    lat: 21.421,
    lng: 39.825,
  };
  saveStoredSavedHotel(defaultHotel);
  return defaultHotel;
}

/**
 * Save hotel location to LocalStorage
 */
export function saveStoredSavedHotel(hotel: SavedHotelData): boolean {
  const success = safeSetItem(SAVED_HOTEL_KEY, JSON.stringify(hotel));
  updateOfflineSyncMetadata();
  return success;
}

/**
 * Load stored language & phase
 */
export function getStoredAppState(): { lang: LanguageCode; phase: PilgrimPhase } {
  const raw = safeGetItem(APP_STATE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      return {
        lang: parsed.lang || 'ar',
        phase: parsed.phase || 'tawaf',
      };
    } catch (e) {
      console.warn('[LocalStorage] Error parsing app state', e);
    }
  }
  return { lang: 'ar', phase: 'tawaf' };
}

/**
 * Save app state (language & phase)
 */
export function saveStoredAppState(state: { lang?: LanguageCode; phase?: PilgrimPhase }): void {
  const current = getStoredAppState();
  safeSetItem(APP_STATE_KEY, JSON.stringify({ ...current, ...state }));
}

/**
 * Update offline sync metadata timestamp and details
 */
export function updateOfflineSyncMetadata(): OfflineSyncMetadata {
  const locations = getStoredMapLocations();
  const customLocs = getStoredCustomLocations();
  const profile = getStoredProfile();

  const metadata: OfflineSyncMetadata = {
    lastSyncedAt: new Date().toISOString(),
    profileSaved: Boolean(profile && profile.name),
    totalLocationsCount: locations.length + customLocs.length,
    customLocationsCount: customLocs.length,
    isOfflineReady: true,
  };

  safeSetItem(OFFLINE_SYNC_INFO_KEY, JSON.stringify(metadata));
  return metadata;
}

/**
 * Get offline sync status metadata
 */
export function getOfflineSyncMetadata(): OfflineSyncMetadata {
  const raw = safeGetItem(OFFLINE_SYNC_INFO_KEY);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (e) {
      console.warn('[LocalStorage] Error parsing sync metadata', e);
    }
  }
  return updateOfflineSyncMetadata();
}

/**
 * Force sync/download all default offline packages to LocalStorage
 */
export function forceSyncOfflineCache(profile: PilgrimProfile): OfflineSyncMetadata {
  saveStoredProfile(profile);
  saveStoredMapLocations(MAP_LOCATIONS);
  return updateOfflineSyncMetadata();
}

export const RITUAL_ALERTS_KEY = 'arafat_ritual_location_alerts_v1';

export const DEFAULT_RITUAL_LOCATION_ALERTS: import('../types').RitualLocationAlert[] = [
  {
    id: 'alert-miqat-tanim',
    titleAr: 'تنبيه نية الإحرام بميقات التنعيم',
    titleEn: 'Tan\'im Miqat Ihram Alert',
    ritualType: 'umrah',
    locationNameAr: 'مسجد عائشة - ميقات التنعيم',
    locationNameEn: 'Aisha Mosque - Tan\'im Miqat',
    latitude: 21.4647,
    longitude: 39.8080,
    radiusMeters: 1000,
    scheduledTime: '08:00',
    scheduledDays: 'يومياً / عند الوصول',
    repeatType: 'location_entry',
    isEnabled: true,
    notesAr: 'التجهز للإحرام والاغتسال وارتداء ملابس الإحرام وقطع التلبية قبل دخول الحرم.',
    notesEn: 'Prepare for Ihram, perform Ghusl, put on Ihram garments, and recite Talbiyah.',
    duaToReciteAr: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً.. لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ',
    duaToReciteEn: 'Labbayka Allahumma Umrah.. Labbayka Allahumma Labbayk'
  },
  {
    id: 'alert-haram-tawaf',
    titleAr: 'تنبيه الوصول للحرم المكي وبدء الطواف',
    titleEn: 'Masjid Al-Haram Arrival & Tawaf Start Alert',
    ritualType: 'umrah',
    locationNameAr: 'الحرم المكي - الكعبة المشرفة',
    locationNameEn: 'Masjid Al-Haram - Holy Kaaba',
    latitude: 21.4225,
    longitude: 39.8262,
    radiusMeters: 500,
    scheduledTime: '09:30',
    scheduledDays: 'يومياً',
    repeatType: 'location_entry',
    isEnabled: true,
    notesAr: 'قطع التلبية والإضطباع للرجال والتوجه لمكافأة محاذاة الحجر الأسود لبدء العداد (7 أشواط).',
    notesEn: 'Stop Talbiyah, perform Idtiba for men, align with Black Stone to start 7 circuits.',
    duaToReciteAr: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.. بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ',
    duaToReciteEn: 'Allahumma iftah li abwaba rahmatik.. Bismillahi Allahu Akbar'
  },
  {
    id: 'alert-makam-ibrahim',
    titleAr: 'تنبيه صلاة ركعتي الطواف والشرب من زمزم',
    titleEn: 'Tawaf 2 Rak\'ahs & Zamzam Drink Alert',
    ritualType: 'umrah',
    locationNameAr: 'صحن المطاف - مقام إبراهيم',
    locationNameEn: 'Mataf - Maqam Ibrahim',
    latitude: 21.4225,
    longitude: 39.8262,
    radiusMeters: 200,
    scheduledTime: '10:30',
    scheduledDays: 'بعد تمام 7 أشواط',
    repeatType: 'once',
    isEnabled: true,
    notesAr: 'صلاة ركعتين خفيفتين خلف مقام إبراهيم والشرب والتضلع من ماء زمزم المبارك.',
    notesEn: 'Pray 2 rakah behind Maqam Ibrahim and drink Zamzam water.',
    duaToReciteAr: 'وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى.. اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا',
    duaToReciteEn: 'Wattakhidhu min maqami Ibrahima musalla.. Allahumma inni as\'aluka \'ilman nafi\'a'
  },
  {
    id: 'alert-safa-marwah',
    titleAr: 'تنبيه السعي بين الصفا والمروة',
    titleEn: 'Sa\'i between Safa & Marwah Alert',
    ritualType: 'umrah',
    locationNameAr: 'المسعى - جبل الصفا',
    locationNameEn: 'Mas\'a - Mount Safa',
    latitude: 21.4222,
    longitude: 39.8272,
    radiusMeters: 300,
    scheduledTime: '11:00',
    scheduledDays: 'يومياً',
    repeatType: 'location_entry',
    isEnabled: true,
    notesAr: 'الصعود على الصفا والبدء بـ 7 أشواط كاملة والهرولة الخفيفة بين العلمين الأخضرين للرجال.',
    notesEn: 'Ascend Safa, complete 7 rounds, light jog between green lights for men.',
    duaToReciteAr: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ.. أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ',
    duaToReciteEn: 'Innas-Safa wal-Marwata min sha\'a\'irillah.. Abda\'u bima bada\'allahu bih'
  },
  {
    id: 'alert-tarwiyah-mina',
    titleAr: 'تنبيه يوم التروية والمبيت بمنى (8 ذو الحجة)',
    titleEn: 'Day of Tarwiyah & Mina Stay Alert',
    ritualType: 'hajj',
    locationNameAr: 'مشعر منى - مخيمات الحجاج',
    locationNameEn: 'Mina Camp Area',
    latitude: 21.4133,
    longitude: 39.8933,
    radiusMeters: 1500,
    scheduledTime: '07:00',
    scheduledDays: '8 ذو الحجة',
    repeatType: 'once',
    isEnabled: true,
    notesAr: 'التوجه إلى منى والمبيت بها وصلاة الظهر والعصر والمغرب والعشاء والفجر قصراً بلا جمع.',
    notesEn: 'Proceed to Mina, stay overnight, offer prayers shortened without combining.',
    duaToReciteAr: 'لَبَّيْكَ اللَّهُمَّ حَجًّا.. لَبَّيْكَ لا شَرِيكَ لَكَ لَبَّيْكَ',
    duaToReciteEn: 'Labbayka Allahumma Hajjan.. Labbayka la sharika laka Labbayk'
  },
  {
    id: 'alert-wuquf-arafat',
    titleAr: 'تنبيه الوقوف بعرفة (9 ذو الحجة - ركن الحج الأعظم)',
    titleEn: 'Day of Arafat Wuquf Alert',
    ritualType: 'hajj',
    locationNameAr: 'مشعر عرفات - جبل الرحمة',
    locationNameEn: 'Arafat - Mount Mercy',
    latitude: 21.3549,
    longitude: 39.9841,
    radiusMeters: 2000,
    scheduledTime: '12:15',
    scheduledDays: '9 ذو الحجة',
    repeatType: 'once',
    isEnabled: true,
    notesAr: 'التفرغ التام للدعاء والتضرع من بعد الزوال وحتى غروب الشمس، والجمع والقصر بين الظهر والعصر.',
    notesEn: 'Dedicated supplication from Dhuhr until sunset, combine Dhuhr & Asr prayers.',
    duaToReciteAr: 'خَيْرُ الدُّعَاءِ دُعَاءُ يَوْمِ عَرَفَةَ: لا إلَهَ إلاَّ اللهُ وَحْدَهُ لا شَرِيكَ لَهُ',
    duaToReciteEn: 'Khayrud-du\'a\'i du\'a\'u yawmi \'Arafah: La ilaha illallahu wahdahu la sharika lah'
  },
  {
    id: 'alert-muzdalifah-stay',
    titleAr: 'تنبيه النزول بمزدلفة وجمع الحصى (ليلة 10 ذو الحجة)',
    titleEn: 'Muzdalifah Arrival & Pebbles Collection Alert',
    ritualType: 'hajj',
    locationNameAr: 'مشعر مزدلفة',
    locationNameEn: 'Muzdalifah Holy Site',
    latitude: 21.3891,
    longitude: 39.9142,
    radiusMeters: 1500,
    scheduledTime: '19:30',
    scheduledDays: 'ليلة 10 ذو الحجة',
    repeatType: 'once',
    isEnabled: true,
    notesAr: 'صلاة المغرب والعشاء جمع تأخير وقصراً، والمبيت بها والتقاط 7 حصيات لجمرة العقبة.',
    notesEn: 'Pray Maghrib & Isha combined/shortened, stay overnight and collect pebbles.',
    duaToReciteAr: 'اللَّهُمَّ كَمَا وَقَفْتَنَا فِيهِ وَأَرَيْتَنَا إِيَّاهُ فَوَفِّقْنَا لِذِكْرِكَ',
    duaToReciteEn: 'Allahumma kama waqaftana fihi wa araytana iyyahu fawaffiqna lidhikrik'
  },
  {
    id: 'alert-jamarat-rami',
    titleAr: 'تنبيه رمي جمرة العقبة الكبرى (10 ذو الحجة)',
    titleEn: 'Rami Jamarat Al-Aqaba Alert',
    ritualType: 'hajj',
    locationNameAr: 'جسر الجمرات - مشعر منى',
    locationNameEn: 'Jamarat Bridge - Mina',
    latitude: 21.4180,
    longitude: 39.8730,
    radiusMeters: 800,
    scheduledTime: '08:30',
    scheduledDays: '10 - 13 ذو الحجة',
    repeatType: 'daily',
    isEnabled: true,
    notesAr: 'رمي الجمرة بـ 7 حصيات متعاقبات والتكبير مع كل حصاة ثم الحلق/التقصير للتحلل الأصغر.',
    notesEn: 'Pelt Jamarat with 7 pebbles saying Allahu Akbar with each, then shave/trim hair.',
    duaToReciteAr: 'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ رَغْمًا لِلشَّيْطَانِ وَرِضًا لِلرَّحْمَنِ',
    duaToReciteEn: 'Bismillahi Allahu Akbar raghman lish-shaytani wa ridan lir-Rahman'
  }
];

export function getStoredRitualAlerts(): import('../types').RitualLocationAlert[] {
  const raw = safeGetItem(RITUAL_ALERTS_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch (e) {
      console.warn('[LocalStorage] Error parsing stored ritual alerts', e);
    }
  }
  return DEFAULT_RITUAL_LOCATION_ALERTS;
}

export function saveStoredRitualAlerts(alerts: import('../types').RitualLocationAlert[]): boolean {
  return safeSetItem(RITUAL_ALERTS_KEY, JSON.stringify(alerts));
}
