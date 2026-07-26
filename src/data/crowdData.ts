import { CrowdDensity } from '../types';

export const CROWD_DATA: CrowdDensity[] = [
  {
    id: 'mataf-ground',
    locationAr: 'صحن المطاف الأرضي (حول الكعبة)',
    locationEn: 'Ground Mataf Courtyard (Kaaba Area)',
    densityPercent: 78,
    level: 'high',
    recommendationAr: 'ازدحام مرتفع. يفضل كبار السن استخدام الأدوار العلوية أو العربات الكهربائية.',
    recommendationEn: 'High density. Elders are advised to use upper floors or electric carts.',
    bestHours: ['08:00 AM - 10:30 AM', '01:30 AM - 04:00 AM']
  },
  {
    id: 'mataf-first-floor',
    locationAr: 'المطاف - الدور الأول',
    locationEn: 'Mataf - First Floor',
    densityPercent: 42,
    level: 'moderate',
    recommendationAr: 'انسيابية ممتازة ومناسب للعائلات وكبار السن.',
    recommendationEn: 'Smooth flow, very suitable for families and elderly.',
    bestHours: ['07:00 AM - 11:30 AM', '11:00 PM - 03:00 AM']
  },
  {
    id: 'sai-track',
    locationAr: 'المسعى الأرضي (الصفا والمروة)',
    locationEn: 'Ground Sa\'i Gallery',
    densityPercent: 55,
    level: 'moderate',
    recommendationAr: 'حركة متوسطة مستمرة وخالية من العوائق.',
    recommendationEn: 'Moderate steady movement with clear walking corridors.',
    bestHours: ['24/7 (Continuous flow)']
  },
  {
    id: 'jamarat-bridge',
    locationAr: 'جسر الجمرات (مشعر منى)',
    locationEn: 'Jamarat Bridge (Mina)',
    densityPercent: 30,
    level: 'low',
    recommendationAr: 'أوقات مثالية للرمي بحسب الجدول الزمني المحدد للحملات.',
    recommendationEn: 'Ideal timing for stoning according to scheduled campaign slots.',
    bestHours: ['06:00 AM - 10:00 AM', '09:00 PM - 12:00 AM']
  },
  {
    id: 'rawdah-sharifah',
    locationAr: 'الروضة الشريفة (المسجد النبوي)',
    locationEn: 'Rawdah Sharifah (Prophet Mosque)',
    densityPercent: 90,
    level: 'extreme',
    recommendationAr: 'الدخول محصور على أصحاب التصاريح المؤكدة عبر نسك فقط.',
    recommendationEn: 'Entry restricted strictly to confirmed Nusuk permit holders.',
    bestHours: ['According to Nusuk app time slot']
  }
];
