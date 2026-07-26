import React, { useState } from 'react';
import {
  Utensils,
  Bus,
  Train,
  Car,
  ShoppingBag,
  MapPin,
  PhoneCall,
  ExternalLink,
  Search,
  Star,
  Clock,
  CheckCircle2,
  Sparkles,
  Info,
  DollarSign,
  ShieldCheck,
  ChevronRight,
  Zap,
  Navigation
} from 'lucide-react';

interface LogisticsServicesProps {
  currentLang: string;
}

interface Restaurant {
  id: string;
  nameAr: string;
  nameEn: string;
  city: 'makkah' | 'madinah';
  category: 'traditional' | 'fastfood' | 'international' | 'cafes';
  cuisineAr: string;
  cuisineEn: string;
  rating: number;
  distanceAr: string;
  distanceEn: string;
  priceLevel: string;
  famousDishAr: string;
  locationAr: string;
  phone: string;
  mapsUrl: string;
  deliveryApps: string[];
}

export const RESTAURANTS_DATABASE: Restaurant[] = [
  // Makkah Restaurants
  {
    id: 'm_rest_1',
    nameAr: 'مطعم البيك (فرع أبراج البيت - جبل عمر)',
    nameEn: 'ALBAIK - Abraj Al Bait & Jabal Omar',
    city: 'makkah',
    category: 'fastfood',
    cuisineAr: 'دجاج مقرمش ووجبات سريعة شهيرة',
    cuisineEn: 'Famous Fried Chicken & Seafood',
    rating: 4.8,
    distanceAr: 'يبعد 200 متر عن صحن الحرم المكي',
    distanceEn: '200m from Haram courtyard',
    priceLevel: 'اقتصادي (15 - 30 ريال)',
    famousDishAr: 'وجبة مسحب البيك دجاج أو سمك مع الثومية والبطاطس',
    locationAr: 'مجمع مكة التنموي - أبراج البيت وجبل عمر',
    phone: '8002442245',
    mapsUrl: 'https://maps.google.com/?q=21.4182,39.8258',
    deliveryApps: ['جاهز', 'هنقرستيشن', 'تويو'],
  },
  {
    id: 'm_rest_2',
    nameAr: 'مطعم الرومانسية (فرع العزيزية والنسيم)',
    nameEn: 'Al-Romanshiah - Aziziyah',
    city: 'makkah',
    category: 'traditional',
    cuisineAr: 'مأكولات سعودية، مندي ورز بخاري وكبسة',
    cuisineEn: 'Saudi Traditional Rice & Mandi',
    rating: 4.7,
    distanceAr: 'يبعد 10 دقائق بالسيارة (طريق العزيزية)',
    distanceEn: '10 mins drive (Aziziyah Road)',
    priceLevel: 'متوسط (40 - 90 ريال)',
    famousDishAr: 'مندي لحم نعيمي طازج وكبسة دجاج مع الجريش القرصان',
    locationAr: 'شارع العزيزية العام - مكة المكرمة',
    phone: '920000144',
    mapsUrl: 'https://maps.google.com/?q=21.4121,39.8652',
    deliveryApps: ['جاهز', 'هنقرستيشن', 'مرسول'],
  },
  {
    id: 'm_rest_3',
    nameAr: 'مطاعم بخاري السد والشبيكة',
    nameEn: 'Al-Sadd Traditional Bukhari Makkah',
    city: 'makkah',
    category: 'traditional',
    cuisineAr: 'رز بخاري وشواية وإيدامات شعبية',
    cuisineEn: 'Traditional Bukhari Rice & Grilled Chicken',
    rating: 4.5,
    distanceAr: 'يبعد 600 متر عن ساحة الشبيكة والحرم',
    distanceEn: '600m from Al-Shubaikah Courtyard',
    priceLevel: 'اقتصادي جـداً (18 - 35 ريال)',
    famousDishAr: 'دجاج شواية مع رز بخاري وإيدام مشكل وسلطة حارة',
    locationAr: 'شارع أم القرى - الشبيكة - مكة المكرمة',
    phone: '0125341200',
    mapsUrl: 'https://maps.google.com/?q=21.4235,39.8211',
    deliveryApps: ['جاهز', 'تويو'],
  },
  {
    id: 'm_rest_4',
    nameAr: 'مطعم العائلات التركية (المشويات وسكندر)',
    nameEn: 'Turkish Grill & Iskender Makkah',
    city: 'makkah',
    category: 'international',
    cuisineAr: 'مشويات تركية، كباب، إسكندر وفطائر',
    cuisineEn: 'Turkish Kebab & Mediterranean Grills',
    rating: 4.6,
    distanceAr: 'يبعد 800 متر عن أجياد السد',
    distanceEn: '800m from Ajyad',
    priceLevel: 'متوسط (35 - 75 ريال)',
    famousDishAr: 'كباب لحم بالباذنجان، وإسكندر كباب مع الفطائر التركية',
    locationAr: 'شارع أجياد العام - مكة المكرمة',
    phone: '0125740099',
    mapsUrl: 'https://maps.google.com/?q=21.4165,39.8288',
    deliveryApps: ['جاهز', 'هنقرستيشن'],
  },

  // Madinah Restaurants
  {
    id: 'd_rest_1',
    nameAr: 'مطعم البيك (فرع المسجد النبوي - الساحة الشمالية والشرقية)',
    nameEn: 'ALBAIK - Prophet\'s Mosque North & East',
    city: 'madinah',
    category: 'fastfood',
    cuisineAr: 'دجاج مقرمش ومأكولات بحرية سريعة',
    cuisineEn: 'Famous Fried Chicken & Nuggets',
    rating: 4.9,
    distanceAr: 'يبعد 150 متر عن ساحات المسجد النبوي',
    distanceEn: '150m from Prophet Mosque Courtyard',
    priceLevel: 'اقتصادي (15 - 30 ريال)',
    famousDishAr: 'وجبة مسحب دجاج البيك والبروستد الحرّاق',
    locationAr: 'المنطقة المركزية الشمالية - المدينة المنورة',
    phone: '8002442245',
    mapsUrl: 'https://maps.google.com/?q=24.4705,39.6112',
    deliveryApps: ['جاهز', 'هنقرستيشن', 'تويو'],
  },
  {
    id: 'd_rest_2',
    nameAr: 'مطاعم القارية المدينية للمندي والمظبي',
    nameEn: 'Al-Qaria Al-Madiniyah Mandi',
    city: 'madinah',
    category: 'traditional',
    cuisineAr: 'مندي مديني أصيل، مظبي ولحم مقلقل',
    cuisineEn: 'Traditional Madini Mandi & Lamb',
    rating: 4.7,
    distanceAr: 'يبعد 1.2 كم عن المسجد النبوي الشريف',
    distanceEn: '1.2 km from Prophet Mosque',
    priceLevel: 'متوسط (45 - 95 ريال)',
    famousDishAr: 'مندي لحم مديني مطبوخ على المرخ مع الرز المعطر',
    locationAr: 'شارع قربان الطالع - المدينة المنورة',
    phone: '0148283300',
    mapsUrl: 'https://maps.google.com/?q=24.4590,39.6120',
    deliveryApps: ['جاهز', 'هنقرستيشن'],
  },
  {
    id: 'd_rest_3',
    nameAr: 'كافيه ومقهى باجة وسحس للقهوة السعودية والتمور',
    nameEn: 'Saudi Coffee & Madinah Dates Cafe',
    city: 'madinah',
    category: 'cafes',
    cuisineAr: 'قهوة سعودية بالهيل، عجوة المدينة، حنيني وقشطية',
    cuisineEn: 'Saudi Coffee & Organic Ajwa Dates',
    rating: 4.8,
    distanceAr: 'يبعد 300 متر عن ساحة البقيع',
    distanceEn: '300m from Al-Baqi Courtyard',
    priceLevel: 'اقتصادي (10 - 25 ريال)',
    famousDishAr: 'دلة القهوة السعودية الأشقر مع تمر العجوة الفاخر',
    locationAr: 'الساحة الشرقية للمركزية - المدينة المنورة',
    phone: '0148152020',
    mapsUrl: 'https://maps.google.com/?q=24.4675,39.6140',
    deliveryApps: ['جاهز', 'مرسول'],
  },
];

export const LogisticsServices: React.FC<LogisticsServicesProps> = ({ currentLang }) => {
  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  const [activeMainTab, setActiveMainTab] = useState<'restaurants' | 'transport'>('restaurants');

  // Restaurant Filters
  const [selectedRestCity, setSelectedRestCity] = useState<'all' | 'makkah' | 'madinah'>('all');
  const [selectedRestCategory, setSelectedRestCategory] = useState<'all' | 'traditional' | 'fastfood' | 'international' | 'cafes'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredRestaurants = RESTAURANTS_DATABASE.filter((r) => {
    if (selectedRestCity !== 'all' && r.city !== selectedRestCity) return false;
    if (selectedRestCategory !== 'all' && r.category !== selectedRestCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchAr = r.nameAr.toLowerCase().includes(q) || r.cuisineAr.toLowerCase().includes(q);
      const matchEn = r.nameEn.toLowerCase().includes(q) || r.cuisineEn.toLowerCase().includes(q);
      if (!matchAr && !matchEn) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Logistics Banner Header */}
      <div className="bg-gradient-to-r from-[#0C291B] via-[#091F14] to-[#05140D] border-2 border-[#C5A059]/40 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden islamic-card">
        <div className="relative z-10 space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shadow-inner">
              <Bus className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block">
                {isRtl ? 'المطاعم • التنقل • المأكولات والمواصلات' : 'Restaurants, Mobility & Transport'}
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-white font-display">
                {isRtl ? 'دليل الخدمات اللوجستية في مكة والمدينة' : 'Makkah & Madinah Logistics & Dining Guide'}
              </h1>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#B0D0C0] max-w-3xl leading-relaxed">
            {isRtl
              ? 'دليل شامل لأشهر وأفضل المطاعم والمأكولات في مكة المكرمة والمدينة المنورة، بالإضافة لوسائل التنقل والمواصلات: قطار الحرمين السريع، حافلات مكة والمدينة، تطبيقات التاكسي وعربات الطواف الإلكترونية.'
              : 'Complete guide for trusted dining in Makkah & Madinah, high-speed rail, city buses, taxis, and electric carts for Tawaf & Sa\'i.'}
          </p>
        </div>
      </div>

      {/* Navigation Subtabs */}
      <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-2 grid grid-cols-2 gap-2 text-xs sm:text-sm font-bold text-white shadow-xl">
        <button
          onClick={() => setActiveMainTab('restaurants')}
          className={`py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 ${
            activeMainTab === 'restaurants'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold shadow-lg scale-[1.02]'
              : 'text-[#A0C0B0] hover:text-white hover:bg-[#0B2C1F]'
          }`}
        >
          <Utensils className="w-4 h-4" />
          <span>{isRtl ? 'المطاعم والمأكولات (مكة والمدينة)' : 'Dining & Restaurants'}</span>
        </button>

        <button
          onClick={() => setActiveMainTab('transport')}
          className={`py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 ${
            activeMainTab === 'transport'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black font-extrabold shadow-lg scale-[1.02]'
              : 'text-[#A0C0B0] hover:text-white hover:bg-[#0B2C1F]'
          }`}
        >
          <Train className="w-4 h-4" />
          <span>{isRtl ? 'التنقل والمواصلات والعربات' : 'Transport, Buses & Trains'}</span>
        </button>
      </div>

      {/* TAB 1: RESTAURANTS & DINING */}
      {activeMainTab === 'restaurants' && (
        <div className="space-y-4">
          {/* Controls & Search Filter Bar */}
          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A059]/20 pb-3">
              {/* City Filter Pills */}
              <div className="flex items-center gap-1.5 bg-[#051810] p-1 rounded-xl border border-[#C5A059]/30 text-xs">
                <button
                  onClick={() => setSelectedRestCity('all')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition ${
                    selectedRestCity === 'all'
                      ? 'bg-[#D4AF37] text-black shadow'
                      : 'text-[#A0C0B0] hover:text-white'
                  }`}
                >
                  جميع المطاعم ({RESTAURANTS_DATABASE.length})
                </button>

                <button
                  onClick={() => setSelectedRestCity('makkah')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition ${
                    selectedRestCity === 'makkah'
                      ? 'bg-[#D4AF37] text-black shadow'
                      : 'text-[#A0C0B0] hover:text-white'
                  }`}
                >
                  🕋 مكة المكرمة ({RESTAURANTS_DATABASE.filter((r) => r.city === 'makkah').length})
                </button>

                <button
                  onClick={() => setSelectedRestCity('madinah')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition ${
                    selectedRestCity === 'madinah'
                      ? 'bg-[#D4AF37] text-black shadow'
                      : 'text-[#A0C0B0] hover:text-white'
                  }`}
                >
                  🕌 المدينة المنورة ({RESTAURANTS_DATABASE.filter((r) => r.city === 'madinah').length})
                </button>
              </div>

              {/* Search Box */}
              <div className="relative min-w-[220px] flex-1 max-w-xs">
                <Search className="w-4 h-4 text-[#C5A059] absolute start-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isRtl ? 'ابحث باسم المطعم، بخاري، البيك...' : 'Search restaurant name or dish...'}
                  className="w-full bg-[#051810] text-white placeholder-[#8AA396] border border-[#C5A059]/40 rounded-xl ps-9 pe-3 py-1.5 text-xs font-medium focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-[#D4AF37]">نوع المأكولات:</span>
              {[
                { id: 'all', label: 'الكل' },
                { id: 'traditional', label: '🍖 مندي وبخاري وكبسة شعبية' },
                { id: 'fastfood', label: '🍗 البيك ووجبات سريعة' },
                { id: 'international', label: '🥙 مشويات وطهي عالمي' },
                { id: 'cafes', label: '☕ قهوة سعودية وتمور وكافيهات' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedRestCategory(cat.id as any)}
                  className={`px-3 py-1 rounded-xl font-bold border transition ${
                    selectedRestCategory === cat.id
                      ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                      : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/20 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Restaurants Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRestaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                className="bg-[#072218] border border-[#C5A059]/30 hover:border-[#D4AF37] rounded-2xl p-4 space-y-3 shadow-xl transition flex flex-col justify-between islamic-card group"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2 border-b border-[#C5A059]/20 pb-2">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#051810] text-[#D4AF37] border border-[#C5A059]/30 inline-block mb-1">
                        {restaurant.city === 'makkah' ? '🕋 مكة' : '🕌 المدينة'}
                      </span>
                      <h3 className="font-bold text-white text-sm group-hover:text-[#D4AF37] transition font-display">
                        {restaurant.nameAr}
                      </h3>
                      <span className="text-[11px] text-[#A0C0B0] block">{restaurant.cuisineAr}</span>
                    </div>

                    <div className="shrink-0 bg-amber-950/80 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-lg text-xs font-bold flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{restaurant.rating}</span>
                    </div>
                  </div>

                  <div className="bg-[#051810] p-2.5 rounded-xl border border-[#C5A059]/20 space-y-1.5 text-xs">
                    <div className="flex items-center gap-1.5 text-[#D4AF37] font-bold">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{restaurant.distanceAr}</span>
                    </div>

                    <div className="text-[#A0C0B0] text-[11px] space-y-0.5">
                      <p>
                        <strong className="text-white">أبرز الطباق:</strong> {restaurant.famousDishAr}
                      </p>
                      <p>
                        <strong className="text-white">مستوى الأسعار:</strong> {restaurant.priceLevel}
                      </p>
                    </div>
                  </div>

                  {/* Delivery Apps Pills */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#D4AF37] font-bold block">متوفر بالتوصيل المباشر:</span>
                    <div className="flex flex-wrap gap-1 text-[10px]">
                      {restaurant.deliveryApps.map((app, i) => (
                        <span
                          key={i}
                          className="bg-[#0B2C1F] text-[#D0E0D8] border border-[#C5A059]/20 px-2 py-0.5 rounded-md font-medium"
                        >
                          🛵 {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#C5A059]/20 flex items-center justify-between gap-2 mt-2">
                  <a
                    href={restaurant.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold text-xs rounded-xl shadow transition flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>فتح الموقع بالخريطة</span>
                  </a>

                  <a
                    href={`tel:${restaurant.phone}`}
                    className="px-3 py-2 bg-[#051810] hover:bg-[#0A281B] text-[#D4AF37] border border-[#C5A059]/40 rounded-xl text-xs font-bold transition flex items-center gap-1 shrink-0"
                    title="اتصال بالمطعم"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                    <span>اتصال</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: TRANSPORTATION & MOBILITY */}
      {activeMainTab === 'transport' && (
        <div className="space-y-6">
          {/* 1. Haramain High Speed Railway */}
          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A059]/20 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                  <Train className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <h2 className="font-bold text-base text-[#D4AF37] font-display">
                    1. قطار الحرمين السريع (Haramain High Speed Railway)
                  </h2>
                  <span className="text-xs text-[#A0C0B0]">الربط السريع بين مكة المكرمة والمدينة المنورة وجدة ومطار الملك عبد العزيز</span>
                </div>
              </div>

              <a
                href="https://sar.hhr.sa"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5"
              >
                <ExternalLink className="w-4 h-4" />
                <span>حجز التذاكر المباشر (موقع سار)</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-[#051810] p-3.5 rounded-xl border border-[#C5A059]/20 space-y-1">
                <span className="font-bold text-white block">⏱️ زمن الرحلة ومكة-المدينة</span>
                <p className="text-[#A0C0B0]">ساعتان و20 دقيقة فقط بسرعة 300 كم/ساعة مع خدمة فاخرة ومكيف بالكامل.</p>
              </div>

              <div className="bg-[#051810] p-3.5 rounded-xl border border-[#C5A059]/20 space-y-1">
                <span className="font-bold text-white block">🚉 المحطات المتاحة</span>
                <p className="text-[#A0C0B0]">محطة مكة (الرصيفة)، محطة المدينة المنورة، محطة مطار جدة (KAIA)، ومحطة السليمانية.</p>
              </div>

              <div className="bg-[#051810] p-3.5 rounded-xl border border-[#C5A059]/20 space-y-1">
                <span className="font-bold text-white block">📞 خدمة العملاء والمساندة</span>
                <p className="text-[#A0C0B0]">الرقم الموحد: <strong>920004131</strong> متوفر 24 ساعة للإجابة والتعديل.</p>
              </div>
            </div>
          </div>

          {/* 2. Makkah & Madinah City Buses */}
          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A059]/20 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                  <Bus className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <h2 className="font-bold text-base text-[#D4AF37] font-display">
                    2. حافلات مكة وحافلات المدينة المنورة (Makkah & Madinah Buses)
                  </h2>
                  <span className="text-xs text-[#A0C0B0]">شبكة حافلات حديثة مغذية للحرم المكي والمسجد النبوي على مدار 24 ساعة</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Makkah Bus */}
              <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/20 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-sm">🚌 مشروع حافلات مكة المكرمة</h3>
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded font-bold">24 ساعة</span>
                </div>
                <p className="text-[#A0C0B0] leading-relaxed">
                  تغطي جميع أحياء مكة (أجياد، العزيزية، الشوقية، الرصيفة، النسيم) وتوصل مباشرة إلى محطات الحرم المكي الشريف.
                </p>
                <div className="pt-2 text-[11px] text-[#D4AF37] font-bold">
                  تطبيق الهاتف: «Makkah Bus» للشراء والتتبع المباشر.
                </div>
              </div>

              {/* Madinah Bus */}
              <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/20 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-sm">🚌 مشروع حافلات المدينة المنورة (حافلات حافلة)</h3>
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded font-bold">رحلات المطار والمسجد</span>
                </div>
                <p className="text-[#A0C0B0] leading-relaxed">
                  تربط بين المسجد النبوي ومطار الأمير محمد بن عبد العزيز، ومسجد قباء، ومحطة القطار وسيد الشهداء.
                </p>
                <div className="pt-2 text-[11px] text-[#D4AF37] font-bold">
                  تطبيق الهاتف: «Madinah Bus / Hafla» لمعرفة أوقات المواعيد.
                </div>
              </div>
            </div>
          </div>

          {/* 3. Electric Carts for Tawaf & Sa'i */}
          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
            <div className="flex items-center gap-3 border-b border-[#C5A059]/20 pb-3">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                <Zap className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <h2 className="font-bold text-base text-[#D4AF37] font-display">
                  3. عربات الطواف والمسعى الإلكترونية والكراسي المتحركة
                </h2>
                <span className="text-xs text-[#A0C0B0]">خدمات التنقل داخل الحرم لكبار السن والمرضى والأشخاص ذوي الإعاقة</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="bg-[#051810] p-3.5 rounded-xl border border-[#C5A059]/20 space-y-1">
                <span className="font-bold text-white block">⚡ العربات الكهربائية الميزانين</span>
                <p className="text-[#A0C0B0]">عربات إلكترونية مجهزة بالطوابق العليا للطواف والسعي عبر حجز مسبق بتطبيق «تنعَم / طوّاف» أو من نقاط البيع بالساحة.</p>
              </div>

              <div className="bg-[#051810] p-3.5 rounded-xl border border-[#C5A059]/20 space-y-1">
                <span className="font-bold text-white block">🪑 الكراسي المجانية العادية</span>
                <p className="text-[#A0C0B0]">تتوفر كراسي متحركة مجاناً في نقاط التوزيع بباب الملك عبد العزيز وباب الملك فهد بالدفع الذاتي.</p>
              </div>

              <div className="bg-[#051810] p-3.5 rounded-xl border border-[#C5A059]/20 space-y-1">
                <span className="font-bold text-[#D4AF37] block">🤝 خادمو الطواف المصرحون</span>
                <p className="text-[#A0C0B0]">يدفعون الكراسي المعتمدة برداء رسمي وتكلفة المساعدة محددة رسمياً من الهيئة العامة للعناية بالحرمين.</p>
              </div>
            </div>
          </div>

          {/* 4. Ride Hailing Apps & Taxis */}
          <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-5 space-y-4 text-white shadow-xl">
            <div className="flex items-center gap-3 border-b border-[#C5A059]/20 pb-3">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                <Car className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <h2 className="font-bold text-base text-[#D4AF37] font-display">
                  4. تطبيقات التاكسي المعتمدة ونقاط التجمع في مكة والمدينة
                </h2>
                <span className="text-xs text-[#A0C0B0]">تطبيقات الركوب المعتمدة ونقاط الوصول الآمنة بجوار ساحات الحرم</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              {[
                { name: 'Uber (أوبر)', desc: 'توصيل مباشر مع تحديد نقطة الاصطحاب بالساحات الخارجيّة' },
                { name: 'Careem (كريم)', desc: 'خيارات متعددة تشمل السيارات الاقتصادية والعائلية' },
                { name: 'Kaiian (كيان)', desc: 'تطبيق ركوب سعودي معتمد بأسعار مناسبة' },
                { name: 'تاكسي الحرمين الرسمي', desc: 'سيارات الأجرة الخضراء بالعداد المباشر' },
              ].map((app, idx) => (
                <div key={idx} className="bg-[#051810] p-3 rounded-xl border border-[#C5A059]/20 space-y-1">
                  <span className="font-bold text-[#D4AF37] block">{app.name}</span>
                  <p className="text-[#A0C0B0] text-[11px]">{app.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
