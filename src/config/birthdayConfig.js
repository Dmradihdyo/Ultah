/**
 * Central configuration for the Interactive Birthday Experience.
 * Edit values here without touching scene or animation logic.
 */
export const birthdayConfig = {
  // Access PIN (6 digits: 1-6)
  pin: {
    code: "123456",
    length: 6,
    promptText: "Masukkan PIN untuk membuka pintu.",
    errorText: "PIN salah. Coba lagi.",
  },

  // Letter content — currently left empty as requested; fill in whenever ready
  letterContent: {
    title: "",
    body: "",
    senderName: "",
    recipientName: "",
    emptyHint: "",
  },

  // Birthday monitor reveal content
  birthdayDisplay: {
    headline: "HAPPY BIRTHDAY!",
    recipientName: "",
    subMessage: "Semoga hari ini penuh kebahagiaan, kesehatan, dan hal-hal baik yang kamu impikan.",
  },

  // Exact sequence timing (in milliseconds) — do not alter without updating spec
  sequenceTimings: {
    laptopActiveMs: 7000,   // 0.0s -> 7.0s
    monitorDelayMs: 2000,   // starts at 2.0s
    monitorActiveMs: 5000,  // 2.0s -> 7.0s
  },

  // Audio configuration (set useCustomAudio: true after placing MP3 files in ./assets/audio/)
  audio: {
    useCustomAudio: false,
    glitchSrc: "./assets/audio/glitch.mp3",
    birthdaySrc: "./assets/audio/birthday.mp3",
    glitchVolume: 0.28,
    birthdayVolume: 0.55,
    defaultMuted: false,
  },

  // Visual asset paths (set useCustomAssets: true after placing images in ./assets/)
  assets: {
    useCustomAssets: false,
    doorImage: "./assets/door-scene.png",
    deskImage: "./assets/desk-scene.png",
    paperTexture: "./assets/paper-texture.png",
  },
};
