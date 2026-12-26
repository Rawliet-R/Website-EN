// config/projects.js
// Apps shown in the "Our Apps" section of the homepage.
// "appId" refers to config/apps.js.

export const PROJECTS = [
  {
    appId: "mnn",
    name: "MNN Learning",
    description:
      "A complete Japanese course built around Minna no Nihongo: vocabulary, grammar, kanji, reading practice, and JLPT/JFT exam simulations in one place.",
    status: "active",
    statusLabel: "Active",
    detailUrl: "/#mnn",
    icon: "book",
    accent: true
  },
  {
    appId: "kana",
    name: "KANA Learning",
    description:
      "Hiragana & katakana practice designed to build reading reflexes, not just memorization.",
    status: "coming-soon",
    statusLabel: "Coming Soon",
    detailUrl: "/apk#kana",
    icon: "cards",
    accent: false
  },
  {
    appId: "kanji",
    name: "Kanji Learning",
    description:
      "Learn kanji through radicals, stroke order, and real example sentences, not dry memorization lists.",
    status: "coming-soon",
    statusLabel: "Coming Soon",
    detailUrl: "/apk#kanji",
    icon: "kanji",
    accent: false
  },
  {
    appId: "jlpt",
    name: "JLPT Simulation",
    description:
      "Practice exams that feel like the real JLPT, from N5 to N1, with scoring and explanations.",
    status: "coming-soon",
    statusLabel: "Coming Soon",
    detailUrl: "/apk#jlpt",
    icon: "exam",
    accent: false
  },
  {
    appId: "n3",
    name: "N3 Learning",
    description:
      "Chapter-by-chapter JLPT N3 study: grammar, vocabulary, kanji, practice, and a scored mock exam.",
    status: "coming-soon",
    statusLabel: "Coming Soon",
    detailUrl: "/apk#n3",
    icon: "book",
    accent: false
  }
];
