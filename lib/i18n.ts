export type LanguageCode = "en" | "hi" | "bho" | "mai" | "mag";

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", nativeName: "English", englishName: "English" },
  { code: "hi", nativeName: "हिन्दी", englishName: "Hindi" },
  { code: "bho", nativeName: "भोजपुरी", englishName: "Bhojpuri" },
  { code: "mai", nativeName: "मैथिली", englishName: "Maithili" },
  { code: "mag", nativeName: "मगही", englishName: "Magahi" },
];

export interface TranslationStrings {
  languageLabel: string;
  largeText: string;
  largeTextOn: string;
  offlineBanner: string;
  nav: {
    home: string;
    check: string;
    howItWorks: string;
    faq: string;
    about: string;
  };
  home: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  check: {
    heading: string;
    intro: string;
    q1Crop: string;
    paddy: string;
    wheat: string;
    q2District: string;
    selectDistrict: string;
    districtNote: string;
    q3Wetness: string;
    wetness: {
      dryTitle: string;
      dryDesc: string;
      slightlyDampTitle: string;
      slightlyDampDesc: string;
      wetTitle: string;
      wetDesc: string;
    };
    q4SunDrying: string;
    sunNotYet: string;
    sun1to2: string;
    sun3plus: string;
    q5Moisture: string;
    moisturePlaceholder: string;
    q6Registered: string;
    yes: string;
    no: string;
    notSure: string;
    optionalToggle: string;
    loanAmount: string;
    loanDueInDays: string;
    traderPrice: string;
    quantity: string;
    submit: string;
    checking: string;
    actionTitles: {
      GO_TO_PACS_NOW: string;
      DRY_THEN_PACS: string;
      SELL_TO_TRADER: string;
    };
    stepsHeading: string;
    checklistHeading: string;
    questionsHeading: string;
    questionsNote: string;
    regStepTitle: string;
    regStepWhy: string;
    regStepAsk: string;
    unverifiedBadge: string;
    copySummary: string;
    copied: string;
    share: string;
    showMyNumbers: string;
    disclaimer: string;
    weatherLastUpdated: string;
    aiNotePrefix: string;
    helperToggle: string;
    helperNameLabel: string;
    helperNamePlaceholder: string;
    helperPrivacyNote: string;
    checkAnotherFarmer: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationStrings> = {
  en: {
    languageLabel: "Language",
    largeText: "Large Text",
    largeTextOn: "Text: Large (On)",
    offlineBanner:
      "You are offline. You can still run checks using saved rules and last saved weather.",
    nav: {
      home: "Home",
      check: "Check Grain",
      howItWorks: "How It Works",
      faq: "FAQ",
      about: "About",
    },
    home: {
      badge: "Bihar Paddy & Wheat Harvest Helper",
      title: "What should I do with my harvest right now?",
      subtitle:
        "Answer 6 quick questions to see whether to dry your grain, take it to your PACS centre now, or sell locally.",
      ctaPrimary: "Check My Grain Now",
      ctaSecondary: "How It Works",
    },
    check: {
      heading: "Check your harvest readiness",
      intro:
        "This tool gives a quick estimate based on your grain wetness, PACS registration, and local rain forecast.",
      q1Crop: "1. Which crop did you harvest?",
      paddy: "Paddy (Dhan)",
      wheat: "Wheat (Gehun)",
      q2District: "2. Select your Bihar district",
      selectDistrict: "-- Choose your district --",
      districtNote: "Uses approximate district coordinates for 7-day rain forecast.",
      q3Wetness: "3. How wet does the grain feel?",
      wetness: {
        dryTitle: "Dry",
        dryDesc: "Feels dry and hard. Cracks cleanly when bitten.",
        slightlyDampTitle: "Slightly damp",
        slightlyDampDesc: "Feels cool or slightly soft. Needs a little sun.",
        wetTitle: "Wet",
        wetDesc: "Feels wet, sticky, or freshly rained on.",
      },
      q4SunDrying: "4. Has your grain been drying in the sun?",
      sunNotYet: "Not yet",
      sun1to2: "1-2 days",
      sun3plus: "3+ days",
      q5Moisture: "5. Moisture meter reading % (optional)",
      moisturePlaceholder: "e.g. 17.5",
      q6Registered: "6. Are you registered with your PACS?",
      yes: "Yes",
      no: "No",
      notSure: "Not sure",
      optionalToggle: "Optional: Loan due date & trader price",
      loanAmount: "Loan amount due (₹)",
      loanDueInDays: "Loan due in how many days?",
      traderPrice: "Trader's offered price (₹ / quintal)",
      quantity: "Grain quantity (quintals)",
      submit: "Get My Action",
      checking: "Checking weather & rules...",
      actionTitles: {
        GO_TO_PACS_NOW: "GO TO PACS NOW",
        DRY_THEN_PACS: "DRY FIRST, THEN PACS",
        SELL_TO_TRADER: "CONSIDER SELLING TO TRADER",
      },
      stepsHeading: "Your next steps",
      checklistHeading: "Documents to check",
      questionsHeading: "Questions to ask your PACS",
      questionsNote: "Generic questions, not official rules. Tick each one as you ask.",
      regStepTitle: "Step 1: Check your PACS registration.",
      regStepWhy: "PACS can buy only from registered farmers.",
      regStepAsk: "Ask your PACS office how and until when you can register this season.",
      unverifiedBadge: "unverified",
      copySummary: "Copy summary",
      copied: "Copied",
      share: "Share",
      showMyNumbers: "Show my numbers",
      disclaimer:
        "PACS-Ready helps you plan. It is not an official tool. The PACS centre's own meter and office make the final decision on moisture, rates and documents. Please confirm with your local PACS office before you travel.",
      weatherLastUpdated: "Weather last updated",
      aiNotePrefix: "Summary note:",
      helperToggle: "I am helping a farmer",
      helperNameLabel: "Farmer name or nickname (optional)",
      helperNamePlaceholder: "e.g. Ramesh ji",
      helperPrivacyNote:
        "Nothing is saved: no names, no results, and no server logging. Everything stays in your browser only.",
      checkAnotherFarmer: "Check another farmer",
    },
  },
  hi: {
    languageLabel: "भाषा",
    largeText: "बड़ा अक्षर",
    largeTextOn: "अक्षर: बड़ा (चालू)",
    offlineBanner:
      "आप ऑफलाइन हैं। आप सहेजे गए नियमों और पिछले मौसम डेटा से अभी भी जांच कर सकते हैं।",
    nav: {
      home: "होम",
      check: "अनाज जांचें",
      howItWorks: "कैसे काम करता है",
      faq: "सवाल-जवाब",
      about: "जानकारी",
    },
    home: {
      badge: "बिहार धान और गेहूं कटाई सहायक",
      title: "अभी मुझे अपनी फसल के साथ क्या करना चाहिए?",
      subtitle:
        "6 आसान सवालों के जवाब दें और जानें कि अनाज सुखाएं, अभी पैक्स (PACS) ले जाएं, या स्थानीय व्यापारी को बेचें।",
      ctaPrimary: "अभी अनाज जांचें",
      ctaSecondary: "कैसे काम करता है",
    },
    check: {
      heading: "अपनी फसल की तैयारी जांचें",
      intro:
        "यह टूल आपके अनाज की नमी, पैक्स पंजीकरण और स्थानीय बारिश के अनुमान के आधार पर सलाह देता है।",
      q1Crop: "1. आपने कौन सी फसल काटी है?",
      paddy: "धान",
      wheat: "गेहूं",
      q2District: "2. अपना बिहार जिला चुनें",
      selectDistrict: "-- अपना जिला चुनें --",
      districtNote: "7 दिनों के बारिश पूर्वानुमान के लिए जिले के अनुमानित स्थान का उपयोग होता है।",
      q3Wetness: "3. अनाज छूने में कैसा लग रहा है?",
      wetness: {
        dryTitle: "सूखा",
        dryDesc: "सूखा और कड़ा लगता है। दांत से काटने पर साफ टूटता है।",
        slightlyDampTitle: "हल्का नम",
        slightlyDampDesc: "ठंडा या हल्का नरम लगता है। थोड़ी धूप चाहिए।",
        wetTitle: "गीला",
        wetDesc: "गीला, चिपचिपा या बारिश में भीगा हुआ लगता है।",
      },
      q4SunDrying: "4. क्या आपका अनाज धूप में सूख रहा है?",
      sunNotYet: "अभी नहीं",
      sun1to2: "1-2 दिन",
      sun3plus: "3+ दिन",
      q5Moisture: "5. नमी मीटर की रीडिंग % (वैकल्पिक)",
      moisturePlaceholder: "जैसे 17.5",
      q6Registered: "6. क्या आप पैक्स (PACS) में पंजीकृत हैं?",
      yes: "हाँ",
      no: "नहीं",
      notSure: "पक्का नहीं",
      optionalToggle: "वैकल्पिक: कर्ज की तारीख और व्यापारी का भाव",
      loanAmount: "बाकी कर्ज की राशि (₹)",
      loanDueInDays: "कर्ज कितने दिनों में चुकाना है?",
      traderPrice: "व्यापारी द्वारा दिया गया भाव (₹ / क्विंटल)",
      quantity: "अनाज की मात्रा (क्विंटल)",
      submit: "सलाह देखें",
      checking: "मौसम और नियम जांच रहे हैं...",
      actionTitles: {
        GO_TO_PACS_NOW: "अभी पैक्स (PACS) जाएं",
        DRY_THEN_PACS: "पहले सुखाएं, फिर पैक्स जाएं",
        SELL_TO_TRADER: "व्यापारी को बेचने पर विचार करें",
      },
      stepsHeading: "आपके अगले कदम",
      checklistHeading: "जांचने के लिए कागजात",
      questionsHeading: "पैक्स से पूछने वाले सवाल",
      questionsNote: "सामान्य सवाल, सरकारी नियम नहीं। पूछने के बाद टिक करें।",
      regStepTitle: "कदम 1: अपना पैक्स पंजीकरण जांचें।",
      regStepWhy: "पैक्स केवल पंजीकृत किसानों से ही खरीद सकता है।",
      regStepAsk: "अपने पैक्स कार्यालय से पूछें कि इस सीजन में पंजीकरण कैसे और कब तक हो सकता है।",
      unverifiedBadge: "असत्यापित",
      copySummary: "सारांश कॉपी करें",
      copied: "कॉपी हो गया",
      share: "शेयर करें",
      showMyNumbers: "मेरे नंबर दिखाएं",
      disclaimer:
        "PACS-Ready योजना बनाने में मदद करता है। यह आधिकारिक टूल नहीं है। नमी, दरों और कागजात पर अंतिम निर्णय पैक्स केंद्र का अपना मीटर और कार्यालय ही लेता है। यात्रा से पहले कृपया अपने स्थानीय पैक्स कार्यालय से पुष्टि करें।",
      weatherLastUpdated: "मौसम अंतिम अपडेट",
      aiNotePrefix: "सारांश नोट:",
      helperToggle: "मैं किसी किसान की मदद कर रहा हूँ",
      helperNameLabel: "किसान का नाम या उपनाम (वैकल्पिक)",
      helperNamePlaceholder: "जैसे रमेश जी",
      helperPrivacyNote:
        "कुछ भी सेव नहीं होता: न नाम, न नतीजे, न सर्वर लॉग। सब कुछ केवल आपके ब्राउज़र में रहता है।",
      checkAnotherFarmer: "दूसरे किसान की जांच करें",
    },
  },
  bho: {
    languageLabel: "भासा",
    largeText: "बड़ अक्षर",
    largeTextOn: "अक्षर: बड़ (चालू)",
    offlineBanner:
      "रउआ ऑफलाइन बानी। बाकिर सेव कइल नियम आ पिछला मौसम से अभीओ जांच कर सकीला।",
    nav: {
      home: "घर",
      check: "अनाज जांचीं",
      howItWorks: "कइसे काम करेला",
      faq: "सवाल-जवाब",
      about: "जानकारी",
    },
    home: {
      badge: "बिहार धान आ गेहूं कटनी मददगार",
      title: "अभी हमरा आपन फसल के का करे के चाहीं?",
      subtitle:
        "6 गो आसान सवाल के जवाब दीं आ जानीं कि अनाज सुखाईं, अभी पैक्स (PACS) ले जाईं, भा व्यापारी के बेचीं।",
      ctaPrimary: "अभी अनाज जांचीं",
      ctaSecondary: "कइसे काम करेला",
    },
    check: {
      heading: "आपन फसल के तइयारी जांचीं",
      intro:
        "ई टूल रउआ अनाज के नमी, पैक्स रजिस्ट्रेशन आ स्थानीय बरखा के हिसाब से अनुमानित सलाह देला।",
      q1Crop: "1. रउआ कवन फसल कटले बानी?",
      paddy: "धान",
      wheat: "गेहूं",
      q2District: "2. बिहार के आपन जिला चुनीं",
      selectDistrict: "-- आपन जिला चुनीं --",
      districtNote: "7 दिन के बरखा अनुमान खातिर जिला के मोटा-मोटी जगह इस्तेमाल होला।",
      q3Wetness: "3. अनाज छुए में कइसन लागत बा?",
      wetness: {
        dryTitle: "सूखल",
        dryDesc: "सूखल आ कड़ा लागत बा। दांत से कटला पर साफ टूटेला।",
        slightlyDampTitle: "हल्का नम",
        slightlyDampDesc: "ठंडा भा हल्का नरम लागत बा। तनी धूप चाहीं।",
        wetTitle: "भींजल / गीला",
        wetDesc: "गीला, चिपचिपा भा बरखा में भींजल लागत बा।",
      },
      q4SunDrying: "4. का रउआ अनाज धूप में सूखत बा?",
      sunNotYet: "अभी ना",
      sun1to2: "1-2 दिन",
      sun3plus: "3+ दिन",
      q5Moisture: "5. नमी मीटर रीडिंग % (मन होखे त)",
      moisturePlaceholder: "जइसे 17.5",
      q6Registered: "6. का रउआ पैक्स (PACS) में नाम लिखवले बानी?",
      yes: "हँ",
      no: "ना",
      notSure: "पक्का नइखे",
      optionalToggle: "जरूरी होखे त: करजा के दिन आ व्यापारी के दाम",
      loanAmount: "बाकी करजा (₹)",
      loanDueInDays: "करजा केतना दिन में देवे के बा?",
      traderPrice: "व्यापारी के दाम (₹ / क्विंटल)",
      quantity: "अनाज केतना बा (क्विंटल)",
      submit: "सलाह देखीं",
      checking: "मौसम आ नियम देखल जा ता...",
      actionTitles: {
        GO_TO_PACS_NOW: "अभी पैक्स (PACS) जाईं",
        DRY_THEN_PACS: "पहिले सुखाईं, तब पैक्स जाईं",
        SELL_TO_TRADER: "व्यापारी के बेचे पर सोचीं",
      },
      stepsHeading: "आगे के कदम",
      checklistHeading: "कागजात जांचीं",
      questionsHeading: "पैक्स से पूछे वाला सवाल",
      questionsNote: "सामान्य सवाल ह, सरकारी नियम ना। पूछला पर टिक करीं।",
      regStepTitle: "कदम 1: आपन पैक्स रजिस्ट्रेशन जांचीं।",
      regStepWhy: "पैक्स खाली रजिस्टर किसानन से ही खरीदेला।",
      regStepAsk: "आपन पैक्स ऑफिस से पूछीं कि एह सीजन में रजिस्ट्रेशन कइसे आ कब तक हो सकेला।",
      unverifiedBadge: "असत्यापित",
      copySummary: "सारांश कॉपी करीं",
      copied: "कॉपी हो गइल",
      share: "शेयर करीं",
      showMyNumbers: "हमर हिसाब देखाईं",
      disclaimer:
        "PACS-Ready योजना बनावे में मदद करेला। ई आधिकारिक टूल नइखे। नमी, दाम आ कागजात पर आखिरी फैसला पैक्स केंद्र के मीटर आ ऑफिस ही करेला। जाए से पहिले स्थानीय पैक्स ऑफिस से पता जरूर करीं।",
      weatherLastUpdated: "मौसम आखिरी अपडेट",
      aiNotePrefix: "सारांश नोट:",
      helperToggle: "हम कवनो किसान के मदद करत बानी",
      helperNameLabel: "किसान के नाम (मन होखे त)",
      helperNamePlaceholder: "जइसे रमेश जी",
      helperPrivacyNote:
        "कुछुओ सेव ना होला: ना नाम, ना नतीजा, ना सर्वर लॉग। सब खाली रउआ ब्राउज़र में रहेला।",
      checkAnotherFarmer: "दोसर किसान के जांचीं",
    },
  },
  mai: {
    languageLabel: "भाषा",
    largeText: "पैघ अक्षर",
    largeTextOn: "अक्षर: पैघ (चालू)",
    offlineBanner:
      "अहाँ ऑफलाइन छी। मुदा सहेजल नियम आ पिछला मौसम सँ एखनो जाँच कए सकैत छी।",
    nav: {
      home: "घर",
      check: "अनाज जाँचू",
      howItWorks: "कोना काज करैत अछि",
      faq: "प्रश्न-उत्तर",
      about: "जानकारी",
    },
    home: {
      badge: "बिहार धान आ गहूम कटनी सहायक",
      title: "एखन हमरा अपन फसलक संग की करबाक चाही?",
      subtitle:
        "6 टा आसान प्रश्नक उत्तर दिअ आ जानू जे अनाज सुखाबी, एखन पैक्स (PACS) लए जाई, वा स्थानीय व्यापारी केँ बेची।",
      ctaPrimary: "एखन अनाज जाँचू",
      ctaSecondary: "कोना काज करैत अछि",
    },
    check: {
      heading: "अपन फसलक तैयारी जाँचू",
      intro:
        "ई टूल अहाँक अनाजक नमी, पैक्स पंजीकरण आ स्थानीय वर्षाक अनुमान केर आधार पर सलाह दैत अछि।",
      q1Crop: "1. अहाँ कोन फसल कटलहुँ अछि?",
      paddy: "धान",
      wheat: "गहूम",
      q2District: "2. अपन बिहार जिला चुनू",
      selectDistrict: "-- अपन जिला चुनू --",
      districtNote: "7 दिनक वर्षा अनुमान लेल जिलाक अनुमानित स्थान उपयोग होइत अछि।",
      q3Wetness: "3. अनाज छूबि कए केहन लागि रहल अछि?",
      wetness: {
        dryTitle: "सुखाएल",
        dryDesc: "सुखाएल आ कड़ा अछि। दाँत सँ कटला पर साफ टूटैत अछि।",
        slightlyDampTitle: "हल्का नम",
        slightlyDampDesc: "ठंडा वा हल्का नरम अछि। तनी रौद चाही।",
        wetTitle: "भीजल / गीला",
        wetDesc: "भीजल, चिपचिपा वा वर्षा मे भीजल अछि।",
      },
      q4SunDrying: "4. की अहाँक अनाज रौद मे सुखा रहल अछि?",
      sunNotYet: "एखन नहि",
      sun1to2: "1-2 दिन",
      sun3plus: "3+ दिन",
      q5Moisture: "5. नमी मीटर रीडिंग % (वैकल्पिक)",
      moisturePlaceholder: "जेना 17.5",
      q6Registered: "6. की अहाँ पैक्स (PACS) मे पंजीकृत छी?",
      yes: "हँ",
      no: "नहि",
      notSure: "पक्का नहि",
      optionalToggle: "वैकल्पिक: कर्जक दिन आ व्यापारीक दाम",
      loanAmount: "बाकी कर्ज (₹)",
      loanDueInDays: "कर्ज कतेक दिन मे देबाक अछि?",
      traderPrice: "व्यापारीक दाम (₹ / क्विंटल)",
      quantity: "अनाजक मात्रा (क्विंटल)",
      submit: "सलाह देखू",
      checking: "मौसम आ नियम जाँचल जा रहल अछि...",
      actionTitles: {
        GO_TO_PACS_NOW: "एखन पैक्स (PACS) जाऊ",
        DRY_THEN_PACS: "पहिने सुखाऊ, तखन पैक्स जाऊ",
        SELL_TO_TRADER: "व्यापारी केँ बेचबा पर विचार करू",
      },
      stepsHeading: "आगूक कदम",
      checklistHeading: "कागजात जाँचू",
      questionsHeading: "पैक्स सँ पूछबाक प्रश्न",
      questionsNote: "सामान्य प्रश्न अछि, सरकारी नियम नहि। पूछलाक बाद टिक करू।",
      regStepTitle: "कदम 1: अपन पैक्स पंजीकरण जाँचू।",
      regStepWhy: "पैक्स मात्र पंजीकृत किसान सँ कीनैत अछि।",
      regStepAsk: "अपन पैक्स कार्यालय सँ पूछू जे एहि सीजन मे पंजीकरण कोना आ कहिया धरि भ सकैत अछि।",
      unverifiedBadge: "असत्यापित",
      copySummary: "सारांश कॉपी करू",
      copied: "कॉपी भए गेल",
      share: "शेयर करू",
      showMyNumbers: "हमर संख्या देखाऊ",
      disclaimer:
        "PACS-Ready योजना बनाबए मे मदद करैत अछि। ई आधिकारिक टूल नहि अछि। नमी, दर आ कागजात पर अंतिम निर्णय पैक्स केंद्रक मीटर आ कार्यालय करैत अछि। जएबा सँ पहिने स्थानीय पैक्स कार्यालय सँ पुष्टि करू।",
      weatherLastUpdated: "मौसम अंतिम अपडेट",
      aiNotePrefix: "सारांश नोट:",
      helperToggle: "हम कोनो किसानक मदद कए रहल छी",
      helperNameLabel: "किसानक नाम वा उपनाम (वैकल्पिक)",
      helperNamePlaceholder: "जेना रमेश जी",
      helperPrivacyNote:
        "किछुओ सहेजल नहि जाइत अछि: न नाम, न परिणाम, न सर्वर लॉग। सभ किछु मात्र अहाँक ब्राउज़र मे रहैत अछि।",
      checkAnotherFarmer: "दोसर किसानक जाँच करू",
    },
  },
  mag: {
    languageLabel: "भासा",
    largeText: "बड़का अक्षर",
    largeTextOn: "अक्षर: बड़का (चालू)",
    offlineBanner:
      "अपने ऑफलाइन हई। फेर भी सेव कएल नियम आ पिछला मौसम से जाँच कर सकअ हई।",
    nav: {
      home: "घर",
      check: "अनाज जाँचू",
      howItWorks: "कइसे काम करअ हई",
      faq: "सवाल-जवाब",
      about: "जानकारी",
    },
    home: {
      badge: "बिहार धान आ गेहूँ कटनी मददगार",
      title: "अभी हमरा अपन फसल के का करे के चाही?",
      subtitle:
        "6 गो आसान सवाल के जवाब दअ आ जानअ कि अनाज सुखाईं, अभी पैक्स (PACS) ले जाईं, या व्यापारी के बेचीं।",
      ctaPrimary: "अभी अनाज जाँचू",
      ctaSecondary: "कइसे काम करअ हई",
    },
    check: {
      heading: "अपन फसल के तैयारी जाँचू",
      intro:
        "ई टूल अपने के अनाज के नमी, पैक्स रजिस्ट्रेशन आ स्थानीय बरखा के हिसाब से अनुमानित सलाह देअ हई।",
      q1Crop: "1. अपने कउन फसल कटले हई?",
      paddy: "धान",
      wheat: "गेहूँ",
      q2District: "2. बिहार के अपन जिला चुनू",
      selectDistrict: "-- अपन जिला चुनू --",
      districtNote: "7 दिन के बरखा अनुमान ला जिला के अनुमानित जगह उपयोग होअ हई।",
      q3Wetness: "3. अनाज छूए में कइसन लगअ हई?",
      wetness: {
        dryTitle: "सूखल",
        dryDesc: "सूखल आ कड़ा लगअ हई। दाँत से कटला पर साफ टूटअ हई।",
        slightlyDampTitle: "हल्का नम",
        slightlyDampDesc: "ठंडा या हल्का नरम लगअ हई। तनी धूप चाही।",
        wetTitle: "भींगल / गीला",
        wetDesc: "गीला, चिपचिपा या बरखा में भींगल लगअ हई।",
      },
      q4SunDrying: "4. का अपने के अनाज धूप में सूख रहल हई?",
      sunNotYet: "अभी नइ",
      sun1to2: "1-2 दिन",
      sun3plus: "3+ दिन",
      q5Moisture: "5. नमी मीटर रीडिंग % (मर्जी होए त)",
      moisturePlaceholder: "जइसे 17.5",
      q6Registered: "6. का अपने पैक्स (PACS) में रजिस्टर हई?",
      yes: "हाँ",
      no: "नइ",
      notSure: "पक्का नइ",
      optionalToggle: "जरूरी होए त: करजा के दिन आ व्यापारी के दाम",
      loanAmount: "बाकी करजा (₹)",
      loanDueInDays: "करजा केतना दिन में देवे के हई?",
      traderPrice: "व्यापारी के दाम (₹ / क्विंटल)",
      quantity: "अनाज केतना हई (क्विंटल)",
      submit: "सलाह देखू",
      checking: "मौसम आ नियम देखल जा रहल हई...",
      actionTitles: {
        GO_TO_PACS_NOW: "अभी पैक्स (PACS) जाऊ",
        DRY_THEN_PACS: "पहिले सुखाऊ, फेर पैक्स जाऊ",
        SELL_TO_TRADER: "व्यापारी के बेचे पर सोचू",
      },
      stepsHeading: "आगू के कदम",
      checklistHeading: "कागजात जाँचू",
      questionsHeading: "पैक्स से पूछे वाला सवाल",
      questionsNote: "सामान्य सवाल हई, सरकारी नियम नइ। पूछला पर टिक करू।",
      regStepTitle: "कदम 1: अपन पैक्स रजिस्ट्रेशन जाँचू।",
      regStepWhy: "पैक्स खाली रजिस्टर किसानन से ही खरीदअ हई।",
      regStepAsk: "अपन पैक्स ऑफिस से पूछू कि एह सीजन में रजिस्ट्रेशन कइसे आ कब तक हो सकअ हई।",
      unverifiedBadge: "असत्यापित",
      copySummary: "सारांश कॉपी करू",
      copied: "कॉपी हो गेलई",
      share: "शेयर करू",
      showMyNumbers: "हमर हिसाब देखाऊ",
      disclaimer:
        "PACS-Ready योजना बनावे में मदद करअ हई। ई आधिकारिक टूल नइ हई। नमी, दाम आ कागजात पर आखिरी फैसला पैक्स केंद्र के मीटर आ ऑफिस ही करअ हई। जाए से पहिले स्थानीय पैक्स ऑफिस से पता जरूर करू।",
      weatherLastUpdated: "मौसम आखिरी अपडेट",
      aiNotePrefix: "सारांश नोट:",
      helperToggle: "हम कउनो किसान के मदद कर रहल हई",
      helperNameLabel: "किसान के नाम (मर्जी होए त)",
      helperNamePlaceholder: "जइसे रमेश जी",
      helperPrivacyNote:
        "कुछुओ सेव नइ होअ हई: ना नाम, ना नतीजा, ना सर्वर लॉग। सब खाली अपने के ब्राउज़र में रहअ हई।",
      checkAnotherFarmer: "दोसर किसान के जाँचू",
    },
  },
};

export function isValidLanguageCode(value: unknown): value is LanguageCode {
  return value === "en" || value === "hi" || value === "bho" || value === "mai" || value === "mag";
}

export function getLanguageInstructionName(code: LanguageCode): string {
  switch (code) {
    case "hi":
      return "Hindi (Devanagari script, simple everyday words)";
    case "bho":
      return "Bhojpuri (Devanagari script, simple everyday words)";
    case "mai":
      return "Maithili (Devanagari script, simple everyday words)";
    case "mag":
      return "Magahi (Devanagari script, simple everyday words)";
    default:
      return "Simple English";
  }
}
