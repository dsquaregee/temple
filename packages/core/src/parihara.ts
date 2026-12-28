import type { Locale, PariharaKey } from './types';

// The canonical parihara (remedy) purposes, in display order. Temples reference
// these keys in their `parihara` field; the labels below are what we render.
// Mapping + sources: docs/research/parihara.md. These are TRADITIONAL beliefs —
// the `note` disclaimer below is shown with every parihara section.
export const PARIHARA_KEYS: readonly PariharaKey[] = [
  'graha-surya',
  'graha-chandra',
  'graha-angaraka',
  'graha-budha',
  'graha-guru',
  'graha-shukra',
  'graha-shani',
  'graha-rahu',
  'graha-ketu',
  'sarpa-dosha',
  'kala-sarpa-dosha',
  'pitru-dosha',
  'progeny',
  'marriage',
  'health',
  'longevity',
  'curse-relief',
];

// SEO-friendly URL slug for each remedy, used by the /parihara/<slug>/ landing
// pages. Search-aligned (e.g. "rahu-dosha", what people actually search) rather
// than the internal key ("graha-rahu"). A bijection over PARIHARA_KEYS — guarded
// by a test (packages/core/test/parihara.test.ts).
export const PARIHARA_SLUGS: Record<PariharaKey, string> = {
  'graha-surya': 'surya-dosha',
  'graha-chandra': 'chandra-dosha',
  'graha-angaraka': 'angaraka-dosha',
  'graha-budha': 'budha-dosha',
  'graha-guru': 'guru-dosha',
  'graha-shukra': 'shukra-dosha',
  'graha-shani': 'shani-dosha',
  'graha-rahu': 'rahu-dosha',
  'graha-ketu': 'ketu-dosha',
  'sarpa-dosha': 'sarpa-dosha',
  'kala-sarpa-dosha': 'kala-sarpa-dosha',
  'pitru-dosha': 'pitru-dosha',
  progeny: 'progeny',
  marriage: 'marriage',
  health: 'health',
  longevity: 'longevity',
  'curse-relief': 'curse-relief',
};

const PARIHARA_KEY_BY_SLUG: Record<string, PariharaKey> = Object.fromEntries(
  (Object.entries(PARIHARA_SLUGS) as [PariharaKey, string][]).map(([key, slug]) => [slug, key]),
);

/** The URL slug for a remedy key (e.g. 'graha-rahu' → 'rahu-dosha'). */
export function pariharaSlug(key: PariharaKey): string {
  return PARIHARA_SLUGS[key];
}

/** The remedy key for a URL slug, or undefined if the slug is unknown. */
export function pariharaKeyForSlug(slug: string): PariharaKey | undefined {
  return PARIHARA_KEY_BY_SLUG[slug];
}

export interface PariharaStrings {
  /** Section heading. */
  heading: string;
  /** Lead-in shown before the chips (devotee-direct). */
  intro: string;
  /** Disclaimer: these are traditional beliefs, associations vary by source. */
  note: string;
  /** Localized label for each purpose key. */
  purposes: Record<PariharaKey, string>;
}

// AI-drafted labels; standard pan-Indic/Sanskrit terms transliterated per script.
// A native-speaker pass can refine them post-launch (consistent with the catalog's
// translation policy). en is the source of truth.
export const PARIHARA_LABELS: Record<Locale, PariharaStrings> = {
  en: {
    heading: 'Parihara',
    intro: 'Traditionally visited for relief from',
    note: 'A parihara (remedy) sthalam by tradition — devotees seek this temple for these concerns. These are traditional beliefs, and associations vary by source.',
    purposes: {
      'graha-surya': 'Sun (Surya) dosha',
      'graha-chandra': 'Moon (Chandra) dosha',
      'graha-angaraka': 'Mars (Angaraka) dosha',
      'graha-budha': 'Mercury (Budha) dosha',
      'graha-guru': 'Jupiter (Guru) dosha',
      'graha-shukra': 'Venus (Shukra) dosha',
      'graha-shani': 'Saturn (Shani) · Sade Sati',
      'graha-rahu': 'Rahu dosha',
      'graha-ketu': 'Ketu dosha',
      'sarpa-dosha': 'Sarpa (Naga) dosha',
      'kala-sarpa-dosha': 'Kala Sarpa dosha',
      'pitru-dosha': 'Pitru dosha (ancestral)',
      progeny: 'Childlessness / progeny',
      marriage: 'Marriage delays',
      health: 'Illness & health',
      longevity: 'Longevity / untimely death',
      'curse-relief': 'Relief from curses (sabam)',
    },
  },
  ta: {
    heading: 'பரிகாரம்',
    intro: 'பரிகாரம் தேடி வழிபடப்படுவது',
    note: 'மரபுப்படி இத்தலம் பரிகார ஸ்தலமாகக் கருதப்படுகிறது; பக்தர்கள் இக்குறைகளுக்குப் பரிகாரம் தேடி வருகின்றனர். இவை மரபு நம்பிக்கைகள்; ஆதாரத்துக்கு ஏற்ப மாறுபடும்.',
    purposes: {
      'graha-surya': 'சூரிய தோஷம்',
      'graha-chandra': 'சந்திர தோஷம்',
      'graha-angaraka': 'செவ்வாய் (அங்காரக) தோஷம்',
      'graha-budha': 'புதன் தோஷம்',
      'graha-guru': 'குரு தோஷம்',
      'graha-shukra': 'சுக்கிர தோஷம்',
      'graha-shani': 'சனி · ஏழரை சனி',
      'graha-rahu': 'ராகு தோஷம்',
      'graha-ketu': 'கேது தோஷம்',
      'sarpa-dosha': 'சர்ப (நாக) தோஷம்',
      'kala-sarpa-dosha': 'கால சர்ப தோஷம்',
      'pitru-dosha': 'பித்ரு தோஷம் (மூதாதையர்)',
      progeny: 'குழந்தை பாக்கியம்',
      marriage: 'திருமணத் தடை',
      health: 'நோய் / ஆரோக்கியம்',
      longevity: 'ஆயுள் / அகால மரணம்',
      'curse-relief': 'சாப விமோசனம்',
    },
  },
  te: {
    heading: 'పరిహారం',
    intro: 'పరిహారం కోసం దర్శించబడే స్థలం',
    note: 'సంప్రదాయంగా ఈ ఆలయం పరిహార స్థలంగా భావిస్తారు; భక్తులు ఈ సమస్యలకు పరిహారం కోరి వస్తారు. ఇవి సంప్రదాయ నమ్మకాలు; ఆధారాన్ని బట్టి మారవచ్చు.',
    purposes: {
      'graha-surya': 'సూర్య దోషం',
      'graha-chandra': 'చంద్ర దోషం',
      'graha-angaraka': 'కుజ (అంగారక) దోషం',
      'graha-budha': 'బుధ దోషం',
      'graha-guru': 'గురు దోషం',
      'graha-shukra': 'శుక్ర దోషం',
      'graha-shani': 'శని · ఏలినాటి శని',
      'graha-rahu': 'రాహు దోషం',
      'graha-ketu': 'కేతు దోషం',
      'sarpa-dosha': 'సర్ప (నాగ) దోషం',
      'kala-sarpa-dosha': 'కాల సర్ప దోషం',
      'pitru-dosha': 'పితృ దోషం (పూర్వీకులు)',
      progeny: 'సంతాన ప్రాప్తి',
      marriage: 'వివాహ అడ్డంకులు',
      health: 'అనారోగ్యం / ఆరోగ్యం',
      longevity: 'ఆయుష్షు / అకాల మృత్యువు',
      'curse-relief': 'శాప విమోచనం',
    },
  },
  kn: {
    heading: 'ಪರಿಹಾರ',
    intro: 'ಪರಿಹಾರಕ್ಕಾಗಿ ದರ್ಶಿಸುವ ಸ್ಥಳ',
    note: 'ಸಂಪ್ರದಾಯದಂತೆ ಈ ದೇವಾಲಯವನ್ನು ಪರಿಹಾರ ಸ್ಥಳವೆಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ; ಭಕ್ತರು ಈ ಸಮಸ್ಯೆಗಳಿಗೆ ಪರಿಹಾರ ಬಯಸಿ ಬರುತ್ತಾರೆ. ಇವು ಸಾಂಪ್ರದಾಯಿಕ ನಂಬಿಕೆಗಳು; ಆಕರವನ್ನು ಅವಲಂಬಿಸಿ ಬದಲಾಗುತ್ತವೆ.',
    purposes: {
      'graha-surya': 'ಸೂರ್ಯ ದೋಷ',
      'graha-chandra': 'ಚಂದ್ರ ದೋಷ',
      'graha-angaraka': 'ಕುಜ (ಅಂಗಾರಕ) ದೋಷ',
      'graha-budha': 'ಬುಧ ದೋಷ',
      'graha-guru': 'ಗುರು ದೋಷ',
      'graha-shukra': 'ಶುಕ್ರ ದೋಷ',
      'graha-shani': 'ಶನಿ · ಏಳೂವರೆ ಶನಿ',
      'graha-rahu': 'ರಾಹು ದೋಷ',
      'graha-ketu': 'ಕೇತು ದೋಷ',
      'sarpa-dosha': 'ಸರ್ಪ (ನಾಗ) ದೋಷ',
      'kala-sarpa-dosha': 'ಕಾಲ ಸರ್ಪ ದೋಷ',
      'pitru-dosha': 'ಪಿತೃ ದೋಷ (ಪೂರ್ವಜರು)',
      progeny: 'ಸಂತಾನ ಪ್ರಾಪ್ತಿ',
      marriage: 'ವಿವಾಹ ವಿಳಂಬ',
      health: 'ಅನಾರೋಗ್ಯ / ಆರೋಗ್ಯ',
      longevity: 'ಆಯುಷ್ಯ / ಅಕಾಲ ಮೃತ್ಯು',
      'curse-relief': 'ಶಾಪ ವಿಮೋಚನೆ',
    },
  },
  ml: {
    heading: 'പരിഹാരം',
    intro: 'പരിഹാരത്തിനായി ദർശിക്കുന്ന സ്ഥലം',
    note: 'പാരമ്പര്യപ്രകാരം ഈ ക്ഷേത്രം ഒരു പരിഹാര സ്ഥലമായി കണക്കാക്കപ്പെടുന്നു; ഭക്തർ ഈ വിഷമതകൾക്ക് പരിഹാരം തേടി എത്തുന്നു. ഇവ പാരമ്പര്യ വിശ്വാസങ്ങളാണ്; ഉറവിടം അനുസരിച്ച് വ്യത്യാസപ്പെടാം.',
    purposes: {
      'graha-surya': 'സൂര്യ ദോഷം',
      'graha-chandra': 'ചന്ദ്ര ദോഷം',
      'graha-angaraka': 'ചൊവ്വ (അംഗാരക) ദോഷം',
      'graha-budha': 'ബുധ ദോഷം',
      'graha-guru': 'ഗുരു ദോഷം',
      'graha-shukra': 'ശുക്ര ദോഷം',
      'graha-shani': 'ശനി · ഏഴരശ്ശനി',
      'graha-rahu': 'രാഹു ദോഷം',
      'graha-ketu': 'കേതു ദോഷം',
      'sarpa-dosha': 'സർപ്പ (നാഗ) ദോഷം',
      'kala-sarpa-dosha': 'കാല സർപ്പ ദോഷം',
      'pitru-dosha': 'പിതൃ ദോഷം (പൂർവികർ)',
      progeny: 'സന്താന ഭാഗ്യം',
      marriage: 'വിവാഹ തടസ്സം',
      health: 'രോഗം / ആരോഗ്യം',
      longevity: 'ആയുസ്സ് / അകാല മൃത്യു',
      'curse-relief': 'ശാപ മോക്ഷം',
    },
  },
  hi: {
    heading: 'परिहार',
    intro: 'परिहार हेतु जहाँ दर्शन किया जाता है',
    note: 'परंपरा के अनुसार यह मंदिर परिहार स्थल माना जाता है; भक्त इन समस्याओं के निवारण हेतु यहाँ आते हैं। ये पारंपरिक मान्यताएँ हैं और स्रोत के अनुसार भिन्न हो सकती हैं।',
    purposes: {
      'graha-surya': 'सूर्य दोष',
      'graha-chandra': 'चंद्र दोष',
      'graha-angaraka': 'मंगल (अंगारक) दोष',
      'graha-budha': 'बुध दोष',
      'graha-guru': 'गुरु दोष',
      'graha-shukra': 'शुक्र दोष',
      'graha-shani': 'शनि · साढ़ेसाती',
      'graha-rahu': 'राहु दोष',
      'graha-ketu': 'केतु दोष',
      'sarpa-dosha': 'सर्प (नाग) दोष',
      'kala-sarpa-dosha': 'काल सर्प दोष',
      'pitru-dosha': 'पितृ दोष (पूर्वज)',
      progeny: 'संतान प्राप्ति',
      marriage: 'विवाह में विलंब',
      health: 'रोग / स्वास्थ्य',
      longevity: 'आयु / अकाल मृत्यु',
      'curse-relief': 'शाप निवारण',
    },
  },
  bn: {
    heading: 'পরিহার',
    intro: 'পরিহারের জন্য যেখানে দর্শন করা হয়',
    note: 'ঐতিহ্য অনুসারে এই মন্দিরটি একটি পরিহার স্থল হিসেবে বিবেচিত হয়; ভক্তরা এই সমস্যাগুলির নিরসনের জন্য এখানে আসেন। এগুলি ঐতিহ্যগত বিশ্বাস এবং সূত্র অনুযায়ী ভিন্ন হতে পারে।',
    purposes: {
      'graha-surya': 'সূর্য দোষ',
      'graha-chandra': 'চন্দ্র দোষ',
      'graha-angaraka': 'মঙ্গল (অঙ্গারক) দোষ',
      'graha-budha': 'বুধ দোষ',
      'graha-guru': 'বৃহস্পতি (গুরু) দোষ',
      'graha-shukra': 'শুক্র দোষ',
      'graha-shani': 'শনি · সাড়ে সাতি',
      'graha-rahu': 'রাহু দোষ',
      'graha-ketu': 'কেতু দোষ',
      'sarpa-dosha': 'সর্প (নাগ) দোষ',
      'kala-sarpa-dosha': 'কাল সর্প দোষ',
      'pitru-dosha': 'পিতৃ দোষ (পূর্বপুরুষ)',
      progeny: 'সন্তান লাভ',
      marriage: 'বিবাহে বিলম্ব',
      health: 'রোগ / স্বাস্থ্য',
      longevity: 'আয়ু / অকাল মৃত্যু',
      'curse-relief': 'শাপমুক্তি',
    },
  },
  mr: {
    heading: 'परिहार',
    intro: 'परिहारासाठी जेथे दर्शन घेतले जाते',
    note: 'परंपरेनुसार हे मंदिर परिहार स्थळ मानले जाते; भक्त या अडचणींच्या निवारणासाठी येथे येतात. या पारंपरिक श्रद्धा आहेत आणि स्रोतानुसार भिन्न असू शकतात.',
    purposes: {
      'graha-surya': 'सूर्य दोष',
      'graha-chandra': 'चंद्र दोष',
      'graha-angaraka': 'मंगळ (अंगारक) दोष',
      'graha-budha': 'बुध दोष',
      'graha-guru': 'गुरु दोष',
      'graha-shukra': 'शुक्र दोष',
      'graha-shani': 'शनि · साडेसाती',
      'graha-rahu': 'राहू दोष',
      'graha-ketu': 'केतू दोष',
      'sarpa-dosha': 'सर्प (नाग) दोष',
      'kala-sarpa-dosha': 'काल सर्प दोष',
      'pitru-dosha': 'पितृ दोष (पूर्वज)',
      progeny: 'संतती प्राप्ती',
      marriage: 'विवाहातील विलंब',
      health: 'आजार / आरोग्य',
      longevity: 'आयुष्य / अकाली मृत्यू',
      'curse-relief': 'शाप निवारण',
    },
  },
  or: {
    heading: 'ପରିହାର',
    intro: 'ପରିହାର ପାଇଁ ଯେଉଁଠି ଦର୍ଶନ କରାଯାଏ',
    note: 'ପରମ୍ପରା ଅନୁସାରେ ଏହି ମନ୍ଦିରକୁ ଏକ ପରିହାର ସ୍ଥଳ ଭାବେ ବିବେଚନା କରାଯାଏ; ଭକ୍ତମାନେ ଏହି ସମସ୍ୟାଗୁଡ଼ିକର ନିରାକରଣ ପାଇଁ ଆସନ୍ତି। ଏଗୁଡ଼ିକ ପାରମ୍ପରିକ ବିଶ୍ୱାସ ଏବଂ ଉତ୍ସ ଅନୁସାରେ ଭିନ୍ନ ହୋଇପାରେ।',
    purposes: {
      'graha-surya': 'ସୂର୍ଯ୍ୟ ଦୋଷ',
      'graha-chandra': 'ଚନ୍ଦ୍ର ଦୋଷ',
      'graha-angaraka': 'ମଙ୍ଗଳ (ଅଙ୍ଗାରକ) ଦୋଷ',
      'graha-budha': 'ବୁଧ ଦୋଷ',
      'graha-guru': 'ଗୁରୁ ଦୋଷ',
      'graha-shukra': 'ଶୁକ୍ର ଦୋଷ',
      'graha-shani': 'ଶନି · ସାଢେସାତି',
      'graha-rahu': 'ରାହୁ ଦୋଷ',
      'graha-ketu': 'କେତୁ ଦୋଷ',
      'sarpa-dosha': 'ସର୍ପ (ନାଗ) ଦୋଷ',
      'kala-sarpa-dosha': 'କାଳ ସର୍ପ ଦୋଷ',
      'pitru-dosha': 'ପିତୃ ଦୋଷ (ପୂର୍ବପୁରୁଷ)',
      progeny: 'ସନ୍ତାନ ପ୍ରାପ୍ତି',
      marriage: 'ବିବାହ ବିଳମ୍ବ',
      health: 'ରୋଗ / ସ୍ୱାସ୍ଥ୍ୟ',
      longevity: 'ଆୟୁଷ / ଅକାଳ ମୃତ୍ୟୁ',
      'curse-relief': 'ଶାପ ମୁକ୍ତି',
    },
  },
  zh: {
    heading: '禳解（帕里哈拉）',
    intro: '传统上为求禳解而朝拜',
    note: '按传统，此庙被视为一处禳解圣地；信众为化解这些困扰而来。这些均为传统信仰，其关联因来源而异。',
    purposes: {
      'graha-surya': '太阳（苏利耶）星煞',
      'graha-chandra': '月亮（旃陀罗）星煞',
      'graha-angaraka': '火星（曼伽罗）星煞',
      'graha-budha': '水星（部陀）星煞',
      'graha-guru': '木星（古鲁）星煞',
      'graha-shukra': '金星（舒羯罗）星煞',
      'graha-shani': '土星（沙尼）· 七年半土星期',
      'graha-rahu': '罗睺星煞',
      'graha-ketu': '计都星煞',
      'sarpa-dosha': '蛇神（那伽）星煞',
      'kala-sarpa-dosha': '卡拉萨尔帕星煞',
      'pitru-dosha': '祖先（毗陀罗）星煞',
      progeny: '求子 / 子嗣',
      marriage: '婚姻迟缓',
      health: '疾病与健康',
      longevity: '寿命 / 夭折',
      'curse-relief': '消除诅咒（萨帕姆）',
    },
  },
};
