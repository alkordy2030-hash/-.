import { LanguageCode } from '../types';

export interface SpiritualInsight {
  id: string;
  type: 'quran' | 'hadith';
  titleAr: string;
  titleEn: string;
  arabicText: string;
  translationEn: string;
  referenceAr: string;
  referenceEn: string;
  lessonAr: string;
  lessonEn: string;
}

export const SPIRITUAL_INSIGHTS: SpiritualInsight[] = [
  {
    id: 'insight_1',
    type: 'quran',
    titleAr: 'سكينة الحج والتقوى وتجنب الخصام',
    titleEn: 'Serenity, Piety & Refraining from Disputes',
    arabicText: 'الْحَجُّ أَشْهُرٌ مَّعْلُومَاتٌ ۚ فَمَن فَرَضَ فِيهِنَّ الْحَجَّ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ ۗ وَمَا تَفْعَلُوا مِنْ خَيْرٍ يَعْلَمْهُ اللَّهُ ۗ وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَىٰ ۚ وَاتَّقُونِ يَا أُولِي الْأَلْبَابِ',
    translationEn: 'Hajj is [during] well-known months, so whoever has made Hajj obligatory upon himself therein, there is [to be for him] no sexual relation and no disobedience and no disputing during Hajj. And whatever good you do - Allah knows it. And take a provision, but indeed, the best provision is fear of Allah. And fear Me, O you of understanding.',
    referenceAr: 'سورة البقرة - الآية 197',
    referenceEn: 'Surah Al-Baqarah - Verse 197',
    lessonAr: 'ضبط النفس وطهارة اللسان والبعد عن المراء والجدال أثناء أداء المناسك يورث طمأنينة القلب وحسن قبول الحج.',
    lessonEn: 'Self-restraint, clean speech, and avoiding arguments foster tranquility of the heart and acceptance of Hajj.'
  },
  {
    id: 'insight_2',
    type: 'hadith',
    titleAr: 'السكينة والرفق عند الإفاضة والتنقل',
    titleEn: 'Tranquility & Gentleness During Movements',
    arabicText: 'قَالَ رَسُولُ اللَّهِ ﷺ لِلنَّاسِ حِينَ دَفَعُوا مِنْ عَرَفَةَ: «أَيُّهَا النَّاسُ، عَلَيْكُمْ بِالسَّكِينَةِ؛ فَإِنَّ الْبِرَّ لَيْسَ بِالإِيجَافِ»',
    translationEn: 'The Messenger of Allah ﷺ said to the people when departing from Arafat: "O people, maintain tranquility and composure, for righteousness is not achieved through rushing."',
    referenceAr: 'صحيح البخاري ومسلم - الحديث الشريف',
    referenceEn: 'Sahih Al-Bukhari & Muslim',
    lessonAr: 'السكينة والتأنّي والرفق مع الحجاج الآخرين أثناء التنقل بين المشاعر حكمة نبوية جليلة تحفظ الأرواح وتُعلي الخشوع.',
    lessonEn: 'Maintaining composure and gentleness towards fellow pilgrims preserves safety and elevates spiritual devotion.'
  },
  {
    id: 'insight_3',
    type: 'quran',
    titleAr: 'الاستعانة بالصبر والصلوات',
    titleEn: 'Seeking Strength Through Patience & Prayer',
    arabicText: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    translationEn: 'O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.',
    referenceAr: 'سورة البقرة - الآية 153',
    referenceEn: 'Surah Al-Baqarah - Verse 153',
    lessonAr: 'الصبر هو خير زاد للحاج والمعتمر أمام مشاق السفر والتزاحم، وبها ينال ضيف الرحمن معية الله الخاصة.',
    lessonEn: 'Patience is the pilgrim’s vital provision amidst travel fatigue and crowds, earning Allah’s divine guidance.'
  },
  {
    id: 'insight_4',
    type: 'hadith',
    titleAr: 'البشارة بالحج المبرور النقي',
    titleEn: 'Glad Tidings of a Pure & Accepted Hajj',
    arabicText: 'قَالَ رَسُولُ اللَّهِ ﷺ: «مَنْ حَجَّ لِلَّهِ فَلَمْ يَرْفُثْ وَلَمْ يَفْسُقْ رَجَعَ كَيَوْمِ وَلَدَتْهُ أُمُّهُ»',
    translationEn: 'The Messenger of Allah ﷺ said: "Whoever performs Hajj for the sake of Allah and does not commit any obscenity or transgression will return [free of sins] as on the day his mother gave birth to him."',
    referenceAr: 'صحيح البخاري',
    referenceEn: 'Sahih Al-Bukhari',
    lessonAr: 'عظمة أجر الحج القائم على سلامة الصدر، وحفظ اللسان، وكف الأذى، والصبر على سلوك الآخرين.',
    lessonEn: 'Great glad tidings for those who keep a pure heart, restrain their tongues, and remain patient with others.'
  },
  {
    id: 'insight_5',
    type: 'quran',
    titleAr: 'تعظيم شعائر الله بوقار القلوب',
    titleEn: 'Honoring the Symbols of Allah with Reverence',
    arabicText: 'ذَٰلِكَ وَمَن يُعَظِّمْ شَعَائِرَ اللَّهِ فَإِنَّهَا مِن تَقْوَى الْقُلُوبِ',
    translationEn: 'That [is so]. And whoever honors the symbols of Allah - indeed, it is from the piety of hearts.',
    referenceAr: 'سورة الحج - الآية 32',
    referenceEn: 'Surah Al-Hajj - Verse 32',
    lessonAr: 'إظهار الوقار والسكينة والخشوع عند الطواف والسعي والوقوف بعرفة يعكس تقوى القلوب وإجلال البيت الحرام.',
    lessonEn: 'Exhibiting dignity, serenity, and reverence during Tawaf, Sa’i, and Arafat reflects true heart-pious devotion.'
  },
  {
    id: 'insight_6',
    type: 'hadith',
    titleAr: 'يسر الشريعة والسماحة في المناسك',
    titleEn: 'Ease & Tolerance in Hajj Rituals',
    arabicText: 'مَا سُئِلَ رَسُولُ اللَّهِ ﷺ عَنْ شَيْءٍ قُدِّمَ وَلَا أُخِّرَ فِي الْحَجِّ إِلَّا قَالَ: «افْعَلْ وَلَا حَرَجَ»',
    translationEn: 'Whenever the Messenger of Allah ﷺ was asked about any ritual performed earlier or later during Hajj, he replied: "Do it, and there is no harm."',
    referenceAr: 'صحيح البخاري',
    referenceEn: 'Sahih Al-Bukhari',
    lessonAr: 'يسر مناسك الحج وسماحة الإسلام ترفع المشقة والعنت عن ضيوف الرحمن وتمنحهم السكينة وطمأنينة البال.',
    lessonEn: 'The inherent ease and compassion of Hajj guidelines remove hardship and grant pilgrims mental serenity.'
  }
];

export function getDailyInsight(): SpiritualInsight {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const index = Math.abs(dayOfYear) % SPIRITUAL_INSIGHTS.length;
  return SPIRITUAL_INSIGHTS[index];
}
