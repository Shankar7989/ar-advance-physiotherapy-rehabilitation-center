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
    navExercises: "వ్యాయామాలు",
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
    exerciseEyebrow: "కదలిక మరియు పునరావాసం",
    exerciseHeadlineFirst: "మా",
    exerciseHeadlineSecond: "వ్యాయామాల జాబితా.",
    exerciseIntro: "వెన్నెముక మరియు ప్రధాన శరీర భాగాల కోసం కదలిక, స్ట్రెచింగ్ మరియు బలపరిచే వ్యాయామాలను చూడండి. మీ ఫిజియోథెరపిస్ట్ సూచనతో వ్యాయామాలను ఎంచుకోండి.",
    exerciseSafetyTitle: "వ్యాయామానికి ముందు చదవండి",
    exerciseSafetyText: "ఈ సాధారణ సమాచారం వ్యక్తిగత చికిత్సా ప్రణాళిక కాదు. ముఖ్యంగా శస్త్రచికిత్స, గాయం, గర్భధారణ లేదా దీర్ఘకాలిక ఆరోగ్య సమస్య ఉన్నప్పుడు, ఏ కదలికలు మీకు సరిపోతాయో ఫిజియోథెరపిస్ట్‌ను అడగండి. నొప్పి, తల తిరగడం, తిమ్మిరి, బలహీనత లేదా శ్వాస ఇబ్బంది పెరిగితే ఆపి వైద్య సలహా పొందండి.",
    exerciseSearchLabel: "వ్యాయామం లేదా శరీర భాగం ద్వారా వెతకండి",
    exerciseRegionLabel: "శరీర భాగం",
    exerciseAllRegions: "అన్ని భాగాలు",
    exerciseRegionNeck: "మెడ",
    exerciseRegionJaw: "దవడ (TMJ)",
    exerciseRegionShoulder: "భుజం",
    exerciseRegionElbow: "మోచేయి, మణికట్టు మరియు చేయి",
    exerciseRegionSpine: "వెన్నెముక",
    exerciseRegionHip: "తుంటి",
    exerciseRegionKnee: "మోకాలు",
    exerciseRegionAnkle: "చీలమండ మరియు పాదం",
    exerciseRegionWholeBody: "మొత్తం శరీరం మరియు సమతుల్యత",
    exerciseRegionBreathing: "శ్వాస",
    exerciseTypeLabel: "వ్యాయామ రకం",
    exerciseAllTypes: "అన్ని రకాలు",
    exerciseTypeMobility: "కదలిక",
    exerciseTypeStretching: "స్ట్రెచింగ్",
    exerciseTypeStrengthening: "బలపరచడం",
    exerciseTypeBalance: "సమతుల్యత",
    exerciseTypeBreathing: "శ్వాస",
    exerciseReset: "ఫిల్టర్లను తొలగించండి",
    exerciseCount: "{count} వ్యాయామాలు చూపిస్తున్నాం",
    exerciseNoResults: "ఈ ఫిల్టర్లకు సరిపడే వ్యాయామాలు లేవు. మరో శరీర భాగం లేదా పదంతో వెతకండి.",
    exerciseLanguageNote: "వ్యాయామాల పేర్లు, సూచనలు ఇంగ్లీష్‌లో ఉన్నాయి. తెలుగులో ప్రదర్శన కావాలంటే మీ ఫిజియోథెరపిస్ట్‌ను అడగండి.",
    exerciseVideoNote: "వీడియో బటన్లు ఆ కదలికకు సంబంధించిన YouTube శోధన ఫలితాలను తెరుస్తాయి; ఇవి క్లినిక్ ధృవీకరించిన వీడియోలు కావు. సాధారణ ఆన్‌లైన్ వీడియోల కంటే మీ ఫిజియోథెరపిస్ట్ సూచనలకు ప్రాధాన్యత ఇవ్వండి.",
    exerciseWatch: "YouTube వీడియోలను చూడండి",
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
    navExercises: "व्यायाम",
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
    exerciseEyebrow: "गतिशीलता और पुनर्वास",
    exerciseHeadlineFirst: "हमारी",
    exerciseHeadlineSecond: "व्यायाम लाइब्रेरी।",
    exerciseIntro: "रीढ़ और शरीर के प्रमुख हिस्सों के लिए गतिशीलता, स्ट्रेचिंग और मज़बूती वाले व्यायाम देखें। अपने फिजियोथेरेपिस्ट की सलाह से व्यायाम चुनें।",
    exerciseSafetyTitle: "व्यायाम से पहले पढ़ें",
    exerciseSafetyText: "यह सामान्य जानकारी है, व्यक्तिगत उपचार योजना नहीं। खासकर सर्जरी, चोट, गर्भावस्था या पुरानी बीमारी होने पर पूछें कि कौन-सी गतिविधियाँ आपके लिए सही हैं। दर्द, चक्कर, सुन्नपन, कमज़ोरी या साँस फूलना बढ़े तो रुकें और चिकित्सकीय सलाह लें।",
    exerciseSearchLabel: "व्यायाम या शरीर के हिस्से से खोजें",
    exerciseRegionLabel: "शरीर का हिस्सा",
    exerciseAllRegions: "सभी हिस्से",
    exerciseRegionNeck: "गर्दन",
    exerciseRegionJaw: "जबड़ा (TMJ)",
    exerciseRegionShoulder: "कंधा",
    exerciseRegionElbow: "कोहनी, कलाई और हाथ",
    exerciseRegionSpine: "रीढ़",
    exerciseRegionHip: "कूल्हा",
    exerciseRegionKnee: "घुटना",
    exerciseRegionAnkle: "टखना और पैर",
    exerciseRegionWholeBody: "पूरा शरीर और संतुलन",
    exerciseRegionBreathing: "साँस",
    exerciseTypeLabel: "व्यायाम का प्रकार",
    exerciseAllTypes: "सभी प्रकार",
    exerciseTypeMobility: "गतिशीलता",
    exerciseTypeStretching: "स्ट्रेचिंग",
    exerciseTypeStrengthening: "मज़बूती",
    exerciseTypeBalance: "संतुलन",
    exerciseTypeBreathing: "साँस",
    exerciseReset: "फ़िल्टर साफ़ करें",
    exerciseCount: "{count} व्यायाम दिखाए जा रहे हैं",
    exerciseNoResults: "इन फ़िल्टर से कोई व्यायाम नहीं मिला। शरीर का दूसरा हिस्सा या शब्द खोजें।",
    exerciseLanguageNote: "व्यायाम के नाम और निर्देश अंग्रेज़ी में हैं। हिंदी में प्रदर्शन के लिए अपने फिजियोथेरेपिस्ट से पूछें।",
    exerciseVideoNote: "वीडियो बटन उस गतिविधि के YouTube खोज परिणाम खोलते हैं; ये क्लिनिक द्वारा सत्यापित वीडियो नहीं हैं। सामान्य ऑनलाइन वीडियो के बजाय अपने फिजियोथेरेपिस्ट की सलाह मानें।",
    exerciseWatch: "YouTube वीडियो देखें",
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
    renderExercises();
  });
}

const exercises = [
  { name: "Chin tuck", region: "neck", type: "mobility", description: "Gently draw your chin straight back while keeping your eyes level; avoid tipping your head down." },
  { name: "Neck rotation", region: "neck", type: "mobility", description: "Turn your head slowly to one side and back to centre, staying within a comfortable range." },
  { name: "Upper trapezius stretch", region: "neck", type: "stretching", description: "Sit tall, gently tilt one ear toward the same-side shoulder, and keep the opposite shoulder relaxed." },
  { name: "Neck isometric", region: "neck", type: "strengthening", description: "Press your palm gently against your forehead or the side of your head without allowing your head to move." },
  { name: "Relaxed jaw position", region: "jaw", type: "mobility", description: "Rest your tongue gently on the roof of your mouth and let your teeth stay apart; use this only if comfortable." },
  { name: "Gentle jaw opening", region: "jaw", type: "mobility", description: "Slowly open and close your mouth in a comfortable range without forcing or provoking pain or clicking." },
  { name: "Controlled jaw side glide", region: "jaw", type: "mobility", description: "Move your lower jaw a small distance side to side only if advised and comfortable; stop if symptoms increase." },
  { name: "Shoulder pendulum", region: "shoulder", type: "mobility", description: "Lean forward with support and let the relaxed arm hang; make small, easy circles." },
  { name: "Wall shoulder slide", region: "shoulder", type: "mobility", description: "Face a wall and slide your hands upward only as far as feels comfortable, then lower slowly." },
  { name: "Doorway chest stretch", region: "shoulder", type: "stretching", description: "Place your forearm on a doorway and take a small step forward until you feel a gentle chest stretch." },
  { name: "Resistance-band row", region: "shoulder", type: "strengthening", description: "With a light band anchored securely, draw your elbows back while keeping your shoulders relaxed." },
  { name: "Shoulder external rotation", region: "shoulder", type: "strengthening", description: "Keep your elbow near your side and rotate your forearm outward against light band resistance." },
  { name: "Elbow bend and straighten", region: "elbow", type: "mobility", description: "Slowly bend and straighten your elbow through a comfortable range without forcing the end position." },
  { name: "Forearm rotation", region: "elbow", type: "mobility", description: "With your elbow comfortably bent, turn your palm upward and downward in a controlled way." },
  { name: "Wrist extensor stretch", region: "elbow", type: "stretching", description: "Gently guide the wrist downward with the other hand until you feel a mild stretch on the forearm." },
  { name: "Wrist curl", region: "elbow", type: "strengthening", description: "Rest your forearm on a surface and lift and lower the hand slowly; begin without added weight." },
  { name: "Finger tendon glides", region: "elbow", type: "mobility", description: "Move slowly between a straight hand, hook fist and comfortable full fist; do not force stiff fingers." },
  { name: "Soft grip squeeze", region: "elbow", type: "strengthening", description: "Gently squeeze a soft ball or rolled towel, then fully relax your hand." },
  { name: "Cat-cow spinal movement", region: "spine", type: "mobility", description: "On hands and knees, gently round and then relax your back, moving smoothly with your breath." },
  { name: "Open-book thoracic rotation", region: "spine", type: "mobility", description: "Lie on your side with knees comfortably bent and slowly open your top arm to rotate your upper back." },
  { name: "Seated thoracic extension", region: "spine", type: "mobility", description: "Sit tall with hands across your chest and gently extend your upper back over a supportive chair back." },
  { name: "Supine pelvic tilt", region: "spine", type: "mobility", description: "Lie on your back with knees bent and gently rock your pelvis to flatten and release your lower back." },
  { name: "Comfortable trunk rotation", region: "spine", type: "mobility", description: "Lie with knees bent and let them move a small distance side to side while keeping the movement easy." },
  { name: "Bird dog", region: "spine", type: "strengthening", description: "From hands and knees, reach one arm or slide one leg back while keeping your trunk steady." },
  { name: "Glute bridge", region: "spine", type: "strengthening", description: "Lie with knees bent and gently lift your hips, keeping your ribs relaxed and avoiding a painful arch." },
  { name: "Standing hip-flexor stretch", region: "hip", type: "stretching", description: "Use support, step one foot back and gently shift forward until you feel a stretch at the front of that hip." },
  { name: "Clamshell", region: "hip", type: "strengthening", description: "Lie on your side with knees bent and feet together; lift the top knee without rolling your pelvis back." },
  { name: "Standing hip abduction", region: "hip", type: "strengthening", description: "Hold a stable support and move one straight leg slightly out to the side without leaning your trunk." },
  { name: "Supported sit-to-stand", region: "hip", type: "strengthening", description: "From a stable chair, lean forward and stand up at a comfortable pace; use your hands for support if needed." },
  { name: "Seated knee bend (heel slide)", region: "knee", type: "mobility", description: "Slide your heel toward you while seated or lying down, then gently straighten the knee again." },
  { name: "Quadriceps set", region: "knee", type: "strengthening", description: "With your leg supported straight, gently tighten the front thigh and relax without holding your breath." },
  { name: "Straight-leg raise", region: "knee", type: "strengthening", description: "Lie on your back, tighten the thigh, and lift a straight leg a short distance only if comfortable." },
  { name: "Hamstring stretch", region: "knee", type: "stretching", description: "With support, place one heel forward and hinge slightly at the hips until the back of the thigh feels gently stretched." },
  { name: "Ankle pumps", region: "ankle", type: "mobility", description: "Point your foot away and then draw your toes toward you in a relaxed, controlled motion." },
  { name: "Calf stretch at wall", region: "ankle", type: "stretching", description: "With hands on a wall, step one foot back and keep its heel down as you lean forward gently." },
  { name: "Supported heel raise", region: "ankle", type: "strengthening", description: "Hold a stable support and rise onto your toes, then lower slowly while keeping your balance." },
  { name: "Resisted ankle dorsiflexion", region: "ankle", type: "strengthening", description: "With a light band secured safely, draw your foot toward you against gentle resistance." },
  { name: "Toe curls with towel", region: "ankle", type: "strengthening", description: "While seated, gently gather a towel toward you with your toes without cramping or straining." },
  { name: "Tandem stance balance", region: "whole-body", type: "balance", description: "Stand near a stable counter with one foot partly in front of the other; use support as needed." },
  { name: "Supported single-leg balance", region: "whole-body", type: "balance", description: "Stand beside a stable support and briefly shift your weight onto one leg, keeping your hand close to support." },
  { name: "Diaphragmatic breathing", region: "breathing", type: "breathing", description: "Sit or lie comfortably and breathe gently through your nose, allowing your lower ribs or abdomen to expand." },
  { name: "Pursed-lip breathing", region: "breathing", type: "breathing", description: "Breathe in gently through your nose and breathe out slowly through softly pursed lips; do not force the breath." }
];

const exerciseGrid = document.querySelector("#exercise-grid");
const exerciseSearch = document.querySelector("#exercise-search");
const exerciseRegion = document.querySelector("#exercise-region");
const exerciseType = document.querySelector("#exercise-type");
const exerciseResults = document.querySelector("#exercise-results");
const exerciseNoResults = document.querySelector("#exercise-no-results");
const exerciseReset = document.querySelector("#exercise-reset");

function renderExercises() {
  if (!exerciseGrid || !exerciseSearch || !exerciseRegion || !exerciseType || !exerciseResults || !exerciseNoResults) {
    return;
  }

  const searchTerm = exerciseSearch.value.trim().toLowerCase();
  const visibleExercises = exercises.filter((exercise) => {
    const matchesRegion = exerciseRegion.value === "all" || exercise.region === exerciseRegion.value;
    const matchesType = exerciseType.value === "all" || exercise.type === exerciseType.value;
    const matchesSearch = `${exercise.name} ${exercise.region} ${exercise.type} ${exercise.description}`.toLowerCase().includes(searchTerm);
    return matchesRegion && matchesType && matchesSearch;
  });
  const language = languageSelect?.value ?? "en";
  const selectedTranslations = translations[language];
  const countTemplate = selectedTranslations?.exerciseCount ?? "Showing {count} exercises";
  exerciseResults.textContent = countTemplate.replace("{count}", String(visibleExercises.length));
  exerciseGrid.replaceChildren();

  visibleExercises.forEach((exercise) => {
    const card = document.createElement("article");
    card.className = "exercise-card";

    const meta = document.createElement("div");
    meta.className = "exercise-card-meta";
    [exercise.region, exercise.type].forEach((value, index) => {
      const label = document.createElement("span");
      const select = index === 0 ? exerciseRegion : exerciseType;
      const option = Array.from(select.options).find((candidate) => candidate.value === value);
      label.textContent = option?.textContent ?? value;
      meta.append(label);
    });

    const title = document.createElement("h3");
    title.textContent = exercise.name;
    const description = document.createElement("p");
    description.textContent = exercise.description;
    const videoLink = document.createElement("a");
    videoLink.className = "exercise-video-link";
    videoLink.href = `https://www.youtube.com/results?${new URLSearchParams({ search_query: `${exercise.name} physiotherapy exercise` })}`;
    videoLink.target = "_blank";
    videoLink.rel = "noopener noreferrer";
    videoLink.textContent = selectedTranslations?.exerciseWatch ?? "Find videos on YouTube";

    card.append(meta, title, description, videoLink);
    exerciseGrid.append(card);
  });

  exerciseNoResults.hidden = visibleExercises.length > 0;
}

if (exerciseGrid && exerciseSearch && exerciseRegion && exerciseType && exerciseResults && exerciseNoResults) {
  [exerciseSearch, exerciseRegion, exerciseType].forEach((control) => {
    control.addEventListener("input", renderExercises);
    control.addEventListener("change", renderExercises);
  });
  exerciseReset?.addEventListener("click", () => {
    exerciseSearch.value = "";
    exerciseRegion.value = "all";
    exerciseType.value = "all";
    renderExercises();
    exerciseSearch.focus();
  });
  renderExercises();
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
