export type LanguageCode = 'ar' | 'en' | 'ur' | 'id' | 'tr' | 'fr' | 'fa' | 'ha' | 'bn';

export interface LanguageInfo {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  dir: 'rtl' | 'ltr';
}

export type PilgrimPhase = 
  | 'planning' 
  | 'pre_trip' 
  | 'ihram' 
  | 'tawaf' 
  | 'sai' 
  | 'arafat' 
  | 'muzdalifah' 
  | 'mina' 
  | 'madinah' 
  | 'completed';

export type Madhhab = 'general' | 'hanafi' | 'shafi' | 'maliki' | 'hanbali';

export interface PilgrimProfile {
  name: string;
  country: string;
  familySize: number;
  budgetType: 'Budget' | 'Moderate' | 'VIP Luxury';
  language: LanguageCode;
  madhhab: Madhhab;
  hotelNameMakkah: string;
  hotelLocationMakkah: string;
  hotelNameMadinah: string;
  tentNumberMina: string;
  groupLeaderPhone: string;
  emergencyContactPhone: string;
  medicalConditions: string;
  bloodType: string;
}

export interface DuaItem {
  id: string;
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
  category: 'tawaf' | 'sai' | 'arafat' | 'muzdalifah' | 'mina' | 'madinah' | 'general' | 'ihram';
  circuitOrRound?: number;
  virtue?: string;
}

export interface QuranVerse {
  number: number;
  textArabic: string;
  transliteration: string;
  translation: string;
}

export interface QuranSurah {
  id: string;
  number: number;
  nameArabic: string;
  nameEnglish: string;
  nameTranslation: string;
  versesCount: number;
  revelationType: 'Meccan' | 'Medinan';
  verses: QuranVerse[];
}

export interface MapLocation {
  id: string;
  nameAr: string;
  nameEn: string;
  category: 'haram' | 'gateway' | 'camp' | 'health' | 'transport' | 'hotel' | 'landmark';
  city?: 'makkah' | 'madinah';
  latitude: number;
  longitude: number;
  descriptionAr: string;
  descriptionEn: string;
  adviceAr?: string;
  adviceEn?: string;
}

export interface FairPriceItem {
  id: string;
  nameAr: string;
  nameEn: string;
  category: 'transport' | 'shopping' | 'food' | 'services' | 'accommodation';
  fairPriceSAR: number;
  rangeSAR: string;
  unitAr: string;
  unitEn: string;
  tipsAr: string;
  tipsEn: string;
}

export interface NusukPermit {
  id: string;
  titleAr: string;
  titleEn: string;
  type: 'umrah' | 'rawdah_men' | 'rawdah_women' | 'hajj_slot';
  dateStr: string;
  timeSlot: string;
  status: 'active' | 'upcoming' | 'used' | 'expired';
  gateNameAr: string;
  gateNameEn: string;
  qrCodeMock: string;
}

export interface VitalStats {
  heartRate: number;
  bodyTempC: number;
  stepsToday: number;
  distanceKm: number;
  hydrationPercent: number;
  heatstrokeRisk: 'low' | 'moderate' | 'high' | 'extreme';
  lastUpdated: string;
}

export interface CrowdDensity {
  id: string;
  locationAr: string;
  locationEn: string;
  densityPercent: number;
  level: 'low' | 'moderate' | 'high' | 'extreme';
  recommendationAr: string;
  recommendationEn: string;
  bestHours: string[];
}

export interface FiqhIssue {
  id: string;
  titleAr: string;
  titleEn: string;
  category: 'ihram_prohibition' | 'tawaf_validity' | 'sai_validity' | 'hajj_pillars';
  descriptionAr: string;
  descriptionEn: string;
  rulingAr: Record<Madhhab, string>;
  rulingEn: Record<Madhhab, string>;
  fidyaRequirementAr: string;
  fidyaRequirementEn: string;
}

export interface GeofenceZone {
  id: string;
  nameAr: string;
  nameEn: string;
  type: 'safe' | 'forbidden' | 'high_crowd' | 'medical';
  latitude: number;
  longitude: number;
  radiusMeters: number;
  descriptionAr: string;
  descriptionEn: string;
  alertMsgAr: string;
  alertMsgEn: string;
  safeRouteAr?: string;
  safeRouteEn?: string;
}

export interface GeofenceAlert {
  id: string;
  zoneId: string;
  zoneNameAr: string;
  zoneNameEn: string;
  type: 'safe' | 'forbidden' | 'high_crowd' | 'medical';
  timestamp: string;
  alertMsgAr: string;
  alertMsgEn: string;
  distanceMeters: number;
  safeRouteAr?: string;
  isRead: boolean;
}

export interface RitualLocationAlert {
  id: string;
  titleAr: string;
  titleEn: string;
  ritualType: 'umrah' | 'hajj' | 'prayer' | 'general';
  locationNameAr: string;
  locationNameEn: string;
  latitude: number;
  longitude: number;
  radiusMeters: number;
  scheduledTime: string;
  scheduledDays?: string;
  repeatType: 'once' | 'daily' | 'location_entry';
  isEnabled: boolean;
  notesAr: string;
  notesEn: string;
  duaToReciteAr?: string;
  duaToReciteEn?: string;
}

export interface TranslationsMap {
  [key: string]: Record<LanguageCode, string>;
}
