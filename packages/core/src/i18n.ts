import type { Locale } from './types';

export interface UiStrings {
  appName: string;
  tagline: string;
  tabs: { home: string; discover: string; yatra: string; festivals: string; listen: string };
  favorites: {
    save: string;
    saved: string;
    savedTitle: string;
  };
  discover: {
    searchPlaceholder: string;
    search: string;
    circuit: string;
    region: string;
    era: string;
    all: string;
    unescoOnly: string;
    clear: string;
    results: string;
    none: string;
    eraEarly: string;
    eraClassical: string;
    eraLater: string;
    sort: string;
    sortFeatured: string;
    sortOldest: string;
    sortNewest: string;
    sortName: string;
    page: string;
    pagePrev: string;
    pageNext: string;
    loading: string;
    nearMe: string;
    locating: string;
    locationError: string;
    away: string;
    nearestFirst: string;
    nearMeWhy: string;
    useMyLocation: string;
    notNow: string;
    locationBlocked: string;
    locationBlockedHow: string;
    locationBlockedHowApp: string;
    orChooseCity: string;
    chooseCity: string;
    templesNearYou: string;
  };
  listen: {
    nowPlaying: string;
    play: string;
    pause: string;
    previous: string;
    next: string;
    readStory: string;
  };
  sections: {
    history: string;
    architecture: string;
    legends: string;
    festivals: string;
    experience: string;
  };
  visit: {
    heading: string;
    timings: string;
    dressCode: string;
    photography: string;
    gettingThere: string;
  };
  labels: {
    templeOfTheDay: string;
    allTemples: string;
    circuits: string;
    stops: string;
    routeMap: string;
    routeNote: string;
    drivingOrder: string;
    routeTotal: string;
    routeEstimate: string;
    unitKm: string;
    unitHr: string;
    unitMin: string;
    partOf: string;
    unesco: string;
    deity: string;
    dynasty: string;
    period: string;
    style: string;
    relatedTemples: string;
    share: string;
    shareCopied: string;
    whyItMatters: string;
    supportTemple: string;
    supportNote: string;
    listenComingSoon: string;
    videoStory: string;
    stayNearby: string;
    stayNote: string;
    sponsored: string;
    listYourStay: string;
    languageName: string;
  };
  footer: { follow: string };
  music: { heading: string; cta: string };
  festivals: {
    title: string;
    intro: string;
    temples: string;
    thisMonth: string;
    comingUp: string;
    addToCalendar: string;
    remindMe: string;
    remindActive: string;
    remindError: string;
  };
  faq: { deityQ: string; festivalsQ: string; reachQ: string };
  offline: { download: string; downloading: string; available: string; remove: string };
  install: {
    title: string;
    body: string;
    action: string;
    dismiss: string;
    iosHint: string;
  };
}

export const strings: Record<Locale, UiStrings> = {
  en: {
    appName: 'Temple',
    tagline: 'Find, learn, and experience the great temples of South India',
    tabs: { home: 'Home', discover: 'Search', yatra: 'Yatra', festivals: 'Festivals', listen: 'Listen' },
    favorites: { save: 'Save', saved: 'Saved', savedTitle: 'Saved temples' },
    discover: {
      searchPlaceholder: 'Search temples, deities, places…',
      search: 'Search',
      circuit: 'Circuit',
      region: 'Region',
      era: 'Era',
      all: 'All',
      unescoOnly: 'UNESCO only',
      clear: 'Clear',
      results: 'temples',
      none: 'No temples match. Try clearing the filters.',
      eraEarly: 'Up to 7th c.',
      eraClassical: '8th–13th c.',
      eraLater: '14th c. onward',
      sort: 'Sort',
      sortFeatured: 'Featured',
      sortOldest: 'Oldest first',
      sortNewest: 'Newest first',
      sortName: 'By name',
      page: 'Page',
      pagePrev: 'Previous',
      pageNext: 'Next',
      loading: 'Loading the full catalogue…',
      nearMe: 'Near me',
      locating: 'Finding your location…',
      locationError: 'Couldn’t get your location. Check location permission.',
      away: 'away',
      nearestFirst: 'Nearest first',
      nearMeWhy:
        'Sort temples by how close they are to you. Your location stays on your device — it’s never sent anywhere.',
      useMyLocation: 'Use my location',
      notNow: 'Not now',
      locationBlocked: 'Location is turned off for this site.',
      locationBlockedHow:
        'Your browser is blocking location for this site — the city picker above works without it, no permission needed. (To use GPS, allow Location for this site in your browser’s site settings, then tap “Near me”.)',
      locationBlockedHowApp:
        'Location is blocked for this app — the city picker above works without it, no permission needed. (To use GPS, allow Location for this app in your device Settings → Apps, then reopen.)',
      orChooseCity: 'Or sort from a city:',
      chooseCity: 'Choose a city…',
      templesNearYou: 'Temples near you',
    },
    listen: {
      nowPlaying: 'Now playing',
      play: 'Play',
      pause: 'Pause',
      previous: 'Previous',
      next: 'Next',
      readStory: 'Read full story',
    },
    sections: {
      history: 'History',
      architecture: 'Architecture',
      legends: 'Legends',
      festivals: 'Festivals',
      experience: 'The Experience',
    },
    visit: {
      heading: 'Planning your darshan',
      timings: 'Timings',
      dressCode: 'Dress code',
      photography: 'Photography',
      gettingThere: 'Getting there',
    },
    labels: {
      templeOfTheDay: 'Temple of the day',
      allTemples: 'All temples',
      circuits: 'Pilgrimage circuits',
      stops: 'stops',
      routeMap: 'Route map',
      routeNote: 'Route shown is illustrative, not a road route.',
      drivingOrder: 'Suggested driving order',
      routeTotal: 'Total',
      routeEstimate: 'Approximate driving distance and time, for planning.',
      unitKm: 'km',
      unitHr: 'h',
      unitMin: 'min',
      partOf: 'Part of',
      unesco: 'UNESCO World Heritage',
      deity: 'Deity',
      dynasty: 'Dynasty',
      period: 'Period',
      style: 'Style',
      relatedTemples: 'Related temples',
      share: 'Share',
      shareCopied: 'Link copied',
      whyItMatters: 'Why this temple matters',
      supportTemple: 'Support this temple',
      supportNote: 'Donations go directly through the temple’s official channels.',
      listenComingSoon: 'Audio stories are coming soon. Every temple page will have a narrated story in your language.',
      videoStory: 'Video story',
      stayNearby: 'Stay nearby',
      stayNote: 'Lodging near the temple. Booking opens on Airbnb.',
      sponsored: 'Sponsored',
      listYourStay: 'List your stay here',
      languageName: 'English',
    },
    footer: { follow: 'Follow' },
    music: { heading: 'Devotional music', cta: 'Listen on YouTube' },
    festivals: {
      title: 'Festival Calendar',
      intro:
        'Major temple festivals through the Tamil year. Tap a festival to see every temple that celebrates it.',
      temples: 'temples',
      thisMonth: 'This month',
      comingUp: 'Coming up',
      addToCalendar: 'Add to calendar',
      remindMe: 'Remind me',
      remindActive: 'Reminders on',
      remindError: 'Couldn’t enable reminders',
    },
    faq: {
      deityQ: 'Which deity is worshipped at {name}?',
      festivalsQ: 'What are the main festivals at {name}?',
      reachQ: 'How do I get to {name}?',
    },
    offline: {
      download: 'Download for offline',
      downloading: 'Downloading…',
      available: 'Available offline',
      remove: 'Remove download',
    },
    install: {
      title: 'Install the app',
      body: 'Add Temple to your home screen — free, works offline, no account.',
      action: 'Install',
      dismiss: 'Not now',
      iosHint: 'Tap the Share icon, then “Add to Home Screen”.',
    },
  },
  ta: {
    appName: 'கோயில்',
    tagline: 'தென்னிந்தியாவின் மாபெரும் கோயில்களை கண்டறிந்து, அறிந்து, அனுபவியுங்கள்',
    tabs: { home: 'முகப்பு', discover: 'தேடல்', yatra: 'யாத்திரை', festivals: 'விழாக்கள்', listen: 'கேளுங்கள்' },
    favorites: { save: 'சேமி', saved: 'சேமித்தது', savedTitle: 'சேமித்த கோயில்கள்' },
    discover: {
      searchPlaceholder: 'கோயில், மூலவர், ஊர் தேடுங்கள்…',
      search: 'தேடு',
      circuit: 'வழித்தடம்',
      region: 'பகுதி',
      era: 'காலம்',
      all: 'அனைத்தும்',
      unescoOnly: 'யுனெஸ்கோ மட்டும்',
      clear: 'அழி',
      results: 'கோயில்கள்',
      none: 'எந்த கோயிலும் பொருந்தவில்லை. வடிகட்டிகளை நீக்கிப் பாருங்கள்.',
      eraEarly: '7ஆம் நூற்றாண்டு வரை',
      eraClassical: '8–13ஆம் நூற்றாண்டு',
      eraLater: '14ஆம் நூற்றாண்டு முதல்',
      sort: 'வரிசை',
      sortFeatured: 'சிறப்பு',
      sortOldest: 'பழமையானவை முதலில்',
      sortNewest: 'புதியவை முதலில்',
      sortName: 'அகர வரிசை',
      page: 'பக்கம்',
      pagePrev: 'முந்தைய',
      pageNext: 'அடுத்து',
      loading: 'முழுப் பட்டியல் ஏற்றப்படுகிறது…',
      nearMe: 'அருகில் உள்ளவை',
      locating: 'உங்கள் இருப்பிடம் கண்டறியப்படுகிறது…',
      locationError: 'இருப்பிடத்தைப் பெற முடியவில்லை. அனுமதியைச் சரிபார்க்கவும்.',
      away: 'தொலைவில்',
      nearestFirst: 'அருகில் உள்ளவை முதலில்',
      nearMeWhy:
        'உங்களுக்கு அருகில் உள்ள கோயில்களைத் தூரத்தின் அடிப்படையில் வரிசைப்படுத்துங்கள். உங்கள் இருப்பிடம் உங்கள் சாதனத்திலேயே இருக்கும் — எங்கும் அனுப்பப்படாது.',
      useMyLocation: 'என் இருப்பிடத்தைப் பயன்படுத்து',
      notNow: 'இப்போது வேண்டாம்',
      locationBlocked: 'இந்தத் தளத்திற்கு இருப்பிடம் முடக்கப்பட்டுள்ளது.',
      locationBlockedHow:
        'உங்கள் உலாவி இந்தத் தளத்திற்கு இருப்பிடத்தைத் தடுக்கிறது — மேலே உள்ள நகரத் தேர்வு அனுமதி தேவையின்றி வேலை செய்யும். (GPS பயன்படுத்த, உலாவியின் தள அமைப்புகளில் இந்தத் தளத்திற்கு இருப்பிடத்தை அனுமதித்து, “அருகில் உள்ளவை” என்பதைத் தட்டவும்.)',
      locationBlockedHowApp:
        'இந்தச் செயலிக்கு இருப்பிடம் தடுக்கப்பட்டுள்ளது — மேலே உள்ள நகரத் தேர்வு அனுமதி தேவையின்றி வேலை செய்யும். (GPS பயன்படுத்த, உங்கள் சாதன அமைப்புகள் → செயலிகள் என்பதில் இந்தச் செயலிக்கு இருப்பிடத்தை அனுமதித்து, மீண்டும் திறக்கவும்.)',
      orChooseCity: 'அல்லது ஒரு நகரத்திலிருந்து வரிசைப்படுத்து:',
      chooseCity: 'நகரத்தைத் தேர்ந்தெடு…',
      templesNearYou: 'உங்களுக்கு அருகில் உள்ள கோயில்கள்',
    },
    listen: {
      nowPlaying: 'இப்போது ஒலிக்கிறது',
      play: 'இயக்கு',
      pause: 'இடைநிறுத்து',
      previous: 'முந்தையது',
      next: 'அடுத்தது',
      readStory: 'முழுக் கதையைப் படிக்க',
    },
    sections: {
      history: 'வரலாறு',
      architecture: 'கட்டிடக்கலை',
      legends: 'தல புராணம்',
      festivals: 'திருவிழாக்கள்',
      experience: 'தரிசன அனுபவம்',
    },
    visit: {
      heading: 'தரிசனத் திட்டம்',
      timings: 'நேரங்கள்',
      dressCode: 'உடை முறை',
      photography: 'புகைப்படம்',
      gettingThere: 'செல்லும் வழி',
    },
    labels: {
      templeOfTheDay: 'இன்றைய கோயில்',
      allTemples: 'அனைத்து கோயில்கள்',
      circuits: 'யாத்திரை வழித்தடங்கள்',
      stops: 'தலங்கள்',
      routeMap: 'பயண வரைபடம்',
      routeNote: 'காட்டப்படும் வழி விளக்கத்திற்காக மட்டுமே; சாலை வழி அல்ல.',
      drivingOrder: 'பரிந்துரைக்கப்படும் பயண வரிசை',
      routeTotal: 'மொத்தம்',
      routeEstimate: 'தோராயமான ஓட்டுநர் தூரமும் நேரமும், திட்டமிடலுக்கு.',
      unitKm: 'கி.மீ',
      unitHr: 'மணி',
      unitMin: 'நிமி',
      partOf: 'இதன் பகுதி',
      unesco: 'யுனெஸ்கோ உலக பாரம்பரியம்',
      deity: 'மூலவர்',
      dynasty: 'அரச மரபு',
      period: 'காலம்',
      style: 'பாணி',
      relatedTemples: 'தொடர்புடைய கோயில்கள்',
      share: 'பகிர்',
      shareCopied: 'இணைப்பு நகலெடுக்கப்பட்டது',
      whyItMatters: 'இக்கோயிலின் சிறப்பு',
      supportTemple: 'இக்கோயிலை ஆதரியுங்கள்',
      supportNote: 'நன்கொடைகள் கோயிலின் அதிகாரப்பூர்வ வழிகள் மூலமாக நேரடியாக செல்லும்.',
      listenComingSoon: 'ஒலிக் கதைகள் விரைவில் வருகின்றன. ஒவ்வொரு கோயில் பக்கத்திலும் உங்கள் மொழியில் ஒரு கதை இருக்கும்.',
      videoStory: 'காணொளிக் கதை',
      stayNearby: 'அருகில் தங்குமிடம்',
      stayNote: 'கோயிலுக்கு அருகில் தங்குமிடம். பதிவு Airbnb-இல் திறக்கும்.',
      sponsored: 'விளம்பரம்',
      listYourStay: 'உங்கள் தங்குமிடத்தைச் சேர்க்கவும்',
      languageName: 'தமிழ்',
    },
    footer: { follow: 'பின்தொடருங்கள்' },
    music: { heading: 'பக்தி இசை', cta: 'YouTube-இல் கேளுங்கள்' },
    festivals: {
      title: 'திருவிழா நாட்காட்டி',
      intro:
        'தமிழ் ஆண்டு முழுவதும் முக்கியக் கோயில் திருவிழாக்கள். ஒரு திருவிழாவைத் தொட்டு அதைக் கொண்டாடும் அனைத்துக் கோயில்களையும் காணலாம்.',
      temples: 'கோயில்கள்',
      thisMonth: 'இம்மாதம்',
      comingUp: 'வரவிருப்பவை',
      addToCalendar: 'நாட்காட்டியில் சேர்',
      remindMe: 'நினைவூட்டு',
      remindActive: 'நினைவூட்டல்கள் இயக்கத்தில்',
      remindError: 'நினைவூட்டல்களை இயக்க முடியவில்லை',
    },
    faq: {
      deityQ: '{name} கோயிலில் வழிபடப்படும் தெய்வம் யார்?',
      festivalsQ: '{name} கோயிலின் முக்கியத் திருவிழாக்கள் யாவை?',
      reachQ: '{name} கோயிலை எவ்வாறு அடைவது?',
    },
    offline: {
      download: 'ஆஃப்லைனில் பதிவிறக்கு',
      downloading: 'பதிவிறக்குகிறது…',
      available: 'ஆஃப்லைனில் உள்ளது',
      remove: 'பதிவிறக்கத்தை நீக்கு',
    },
    install: {
      title: 'செயலியை நிறுவுங்கள்',
      body: 'கோயில் செயலியை உங்கள் முகப்புத் திரையில் சேர்க்கவும் — இலவசம், இணையம் இல்லாமலும் இயங்கும்.',
      action: 'நிறுவு',
      dismiss: 'இப்போது வேண்டாம்',
      iosHint: 'பகிர் ஐகானைத் தட்டி, “முகப்புத் திரையில் சேர்” என்பதைத் தேர்ந்தெடுக்கவும்.',
    },
  },
  te: {
    appName: 'ఆలయం',
    tagline: 'దక్షిణ భారతదేశపు మహా ఆలయాలను కనుగొనండి, తెలుసుకోండి, అనుభవించండి',
    tabs: { home: 'హోమ్', discover: 'శోధన', yatra: 'యాత్ర', festivals: 'పండుగలు', listen: 'వినండి' },
    favorites: { save: 'భద్రపరచు', saved: 'భద్రపరచబడింది', savedTitle: 'భద్రపరచిన ఆలయాలు' },
    discover: {
      searchPlaceholder: 'ఆలయాలు, దేవతలు, ప్రదేశాల కోసం వెతకండి…',
      search: 'వెతుకు',
      circuit: 'మార్గం',
      region: 'ప్రాంతం',
      era: 'కాలం',
      all: 'అన్నీ',
      unescoOnly: 'యునెస్కో మాత్రమే',
      clear: 'తొలగించు',
      results: 'ఆలయాలు',
      none: 'ఏ ఆలయమూ సరిపోలలేదు. వడపోతలను తొలగించి చూడండి.',
      eraEarly: '7వ శతాబ్దం వరకు',
      eraClassical: '8–13వ శతాబ్దాలు',
      eraLater: '14వ శతాబ్దం నుండి',
      sort: 'క్రమం',
      sortFeatured: 'ప్రత్యేకం',
      sortOldest: 'పురాతనమైనవి ముందు',
      sortNewest: 'కొత్తవి ముందు',
      sortName: 'అక్షర క్రమం',
      page: 'పేజీ',
      pagePrev: 'మునుపటి',
      pageNext: 'తదుపరి',
      loading: 'పూర్తి జాబితా లోడ్ అవుతోంది…',
      nearMe: 'నా దగ్గర',
      locating: 'మీ స్థానాన్ని కనుగొంటోంది…',
      locationError: 'మీ స్థానాన్ని పొందలేకపోయాం. అనుమతిని తనిఖీ చేయండి.',
      away: 'దూరంలో',
      nearestFirst: 'దగ్గరివి ముందుగా',
      nearMeWhy:
        'మీకు దగ్గరగా ఉన్న ఆలయాలను దూరం ఆధారంగా క్రమబద్ధీకరించండి. మీ స్థానం మీ పరికరంలోనే ఉంటుంది — ఎక్కడికీ పంపబడదు.',
      useMyLocation: 'నా స్థానాన్ని ఉపయోగించు',
      notNow: 'ఇప్పుడు వద్దు',
      locationBlocked: 'ఈ సైట్‌కు స్థానం ఆఫ్ చేయబడింది.',
      locationBlockedHow:
        'మీ బ్రౌజర్ ఈ సైట్‌కు స్థానాన్ని నిరోధిస్తోంది — పైన ఉన్న నగర ఎంపిక అనుమతి అవసరం లేకుండా పని చేస్తుంది. (GPS ఉపయోగించడానికి, బ్రౌజర్ సైట్ సెట్టింగ్‌లలో ఈ సైట్‌కు స్థానాన్ని అనుమతించి, “నా దగ్గర” నొక్కండి.)',
      locationBlockedHowApp:
        'ఈ యాప్‌కు స్థానం నిరోధించబడింది — పైన ఉన్న నగర ఎంపిక అనుమతి అవసరం లేకుండా పని చేస్తుంది. (GPS ఉపయోగించడానికి, మీ పరికర సెట్టింగ్‌లు → యాప్‌లు లో ఈ యాప్‌కు స్థానాన్ని అనుమతించి, మళ్లీ తెరవండి.)',
      orChooseCity: 'లేదా ఒక నగరం నుండి క్రమబద్ధీకరించు:',
      chooseCity: 'నగరాన్ని ఎంచుకోండి…',
      templesNearYou: 'మీ దగ్గరి ఆలయాలు',
    },
    listen: {
      nowPlaying: 'ఇప్పుడు వినిపిస్తోంది',
      play: 'ప్లే చేయి',
      pause: 'పాజ్ చేయి',
      previous: 'మునుపటిది',
      next: 'తదుపరిది',
      readStory: 'పూర్తి కథను చదవండి',
    },
    sections: {
      history: 'చరిత్ర',
      architecture: 'వాస్తుశిల్పం',
      legends: 'స్థల పురాణం',
      festivals: 'ఉత్సవాలు',
      experience: 'దర్శన అనుభవం',
    },
    visit: {
      heading: 'దర్శన ప్రణాళిక',
      timings: 'సమయాలు',
      dressCode: 'వస్త్రధారణ',
      photography: 'ఫోటోగ్రఫీ',
      gettingThere: 'చేరుకునే మార్గం',
    },
    labels: {
      templeOfTheDay: 'నేటి ఆలయం',
      allTemples: 'అన్ని ఆలయాలు',
      circuits: 'యాత్రా మార్గాలు',
      stops: 'క్షేత్రాలు',
      routeMap: 'యాత్రా మార్గ పటం',
      routeNote: 'చూపిన మార్గం సూచన కోసం మాత్రమే; రహదారి మార్గం కాదు.',
      drivingOrder: 'సూచించిన ప్రయాణ క్రమం',
      routeTotal: 'మొత్తం',
      routeEstimate: 'సుమారు ప్రయాణ దూరం, సమయం — ప్రణాళిక కోసం.',
      unitKm: 'కి.మీ',
      unitHr: 'గం',
      unitMin: 'నిమి',
      partOf: 'ఇందులో భాగం',
      unesco: 'యునెస్కో ప్రపంచ వారసత్వం',
      deity: 'మూలవిరాట్టు',
      dynasty: 'రాజవంశం',
      period: 'కాలం',
      style: 'శైలి',
      relatedTemples: 'సంబంధిత ఆలయాలు',
      share: 'షేర్ చేయి',
      shareCopied: 'లింక్ కాపీ చేయబడింది',
      whyItMatters: 'ఈ ఆలయ విశిష్టత',
      supportTemple: 'ఈ ఆలయాన్ని ఆదరించండి',
      supportNote: 'విరాళాలు ఆలయ అధికారిక మార్గాల ద్వారా నేరుగా వెళ్తాయి.',
      listenComingSoon: 'ఆడియో కథలు త్వరలో వస్తున్నాయి. ప్రతి ఆలయ పేజీలో మీ భాషలో ఒక కథ ఉంటుంది.',
      videoStory: 'వీడియో కథ',
      stayNearby: 'దగ్గర్లో బస',
      stayNote: 'ఆలయం దగ్గర బస. బుకింగ్ Airbnbలో తెరుచుకుంటుంది.',
      sponsored: 'ప్రాయోజితం',
      listYourStay: 'మీ బసను ఇక్కడ చేర్చండి',
      languageName: 'తెలుగు',
    },
    footer: { follow: 'అనుసరించండి' },
    music: { heading: 'భక్తి సంగీతం', cta: 'YouTubeలో వినండి' },
    festivals: {
      title: 'పండుగల క్యాలెండర్',
      intro:
        'తమిళ సంవత్సరం అంతటా ప్రధాన ఆలయ పండుగలు. ఒక పండుగను తాకి దాన్ని జరుపుకునే అన్ని ఆలయాలను చూడండి.',
      temples: 'ఆలయాలు',
      thisMonth: 'ఈ నెల',
      comingUp: 'రాబోయేవి',
      addToCalendar: 'క్యాలెండర్‌కు జోడించు',
      remindMe: 'గుర్తు చేయి',
      remindActive: 'రిమైండర్‌లు ఆన్‌లో ఉన్నాయి',
      remindError: 'రిమైండర్‌లను ఆన్ చేయలేకపోయాం',
    },
    faq: {
      deityQ: '{name} ఆలయంలో ఆరాధించే దేవత ఎవరు?',
      festivalsQ: '{name} ఆలయంలో ప్రధాన పండుగలు ఏవి?',
      reachQ: '{name} ఆలయానికి ఎలా చేరుకోవాలి?',
    },
    offline: {
      download: 'ఆఫ్‌లైన్‌లో డౌన్‌లోడ్ చేయండి',
      downloading: 'డౌన్‌లోడ్ అవుతోంది…',
      available: 'ఆఫ్‌లైన్‌లో అందుబాటులో ఉంది',
      remove: 'డౌన్‌లోడ్‌ను తీసివేయి',
    },
    install: {
      title: 'యాప్‌ను ఇన్‌స్టాల్ చేయండి',
      body: 'ఆలయం యాప్‌ను మీ హోమ్ స్క్రీన్‌కు జోడించండి — ఉచితం, ఆఫ్‌లైన్‌లోనూ పనిచేస్తుంది.',
      action: 'ఇన్‌స్టాల్ చేయి',
      dismiss: 'ఇప్పుడు వద్దు',
      iosHint: 'షేర్ చిహ్నాన్ని నొక్కి, “హోమ్ స్క్రీన్‌కు జోడించు” ఎంచుకోండి.',
    },
  },
  kn: {
    appName: 'ದೇವಾಲಯ',
    tagline: 'ದಕ್ಷಿಣ ಭಾರತದ ಮಹಾನ್ ದೇವಾಲಯಗಳನ್ನು ಹುಡುಕಿ, ತಿಳಿಯಿರಿ, ಅನುಭವಿಸಿ',
    tabs: { home: 'ಮುಖಪುಟ', discover: 'ಹುಡುಕಾಟ', yatra: 'ಯಾತ್ರೆ', festivals: 'ಹಬ್ಬಗಳು', listen: 'ಆಲಿಸಿ' },
    favorites: { save: 'ಉಳಿಸಿ', saved: 'ಉಳಿಸಲಾಗಿದೆ', savedTitle: 'ಉಳಿಸಿದ ದೇವಾಲಯಗಳು' },
    discover: {
      searchPlaceholder: 'ದೇವಾಲಯ, ದೇವರು, ಸ್ಥಳ ಹುಡುಕಿ…',
      search: 'ಹುಡುಕು',
      circuit: 'ಮಾರ್ಗ',
      region: 'ಪ್ರದೇಶ',
      era: 'ಕಾಲ',
      all: 'ಎಲ್ಲಾ',
      unescoOnly: 'ಯುನೆಸ್ಕೋ ಮಾತ್ರ',
      clear: 'ತೆರವು',
      results: 'ದೇವಾಲಯಗಳು',
      none: 'ಯಾವ ದೇವಾಲಯವೂ ಹೊಂದಿಕೆಯಾಗಲಿಲ್ಲ. ಫಿಲ್ಟರ್‌ಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ ನೋಡಿ.',
      eraEarly: '7ನೇ ಶತಮಾನದವರೆಗೆ',
      eraClassical: '8–13ನೇ ಶತಮಾನ',
      eraLater: '14ನೇ ಶತಮಾನದಿಂದ',
      sort: 'ಕ್ರಮ',
      sortFeatured: 'ವಿಶೇಷ',
      sortOldest: 'ಹಳೆಯವು ಮೊದಲು',
      sortNewest: 'ಹೊಸವು ಮೊದಲು',
      sortName: 'ಅಕ್ಷರ ಕ್ರಮ',
      page: 'ಪುಟ',
      pagePrev: 'ಹಿಂದಿನ',
      pageNext: 'ಮುಂದಿನ',
      loading: 'ಸಂಪೂರ್ಣ ಪಟ್ಟಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
      nearMe: 'ನನ್ನ ಹತ್ತಿರ',
      locating: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ…',
      locationError: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪಡೆಯಲಾಗಲಿಲ್ಲ. ಅನುಮತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
      away: 'ದೂರದಲ್ಲಿ',
      nearestFirst: 'ಹತ್ತಿರದವು ಮೊದಲು',
      nearMeWhy:
        'ನಿಮಗೆ ಹತ್ತಿರವಿರುವ ದೇವಾಲಯಗಳನ್ನು ದೂರದ ಆಧಾರದ ಮೇಲೆ ವಿಂಗಡಿಸಿ. ನಿಮ್ಮ ಸ್ಥಳ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತದೆ — ಎಲ್ಲಿಗೂ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.',
      useMyLocation: 'ನನ್ನ ಸ್ಥಳವನ್ನು ಬಳಸಿ',
      notNow: 'ಈಗ ಬೇಡ',
      locationBlocked: 'ಈ ಸೈಟ್‌ಗೆ ಸ್ಥಳ ಆಫ್ ಆಗಿದೆ.',
      locationBlockedHow:
        'ನಿಮ್ಮ ಬ್ರೌಸರ್ ಈ ಸೈಟ್‌ಗೆ ಸ್ಥಳವನ್ನು ನಿರ್ಬಂಧಿಸುತ್ತಿದೆ — ಮೇಲಿನ ನಗರ ಆಯ್ಕೆ ಅನುಮತಿ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. (GPS ಬಳಸಲು, ಬ್ರೌಸರ್ ಸೈಟ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಈ ಸೈಟ್‌ಗೆ ಸ್ಥಳವನ್ನು ಅನುಮತಿಸಿ, “ನನ್ನ ಹತ್ತಿರ” ಟ್ಯಾಪ್ ಮಾಡಿ.)',
      locationBlockedHowApp:
        'ಈ ಆ್ಯಪ್‌ಗೆ ಸ್ಥಳ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ — ಮೇಲಿನ ನಗರ ಆಯ್ಕೆ ಅನುಮತಿ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. (GPS ಬಳಸಲು, ನಿಮ್ಮ ಸಾಧನ ಸೆಟ್ಟಿಂಗ್‌ಗಳು → ಆ್ಯಪ್‌ಗಳು ನಲ್ಲಿ ಈ ಆ್ಯಪ್‌ಗೆ ಸ್ಥಳವನ್ನು ಅನುಮತಿಸಿ, ಮತ್ತೆ ತೆರೆಯಿರಿ.)',
      orChooseCity: 'ಅಥವಾ ಒಂದು ನಗರದಿಂದ ವಿಂಗಡಿಸಿ:',
      chooseCity: 'ನಗರವನ್ನು ಆಯ್ಕೆಮಾಡಿ…',
      templesNearYou: 'ನಿಮ್ಮ ಸಮೀಪದ ದೇವಾಲಯಗಳು',
    },
    listen: {
      nowPlaying: 'ಈಗ ಪ್ಲೇ ಆಗುತ್ತಿದೆ',
      play: 'ಪ್ಲೇ ಮಾಡಿ',
      pause: 'ವಿರಾಮ',
      previous: 'ಹಿಂದಿನದು',
      next: 'ಮುಂದಿನದು',
      readStory: 'ಪೂರ್ಣ ಕಥೆ ಓದಿ',
    },
    sections: {
      history: 'ಇತಿಹಾಸ',
      architecture: 'ವಾಸ್ತುಶಿಲ್ಪ',
      legends: 'ಸ್ಥಳ ಪುರಾಣ',
      festivals: 'ಉತ್ಸವಗಳು',
      experience: 'ದರ್ಶನ ಅನುಭವ',
    },
    visit: {
      heading: 'ದರ್ಶನ ಯೋಜನೆ',
      timings: 'ಸಮಯ',
      dressCode: 'ವಸ್ತ್ರ ಸಂಹಿತೆ',
      photography: 'ಛಾಯಾಗ್ರಹಣ',
      gettingThere: 'ತಲುಪುವ ದಾರಿ',
    },
    labels: {
      templeOfTheDay: 'ಇಂದಿನ ದೇವಾಲಯ',
      allTemples: 'ಎಲ್ಲಾ ದೇವಾಲಯಗಳು',
      circuits: 'ಯಾತ್ರಾ ಮಾರ್ಗಗಳು',
      stops: 'ಕ್ಷೇತ್ರಗಳು',
      routeMap: 'ಯಾತ್ರಾ ಮಾರ್ಗ ನಕ್ಷೆ',
      routeNote: 'ತೋರಿಸಿರುವ ಮಾರ್ಗ ಸೂಚನೆಗಾಗಿ ಮಾತ್ರ; ರಸ್ತೆ ಮಾರ್ಗವಲ್ಲ.',
      drivingOrder: 'ಸೂಚಿತ ಪ್ರಯಾಣ ಕ್ರಮ',
      routeTotal: 'ಒಟ್ಟು',
      routeEstimate: 'ಅಂದಾಜು ಚಾಲನಾ ದೂರ ಮತ್ತು ಸಮಯ, ಯೋಜನೆಗಾಗಿ.',
      unitKm: 'ಕಿ.ಮೀ',
      unitHr: 'ಗಂ',
      unitMin: 'ನಿಮಿ',
      partOf: 'ಇದರ ಭಾಗ',
      unesco: 'ಯುನೆಸ್ಕೋ ವಿಶ್ವ ಪರಂಪರೆ',
      deity: 'ಮೂಲ ದೇವರು',
      dynasty: 'ರಾಜವಂಶ',
      period: 'ಕಾಲ',
      style: 'ಶೈಲಿ',
      relatedTemples: 'ಸಂಬಂಧಿತ ದೇವಾಲಯಗಳು',
      share: 'ಹಂಚಿಕೊಳ್ಳಿ',
      shareCopied: 'ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ',
      whyItMatters: 'ಈ ದೇವಾಲಯದ ವಿಶೇಷತೆ',
      supportTemple: 'ಈ ದೇವಾಲಯವನ್ನು ಬೆಂಬಲಿಸಿ',
      supportNote: 'ದೇಣಿಗೆಗಳು ದೇವಾಲಯದ ಅಧಿಕೃತ ಮಾರ್ಗಗಳ ಮೂಲಕ ನೇರವಾಗಿ ಹೋಗುತ್ತವೆ.',
      listenComingSoon: 'ಆಡಿಯೊ ಕಥೆಗಳು ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿವೆ. ಪ್ರತಿ ದೇವಾಲಯದ ಪುಟದಲ್ಲಿ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಕಥೆ ಇರುತ್ತದೆ.',
      videoStory: 'ವಿಡಿಯೋ ಕಥೆ',
      stayNearby: 'ಹತ್ತಿರ ವಸತಿ',
      stayNote: 'ದೇವಾಲಯದ ಬಳಿ ವಸತಿ. ಬುಕಿಂಗ್ Airbnb ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ.',
      sponsored: 'ಪ್ರಾಯೋಜಿತ',
      listYourStay: 'ನಿಮ್ಮ ವಸತಿಯನ್ನು ಇಲ್ಲಿ ಸೇರಿಸಿ',
      languageName: 'ಕನ್ನಡ',
    },
    footer: { follow: 'ಅನುಸರಿಸಿ' },
    music: { heading: 'ಭಕ್ತಿ ಸಂಗೀತ', cta: 'YouTube ನಲ್ಲಿ ಆಲಿಸಿ' },
    festivals: {
      title: 'ಹಬ್ಬಗಳ ಕ್ಯಾಲೆಂಡರ್',
      intro:
        'ತಮಿಳು ವರ್ಷದುದ್ದಕ್ಕೂ ಪ್ರಮುಖ ದೇವಾಲಯ ಹಬ್ಬಗಳು. ಒಂದು ಹಬ್ಬವನ್ನು ಮುಟ್ಟಿ ಅದನ್ನು ಆಚರಿಸುವ ಎಲ್ಲಾ ದೇವಾಲಯಗಳನ್ನು ನೋಡಿ.',
      temples: 'ದೇವಾಲಯಗಳು',
      thisMonth: 'ಈ ತಿಂಗಳು',
      comingUp: 'ಮುಂಬರುವ',
      addToCalendar: 'ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ',
      remindMe: 'ನೆನಪಿಸಿ',
      remindActive: 'ಜ್ಞಾಪನೆಗಳು ಆನ್ ಆಗಿವೆ',
      remindError: 'ಜ್ಞಾಪನೆಗಳನ್ನು ಆನ್ ಮಾಡಲಾಗಲಿಲ್ಲ',
    },
    faq: {
      deityQ: '{name} ದೇವಾಲಯದ ಆರಾಧ್ಯ ದೇವತೆ ಯಾರು?',
      festivalsQ: '{name} ದೇವಾಲಯದ ಪ್ರಮುಖ ಹಬ್ಬಗಳು ಯಾವುವು?',
      reachQ: '{name} ದೇವಾಲಯವನ್ನು ಹೇಗೆ ತಲುಪುವುದು?',
    },
    offline: {
      download: 'ಆಫ್‌ಲೈನ್‌ಗಾಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
      downloading: 'ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
      available: 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯವಿದೆ',
      remove: 'ಡೌನ್‌ಲೋಡ್ ತೆಗೆದುಹಾಕಿ',
    },
    install: {
      title: 'ಆ್ಯಪ್ ಸ್ಥಾಪಿಸಿ',
      body: 'ದೇವಾಲಯ ಆ್ಯಪ್ ಅನ್ನು ನಿಮ್ಮ ಮುಖಪುಟಕ್ಕೆ ಸೇರಿಸಿ — ಉಚಿತ, ಆಫ್‌ಲೈನ್‌ನಲ್ಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
      action: 'ಸ್ಥಾಪಿಸಿ',
      dismiss: 'ಈಗ ಬೇಡ',
      iosHint: 'ಹಂಚಿಕೆ ಐಕಾನ್ ಒತ್ತಿ, “ಮುಖಪುಟಕ್ಕೆ ಸೇರಿಸಿ” ಆಯ್ಕೆಮಾಡಿ.',
    },
  },
  ml: {
    appName: 'ക്ഷേത്രം',
    tagline: 'ദക്ഷിണേന്ത്യയിലെ മഹാക്ഷേത്രങ്ങൾ കണ്ടെത്തുക, അറിയുക, അനുഭവിക്കുക',
    tabs: { home: 'ഹോം', discover: 'തിരയൽ', yatra: 'യാത്ര', festivals: 'ഉത്സവങ്ങൾ', listen: 'കേൾക്കുക' },
    favorites: { save: 'സൂക്ഷിക്കൂ', saved: 'സൂക്ഷിച്ചു', savedTitle: 'സൂക്ഷിച്ച ക്ഷേത്രങ്ങൾ' },
    discover: {
      searchPlaceholder: 'ക്ഷേത്രം, പ്രതിഷ്ഠ, സ്ഥലം തിരയുക…',
      search: 'തിരയുക',
      circuit: 'പാത',
      region: 'പ്രദേശം',
      era: 'കാലഘട്ടം',
      all: 'എല്ലാം',
      unescoOnly: 'യുനെസ്കോ മാത്രം',
      clear: 'മായ്ക്കുക',
      results: 'ക്ഷേത്രങ്ങൾ',
      none: 'ഒരു ക്ഷേത്രവും ചേരുന്നില്ല. ഫിൽട്ടറുകൾ മായ്ച്ചു നോക്കൂ.',
      eraEarly: '7-ാം നൂറ്റാണ്ട് വരെ',
      eraClassical: '8–13 നൂറ്റാണ്ട്',
      eraLater: '14-ാം നൂറ്റാണ്ട് മുതൽ',
      sort: 'ക്രമം',
      sortFeatured: 'പ്രത്യേകം',
      sortOldest: 'പഴയവ ആദ്യം',
      sortNewest: 'പുതിയവ ആദ്യം',
      sortName: 'പേരനുസരിച്ച്',
      page: 'പേജ്',
      pagePrev: 'മുമ്പത്തെ',
      pageNext: 'അടുത്തത്',
      loading: 'പൂർണ്ണ പട്ടിക ലോഡ് ചെയ്യുന്നു…',
      nearMe: 'എനിക്ക് സമീപം',
      locating: 'നിങ്ങളുടെ സ്ഥാനം കണ്ടെത്തുന്നു…',
      locationError: 'നിങ്ങളുടെ സ്ഥാനം ലഭിച്ചില്ല. അനുമതി പരിശോധിക്കുക.',
      away: 'അകലെ',
      nearestFirst: 'അടുത്തുള്ളവ ആദ്യം',
      nearMeWhy:
        'നിങ്ങൾക്ക് അടുത്തുള്ള ക്ഷേത്രങ്ങളെ ദൂരം അനുസരിച്ച് ക്രമീകരിക്കുക. നിങ്ങളുടെ സ്ഥാനം നിങ്ങളുടെ ഉപകരണത്തിൽ തന്നെ തുടരും — എങ്ങോട്ടും അയയ്ക്കില്ല.',
      useMyLocation: 'എന്റെ സ്ഥാനം ഉപയോഗിക്കുക',
      notNow: 'ഇപ്പോൾ വേണ്ട',
      locationBlocked: 'ഈ സൈറ്റിന് സ്ഥാനം ഓഫാണ്.',
      locationBlockedHow:
        'നിങ്ങളുടെ ബ്രൗസർ ഈ സൈറ്റിന് സ്ഥാനം തടയുന്നു — മുകളിലെ നഗര തിരഞ്ഞെടുപ്പ് അനുമതിയില്ലാതെ പ്രവർത്തിക്കും. (GPS ഉപയോഗിക്കാൻ, ബ്രൗസറിന്റെ സൈറ്റ് ക്രമീകരണങ്ങളിൽ ഈ സൈറ്റിന് സ്ഥാനം അനുവദിച്ച്, “എനിക്ക് സമീപം” ടാപ്പ് ചെയ്യുക.)',
      locationBlockedHowApp:
        'ഈ ആപ്പിന് സ്ഥാനം തടഞ്ഞിരിക്കുന്നു — മുകളിലെ നഗര തിരഞ്ഞെടുപ്പ് അനുമതിയില്ലാതെ പ്രവർത്തിക്കും. (GPS ഉപയോഗിക്കാൻ, നിങ്ങളുടെ ഉപകരണ ക്രമീകരണങ്ങൾ → ആപ്പുകൾ എന്നതിൽ ഈ ആപ്പിന് സ്ഥാനം അനുവദിച്ച്, വീണ്ടും തുറക്കുക.)',
      orChooseCity: 'അല്ലെങ്കിൽ ഒരു നഗരത്തിൽ നിന്ന് ക്രമീകരിക്കുക:',
      chooseCity: 'നഗരം തിരഞ്ഞെടുക്കുക…',
      templesNearYou: 'നിങ്ങൾക്ക് സമീപമുള്ള ക്ഷേത്രങ്ങൾ',
    },
    listen: {
      nowPlaying: 'ഇപ്പോൾ കേൾക്കുന്നു',
      play: 'പ്ലേ ചെയ്യുക',
      pause: 'താൽക്കാലികമായി നിർത്തുക',
      previous: 'മുൻപത്തേത്',
      next: 'അടുത്തത്',
      readStory: 'മുഴുവൻ കഥ വായിക്കുക',
    },
    sections: {
      history: 'ചരിത്രം',
      architecture: 'വാസ്തുവിദ്യ',
      legends: 'ഐതിഹ്യങ്ങൾ',
      festivals: 'ഉത്സവങ്ങൾ',
      experience: 'ദർശനാനുഭവം',
    },
    visit: {
      heading: 'ദർശന ആസൂത്രണം',
      timings: 'സമയങ്ങൾ',
      dressCode: 'വസ്ത്രധാരണം',
      photography: 'ഫോട്ടോഗ്രാഫി',
      gettingThere: 'എത്തിച്ചേരാനുള്ള വഴി',
    },
    labels: {
      templeOfTheDay: 'ഇന്നത്തെ ക്ഷേത്രം',
      allTemples: 'എല്ലാ ക്ഷേത്രങ്ങളും',
      circuits: 'തീർത്ഥാടന പാതകൾ',
      stops: 'ക്ഷേത്രങ്ങൾ',
      routeMap: 'യാത്രാ മാർഗരേഖ',
      routeNote: 'കാണിച്ചിരിക്കുന്ന പാത സൂചനയ്ക്കു മാത്രം; റോഡ് മാർഗമല്ല.',
      drivingOrder: 'നിർദ്ദേശിക്കുന്ന യാത്രാ ക്രമം',
      routeTotal: 'ആകെ',
      routeEstimate: 'ഏകദേശ യാത്രാ ദൂരവും സമയവും, ആസൂത്രണത്തിന്.',
      unitKm: 'കി.മീ',
      unitHr: 'മണി',
      unitMin: 'മിനി',
      partOf: 'ഇതിന്റെ ഭാഗം',
      unesco: 'യുനെസ്കോ ലോക പൈതൃകം',
      deity: 'പ്രതിഷ്ഠ',
      dynasty: 'രാജവംശം',
      period: 'കാലഘട്ടം',
      style: 'ശൈലി',
      relatedTemples: 'ബന്ധപ്പെട്ട ക്ഷേത്രങ്ങൾ',
      share: 'പങ്കിടുക',
      shareCopied: 'ലിങ്ക് പകർത്തി',
      whyItMatters: 'ഈ ക്ഷേത്രത്തിന്റെ പ്രാധാന്യം',
      supportTemple: 'ഈ ക്ഷേത്രത്തെ പിന്തുണയ്ക്കുക',
      supportNote: 'സംഭാവനകൾ ക്ഷേത്രത്തിന്റെ ഔദ്യോഗിക മാർഗങ്ങളിലൂടെ നേരിട്ട് പോകുന്നു.',
      listenComingSoon: 'ഓഡിയോ കഥകൾ ഉടൻ വരുന്നു. ഓരോ ക്ഷേത്ര പേജിലും നിങ്ങളുടെ ഭാഷയിൽ ഒരു കഥ ഉണ്ടാകും.',
      videoStory: 'വീഡിയോ കഥ',
      stayNearby: 'സമീപം താമസം',
      stayNote: 'ക്ഷേത്രത്തിനു സമീപം താമസം. ബുക്കിംഗ് Airbnb-ൽ തുറക്കും.',
      sponsored: 'പരസ്യം',
      listYourStay: 'നിങ്ങളുടെ താമസം ഇവിടെ ചേർക്കൂ',
      languageName: 'മലയാളം',
    },
    footer: { follow: 'പിന്തുടരൂ' },
    music: { heading: 'ഭക്തി സംഗീതം', cta: 'YouTube-ൽ കേൾക്കൂ' },
    festivals: {
      title: 'ഉത്സവ കലണ്ടർ',
      intro:
        'തമിഴ് വർഷത്തിലുടനീളമുള്ള പ്രധാന ക്ഷേത്ര ഉത്സവങ്ങൾ. ഒരു ഉത്സവത്തിൽ തൊട്ട് അത് ആഘോഷിക്കുന്ന എല്ലാ ക്ഷേത്രങ്ങളും കാണുക.',
      temples: 'ക്ഷേത്രങ്ങൾ',
      thisMonth: 'ഈ മാസം',
      comingUp: 'വരാനിരിക്കുന്നവ',
      addToCalendar: 'കലണ്ടറിൽ ചേർക്കുക',
      remindMe: 'ഓർമ്മിപ്പിക്കുക',
      remindActive: 'ഓർമ്മപ്പെടുത്തലുകൾ ഓണാണ്',
      remindError: 'ഓർമ്മപ്പെടുത്തലുകൾ ഓണാക്കാനായില്ല',
    },
    faq: {
      deityQ: '{name} ക്ഷേത്രത്തിലെ പ്രതിഷ്ഠ ആരാണ്?',
      festivalsQ: '{name} ക്ഷേത്രത്തിലെ പ്രധാന ഉത്സവങ്ങൾ ഏതൊക്കെയാണ്?',
      reachQ: '{name} ക്ഷേത്രത്തിൽ എങ്ങനെ എത്തിച്ചേരാം?',
    },
    offline: {
      download: 'ഓഫ്‌ലൈനായി ഡൗൺലോഡ് ചെയ്യുക',
      downloading: 'ഡൗൺലോഡ് ചെയ്യുന്നു…',
      available: 'ഓഫ്‌ലൈനിൽ ലഭ്യമാണ്',
      remove: 'ഡൗൺലോഡ് നീക്കം ചെയ്യുക',
    },
    install: {
      title: 'ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യൂ',
      body: 'ക്ഷേത്രം ആപ്പ് നിങ്ങളുടെ ഹോം സ്ക്രീനിൽ ചേർക്കൂ — സൗജന്യം, ഓഫ്‌ലൈനിലും പ്രവർത്തിക്കും.',
      action: 'ഇൻസ്റ്റാൾ ചെയ്യൂ',
      dismiss: 'ഇപ്പോൾ വേണ്ട',
      iosHint: 'ഷെയർ ഐക്കൺ അമർത്തി, “ഹോം സ്ക്രീനിൽ ചേർക്കുക” തിരഞ്ഞെടുക്കൂ.',
    },
  },
  hi: {
    appName: 'मंदिर',
    tagline: 'दक्षिण भारत के महान मंदिरों को खोजें, जानें और अनुभव करें',
    tabs: { home: 'होम', discover: 'खोज', yatra: 'यात्रा', festivals: 'उत्सव', listen: 'सुनें' },
    favorites: { save: 'सहेजें', saved: 'सहेजा गया', savedTitle: 'सहेजे गए मंदिर' },
    discover: {
      searchPlaceholder: 'मंदिर, देवता, स्थान खोजें…',
      search: 'खोजें',
      circuit: 'मार्ग',
      region: 'क्षेत्र',
      era: 'काल',
      all: 'सभी',
      unescoOnly: 'केवल यूनेस्को',
      clear: 'साफ़ करें',
      results: 'मंदिर',
      none: 'कोई मंदिर मेल नहीं खाता। फ़िल्टर हटाकर देखें।',
      eraEarly: '7वीं सदी तक',
      eraClassical: '8–13वीं सदी',
      eraLater: '14वीं सदी से',
      sort: 'क्रम',
      sortFeatured: 'विशेष',
      sortOldest: 'सबसे पुराने पहले',
      sortNewest: 'सबसे नए पहले',
      sortName: 'नाम अनुसार',
      page: 'पृष्ठ',
      pagePrev: 'पिछला',
      pageNext: 'अगला',
      loading: 'पूरी सूची लोड हो रही है…',
      nearMe: 'मेरे पास',
      locating: 'आपका स्थान खोजा जा रहा है…',
      locationError: 'आपका स्थान नहीं मिल सका। अनुमति जाँचें।',
      away: 'दूर',
      nearestFirst: 'निकटतम पहले',
      nearMeWhy:
        'मंदिरों को आपसे दूरी के अनुसार क्रमबद्ध करें। आपका स्थान आपके डिवाइस पर ही रहता है — कहीं नहीं भेजा जाता।',
      useMyLocation: 'मेरा स्थान उपयोग करें',
      notNow: 'अभी नहीं',
      locationBlocked: 'इस साइट के लिए स्थान बंद है।',
      locationBlockedHow:
        'आपका ब्राउज़र इस साइट के लिए स्थान रोक रहा है — ऊपर दिया शहर चयन बिना अनुमति के काम करता है। (GPS उपयोग करने के लिए, ब्राउज़र की साइट सेटिंग्स में इस साइट के लिए स्थान अनुमति दें, फिर “मेरे पास” पर टैप करें।)',
      locationBlockedHowApp:
        'इस ऐप के लिए स्थान अवरुद्ध है — ऊपर दिया शहर चयन बिना अनुमति के काम करता है। (GPS उपयोग करने के लिए, अपने डिवाइस सेटिंग्स → ऐप्स में इस ऐप के लिए स्थान अनुमति दें, फिर ऐप दोबारा खोलें।)',
      orChooseCity: 'या किसी शहर से क्रमबद्ध करें:',
      chooseCity: 'शहर चुनें…',
      templesNearYou: 'आपके पास के मंदिर',
    },
    listen: {
      nowPlaying: 'अभी चल रहा है',
      play: 'चलाएँ',
      pause: 'रोकें',
      previous: 'पिछला',
      next: 'अगला',
      readStory: 'पूरी कथा पढ़ें',
    },
    sections: {
      history: 'इतिहास',
      architecture: 'वास्तुकला',
      legends: 'स्थल पुराण',
      festivals: 'उत्सव',
      experience: 'दर्शन अनुभव',
    },
    visit: {
      heading: 'दर्शन की योजना',
      timings: 'समय',
      dressCode: 'वेशभूषा',
      photography: 'फोटोग्राफी',
      gettingThere: 'पहुँचने का मार्ग',
    },
    labels: {
      templeOfTheDay: 'आज का मंदिर',
      allTemples: 'सभी मंदिर',
      circuits: 'तीर्थ मार्ग',
      stops: 'क्षेत्र',
      routeMap: 'यात्रा मार्ग मानचित्र',
      routeNote: 'दिखाया गया मार्ग केवल संकेत के लिए है, सड़क मार्ग नहीं।',
      drivingOrder: 'सुझाया गया यात्रा क्रम',
      routeTotal: 'कुल',
      routeEstimate: 'अनुमानित यात्रा दूरी और समय, योजना हेतु।',
      unitKm: 'किमी',
      unitHr: 'घं',
      unitMin: 'मि',
      partOf: 'इसका भाग',
      unesco: 'यूनेस्को विश्व धरोहर',
      deity: 'मूल देवता',
      dynasty: 'राजवंश',
      period: 'काल',
      style: 'शैली',
      relatedTemples: 'संबंधित मंदिर',
      share: 'साझा करें',
      shareCopied: 'लिंक कॉपी हो गया',
      whyItMatters: 'इस मंदिर का महत्व',
      supportTemple: 'इस मंदिर का समर्थन करें',
      supportNote: 'दान सीधे मंदिर के आधिकारिक माध्यमों से जाता है।',
      listenComingSoon: 'ऑडियो कथाएँ जल्द आ रही हैं। हर मंदिर पृष्ठ पर आपकी भाषा में एक कथा होगी।',
      videoStory: 'वीडियो कथा',
      stayNearby: 'पास ठहराव',
      stayNote: 'मंदिर के पास ठहरने की जगह। बुकिंग Airbnb पर खुलेगी।',
      sponsored: 'प्रायोजित',
      listYourStay: 'अपना ठहराव यहाँ जोड़ें',
      languageName: 'हिन्दी',
    },
    footer: { follow: 'फ़ॉलो करें' },
    music: { heading: 'भक्ति संगीत', cta: 'YouTube पर सुनें' },
    festivals: {
      title: 'उत्सव कैलेंडर',
      intro:
        'तमिल वर्ष भर के प्रमुख मंदिर उत्सव। किसी उत्सव पर टैप करके उसे मनाने वाले सभी मंदिर देखें।',
      temples: 'मंदिर',
      thisMonth: 'इस माह',
      comingUp: 'आगामी',
      addToCalendar: 'कैलेंडर में जोड़ें',
      remindMe: 'याद दिलाएँ',
      remindActive: 'रिमाइंडर चालू',
      remindError: 'रिमाइंडर चालू नहीं हो सके',
    },
    faq: {
      deityQ: '{name} मंदिर में किस देवता की पूजा होती है?',
      festivalsQ: '{name} मंदिर के प्रमुख उत्सव कौन-से हैं?',
      reachQ: '{name} मंदिर तक कैसे पहुँचें?',
    },
    offline: {
      download: 'ऑफ़लाइन डाउनलोड करें',
      downloading: 'डाउनलोड हो रहा है…',
      available: 'ऑफ़लाइन उपलब्ध',
      remove: 'डाउनलोड हटाएँ',
    },
    install: {
      title: 'ऐप इंस्टॉल करें',
      body: 'मंदिर ऐप को अपनी होम स्क्रीन पर जोड़ें — निःशुल्क, ऑफ़लाइन भी चलता है।',
      action: 'इंस्टॉल करें',
      dismiss: 'अभी नहीं',
      iosHint: 'शेयर आइकन दबाएँ, फिर “होम स्क्रीन पर जोड़ें” चुनें।',
    },
  },
  bn: {
    "appName": "মন্দির",
    "tagline": "দক্ষিণ ভারতের মহান মন্দিরগুলি খুঁজুন, জানুন ও অনুভব করুন",
    "tabs": {
      "home": "হোম",
      "discover": "অনুসন্ধান",
      "yatra": "যাত্রা",
      "festivals": "উৎসব",
      "listen": "শুনুন"
    },
    "favorites": {
      "save": "সংরক্ষণ",
      "saved": "সংরক্ষিত",
      "savedTitle": "সংরক্ষিত মন্দির"
    },
    "discover": {
      "searchPlaceholder": "মন্দির, দেবতা, স্থান খুঁজুন…",
      "search": "খুঁজুন",
      "circuit": "পথ",
      "region": "অঞ্চল",
      "era": "যুগ",
      "all": "সব",
      "unescoOnly": "শুধু ইউনেস্কো",
      "clear": "মুছুন",
      "results": "মন্দির",
      "none": "কোনো মন্দির মেলেনি। ফিল্টার মুছে দেখুন।",
      "eraEarly": "৭ম শতাব্দী পর্যন্ত",
      "eraClassical": "৮–১৩ শতাব্দী",
      "eraLater": "১৪ শতাব্দী থেকে",
      "sort": "ক্রম",
      "sortFeatured": "বিশেষ",
      "sortOldest": "পুরোনো আগে",
      "sortNewest": "নতুন আগে",
      "sortName": "নাম অনুসারে",
      "page": "পৃষ্ঠা",
      "pagePrev": "আগের",
      "pageNext": "পরের",
      "loading": "সম্পূর্ণ তালিকা লোড হচ্ছে…",
      "nearMe": "আমার কাছে",
      "locating": "আপনার অবস্থান খোঁজা হচ্ছে…",
      "locationError": "আপনার অবস্থান পাওয়া যায়নি। অনুমতি পরীক্ষা করুন।",
      "away": "দূরে",
      "nearestFirst": "নিকটতম আগে",
      "nearMeWhy": "মন্দিরগুলি আপনার থেকে দূরত্ব অনুসারে সাজান। আপনার অবস্থান আপনার ডিভাইসেই থাকে — কোথাও পাঠানো হয় না।",
      "useMyLocation": "আমার অবস্থান ব্যবহার করুন",
      "notNow": "এখন নয়",
      "locationBlocked": "এই সাইটের জন্য অবস্থান বন্ধ আছে।",
      "locationBlockedHow": "আপনার ব্রাউজার এই সাইটের জন্য অবস্থান আটকাচ্ছে — উপরের শহর নির্বাচন অনুমতি ছাড়াই কাজ করে। (GPS ব্যবহার করতে, ব্রাউজারের সাইট সেটিংসে এই সাইটের জন্য অবস্থান অনুমতি দিন, তারপর “আমার কাছে” ট্যাপ করুন।)",
      "locationBlockedHowApp": "এই অ্যাপের জন্য অবস্থান আটকানো আছে — উপরের শহর নির্বাচন অনুমতি ছাড়াই কাজ করে। (GPS ব্যবহার করতে, আপনার ডিভাইস সেটিংস → অ্যাপস-এ এই অ্যাপের জন্য অবস্থান অনুমতি দিন, তারপর আবার খুলুন।)",
      "orChooseCity": "অথবা কোনো শহর থেকে সাজান:",
      "chooseCity": "একটি শহর বাছুন…",
      "templesNearYou": "আপনার কাছের মন্দির"
    },
    "listen": {
      "nowPlaying": "এখন বাজছে",
      "play": "চালান",
      "pause": "থামান",
      "previous": "আগের",
      "next": "পরের",
      "readStory": "পূর্ণ কাহিনি পড়ুন"
    },
    "sections": {
      "history": "ইতিহাস",
      "architecture": "স্থাপত্য",
      "legends": "স্থল পুরাণ",
      "festivals": "উৎসব",
      "experience": "দর্শন অনুভব"
    },
    "visit": {
      "heading": "দর্শনের পরিকল্পনা",
      "timings": "সময়",
      "dressCode": "পোশাকবিধি",
      "photography": "ফটোগ্রাফি",
      "gettingThere": "পৌঁছানোর পথ"
    },
    "labels": {
      "templeOfTheDay": "আজকের মন্দির",
      "allTemples": "সব মন্দির",
      "circuits": "তীর্থযাত্রা পথ",
      "stops": "ক্ষেত্র",
      "routeMap": "যাত্রা মানচিত্র",
      "routeNote": "দেখানো পথ কেবল নির্দেশক, সড়কপথ নয়।",
      "drivingOrder": "প্রস্তাবিত যাত্রা ক্রম",
      "routeTotal": "মোট",
      "routeEstimate": "আনুমানিক যাত্রা দূরত্ব ও সময়, পরিকল্পনার জন্য।",
      "unitKm": "কিমি",
      "unitHr": "ঘণ্টা",
      "unitMin": "মি",
      "partOf": "এর অংশ",
      "unesco": "ইউনেস্কো বিশ্ব ঐতিহ্য",
      "deity": "মূল দেবতা",
      "dynasty": "রাজবংশ",
      "period": "কাল",
      "style": "শৈলী",
      "relatedTemples": "সম্পর্কিত মন্দির",
      "share": "শেয়ার",
      "shareCopied": "লিঙ্ক কপি হয়েছে",
      "whyItMatters": "এই মন্দিরের বিশেষত্ব",
      "supportTemple": "এই মন্দিরকে সমর্থন করুন",
      "supportNote": "দান সরাসরি মন্দিরের অফিসিয়াল মাধ্যমে যায়।",
      "listenComingSoon": "অডিও কাহিনি শীঘ্রই আসছে। প্রতিটি মন্দিরের পাতায় আপনার ভাষায় একটি কাহিনি থাকবে।",
      "videoStory": "ভিডিও কাহিনি",
      "stayNearby": "কাছে থাকার জায়গা",
      "stayNote": "মন্দিরের কাছে থাকার ব্যবস্থা। বুকিং Airbnb-তে খুলবে।",
      "sponsored": "বিজ্ঞাপন",
      "listYourStay": "আপনার থাকার জায়গা এখানে যোগ করুন",
      "languageName": "বাংলা"
    },
    "footer": {
      "follow": "অনুসরণ করুন"
    },
    "music": {
      "heading": "ভক্তি সংগীত",
      "cta": "YouTube-এ শুনুন"
    },
    "festivals": {
      "title": "উৎসব পঞ্জিকা",
      "intro": "তামিল বছর জুড়ে প্রধান মন্দির উৎসব। কোনো উৎসব ট্যাপ করে তা উদযাপনকারী সব মন্দির দেখুন।",
      "temples": "মন্দির",
      "thisMonth": "এই মাসে",
      "comingUp": "আসন্ন",
      "addToCalendar": "ক্যালেন্ডারে যোগ করুন",
      "remindMe": "মনে করিয়ে দিন",
      "remindActive": "রিমাইন্ডার চালু",
      "remindError": "রিমাইন্ডার চালু করা যায়নি"
    },
    "faq": {
      "deityQ": "{name} মন্দিরে কোন দেবতার পূজা হয়?",
      "festivalsQ": "{name} মন্দিরের প্রধান উৎসব কোনগুলি?",
      "reachQ": "{name} মন্দিরে কীভাবে পৌঁছাবেন?"
    },
    "offline": {
      "download": "অফলাইনের জন্য ডাউনলোড",
      "downloading": "ডাউনলোড হচ্ছে…",
      "available": "অফলাইনে উপলব্ধ",
      "remove": "ডাউনলোড সরান"
    },
    "install": {
      "title": "অ্যাপ ইনস্টল করুন",
      "body": "মন্দির অ্যাপ আপনার হোম স্ক্রিনে যোগ করুন — বিনামূল্যে, অফলাইনেও চলে, অ্যাকাউন্ট লাগে না।",
      "action": "ইনস্টল",
      "dismiss": "এখন নয়",
      "iosHint": "শেয়ার আইকন ট্যাপ করুন, তারপর “হোম স্ক্রিনে যোগ করুন” বাছুন।"
    }
  },
  mr: {
    "appName": "मंदिर",
    "tagline": "दक्षिण भारतातील महान मंदिरे शोधा, जाणून घ्या आणि अनुभवा",
    "tabs": {
      "home": "मुख्यपृष्ठ",
      "discover": "शोध",
      "yatra": "यात्रा",
      "festivals": "उत्सव",
      "listen": "ऐका"
    },
    "favorites": {
      "save": "जतन करा",
      "saved": "जतन केले",
      "savedTitle": "जतन केलेली मंदिरे"
    },
    "discover": {
      "searchPlaceholder": "मंदिरे, देवता, स्थळे शोधा…",
      "search": "शोधा",
      "circuit": "मार्ग",
      "region": "प्रदेश",
      "era": "काळ",
      "all": "सर्व",
      "unescoOnly": "फक्त युनेस्को",
      "clear": "साफ करा",
      "results": "मंदिरे",
      "none": "कोणतेही मंदिर जुळत नाही. फिल्टर काढून पहा.",
      "eraEarly": "७व्या शतकापर्यंत",
      "eraClassical": "८वे–१३वे शतक",
      "eraLater": "१४व्या शतकापासून पुढे",
      "sort": "क्रमवारी",
      "sortFeatured": "वैशिष्ट्यपूर्ण",
      "sortOldest": "सर्वात जुने प्रथम",
      "sortNewest": "सर्वात नवे प्रथम",
      "sortName": "नावानुसार",
      "page": "पान",
      "pagePrev": "मागील",
      "pageNext": "पुढील",
      "loading": "संपूर्ण सूची लोड होत आहे…",
      "nearMe": "माझ्या जवळ",
      "locating": "तुमचे स्थान शोधत आहे…",
      "locationError": "तुमचे स्थान मिळवता आले नाही. स्थान परवानगी तपासा.",
      "away": "अंतरावर",
      "nearestFirst": "सर्वात जवळचे प्रथम",
      "nearMeWhy": "मंदिरे तुमच्यापासूनच्या अंतरानुसार क्रमवारीत लावा. तुमचे स्थान तुमच्या उपकरणावरच राहते — ते कुठेही पाठवले जात नाही.",
      "useMyLocation": "माझे स्थान वापरा",
      "notNow": "आता नको",
      "locationBlocked": "या साइटसाठी स्थान बंद केले आहे.",
      "locationBlockedHow": "तुमचा ब्राउझर या साइटसाठी स्थान अडवत आहे — वरील शहर निवडक परवानगीशिवाय चालते, कोणत्याही परवानगीची गरज नाही. (GPS वापरण्यासाठी, तुमच्या ब्राउझरच्या साइट सेटिंग्जमध्ये या साइटसाठी स्थानास परवानगी द्या, नंतर “माझ्या जवळ” वर टॅप करा.)",
      "locationBlockedHowApp": "या अ‍ॅपसाठी स्थान अडवले आहे — वरील शहर निवडक परवानगीशिवाय चालते, कोणत्याही परवानगीची गरज नाही. (GPS वापरण्यासाठी, तुमच्या उपकरण सेटिंग्ज → अ‍ॅप्स मध्ये या अ‍ॅपसाठी स्थानास परवानगी द्या, नंतर पुन्हा उघडा.)",
      "orChooseCity": "किंवा एखाद्या शहरावरून क्रमवारी लावा:",
      "chooseCity": "शहर निवडा…",
      "templesNearYou": "तुमच्या जवळची मंदिरे"
    },
    "listen": {
      "nowPlaying": "सध्या वाजत आहे",
      "play": "वाजवा",
      "pause": "थांबवा",
      "previous": "मागील",
      "next": "पुढील",
      "readStory": "संपूर्ण कथा वाचा"
    },
    "sections": {
      "history": "इतिहास",
      "architecture": "वास्तुकला",
      "legends": "दंतकथा",
      "festivals": "उत्सव",
      "experience": "अनुभव"
    },
    "visit": {
      "heading": "तुमच्या दर्शनाचे नियोजन",
      "timings": "वेळा",
      "dressCode": "वेशभूषा",
      "photography": "छायाचित्रण",
      "gettingThere": "तिथे कसे पोहोचाल"
    },
    "labels": {
      "templeOfTheDay": "आजचे मंदिर",
      "allTemples": "सर्व मंदिरे",
      "circuits": "तीर्थयात्रा मार्ग",
      "stops": "थांबे",
      "routeMap": "मार्ग नकाशा",
      "routeNote": "दाखवलेला मार्ग केवळ सूचक आहे, रस्त्याचा मार्ग नाही.",
      "drivingOrder": "सुचवलेला वाहन क्रम",
      "routeTotal": "एकूण",
      "routeEstimate": "अंदाजे प्रवास अंतर व वेळ, नियोजनासाठी.",
      "unitKm": "किमी",
      "unitHr": "तास",
      "unitMin": "मि",
      "partOf": "याचा भाग",
      "unesco": "युनेस्को जागतिक वारसा",
      "deity": "देवता",
      "dynasty": "राजवंश",
      "period": "कालखंड",
      "style": "शैली",
      "relatedTemples": "संबंधित मंदिरे",
      "share": "शेअर करा",
      "shareCopied": "दुवा कॉपी केला",
      "whyItMatters": "हे मंदिर का महत्त्वाचे आहे",
      "supportTemple": "या मंदिराला पाठिंबा द्या",
      "supportNote": "देणग्या थेट मंदिराच्या अधिकृत माध्यमांतून जातात.",
      "listenComingSoon": "ध्वनी कथा लवकरच येत आहेत. प्रत्येक मंदिराच्या पानावर तुमच्या भाषेत निवेदित कथा असेल.",
      "videoStory": "व्हिडिओ कथा",
      "stayNearby": "जवळ राहण्याची सोय",
      "stayNote": "मंदिराजवळ राहण्याची सोय. बुकिंग Airbnb वर उघडेल.",
      "sponsored": "प्रायोजित",
      "listYourStay": "तुमची राहण्याची सोय येथे जोडा",
      "languageName": "मराठी"
    },
    "footer": {
      "follow": "फॉलो करा"
    },
    "music": {
      "heading": "भक्ती संगीत",
      "cta": "YouTube वर ऐका"
    },
    "festivals": {
      "title": "उत्सव दिनदर्शिका",
      "intro": "तमिळ वर्षातील प्रमुख मंदिर उत्सव. तो साजरा करणारी सर्व मंदिरे पाहण्यासाठी एखाद्या उत्सवावर टॅप करा.",
      "temples": "मंदिरे",
      "thisMonth": "या महिन्यात",
      "comingUp": "लवकरच येणारे",
      "addToCalendar": "दिनदर्शिकेत जोडा",
      "remindMe": "मला आठवण करा",
      "remindActive": "आठवणी चालू",
      "remindError": "आठवणी चालू करता आल्या नाहीत"
    },
    "faq": {
      "deityQ": "{name} येथे कोणत्या देवतेची पूजा केली जाते?",
      "festivalsQ": "{name} येथील प्रमुख उत्सव कोणते आहेत?",
      "reachQ": "{name} येथे मी कसे पोहोचू?"
    },
    "offline": {
      "download": "ऑफलाइनसाठी डाउनलोड करा",
      "downloading": "डाउनलोड होत आहे…",
      "available": "ऑफलाइन उपलब्ध",
      "remove": "डाउनलोड काढा"
    },
    "install": {
      "title": "अ‍ॅप इन्स्टॉल करा",
      "body": "मंदिर तुमच्या होम स्क्रीनवर जोडा — मोफत, ऑफलाइन चालते, खाते नको.",
      "action": "इन्स्टॉल करा",
      "dismiss": "आता नको",
      "iosHint": "शेअर चिन्हावर टॅप करा, नंतर “Add to Home Screen”."
    }
  },
  or: {
    "appName": "ମନ୍ଦିର",
    "tagline": "ଦକ୍ଷିଣ ଭାରତର ମହାନ ମନ୍ଦିରଗୁଡ଼ିକୁ ଖୋଜନ୍ତୁ, ଜାଣନ୍ତୁ ଓ ଅନୁଭବ କରନ୍ତୁ",
    "tabs": {
      "home": "ମୂଳପୃଷ୍ଠା",
      "discover": "ଖୋଜ",
      "yatra": "ଯାତ୍ରା",
      "festivals": "ଉତ୍ସବ",
      "listen": "ଶୁଣନ୍ତୁ"
    },
    "favorites": {
      "save": "ସାଇତନ୍ତୁ",
      "saved": "ସାଇତାଗଲା",
      "savedTitle": "ସାଇତା ମନ୍ଦିର"
    },
    "discover": {
      "searchPlaceholder": "ମନ୍ଦିର, ଦେବତା, ସ୍ଥାନ ଖୋଜନ୍ତୁ…",
      "search": "ଖୋଜନ୍ତୁ",
      "circuit": "ପରିକ୍ରମା",
      "region": "ଅଞ୍ଚଳ",
      "era": "କାଳ",
      "all": "ସମସ୍ତ",
      "unescoOnly": "କେବଳ ୟୁନେସ୍କୋ",
      "clear": "ସଫା କରନ୍ତୁ",
      "results": "ମନ୍ଦିର",
      "none": "କୌଣସି ମନ୍ଦିର ମେଳ ଖାଉନାହିଁ। ଫିଲ୍ଟର ହଟାଇ ଦେଖନ୍ତୁ।",
      "eraEarly": "୭ମ ଶତାବ୍ଦୀ ପର୍ଯ୍ୟନ୍ତ",
      "eraClassical": "୮–୧୩ଶ ଶତାବ୍ଦୀ",
      "eraLater": "୧୪ଶ ଶତାବ୍ଦୀଠାରୁ",
      "sort": "କ୍ରମ",
      "sortFeatured": "ବିଶେଷ",
      "sortOldest": "ପୁରୁଣା ପ୍ରଥମେ",
      "sortNewest": "ନୂଆ ପ୍ରଥମେ",
      "sortName": "ନାମ ଅନୁସାରେ",
      "page": "ପୃଷ୍ଠା",
      "pagePrev": "ପୂର୍ବବର୍ତ୍ତୀ",
      "pageNext": "ପରବର୍ତ୍ତୀ",
      "loading": "ସମ୍ପୂର୍ଣ୍ଣ ତାଲିକା ଲୋଡ୍ ହେଉଛି…",
      "nearMe": "ମୋ ନିକଟରେ",
      "locating": "ଆପଣଙ୍କ ଅବସ୍ଥାନ ଖୋଜାଯାଉଛି…",
      "locationError": "ଆପଣଙ୍କ ଅବସ୍ଥାନ ମିଳିଲା ନାହିଁ। ଅବସ୍ଥାନ ଅନୁମତି ଯାଞ୍ଚ କରନ୍ତୁ।",
      "away": "ଦୂରରେ",
      "nearestFirst": "ନିକଟତମ ପ୍ରଥମେ",
      "nearMeWhy": "ମନ୍ଦିରଗୁଡ଼ିକୁ ଆପଣଙ୍କଠାରୁ କେତେ ନିକଟରେ ଅଛି ସେହି ଅନୁଯାୟୀ କ୍ରମାନ୍ୱିତ କରନ୍ତୁ। ଆପଣଙ୍କ ଅବସ୍ଥାନ ଆପଣଙ୍କ ଉପକରଣରେ ହିଁ ରହେ — ଏହା କେଉଁଠାକୁ ପଠାଯାଏ ନାହିଁ।",
      "useMyLocation": "ମୋ ଅବସ୍ଥାନ ବ୍ୟବହାର କରନ୍ତୁ",
      "notNow": "ବର୍ତ୍ତମାନ ନୁହେଁ",
      "locationBlocked": "ଏହି ସାଇଟ୍ ପାଇଁ ଅବସ୍ଥାନ ବନ୍ଦ କରାଯାଇଛି।",
      "locationBlockedHow": "ଆପଣଙ୍କ ବ୍ରାଉଜର ଏହି ସାଇଟ୍ ପାଇଁ ଅବସ୍ଥାନ ଅଟକାଉଛି — ଉପରେ ଥିବା ସହର ଚୟନ ଅନୁମତି ବିନା କାମ କରେ। (GPS ବ୍ୟବହାର କରିବାକୁ, ବ୍ରାଉଜରର ସାଇଟ୍ ସେଟିଂସରେ ଏହି ସାଇଟ୍ ପାଇଁ ଅବସ୍ଥାନ ଅନୁମତି ଦିଅନ୍ତୁ, ତାପରେ “ମୋ ନିକଟରେ” ଟ୍ୟାପ୍ କରନ୍ତୁ।)",
      "locationBlockedHowApp": "ଏହି ଆପ୍ ପାଇଁ ଅବସ୍ଥାନ ଅଟକାଯାଇଛି — ଉପରେ ଥିବା ସହର ଚୟନ ଅନୁମତି ବିନା କାମ କରେ। (GPS ବ୍ୟବହାର କରିବାକୁ, ଆପଣଙ୍କ ଉପକରଣ ସେଟିଂସ → ଆପ୍ସରେ ଏହି ଆପ୍ ପାଇଁ ଅବସ୍ଥାନ ଅନୁମତି ଦିଅନ୍ତୁ, ତାପରେ ପୁଣି ଖୋଲନ୍ତୁ।)",
      "orChooseCity": "କିମ୍ବା କୌଣସି ସହରରୁ କ୍ରମାନ୍ୱିତ କରନ୍ତୁ:",
      "chooseCity": "ଏକ ସହର ବାଛନ୍ତୁ…",
      "templesNearYou": "ଆପଣଙ୍କ ନିକଟସ୍ଥ ମନ୍ଦିର"
    },
    "listen": {
      "nowPlaying": "ବର୍ତ୍ତମାନ ବାଜୁଛି",
      "play": "ଚଲାନ୍ତୁ",
      "pause": "ବିରତି",
      "previous": "ପୂର୍ବବର୍ତ୍ତୀ",
      "next": "ପରବର୍ତ୍ତୀ",
      "readStory": "ସମ୍ପୂର୍ଣ୍ଣ କାହାଣୀ ପଢ଼ନ୍ତୁ"
    },
    "sections": {
      "history": "ଇତିହାସ",
      "architecture": "ସ୍ଥାପତ୍ୟ",
      "legends": "ସ୍ଥଳ ପୁରାଣ",
      "festivals": "ଉତ୍ସବ",
      "experience": "ଦର୍ଶନ ଅନୁଭୂତି"
    },
    "visit": {
      "heading": "ଆପଣଙ୍କ ଦର୍ଶନ ଯୋଜନା",
      "timings": "ସମୟ",
      "dressCode": "ପୋଷାକ ବିଧି",
      "photography": "ଫଟୋଗ୍ରାଫି",
      "gettingThere": "ପହଞ୍ଚିବା ବାଟ"
    },
    "labels": {
      "templeOfTheDay": "ଆଜିର ମନ୍ଦିର",
      "allTemples": "ସମସ୍ତ ମନ୍ଦିର",
      "circuits": "ତୀର୍ଥ ପରିକ୍ରମା",
      "stops": "କ୍ଷେତ୍ର",
      "routeMap": "ଯାତ୍ରା ମାନଚିତ୍ର",
      "routeNote": "ଦର୍ଶାଯାଇଥିବା ବାଟ କେବଳ ସାଙ୍କେତିକ, ରାସ୍ତା ମାର୍ଗ ନୁହେଁ।",
      "drivingOrder": "ପ୍ରସ୍ତାବିତ ଯାତ୍ରା କ୍ରମ",
      "routeTotal": "ମୋଟ",
      "routeEstimate": "ଆନୁମାନିକ ଯାତ୍ରା ଦୂରତା ଓ ସମୟ, ଯୋଜନା ପାଇଁ।",
      "unitKm": "କିମି",
      "unitHr": "ଘଣ୍ଟା",
      "unitMin": "ମି",
      "partOf": "ଏହାର ଅଂଶ",
      "unesco": "ୟୁନେସ୍କୋ ବିଶ୍ୱ ଐତିହ୍ୟ",
      "deity": "ଦେବତା",
      "dynasty": "ରାଜବଂଶ",
      "period": "କାଳ",
      "style": "ଶୈଳୀ",
      "relatedTemples": "ସମ୍ବନ୍ଧିତ ମନ୍ଦିର",
      "share": "ସେୟାର କରନ୍ତୁ",
      "shareCopied": "ଲିଙ୍କ କପି ହେଲା",
      "whyItMatters": "ଏହି ମନ୍ଦିରର ମହତ୍ତ୍ୱ",
      "supportTemple": "ଏହି ମନ୍ଦିରକୁ ସହଯୋଗ କରନ୍ତୁ",
      "supportNote": "ଦାନ ସିଧାସଳଖ ମନ୍ଦିରର ଆନୁଷ୍ଠାନିକ ମାଧ୍ୟମ ଦେଇ ଯାଏ।",
      "listenComingSoon": "ଅଡିଓ କାହାଣୀ ଶୀଘ୍ର ଆସୁଛି। ପ୍ରତ୍ୟେକ ମନ୍ଦିର ପୃଷ୍ଠାରେ ଆପଣଙ୍କ ଭାଷାରେ ଏକ ବର୍ଣ୍ଣିତ କାହାଣୀ ରହିବ।",
      "videoStory": "ଭିଡିଓ କାହାଣୀ",
      "stayNearby": "ପାଖରେ ରହିବା",
      "stayNote": "ମନ୍ଦିର ପାଖରେ ରହିବା ସ୍ଥାନ। ବୁକିଂ Airbnb ରେ ଖୋଲିବ।",
      "sponsored": "ପ୍ରାୟୋଜିତ",
      "listYourStay": "ଆପଣଙ୍କ ରହିବା ସ୍ଥାନ ଏଠାରେ ଯୋଡ଼ନ୍ତୁ",
      "languageName": "ଓଡ଼ିଆ"
    },
    "footer": {
      "follow": "ଅନୁସରଣ କରନ୍ତୁ"
    },
    "music": {
      "heading": "ଭକ୍ତି ସଙ୍ଗୀତ",
      "cta": "YouTube ରେ ଶୁଣନ୍ତୁ"
    },
    "festivals": {
      "title": "ଉତ୍ସବ କ୍ୟାଲେଣ୍ଡର",
      "intro": "ତାମିଲ ବର୍ଷ ଯାକ ପ୍ରମୁଖ ମନ୍ଦିର ଉତ୍ସବ। ଗୋଟିଏ ଉତ୍ସବ ଉପରେ ଟ୍ୟାପ୍ କରି ଏହାକୁ ପାଳନ କରୁଥିବା ସମସ୍ତ ମନ୍ଦିର ଦେଖନ୍ତୁ।",
      "temples": "ମନ୍ଦିର",
      "thisMonth": "ଏହି ମାସ",
      "comingUp": "ଆଗାମୀ",
      "addToCalendar": "କ୍ୟାଲେଣ୍ଡରରେ ଯୋଡ଼ନ୍ତୁ",
      "remindMe": "ମୋତେ ମନେ ପକାନ୍ତୁ",
      "remindActive": "ସ୍ମାରକ ଚାଲୁ ଅଛି",
      "remindError": "ସ୍ମାରକ ଚାଲୁ କରିହେଲା ନାହିଁ"
    },
    "faq": {
      "deityQ": "{name} ମନ୍ଦିରରେ କେଉଁ ଦେବତାଙ୍କ ପୂଜା ହୁଏ?",
      "festivalsQ": "{name} ମନ୍ଦିରର ପ୍ରମୁଖ ଉତ୍ସବ କଣ କଣ?",
      "reachQ": "{name} ମନ୍ଦିରକୁ କିପରି ପହଞ୍ଚିବି?"
    },
    "offline": {
      "download": "ଅଫଲାଇନ ପାଇଁ ଡାଉନଲୋଡ କରନ୍ତୁ",
      "downloading": "ଡାଉନଲୋଡ ହେଉଛି…",
      "available": "ଅଫଲାଇନରେ ଉପଲବ୍ଧ",
      "remove": "ଡାଉନଲୋଡ ହଟାନ୍ତୁ"
    },
    "install": {
      "title": "ଆପ୍ ଇନଷ୍ଟଲ କରନ୍ତୁ",
      "body": "ମନ୍ଦିର ଆପ୍‌କୁ ଆପଣଙ୍କ ହୋମ ସ୍କ୍ରିନରେ ଯୋଡ଼ନ୍ତୁ — ମାଗଣା, ଅଫଲାଇନରେ ମଧ୍ୟ ଚାଲେ, ଆକାଉଣ୍ଟ ଆବଶ୍ୟକ ନାହିଁ।",
      "action": "ଇନଷ୍ଟଲ କରନ୍ତୁ",
      "dismiss": "ବର୍ତ୍ତମାନ ନୁହେଁ",
      "iosHint": "ସେୟାର ଆଇକନରେ ଟ୍ୟାପ୍ କରନ୍ତୁ, ତାପରେ “ହୋମ ସ୍କ୍ରିନରେ ଯୋଡ଼ନ୍ତୁ” ବାଛନ୍ତୁ।"
    }
  },
  zh: {
    appName: '神庙',
    tagline: '发现、了解并亲历南印度的伟大神庙',
    tabs: { home: '首页', discover: '搜索', yatra: '朝圣之旅', festivals: '节庆', listen: '聆听' },
    favorites: { save: '收藏', saved: '已收藏', savedTitle: '已收藏的神庙' },
    discover: {
      searchPlaceholder: '搜索神庙、神祇、地点…',
      search: '搜索',
      circuit: '朝圣路线',
      region: '地区',
      era: '年代',
      all: '全部',
      unescoOnly: '仅限联合国教科文组织遗产',
      clear: '清除',
      results: '座神庙',
      none: '没有符合条件的神庙。请尝试清除筛选条件。',
      eraEarly: '公元7世纪以前',
      eraClassical: '8至13世纪',
      eraLater: '14世纪及以后',
      sort: '排序',
      sortFeatured: '精选',
      sortOldest: '由古至今',
      sortNewest: '由新至旧',
      sortName: '按名称',
      page: '页',
      pagePrev: '上一页',
      pageNext: '下一页',
      loading: '正在加载完整目录…',
      nearMe: '我附近',
      locating: '正在获取您的位置…',
      locationError: '无法获取您的位置。请检查定位权限。',
      away: '距离',
      nearestFirst: '由近至远',
      nearMeWhy: '按神庙与您的距离排序。您的位置仅保留在您的设备上——绝不会发送到任何地方。',
      useMyLocation: '使用我的位置',
      notNow: '暂不',
      locationBlocked: '本网站的定位功能已关闭。',
      locationBlockedHow:
        '您的浏览器已阻止本网站的定位——上方的城市选择器无需定位权限即可使用。（若要使用GPS，请在浏览器的网站设置中允许本网站的定位权限，然后点按“我附近”。）',
      locationBlockedHowApp:
        '本应用的定位功能已被阻止——上方的城市选择器无需定位权限即可使用。（若要使用GPS，请在设备“设置→应用”中允许本应用的定位权限，然后重新打开。）',
      orChooseCity: '或从某座城市排序：',
      chooseCity: '选择一座城市…',
      templesNearYou: '您附近的神庙',
    },
    listen: {
      nowPlaying: '正在播放',
      play: '播放',
      pause: '暂停',
      previous: '上一个',
      next: '下一个',
      readStory: '阅读完整介绍',
    },
    sections: {
      history: '历史',
      architecture: '建筑',
      legends: '传说',
      festivals: '节庆',
      experience: '朝圣体验',
    },
    visit: {
      heading: '规划您的朝拜',
      timings: '开放时间',
      dressCode: '着装要求',
      photography: '摄影规定',
      gettingThere: '交通方式',
    },
    labels: {
      templeOfTheDay: '今日神庙',
      allTemples: '所有神庙',
      circuits: '朝圣路线',
      stops: '站',
      routeMap: '路线图',
      routeNote: '所示路线仅为示意，并非实际道路路线。',
      drivingOrder: '建议行车顺序',
      routeTotal: '合计',
      routeEstimate: '大致行车距离与时间，仅供规划参考。',
      unitKm: '公里',
      unitHr: '小时',
      unitMin: '分钟',
      partOf: '隶属于',
      unesco: '联合国教科文组织世界遗产',
      deity: '主神',
      dynasty: '王朝',
      period: '年代',
      style: '风格',
      relatedTemples: '相关神庙',
      share: '分享',
      shareCopied: '链接已复制',
      whyItMatters: '这座神庙的意义',
      supportTemple: '支持这座神庙',
      supportNote: '捐赠将直接通过神庙的官方渠道进行。',
      listenComingSoon: '语音介绍即将推出。每座神庙页面都将提供您所用语言的语音讲解。',
      videoStory: '视频介绍',
      stayNearby: '附近住宿',
      stayNote: '神庙附近的住宿。预订将在 Airbnb 上打开。',
      sponsored: '赞助',
      listYourStay: '在此登记您的住宿',
      languageName: '中文',
    },
    footer: { follow: '关注' },
    music: { heading: '虔敬音乐', cta: '在 YouTube 上聆听' },
    festivals: {
      title: '节庆日历',
      intro: '泰米尔历全年的主要神庙节庆。点按某个节庆，查看所有庆祝该节庆的神庙。',
      temples: '座神庙',
      thisMonth: '本月',
      comingUp: '即将到来',
      addToCalendar: '添加到日历',
      remindMe: '提醒我',
      remindActive: '提醒已开启',
      remindError: '无法开启提醒',
    },
    faq: {
      deityQ: '{name}供奉的是哪位神祇？',
      festivalsQ: '{name}的主要节庆有哪些？',
      reachQ: '如何前往{name}？',
    },
    offline: {
      download: '下载以离线使用',
      downloading: '正在下载…',
      available: '可离线使用',
      remove: '移除下载',
    },
    install: {
      title: '安装应用',
      body: '将“神庙”添加到您的主屏幕——免费、可离线使用、无需账户。',
      action: '安装',
      dismiss: '暂不',
      iosHint: '点按“分享”图标，然后选择“添加到主屏幕”。',
    },
  },
};

export function t(locale: Locale): UiStrings {
  return strings[locale] ?? strings.en;
}
