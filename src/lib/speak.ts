/** Speak Cantonese text via browser TTS (zh-HK when available). */
export function speakCantonese(text: string) {
  if (!('speechSynthesis' in window) || !text.trim()) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'zh-HK'
  u.rate = 0.85
  const voices = window.speechSynthesis.getVoices()
  const hk =
    voices.find((v) => v.lang === 'zh-HK' || v.lang.toLowerCase().startsWith('zh-hk')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('zh-yue')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('yue')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('zh'))
  if (hk) u.voice = hk
  window.speechSynthesis.speak(u)
}
