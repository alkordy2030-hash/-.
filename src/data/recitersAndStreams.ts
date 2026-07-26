export interface Reciter {
  id: string;
  nameAr: string;
  nameEn: string;
  titleAr: string;
  titleEn: string;
  avatar: string;
  serverUrl: string; // Base URL for MP3 recitations
}

export interface LiveStream {
  id: string;
  titleAr: string;
  titleEn: string;
  locationAr: string;
  locationEn: string;
  streamUrl: string;
  isLive: boolean;
  type: 'makkah' | 'madinah' | 'quran_radio' | 'talbiyah';
  descriptionAr: string;
  descriptionEn: string;
}

export interface TalbiyahLine {
  id: number;
  textAr: string;
  textEn: string;
  phonetic: string;
}

export const TALBIYAH_LINES: TalbiyahLine[] = [
  {
    id: 1,
    textAr: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ',
    textEn: 'Labbaik Allahumma Labbaik',
    phonetic: 'Labbaika-llahumma labbaik',
  },
  {
    id: 2,
    textAr: 'لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ',
    textEn: 'Labbaika La Sharika Laka Labbaik',
    phonetic: 'Labbaika la sharika laka labbaik',
  },
  {
    id: 3,
    textAr: 'إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكُ',
    textEn: 'Innal Hamda Wan Ni’mata Laka Wal Mulk',
    phonetic: 'Inna-l-hamda wa-n-ni\'mata laka wa-l-mulk',
  },
  {
    id: 4,
    textAr: 'لاَ شَرِيكَ لَكَ',
    textEn: 'La Sharika Lak',
    phonetic: 'La sharika lak',
  },
];

export const RECITERS: Reciter[] = [
  {
    id: 'sudais',
    nameAr: 'الشيخ عبد الرحمن السديس',
    nameEn: 'Sheikh Abdul Rahman Al-Sudais',
    titleAr: 'إمام وخطيب المسجد الحرام بمكة المكرمة',
    titleEn: 'Imam of the Grand Mosque, Makkah',
    avatar: '🕋',
    serverUrl: 'https://server11.mp3quran.net/sds',
  },
  {
    id: 'shuraim',
    nameAr: 'الشيخ سعود الشريم',
    nameEn: 'Sheikh Saud Al-Shuraim',
    titleAr: 'إمام المسجد الحرام السابق بمكة المكرمة',
    titleEn: 'Former Imam of the Grand Mosque, Makkah',
    avatar: '🕌',
    serverUrl: 'https://server7.mp3quran.net/shur',
  },
  {
    id: 'muaiqly',
    nameAr: 'الشيخ ماهر المعيقلي',
    nameEn: 'Sheikh Maher Al-Muaiqly',
    titleAr: 'إمام وخطيب المسجد الحرام بمكة المكرمة',
    titleEn: 'Imam of the Grand Mosque, Makkah',
    avatar: '📖',
    serverUrl: 'https://server12.mp3quran.net/maher',
  },
  {
    id: 'dosari',
    nameAr: 'الشيخ ياسر الدوسري',
    nameEn: 'Sheikh Yasser Al-Dosari',
    titleAr: 'إمام وخطيب المسجد الحرام بمكة المكرمة',
    titleEn: 'Imam of the Grand Mosque, Makkah',
    avatar: '🌟',
    serverUrl: 'https://server11.mp3quran.net/yasser',
  },
  {
    id: 'abdulbaset',
    nameAr: 'الشيخ عبد الباسط عبد الصمد',
    nameEn: 'Sheikh Abdul Basit Abdul Samad',
    titleAr: 'صوت مكة والقرآن الخالد (تلاوات مجودة وخاشعة)',
    titleEn: 'Legendary Quran Reciter (Mujawwad)',
    avatar: '✨',
    serverUrl: 'https://server7.mp3quran.net/basit',
  },
  {
    id: 'afasy',
    nameAr: 'الشيخ مشاري بن راشد العفاسي',
    nameEn: 'Sheikh Mishary Rashid Alafasy',
    titleAr: 'تلاوات عذبة هادئة ومتقنة',
    titleEn: 'Renowned Reciter',
    avatar: '🎙️',
    serverUrl: 'https://server8.mp3quran.net/afs',
  },
  {
    id: 'minshawi',
    nameAr: 'الشيخ محمد صديق المنشاوي',
    nameEn: 'Sheikh Mohamed Siddiq Al-Minshawi',
    titleAr: 'الصوت الخاشع المبكي والمنشاوي المرتل',
    titleEn: 'Emotive & Reverent Quranic Voice',
    avatar: '🤍',
    serverUrl: 'https://server10.mp3quran.net/minsh',
  },
  {
    id: 'husary',
    nameAr: 'الشيخ محمود خليل الحصري',
    nameEn: 'Sheikh Mahmoud Khalil Al-Husary',
    titleAr: 'شيخ القراء والأداء المتقن المجود',
    titleEn: 'Master Reciter & Tajweed Exemplar',
    avatar: '👑',
    serverUrl: 'https://server13.mp3quran.net/hssry',
  },
  {
    id: 'ghamdi',
    nameAr: 'الشيخ سعد الغامدي',
    nameEn: 'Sheikh Saad Al-Ghamdi',
    titleAr: 'تلاوات منظمة وخاشعة',
    titleEn: 'Famous Saudi Reciter',
    avatar: '📜',
    serverUrl: 'https://server7.mp3quran.net/s_gmd',
  },
  {
    id: 'hudhaify',
    nameAr: 'الشيخ علي بن عبد الرحمن الحذيفي',
    nameEn: 'Sheikh Ali Al-Hudhaify',
    titleAr: 'إمام وخطيب المسجد النبوي الشريف بالمدينة المنورة',
    titleEn: 'Imam of the Prophet\'s Mosque, Madinah',
    avatar: '💚',
    serverUrl: 'https://server9.mp3quran.net/hthfi',
  },
  {
    id: 'jaber',
    nameAr: 'الشيخ علي جابر (رحمه الله)',
    nameEn: 'Sheikh Ali Jaber',
    titleAr: 'إمام المسجد الحرام في صلوات التراويح والتهجد',
    titleEn: 'Legendary Grand Mosque Taraweeh Imam',
    avatar: '🕊️',
    serverUrl: 'https://server11.mp3quran.net/a_jbr',
  },
];

export const LIVE_STREAMS: LiveStream[] = [
  {
    id: 'quran-radio-makkah',
    titleAr: 'إذاعة القرآن الكريم - مكة المكرمة (بث مباشر 24/7)',
    titleEn: 'Holy Quran Radio - Makkah Live (24/7)',
    locationAr: 'مكة المكرمة',
    locationEn: 'Makkah Al-Mukarramah',
    streamUrl: 'https://backup.qurango.net/radio/tarabeeh',
    isLive: true,
    type: 'quran_radio',
    descriptionAr: 'بث مباشر متواصل لأجمل التلاوات والتراويح وأدعية الحرم المكي الشريف على مدار الساعة.',
    descriptionEn: '24/7 continuous live broadcast of serene Quran recitations from Makkah.',
  },
  {
    id: 'makkah-grand-mosque',
    titleAr: 'إذاعة الحرم المكي الشريف (الصلوات والأذان مباشر)',
    titleEn: 'Grand Mosque Makkah Live Audio Stream',
    locationAr: 'المسجد الحرام - مكة',
    locationEn: 'Grand Mosque - Makkah',
    streamUrl: 'https://backup.qurango.net/radio/mix',
    isLive: true,
    type: 'makkah',
    descriptionAr: 'استمع للبث المباشر لأذان الصلوات الخمس والتراويح والخطب المباشرة من صحن المطاف.',
    descriptionEn: 'Live audio feed for daily prayers, Adhan, and sermons from Makkah Mataf.',
  },
  {
    id: 'madinah-prophet-mosque',
    titleAr: 'إذاعة المسجد النبوي الشريف (المدينة المنورة)',
    titleEn: 'Prophet’s Mosque Madinah Live Audio Stream',
    locationAr: 'المسجد النبوي - المدينة',
    locationEn: 'Prophet’s Mosque - Madinah',
    streamUrl: 'https://backup.qurango.net/radio/salma',
    isLive: true,
    type: 'madinah',
    descriptionAr: 'بث مباشر لأجواء المسجد النبوي الشريف والصلوات والأدعية من الروضة الشريفة.',
    descriptionEn: 'Live peaceful audio from Madinah Al-Munawwarah and Rawdah.',
  },
  {
    id: 'talbiyah-takbeerat',
    titleAr: 'بث التلبية وتكبيرات الحج والعمرة المستمرة',
    titleEn: 'Continuous Hajj & Umrah Talbiyah Chanting',
    locationAr: 'المشاعر المقدسة',
    locationEn: 'Holy Sites',
    streamUrl: 'https://backup.qurango.net/radio/takbeer',
    isLive: true,
    type: 'talbiyah',
    descriptionAr: 'صوت التلبية الجماعية المباركة لتكرار التلبية مع المعتمر أثناء الإحرام والطواف.',
    descriptionEn: 'Continuous group Talbiyah chanting for pilgrims to repeat during Ihram & Tawaf.',
  },
];

export const TALBIYAH_TEXTS = {
  mainAr: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكُ، لاَ شَرِيكَ لَكَ',
  mainEn: 'Labbaik Allahumma Labbaik, Labbaika La Sharika Laka Labbaik, Innal Hamda Wan Ni’mata Laka Wal Mulk, La Sharika Lak.',
  translationAr: 'استجابة لك يا الله وطاعة بعد طاعة، لا شريك لك في ربوبيتك وإلوهيتك، إن كل الحمد والنعم لك والملك كله لك وحده.',
  translationEn: 'Here I am at Your service O Allah, You have no partner. All praise, blessings, and sovereignty belong to You alone.',
  whenToSayAr: 'تُشرع التلبية من لحظة نية الإحرام في الميقات حتى بداية طواف العمرة أو رمي جمرة العقبة في الحج.',
  whenToSayEn: 'Talbiyah is chanted from the moment of Ihram intention at Miqat until the start of Tawaf or Jamarat.',
};
