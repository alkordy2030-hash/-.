import React, { useState } from 'react';
import { HOTELS_DATABASE, HotelOption } from '../data/hotels';
import { PILGRIM_CURRENCIES, PilgrimCurrency } from '../data/currencies';
import { Hotel, MapPin, Star, DollarSign, Filter, ArrowUpDown, Bus, Coffee, Eye, Check, Sparkles, Building2, Calculator, ExternalLink } from 'lucide-react';

interface HotelComparisonProps {
  currentLang: string;
  userCurrencyCode?: string;
  onSelectMakkahHotel?: (hotelName: string) => void;
  onSelectMadinahHotel?: (hotelName: string) => void;
}

export const HotelComparison: React.FC<HotelComparisonProps> = ({
  currentLang,
  userCurrencyCode = 'EGP',
  onSelectMakkahHotel,
  onSelectMadinahHotel,
}) => {
  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  const [activeCityTab, setActiveCityTab] = useState<'all' | 'makkah' | 'madinah'>('all');
  const [selectedTier, setSelectedTier] = useState<string>('all');
  const [selectedStar, setSelectedStar] = useState<number | 'all'>('all');
  const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | 'distance' | 'rating'>('price_asc');
  const [selectedCurrencyCode, setSelectedCurrencyCode] = useState<string>(userCurrencyCode);

  // Interactive Custom Hotel Budget Estimator State
  const [selectedMakkahHotelId, setSelectedMakkahHotelId] = useState<string>('swissotel-makkah');
  const [makkahNights, setMakkahNights] = useState<number>(5);
  const [selectedMadinahHotelId, setSelectedMadinahHotelId] = useState<string>('anwar-movenpick-madinah');
  const [madinahNights, setMadinahNights] = useState<number>(4);
  const [roomsCount, setRoomsCount] = useState<number>(1);

  const curr = PILGRIM_CURRENCIES.find((c) => c.code === selectedCurrencyCode) || PILGRIM_CURRENCIES[0];

  const formatConverted = (sarAmt: number) => {
    const val = sarAmt * curr.unitsPerSAR;
    if (val >= 1000) {
      return `${val.toLocaleString(undefined, { maximumFractionDigits: 0 })} ${curr.symbol}`;
    }
    return `${val.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${curr.symbol}`;
  };

  // Filter Hotels
  const filteredHotels = HOTELS_DATABASE.filter((h) => {
    if (activeCityTab !== 'all' && h.city !== activeCityTab) return false;
    if (selectedTier !== 'all' && h.priceLevel !== selectedTier) return false;
    if (selectedStar !== 'all' && h.stars !== selectedStar) return false;
    return true;
  });

  // Sort Hotels
  const sortedHotels = [...filteredHotels].sort((a, b) => {
    if (sortBy === 'price_asc') return a.pricePerNightSAR - b.pricePerNightSAR;
    if (sortBy === 'price_desc') return b.pricePerNightSAR - a.pricePerNightSAR;
    if (sortBy === 'distance') return a.distanceMeters - b.distanceMeters;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  // Calculate Total Hotel Stay Cost
  const makkahHotel = HOTELS_DATABASE.find((h) => h.id === selectedMakkahHotelId) || HOTELS_DATABASE[2];
  const madinahHotel = HOTELS_DATABASE.find((h) => h.id === selectedMadinahHotelId) || HOTELS_DATABASE[12];

  const makkahTotalSAR = makkahHotel.pricePerNightSAR * makkahNights * roomsCount;
  const madinahTotalSAR = madinahHotel.pricePerNightSAR * madinahNights * roomsCount;
  const totalStaySAR = makkahTotalSAR + madinahTotalSAR;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0C2419] via-[#081B13] to-[#05140D] border border-[#C5A059]/40 rounded-2xl p-5 text-white shadow-xl flex flex-wrap items-center justify-between gap-4 islamic-card">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-[#D4AF37]" />
            <h2 className="text-lg sm:text-xl font-bold text-[#D4AF37] font-display">
              {isRtl ? 'دليل ومقارنة فنادق مكة المكرمة والمدينة المنورة' : 'Makkah & Madinah Hotels Comparison Matrix'}
            </h2>
          </div>
          <p className="text-xs text-[#A0C0B0] mt-1 max-w-2xl leading-relaxed">
            {isRtl
              ? 'تصفح وقارن بين أسعار الفنادق في مكة والمدينة، المسافة من الحرمين، الخدمات، لتحديد الميزانية الدقيقة لرحلتك بحرية وسهولة.'
              : 'Browse and compare room rates, distances to Haram, amenities, and calculate your custom stay budget.'}
          </p>
        </div>

        {/* Currency Switcher */}
        <div className="flex items-center gap-2 bg-[#051810] px-3 py-1.5 rounded-xl border border-[#C5A059]/30">
          <span className="text-xs font-bold text-[#D4AF37]">عرض الأسعار بـ:</span>
          <select
            value={selectedCurrencyCode}
            onChange={(e) => setSelectedCurrencyCode(e.target.value)}
            className="bg-[#0A261A] text-white border border-[#C5A059]/40 rounded-lg text-xs font-bold px-2 py-1 focus:outline-none"
          >
            {PILGRIM_CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.code} ({c.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Interactive Hotel Budget Calculator Bar */}
      <div className="bg-[#091F16] border-2 border-[#C5A059]/50 rounded-2xl p-5 text-white shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-[#C5A059]/30 pb-3">
          <h3 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2 font-display">
            <Calculator className="w-5 h-5 text-[#D4AF37]" />
            <span>حاسبة ميزانية إقامة الفنادق (مكة + المدينة)</span>
          </h3>
          <span className="text-xs text-emerald-400 font-bold bg-[#051810] px-3 py-1 rounded-full border border-emerald-500/30">
            حساب فوري وتجربة حية
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Makkah Hotel Selection */}
          <div className="md:col-span-5 space-y-2 bg-[#061810] p-3 rounded-xl border border-[#C5A059]/20">
            <span className="text-xs font-bold text-[#D4AF37] flex items-center justify-between">
              <span>🕋 فندق مكة المكرمة</span>
              <span className="text-emerald-400 text-[11px]">{makkahHotel.pricePerNightSAR} SAR / ليلة</span>
            </span>
            <select
              value={selectedMakkahHotelId}
              onChange={(e) => setSelectedMakkahHotelId(e.target.value)}
              className="w-full bg-[#0B2C1F] text-white border border-[#C5A059]/40 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none"
            >
              {HOTELS_DATABASE.filter((h) => h.city === 'makkah').map((h) => (
                <option key={h.id} value={h.id}>
                  {h.nameAr} ({h.pricePerNightSAR} SAR/ليلة • {h.stars}⭐)
                </option>
              ))}
            </select>
            <div className="flex items-center justify-between text-xs text-[#A0C0B0]">
              <span>عدد الليالي بمكة:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMakkahNights(Math.max(1, makkahNights - 1))}
                  className="w-6 h-6 bg-[#0B2C1F] rounded font-bold hover:bg-[#0E3A29]"
                >
                  -
                </button>
                <span className="font-bold text-white text-sm">{makkahNights}</span>
                <button
                  onClick={() => setMakkahNights(makkahNights + 1)}
                  className="w-6 h-6 bg-[#0B2C1F] rounded font-bold hover:bg-[#0E3A29]"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Madinah Hotel Selection */}
          <div className="md:col-span-5 space-y-2 bg-[#061810] p-3 rounded-xl border border-[#C5A059]/20">
            <span className="text-xs font-bold text-[#D4AF37] flex items-center justify-between">
              <span>🕌 فندق المدينة المنورة</span>
              <span className="text-emerald-400 text-[11px]">{madinahHotel.pricePerNightSAR} SAR / ليلة</span>
            </span>
            <select
              value={selectedMadinahHotelId}
              onChange={(e) => setSelectedMadinahHotelId(e.target.value)}
              className="w-full bg-[#0B2C1F] text-white border border-[#C5A059]/40 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none"
            >
              {HOTELS_DATABASE.filter((h) => h.city === 'madinah').map((h) => (
                <option key={h.id} value={h.id}>
                  {h.nameAr} ({h.pricePerNightSAR} SAR/ليلة • {h.stars}⭐)
                </option>
              ))}
            </select>
            <div className="flex items-center justify-between text-xs text-[#A0C0B0]">
              <span>عدد الليالي بالمدينة:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMadinahNights(Math.max(1, madinahNights - 1))}
                  className="w-6 h-6 bg-[#0B2C1F] rounded font-bold hover:bg-[#0E3A29]"
                >
                  -
                </button>
                <span className="font-bold text-white text-sm">{madinahNights}</span>
                <button
                  onClick={() => setMadinahNights(madinahNights + 1)}
                  className="w-6 h-6 bg-[#0B2C1F] rounded font-bold hover:bg-[#0E3A29]"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Result Total Box */}
          <div className="md:col-span-2 bg-gradient-to-b from-[#113C2B] to-[#0B2C1F] border border-[#D4AF37] p-3.5 rounded-xl text-center space-y-1 shadow-lg">
            <span className="text-[11px] text-[#A0C0B0] block font-semibold">إجمالي السكن والميزانية</span>
            <div className="text-xl font-extrabold text-[#D4AF37]">
              {totalStaySAR.toLocaleString()} SAR
            </div>
            <div className="text-xs font-extrabold text-emerald-400">
              ≈ {formatConverted(totalStaySAR)}
            </div>
            <span className="text-[10px] text-[#8AA396] block">
              {makkahNights + madinahNights} ليالي إجمالية
            </span>
          </div>
        </div>
      </div>

      {/* Filter & City Selector Bar */}
      <div className="bg-[#072218] border border-[#C5A059]/30 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A059]/20 pb-3">
          {/* City Tabs */}
          <div className="flex items-center gap-1.5 bg-[#051810] p-1 rounded-xl border border-[#C5A059]/30">
            <button
              onClick={() => setActiveCityTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeCityTab === 'all'
                  ? 'bg-[#D4AF37] text-black shadow'
                  : 'text-[#A0C0B0] hover:text-white'
              }`}
            >
              جميع الفنادق ({HOTELS_DATABASE.length})
            </button>
            <button
              onClick={() => setActiveCityTab('makkah')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeCityTab === 'makkah'
                  ? 'bg-[#D4AF37] text-black shadow'
                  : 'text-[#A0C0B0] hover:text-white'
              }`}
            >
              🕋 مكة المكرمة ({HOTELS_DATABASE.filter((h) => h.city === 'makkah').length})
            </button>
            <button
              onClick={() => setActiveCityTab('madinah')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeCityTab === 'madinah'
                  ? 'bg-[#D4AF37] text-black shadow'
                  : 'text-[#A0C0B0] hover:text-white'
              }`}
            >
              🕌 المدينة المنورة ({HOTELS_DATABASE.filter((h) => h.city === 'madinah').length})
            </button>
          </div>

          {/* Sort By Selector */}
          <div className="flex items-center gap-2 text-xs text-white">
            <ArrowUpDown className="w-4 h-4 text-[#D4AF37]" />
            <span className="font-bold text-[#D4AF37]">ترتيب حسب:</span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="bg-[#051810] text-white border border-[#C5A059]/40 rounded-xl px-2.5 py-1.5 text-xs font-bold focus:outline-none"
            >
              <option value="price_asc">الأقل سعراً أولاً</option>
              <option value="price_desc">الأعلى سعراً (الفخامة)</option>
              <option value="distance">الأقرب للحرم أولاً</option>
              <option value="rating">الأعلى تقييماً</option>
            </select>
          </div>
        </div>

        {/* Tier & Star Filter Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-bold text-[#D4AF37] flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> الفئة:
            </span>
            {[
              { id: 'all', label: 'الكل' },
              { id: 'vip', label: 'VIP فاخر جداً' },
              { id: 'luxury', label: '5 نجوم ممتازة' },
              { id: 'moderate', label: 'متوسط 4 نجوم' },
              { id: 'economy', label: 'اقتصادي بأسعار مريحة' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedTier(t.id)}
                className={`px-2.5 py-1 rounded-lg font-bold border transition ${
                  selectedTier === t.id
                    ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                    : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/20 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="text-[11px] text-[#A0C0B0]">
            تم إيجاد <strong className="text-[#D4AF37] font-bold">{sortedHotels.length}</strong> فندق متطابق
          </div>
        </div>
      </div>

      {/* Hotel Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedHotels.map((hotel) => (
          <div
            key={hotel.id}
            className="bg-[#072218] border border-[#C5A059]/30 hover:border-[#D4AF37] rounded-2xl p-4 space-y-3 shadow-xl transition flex flex-col justify-between islamic-card group"
          >
            <div className="space-y-2.5">
              {/* Hotel Header & City Badge */}
              <div className="flex items-start justify-between gap-2 border-b border-[#C5A059]/20 pb-2">
                <div>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-[#051810] text-[#D4AF37] border border-[#C5A059]/30 inline-block mb-1">
                    {hotel.city === 'makkah' ? '🕋 مكة المكرمة' : '🕌 المدينة المنورة'}
                  </span>
                  <h3 className="font-bold text-white text-sm group-hover:text-[#D4AF37] transition font-display">
                    {hotel.nameAr}
                  </h3>
                  <span className="text-[11px] text-[#8AA396] block">{hotel.nameEn}</span>
                </div>

                <div className="text-end shrink-0">
                  <div className="flex items-center gap-0.5 text-amber-400 justify-end">
                    {Array.from({ length: hotel.stars }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-emerald-400 font-bold block mt-0.5">
                    ★ {hotel.rating} ({hotel.reviewsCount.toLocaleString()} تقييم)
                  </span>
                </div>
              </div>

              {/* Distance Badge */}
              <div className="bg-[#051810] p-2 rounded-xl border border-[#C5A059]/20 flex items-center justify-between text-xs">
                <span className="text-[#A0C0B0] flex items-center gap-1.5 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>المسافة للحرم:</span>
                </span>
                <span className="font-bold text-[#D4AF37]">{hotel.distanceTextAr}</span>
              </div>

              <p className="text-xs text-[#D0E0D8] leading-relaxed line-clamp-2">
                {hotel.descriptionAr}
              </p>

              {/* Amenities Features Tags */}
              <div className="flex flex-wrap gap-1 text-[10px]">
                {hotel.featuresAr.map((f, i) => (
                  <span
                    key={i}
                    className="bg-[#0B2C1F] text-[#A0C0B0] border border-[#C5A059]/20 px-2 py-0.5 rounded-md font-medium"
                  >
                    ✓ {f}
                  </span>
                ))}
                {hotel.shuttleAvailable && (
                  <span className="bg-amber-950/60 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-md font-bold flex items-center gap-1">
                    <Bus className="w-3 h-3" /> حافلة مجانية
                  </span>
                )}
                {hotel.breakfastIncluded && (
                  <span className="bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-md font-bold flex items-center gap-1">
                    <Coffee className="w-3 h-3" /> شامل الإفطار
                  </span>
                )}
              </div>
            </div>

            {/* Pricing & Selection Footer */}
            <div className="pt-3 border-t border-[#C5A059]/20 flex items-center justify-between gap-2 mt-2">
              <div>
                <span className="text-[10px] text-[#A0C0B0] block">سعر الليلة التقديري:</span>
                <div className="text-lg font-extrabold text-[#D4AF37]">
                  {hotel.pricePerNightSAR} SAR
                </div>
                <div className="text-[11px] font-bold text-emerald-400">
                  ≈ {formatConverted(hotel.pricePerNightSAR)}
                </div>
              </div>

              <button
                onClick={() => {
                  if (hotel.city === 'makkah') {
                    setSelectedMakkahHotelId(hotel.id);
                    if (onSelectMakkahHotel) onSelectMakkahHotel(hotel.nameAr);
                  } else {
                    setSelectedMadinahHotelId(hotel.id);
                    if (onSelectMadinahHotel) onSelectMadinahHotel(hotel.nameAr);
                  }
                }}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow ${
                  (hotel.city === 'makkah' && selectedMakkahHotelId === hotel.id) ||
                  (hotel.city === 'madinah' && selectedMadinahHotelId === hotel.id)
                    ? 'bg-emerald-500 text-black font-extrabold'
                    : 'bg-[#0B2C1F] hover:bg-[#0E3A29] text-[#D4AF37] border border-[#C5A059]/40'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>
                  {(hotel.city === 'makkah' && selectedMakkahHotelId === hotel.id) ||
                  (hotel.city === 'madinah' && selectedMadinahHotelId === hotel.id)
                    ? 'محدد بالحاسبة'
                    : 'اختر للميزانية'}
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
