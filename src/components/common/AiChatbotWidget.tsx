import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Send, 
  X, 
  Sparkles, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Minimize2, 
  ArrowRight, 
  RefreshCw, 
  Check, 
  Copy, 
  Sprout, 
  Warehouse, 
  Scale, 
  Bookmark, 
  Store,
  ChevronDown,
  MessageSquareText,
  User,
  ExternalLink,
  Info
} from 'lucide-react';
import { useProcurement } from '../../context/ProcurementContext';
import { useLanguage } from '../../context/LanguageContext';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  actionUrl?: string;
  actionLabel?: string;
  actionIcon?: 'token' | 'rates' | 'grading' | 'stacking' | 'advisor';
  language?: string;
}

interface AiChatbotWidgetProps {
  onNavigate?: (route: string) => void;
}

import { SupportedLanguage } from '../../i18n/translations';
import { translatePhrase } from '../../i18n/universalTranslator';

export const AiChatbotWidget: React.FC<AiChatbotWidgetProps> = ({ onNavigate }) => {
  const { currentUser, activeMandi, mspCommodities, tokens } = useProcurement();
  const { currentLanguage, setLanguage, t } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedChatLang, setSelectedChatLang] = useState<SupportedLanguage>(currentLanguage);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  const isMerchant = currentUser?.role === 'merchant';

  // Synchronize chat language with portal language
  useEffect(() => {
    setSelectedChatLang(currentLanguage);
  }, [currentLanguage]);

  // Initial welcome message based on user role and language
  const getInitialMessages = (): ChatMessage[] => {
    let welcomeText = '';
    if (isMerchant) {
      if (selectedChatLang === 'hi') {
        welcomeText = `नमस्कार ${currentUser?.name || 'व्यापारी महोदय'}! 🏢\n\nमैं **शेतकरी राजा एआई सहायक** हूँ। डिपो गोदाम, शेड एवं स्टैक क्षमता, गुणवत्ता मानक (FAQ), या लंबित टोकन स्वीकृति के बारे में आपको क्या जानकारी चाहिए?`;
      } else if (selectedChatLang === 'en') {
        welcomeText = `Hello ${currentUser?.name || 'Merchant'}! 🏢\n\nI am **Shetkari Raja AI Assistant**. How can I help you with depot storage, sheds and stacks, FAQ quality standards, or pending truck approvals?`;
      } else {
        welcomeText = `नमस्कार ${currentUser?.name || 'व्यापारी महोदय'}! 🏢\n\nमी **शेतकरी राजा AI सहाय्यक** आहे. डेपो गोदाम, शेड आणि स्टॅक क्षमता, आर्द्रता मानके (FAQ), किंवा प्रलंबित टोकन मंजुरी याबद्दल आपल्याला काय मदत हवी आहे?`;
      }
    } else {
      if (selectedChatLang === 'hi') {
        welcomeText = `नमस्कार ${currentUser?.name || 'किसान भाई'}! 🙏🌾\n\nमैं **शेतकरी राजा एआई कृषि सहायक** हूँ। मैं आपको:\n• **न्यूनतम समर्थन मूल्य (MSP) एवं लाइव मंडी भाव**\n• **मंडी खरीद टोकन बुकिंग**\n• **अनाज गुणवत्ता एवं नमी (Moisture) मानक**\n• **बीज, खाद एवं फसल रोग प्रबंधन**\nमें तुरंत सहायता कर सकता हूँ। कृपया नीचे दिए विकल्पों में से चुनें या प्रश्न लिखें:`;
      } else if (selectedChatLang === 'en') {
        welcomeText = `Hello ${currentUser?.name || 'Farmer Friend'}! 🙏🌾\n\nI am your **Shetkari Raja AI Agri Assistant**. I can instantly help you with:\n• **MSP Rates & Live APMC Spot Market Prices**\n• **Online Mandi Arrival Token Booking**\n• **FCI Grain Quality & Permissible Moisture Standards**\n• **Seed, Fertilizer & Crop Disease Guidance**\nSelect a quick option below or type your question:`;
      } else {
        welcomeText = `नमस्कार ${currentUser?.name || 'शेतकरी बांधवांनो'}! 🙏🌾\n\nमी **शेतकरी राजा AI कृषी सहाय्यक** आहे. मी तुम्हाला:\n• **हमीभाव (MSP) व थेट बाजारभाव**\n• **मंडी आवक टोकन बुकिंग**\n• **धान्य गुणवत्ता व आर्द्रता (Moisture) मानके**\n• **बियाणे, खते व पीक रोग सल्ला**\nयामध्ये त्वरित मदत करू शकतो. खालील पर्यायांमधून निवडा किंवा प्रश्न टाईप करा:`;
      }
    }

    return [
      {
        id: 'msg-welcome-1',
        sender: 'bot',
        text: welcomeText,
        timestamp: 'आत्ताच',
        actionUrl: isMerchant ? '/mandiProcurement/stacking' : '/mandiProcurement/tokenBooking',
        actionLabel: isMerchant ? 'डेपो शेड व स्टॅक तपासा ➔' : 'नवीन टोकन बुक करा ➔',
        actionIcon: isMerchant ? 'stacking' : 'token'
      }
    ];
  };

  const [messages, setMessages] = useState<ChatMessage[]>(getInitialMessages);

  // Re-generate welcome message on language change if only welcome message exists
  useEffect(() => {
    setMessages(prev => {
      if (prev.length <= 1) {
        return getInitialMessages();
      }
      return prev;
    });
  }, [selectedChatLang]);

  // Multilingual Suggestion Chips
  const getSuggestionChips = () => {
    if (isMerchant) {
      if (selectedChatLang === 'hi') {
        return [
          { label: '🏢 शेड एवं स्टैक क्षमता कैसे जांचें?', query: 'डिपो में शेड और स्टैक भंडारण के नियम क्या हैं?' },
          { label: '📋 लंबित टोकन स्वीकृति सूची', query: 'मंडी से आने वाले ट्रकों की लंबित स्वीकृति सूची कैसे देखें?' },
          { label: '💧 डिपो के लिए नमी सीमा (FAQ)', query: 'एफसीआई गोदाम में गेहूं भंडारण के लिए अधिकतम नमी कितनी होनी चाहिए?' },
          { label: '📊 DSR रिपोर्ट कैसे बनाएं?', query: 'Daily Statement of Receipt (DSR) रिपोर्ट कैसे देखें?' },
          { label: '⚖️ आज के लाइव APMC भाव', query: 'विभिन्न मंडियों के आज के हाजिर भाव क्या हैं?' }
        ];
      }
      if (selectedChatLang === 'en') {
        return [
          { label: '🏢 How to check shed & stack capacity?', query: 'What are depot shed and stacking storage guidelines?' },
          { label: '📋 Pending truck approval list', query: 'How to view pending token approvals from Mandi?' },
          { label: '💧 Permissible storage moisture (FAQ)', query: 'What is maximum grain moisture for FCI warehouse receipt?' },
          { label: '📊 Daily Statement of Receipt (DSR)', query: 'How to generate Daily Statement of Receipt (DSR) report?' },
          { label: '⚖️ Live APMC spot rates', query: 'What are modal spot rates across markets today?' }
        ];
      }
      return [
        { label: '🏢 शेड व स्टॅक क्षमता कशी तपासावी?', query: 'डेपोमध्ये शेड आणि स्टॅक साठवणूक नियम काय आहेत?' },
        { label: '📋 प्रलंबित टोकन मंजुरी यादी', query: 'मंडीमधून येणाऱ्या ट्रकची प्रलंबित टोकन मंजुरी कशी तपासावी?' },
        { label: '💧 गोदामासाठी आर्द्रता मर्यादा (FAQ)', query: 'एफसीआय गोदामात गहू साठवणुकीसाठी जास्तीत जास्त आर्द्रता किती चालते?' },
        { label: '📊 DSR अहवाल कसा तयार करावा?', query: 'Daily Statement of Receipt (DSR) अहवाल कसा पाहायचा?' },
        { label: '⚖️ आजचे लाईव्ह APMC दर', query: 'विविध बाजारांमधील आजचे सरासरी स्पॉट भाव काय आहेत?' }
      ];
    }

    // Farmer suggestions
    if (selectedChatLang === 'hi') {
      return [
        { label: '🌾 गेहूं का आज का समर्थन मूल्य (MSP) कितना है?', query: 'गेहूं का 2024-25 का सरकारी समर्थन मूल्य (MSP) कितना है?' },
        { label: '📅 नया खरीद टोकन कैसे बुक करें?', query: 'मंडी में उपज लाने हेतु टोकन कैसे बुक करें?' },
        { label: '💧 नमी (Moisture) की अधिकतम सीमा क्या है?', query: 'एफसीआई गुणवत्ता जांच में अधिकतम नमी सीमा कितनी है?' },
        { label: '🌱 चना एवं सोयाबीन खाद प्रबंधन', query: 'चना और सोयाबीन फसल के लिए उर्वरक की अनुशंसित मात्रा क्या है?' },
        { label: '⚡ लाइव एपीएमसी हाजिर भाव', query: 'निकटतम मंडियों के आज के लाइव भाव दिखाएं' },
        { label: '🔬 एआई अनाज गुणवत्ता स्कैनर', query: 'एआई गुणवत्ता ग्रेडर कैसे कार्य करता है?' }
      ];
    }
    if (selectedChatLang === 'en') {
      return [
        { label: "🌾 What is today's Wheat MSP rate?", query: 'What is the official 2024-25 Wheat Minimum Support Price (MSP)?' },
        { label: '📅 How to book a new Mandi token?', query: 'How do I book an arrival token to sell wheat at the Mandi?' },
        { label: '💧 What is the maximum permissible moisture?', query: 'What is the FCI FAQ moisture limit for grain acceptance?' },
        { label: '🌱 Gram & Soyabean fertilizer schedule', query: 'What is the recommended fertilizer schedule for Gram and Soybean?' },
        { label: '⚡ Live APMC spot prices', query: 'Show me today live spot market prices for major APMCs' },
        { label: '🔬 AI computer vision grain grader', query: 'How does AI grain quality grading work?' }
      ];
    }
    return [
      { label: '🌾 गव्हाचा आजचा MSP हमीभाव किती?', query: 'गव्हाचा २०२४-२५ चा सरकारी हमीभाव (MSP) किती आहे?' },
      { label: '📅 नवीन टोकन कसे बुक करायचे?', query: 'मंडीत धान्य आणण्यासाठी टोकन कसे बुक करायचे?' },
      { label: '💧 आर्द्रतेची (Moisture) कमाल मर्यादा काय?', query: 'एफसीआय गुणवत्ता तपासणीमध्ये आर्द्रतेची कमाल मर्यादा किती आहे?' },
      { label: '🌱 हरभरा व सोयाबीन खतांचे नियोजन', query: 'हरभरा आणि सोयाबीन पिकासाठी खतांचे योग्य प्रमाण काय आहे?' },
      { label: '⚡ लाईव्ह APMC थेट बाजारभाव', query: 'जवळच्या मंडयांमधील आजचे थेट बाजारभाव दाखवा' },
      { label: '🔬 AI धान्य गुणवत्ता स्कॅनर', query: 'AI गुणवत्ता ग्रेडर कसे काम करते?' }
    ];
  };

  const suggestionChips = getSuggestionChips();

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  // Global event listener to trigger chatbot from anywhere in app
  useEffect(() => {
    const handleOpenChat = () => {
      setIsOpen(true);
    };
    window.addEventListener('open-ai-chat', handleOpenChat);
    return () => window.removeEventListener('open-ai-chat', handleOpenChat);
  }, []);

  const bcpMap: Record<string, string> = {
    mr: 'mr-IN',
    hi: 'hi-IN',
    pa: 'pa-IN',
    gu: 'gu-IN',
    te: 'te-IN',
    ta: 'ta-IN',
    kn: 'kn-IN',
    ml: 'ml-IN',
    bn: 'bn-IN',
    or: 'or-IN',
    as: 'as-IN',
    en: 'en-IN'
  };

  // Text to Speech playback
  const speakText = (text: string) => {
    if (!ttsEnabled || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/[*#_•]/g, '').replace(/👉.*$/, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = bcpMap[selectedChatLang] || 'hi-IN';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis error:', e);
    }
  };

  // Voice recognition setup
  const toggleSpeechRecognition = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('तुमच्या ब्राउझरमध्ये व्हॉइस इनपुट उपलब्ध नाही. कृपया Chrome किंवा Edge वापरा.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = bcpMap[selectedChatLang] || 'hi-IN';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputQuery(transcript);
          handleSendQuery(transcript);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('Failed to start speech recognition:', err);
      setIsListening(false);
    }
  };

  // Intelligent Knowledge Grounding Engine
  const generateAiResponse = (query: string): { 
    reply: string; 
    actionUrl?: string; 
    actionLabel?: string; 
    actionIcon?: ChatMessage['actionIcon'];
  } => {
    const q = query.toLowerCase();

    // 1. Wheat MSP / General MSP Queries
    if (q.includes('msp') || q.includes('हमीभाव') || q.includes('भाव') || q.includes('दर') || q.includes('rate') || q.includes('price')) {
      if (q.includes('गहू') || q.includes('wheat')) {
        return {
          reply: `🌾 **गहू (Wheat) अधिकृत सरकारी हमीभाव (MSP):**\n\n• **२०२४-२५ हमीभाव:** **₹२,२७५ प्रति क्विंटल**\n• **मागील वर्षाचा हमीभाव:** ₹२,१२५/क्विंटल (+₹१५० वाढ)\n• **मानक पोते (Bag):** ५० कि.ग्रॅ.\n• **कमाल अनुज्ञेय आर्द्रता (Moisture):** **१२.०%**\n• **सध्याची खरेदी मंडी:** ${activeMandi.name} (${activeMandi.district})\n\n👉 मंडीत माल आणण्यापूर्वी ऑनलाइन टोकन बुक करून वेळेची बचत करा.`,
          actionUrl: '/mandiProcurement/tokenBooking',
          actionLabel: 'गहू विक्री टोकन बुक करा ➔',
          actionIcon: 'token'
        };
      }
      if (q.includes('सोयाबीन') || q.includes('soyabean') || q.includes('soybean')) {
        return {
          reply: `🌱 **सोयाबीन (Soyabean) अधिकृत हमीभाव (MSP):**\n\n• **२०२४-२५ हमीभाव:** **₹४,८९२ प्रति क्विंटल**\n• **दर्जा:** Fair Average Quality (FAQ)\n• **कमाल आर्द्रता:** १०.०% ते १२.०%\n• **थेट बाजारभाव:** विविध मंडयांमध्ये ₹४,६०० ते ₹५,१५० दरम्यान व्यवहार सुरू आहेत.`,
          actionUrl: '/liveMandiPrices',
          actionLabel: 'लाईव्ह सोयाबीन दर पहा ➔',
          actionIcon: 'rates'
        };
      }
      if (q.includes('हरभरा') || q.includes('chana') || q.includes('gram')) {
        return {
          reply: `🌱 **हरभरा / चना (Gram) अधिकृत हमीभाव:**\n\n• **२०२४-२५ हमीभाव:** **₹५,४४० प्रति क्विंटल**\n• **मागील वर्षी:** ₹५,३३५ (+₹१०५ वाढ)\n• **खरेदी हंगाम:** रब्बी २०२४-२५.`,
          actionUrl: '/liveMandiPrices',
          actionLabel: 'सर्व पिकांचे APMC दर पहा ➔',
          actionIcon: 'rates'
        };
      }
      return {
        reply: `📊 **प्रमुख पिकांचे २०२४-२५ सरकारी हमीभाव (MSP प्रति क्विंटल):**\n\n• **गहू (Wheat):** ₹२,२७५\n• **धान सामान्य (Paddy Common):** ₹२,३००\n• **धान ग्रेड ए (Paddy Grade A):** ₹२,३२०\n• **हरभरा (Gram / Chana):** ₹५,४४०\n• **सोयाबीन (Soyabean):** ₹४,८९२\n• **मोहरी (Mustard):** ₹५,६५०\n• **कापूस मध्यम (Cotton Medium):** ₹७,१२१\n\nथेट मंडईतील प्रत्यक्ष स्पॉट रेट्स पाहण्यासाठी खाली क्लिक करा.`,
        actionUrl: '/liveMandiPrices',
        actionLabel: 'थेट बाजारभाव (Spot Rates) उघडा ➔',
        actionIcon: 'rates'
      };
    }

    // 2. Token Booking / Mandi Arrival Queue
    if (q.includes('टोकन') || q.includes('token') || q.includes('बुक') || q.includes('booking') || q.includes('रांग') || q.includes('slot')) {
      const bookedCount = tokens.filter(t => t.status === 'BOOKED').length;
      return {
        reply: `📅 **शेतकरी राजा टोकन बुकिंग सेवा:**\n\n१. **पायरी १:** 'टोकन बुकिंग' पेजवर जा.\n२. **पायरी २:** शेतकरी नोंदणी क्रमांक, पिकाचा प्रकार (गहू/सोयाबीन/हरभरा) निवडा.\n३. **पायरी ३:** वाहनाचा प्रकार (ट्रॅक्टर/ट्रक) व अंदाजे आवक क्विंटल प्रविष्ट करा.\n४. **पायरी ४:** उपलब्ध तारीख व वेळ निवडून **'Book Mandi Arrival Token'** दाबा.\n\n⚡ **सध्याची स्थिती:** या मंडीमध्ये **${bookedCount}** टोकन रांगेत आहेत. टोकन बुक केल्यावर तुम्हाला प्रत्यक्ष वजन व पेमेंटचा डिजिटल स्लिप मिळतो.`,
        actionUrl: '/mandiProcurement/tokenBooking',
        actionLabel: 'त्वरित टोकन बुक करा ➔',
        actionIcon: 'token'
      };
    }

    // 3. Quality & Moisture Limits (FAQ)
    if (q.includes('आर्द्रता') || q.includes('moisture') || q.includes('गुणवत्ता') || q.includes('quality') || q.includes('faq') || q.includes('ओलावा')) {
      return {
        reply: `💧 **एफसीआय (FCI) वाजवी सरासरी प्रत (FAQ) निकष:**\n\n• **कमाल आर्द्रता (Moisture):** **१२.०%** पर्यंत पूर्ण हमीभावाने स्वीकारार्ह.\n• **१२.१% ते १४.०%:** प्रति क्विंटल ₹५.५० कपात (Under Relaxed Specs).\n• **१४.०% पेक्षा जास्त:** तात्काळ नाकारले जाते (बुरशी लागण्याचा धोका).\n• **काडीकचरा व माती (Foreign Matter):** कमाल ०.७५%\n• **खराब / डागाळलेले दाणे:** कमाल २.०%\n\n👉 आमच्या **AI Computer Vision क्वालिटी ग्रेडर** द्वारे धान्याचा फोटो काढून सेकंदात अचूक ग्रेड तपासा!`,
        actionUrl: '/innovation/qualityGrading',
        actionLabel: 'AI क्वालिटी ग्रेडर उघडा ➔',
        actionIcon: 'grading'
      };
    }

    // 4. Sheds, Stacking, Warehouse & Depot Storage (Merchant / Depot)
    if (q.includes('शेड') || q.includes('स्टॅक') || q.includes('shed') || q.includes('stack') || q.includes('गोदाम') || q.includes('depot') || q.includes('साठवणूक')) {
      return {
        reply: `🏢 **डिपो गोदाम, शेड व स्टॅक व्यवस्थापन:**\n\n• **मानक स्टॅक आकार:** १० × १० पोती (किंवा १२ × १२ पोती) पिरामिड रचनेत.\n• **डनेज (Dunnage):** जमिनीपासून १५ सेमी वर लाकडी क्रेट्सवरच पोती रचावीत.\n• **गॅंगवे (Gangway):** प्रत्येक स्टॅकभोवती १ मीटर मोकळी जागा आवश्यक (हवा खेळती राहण्यासाठी व धुरीकरणासाठी).\n• **दैनिक साठा नोंदवही (DSR):** दररोज संध्याकाळी आवक व निर्गती अहवाल ऑडिट करणे अनिवार्य आहे.`,
        actionUrl: '/mandiProcurement/stacking',
        actionLabel: 'शेड व स्टॅक व्यवस्थापन उघडा ➔',
        actionIcon: 'stacking'
      };
    }

    // 5. Fertilizer & Seeds / Agronomy Advice
    if (q.includes('खत') || q.includes('fertilizer') || q.includes('बियाणे') || q.includes('seed') || q.includes('रोग') || q.includes('disease') || q.includes('सल्ला') || q.includes('पिक')) {
      return {
        reply: `🌱 **AI कृषी सल्लागार - खत व बियाणे नियोजन:**\n\n• **गहू खत नियोजन:** नत्र:स्फुरद:पालाश (१२०:६०:४० कि.ग्रॅ./हेक्टर). पेरणीवेळी DAP (५० कि.ग्रॅ.) + MOP (३० कि.ग्रॅ.), आणि २१ दिवसांनी पहिल्या पाण्याच्या वेळी युरिया (४५ कि.ग्रॅ.).\n• **सोयाबीन:** पेरणीपूर्वी *रायझोबियम* व *पीएसबी* जीवाणू संवर्धन लावावे. सल्फर (गंधक) २० कि.ग्रॅ./एकर दिल्यास तेलाचे प्रमाण वाढते.\n• **हरभरा (चना):** घाटे अळी नियंत्रणासाठी कामगंध सापळे (Pheromone Traps) ५ प्रति एकर लावावेत.`,
        actionUrl: '/innovation/agriAdvisor',
        actionLabel: 'AI कृषी सल्लागार उघडा ➔',
        actionIcon: 'advisor'
      };
    }

    // 6. Payment & DBT
    if (q.includes('पेमेंट') || q.includes('payment') || q.includes('पैसे') || q.includes('dbt') || q.includes('bank') || q.includes('खात्यात')) {
      return {
        reply: `💳 **थेट शेतकरी बँक खाते पेमेंट (DBT Payment):**\n\n• इलेक्ट्रॉनिक वेईब्रिजवर निव्वळ वजन (Net Weight) प्रमाणित झाल्यानंतर **४८ ते ७२ तासांच्या आत** आधार-लिंक्ड बँक खात्यात थेट हमीभाव जमा होतो.\n• पेमेंट स्टेटस पाहण्यासाठी **'Payment Details'** पर्यायामध्ये तुमचा टोकन नंबर प्रविष्ट करा.`,
        actionUrl: '/mandiProcurement/paymentDetails',
        actionLabel: 'पेमेंट स्थिती तपासा ➔',
        actionIcon: 'token'
      };
    }

    // Default Fallback Response
    return {
      reply: `🤖 **शेतकरी राजा AI सहाय्यक:**\n\nआपल्या **"${query}"** या प्रश्नाचे विश्लेषण केले आहे.\n\nमी खालील विषयांवर त्वरित मार्गदर्शन करू शकतो:\n१. **गहू, हरभरा, सोयाबीनचे MSP व आजचे थेट APMC भाव**\n२. **मंडी आवक टोकन कसे बुक करावे**\n३. **एफसीआय गुणवत्ता (FAQ) आर्द्रता तपासणी**\n४. **डिपो गोदाम साठवणूक, शेड आणि स्टॅक क्षमता**\n५. **खते व बियाणे मात्रा शिफारस**\n\nकृपया यातील संबंधित पर्याय निवडा किंवा अधिक तपशील विचारा!`,
      actionUrl: isMerchant ? '/mandiProcurement/stacking' : '/liveMandiPrices',
      actionLabel: isMerchant ? 'डेपो शेड डॅशबोर्ड ➔' : 'लाईव्ह बाजारभाव पहा ➔',
      actionIcon: isMerchant ? 'stacking' : 'rates'
    };
  };

  const handleSendQuery = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputQuery('');
    setIsTyping(true);

    // Simulate AI thinking and natural generation
    setTimeout(() => {
      const response = generateAiResponse(query);
      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionUrl: response.actionUrl,
        actionLabel: response.actionLabel,
        actionIcon: response.actionIcon
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
      speakText(response.reply);
    }, 600);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleResetChat = () => {
    setMessages(getInitialMessages());
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  };

  return (
    <>
      {/* ===================================================================== */}
      {/* FLOATING POPUP LAUNCHER (Trigger Bubble at Bottom Right)             */}
      {/* ===================================================================== */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 group select-none">
          {/* Pulsing Hint Badge */}
          <div 
            onClick={() => setIsOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-white text-emerald-900 rounded-full shadow-lg border border-emerald-200 text-xs font-bold cursor-pointer hover:bg-emerald-50 transition-all transform hover:-translate-x-1"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
            <span>{isMerchant ? '🏢 Merchant Shetkari AI' : '🌾 AI कृषी सहाय्यक (Ask AI)'}</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>

          {/* Main Floating Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#0A4A2D] via-[#0F623D] to-[#1E824C] text-white shadow-2xl flex items-center justify-center relative transition-all duration-200 hover:scale-110 active:scale-95 border-2 border-emerald-300 ring-4 ring-emerald-500/20"
            title="शेतकरी राजा AI सहाय्यक उघडा (Open Shetkari AI Chatbot)"
          >
            <Bot className="w-7 h-7 text-amber-300 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500 border border-white text-[9px] text-white font-bold items-center justify-center">1</span>
            </span>
          </button>
        </div>
      )}

      {/* ===================================================================== */}
      {/* "POP TYPE" EXPANDED CHATBOT WINDOW                                   */}
      {/* ===================================================================== */}
      {isOpen && (
        <div 
          className={`fixed z-50 bg-white rounded-2xl shadow-2xl border border-emerald-300 flex flex-col overflow-hidden transition-all duration-200 ease-out animate-in fade-in zoom-in-95 ${
            isExpanded
              ? 'bottom-2 right-2 left-2 top-2 sm:bottom-6 sm:right-6 sm:left-auto sm:top-auto sm:w-[680px] sm:h-[720px] max-w-[96vw] max-h-[94vh]'
              : 'bottom-4 right-3 sm:bottom-6 sm:right-6 w-[94vw] sm:w-[420px] h-[590px] max-h-[86vh]'
          }`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0A4A2D] via-[#0F623D] to-[#167849] text-white p-3.5 flex items-center justify-between shadow-md select-none">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center relative shadow-inner">
                <Bot className="w-5 h-5 text-amber-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0F623D] absolute -bottom-0.5 -right-0.5 animate-pulse"></span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-extrabold text-sm leading-tight text-white tracking-wide">
                    {t('aiAssistantTitle', 'शेतकरी राजा AI सहाय्यक')}
                  </h3>
                  <span className="text-[9px] bg-amber-400 text-gray-900 font-extrabold px-1.5 py-0.2 rounded-full font-mono">
                    24x7
                  </span>
                </div>
                <p className="text-[10px] text-emerald-200/90 font-medium leading-tight mt-0.5 flex items-center gap-1">
                  <span>{activeMandi.name}</span> • <span>{isMerchant ? 'व्यापारी टर्मिनल' : 'शेतकरी सेवा'}</span>
                </p>
              </div>
            </div>

            {/* Window Controls */}
            <div className="flex items-center gap-1 text-emerald-100">
              {/* TTS Sound Toggle */}
              <button
                type="button"
                onClick={() => setTtsEnabled(!ttsEnabled)}
                className={`p-1.5 rounded-lg transition-colors ${
                  ttsEnabled ? 'bg-amber-400 text-gray-900 font-bold' : 'hover:bg-white/15 text-white'
                }`}
                title={ttsEnabled ? 'आवाज बंद करा (Turn voice OFF)' : 'आवाज सुरू करा (Turn voice ON)'}
              >
                {ttsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              {/* Expand / Minimize */}
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1.5 hover:bg-white/15 rounded-lg transition-colors"
                title={isExpanded ? 'मूळ आकार (Default size)' : 'मोठा आकार (Expand)'}
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  if (window.speechSynthesis) window.speechSynthesis.cancel();
                }}
                className="p-1.5 hover:bg-red-600/80 rounded-lg transition-colors text-white"
                title="बंद करा (Close)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sub-header: Language selector & Context Pills */}
          <div className="bg-emerald-50 px-3 py-1.5 border-b border-emerald-100 flex items-center justify-between text-xs select-none">
            <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-900">
              <span className="text-[10px] text-gray-500 font-normal">भाषा:</span>
              {[
                { code: 'mr', label: 'मराठी' },
                { code: 'hi', label: 'हिंदी' },
                { code: 'pa', label: 'ਪੰਜਾਬੀ' },
                { code: 'gu', label: 'ગુજરાતી' },
                { code: 'en', label: 'EN' }
              ].map(item => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setSelectedChatLang(item.code as SupportedLanguage);
                    setLanguage(item.code as SupportedLanguage);
                  }}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all ${
                    selectedChatLang === item.code 
                      ? 'bg-[#0F623D] text-white shadow-xs' 
                      : 'text-gray-600 hover:bg-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleResetChat}
              className="text-[10px] text-gray-500 hover:text-emerald-800 flex items-center gap-1 hover:underline"
              title="नवीन चर्चा सुरू करा"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Clear</span>
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3.5 bg-gray-50/50">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div 
                  key={msg.id}
                  className={`flex items-start gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  {/* Avatar */}
                  <div 
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs shadow-xs ${
                      isUser 
                        ? 'bg-[#0F623D] text-white' 
                        : 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                    }`}
                  >
                    {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-emerald-800" />}
                  </div>

                  {/* Bubble */}
                  <div className={`max-w-[84%] rounded-2xl p-3 text-xs leading-relaxed shadow-xs relative group ${
                    isUser 
                      ? 'bg-[#0F623D] text-white rounded-tr-none' 
                      : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none'
                  }`}>
                    {/* Message Body with Line Breaks and Bold Formatting */}
                    <div className="whitespace-pre-line">
                      {msg.text.split('\n').map((line, idx) => {
                        // Simple parser for bold **text**
                        const parts = line.split(/(\*\*.*?\*\*)/g);
                        return (
                          <div key={idx} className={line.startsWith('•') ? 'pl-2 py-0.5' : ''}>
                            {parts.map((part, pIdx) => {
                              if (part.startsWith('**') && part.endsWith('**')) {
                                return <strong key={pIdx} className="font-extrabold">{part.slice(2, -2)}</strong>;
                              }
                              return part;
                            })}
                          </div>
                        );
                      })}
                    </div>

                    {/* Interactive Action Button inside bot message */}
                    {!isUser && msg.actionUrl && (
                      <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (onNavigate && msg.actionUrl) {
                              onNavigate(msg.actionUrl);
                              if (window.innerWidth < 640) {
                                setIsOpen(false); // auto-minimize on mobile to reveal navigated screen
                              }
                            }
                          }}
                          className="px-3 py-1.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-lg font-bold text-[11px] flex items-center gap-1.5 transition-all shadow-xs active:scale-95 group/btn"
                        >
                          {msg.actionIcon === 'token' && <Bookmark className="w-3.5 h-3.5 text-amber-300" />}
                          {msg.actionIcon === 'rates' && <Scale className="w-3.5 h-3.5 text-amber-300" />}
                          {msg.actionIcon === 'stacking' && <Warehouse className="w-3.5 h-3.5 text-amber-300" />}
                          {msg.actionIcon === 'advisor' && <Sprout className="w-3.5 h-3.5 text-amber-300" />}
                          <span>{msg.actionLabel || 'उघडा ➔'}</span>
                          <ExternalLink className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.text)}
                          className="text-gray-400 hover:text-gray-600 p-1"
                          title="मजकूर कॉपी करा"
                        >
                          {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    )}

                    {/* Timestamp */}
                    <div className={`text-[9px] mt-1 text-right ${isUser ? 'text-emerald-200' : 'text-gray-400'}`}>
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* AI Typing Indicator */}
            {isTyping && (
              <div className="flex items-start gap-2">
                <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-emerald-800" />
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-none p-3 shadow-xs flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#0F623D] animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 rounded-full bg-[#0F623D] animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 rounded-full bg-[#0F623D] animate-bounce"></div>
                  <span className="text-[10px] text-gray-500 font-medium ml-1">माहिती तपासत आहे...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips (Horizontal scrollable strip) */}
          <div className="p-2 bg-white border-t border-gray-100 overflow-x-auto no-scrollbar flex items-center gap-1.5 select-none">
            {suggestionChips.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendQuery(chip.query)}
                className="whitespace-nowrap px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-full text-[10px] font-semibold transition-all hover:scale-102 flex-shrink-0 active:scale-95"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-2.5 bg-white border-t border-gray-200">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendQuery();
              }}
              className="flex items-center gap-1.5"
            >
              {/* Mic Input Button */}
              <button
                type="button"
                onClick={toggleSpeechRecognition}
                className={`p-2.5 rounded-xl border transition-all ${
                  isListening
                    ? 'bg-red-500 text-white border-red-600 animate-pulse'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300'
                }`}
                title={isListening ? 'माइक बंद करा (Listening...)' : 'माइक द्वारे बोला (Speak)'}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              {/* Text Input */}
              <input
                ref={inputRef}
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder={
                  selectedChatLang === 'mr'
                    ? 'आपला प्रश्न येथे विचारा (उदा. गव्हाचा हमीभाव...)'
                    : selectedChatLang === 'hi'
                    ? 'अपना सवाल यहां पूछें (उदा. गेहूं का MSP...)'
                    : 'Ask any mandi, MSP, or crop query...'
                }
                className="flex-1 px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0F623D] focus:bg-white transition-all font-medium"
              />

              {/* Send Button */}
              <button
                type="submit"
                disabled={!inputQuery.trim()}
                className="p-2.5 bg-[#0F623D] hover:bg-[#0A4A2D] disabled:opacity-40 disabled:hover:bg-[#0F623D] text-white rounded-xl transition-all shadow-sm active:scale-95"
                title="पाठवा (Send)"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-1.5 flex items-center justify-between text-[9px] text-gray-400 px-1 select-none">
              <span>FCI MSP & APMC Knowledge Engine</span>
              <span>सुरक्षित व अधिकृत • v1.2</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
