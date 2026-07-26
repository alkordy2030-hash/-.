// Dignified Male Voice Text-to-Speech (TTS) Utility for Pilgrim Companion (Arafat)

let cachedVoices: SpeechSynthesisVoice[] = [];

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  cachedVoices = window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
}

export function getDignifiedMaleVoice(langCode: string): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;

  if (cachedVoices.length === 0) {
    cachedVoices = window.speechSynthesis.getVoices();
  }

  const langPrefix = langCode.slice(0, 2).toLowerCase();

  // 1. Male name indicators across Arabic, English and international OS engines
  const maleKeywords = [
    'male', 'man', 'maged', 'majed', 'tarik', 'tariq', 'naayf', 'nayef', 
    'hamed', 'shakir', 'zayed', 'salman', 'basel', 'youssef', 'omar', 'ali', 
    'ahmed', 'david', 'george', 'alex', 'fred', 'thomas', 'guy', 'daniel', 'james'
  ];

  // 2. Female name indicators to explicitly avoid
  const femaleKeywords = [
    'female', 'woman', 'girl', 'zeina', 'salma', 'laila', 'layla', 'mariam', 
    'maryam', 'hoda', 'zariyah', 'zora', 'siri', 'samantha', 'victoria', 
    'karen', 'zira', 'eva', 'fiona', 'mora', 'hedda'
  ];

  // Filter voices matching language
  const langVoices = cachedVoices.filter((v) =>
    v.lang.toLowerCase().replace('_', '-').startsWith(langPrefix)
  );

  // Search 1: Voice matching language AND containing male keyword
  const explicitMaleVoice = langVoices.find((v) => {
    const nameLower = v.name.toLowerCase();
    return maleKeywords.some((mk) => nameLower.includes(mk)) &&
      !femaleKeywords.some((fk) => nameLower.includes(fk));
  });
  if (explicitMaleVoice) return explicitMaleVoice;

  // Search 2: Any voice in language that DOES NOT contain female keyword
  const nonFemaleVoice = langVoices.find((v) => {
    const nameLower = v.name.toLowerCase();
    return !femaleKeywords.some((fk) => nameLower.includes(fk));
  });
  if (nonFemaleVoice) return nonFemaleVoice;

  // Search 3: Any voice in global list with male keyword
  const globalMaleVoice = cachedVoices.find((v) => {
    const nameLower = v.name.toLowerCase();
    return maleKeywords.some((mk) => nameLower.includes(mk)) &&
      !femaleKeywords.some((fk) => nameLower.includes(fk));
  });
  if (globalMaleVoice) return globalMaleVoice;

  return null;
}

export function stopAllSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakWithMaleVoice(
  text: string,
  langCode: string,
  onEnd?: () => void,
  onError?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langCode;

  // Key tuning for a dignified, deep male voice (صوت رجل وقور ورزين)
  utterance.pitch = 0.58; // Lower pitch creates deep male resonance
  utterance.rate = 0.88;  // Measured, calm, dignified pacing

  const maleVoice = getDignifiedMaleVoice(langCode);
  if (maleVoice) {
    utterance.voice = maleVoice;
  }

  utterance.onend = () => {
    if (onEnd) onEnd();
  };

  utterance.onerror = (e) => {
    console.error('TTS error:', e);
    if (onError) onError();
  };

  window.speechSynthesis.speak(utterance);
  return true;
}
