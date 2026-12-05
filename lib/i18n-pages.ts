import type { LanguageCode } from "./i18n";

export interface PageTranslations {
  footer: {
    estimateOnly: string;
    estimateText: string;
    privacyText: string;
  };
  home: {
    noSignupNote: string;
    whoForHeading: string;
    smallFarmersTitle: string;
    smallFarmersDesc: string;
    offlineTitle: string;
    offlineDesc: string;
    stepsHeading: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    importantNoteTitle: string;
    importantNoteDesc: string;
  };
  checkPage: {
    title: string;
    intro: string;
    estimateLabel: string;
    estimateText: string;
    districtLabel: string;
    weatherStatusLabel: string;
    weatherUnavailable: string;
    checkingWording: string;
    offlineRuleSummary: string;
    ruleSummaryNote: string;
    priceComparisonHeading: string;
    mspHiddenNote: string;
    mspEnterPriceNote: string;
    checklistConfirmNote: string;
    cropLabel: string;
    wetnessLabel: string;
    registeredLabel: string;
    dryingDaysLabel: string;
    bufferDaysLabel: string;
    totalDaysLabel: string;
    firstGoodDayLabel: string;
    earliestFinishLabel: string;
    flagsLabel: string;
    noneLabel: string;
    dayPrefix: string;
    noneInForecast: string;
    notEstimated: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    s1Title: string;
    s1P1: string;
    s1P2: string;
    s2Title: string;
    s2P1: string;
    s2P2: string;
    s3Title: string;
    s3P1: string;
    s3P2: string;
    s4Title: string;
    s4P1: string;
    s4ExampleTitle: string;
    s4ExampleDesc: string;
    s5Title: string;
    s5Intro: string;
    r1Title: string;
    r1Desc: string;
    r2Title: string;
    r2Desc: string;
    r3Title: string;
    r3Desc: string;
    cta: string;
  };
  faq: {
    title: string;
    subtitle: string;
    cta: string;
    items: Array<{ question: string; answer: string }>;
  };
  about: {
    title: string;
    subtitle: string;
    limitsTitle: string;
    limitsItems: string[];
    unverifiedTitle: string;
    unverifiedP1: string;
    unverifiedP2: string;
    privacyTitle: string;
    privacyP1: string;
    privacyP2: string;
    disclaimerTitle: string;
    disclaimerText: string;
    cta: string;
  };
}

export const PAGE_TRANSLATIONS: Record<LanguageCode, PageTranslations> = {
  en: {
    footer: {
      estimateOnly: "Planning estimate:",
      estimateText:
        "PACS-Ready helps you plan. It is not an official tool. The PACS centre's own meter and office make the final decision on moisture, rates and documents. Please confirm with your local PACS office before you travel.",
      privacyText: "Privacy: No personal details are saved on our servers.",
    },
    home: {
      noSignupNote:
        "No sign-up needed. Works with taps, not typing. Works offline after first visit.",
      whoForHeading: "Who this tool is for",
      smallFarmersTitle: "Small & marginal farmers",
      smallFarmersDesc:
        "Built for farmers who want a quick, clear answer without reading long government circulars or paying for trips with damp grain.",
      offlineTitle: "Low-network & offline use",
      offlineDesc:
        "Saves your last district weather on your phone so you can still run a check in the field when mobile data drops.",
      stepsHeading: "How it works in 3 simple steps",
      step1Title: "Tap your crop & district",
      step1Desc:
        "Pick paddy or wheat, choose your Bihar district, and tap how dry or damp your grain feels.",
      step2Title: "Add optional loan info",
      step2Desc:
        "Tell us if you are registered with PACS and if you have an urgent loan due in the next few days.",
      step3Title: "Get a clear next step",
      step3Desc:
        "See whether to dry first, go to PACS now, or sell locally, plus a simple checklist to prepare.",
      importantNoteTitle: "Important note",
      importantNoteDesc:
        "PACS-Ready gives an estimate using simple rules and public weather forecasts. It is not official PACS or government advice. Always confirm current rates, moisture limits, and required papers at your local PACS centre.",
    },
    checkPage: {
      title: "Check Your Grain Readiness",
      intro:
        "This tool checks your crop, grain dampness, 5-day local rain forecast for your Bihar district, PACS registration, and any urgent loan deadline.",
      estimateLabel: "Planning estimate:",
      estimateText:
        "PACS-Ready helps you plan. It is not an official tool. The PACS centre's own meter and office make the final decision on moisture, rates and documents. Please confirm with your local PACS office before you travel.",
      districtLabel: "District:",
      weatherStatusLabel: "Weather status:",
      weatherUnavailable:
        "Weather unavailable — estimate uses grain condition and loan inputs only.",
      checkingWording: "Checking clearer wording...",
      offlineRuleSummary: "Offline mode: showing rule-based summary.",
      ruleSummaryNote: "Showing rule-based summary.",
      priceComparisonHeading: "Price comparison vs MSP",
      mspHiddenNote:
        "Official MSP is not verified in this tool yet, so money difference vs MSP is hidden.",
      mspEnterPriceNote:
        "Enter a local trader price and quantity in the optional section to see the price difference.",
      checklistConfirmNote:
        "Confirm the exact list with your local PACS office before going.",
      cropLabel: "Crop:",
      wetnessLabel: "Wetness:",
      registeredLabel: "Registered:",
      dryingDaysLabel: "Drying days assumed:",
      bufferDaysLabel: "PACS buffer days:",
      totalDaysLabel: "Total days needed:",
      firstGoodDayLabel: "First good drying day index:",
      earliestFinishLabel: "Earliest finish day:",
      flagsLabel: "Flags:",
      noneLabel: "None",
      dayPrefix: "Day",
      noneInForecast: "None in forecast",
      notEstimated: "Not estimated",
    },
    howItWorks: {
      title: "How PACS-Ready Works",
      subtitle:
        "A plain-English guide to PACS in Bihar, grain moisture, and how this tool gives you a recommendation.",
      s1Title: "1. What is PACS in Bihar?",
      s1P1: "PACS stands for Primary Agricultural Credit Society. In Bihar, local PACS centres buy paddy and wheat from registered farmers during the government procurement season.",
      s1P2: "Selling to PACS usually requires farmer registration and clean, dry grain that meets procurement quality standards.",
      s2Title: "2. What is MSP?",
      s2P1: "MSP stands for Minimum Support Price. It is the base price set by the government for crops like paddy and wheat each season.",
      s2P2: "Because official MSP rates change by season and crop variety, PACS-Ready marks MSP as unverified unless a verified season rate is loaded. When MSP is unverified, we hide all MSP money comparisons so you are never shown a guessed number.",
      s3Title: "3. Why grain moisture matters",
      s3P1: "Damp grain spoils quickly in storage and is often rejected or sent back at PACS centres. Taking damp grain to a centre can waste transport money and time.",
      s3P2: "If you have a moisture meter reading, you can enter it. If you do not have a meter, you can simply tap whether your grain feels dry, slightly damp, or wet.",
      s4Title: "4. Drying and weather assumptions",
      s4P1: "PACS-Ready checks the 5-day rain forecast for your Bihar district to see when sunny or low-rain drying days are expected.",
      s4ExampleTitle: "Illustrative example (not an official rule)",
      s4ExampleDesc:
        "As an illustrative example, if grain is slightly damp it may need 1 to 2 dry days in the sun, while wet grain may need more days, plus a small buffer for PACS visit and queue time. Actual drying time depends on sunlight, wind, and how thickly the grain is spread.",
      s5Title: "5. The 3 decision rules",
      s5Intro: "Every check ends with one of three clear actions:",
      r1Title: "Go to PACS now",
      r1Desc:
        "Your grain appears dry enough and no urgent block is found. Check your documents and contact your PACS centre to confirm timing.",
      r2Title: "Dry first, then go to PACS",
      r2Desc:
        "Your grain is damp or wet, and you have enough time before any loan due date to dry it on upcoming dry days before visiting PACS.",
      r3Title: "Consider selling to a local trader",
      r3Desc:
        "You have an urgent loan due sooner than your grain can be dried and sold at PACS, or you are not registered for PACS and need cash right away.",
      cta: "Run a Check Now",
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle:
        "Simple answers about PACS, grain readiness, and how this tool works.",
      cta: "Check My Grain",
      items: [
        {
          question: "What is PACS?",
          answer:
            "PACS stands for Primary Agricultural Credit Society. In Bihar, local PACS centres buy paddy and wheat from registered farmers during the procurement season.",
        },
        {
          question: "Why was my grain rejected?",
          answer:
            "Common reasons include high moisture (damp grain), excess chaff or foreign matter, or incomplete farmer registration. Drying and cleaning grain before visiting helps reduce the risk of rejection.",
        },
        {
          question: "Do I need registration?",
          answer:
            "Yes, selling at a PACS centre normally requires farmer registration and verified land or crop records. If you are not sure whether you are registered, check with your local PACS office or CSC centre before transporting your grain.",
        },
        {
          question: "Is this advice official?",
          answer:
            "No. PACS-Ready provides a simple planning estimate based on your answers and public weather forecasts. It is not official PACS, MSP, or government advice. Always confirm rules, moisture limits, and rates with your local PACS office.",
        },
        {
          question: "Does it work offline?",
          answer:
            "Yes. After you open PACS-Ready once with internet, the pages and decision rules are saved on your phone. If you go offline later, you can still run checks using your last saved district weather or without weather.",
        },
        {
          question: "How is local weather used?",
          answer:
            "We check the 5-day rain forecast for your selected Bihar district using approximate district coordinates. This helps estimate how soon you may have dry days to sun-dry damp grain.",
        },
        {
          question: "What if I have a loan due?",
          answer:
            "If you enter an optional loan due date, the tool checks whether drying and selling at PACS can finish before your deadline. If cash is needed sooner than PACS can be completed, it may suggest considering a local trader.",
        },
      ],
    },
    about: {
      title: "About PACS-Ready",
      subtitle:
        "What this tool can and cannot do, how we protect your privacy, and why some numbers are marked unverified.",
      limitsTitle: "Limits and assumptions",
      limitsItems: [
        "District weather uses approximate coordinates for each of Bihar's 38 districts. Rain can vary from village to village.",
        "Drying days and PACS buffer days are simple planning estimates, not guaranteed timelines.",
        "Feeling grain by hand (dry, slightly damp, wet) is only a rough guide. A calibrated moisture meter at the PACS centre is the final check.",
      ],
      unverifiedTitle: "Unverified config items",
      unverifiedP1:
        "Official MSP rates, moisture limits, and required document lists can change each season or differ locally. Any item that has not been officially verified in our configuration is clearly marked with an unverified badge.",
      unverifiedP2:
        "When an MSP rate is unverified, PACS-Ready hides money difference figures rather than guessing.",
      privacyTitle: "Privacy: no personal data stored",
      privacyP1:
        "PACS-Ready does not ask for your name, phone number, Aadhaar, or bank details. Your check runs directly in your browser.",
      privacyP2:
        "Only your text-size setting and cached district weather are saved locally on your own device so the app can work offline.",
      disclaimerTitle: "Disclaimer",
      disclaimerText:
        "PACS-Ready is an independent planning helper provided for general information only. It is not affiliated with any government department or PACS society and does not provide official agricultural, financial, or legal advice. Always verify current rules, dates, rates, and document requirements with your local PACS office.",
      cta: "Go to Check Tool",
    },
  },
  hi: {
    footer: {
      estimateOnly: "केवल अनुमान:",
      estimateText:
        "PACS-Ready केवल एक योजना सहायक है, आधिकारिक पैक्स (PACS), एमएसपी (MSP) या सरकारी सलाह नहीं। हमेशा अपने स्थानीय पैक्स कार्यालय से नमी सीमा, दरें और जरूरी कागजात की पुष्टि करें।",
      privacyText: "गोपनीयता: हमारे सर्वर पर कोई व्यक्तिगत जानकारी सहेजी नहीं जाती।",
    },
    home: {
      noSignupNote:
        "साइन-अप की जरूरत नहीं। टाइप किए बिना टैप से काम करता है। पहली बार खोलने के बाद ऑफलाइन भी चलता है।",
      whoForHeading: "यह टूल किसके लिए है",
      smallFarmersTitle: "छोटे और सीमांत किसान",
      smallFarmersDesc:
        "उन किसानों के लिए जो लंबे सरकारी पत्र पढ़े बिना या गीले अनाज के साथ किराया खर्च किए बिना तुरंत साफ जवाब चाहते हैं।",
      offlineTitle: "कम नेटवर्क और ऑफलाइन उपयोग",
      offlineDesc:
        "यह आपके फोन में आपके जिले का पिछला मौसम सहेज लेता है, ताकि खेत में नेटवर्क न होने पर भी जांच हो सके।",
      stepsHeading: "यह 3 आसान कदमों में कैसे काम करता है",
      step1Title: "फसल और जिला चुनें",
      step1Desc:
        "धान या गेहूं चुनें, बिहार का अपना जिला चुनें, और बताएं कि अनाज सूखा है या गीला।",
      step2Title: "वैकल्पिक कर्ज की जानकारी दें",
      step2Desc:
        "बताएं कि क्या आप पैक्स में पंजीकृत हैं और क्या अगले कुछ दिनों में कोई जरूरी कर्ज चुकाना है।",
      step3Title: "साफ अगला कदम पाएं",
      step3Desc:
        "जानें कि पहले सुखाएं, अभी पैक्स जाएं, या स्थानीय स्तर पर बेचें, साथ ही तैयारी की सूची देखें।",
      importantNoteTitle: "जरूरी सूचना",
      importantNoteDesc:
        "PACS-Ready आसान नियमों और मौसम के अनुमान से सलाह देता है। यह आधिकारिक पैक्स या सरकारी सलाह नहीं है। हमेशा अपने पैक्स केंद्र से सही दर, नमी सीमा और कागजात की पुष्टि करें।",
    },
    checkPage: {
      title: "अपने अनाज की तैयारी जांचें",
      intro:
        "यह टूल आपकी फसल, अनाज की नमी, बिहार के आपके जिले के 5 दिन के बारिश अनुमान, पैक्स पंजीकरण और जरूरी कर्ज की तारीख की जांच करता है।",
      estimateLabel: "केवल अनुमान:",
      estimateText:
        "यह एक सरल योजना मार्गदर्शक है, आधिकारिक पैक्स या सरकारी सलाह नहीं। अपने स्थानीय पैक्स कार्यालय से नमी सीमा, एमएसपी और कागजात की पुष्टि करें।",
      districtLabel: "जिला:",
      weatherStatusLabel: "मौसम की स्थिति:",
      weatherUnavailable:
        "मौसम उपलब्ध नहीं — अनुमान केवल अनाज की स्थिति और कर्ज की जानकारी पर आधारित है।",
      checkingWording: "आसान भाषा में सारांश तैयार हो रहा है...",
      offlineRuleSummary: "ऑफलाइन मोड: नियम-आधारित सारांश दिखाया जा रहा है।",
      ruleSummaryNote: "नियम-आधारित सारांश दिखाया जा रहा है।",
      priceComparisonHeading: "एमएसपी (MSP) से कीमत की तुलना",
      mspHiddenNote:
        "इस टूल में आधिकारिक एमएसपी अभी सत्यापित नहीं है, इसलिए एमएसपी से अंतर छिपाया गया है।",
      mspEnterPriceNote:
        "कीमत का अंतर देखने के लिए वैकल्पिक भाग में व्यापारी का भाव और मात्रा दर्ज करें।",
      checklistConfirmNote:
        "जाने से पहले अपने स्थानीय पैक्स कार्यालय से सही सूची की पुष्टि करें।",
      cropLabel: "फसल:",
      wetnessLabel: "नमी:",
      registeredLabel: "पंजीकृत:",
      dryingDaysLabel: "अनुमानित सुखाने के दिन:",
      bufferDaysLabel: "पैक्स बफर दिन:",
      totalDaysLabel: "कुल जरूरी दिन:",
      firstGoodDayLabel: "पहला अच्छा सूखा दिन:",
      earliestFinishLabel: "सुखाने का सबसे पहला पूरा दिन:",
      flagsLabel: "संकेत:",
      noneLabel: "कोई नहीं",
      dayPrefix: "दिन",
      noneInForecast: "पूर्वानुमान में नहीं",
      notEstimated: "अनुमानित नहीं",
    },
    howItWorks: {
      title: "PACS-Ready कैसे काम करता है",
      subtitle:
        "बिहार में पैक्स, अनाज की नमी, और यह टूल कैसे सलाह देता है — सरल भाषा में पूरी जानकारी।",
      s1Title: "1. बिहार में पैक्स (PACS) क्या है?",
      s1P1: "PACS का मतलब प्राथमिक कृषि साख समिति है। बिहार में सरकारी खरीद के मौसम में स्थानीय पैक्स केंद्र पंजीकृत किसानों से धान और गेहूं खरीदते हैं।",
      s1P2: "पैक्स में बेचने के लिए आमतौर पर किसान पंजीकरण और साफ, सूखा अनाज जरूरी होता है।",
      s2Title: "2. एमएसपी (MSP) क्या है?",
      s2P1: "MSP का मतलब न्यूनतम समर्थन मूल्य है। यह सरकार द्वारा हर मौसम में धान और गेहूं जैसी फसलों के लिए तय की गई आधार कीमत है।",
      s2P2: "क्योंकि आधिकारिक एमएसपी दरें मौसम और किस्म के अनुसार बदलती हैं, जब तक सत्यापित दर नहीं डाली जाती तब तक PACS-Ready इसे असत्यापित रखता है और पैसे का कोई अंदाजा नहीं दिखाता।",
      s3Title: "3. अनाज की नमी क्यों मायने रखती है",
      s3P1: "गीला अनाज गोदाम में जल्दी खराब हो जाता है और पैक्स केंद्र पर अक्सर वापस कर दिया जाता है। गीला अनाज ले जाने से भाड़ा और समय बर्बाद होता है।",
      s3P2: "अगर आपके पास नमी मीटर की रीडिंग है तो वह डालें, वरना बस चुनें कि अनाज सूखा, हल्का नम या गीला लगता है।",
      s4Title: "4. सुखाने और मौसम का अनुमान",
      s4P1: "PACS-Ready आपके जिले के 5 दिनों के बारिश अनुमान को देखकर बताता है कि धूप वाले सूखे दिन कब मिलेंगे।",
      s4ExampleTitle: "उदाहरण (आधिकारिक नियम नहीं)",
      s4ExampleDesc:
        "उदाहरण के लिए, हल्का नम अनाज धूप में 1 से 2 दिन में सूख सकता है, जबकि गीले अनाज को ज्यादा दिन और पैक्स की कतार के लिए कुछ अतिरिक्त समय लग सकता है।",
      s5Title: "5. निर्णय के 3 नियम",
      s5Intro: "हर जांच के अंत में इन तीन में से एक साफ सलाह मिलती है:",
      r1Title: "अभी पैक्स (PACS) जाएं",
      r1Desc:
        "आपका अनाज काफी सूखा लगता है और कोई बड़ी रुकावट नहीं है। कागजात जांचें और पैक्स केंद्र से समय पता करें।",
      r2Title: "पहले सुखाएं, फिर पैक्स जाएं",
      r2Desc:
        "अनाज नम या गीला है, और कर्ज की तारीख से पहले आने वाले सूखे दिनों में इसे सुखाने का समय है।",
      r3Title: "स्थानीय व्यापारी को बेचने पर विचार करें",
      r3Desc:
        "अगर अनाज सुखाने और पैक्स में बेचने से पहले ही कर्ज चुकाना जरूरी है, तो तुरंत नकदी के लिए स्थानीय बिक्री पर विचार करें।",
      cta: "अभी जांच करें",
    },
    faq: {
      title: "अक्सर पूछे जाने वाले सवाल",
      subtitle: "पैक्स, अनाज की तैयारी और इस टूल के बारे में आसान जवाब।",
      cta: "मेरा अनाज जांचें",
      items: [
        {
          question: "पैक्स (PACS) क्या है?",
          answer:
            "PACS का मतलब प्राथमिक कृषि साख समिति है। बिहार में खरीद के मौसम में स्थानीय पैक्स केंद्र पंजीकृत किसानों से धान और गेहूं खरीदते हैं।",
        },
        {
          question: "मेरा अनाज क्यों वापस कर दिया गया?",
          answer:
            "इसके मुख्य कारण ज्यादा नमी (गीला अनाज), कचरा या भूसा, या अधूरा किसान पंजीकरण होते हैं। जाने से पहले अनाज सुखाना और साफ करना मददगार होता है।",
        },
        {
          question: "क्या पंजीकरण जरूरी है?",
          answer:
            "हाँ, पैक्स केंद्र पर बेचने के लिए किसान पंजीकरण और जमीन/फसल के कागजात जरूरी होते हैं। पक्का न हो तो अनाज ले जाने से पहले पैक्स या CSC केंद्र से पता करें।",
        },
        {
          question: "क्या यह सलाह आधिकारिक है?",
          answer:
            "नहीं। PACS-Ready आपके जवाबों और मौसम के अनुमान से एक सरल सलाह देता है। यह आधिकारिक सरकारी या पैक्स सलाह नहीं है।",
        },
        {
          question: "क्या यह बिना इंटरनेट (ऑफलाइन) चलता है?",
          answer:
            "हाँ। इंटरनेट के साथ एक बार खोलने के बाद यह फोन में सेव हो जाता है और ऑफलाइन भी सहेजे गए मौसम या बिना मौसम के जांच करता है।",
        },
        {
          question: "स्थानीय मौसम का उपयोग कैसे होता है?",
          answer:
            "हम आपके चुने हुए बिहार जिले के अनुमानित स्थान के लिए 5 दिनों के बारिश अनुमान की जांच करते हैं ताकि सुखाने के सही दिन पता चल सकें।",
        },
        {
          question: "अगर मेरा कर्ज चुकाने की तारीख पास हो तो?",
          answer:
            "अगर आप कर्ज की तारीख डालते हैं, तो टूल देखता है कि सुखाने और पैक्स में बेचने का समय बचा है या नहीं। समय कम होने पर वह स्थानीय व्यापारी का विकल्प दिखाता है।",
        },
      ],
    },
    about: {
      title: "PACS-Ready के बारे में",
      subtitle:
        "यह टूल क्या कर सकता है, आपकी गोपनीयता कैसे सुरक्षित रहती है, और कुछ चीजें असत्यापित क्यों हैं।",
      limitsTitle: "सीमाएं और अनुमान",
      limitsItems: [
        "जिले का मौसम बिहार के 38 जिलों के अनुमानित केंद्र बिंदु से लिया जाता है। गांव-गांव में बारिश अलग हो सकती है।",
        "सुखाने के दिन और पैक्स बफर दिन केवल योजना के अनुमान हैं, पक्की समय-सीमा नहीं।",
        "हाथ से अनाज जांचना सिर्फ एक मोटा अंदाजा है। पैक्स केंद्र की नमी मशीन ही अंतिम जांच करती है।",
      ],
      unverifiedTitle: "असत्यापित जानकारी",
      unverifiedP1:
        "आधिकारिक एमएसपी, नमी सीमा और कागजात की सूची हर मौसम में बदल सकती है। जो जानकारी अभी सत्यापित नहीं है उस पर असत्यापित बैज दिखता है।",
      unverifiedP2:
        "जब एमएसपी असत्यापित हो, तब यह टूल अंदाजे से पैसे का अंतर नहीं दिखाता।",
      privacyTitle: "गोपनीयता: कोई व्यक्तिगत डेटा नहीं",
      privacyP1:
        "PACS-Ready आपसे नाम, फोन नंबर, आधार या बैंक विवरण नहीं मांगता। सारी जांच आपके अपने फोन में होती है।",
      privacyP2:
        "ऑफलाइन काम करने के लिए केवल आपकी भाषा, अक्षर का आकार और पिछला मौसम आपके डिवाइस में सहेजा जाता है।",
      disclaimerTitle: "अस्वीकरण (Disclaimer)",
      disclaimerText:
        "PACS-Ready केवल सामान्य जानकारी के लिए एक स्वतंत्र योजना सहायक है। यह किसी सरकारी विभाग या पैक्स से जुड़ा नहीं है। हमेशा स्थानीय पैक्स कार्यालय से नियमों, दरों और कागजात की पुष्टि करें।",
      cta: "जांच टूल पर जाएं",
    },
  },
  bho: {
    footer: {
      estimateOnly: "खाली अनुमान:",
      estimateText:
        "PACS-Ready खाली मदद खातिर ह, सरकारी पैक्स (PACS) भा एमएसपी (MSP) के आधिकारिक सलाह नइखे। हमेशा आपन स्थानीय पैक्स ऑफिस से नमी सीमा, दाम आ कागजात पता करीं।",
      privacyText: "गोपनीयता: हमनी के सर्वर पर रउआ के कवनो निजी जानकारी ना सेव होला।",
    },
    home: {
      noSignupNote:
        "साइन-अप के जरूरत नइखे। बिना टाइप कइले खाली टैप से चली। एक बेर खुलला के बाद ऑफलाइन भी काम करी।",
      whoForHeading: "ई टूल केकरा खातिर ह",
      smallFarmersTitle: "छोट आ सीमांत किसान",
      smallFarmersDesc:
        "उ किसान भाई लोग खातिर जे लंबा कागज पढ़ले बिना भा गीला अनाज ले जा के भाड़ा गँववले बिना तुरंत साफ जवाब चाहेला।",
      offlineTitle: "कम नेटवर्क आ ऑफलाइन काम",
      offlineDesc:
        "ई रउआ फोन में जिला के पिछला मौसम सेव राखेला, ताकि खेत में नेटवर्क ना रहे तब्बो जांच हो सके।",
      stepsHeading: "ई 3 आसान काम में कइसे चलेला",
      step1Title: "फसल आ जिला चुनीं",
      step1Desc:
        "धान भा गेहूं चुनीं, बिहार के आपन जिला चुनीं, आ बताईं कि अनाज सूखल बा कि भींजल।",
      step2Title: "चाहीं त करजा के जानकारी दीं",
      step2Desc:
        "बताईं कि रउआ पैक्स में रजिस्टर बानी कि ना आ कुछ दिन में कवनो करजा देवे के बा का।",
      step3Title: "साफ अगला कदम जानीं",
      step3Desc:
        "जानीं कि पहिले सुखाईं, अभी पैक्स जाईं, भा व्यापारी के बेचीं, आ कागजात के सूची देखीं।",
      importantNoteTitle: "जरूरी बात",
      importantNoteDesc:
        "PACS-Ready आसान नियम आ मौसम के हिसाब से अनुमान देला। ई सरकारी सलाह नइखे। हमेशा आपन पैक्स केंद्र से सही दाम आ नमी के नियम पता करीं।",
    },
    checkPage: {
      title: "आपन अनाज के तइयारी जांचीं",
      intro:
        "ई टूल रउआ फसल, अनाज के नमी, बिहार के जिला के 5 दिन के बरखा अनुमान, पैक्स रजिस्ट्रेशन आ करजा के समय के जांच करेला।",
      estimateLabel: "खाली अनुमान:",
      estimateText:
        "ई खाली योजना बनावे खातिर मदद ह, सरकारी सलाह नइखे। स्थानीय पैक्स ऑफिस से नमी सीमा, एमएसपी आ कागजात जरूर पता करीं।",
      districtLabel: "जिला:",
      weatherStatusLabel: "मौसम के हाल:",
      weatherUnavailable:
        "मौसम नइखे मिलल — अनुमान खाली अनाज के हाल आ करजा के हिसाब से बा।",
      checkingWording: "आसान भाषा में सारांश बनत बा...",
      offlineRuleSummary: "ऑफलाइन मोड: नियम वाला सारांश देखल जा ता।",
      ruleSummaryNote: "नियम वाला सारांश देखल जा ता।",
      priceComparisonHeading: "एमएसपी (MSP) से दाम के तुलना",
      mspHiddenNote:
        "एह टूल में अभी असली एमएसपी सत्यापित नइखे, एही से एमएसपी से अंतर छिपावल गइल बा।",
      mspEnterPriceNote:
        "दाम के अंतर देखे खातिर नीचे व्यापारी के दाम आ अनाज के वजन डालीं।",
      checklistConfirmNote:
        "जाए से पहिले आपन स्थानीय पैक्स ऑफिस से सही कागजात पता कर लीं।",
      cropLabel: "फसल:",
      wetnessLabel: "नमी:",
      registeredLabel: "रजिस्ट्रेशन:",
      dryingDaysLabel: "सुखावे के दिन:",
      bufferDaysLabel: "पैक्स बफर दिन:",
      totalDaysLabel: "कुल दिन:",
      firstGoodDayLabel: "पहिला सूखल दिन:",
      earliestFinishLabel: "सुखला के पहिला दिन:",
      flagsLabel: "संकेत:",
      noneLabel: "कुछ ना",
      dayPrefix: "दिन",
      noneInForecast: "अनुमान में नइखे",
      notEstimated: "अनुमान नइखे",
    },
    howItWorks: {
      title: "PACS-Ready कइसे काम करेला",
      subtitle:
        "बिहार में पैक्स, अनाज के नमी आ ई टूल कइसे सलाह देला — आसान भाषा में समझीं।",
      s1Title: "1. बिहार में पैक्स (PACS) का ह?",
      s1P1: "PACS माने प्राथमिक कृषि साख समिति। बिहार में सरकारी खरीद के समय गांव के पैक्स केंद्र रजिस्टर किसानन से धान आ गेहूं खरीदेला।",
      s1P2: "पैक्स में बेचे खातिर किसान रजिस्ट्रेशन आ साफ, सूखल अनाज जरूरी होला।",
      s2Title: "2. एमएसपी (MSP) का ह?",
      s2P1: "MSP माने न्यूनतम समर्थन मूल्य। ई सरकार हर मौसम में धान आ गेहूं खातिर तय करेला।",
      s2P2: "असली एमएसपी हर साल बदलत रहेला, एही से जब ले सत्यापित दाम ना डलाला तब ले ई टूल अटकल से कवनो दाम ना देखावेला।",
      s3Title: "3. अनाज के नमी काहे जरूरी बा",
      s3P1: "भींजल अनाज गोदाम में सड़ जाला आ पैक्स केंद्र से लौटा दिहल जाला। एहसे भाड़ा आ समय दुनो बरबाद होला।",
      s3P2: "अगर नमी मीटर बा त रीडिंग डालीं, ना त बस बताईं कि अनाज सूखल, हल्का नम बा कि गीला।",
      s4Title: "4. सुखावे आ मौसम के अनुमान",
      s4P1: "PACS-Ready रउआ जिला के 5 दिन के बरखा देख के बतावेला कि धूप वाला सूखल दिन कब मिली।",
      s4ExampleTitle: "उदाहरण (सरकारी नियम ना)",
      s4ExampleDesc:
        "उदाहरण खातिर हल्का नम अनाज 1-2 दिन धूप में सूख सकेला, बाकिर गीला अनाज में ज्यादा दिन आ पैक्स के लाइन खातिर समय लाग सकेला।",
      s5Title: "5. सलाह के 3 नियम",
      s5Intro: "हर जांच के बाद तीन में से एक साफ सलाह मिलेला:",
      r1Title: "अभी पैक्स (PACS) जाईं",
      r1Desc:
        "अनाज सूखल लागत बा आ कवनो रोक नइखे। कागजात लेके पैक्स केंद्र से समय पता करीं।",
      r2Title: "पहिले सुखाईं, तब पैक्स जाईं",
      r2Desc:
        "अनाज नम भा गीला बा, आ करजा से पहिले आगे आवे वाला सूखल दिन में सुखावे के समय बा।",
      r3Title: "व्यापारी के बेचे पर सोचीं",
      r3Desc:
        "अगर अनाज सुखा के पैक्स में बेचे से पहिले करजा देवे के बा, त तुरंत पइसा खातिर व्यापारी के बेचे पर सोच सकत बानी।",
      cta: "अभी जांचीं",
    },
    faq: {
      title: "अक्सर पूछल जाए वाला सवाल",
      subtitle: "पैक्स, अनाज के तइयारी आ एह टूल के बारे में आसान जवाब।",
      cta: "आपन अनाज जांचीं",
      items: [
        {
          question: "पैक्स (PACS) का ह?",
          answer:
            "PACS गांव के सहकारी समिति ह जवन बिहार में सरकारी खरीद के मौसम में किसानन से धान आ गेहूं खरीदेला।",
        },
        {
          question: "हमर अनाज काहे लौट गइल?",
          answer:
            "जादे नमी, भूसा-कचरा भा अधूरा रजिस्ट्रेशन के चलते अनाज लौटा दिहल जाला। जाए से पहिले सुखावल आ साफ कइल जरूरी बा।",
        },
        {
          question: "का रजिस्ट्रेशन जरूरी बा?",
          answer:
            "हँ, पैक्स में बेचे खातिर किसान रजिस्ट्रेशन आ जमीन के कागज जरूरी होला। पक्का नइखे त जाए से पहिले पैक्स भा CSC से पता करीं।",
        },
        {
          question: "का ई सरकारी सलाह ह?",
          answer:
            "ना। ई रउआ जवाब आ मौसम के हिसाब से खाली एक अनुमान ह। असली नियम पैक्स ऑफिस तय करेला।",
        },
        {
          question: "का ई बिना इंटरनेट के चली?",
          answer:
            "हँ। एक बेर इंटरनेट से खोलला के बाद ई फोन में सेव हो जाला आ ऑफलाइन भी काम करेला।",
        },
        {
          question: "मौसम कइसे देखल जाला?",
          answer:
            "रउआ जिला के अनुमानित जगह से 5 दिन के बरखा अनुमान देख के सुखावे के सही दिन बतावल जाला।",
        },
        {
          question: "अगर करजा के दिन नजदीक होखे त?",
          answer:
            "करजा के दिन डलला पर ई देखेला कि सुखा के पैक्स में बेचे भर समय बा कि ना। समय कम होखे त व्यापारी के विकल्प देखावेला।",
        },
      ],
    },
    about: {
      title: "PACS-Ready के बारे में",
      subtitle:
        "ई टूल का कर सकेला, रउआ जानकारी कइसे सुरक्षित बा, आ कुछ बात असत्यापित काहे बा।",
      limitsTitle: "सीमा आ अनुमान",
      limitsItems: [
        "जिला के मौसम बिहार के 38 जिला के मोटा-मोटी केंद्र से लिहल जाला। गांव में बरखा अलग हो सकेला।",
        "सुखावे आ पैक्स के दिन खाली अनुमान ह, पक्का समय ना।",
        "हाथ से छू के देखल खाली अंदाजा ह। पैक्स के नमी मशीन ही आखिरी फैसला करेला।",
      ],
      unverifiedTitle: "असत्यापित जानकारी",
      unverifiedP1:
        "असली एमएसपी, नमी सीमा आ कागज के सूची बदलत रहेला। जे चीज पक्का नइखे ओकरा पर असत्यापित लिखल बा।",
      unverifiedP2:
        "जब एमएसपी पक्का ना होखे त ई टूल पइसा के अंतर ना देखावेला।",
      privacyTitle: "गोपनीयता: कवनो निजी जानकारी ना",
      privacyP1:
        "ई टूल रउआ नाम, फोन, आधार भा बैंक खाता ना पूछेला। सब जांच रउआ फोन में ही होला।",
      privacyP2:
        "ऑफलाइन चलावे खातिर खाली भासा, अक्षर आ पिछला मौसम फोन में सेव होला।",
      disclaimerTitle: "जरूरी सूचना (Disclaimer)",
      disclaimerText:
        "PACS-Ready खाली जानकारी खातिर बनल मददगार टूल ह। ई कवनो सरकारी विभाग भा पैक्स से जुड़ल नइखे। हमेशा स्थानीय पैक्स ऑफिस से नियम आ दाम पता करीं।",
      cta: "जांच टूल पर जाईं",
    },
  },
  mai: {
    footer: {
      estimateOnly: "मात्र अनुमान:",
      estimateText:
        "PACS-Ready मात्र योजना सहायक अछि, आधिकारिक पैक्स (PACS), एमएसपी (MSP) वा सरकारी सलाह नहि। अपन स्थानीय पैक्स कार्यालय सँ नमी सीमा, दर आ कागजात जरूर पता करू।",
      privacyText: "गोपनीयता: हमर सर्वर पर कोनो निजी जानकारी नहि सहेजल जाइत अछि।",
    },
    home: {
      noSignupNote:
        "साइन-अपक जरूरत नहि। बिना टाइप कएने टैप सँ चलैत अछि। एक बेर खोललाक बाद ऑफलाइन सेहो चलैत अछि।",
      whoForHeading: "ई टूल किनका लेल अछि",
      smallFarmersTitle: "छोट आ सीमांत किसान",
      smallFarmersDesc:
        "ओ किसान भाइ लोकनि लेल जे पैघ सरकारी कागज पढ़ला बिना वा भीजल अनाज लए जाए भाड़ा गँएला बिना तुरंत साफ उत्तर चाहैत छथि।",
      offlineTitle: "कम नेटवर्क आ ऑफलाइन उपयोग",
      offlineDesc:
        "ई अहाँक फोन मे जिलाक पिछला मौसम सहेजि लैत अछि, जाहि सँ खेत मे नेटवर्क नहि रहला पर सेहो जाँच भ सकैत अछि।",
      stepsHeading: "ई 3 आसान चरण मे कोना काज करैत अछि",
      step1Title: "फसल आ जिला चुनू",
      step1Desc:
        "धान वा गहूम चुनू, बिहारक अपन जिला चुनू, आ बताऊ जे अनाज सुखाएल अछि वा भीजल।",
      step2Title: "वैकल्पिक कर्जक जानकारी दिअ",
      step2Desc:
        "बताऊ जे अहाँ पैक्स मे पंजीकृत छी वा नहि आ किछु दिन मे कोनो जरूरी कर्ज देबाक अछि की।",
      step3Title: "साफ आगूक कदम पाऊ",
      step3Desc:
        "जानू जे पहिने सुखाबी, एखन पैक्स जाई, वा स्थानीय व्यापारी केँ बेची, संगहि कागजातक सूची देखू।",
      importantNoteTitle: "जरूरी सूचना",
      importantNoteDesc:
        "PACS-Ready आसान नियम आ मौसमक अनुमान सँ सलाह दैत अछि। ई सरकारी सलाह नहि अछि। अपन पैक्स केंद्र सँ सही दर आ नमी नियम पता करू।",
    },
    checkPage: {
      title: "अपन अनाजक तैयारी जाँचू",
      intro:
        "ई टूल अहाँक फसल, अनाजक नमी, बिहारक जिलाक 5 दिनक वर्षा अनुमान, पैक्स पंजीकरण आ कर्जक समय जाँचैत अछि।",
      estimateLabel: "मात्र अनुमान:",
      estimateText:
        "ई मात्र योजना गाइड अछि, आधिकारिक पैक्स वा सरकारी सलाह नहि। स्थानीय पैक्स कार्यालय सँ नमी सीमा, एमएसपी आ कागजात पता करू।",
      districtLabel: "जिला:",
      weatherStatusLabel: "मौसमक स्थिति:",
      weatherUnavailable:
        "मौसम उपलब्ध नहि — अनुमान मात्र अनाजक स्थिति आ कर्जक आधार पर अछि।",
      checkingWording: "सरल भाषा मे सारांश बनैत अछि...",
      offlineRuleSummary: "ऑफलाइन मोड: नियम-आधारित सारांश देखाएल जा रहल अछि।",
      ruleSummaryNote: "नियम-आधारित सारांश देखाएल जा रहल अछि।",
      priceComparisonHeading: "एमएसपी (MSP) सँ दामक तुलना",
      mspHiddenNote:
        "एहि टूल मे आधिकारिक एमएसपी एखन सत्यापित नहि अछि, तेँ दामक अंतर नुकाएल अछि।",
      mspEnterPriceNote:
        "दामक अंतर देखबा लेल वैकल्पिक भाग मे व्यापारीक दाम आ मात्रा लिखू।",
      checklistConfirmNote:
        "जएबा सँ पहिने अपन स्थानीय पैक्स कार्यालय सँ सही सूची पता करू।",
      cropLabel: "फसल:",
      wetnessLabel: "नमी:",
      registeredLabel: "पंजीकृत:",
      dryingDaysLabel: "सुखएबाक दिन:",
      bufferDaysLabel: "पैक्स बफर दिन:",
      totalDaysLabel: "कुल जरूरी दिन:",
      firstGoodDayLabel: "पहिल नीक सूखल दिन:",
      earliestFinishLabel: "सुखलाक पहिल दिन:",
      flagsLabel: "संकेत:",
      noneLabel: "किछु नहि",
      dayPrefix: "दिन",
      noneInForecast: "अनुमान मे नहि",
      notEstimated: "अनुमानित नहि",
    },
    howItWorks: {
      title: "PACS-Ready कोना काज करैत अछि",
      subtitle:
        "बिहार मे पैक्स, अनाजक नमी आ ई टूल कोना सलाह दैत अछि — सरल भाषा मे समझू।",
      s1Title: "1. बिहार मे पैक्स (PACS) की अछि?",
      s1P1: "PACS माने प्राथमिक कृषि साख समिति। बिहार मे सरकारी खरीदक समय स्थानीय पैक्स केंद्र पंजीकृत किसान सँ धान आ गहूम कीनैत अछि।",
      s1P2: "पैक्स मे बेचबा लेल किसान पंजीकरण आ साफ, सुखाएल अनाज जरूरी होइत अछि।",
      s2Title: "2. एमएसपी (MSP) की अछि?",
      s2P1: "MSP माने न्यूनतम समर्थन मूल्य। ई सरकार द्वारा हर मौसम मे धान आ गहूम लेल तय आधार दाम अछि।",
      s2P2: "आधिकारिक एमएसपी बदलैत रहैत अछि, तेँ जखन धरि सत्यापित दर नहि देल जाइत अछि तखन धरि ई टूल अनुमानित दाम नहि देखबैत अछि।",
      s3Title: "3. अनाजक नमी किएक महत्वपूर्ण अछि",
      s3P1: "भीजल अनाज भंडार मे जल्दी खराब होइत अछि आ पैक्स केंद्र पर लौटा देल जाइत अछि।",
      s3P2: "यदि नमी मीटर अछि त रीडिंग लिखू, अन्यथा बस चुनू जे अनाज सुखाएल, हल्का नम वा भीजल अछि।",
      s4Title: "4. सुखएबाक आ मौसमक अनुमान",
      s4P1: "PACS-Ready अहाँक जिलाक 5 दिनक वर्षा देखि कए कहैत अछि जे रौद वाला दिन कहिया भेटत।",
      s4ExampleTitle: "उदाहरण (आधिकारिक नियम नहि)",
      s4ExampleDesc:
        "उदाहरण लेल हल्का नम अनाज 1-2 दिन रौद मे सूखि सकैत अछि, मुदा भीजल अनाज मे बेसी दिन आ पैक्सक कतार लेल समय लागि सकैत अछि।",
      s5Title: "5. निर्णयक 3 नियम",
      s5Intro: "प्रत्येक जाँचक बाद एहि तीन मे सँ एक सलाह भेटैत अछि:",
      r1Title: "एखन पैक्स (PACS) जाऊ",
      r1Desc:
        "अनाज सुखाएल लागि रहल अछि आ कोनो रोक नहि अछि। कागजात लए पैक्स केंद्र सँ समय पता करू।",
      r2Title: "पहिने सुखाऊ, तखन पैक्स जाऊ",
      r2Desc:
        "अनाज नम वा भीजल अछि, आ कर्जक तिथि सँ पहिने आगूक सूखल दिन मे सुखएबाक समय अछि।",
      r3Title: "स्थानीय व्यापारी केँ बेचबा पर विचार करू",
      r3Desc:
        "यदि अनाज सुखा कए पैक्स मे बेचबा सँ पहिने कर्ज देबाक अछि त तुरंत नकदी लेल स्थानीय बिक्री पर विचार कए सकैत छी।",
      cta: "एखन जाँचू",
    },
    faq: {
      title: "अक्सर पूछल जाए वाला प्रश्न",
      subtitle: "पैक्स, अनाजक तैयारी आ एहि टूलक बारे मे सरल उत्तर।",
      cta: "अपन अनाज जाँचू",
      items: [
        {
          question: "पैक्स (PACS) की अछि?",
          answer:
            "PACS स्थानीय सहकारी समिति अछि जे बिहार मे सरकारी खरीदक समय पंजीकृत किसान सँ धान आ गहूम कीनैत अछि।",
        },
        {
          question: "हमर अनाज किएक वापस भ गेल?",
          answer:
            "बेसी नमी, भूसा वा अधूरा पंजीकरणक कारण अनाज वापस भ सकैत अछि। जाए सँ पहिने अनाज सुखाएब आ साफ करब जरूरी अछि।",
        },
        {
          question: "की पंजीकरण जरूरी अछि?",
          answer:
            "हँ, पैक्स मे बेचबा लेल किसान पंजीकरण आ जमीनक कागज जरूरी होइत अछि। पक्का नहि अछि त पहिने पैक्स वा CSC सँ पता करू।",
        },
        {
          question: "की ई सलाह आधिकारिक अछि?",
          answer:
            "नहि। ई मात्र एक योजना अनुमान अछि। अंतिम निर्णय स्थानीय पैक्स कार्यालय करैत अछि।",
        },
        {
          question: "की ई ऑफलाइन काज करैत अछि?",
          answer:
            "हँ। एक बेर इंटरनेट सँ खोललाक बाद ई फोन मे सहेजल रहैत अछि आ ऑफलाइन सेहो काज करैत अछि।",
        },
        {
          question: "स्थानीय मौसम कोना उपयोग होइत अछि?",
          answer:
            "अहाँक जिलाक अनुमानित स्थानक 5 दिनक वर्षा अनुमान देखि कए सुखएबाक नीक दिन बताएल जाइत अछि।",
        },
        {
          question: "यदि कर्जक दिन नजदीक होए त?",
          answer:
            "कर्जक दिन देला पर ई देखैत अछि जे सुखा कए पैक्स मे बेचबाक समय अछि वा नहि। समय कम रहला पर व्यापारीक विकल्प देखबैत अछि।",
        },
      ],
    },
    about: {
      title: "PACS-Ready केर बारे मे",
      subtitle:
        "ई टूल की कए सकैत अछि, गोपनीयता कोना सुरक्षित रहैत अछि, आ किछु तथ्य असत्यापित किएक अछि।",
      limitsTitle: "सीमा आ अनुमान",
      limitsItems: [
        "जिलाक मौसम बिहारक 38 जिलाक अनुमानित केंद्र सँ लेल जाइत अछि। गाम-गाम मे वर्षा भिन्न भ सकैत अछि।",
        "सुखएबाक आ पैक्स बफर दिन मात्र अनुमान अछि, पक्का समय नहि।",
        "हाथ सँ अनाज देखब मात्र अंदाजा अछि। पैक्स केंद्रक नमी मशीन अंतिम निर्णय करैत अछि।",
      ],
      unverifiedTitle: "असत्यापित जानकारी",
      unverifiedP1:
        "आधिकारिक एमएसपी, नमी सीमा आ कागजात बदलैत रहैत अछि। जे सत्यापित नहि अछि ओकर पाछाँ असत्यापित बैज रहैत अछि।",
      unverifiedP2:
        "जखन एमएसपी सत्यापित नहि होइत अछि तखन ई टूल दामक अंतर नहि देखबैत अछि।",
      privacyTitle: "गोपनीयता: कोनो निजी डेटा नहि",
      privacyP1:
        "PACS-Ready अहाँक नाम, फोन, आधार वा बैंक विवरण नहि पूछैत अछि। सभ जाँच अहाँक फोन मे होइत अछि।",
      privacyP2:
        "ऑफलाइन काज लेल मात्र भाषा, अक्षरक आकार आ पिछला मौसम डिवाइस मे सहेजल जाइत अछि।",
      disclaimerTitle: "अस्वीकरण (Disclaimer)",
      disclaimerText:
        "PACS-Ready मात्र सामान्य जानकारी लेल स्वतंत्र सहायक अछि। ई कोनो सरकारी विभाग वा पैक्स सँ जुड़ल नहि अछि। स्थानीय पैक्स कार्यालय सँ नियम आ दाम पता करू।",
      cta: "जाँच टूल पर जाऊ",
    },
  },
  mag: {
    footer: {
      estimateOnly: "खाली अनुमान:",
      estimateText:
        "PACS-Ready खाली योजना बनावे ला मदद हई, सरकारी पैक्स (PACS) या एमएसपी (MSP) के आधिकारिक सलाह नइ। अपन स्थानीय पैक्स ऑफिस से नमी सीमा, दाम आ कागज जरूर पता करू।",
      privacyText: "गोपनीयता: हमनी के सर्वर पर अपने के कउनो निजी जानकारी नइ सहेजल जा हई।",
    },
    home: {
      noSignupNote:
        "साइन-अप के जरूरत नइ। बिना टाइप कएले खाली टैप से चलअ हई। एक बेर खुलला के बाद ऑफलाइन भी चलअ हई।",
      whoForHeading: "ई टूल केकरा ला हई",
      smallFarmersTitle: "छोट आ सीमांत किसान",
      smallFarmersDesc:
        "उ किसान भाई लोग ला जे लंबा कागज पढ़ले बिना या भींगल अनाज ले जा के भाड़ा गँववले बिना तुरंत साफ जवाब चाहअ हथिन।",
      offlineTitle: "कम नेटवर्क आ ऑफलाइन काम",
      offlineDesc:
        "ई अपने के फोन में जिला के पिछला मौसम सहेज लेअ हई, ताकि खेत में नेटवर्क ना रहे तभो जाँच हो सके।",
      stepsHeading: "ई 3 आसान काम में कइसे चलअ हई",
      step1Title: "फसल आ जिला चुनू",
      step1Desc:
        "धान या गेहूँ चुनू, बिहार के अपन जिला चुनू, आ बताऊ कि अनाज सूखल हई कि भींगल।",
      step2Title: "मर्जी होए त करजा के बात बताऊ",
      step2Desc:
        "बताऊ कि अपने पैक्स में रजिस्टर हई कि ना आ कुछ दिन में कउनो करजा देवे के हई का।",
      step3Title: "साफ आगू के कदम पाऊ",
      step3Desc:
        "जानू कि पहिले सुखाऊ, अभी पैक्स जाऊ, या व्यापारी के बेचू, आ कागजात के सूची देखू।",
      importantNoteTitle: "जरूरी बात",
      importantNoteDesc:
        "PACS-Ready आसान नियम आ मौसम के हिसाब से अनुमान देअ हई। ई सरकारी सलाह नइ हई। हमेशा अपन पैक्स केंद्र से सही दाम आ नमी के नियम पता करू।",
    },
    checkPage: {
      title: "अपन अनाज के तैयारी जाँचू",
      intro:
        "ई टूल अपने के फसल, अनाज के नमी, बिहार के जिला के 5 दिन के बरखा अनुमान, पैक्स रजिस्ट्रेशन आ करजा के समय के जाँच करअ हई।",
      estimateLabel: "खाली अनुमान:",
      estimateText:
        "ई खाली योजना बनावे ला मदद हई, सरकारी सलाह नइ। स्थानीय पैक्स ऑफिस से नमी सीमा, एमएसपी आ कागजात जरूर पता करू।",
      districtLabel: "जिला:",
      weatherStatusLabel: "मौसम के हाल:",
      weatherUnavailable:
        "मौसम नइ मिलल — अनुमान खाली अनाज के हाल आ करजा के हिसाब से हई।",
      checkingWording: "आसान भाषा में सारांश बन रहल हई...",
      offlineRuleSummary: "ऑफलाइन मोड: नियम वाला सारांश देखल जा रहल हई।",
      ruleSummaryNote: "नियम वाला सारांश देखल जा रहल हई।",
      priceComparisonHeading: "एमएसपी (MSP) से दाम के तुलना",
      mspHiddenNote:
        "एह टूल में अभी असली एमएसपी सत्यापित नइ हई, एही ला एमएसपी से अंतर छिपावल गेल हई।",
      mspEnterPriceNote:
        "दाम के अंतर देखे ला नीचे व्यापारी के दाम आ अनाज के वजन डालू।",
      checklistConfirmNote:
        "जाए से पहिले अपन स्थानीय पैक्स ऑफिस से सही कागजात पता कर लू।",
      cropLabel: "फसल:",
      wetnessLabel: "नमी:",
      registeredLabel: "रजिस्ट्रेशन:",
      dryingDaysLabel: "सुखावे के दिन:",
      bufferDaysLabel: "पैक्स बफर दिन:",
      totalDaysLabel: "कुल दिन:",
      firstGoodDayLabel: "पहिला सूखल दिन:",
      earliestFinishLabel: "सुखला के पहिला दिन:",
      flagsLabel: "संकेत:",
      noneLabel: "कुछ नइ",
      dayPrefix: "दिन",
      noneInForecast: "अनुमान में नइ",
      notEstimated: "अनुमान नइ",
    },
    howItWorks: {
      title: "PACS-Ready कइसे काम करअ हई",
      subtitle:
        "बिहार में पैक्स, अनाज के नमी आ ई टूल कइसे सलाह देअ हई — आसान भाषा में समझू।",
      s1Title: "1. बिहार में पैक्स (PACS) का हई?",
      s1P1: "PACS माने प्राथमिक कृषि साख समिति। बिहार में सरकारी खरीद के समय गांव के पैक्स केंद्र रजिस्टर किसानन से धान आ गेहूँ खरीदअ हई।",
      s1P2: "पैक्स में बेचे ला किसान रजिस्ट्रेशन आ साफ, सूखल अनाज जरूरी होअ हई।",
      s2Title: "2. एमएसपी (MSP) का हई?",
      s2P1: "MSP माने न्यूनतम समर्थन मूल्य। ई सरकार हर मौसम में धान आ गेहूँ ला तय करअ हई।",
      s2P2: "असली एमएसपी हर साल बदलअ हई, एही ला जब ले सत्यापित दाम ना डलाए तब ले ई टूल अटकल से कउनो दाम ना देखावअ हई।",
      s3Title: "3. अनाज के नमी काहे जरूरी हई",
      s3P1: "भींगल अनाज गोदाम में सड़ जा हई आ पैक्स केंद्र से लौटा देल जा हई। एहसे भाड़ा आ समय दुनो बरबाद होअ हई।",
      s3P2: "अगर नमी मीटर हई त रीडिंग डालू, ना त बस बताऊ कि अनाज सूखल, हल्का नम हई कि गीला।",
      s4Title: "4. सुखावे आ मौसम के अनुमान",
      s4P1: "PACS-Ready अपने के जिला के 5 दिन के बरखा देख के बतावअ हई कि धूप वाला सूखल दिन कब मिलतई।",
      s4ExampleTitle: "उदाहरण (सरकारी नियम ना)",
      s4ExampleDesc:
        "उदाहरण ला हल्का नम अनाज 1-2 दिन धूप में सूख सकअ हई, बाकिर गीला अनाज में जादे दिन आ पैक्स के लाइन ला समय लाग सकअ हई।",
      s5Title: "5. सलाह के 3 नियम",
      s5Intro: "हर जाँच के बाद तीन में से एक साफ सलाह मिलअ हई:",
      r1Title: "अभी पैक्स (PACS) जाऊ",
      r1Desc:
        "अनाज सूखल लग रहल हई आ कउनो रोक नइ हई। कागजात लेके पैक्स केंद्र से समय पता करू।",
      r2Title: "पहिले सुखाऊ, फेर पैक्स जाऊ",
      r2Desc:
        "अनाज नम या गीला हई, आ करजा से पहिले आगू आवे वाला सूखल दिन में सुखावे के समय हई।",
      r3Title: "व्यापारी के बेचे पर सोचू",
      r3Desc:
        "अगर अनाज सुखा के पैक्स में बेचे से पहिले करजा देवे के हई, त तुरंत पइसा ला व्यापारी के बेचे पर सोच सकअ हई।",
      cta: "अभी जाँचू",
    },
    faq: {
      title: "अक्सर पूछल जाए वाला सवाल",
      subtitle: "पैक्स, अनाज के तैयारी आ एह टूल के बारे में आसान जवाब।",
      cta: "अपन अनाज जाँचू",
      items: [
        {
          question: "पैक्स (PACS) का हई?",
          answer:
            "PACS गांव के सहकारी समिति हई जे बिहार में सरकारी खरीद के मौसम में किसानन से धान आ गेहूँ खरीदअ हई।",
        },
        {
          question: "हमर अनाज काहे लौट गेलई?",
          answer:
            "जादे नमी, भूसा-कचरा या अधूरा रजिस्ट्रेशन के चलते अनाज लौटा देल जा हई। जाए से पहिले सुखावल आ साफ कएल जरूरी हई।",
        },
        {
          question: "का रजिस्ट्रेशन जरूरी हई?",
          answer:
            "हाँ, पैक्स में बेचे ला किसान रजिस्ट्रेशन आ जमीन के कागज जरूरी होअ हई। पक्का नइ हई त जाए से पहिले पैक्स या CSC से पता करू।",
        },
        {
          question: "का ई सरकारी सलाह हई?",
          answer:
            "नइ। ई अपने के जवाब आ मौसम के हिसाब से खाली एक अनुमान हई। असली नियम पैक्स ऑफिस तय करअ हई।",
        },
        {
          question: "का ई बिना इंटरनेट के चलतई?",
          answer:
            "हाँ। एक बेर इंटरनेट से खोलला के बाद ई फोन में सहेज हो जा हई आ ऑफलाइन भी काम करअ हई।",
        },
        {
          question: "मौसम कइसे देखल जा हई?",
          answer:
            "अपने के जिला के अनुमानित जगह से 5 दिन के बरखा अनुमान देख के सुखावे के सही दिन बतावल जा हई।",
        },
        {
          question: "अगर करजा के दिन नजदीक होए त?",
          answer:
            "करजा के दिन डलला पर ई देखअ हई कि सुखा के पैक्स में बेचे भर समय हई कि ना। समय कम होए त व्यापारी के विकल्प देखावअ हई।",
        },
      ],
    },
    about: {
      title: "PACS-Ready के बारे में",
      subtitle:
        "ई टूल का कर सकअ हई, अपने के जानकारी कइसे सुरक्षित हई, आ कुछ बात असत्यापित काहे हई।",
      limitsTitle: "सीमा आ अनुमान",
      limitsItems: [
        "जिला के मौसम बिहार के 38 जिला के मोटा-मोटी केंद्र से लेल जा हई। गांव में बरखा अलग हो सकअ हई।",
        "सुखावे आ पैक्स के दिन खाली अनुमान हई, पक्का समय ना।",
        "हाथ से छू के देखल खाली अंदाजा हई। पैक्स के नमी मशीन ही आखिरी फैसला करअ हई।",
      ],
      unverifiedTitle: "असत्यापित जानकारी",
      unverifiedP1:
        "असली एमएसपी, नमी सीमा आ कागज के सूची बदलत रहअ हई। जे बात पक्का नइ हई ओकरा पर असत्यापित लिखल हई।",
      unverifiedP2:
        "जब एमएसपी पक्का ना होए त ई टूल पइसा के अंतर ना देखावअ हई।",
      privacyTitle: "गोपनीयता: कउनो निजी जानकारी ना",
      privacyP1:
        "ई टूल अपने के नाम, फोन, आधार या बैंक खाता ना पूछअ हई। सब जाँच अपने के फोन में ही होअ हई।",
      privacyP2:
        "ऑफलाइन चलावे ला खाली भासा, अक्षर आ पिछला मौसम फोन में सहेज होअ हई।",
      disclaimerTitle: "जरूरी सूचना (Disclaimer)",
      disclaimerText:
        "PACS-Ready खाली जानकारी ला बनल मददगार टूल हई। ई कउनो सरकारी विभाग या पैक्स से जुड़ल नइ हई। हमेशा स्थानीय पैक्स ऑफिस से नियम आ दाम पता करू।",
      cta: "जाँच टूल पर जाऊ",
    },
  },
};
