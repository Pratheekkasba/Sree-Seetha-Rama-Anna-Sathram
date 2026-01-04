import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "te";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

// Translations
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.donate": "Donate",
    "nav.volunteer": "Volunteer",
    "nav.about": "About",
    "nav.events": "Events",
    "nav.gallery": "Gallery",
    "nav.contact": "Contact",
    "nav.donateNow": "Donate Now",
    
    // Hero
    "hero.title1": "Sree Seetha Rama Anna Sathram",
    "hero.title2": "Annadana Seva",
    "hero.title3": "with Love",
    "hero.subtitle": "In the sacred tradition of Annadanaam - the gift of food - we believe that every meal shared is an act of love, compassion, and unity. Join us in nourishing bodies and souls across our communities.",
    "hero.donate": "Donate Now",
    "hero.volunteer": "Volunteer With Us",
    "hero.stats.meals": "Meals Served",
    "hero.stats.volunteers": "Volunteers",
    "hero.stats.communities": "Communities",
    
    // Home Page
    "home.mission.title": "Our Sacred",
    "home.mission.titleHighlight": "Mission",
    "home.mission.subtitle": "Rooted in the ancient wisdom of Annadanaam - the sacred act of food donation - we believe that nourishment is a fundamental right. Our mission transcends feeding the hungry; we aim to build bridges of compassion and unity through every meal shared.",
    "home.mission.compassionate": "Compassionate Giving",
    "home.mission.compassionateDesc": "Every meal is prepared and served with love, recognizing the divine in every soul we serve.",
    "home.mission.community": "Community Unity",
    "home.mission.communityDesc": "Building bridges across communities, bringing people together through the universal language of food.",
    "home.mission.sustainable": "Sustainable Impact",
    "home.mission.sustainableDesc": "Creating lasting change through education, empowerment, and sustainable food systems.",
    
    "home.gallery.title": "Moments of",
    "home.gallery.titleHighlight": "Service",
    "home.gallery.subtitle": "Capturing the spirit of giving and the joy of community",
    "home.gallery.viewFull": "View Full Gallery",
    
    "home.video.title": "Watch Our",
    "home.video.titleHighlight": "Service",
    "home.video.titleEnd": "in Action",
    "home.video.subtitle": "Experience the heart of Annadanaam through our community moments",
    
    "home.stats.title": "Our",
    "home.stats.titleHighlight": "Impact",
    "home.stats.subtitle": "Together, we're creating waves of positive change across communities",
    "home.stats.meals": "Meals Donated",
    "home.stats.volunteers": "Active Volunteers",
    "home.stats.communities": "Communities Served",
    "home.stats.growth": "Monthly Growth",
    
    "home.testimonials.title": "Voices of",
    "home.testimonials.titleHighlight": "Gratitude",
    "home.testimonials.subtitle": "Hear from our community members whose lives have been touched by the spirit of giving",
    "home.testimonials.quote1": "The joy on a child's face when receiving a warm meal is priceless. Annadanaam has given me purpose.",
    "home.testimonials.author1": "Priya Sharma",
    "home.testimonials.role1": "Volunteer since 2022",
    "home.testimonials.quote2": "Through food donation, I've learned that giving is not about abundance, but about sharing what we have with love.",
    "home.testimonials.author2": "Raj Patel",
    "home.testimonials.role2": "Monthly Donor",
    "home.testimonials.quote3": "Every grain of rice donated with devotion becomes a prayer for humanity's well-being.",
    "home.testimonials.author3": "Meera Krishnan",
    "home.testimonials.role3": "Community Leader",
    
    "home.cta.title": "Join the Sacred Act of",
    "home.cta.titleHighlight": "Annadanaam",
    "home.cta.subtitle": "Every contribution, whether time, resources, or love, creates ripples of positive change. Be part of something greater than yourself.",
    "home.cta.donate": "Start Donating Today",
    "home.cta.volunteer": "Become a Volunteer",
    
    // Gallery
    "gallery.title": "Gallery",
    "gallery.subtitle": "Moments of service, community, and joy.",
  },
  te: {
    // Navigation
    "nav.home": "హోమ్",
    "nav.donate": "దానం",
    "nav.volunteer": "స్వచ్ఛంద సేవ",
    "nav.about": "మాకు గురించి",
    "nav.events": "కార్యక్రమాలు",
    "nav.gallery": "గ్యాలరీ",
    "nav.contact": "సంప్రదించండి",
    "nav.donateNow": "ఇప్పుడే దానం చేయండి",
    
    // Hero
    "hero.title1": "శ్రీ సీతారామ అన్న సత్రం",
    "hero.title2": "అన్నదాన సేవ",
    "hero.title3": "ప్రేమతో",
    "hero.subtitle": "అన్నదానం యొక్క పవిత్రమైన సంప్రదాయంలో - ఆహారం యొక్క బహుమతి - ప్రతి భోజనం పంచుకోవడం ప్రేమ, కరుణ మరియు ఐక్యత యొక్క చర్య అని మేము నమ్ముతాము. మా సంఘాలలో శరీరాలు మరియు ఆత్మలను పోషించడంలో మాతో చేరండి.",
    "hero.donate": "ఇప్పుడే దానం చేయండి",
    "hero.volunteer": "మాతో స్వచ్ఛంద సేవ చేయండి",
    "hero.stats.meals": "భోజనాలు సేవ చేయబడ్డాయి",
    "hero.stats.volunteers": "స్వచ్ఛంద సేవకులు",
    "hero.stats.communities": "సంఘాలు",
    
    // Home Page
    "home.mission.title": "మా పవిత్రమైన",
    "home.mission.titleHighlight": "లక్ష్యం",
    "home.mission.subtitle": "అన్నదానం యొక్క ప్రాచీన జ్ఞానంలో ఆసిద్ధమై - ఆహార దానం యొక్క పవిత్రమైన చర్య - మేము పోషణ ప్రాథమిక హక్కు అని నమ్ముతాము. మా లక్ష్యం ఆకలితో ఉన్నవారికి ఆహారం అందించడానికి అతీతంగా ఉంది; ప్రతి వంట భోజనం ద్వారా కరుణ మరియు ఐక్యత వంతెనలను నిర్మించాలని లక్ష్యంగా ఉంది.",
    "home.mission.compassionate": "కరుణాజన్యమైన దానం",
    "home.mission.compassionateDesc": "ప్రతి భోజనం ప్రేమతో తయారు చేయబడుతుంది మరియు సేవ చేస్తాము, మేము సేవ చేసే ప్రతి ఆత్మలో దైవికాన్ని గుర్తిస్తాము.",
    "home.mission.community": "సంఘ ఐక్యత",
    "home.mission.communityDesc": "సంఘాలను అతిక్రమించి వంతెనలను నిర్మిస్తాము, ఆహారం యొక్క సార్వత్రిక భాష ద్వారా ప్రజలను కలుపుతాము.",
    "home.mission.sustainable": "స్థిరమైన ప్రభావం",
    "home.mission.sustainableDesc": "విద్య, శక్తీకరణ మరియు స్థిరమైన ఆహార వ్యవస్థల ద్వారా నిరంతర మార్పును సృష్టిస్తాము.",
    
    "home.gallery.title": "సేవ",
    "home.gallery.titleHighlight": "క్షణాలు",
    "home.gallery.subtitle": "దానం యొక్క ఆత్మ మరియు సంఘ ఆనందాన్ని పట్టుకోవడం",
    "home.gallery.viewFull": "పూర్తి గ్యాలరీని వీక్షించండి",
    
    "home.video.title": "మా",
    "home.video.titleHighlight": "సేవను",
    "home.video.titleEnd": "చర్యలో చూడండి",
    "home.video.subtitle": "మా సంఘ క్షణాల ద్వారా అన్నదానం యొక్క గుండెను అనుభవించండి",
    
    "home.stats.title": "మా",
    "home.stats.titleHighlight": "ప్రభావం",
    "home.stats.subtitle": "కలిసి, మేము సంఘాల్లో సానుకూల మార్పు యొక్క తరంగాలను సృష్టిస్తున్నాము",
    "home.stats.meals": "దానం చేసిన భోజనాలు",
    "home.stats.volunteers": "క్రియాశీల స్వచ్ఛంద సేవకులు",
    "home.stats.communities": "సేవ చేసిన సంఘాలు",
    "home.stats.growth": "నెలవారీ వృద్ధి",
    
    "home.testimonials.title": "కృతజ్ఞత యొక్క",
    "home.testimonials.titleHighlight": "వాక్కులు",
    "home.testimonials.subtitle": "దానం యొక్క ఆత్మ ద్వారా తమ జీవితాలు తాకబడిన మా సంఘ సభ్యుల నుండి వినండి",
    "home.testimonials.quote1": "వేడి భోజనం అందుకునేటప్పుడు పిల్లల ముఖంపై ఆనందం అమూల్యమైనది. అన్నదానం నాకు ఉద్దేశ్యాన్ని ఇచ్చింది.",
    "home.testimonials.author1": "ప్రియ శర్మ",
    "home.testimonials.role1": "2022 నుండి స్వచ్ఛంద సేవకుడు",
    "home.testimonials.quote2": "ఆహార దానం ద్వారా, దానం చేయడం సమృద్ధి గురించి కాదు, కానీ మన వద్ద ఉన్నదాన్ని ప్రేమతో పంచుకోవడం గురించి అని నేను నేర్చుకున్నాను.",
    "home.testimonials.author2": "రాజ్ పటేల్",
    "home.testimonials.role2": "నెలవారీ దాత",
    "home.testimonials.quote3": "భక్తితో దానం చేసిన ప్రతి బియ్యం ధాన్యం మానవాళి యొక్క శ్రేయస్సు కోసం ప్రార్థన అవుతుంది.",
    "home.testimonials.author3": "మీరా కృష్ణన్",
    "home.testimonials.role3": "సంఘ నాయకుడు",
    
    "home.cta.title": "అన్నదానం యొక్క పవిత్రమైన చర్యలో",
    "home.cta.titleHighlight": "చేరండి",
    "home.cta.subtitle": "ప్రతి సహకారం, సమయం, వనరులు లేదా ప్రేమ ఉన్నప్పటికీ, సానుకూల మార్పు యొక్క తరంగాలను సృష్టిస్తుంది. మీ కంటే పెద్దదైన దానిలో భాగం అవ్వండి.",
    "home.cta.donate": "ఇప్పుడే దానం ప్రారంభించండి",
    "home.cta.volunteer": "స్వచ్ఛంద సేవకుడిగా మారండి",
    
    // Gallery
    "gallery.title": "గ్యాలరీ",
    "gallery.subtitle": "సేవ, సంఘం మరియు ఆనందం యొక్క క్షణాలు.",
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Get saved language from localStorage or default to English
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("language") as Language;
      return saved === "te" || saved === "en" ? saved : "en";
    }
    return "en";
  });

  useEffect(() => {
    // Save language preference to localStorage
    localStorage.setItem("language", language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

