import React, { useState } from 'react';
import { LanguageCode, NusukPermit } from '../types';
import { QrCode, Ticket, Calendar, Clock, MapPin, CheckCircle, AlertCircle, Train, Plane, Building, Plus, Eye, ShieldCheck, Building2, CreditCard, Lock } from 'lucide-react';
import { HotelComparison } from './HotelComparison';
import { DigitalDocumentsVault } from './DigitalDocumentsVault';

interface BookingTimelineProps {
  currentLang: LanguageCode;
}

const INITIAL_PERMITS: NusukPermit[] = [
  {
    id: 'p1',
    titleAr: 'تصريح أداء مناسك العمرة',
    titleEn: 'Umrah Ritual Permit',
    type: 'umrah',
    dateStr: '2026-07-26',
    timeSlot: '02:00 AM - 04:00 AM',
    status: 'active',
    gateNameAr: 'باب الملك عبد العزيز (باب 1)',
    gateNameEn: 'King Abdulaziz Gate (Gate 1)',
    qrCodeMock: 'NUSUK-UMRAH-9842103',
  },
  {
    id: 'p2',
    titleAr: 'تصريح زيارة الروضة الشريفة (رجال)',
    titleEn: 'Rawdah Sharifah Visit Permit (Men)',
    type: 'rawdah_men',
    dateStr: '2026-07-29',
    timeSlot: '08:30 PM - 09:00 PM',
    status: 'upcoming',
    gateNameAr: 'باب السلام / باب 37 - المسجد النبوي',
    gateNameEn: 'Bab As-Salam / Gate 37 - Prophet Mosque',
    qrCodeMock: 'NUSUK-RAWDAH-5410982',
  },
];

export const BookingTimeline: React.FC<BookingTimelineProps> = ({ currentLang }) => {
  const [bookingTab, setBookingTab] = useState<'vault' | 'permits' | 'itinerary' | 'hotels'>('vault');
  const [permits, setPermits] = useState<NusukPermit[]>(INITIAL_PERMITS);
  const [selectedQr, setSelectedQr] = useState<NusukPermit | null>(null);

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Navigation Sub-Tabs Bar inside Bookings */}
      <div className="bg-[#111111] border border-[#222222] rounded-2xl p-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm font-bold text-white shadow-xl">
        <button
          onClick={() => setBookingTab('vault')}
          className={`py-3 px-3 rounded-xl transition flex items-center justify-center gap-2 ${
            bookingTab === 'vault'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-black scale-[1.02]'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <CreditCard className="w-4 h-4 shrink-0" />
          <span className="font-display truncate">{isRtl ? 'وثائقي ومحفظة السفر' : 'Digital Vault'}</span>
        </button>

        <button
          onClick={() => setBookingTab('permits')}
          className={`py-3 px-3 rounded-xl transition flex items-center justify-center gap-2 ${
            bookingTab === 'permits'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-black scale-[1.02]'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <Ticket className="w-4 h-4 shrink-0" />
          <span className="font-display truncate">{isRtl ? 'تصاريح نسك' : 'Nusuk Permits'}</span>
        </button>

        <button
          onClick={() => setBookingTab('itinerary')}
          className={`py-3 px-3 rounded-xl transition flex items-center justify-center gap-2 ${
            bookingTab === 'itinerary'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-black scale-[1.02]'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <Calendar className="w-4 h-4 shrink-0" />
          <span className="font-display truncate">{isRtl ? 'جدول الرحلة' : 'Itinerary'}</span>
        </button>

        <button
          onClick={() => setBookingTab('hotels')}
          className={`py-3 px-3 rounded-xl transition flex items-center justify-center gap-2 ${
            bookingTab === 'hotels'
              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-black shadow-lg font-black scale-[1.02]'
              : 'text-[#888888] hover:bg-[#1A1A1A] hover:text-white'
          }`}
        >
          <Building2 className="w-4 h-4 shrink-0" />
          <span className="font-display truncate">{isRtl ? 'مقارنة الفنادق' : 'Hotel Comparison'}</span>
        </button>
      </div>

      {/* SUB-TAB 1: DIGITAL DOCUMENTS VAULT (المحفظة المشفرة) */}
      {bookingTab === 'vault' && (
        <DigitalDocumentsVault currentLang={currentLang} />
      )}

      {/* SUB-TAB 2: NUSUK PERMITS */}
      {bookingTab === 'permits' && (
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 text-white shadow-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2A2A2A] pb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40 flex items-center justify-center font-bold text-lg">
                🎟️
              </div>
              <div>
                <h3 className="font-bold text-[#C5A059] text-base font-display">
                  {isRtl ? 'منصة متابعة تصاريح الحرمين (نسك)' : 'Nusuk Permits & Status Tracker'}
                </h3>
                <p className="text-xs text-[#888888]">
                  {isRtl ? 'ربط تفاعلي وتتبع فوري لمواعيد تصاريح العمرة والروضة الشريفة' : 'Real-time permit schedule and entrance QR codes'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[#C5A059] bg-[#0F0F0F] px-3 py-1 rounded-full border border-[#2A2A2A] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>مربوط مع المنصة الرسمية</span>
              </span>
            </div>
          </div>

          {/* Permits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {permits.map((permit) => {
              const isActive = permit.status === 'active';
              return (
                <div
                  key={permit.id}
                  className={`rounded-2xl p-4 border transition relative overflow-hidden ${
                    isActive
                      ? 'bg-gradient-to-br from-[#1A1A1A] via-[#111111] to-[#0F0F0F] border-[#C5A059] shadow-xl shadow-black/50'
                      : 'bg-[#0F0F0F] border-[#222222]'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 px-2 py-0.5 rounded-full inline-block mb-1">
                        {permit.type === 'umrah' ? 'عمرة' : 'الروضة الشريفة'}
                      </span>
                      <h4 className="font-bold text-white text-sm font-display">{isRtl ? permit.titleAr : permit.titleEn}</h4>
                    </div>

                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1 ${
                        isActive
                          ? 'bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40'
                          : 'bg-[#222222] text-[#AAA] border border-[#333]'
                      }`}
                    >
                      {isActive ? <CheckCircle className="w-3 h-3 text-[#C5A059]" /> : <Clock className="w-3 h-3 text-[#888888]" />}
                      <span>{isActive ? 'نشط الآن' : 'قادم'}</span>
                    </span>
                  </div>

                  <div className="mt-3 space-y-1.5 text-xs text-[#E0E0E0] border-t border-[#2A2A2A] pt-2.5">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>التاريخ: {permit.dateStr}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>الفترة: {permit.timeSlot}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#AAA]">
                      <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>بوابة الدخول: {isRtl ? permit.gateNameAr : permit.gateNameEn}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedQr(permit)}
                    className="w-full mt-3 py-2 bg-[#1A1A1A] hover:bg-[#222222] text-[#C5A059] text-xs font-bold rounded-xl border border-[#333] transition flex items-center justify-center gap-1.5"
                  >
                    <QrCode className="w-4 h-4 text-[#C5A059]" />
                    <span>عرض رمز الدخول (QR Code)</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: ITINERARY */}
      {bookingTab === 'itinerary' && (
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 text-white shadow-xl space-y-4">
          <h3 className="font-bold text-[#C5A059] text-base border-b border-[#2A2A2A] pb-2.5 flex items-center gap-2 font-display">
            <Calendar className="w-5 h-5 text-[#C5A059]" />
            <span>{isRtl ? 'جدول الرحلة والحجوزات اللوجستية' : 'Itinerary & Logistic Bookings'}</span>
          </h3>

          <div className="relative border-r border-[#2A2A2A] pr-6 space-y-6 mr-3">
            {/* Item 1 */}
            <div className="relative">
              <span className="absolute -right-[31px] top-1 w-4 h-4 rounded-full bg-[#C5A059] ring-4 ring-[#0A0A0A] border border-white"></span>
              <div className="bg-[#1A1A1A] p-3.5 rounded-xl border border-[#2A2A2A] space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-[#C5A059]">
                  <span className="flex items-center gap-1.5">
                    <Plane className="w-4 h-4 text-[#C5A059]" />
                    <span>رحلة الطيران: طيران السعودية SV-304</span>
                  </span>
                  <span className="text-[#C5A059]">مؤكد</span>
                </div>
                <p className="text-xs text-[#E0E0E0]">الوصول: مطار الملك عبد العزيز الدولي (جدة) - الصالة الصالة 1</p>
                <span className="text-[11px] text-[#888888] block">التاريخ: 25 يوليو - 08:30 PM</span>
              </div>
            </div>

            {/* Item 2 */}
            <div className="relative">
              <span className="absolute -right-[31px] top-1 w-4 h-4 rounded-full bg-[#C5A059] ring-4 ring-[#0A0A0A] border border-white"></span>
              <div className="bg-[#1A1A1A] p-3.5 rounded-xl border border-[#2A2A2A] space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-[#C5A059]">
                  <span className="flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-[#C5A059]" />
                    <span>فندق مكة المكرمة: أرقام الحرم المكي (صف أول)</span>
                  </span>
                  <span className="text-[#C5A059]">جاهز للإنهاء</span>
                </div>
                <p className="text-xs text-[#E0E0E0]">الموقع: طريق أجياد - 150 متر عن ساحة الحرم</p>
                <span className="text-[11px] text-[#888888] block">من 25 يوليو إلى 28 يوليو (3 ليالي)</span>
              </div>
            </div>

            {/* Item 3 */}
            <div className="relative">
              <span className="absolute -right-[31px] top-1 w-4 h-4 rounded-full bg-[#C5A059] ring-4 ring-[#0A0A0A] border border-white"></span>
              <div className="bg-[#1A1A1A] p-3.5 rounded-xl border border-[#2A2A2A] space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-[#C5A059]">
                  <span className="flex items-center gap-1.5">
                    <Train className="w-4 h-4 text-[#C5A059]" />
                    <span>قطار الحرمين السريع: مكة إلى المدينة المنورة</span>
                  </span>
                  <span className="text-[#C5A059]">رحلة محجوزة</span>
                </div>
                <p className="text-xs text-[#E0E0E0]">رقم القطار: HSR-209 - درجة الأعمال - مقعد 14A</p>
                <span className="text-[11px] text-[#888888] block">الموعد: 28 يوليو - 04:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: HOTELS */}
      {bookingTab === 'hotels' && (
        <HotelComparison currentLang={currentLang} />
      )}

      {/* QR Code Modal */}
      {selectedQr && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-[#2A2A2A] rounded-3xl p-6 max-w-sm w-full text-center text-white space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/50 flex items-center justify-center text-xl mx-auto">
              🕋
            </div>
            <h4 className="font-bold text-[#C5A059] text-base font-display">{isRtl ? selectedQr.titleAr : selectedQr.titleEn}</h4>
            <p className="text-xs text-[#AAA]">{isRtl ? selectedQr.gateNameAr : selectedQr.gateNameEn}</p>

            {/* Mock Display QR Graphic */}
            <div className="bg-white p-4 rounded-2xl inline-block border-4 border-[#C5A059] shadow-xl">
              <div className="w-44 h-44 bg-[#0A0A0A] rounded-xl p-2 flex flex-col items-center justify-center text-center space-y-2 text-white">
                <QrCode className="w-24 h-24 text-[#C5A059]" />
                <span className="font-mono text-[10px] tracking-widest text-[#C5A059]">{selectedQr.qrCodeMock}</span>
              </div>
            </div>

            <p className="text-[11px] text-[#888888]">
              {isRtl ? 'ابرز هذا الرمز لمنظمي بوابات الحرمين عند الموعد المحدد' : 'Present this QR code to officials at the Haram gate entrance'}
            </p>

            <button
              onClick={() => setSelectedQr(null)}
              className="w-full py-2.5 bg-[#C5A059] hover:bg-[#d8b268] text-black font-bold text-xs rounded-xl transition shadow-md"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
