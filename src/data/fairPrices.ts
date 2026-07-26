import { FairPriceItem } from '../types';

export interface NegotiationAudioPhrase {
  id: string;
  category: 'transport' | 'shopping' | 'services' | 'food';
  locationContext: 'all' | 'makkah' | 'madinah' | 'airport';
  phraseAr: string;
  phraseEn: string;
  phonetic: string;
  useCaseAr: string;
}

export const FAIR_PRICES: FairPriceItem[] = [
  {
    id: 'taxi-jeddah-makkah',
    nameAr: 'سيارة أجرة (مطار جدة إلى مكة المكرمة)',
    nameEn: 'Taxi (Jeddah Airport to Makkah Hotel)',
    category: 'transport',
    fairPriceSAR: 180,
    rangeSAR: '150 - 220 ريال',
    unitAr: 'سيارة خاصة (حتى 4 ركاب)',
    unitEn: 'Private Taxi (Up to 4 pass.)',
    tipsAr: 'اتفق على السعر شاملاً رسوم الطرق السريعة قبل التحرك. قطار الحرمين خيار ممتاز بسعر 40-60 ريال للشخص.',
    tipsEn: 'Agree on price including toll fees before departing. Haramain train is 40-60 SAR/person.'
  },
  {
    id: 'local-taxi-makkah',
    nameAr: 'مشوار تاكسي داخلي (مكة المكرمة إلى الحرم)',
    nameEn: 'Local Taxi Trip (Makkah to Haram)',
    category: 'transport',
    fairPriceSAR: 25,
    rangeSAR: '20 - 35 ريال',
    unitAr: 'مشوار داخل المدينة',
    unitEn: 'Inner City Trip',
    tipsAr: 'اطلب تشغيل العداد أو اتفق على السعر المباشر قبل الركوب، وخاصة في أوقات الذروة والصلاة.',
    tipsEn: 'Ask to run the meter or fix price before entering, especially during peak prayer times.'
  },
  {
    id: 'taxi-makkah-madinah',
    nameAr: 'سيارة خاصة (مكة إلى المدينة المنورة)',
    nameEn: 'Private Taxi (Makkah to Madinah)',
    category: 'transport',
    fairPriceSAR: 450,
    rangeSAR: '400 - 600 ريال',
    unitAr: 'سيارة خاصة رحلة كاملة',
    unitEn: 'Private Car Full Trip',
    tipsAr: 'قطار الحرمين يستغرق ساعتين و20 دقيقة بسعر 150-220 ريال وهو الأكثر راحة.',
    tipsEn: 'Haramain train takes 2h 20m for 150-220 SAR and is significantly safer and faster.'
  },
  {
    id: 'sim-card-telecom',
    nameAr: 'شريحة اتصال وإنترنت للمعتمر (30 جيجا)',
    nameEn: 'Pilgrim SIM Card & Data (30GB)',
    category: 'services',
    fairPriceSAR: 75,
    rangeSAR: '65 - 95 ريال',
    unitAr: 'شريحة رسمية مسجلة بالبصمة',
    unitEn: 'Official Fingerprint Verified SIM',
    tipsAr: 'اشترِ الشريحة دائماً من المكاتب الرسمية (stc / Mobily / Zain) داخل المطار أو قرب الحرم لمنع الإيقاف.',
    tipsEn: 'Buy directly from official booths (stc / Mobily / Zain) with passport verification.'
  },
  {
    id: 'barber-head-shave',
    nameAr: 'حلاقة شعر الرأس (تحلل العمرة)',
    nameEn: 'Pilgrim Head Shave / Haircut',
    category: 'services',
    fairPriceSAR: 20,
    rangeSAR: '15 - 30 ريال',
    unitAr: 'حلاقة كاملة بالموس المعقم',
    unitEn: 'Sterilized Razor Shave',
    tipsAr: 'تأكد من فتح شفرة حلاقة جديدة ومُعقمة أمامك مباشرةً حرصاً على السلامة الصحية.',
    tipsEn: 'Ensure a brand new sterilized blade is opened in front of you for safety.'
  },
  {
    id: 'electric-cart-tawaf',
    nameAr: 'تذكرة العربة الكهربائية (طواف وسعي)',
    nameEn: 'Electric Cart Ticket (Tawaf & Sa\'i)',
    category: 'services',
    fairPriceSAR: 100,
    rangeSAR: '50 - 100 ريال',
    unitAr: 'تذكرة رسمية من الرئاسة العامة',
    unitEn: 'Official Presidency Ticket',
    tipsAr: 'التذاكر تُباع في الشباك الرسمي داخل أدوار الطواف بالميزانين بحسب نوع العربة (فردية أو مزدوجة).',
    tipsEn: 'Buy tickets directly from official counters on the mezzanine floor.'
  },
  {
    id: 'ajwa-dates',
    nameAr: 'تمور العجوة الفاخرة (المدينة المنورة)',
    nameEn: 'Premium Ajwa Dates (Madinah)',
    category: 'shopping',
    fairPriceSAR: 50,
    rangeSAR: '35 - 75 ريال',
    unitAr: 'كيلو جرام واحد',
    unitEn: 'per 1 Kilogram',
    tipsAr: 'يختلف السعر بحسب حبة التمرة ونظافتها. التمور التغليف الحراري تحفظ الجودة أثناء السفر.',
    tipsEn: 'Price depends on size and quality grade. Vacuum packed bags travel best.'
  },
  {
    id: 'ihram-garments',
    nameAr: 'طقم الإحرام القطني (منشفتين)',
    nameEn: 'Cotton Ihram Towels Set (2 Pcs)',
    category: 'shopping',
    fairPriceSAR: 45,
    rangeSAR: '35 - 60 ريال',
    unitAr: 'طقم كامل مع الحزام',
    unitEn: 'Full Set with Belt',
    tipsAr: 'اختر خامة القطن الثقيل 100% لراحة أكبر وتجنب الشفافية أثناء الطواف.',
    tipsEn: 'Choose 100% thick cotton for durability and opacity during Tawaf.'
  },
  {
    id: 'prayer-mat-medina',
    nameAr: 'سجادة صلاة مبطنة (نقش الروضة الشريفة)',
    nameEn: 'Padded Prayer Mat (Rawdah Design)',
    category: 'shopping',
    fairPriceSAR: 40,
    rangeSAR: '30 - 65 ريال',
    unitAr: 'سجادة واحدة عالية الجودة',
    unitEn: '1 High Quality Padded Mat',
    tipsAr: 'تفاوض في المحلات المحيطة بالمركز المالي بالمدينة للحصول على حسم عند شراء الكميات.',
    tipsEn: 'Bargain in markets around Central Area Madinah when buying multiple pieces.'
  },
  {
    id: 'fast-food-meal',
    nameAr: 'وجبة دجاج كلاسيك (البيك / وجبة محلية)',
    nameEn: 'Classic Fried Chicken Meal (Albaik / Local)',
    category: 'food',
    fairPriceSAR: 21,
    rangeSAR: '18 - 25 ريال',
    unitAr: 'وجبة مشبعة مع البطاطس والمشروب',
    unitEn: 'Full Meal with Fries & Drink',
    tipsAr: 'الأسعار في المطاعم الشهيرة مثل البيك ثابتة ومحددة رسمياً بحسب القائمة الرسمية.',
    tipsEn: 'Prices in official chains like Albaik are fixed and regulated by government.'
  },
  {
    id: 'wheelchair-service',
    nameAr: 'عربة طواف وسعي مع السائق',
    nameEn: 'Wheelchair Helper for Tawaf & Sa\'i',
    category: 'services',
    fairPriceSAR: 120,
    rangeSAR: '100 - 150 ريال',
    unitAr: 'طواف وسعي كاملين',
    unitEn: 'Full Tawaf & Sa\'i',
    tipsAr: 'استخدم دائماً المساعدين المعتمدين بالزي الرسمي لتفادي الاستغلال.',
    tipsEn: 'Always use officially uniformed licensed helpers inside the Haram.'
  },
  {
    id: 'hotel-makkah-close',
    nameAr: 'غرفة فندق صف أول على الحرم المكي (أبراج البيت / جبل عمر)',
    nameEn: 'Hotel Room 1st Row Haram Makkah (Abraj / Jabal Omar)',
    category: 'services',
    fairPriceSAR: 450,
    rangeSAR: '350 - 850 ريال / ليلة',
    unitAr: 'غرفة لشخصين شامل الإفطار',
    unitEn: 'Double Room with Breakfast',
    tipsAr: 'تفاوض مع عرفات للحصول على خصم الحجز المبكر أو ترقية الإطلالة على الكعبة مجاناً، خاصة في غير مواسم الذروة.',
    tipsEn: 'Negotiate for early bird discounts or free Kaaba view upgrade during off-peak periods.'
  },
  {
    id: 'hotel-madinah-central',
    nameAr: 'فندق المنطقة المركزية بالمدينة المنورة (قرب المسجد النبوي)',
    nameEn: 'Central Area Madinah Hotel (Near Prophet\'s Mosque)',
    category: 'services',
    fairPriceSAR: 300,
    rangeSAR: '220 - 550 ريال / ليلة',
    unitAr: 'غرفة عائلية 3 أسرة',
    unitEn: 'Family Triple Room',
    tipsAr: 'الفنادق الشمالية والشرقية أقرب للنساء وللبقيع. اطلب خصم الإقامة الطويلة (أكثر من 4 ليالي).',
    tipsEn: 'Northern & Eastern sides closer for women & Baqi. Request long stay discounts (4+ nights).'
  },
  {
    id: 'flight-makkah-jeddah',
    nameAr: 'تذكرة طيران ذهاب وإياب (رحلة المعتمرين إلى جدة / المدينة)',
    nameEn: 'Return Flight Ticket to Jeddah / Madinah',
    category: 'services',
    fairPriceSAR: 1800,
    rangeSAR: '1200 - 2800 ريال',
    unitAr: 'تذكرة راكب مع الأمتعة (23 كجم)',
    unitEn: 'Passenger Ticket + 23kg Baggage',
    tipsAr: 'احجز قبل 45 يوماً من الموعد أو استخدم خيار الترانزيت الخفيف لتوفير 30% من قيمة التذكرة.',
    tipsEn: 'Book 45 days in advance or use short transit options to save up to 30%.'
  },
  {
    id: 'zamzam-shipping',
    nameAr: 'عبوة ماء زمزم المعتمدة للمطار (5 لتر)',
    nameEn: 'Official Zamzam Bottle for Airport (5L)',
    category: 'shopping',
    fairPriceSAR: 15,
    rangeSAR: '12.5 - 15 ريال',
    unitAr: 'عبوة مغلفة معتمدة',
    unitEn: 'Official Sealed Bottle',
    tipsAr: 'تُباع في الكبائن المعتمدة بمطار جدة والمدينة مباشرة مع تقديم جواز السفر.',
    tipsEn: 'Sold at official airport points upon showing passport / visa.'
  },
];

export const NEGOTIATION_AUDIO_PHRASES: NegotiationAudioPhrase[] = [
  {
    id: 'phrase-1',
    category: 'shopping',
    locationContext: 'all',
    phraseAr: 'كم السعر العادل لهذا لو سمحت؟',
    phraseEn: 'How much is the fair price for this please?',
    phonetic: 'Kam as-se\'er al-adel li-hatha law samaht?',
    useCaseAr: 'عند الاستفسار عن سعر سلعة في السوق أو المحل',
  },
  {
    id: 'phrase-2',
    category: 'shopping',
    locationContext: 'all',
    phraseAr: 'هذا السعر مرتفع جداً يا أخي، هل يمكن أن تخفض لي؟',
    phraseEn: 'This price is too high brother, can you discount for me?',
    phonetic: 'Hatha as-se\'er murtafe\' jiddan, hal yumkin an tukhaffid li?',
    useCaseAr: 'طلب تخفيض السعر بأسلوب محترم',
  },
  {
    id: 'phrase-3',
    category: 'shopping',
    locationContext: 'all',
    phraseAr: 'أنا حاج ومعتمر، أكرمني بسعر مناسب بارك الله فيك',
    phraseEn: 'I am a pilgrim, give me a good price may Allah bless you',
    phonetic: 'Ana hajj wa mu\'tamir, akrimni bi-se\'er munasib barak Allah feek',
    useCaseAr: 'استعطاف البائع ببركة الحج والعمرة',
  },
  {
    id: 'phrase-4',
    category: 'transport',
    locationContext: 'airport',
    phraseAr: 'شغل العداد من فضلك، أو اتفق معي على السعر شاملاً الطريق',
    phraseEn: 'Please run the meter or agree on all-inclusive price',
    phonetic: 'Shagghil al-addad law samaht, aw ittafiq ma\'i ala as-se\'er',
    useCaseAr: 'عند ركوب سيارة الأجرة من المطار أو الفندق',
  },
  {
    id: 'phrase-5',
    category: 'transport',
    locationContext: 'makkah',
    phraseAr: 'كم المشوار إلى أبراج البيت أو الحرم؟',
    phraseEn: 'How much is the trip to Abraj Al-Bait or Haram?',
    phonetic: 'Kam al-mishwar ila Abraj Al-Bait aw Al-Haram?',
    useCaseAr: 'الاتفاق على توصيلة داخل مكة المكرمة',
  },
  {
    id: 'phrase-6',
    category: 'shopping',
    locationContext: 'madinah',
    phraseAr: 'لو أخذت حبتين أو أكثر، كم تحسبها لي بالجملة؟',
    phraseEn: 'If I take two or more, what wholesale price can you give?',
    phonetic: 'Law akhadhtu habbatayn aw akthar, kam tahsibuha li?',
    useCaseAr: 'شراء هدايا أو تمور بكميات متوفرة',
  },
  {
    id: 'phrase-8',
    category: 'services',
    locationContext: 'all',
    phraseAr: 'نحن عائلة معتمرون لمدة أسبوع، هل يوجد حسم إضافي للغرف والإفطار؟',
    phraseEn: 'We are a pilgrim family staying a week, is there an extra discount for rooms and breakfast?',
    phonetic: 'Nahnu a\'ilah mu\'tamiroon li-muddat usboo\', hal yoojad hasm idhafi?',
    useCaseAr: 'مفاوضة الفنادق عند حجز الإقامة في مكة والمدينة',
  },
  {
    id: 'phrase-9',
    category: 'services',
    locationContext: 'airport',
    phraseAr: 'هل التذكرة شاملة الوزن الكامل والشحن المجاني لماء زمزم؟',
    phraseEn: 'Does the ticket include full baggage allowance and free Zamzam shipping?',
    phonetic: 'Hal at-tathkarah shamilah lil-wazn al-kamil wa shahn Zamzam?',
    useCaseAr: 'مفاوضة مكاتب الطيران والحجوزات على المزايا',
  },
];

