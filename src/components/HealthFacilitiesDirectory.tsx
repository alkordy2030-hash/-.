import React, { useState } from 'react';
import { HEALTH_FACILITIES_DATABASE, HealthFacility } from '../data/healthFacilities';
import { Building2, MapPin, PhoneCall, ExternalLink, Search, Clock, ShieldCheck, HeartPulse, Cross, Stethoscope, Pill } from 'lucide-react';

interface HealthFacilitiesDirectoryProps {
  currentLang: string;
}

export const HealthFacilitiesDirectory: React.FC<HealthFacilitiesDirectoryProps> = ({ currentLang }) => {
  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  const [selectedCity, setSelectedCity] = useState<'all' | 'makkah' | 'madinah'>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'hospital' | 'health_center' | 'pharmacy'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredFacilities = HEALTH_FACILITIES_DATABASE.filter((f) => {
    if (selectedCity !== 'all' && f.city !== selectedCity) return false;
    if (selectedCategory !== 'all' && f.category !== selectedCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchAr = f.nameAr.toLowerCase().includes(q) || f.locationAr.toLowerCase().includes(q);
      const matchEn = f.nameEn.toLowerCase().includes(q) || f.locationEn.toLowerCase().includes(q);
      if (!matchAr && !matchEn) return false;
    }
    return true;
  });

  const getCategoryBadge = (cat: HealthFacility['category']) => {
    switch (cat) {
      case 'hospital':
        return (
          <span className="bg-rose-950/80 text-rose-300 border border-rose-500/40 px-2.5 py-0.5 rounded-lg text-[11px] font-bold flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5" />
            {isRtl ? 'مستشفى وطوارئ' : 'Hospital & ER'}
          </span>
        );
      case 'health_center':
        return (
          <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 rounded-lg text-[11px] font-bold flex items-center gap-1">
            <Stethoscope className="w-3.5 h-3.5" />
            {isRtl ? 'مركز صحي بالحرم' : 'Haram Health Clinic'}
          </span>
        );
      case 'pharmacy':
        return (
          <span className="bg-amber-950/80 text-amber-300 border border-amber-500/40 px-2.5 py-0.5 rounded-lg text-[11px] font-bold flex items-center gap-1">
            <Pill className="w-3.5 h-3.5" />
            {isRtl ? 'صيدلية دوائية' : 'Pharmacy'}
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-5">
      {/* Directory Banner Header */}
      <div className="bg-gradient-to-r from-[#141E18] via-[#0D1812] to-[#07120C] border border-[#C5A059]/40 rounded-2xl p-5 text-white shadow-xl flex flex-wrap items-center justify-between gap-4 islamic-card">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
              <MapPin className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#D4AF37] font-display">
              {isRtl ? 'دليل أقرب المستشفيات والمراكز الصحية والصيدليات' : 'Nearest Hospitals, Health Centers & Pharmacies Directory'}
            </h3>
          </div>
          <p className="text-xs text-[#A0C0B0] max-w-2xl leading-relaxed">
            {isRtl
              ? 'دليل جغرافي وتفاعلي شامل لأجهزة الرعاية الطبية في مكة المكرمة والمدينة المنورة مع روابط خرائط جوجل المباشرة للتوجيه والوصول السريع.'
              : 'Interactive health directory for Makkah & Madinah with direct Google Maps navigation to nearby medical facilities.'}
          </p>
        </div>

        {/* Emergency MoH Call Box */}
        <a
          href="tel:937"
          className="px-4 py-2 bg-rose-700 hover:bg-rose-600 text-white font-bold text-xs rounded-xl shadow-lg border border-rose-400/50 transition flex items-center gap-2 shrink-0 animate-pulse"
        >
          <PhoneCall className="w-4 h-4" />
          <span>{isRtl ? 'طوارئ وزارة الصحة (937)' : 'Health Emergency 937'}</span>
        </a>
      </div>

      {/* Control Filter Bar */}
      <div className="bg-[#091F16] border border-[#C5A059]/30 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A059]/20 pb-3">
          {/* City Selection Tabs */}
          <div className="flex items-center gap-1 bg-[#051810] p-1 rounded-xl border border-[#C5A059]/30">
            <button
              onClick={() => setSelectedCity('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                selectedCity === 'all'
                  ? 'bg-[#D4AF37] text-black shadow'
                  : 'text-[#A0C0B0] hover:text-white'
              }`}
            >
              جميع المدن ({HEALTH_FACILITIES_DATABASE.length})
            </button>
            <button
              onClick={() => setSelectedCity('makkah')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                selectedCity === 'makkah'
                  ? 'bg-[#D4AF37] text-black shadow'
                  : 'text-[#A0C0B0] hover:text-white'
              }`}
            >
              🕋 مكة المكرمة ({HEALTH_FACILITIES_DATABASE.filter((f) => f.city === 'makkah').length})
            </button>
            <button
              onClick={() => setSelectedCity('madinah')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                selectedCity === 'madinah'
                  ? 'bg-[#D4AF37] text-black shadow'
                  : 'text-[#A0C0B0] hover:text-white'
              }`}
            >
              🕌 المدينة المنورة ({HEALTH_FACILITIES_DATABASE.filter((f) => f.city === 'madinah').length})
            </button>
          </div>

          {/* Search Box Input */}
          <div className="relative min-w-[240px] flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[#C5A059] absolute start-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isRtl ? 'ابحث باسم المستشفى، الصيدلية، أجياد، باب السلام...' : 'Search facility name or location...'}
              className="w-full bg-[#051810] text-white placeholder-[#8AA396] border border-[#C5A059]/40 rounded-xl ps-9 pe-3 py-1.5 text-xs font-medium focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {/* Category Selector Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-[#D4AF37] me-1">تصفية التخصص:</span>
          {[
            { id: 'all', label: 'الكل' },
            { id: 'hospital', label: '🏥 مستشفيات وطوارئ' },
            { id: 'health_center', label: '⚕️ مراكز صحية بالحرم' },
            { id: 'pharmacy', label: '💊 صيدليات دوائية' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-3 py-1 rounded-xl font-bold border transition ${
                selectedCategory === cat.id
                  ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                  : 'bg-[#051810] text-[#A0C0B0] border-[#C5A059]/20 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Facilities Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFacilities.map((facility) => (
          <div
            key={facility.id}
            className="bg-[#072218] border border-[#C5A059]/30 hover:border-[#D4AF37] rounded-2xl p-4 space-y-3 shadow-xl transition flex flex-col justify-between islamic-card group"
          >
            <div className="space-y-2.5">
              {/* Card Top Badges */}
              <div className="flex items-start justify-between gap-2 border-b border-[#C5A059]/20 pb-2">
                <div>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-[#051810] text-[#D4AF37] border border-[#C5A059]/30 inline-block mb-1 me-1">
                    {facility.city === 'makkah' ? '🕋 مكة' : '🕌 المدينة'}
                  </span>
                  {getCategoryBadge(facility.category)}
                  <h4 className="font-bold text-white text-sm mt-1.5 group-hover:text-[#D4AF37] transition font-display">
                    {facility.nameAr}
                  </h4>
                  <span className="text-[11px] text-[#8AA396] block">{facility.nameEn}</span>
                </div>

                {facility.is24hr && (
                  <span className="shrink-0 text-[10px] bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-extrabold flex items-center gap-1">
                    <Clock className="w-3 h-3" /> 24 ساعة
                  </span>
                )}
              </div>

              {/* Distance & Detailed Address */}
              <div className="bg-[#051810] p-2.5 rounded-xl border border-[#C5A059]/20 space-y-1 text-xs">
                <div className="flex items-center gap-1.5 text-[#D4AF37] font-bold">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{facility.distanceTextAr}</span>
                </div>
                <p className="text-[#A0C0B0] text-[11px] leading-relaxed">
                  {facility.locationAr}
                </p>
              </div>

              {/* Services List */}
              <div className="space-y-1">
                <span className="text-[10px] text-[#D4AF37] font-bold block">الخدمات المتوفرة:</span>
                <div className="flex flex-wrap gap-1 text-[10px]">
                  {facility.servicesAr.map((srv, i) => (
                    <span
                      key={i}
                      className="bg-[#0B2C1F] text-[#D0E0D8] border border-[#C5A059]/20 px-2 py-0.5 rounded-md font-medium"
                    >
                      ✓ {srv}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons: Google Maps & Phone Call */}
            <div className="pt-3 border-t border-[#C5A059]/20 flex items-center justify-between gap-2 mt-2">
              <a
                href={facility.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 bg-[#D4AF37] hover:bg-[#b8952c] text-black font-extrabold text-xs rounded-xl shadow transition flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>فتح الخريطة (جوجل ماب)</span>
              </a>

              <a
                href={`tel:${facility.phone}`}
                className="px-3 py-2 bg-[#051810] hover:bg-[#0A281B] text-[#D4AF37] border border-[#C5A059]/40 rounded-xl text-xs font-bold transition flex items-center gap-1 shrink-0"
                title="اتصال هاتف"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                <span>{facility.phone}</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
