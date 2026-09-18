/**
 * Text-to-Speech audio announcement helper for Mandi token queues
 */
export function announceTokenSpeech(announcement, lang = 'mr') {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;

  try {
    window.speechSynthesis.cancel(); // cancel previous speech

    const textToSpeak = lang === 'mr' 
      ? (announcement.text_mr || announcement.text_en)
      : lang === 'hi'
      ? (announcement.text_hi || announcement.text_en)
      : announcement.text_en;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 0.9;
    utterance.pitch = 1.0;

    // Pick appropriate voice if available
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => (lang === 'mr' || lang === 'hi') ? v.lang.includes('hi') || v.lang.includes('mr') : v.lang.includes('en'));
    if (voice) {
      utterance.voice = voice;
    }

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn('Speech synthesis not supported or blocked:', err);
  }
}
