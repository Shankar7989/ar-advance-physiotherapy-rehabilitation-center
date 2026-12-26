const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && !event.target.classList.contains("button")) {
      menuToggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const translations = {
  te: {
    topline: "అనంతపురంలో ఫిజియోథెరపీ మరియు పునరావాస సేవలు",
    topCall: "అపాయింట్‌మెంట్ కోసం కాల్ చేయండి",
    navCare: "మా సేవలు",
    navApproach: "మా విధానం",
    navServices: "చికిత్సలు",
    navTeam: "మా బృందం",
    navVisit: "చిరునామా",
    navBook: "అపాయింట్‌మెంట్ బుక్ చేయండి",
    heroEyebrow: "మీ కదలికలకు తోడుగా ఉండే సంరక్షణ",
    heroHeadlineFirst: "మరింత నమ్మకంగా కదలండి.",
    heroHeadlineSecond: "మీ లక్ష్యాల వైపు సాగండి.",
    heroDescription: "అనంతపురంలో మీ అవసరాలు, లక్ష్యాలకు అనుగుణంగా వ్యక్తిగత ఫిజియోథెరపీ మరియు పునరావాస సేవలు. మీ ప్రయాణాన్ని ఒక స్పష్టమైన ప్రణాళికతో ప్రారంభించండి.",
    heroCall: "మా బృందంతో మాట్లాడండి",
    heroExplore: "మా సేవలను చూడండి",
    heroNoteTitle: "వ్యక్తిగత శ్రద్ధ, ఆచరణాత్మక మార్గదర్శకం",
    heroNoteText: "మీ పునరావాస ప్రయాణంలోని ప్రతి దశలో",
    heroBottomFirst: "మీ ఆరోగ్యం. మీ వేగం.",
    heroBottomSecond: "తదుపరి అడుగును కలిసి వేయండి",
    trustListen: "ముందుగా మీ మాట వింటాం",
    trustPlan: "స్పష్టమైన ప్రణాళిక",
    trustPace: "మీ వేగానికి తగిన పురోగతి",
    trustMove: "కదలికకు తోడ్పాటు",
    careEyebrow: "మేము ఎలా సహాయపడగలం",
    careHeadlineFirst: "మీ కదలికకు తగిన",
    careHeadlineSecond: "వ్యక్తిగత సంరక్షణ.",
    careIntro: "నొప్పి, క్రీడా గాయం లేదా బలాన్ని తిరిగి పొందడం—ముందుగా మీ అవసరాలను అర్థం చేసుకోవడమే మా సంరక్షణలో మొదటి అడుగు.",
    carePainTitle: "నొప్పి మరియు కదలిక సంరక్షణ",
    carePainText: "మీ అంచనా, సౌకర్యం మరియు లక్ష్యాలను బట్టి రోజువారీ కదలిక సమస్యలకు వ్యక్తిగత ప్రణాళిక.",
    careSportsTitle: "క్రీడా గాయాల పునరావాసం",
    careSportsText: "నమ్మకం, శక్తి మరియు కార్యకలాపాలకు సురక్షితంగా తిరిగి చేరడంపై దృష్టి పెట్టిన దశలవారీ పునరావాసం.",
    careStrengthTitle: "బలం మరియు కోలుకునే ప్రక్రియ",
    careStrengthText: "బలం పెంచుకోవడానికి, రోజువారీ లక్ష్యాల వైపు సాగడానికి మార్గదర్శక వ్యాయామాలు మరియు పునరావాస సహాయం.",
    careAsk: "సేవల గురించి అడగండి",
    careDisclaimer: "వ్యక్తిగత అంచనా తర్వాత తగిన సంరక్షణ గురించి మీ ఫిజియోథెరపిస్ట్ వివరిస్తారు. ఫలితాలు వ్యక్తిని బట్టి మారవచ్చు.",
    servicesEyebrow: "అంచనా మరియు పునరావాసం",
    servicesHeadlineFirst: "కదలికను అర్థం చేసుకోండి.",
    servicesHeadlineSecond: "బలంగా ముందుకు సాగండి.",
    servicesIntro: "వ్యక్తిగత అంచనా తర్వాతే సంరక్షణ నిర్ణయించబడుతుంది. కదలిక విశ్లేషణ, వ్యాయామ చికిత్స మరియు పలు పరిస్థితులలో ఫిజియోథెరపీ సహాయం గురించి తెలుసుకోండి.",
    methodBiomechTitle: "బయోమెకానికల్ విశ్లేషణ",
    methodBiomechText: "మీ ఫిజియోథెరపీ ప్రణాళికకు తోడ్పడేందుకు నిలబడటం, నడక, సమతుల్యత మరియు కదలిక విధానాలను పరిశీలిస్తాం. ఇది వైద్య నిర్ధారణకు ప్రత్యామ్నాయం కాదు.",
    methodExerciseTitle: "వ్యాయామ చికిత్స",
    methodExerciseText: "మీ అంచనా మరియు పురోగతిని బట్టి బలం, వశ్యత, సమతుల్యత మరియు రోజువారీ పనుల కోసం వ్యక్తిగత వ్యాయామాలు.",
    methodPostureTitle: "భంగిమ మరియు వెన్నెముక అమరిక",
    methodPostureText: "స్కోలియోసిస్ లేదా కైఫోసిస్ వంటి వెన్నెముక అమరిక తేడాలతో సహా భంగిమ సంబంధిత సమస్యలకు తగిన అంచనా మరియు మార్గదర్శకం.",
    conditionsEyebrow: "మేము అంచనా చేయగల పరిస్థితులు",
    conditionsIntro: "ఫిజియోథెరపిస్ట్‌తో చర్చించగల కొన్ని సాధారణ సమస్యలు:",
    conditionOrthoTitle: "ఎముకలు మరియు కీళ్లు",
    conditionOrthoText: "వెన్ను లేదా మెడ నొప్పి, కీళ్ల బిగుతు, ఆర్థరైటిస్, బెణుకులు, ఎముక విరిగిన తర్వాత కోలుకోవడం మరియు శస్త్రచికిత్స అనంతర పునరావాసం.",
    conditionNeuroTitle: "నాడీ సంబంధిత పునరావాసం",
    conditionNeuroText: "స్ట్రోక్ తర్వాత, పార్కిన్సన్స్ వ్యాధిలో లేదా ఇతర నాడీ సమస్యలతో కదలిక, సమతుల్యత మరియు సమన్వయ లక్ష్యాలకు సహాయం.",
    conditionCardioTitle: "గుండె మరియు శ్వాసకోశ సంరక్షణ",
    conditionCardioText: "శ్వాస, ఓర్పు మరియు కార్యకలాపాలకు సహాయం. గుండె పునరావాసం మీ వైద్యుడి సూచన మరియు అనుమతితోనే చేయాలి.",
    conditionGeriatricTitle: "వృద్ధుల సంరక్షణ",
    conditionGeriatricText: "సమతుల్యత, పడిపోవడాన్ని తగ్గించడం, బలం, కదలిక మరియు రోజువారీ పనులపై నమ్మకం పెంపొందించేందుకు సహాయం.",
    conditionSportsTitle: "క్రీడలకు సంబంధించిన సమస్యలు",
    conditionSportsText: "క్రీడా బెణుకులు, కండరాల లాగుడు మరియు అధిక వినియోగ గాయాలకు పునరావాసం; దశలవారీగా క్రీడలకు తిరిగి చేరే ప్రణాళిక.",
    conditionsNote: "ఇవి ఉదాహరణలు మాత్రమే; వైద్య నిర్ధారణ లేదా చికిత్స హామీ కాదు. తగిన సేవలు అంచనా మరియు అవసరమైనప్పుడు వైద్యుడి సలహాపై ఆధారపడి ఉంటాయి. అత్యవసర లక్షణాలుంటే అత్యవసర వైద్య సహాయం పొందండి.",
    approachEyebrow: "ముందుకు వెళ్లే స్పష్టమైన మార్గం",
    approachHeadlineFirst: "మంచి సంరక్షణ",
    approachHeadlineSecond: "ప్రారంభమయ్యేది ",
    approachHeadlineEm: "మాట్లాడటంతో.",
    approachLead: "ప్రతి ఒక్కరి కదలిక, కోలుకునే విధానం మరియు లక్ష్యాలు వేర్వేరు. మీరు ఎక్కడున్నారు, ఏం సాధించాలనుకుంటున్నారు అన్నది తెలుసుకోవడానికి మేము సమయం కేటాయిస్తాం.",
    stepOneTitle: "మీ అవసరాలను అర్థం చేసుకోవడం",
    stepOneText: "మీ సమస్యలు, ఆరోగ్య చరిత్ర మరియు తిరిగి చేయాలనుకునే పనుల గురించి మాట్లాడుకుందాం.",
    stepTwoTitle: "ఆచరణాత్మక ప్రణాళిక రూపొందించడం",
    stepTwoText: "మీ సంరక్షణలో ఏమి ఉంటుందో తెలుసుకోండి; ప్రతి దశలో ప్రశ్నలు అడగండి.",
    stepThreeTitle: "పురోగతిని కలిసి సమీక్షించడం",
    stepThreeText: "మీ నమ్మకం పెరుగుతున్న కొద్దీ లక్ష్యాలకు అనుగుణంగా ప్రణాళికను మార్చుకుందాం.",
    approachCall: "మాట్లాడటం ప్రారంభించండి",
    equipmentEyebrow: "క్లినిక్ సాంకేతిక పరికరాలు",
    equipmentHeadlineFirst: "ఆధునిక పరికరాలు.",
    equipmentHeadlineSecond: "శ్రద్ధతో కూడిన సంరక్షణ.",
    equipmentIntro: "పునరావాస పరికరాలను మీ సంరక్షణ ప్రణాళికలో భాగంగా ఉపయోగిస్తాం. మీకు ఏది తగినదో ఫిజియోథెరపిస్ట్ వివరిస్తారు.",
    equipmentTagline: "అధునాతన ఫిజియోథెరపీ పరికరాలను అనంతపురానికి తీసుకువస్తున్నాం.",
    equipmentLaser: "క్లాస్ 4 లేజర్",
    equipmentTecar: "టెకార్ థెరపీ",
    equipmentShockwave: "షాక్‌వేవ్ థెరపీ",
    equipmentNote: "మీ ఫిజియోథెరపిస్ట్ తగినదిగా భావించినప్పుడే పరికరాలు మరియు పద్ధతులు ఉపయోగిస్తారు.",
    teamEyebrow: "మా బృందం",
    teamHeadlineFirst: "మా",
    teamHeadlineSecond: "ఫిజియోథెరపిస్టులు.",
    doctorStoryEyebrow: "డా. ఎం. రవిశంకర్ గురించి",
    doctorStoryHeadlineFirst: "సవాళ్లతో కూడిన",
    doctorStoryHeadlineSecond: "పునరావాసానికి అనుభవం.",
    doctorStoryText: "ఆరు సంవత్సరాల ఫిజియోథెరపీ అనుభవంతో, డా. ఎం. రవిశంకర్ కదలిక మరియు పునరావాస అవసరాలను అంచనా ఆధారంగా పరిశీలిస్తారు. ప్రతి వ్యక్తి లక్ష్యాలను అర్థం చేసుకుని, ప్రణాళికను వివరించి, పురోగతిని కలిసి సమీక్షిస్తారు.",
    doctorStoryNote: "ప్రతి సంరక్షణ ప్రణాళిక వ్యక్తిగతమైనది. అంచనా తర్వాత తగిన ఎంపికలను మీ ఫిజియోథెరపిస్ట్‌తో చర్చించండి.",
    experienceEyebrow: "మీరు ఆశించవచ్చేది",
    experienceHeadlineFirst: "మీరు కేంద్రంగా ఉండే",
    experienceHeadlineSecond: "సంరక్షణ.",
    experienceIntro: "మీ మాట వినడం, తదుపరి దశ ఏమిటో స్పష్టంగా తెలుసుకోవడం ప్రతి సందర్శనలో ముఖ్యం.",
    experienceCall: "మా బృందంతో మాట్లాడండి",
    promiseOneTitle: "మీ మాట వినడానికి సమయం",
    promiseOneText: "మీ లక్ష్యాలు, ప్రశ్నలకు సంభాషణలో స్థానం ఉంటుంది.",
    promiseTwoTitle: "మీకు అర్థమయ్యే ప్రణాళిక",
    promiseTwoText: "ప్రశ్నలు అడగడానికి అవకాశం, స్పష్టమైన వివరణలు.",
    promiseThreeTitle: "మీ వేగానికి తగిన పురోగతి",
    promiseThreeText: "మీ అవసరాల ఆధారంగా సంరక్షణను సమీక్షిస్తూ ముందుకు సాగుతాం.",
    reviewsEyebrow: "రోగుల అభిప్రాయాలు",
    reviewsHeadlineFirst: "నిజమైన అనుభవాలు.",
    reviewsHeadlineSecond: "అనుమతితో పంచుకుంటాం.",
    reviewsIntro: "అభిప్రాయం దాన్ని పంచుకునే వ్యక్తిదే. నిజమైన రోగుల నుంచి, వారి అనుమతితో వచ్చిన సమీక్షలనే ప్రచురిస్తాం.",
    reviewsEmptyTitle: "మీ అనుభవం ముఖ్యం.",
    reviewsEmptyText: "రోగులు పంచుకోవడానికి అంగీకరించిన తర్వాత ధృవీకరించిన సమీక్షలు ఇక్కడ కనిపిస్తాయి. ఇక్కడ 40 వరకు సమీక్షలు స్క్రోల్ అవుతాయి.",
    reviewsShare: "క్లినిక్‌తో అభిప్రాయం పంచుకోండి",
    visitEyebrow: "మీరు సిద్ధంగా ఉన్నప్పుడు",
    visitHeadlineFirst: "తదుపరి అడుగు",
    visitHeadlineSecond: "కలిసి వేద్దాం.",
    visitIntro: "అనంతపురంలో ఫిజియోథెరపిస్ట్ కోసం చూస్తున్నారా? ప్రశ్న అడగడానికి లేదా సందర్శన ఏర్పాటు చేసుకోవడానికి మమ్మల్ని సంప్రదించండి.",
    contactCall: "కాల్ చేయండి",
    contactAlternate: "ప్రత్యామ్నాయ నంబర్",
    contactEmail: "ఈమెయిల్",
    contactLocation: "చిరునామా",
    youtubeLink: "మా యూట్యూబ్ ఛానెల్‌ను చూడండి",
    instagramLink: "ఇన్‌స్టాగ్రామ్‌లో డా. ఎం. రవిశంకర్‌ను అనుసరించండి",
    finalEyebrow: "మీ తదుపరి ప్రయాణం ఇక్కడ మొదలవుతుంది",
    finalHeadlineFirst: "చిన్న అడుగులే",
    finalHeadlineSecond: "ముందుకు నడిపిస్తాయి.",
    finalCall: "79896 91596కు కాల్ చేయండి",
    offerEyebrow: "క్లినిక్ ఆఫర్",
    offerHeadline: "ఈ కోడ్‌తో 10% తగ్గింపు",
    offerNote: "క్లినిక్‌ను సంప్రదించినప్పుడు ఈ కోడ్ చెప్పండి. వర్తించే సేవలు మరియు నిబంధనలను ఫోన్‌లో నిర్ధారించుకోండి; వెబ్‌సైట్‌లో తగ్గింపు ఆటోమేటిక్‌గా వర్తించదు.",
    offerCopy: "ఆఫర్ కోడ్ కాపీ చేయండి",
    copySuccess: "కోడ్ కాపీ అయింది.",
    copyFailure: "కోడ్‌ను Recovery10% గా చేతితో కాపీ చేయండి.",
    footerDescription: "అనంతపురం, ఆంధ్రప్రదేశ్‌లో శ్రద్ధతో కూడిన ఫిజియోథెరపీ మరియు పునరావాస సేవలు.",
    footerExplore: "చూడండి",
    footerContact: "సంప్రదించండి",
    footerEmail: "క్లినిక్‌కు ఈమెయిల్ చేయండి",
    footerFollow: "మమ్మల్ని అనుసరించండి",
    footerDisclaimer: "ప్రతి సంరక్షణ వ్యక్తిగతం. అంచనా తర్వాత ప్రణాళికను చర్చిస్తాం.",
    mobileCall: "బుక్ చేయడానికి కాల్ చేయండి"
  },
  hi: {
    topline: "अनंतपुर में फिजियोथेरेपी और पुनर्वास सेवाएँ",
    topCall: "अपॉइंटमेंट के लिए कॉल करें",
    navCare: "हमारी सेवाएँ",
    navApproach: "हमारा तरीका",
    navServices: "उपचार",
    navTeam: "हमारी टीम",
    navVisit: "पता",
    navBook: "अपॉइंटमेंट बुक करें",
    heroEyebrow: "आपकी गतिविधि के साथ चलने वाली देखभाल",
    heroHeadlineFirst: "और भरोसे के साथ आगे बढ़ें।",
    heroHeadlineSecond: "अपने लक्ष्य की ओर लौटें।",
    heroDescription: "अनंतपुर में आपकी ज़रूरतों और लक्ष्यों के अनुसार व्यक्तिगत फिजियोथेरेपी और पुनर्वास। स्पष्ट योजना के साथ अपनी यात्रा शुरू करें।",
    heroCall: "हमारी टीम से बात करें",
    heroExplore: "हमारी सेवाएँ देखें",
    heroNoteTitle: "व्यक्तिगत देखभाल, उपयोगी मार्गदर्शन",
    heroNoteText: "आपकी रिकवरी के हर कदम पर",
    heroBottomFirst: "आपका स्वास्थ्य। आपकी गति।",
    heroBottomSecond: "अगला कदम साथ मिलकर लें",
    trustListen: "पहले आपकी बात सुनें",
    trustPlan: "स्पष्ट योजना बनाएँ",
    trustPace: "आपकी गति से प्रगति",
    trustMove: "गतिशील रहने में मदद",
    careEyebrow: "हम कैसे मदद कर सकते हैं",
    careHeadlineFirst: "आपकी गतिविधि के लिए",
    careHeadlineSecond: "व्यक्तिगत देखभाल।",
    careIntro: "दर्द, खेल की चोट या ताकत वापस पाने की कोशिश—देखभाल की शुरुआत आपकी ज़रूरतों को समझने से होती है।",
    carePainTitle: "दर्द और गतिशीलता की देखभाल",
    carePainText: "आपके आकलन, आराम और लक्ष्यों के अनुसार रोज़मर्रा की गतिविधियों के लिए व्यक्तिगत योजना।",
    careSportsTitle: "खेल की चोटों का पुनर्वास",
    careSportsText: "आत्मविश्वास, क्षमता और गतिविधि में सोच-समझकर वापसी पर केंद्रित चरणबद्ध पुनर्वास।",
    careStrengthTitle: "ताकत और रिकवरी",
    careStrengthText: "ताकत बढ़ाने और रोज़मर्रा के लक्ष्यों की ओर बढ़ने के लिए निर्देशित व्यायाम और पुनर्वास सहायता।",
    careAsk: "सेवाओं के बारे में पूछें",
    careDisclaimer: "व्यक्तिगत आकलन के बाद आपका फिजियोथेरेपिस्ट उपयुक्त देखभाल समझाएगा। परिणाम व्यक्ति के अनुसार अलग हो सकते हैं।",
    servicesEyebrow: "आकलन और पुनर्वास",
    servicesHeadlineFirst: "गतिविधि को समझें।",
    servicesHeadlineSecond: "ताकत के साथ लौटें।",
    servicesIntro: "देखभाल व्यक्तिगत आकलन के बाद तय की जाती है। मूवमेंट विश्लेषण, व्यायाम चिकित्सा और विभिन्न स्थितियों में सहायता के बारे में जानें।",
    methodBiomechTitle: "बायोमैकेनिकल विश्लेषण",
    methodBiomechText: "फिजियोथेरेपी योजना बनाने में मदद के लिए मुद्रा, चाल, संतुलन और गतिविधि के तरीकों का आकलन। यह चिकित्सकीय निदान का विकल्प नहीं है।",
    methodExerciseTitle: "व्यायाम चिकित्सा",
    methodExerciseText: "ताकत, लचीलापन, संतुलन और रोज़मर्रा के कामों के लिए व्यक्तिगत व्यायाम, जिन्हें आपके आकलन और प्रगति के अनुसार बदला जाता है।",
    methodPostureTitle: "मुद्रा और रीढ़ की स्थिति",
    methodPostureText: "मुद्रा संबंधी चिंताओं और रीढ़ की स्थिति में अंतर, जैसे स्कोलियोसिस या काइफोसिस, के लिए उपयुक्त आकलन और मार्गदर्शन।",
    conditionsEyebrow: "जिन स्थितियों का आकलन किया जा सकता है",
    conditionsIntro: "कुछ सामान्य समस्याएँ जिन पर फिजियोथेरेपिस्ट से बात की जा सकती है:",
    conditionOrthoTitle: "हड्डी और जोड़",
    conditionOrthoText: "पीठ या गर्दन का दर्द, जोड़ों में अकड़न, गठिया, मोच, फ्रैक्चर के बाद रिकवरी और सर्जरी के बाद पुनर्वास।",
    conditionNeuroTitle: "न्यूरोलॉजिकल पुनर्वास",
    conditionNeuroText: "स्ट्रोक के बाद, पार्किंसंस रोग या अन्य तंत्रिका संबंधी स्थितियों में गतिविधि, संतुलन और समन्वय के लक्ष्य।",
    conditionCardioTitle: "हृदय और श्वसन देखभाल",
    conditionCardioText: "साँस, सहनशक्ति और गतिविधि के लक्ष्य। हृदय पुनर्वास के लिए आपके डॉक्टर की सलाह और अनुमति ज़रूरी है।",
    conditionGeriatricTitle: "वृद्धजन देखभाल",
    conditionGeriatricText: "संतुलन, गिरने का जोखिम कम करने, ताकत, गतिशीलता और रोज़मर्रा के कामों में आत्मविश्वास के लिए सहायता।",
    conditionSportsTitle: "खेल से जुड़ी समस्याएँ",
    conditionSportsText: "खेल के दौरान मोच, खिंचाव और अधिक उपयोग से हुई चोटों का पुनर्वास तथा धीरे-धीरे खेल में वापसी की योजना।",
    conditionsNote: "ये केवल उदाहरण हैं, निदान या उपचार की गारंटी नहीं। उपयुक्तता आकलन और ज़रूरत पड़ने पर डॉक्टर की सलाह पर निर्भर है। आपात लक्षणों में तुरंत चिकित्सा सहायता लें।",
    approachEyebrow: "आगे बढ़ने का स्पष्ट तरीका",
    approachHeadlineFirst: "अच्छी देखभाल",
    approachHeadlineSecond: "शुरू होती है ",
    approachHeadlineEm: "बातचीत से।",
    approachLead: "हर व्यक्ति की गतिविधि, रिकवरी और लक्ष्य अलग होते हैं। हम यह समझने के लिए समय लेते हैं कि आप कहाँ हैं और क्या हासिल करना चाहते हैं।",
    stepOneTitle: "आपकी ज़रूरतें समझना",
    stepOneText: "आपकी चिंताओं, स्वास्थ्य इतिहास और उन गतिविधियों पर बात करें जिन्हें आप फिर से करना चाहते हैं।",
    stepTwoTitle: "व्यावहारिक योजना तय करना",
    stepTwoText: "जानें कि आपकी देखभाल में क्या शामिल है और हर चरण में सवाल पूछें।",
    stepThreeTitle: "प्रगति की साथ में समीक्षा",
    stepThreeText: "आत्मविश्वास बढ़ने और लक्ष्यों के अनुसार योजना में बदलाव करें।",
    approachCall: "बातचीत शुरू करें",
    equipmentEyebrow: "क्लिनिक की तकनीक",
    equipmentHeadlineFirst: "आधुनिक उपकरण।",
    equipmentHeadlineSecond: "सोच-समझकर देखभाल।",
    equipmentIntro: "पुनर्वास उपकरणों का उपयोग आपकी देखभाल योजना के हिस्से के रूप में किया जाता है। आपका फिजियोथेरेपिस्ट बताएगा कि आपके लिए क्या उपयुक्त हो सकता है।",
    equipmentTagline: "अनंतपुर में उन्नत फिजियोथेरेपी उपकरण ला रहे हैं।",
    equipmentLaser: "क्लास 4 लेज़र",
    equipmentTecar: "टेकार थेरेपी",
    equipmentShockwave: "शॉकवेव थेरेपी",
    equipmentNote: "उपकरण और तकनीकें तभी उपयोग की जाती हैं जब आपका फिजियोथेरेपिस्ट उन्हें उपयुक्त माने।",
    teamEyebrow: "हमारी टीम",
    teamHeadlineFirst: "हमारे",
    teamHeadlineSecond: "फिजियोथेरेपिस्ट।",
    doctorStoryEyebrow: "डॉ. एम. रविशंकर के बारे में",
    doctorStoryHeadlineFirst: "चुनौतीपूर्ण रिकवरी के",
    doctorStoryHeadlineSecond: "लिए अनुभव।",
    doctorStoryText: "छह वर्षों के फिजियोथेरेपी अनुभव के साथ, डॉ. एम. रविशंकर जटिल गतिविधि और पुनर्वास संबंधी ज़रूरतों के लिए आकलन-आधारित तरीका अपनाते हैं। वे हर व्यक्ति के लक्ष्य समझते हैं, योजना बताते हैं और प्रगति की साथ में समीक्षा करते हैं।",
    doctorStoryNote: "हर देखभाल योजना व्यक्तिगत होती है। आकलन के बाद उपयुक्त विकल्पों पर अपने फिजियोथेरेपिस्ट से बात करें।",
    experienceEyebrow: "आप क्या उम्मीद कर सकते हैं",
    experienceHeadlineFirst: "आपको केंद्र में रखने वाली",
    experienceHeadlineSecond: "देखभाल।",
    experienceIntro: "हर मुलाकात में आपकी बात सुनी जाए और अगला कदम स्पष्ट हो—यह महत्वपूर्ण है।",
    experienceCall: "हमारी टीम से बात करें",
    promiseOneTitle: "आपकी बात सुनने का समय",
    promiseOneText: "आपके लक्ष्य और सवाल बातचीत का हिस्सा हैं।",
    promiseTwoTitle: "आसान भाषा में योजना",
    promiseTwoText: "स्पष्ट जानकारी और सवाल पूछने की पूरी जगह।",
    promiseThreeTitle: "आपकी गति से प्रगति",
    promiseThreeText: "आपकी ज़रूरतों के अनुसार देखभाल की समीक्षा होती रहेगी।",
    reviewsEyebrow: "मरीज़ों की प्रतिक्रिया",
    reviewsHeadlineFirst: "असली अनुभव।",
    reviewsHeadlineSecond: "अनुमति से साझा।",
    reviewsIntro: "प्रतिक्रिया उसे साझा करने वाले व्यक्ति की है। हम केवल वास्तविक मरीज़ों की अनुमति से मिली समीक्षाएँ प्रकाशित करते हैं।",
    reviewsEmptyTitle: "आपका अनुभव महत्वपूर्ण है।",
    reviewsEmptyText: "मरीज़ों की सहमति मिलने के बाद सत्यापित समीक्षाएँ यहाँ दिखाई देंगी। यहाँ 40 तक समीक्षाएँ स्क्रॉल हो सकती हैं।",
    reviewsShare: "क्लिनिक के साथ प्रतिक्रिया साझा करें",
    visitEyebrow: "जब आप तैयार हों",
    visitHeadlineFirst: "अगला कदम",
    visitHeadlineSecond: "साथ मिलकर लें।",
    visitIntro: "अनंतपुर में फिजियोथेरेपिस्ट ढूँढ रहे हैं? सवाल पूछने या मुलाकात तय करने के लिए संपर्क करें।",
    contactCall: "कॉल करें",
    contactAlternate: "वैकल्पिक नंबर",
    contactEmail: "ईमेल",
    contactLocation: "स्थान",
    youtubeLink: "हमारा YouTube चैनल देखें",
    instagramLink: "Instagram पर डॉ. एम. रविशंकर को फ़ॉलो करें",
    finalEyebrow: "आपकी अगली शुरुआत यहाँ से",
    finalHeadlineFirst: "छोटे कदम भी",
    finalHeadlineSecond: "आगे ले जाते हैं।",
    finalCall: "79896 91596 पर कॉल करें",
    offerEyebrow: "क्लिनिक ऑफ़र",
    offerHeadline: "कोड से 10% की छूट",
    offerNote: "क्लिनिक से संपर्क करते समय यह कोड बताएँ। लागू सेवाओं और शर्तों की पुष्टि कॉल करके करें; वेबसाइट छूट अपने-आप लागू नहीं करती।",
    offerCopy: "ऑफ़र कोड कॉपी करें",
    copySuccess: "कोड कॉपी हो गया।",
    copyFailure: "Recovery10% कोड को हाथ से कॉपी करें।",
    footerDescription: "अनंतपुर, आंध्र प्रदेश में सोच-समझकर दी जाने वाली फिजियोथेरेपी और पुनर्वास सेवाएँ।",
    footerExplore: "जानें",
    footerContact: "संपर्क करें",
    footerEmail: "क्लिनिक को ईमेल करें",
    footerFollow: "हमसे जुड़ें",
    footerDisclaimer: "देखभाल व्यक्तिगत होती है। आकलन के बाद योजना पर चर्चा होगी।",
    mobileCall: "बुक करने के लिए कॉल करें"
  }
};

const languageSelect = document.querySelector("#language-select");
const translatableElements = document.querySelectorAll("[data-i18n]");

translatableElements.forEach((element) => {
  element.dataset.englishText = element.textContent;
});

if (languageSelect) {
  languageSelect.addEventListener("change", () => {
    const language = languageSelect.value;
    const selectedTranslations = translations[language];
    document.documentElement.lang = language;

    translatableElements.forEach((element) => {
      const key = element.dataset.i18n;
      element.textContent = selectedTranslations?.[key] ?? element.dataset.englishText;
    });
  });
}

const patientReviews = [];
const reviewTrack = document.querySelector("[data-review-track]");
const reviewEmptyState = document.querySelector("[data-review-empty]");

if (reviewTrack) {
  const reviews = patientReviews
    .filter((review) => typeof review.name === "string" && typeof review.text === "string" && review.name.trim() && review.text.trim())
    .slice(0, 40);

  if (reviews.length > 0) {
    const createReviewGroup = () => {
      const group = document.createElement("div");
      group.className = "review-group";
      group.setAttribute("role", "list");

      reviews.forEach((review) => {
        const card = document.createElement("article");
        card.className = "review-card";
        card.setAttribute("role", "listitem");

        const quote = document.createElement("blockquote");
        quote.textContent = review.text;

        const author = document.createElement("cite");
        author.textContent = review.name;

        card.append(quote, author);
        group.append(card);
      });

      return group;
    };

    const firstGroup = createReviewGroup();
    const secondGroup = createReviewGroup();
    secondGroup.setAttribute("aria-hidden", "true");
    reviewTrack.classList.add("has-reviews");
    reviewTrack.append(firstGroup, secondGroup);
    if (reviewEmptyState) {
      reviewEmptyState.hidden = true;
    }
  }

  const copyCodeButton = document.querySelector("[data-copy-code]");
  const copyCodeStatus = document.querySelector("[data-copy-status]");
  if (copyCodeButton && copyCodeStatus) {
    copyCodeButton.addEventListener("click", async () => {
      const language = languageSelect?.value ?? "en";
      try {
        await navigator.clipboard.writeText(copyCodeButton.dataset.copyCode);
        copyCodeStatus.textContent = translations[language]?.copySuccess ?? "Offer code copied.";
      } catch {
        copyCodeStatus.textContent = translations[language]?.copyFailure ?? "Copy the code manually: Recovery10%.";
      }
    });
  }
}
