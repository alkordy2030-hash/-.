import React, { useState } from 'react';
import { LanguageCode } from '../types';
import { FAIR_PRICES, NEGOTIATION_AUDIO_PHRASES } from '../data/fairPrices';
import { Languages, DollarSign, Volume2, Sparkles, Send, ShoppingBag, Car, RefreshCw, MessageCircle, Search, Filter, MapPin, Tag, VolumeX } from 'lucide-react';
import { speakWithMaleVoice } from '../utils/maleVoiceTTS';

interface NegotiatorTranslatorProps {
  currentLang: LanguageCode;
}

export const NegotiatorTranslator: React.FC<NegotiatorTranslatorProps> = ({ currentLang }) => {
  const [sourceLang, setSourceLang] = useState<string>('English');
  const [targetLang, setTargetLang] = useState<string>('العربية (Arabic)');
  const [inputText, setInputText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [translatedResult, setTranslatedResult] = useState<string>('');

  // Price Inquiry state
  const [priceSearchQuery, setPriceSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Audio phrases state
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [playingPhraseId, setPlayingPhraseId] = useState<string | null>(null);

  const isRtl = currentLang === 'ar' || currentLang === 'ur' || currentLang === 'fa';

  const handleTranslate = async (mode: 'translate' | 'negotiate' = 'translate', customText?: string) => {
    const textToUse = customText || inputText;
    if (!textToUse.trim() || loading) return;
    setLoading(true);

    try {
      const res = await fetch('/api/ai/translate-negotiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: textToUse,
          sourceLang,
          targetLang,
          mode,
        }),
      });
      const data = await res.json();
      setTranslatedResult(data.result || 'تعذر الحصول على الاستشارة الآن.');
    } catch (err) {
      console.error(err);
      setTranslatedResult('تمت استشارة السعر العادل محلياً: [ ' + textToUse + ' ]');
    } finally {
      setLoading(false);
    }
  };

  const playAudioPhrase = (phraseId: string, textAr: string) => {
    if (!('speechSynthesis' in window)) return;

    if (playingPhraseId === phraseId) {
      window.speechSynthesis.cancel();
      setPlayingPhraseId(null);
      return;
    }

    setPlayingPhraseId(phraseId);
    speakWithMaleVoice(
      textAr,
      'ar-SA',
      () => setPlayingPhraseId(null),
      () => setPlayingPhraseId(null)
    );
  };

  // Filter prices
  const filteredPrices = FAIR_PRICES.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      !priceSearchQuery.trim() ||
      item.nameAr.toLowerCase().includes(priceSearchQuery.toLowerCase()) ||
      item.nameEn.toLowerCase().includes(priceSearchQuery.toLowerCase()) ||
      item.tipsAr.toLowerCase().includes(priceSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Filter negotiation phrases
  const filteredPhrases = NEGOTIATION_AUDIO_PHRASES.filter((p) => {
    return selectedLocation === 'all' || p.locationContext === 'all' || p.locationContext === selectedLocation;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Live AI Translator & Negotiator Card */}
      <div className="bg-[#072218] border border-[#C5A059]/40 rounded-2xl p-5 text-white shadow-2xl space-y-4 islamic-card">
        <div className="flex items-center gap-2 border-b border-[#C5A059]/30 pb-3">
          <Languages className="w-5 h-5 text-[#D4AF37]" />
          <div>
            <h3 className="font-bold text-[#D4AF37] text-base font-display">
              {isRtl ? 'عرفات: مفاوض بيع الحجوزات والمترجم الفوري بالصوت' : 'Arafat: Booking Negotiator & Voice Translator'}
            </h3>
            <span className="text-xs text-[#A0C0B0] block">مفاوضة أسعار الفنادق، تذاكر الطيران، التاكسي والسلع مع إمكانية التحدث للبائع مباشرة</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Input Panel */}
          <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/30 space-y-3">
            <div className="flex items-center justify-between text-xs text-[#E0E0E0]">
              <label className="font-semibold">اللغة الأصلية:</label>
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="bg-[#0B2C1F] text-[#D4AF37] rounded-lg px-2.5 py-1 border border-[#C5A059]/40 focus:outline-none font-medium"
              >
                <option value="English">English</option>
                <option value="Urdu">Urdu (اردو)</option>
                <option value="Indonesian">Bahasa Indonesia</option>
                <option value="Turkish">Türkçe</option>
                <option value="French">Français</option>
                <option value="Hausa">Hausa</option>
                <option value="Bengali">Bengali</option>
                <option value="Arabic">العربية</option>
              </select>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] text-[#D4AF37] font-bold block">💡 كروت تفاوض الحجوزات والفنادق مع عرفات:</span>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {[
                  { label: '🏨 تفاوض فندق بمكة (أبراج البيت)', text: 'أريد مفاوضة فندق قريب من الحرم المكي لعائلة لـ 5 ليالي، كيف أحصل على أفضل سعر مع إفطار وترقية مجانية؟' },
                  { label: '🕌 تفاوض فندق بالمدينة (المركزية)', text: 'كيف أفاوض فندق بالمنطقة المركزية بالمدينة المنورة قرب المسجد النبوي للغرف العائلية؟' },
                  { label: '✈️ تفاوض تذاكر طيران المعتمرين', text: 'ما هي أفضل تكتيكات تخفيض تذاكر الطيران لرحلة العمرة وتفادي الأسعار المرتفعة؟' },
                  { label: '🚕 تفاوض تاكسي الحرمين والمطار', text: 'كم السعر العادل للتاكسي من مطار جدة إلى فندق مكة، وكيف أفاوض السائق بأسلوب محترم؟' },
                ].map((chip, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setInputText(chip.text);
                      handleTranslate('negotiate', chip.text);
                    }}
                    className="bg-[#0B2C1F] hover:bg-[#0E3A29] text-[#D0E0D8] border border-[#C5A059]/30 px-2.5 py-1 rounded-lg transition text-start hover:text-white"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={3}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isRtl ? "اكتب السلعة أو الفندق أو الطيران أو الجملة للتفاوض عليها مع عرفات..." : "Type hotel, flight, or item to negotiate..."}
              className="w-full bg-[#0A291D] text-white placeholder-[#8AA396] text-sm rounded-xl p-3 border border-[#C5A059]/40 focus:outline-none focus:border-[#D4AF37] resize-none font-medium"
            />

            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => handleTranslate('translate')}
                disabled={loading || !inputText.trim()}
                className="py-2.5 px-3 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#E5BF47] hover:to-[#D4AF37] text-black font-extrabold rounded-xl transition flex items-center justify-center gap-1.5 shadow disabled:opacity-50"
              >
                {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Languages className="w-3.5 h-3.5" />}
                <span>ترجمة فورية</span>
              </button>

              <button
                onClick={() => handleTranslate('negotiate')}
                disabled={loading || !inputText.trim()}
                className="py-2.5 px-3 bg-[#0B2C1F] hover:bg-[#0E3A29] text-[#D4AF37] font-bold rounded-xl border border-[#C5A059]/50 transition flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>استشارة السعر والتفاوض</span>
              </button>
            </div>
          </div>

          {/* Translation & Negotiation Result Panel */}
          <div className="bg-[#051810] p-4 rounded-xl border border-[#C5A059]/30 space-y-3 flex flex-col justify-between">
            <div>
              <span className="text-xs text-[#D4AF37] font-bold block mb-2">النتيجة والترجمة الميدانية:</span>
              <p className="text-sm font-semibold text-white whitespace-pre-line leading-relaxed">
                {translatedResult || 'ستظهر الترجمة أو نطاق السعر العادل واستراتيجية التفاوض هنا...'}
              </p>
            </div>

            {translatedResult && (
              <div className="border-t border-[#C5A059]/20 pt-2.5 flex items-center justify-between text-xs text-[#E0E0E0]">
                <span>جاهز للقراءة للبائع أو السائق</span>
                <button
                  onClick={() => playAudioPhrase('custom-translation', translatedResult)}
                  className="px-3 py-1.5 rounded-lg bg-[#0B2C1F] border border-[#C5A059]/40 text-[#D4AF37] hover:bg-[#0E3A29] font-bold transition flex items-center gap-1.5 shadow"
                >
                  <Volume2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>تشغيل صوتي للبائع</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fair Local Price Inquiry Engine */}
      <div className="bg-[#072218] border border-[#C5A059]/40 rounded-2xl p-5 text-white shadow-2xl space-y-4 islamic-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A059]/30 pb-3">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-bold text-[#D4AF37] text-base font-display">
              {isRtl ? 'خدمة استعلام نطاقات الأسعار التقديرية المحلية' : 'Local Estimated Price Inquiry Service'}
            </h3>
          </div>
          <span className="text-xs bg-[#D4AF37]/20 text-[#FFF1C5] border border-[#D4AF37]/40 px-2.5 py-1 rounded-full font-bold">
            مكة • المدينة • المطار
          </span>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search Box */}
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-[#C5A059] absolute top-3 start-3" />
            <input
              type="text"
              value={priceSearchQuery}
              onChange={(e) => setPriceSearchQuery(e.target.value)}
              placeholder={isRtl ? 'ابحث عن سعر سلعة أو خدمة (تاكسي، تمور، إحرام، حلاقة، شريحة...)' : 'Search local prices (Taxi, Dates, SIM, Haircut...)'}
              className="w-full bg-[#051810] text-white placeholder-[#8AA396] text-xs rounded-xl ps-9 pe-4 py-2.5 border border-[#C5A059]/40 focus:outline-none focus:border-[#D4AF37] font-medium"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-1 bg-[#051810] border border-[#C5A059]/40 rounded-xl px-2 py-1">
            <Filter className="w-4 h-4 text-[#D4AF37] ms-1" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-transparent text-xs text-white font-bold cursor-pointer focus:outline-none"
            >
              <option value="all" className="bg-[#072218]">كل الفئات المحلية</option>
              <option value="transport" className="bg-[#072218]">🚕 التاكسي والمواصفات</option>
              <option value="shopping" className="bg-[#072218]">🛍️ التمور والهدايا والإحرام</option>
              <option value="services" className="bg-[#072218]">💈 الحلاقة والشرائح والعربات</option>
              <option value="food" className="bg-[#072218]">🍗 الوجبات والمطاعم</option>
            </select>
          </div>
        </div>

        {/* Price Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filteredPrices.map((item) => (
            <div key={item.id} className="bg-[#0A291D] border border-[#C5A059]/40 p-4 rounded-2xl space-y-3 shadow-lg flex flex-col justify-between hover:border-[#D4AF37] transition">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-bold text-white text-sm leading-snug">{isRtl ? item.nameAr : item.nameEn}</h4>
                  <span className="text-xs bg-[#D4AF37]/20 text-[#FFF1C5] border border-[#D4AF37]/40 px-2 py-0.5 rounded-full font-extrabold whitespace-nowrap">
                    ~ {item.fairPriceSAR} SAR
                  </span>
                </div>

                <div className="text-xs text-[#E0E0E0] space-y-1.5 border-t border-[#C5A059]/20 pt-2">
                  <p className="text-[#D4AF37] font-extrabold flex items-center justify-between">
                    <span>النطاق العادل:</span>
                    <span className="bg-[#051810] px-2 py-0.5 rounded border border-[#C5A059]/30">{item.rangeSAR}</span>
                  </p>
                  <p className="text-[11px] text-[#A0C0B0]">الوحدة: {isRtl ? item.unitAr : item.unitEn}</p>
                  <p className="text-[11px] text-[#FFF1C5] bg-[#051810] p-2 rounded-xl border border-[#C5A059]/30 leading-relaxed">
                    💡 <strong>نصيحة:</strong> {isRtl ? item.tipsAr : item.tipsEn}
                  </p>
                </div>
              </div>

              {/* Direct Negotiation Trigger */}
              <button
                onClick={() => {
                  const query = `كم السعر العادل والمفاوض لـ (${item.nameAr}) في مكة أو المدينة؟`;
                  setInputText(query);
                  handleTranslate('negotiate', query);
                }}
                className="w-full py-1.5 px-2 bg-[#0B2C1F] hover:bg-[#0E3A29] text-[#D4AF37] border border-[#C5A059]/40 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1 mt-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>استفسار عن طريقة التفاوض بالذكاء الاصطناعي</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Audio Negotiation Phrase Bank with Local Dialect Audio Buttons */}
      <div className="bg-[#072218] border border-[#C5A059]/40 rounded-2xl p-5 text-white shadow-2xl space-y-4 islamic-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A059]/30 pb-3">
          <div className="flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-bold text-[#D4AF37] text-base font-display">
              {isRtl ? 'عبارات التفاوض الأساسية الصوتية بناءً على الموقع' : 'Location-Based Negotiation Audio Phrases'}
            </h3>
          </div>

          {/* Location Filter */}
          <div className="flex items-center gap-1 bg-[#051810] border border-[#C5A059]/40 rounded-xl px-2.5 py-1 text-xs">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="bg-transparent text-white font-bold cursor-pointer focus:outline-none"
            >
              <option value="all" className="bg-[#072218]">كل المواقع الميدانية</option>
              <option value="makkah" className="bg-[#072218]">🕋 مكة المكرمة والحرم</option>
              <option value="madinah" className="bg-[#072218]">🕌 المدينة المنورة</option>
              <option value="airport" className="bg-[#072218]">✈️ مطار جدة / المواصلات</option>
            </select>
          </div>
        </div>

        {/* Phrases Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredPhrases.map((phrase) => {
            const isPlaying = playingPhraseId === phrase.id;
            return (
              <div
                key={phrase.id}
                className="bg-[#0A291D] border border-[#C5A059]/40 p-3.5 rounded-2xl space-y-2.5 shadow-md flex items-start justify-between gap-3 hover:border-[#D4AF37] transition"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-[#D4AF37]/20 text-[#FFF1C5] border border-[#D4AF37]/30 px-2 py-0.5 rounded-full font-bold">
                      {phrase.useCaseAr}
                    </span>
                  </div>

                  <p className="text-sm font-bold text-white text-right leading-relaxed font-display">
                    "{phrase.phraseAr}"
                  </p>

                  <p className="text-xs text-[#D4AF37] font-mono italic">
                    {phrase.phonetic}
                  </p>

                  <p className="text-xs text-[#A0C0B0]">
                    {phrase.phraseEn}
                  </p>
                </div>

                {/* Audio Playback Button */}
                <button
                  onClick={() => playAudioPhrase(phrase.id, phrase.phraseAr)}
                  className={`p-3 rounded-2xl border transition shadow-lg shrink-0 flex flex-col items-center gap-1 ${
                    isPlaying
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-600 border-yellow-300 text-black animate-pulse'
                      : 'bg-[#051810] hover:bg-[#0E3A29] border-[#C5A059]/50 text-[#D4AF37]'
                  }`}
                  title="تشغيل الجملة بصوت رجل وقور للبائع"
                >
                  {isPlaying ? (
                    <VolumeX className="w-5 h-5 text-black" />
                  ) : (
                    <Volume2 className="w-5 h-5 text-[#D4AF37]" />
                  )}
                  <span className="text-[9px] font-extrabold">{isPlaying ? 'إيقاف' : 'استماع'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

