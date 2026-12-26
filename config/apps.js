// config/apps.js
// Rawliet.EN (English edition). Only MNN Learning is live for now; the others are "coming soon".
// SSW Learning Center has no English edition, so it is intentionally not listed here.
// Download buttons are rendered from this file (see components/AppDownloadCard.js).

const MNN_EN_URL = "https://mnn-en.rawliet-app.uk";

const COMING_SOON = {
  status: "coming-soon",
  statusLabel: "Coming Soon",
  version: "",
  size: "",
  platforms: {
    android: { label: "Android", available: false, url: "#" },
    windows: { label: "Windows", available: false, url: "#" },
    ios: { label: "iOS", available: false, url: "#" }
  }
};

export const APPS = {
  mnn: {
    // id is also the Firestore doc id for the public download counter (separate from the Indonesian site).
    id: "mnn-en",
    name: "MNN Learning",
    nameSuffix: "Sora",
    logo: "/icons/logo-mnn.png",
    tagline: "Learn Japanese with Minna no Nihongo, structured from zero to confident.",
    status: "active",
    statusLabel: "Active",
    version: "English edition",
    size: "",
    platforms: {
      // No APK for the English edition: Android installs the web app (PWA) through Chrome.
      android: { label: "Android", available: true, web: true, url: MNN_EN_URL },
      windows: { label: "Windows", available: true, url: MNN_EN_URL },
      ios: { label: "iOS", available: true, url: MNN_EN_URL }
    }
  },
  kana: {
    id: "kana",
    name: "KANA Learning",
    logo: "/icons/logo-kana.png",
    tagline: "Hiragana & katakana practice that builds reading reflexes.",
    ...COMING_SOON
  },
  kanji: {
    id: "kanji",
    name: "Kanji Learning",
    logo: "/icons/logo-kanji.png",
    tagline: "Learn kanji through radicals, stroke order, and real sentences.",
    ...COMING_SOON
  },
  jlpt: {
    id: "jlpt",
    name: "JLPT Simulation",
    logo: "/icons/logo-jlpt.png",
    tagline: "Realistic JLPT practice exams with scoring and explanations.",
    ...COMING_SOON
  },
  n3: {
    id: "n3",
    name: "N3 Learning",
    nameSuffix: "Sora",
    logo: "/icons/logo-n3.png",
    tagline: "JLPT N3 study, chapter by chapter, with a scored mock exam.",
    ...COMING_SOON
  }
};

export const APPS_LIST = Object.values(APPS);
