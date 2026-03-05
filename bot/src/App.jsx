import { useState, useRef } from "react";

// ── MSP DATA ──
const MSP_DATA = {
  tomato: 10.5, tomatoes: 10.5, tamatar: 10.5,
  onion: 8.0, onions: 8.0, pyaz: 8.0, eerulli: 8.0,
  wheat: 22.75, gehun: 22.75, godhi: 22.75,
  rice: 21.83, chawal: 21.83, akki: 21.83,
  potato: 6.5, potatoes: 6.5, aloo: 6.5, aaloo: 6.5,
  garlic: 32.0, lahsun: 32.0, bellulli: 32.0,
  cotton: 66.2, kapas: 66.2,
  maize: 18.77, makka: 18.77,
  soybean: 39.5, soya: 39.5,
  sugarcane: 3.15, ganna: 3.15,
  chilli: 15.0, mirch: 15.0, mensina: 15.0,
  turmeric: 20.0, haldi: 20.0, arashina: 20.0,
};

// Normalize crop name aliases to canonical
const CROP_CANONICAL = {
  tomato: "Tomatoes", tomatoes: "Tomatoes", tamatar: "Tomatoes",
  onion: "Onions", onions: "Onions", pyaz: "Onions", eerulli: "Onions",
  wheat: "Wheat", gehun: "Wheat", godhi: "Wheat",
  rice: "Rice", chawal: "Rice", akki: "Rice",
  potato: "Potato", potatoes: "Potato", aloo: "Potato", aaloo: "Potato",
  garlic: "Garlic", lahsun: "Garlic", bellulli: "Garlic",
  cotton: "Cotton", kapas: "Cotton",
  maize: "Maize", makka: "Maize",
  soybean: "Soybean", soya: "Soybean",
  sugarcane: "Sugarcane", ganna: "Sugarcane",
  chilli: "Chilli", mirch: "Chilli", mensina: "Chilli",
  turmeric: "Turmeric", haldi: "Turmeric", arashina: "Turmeric",
};

const CROP_EMOJIS = {
  Tomatoes:"🍅",Onions:"🧅",Wheat:"🌾",Rice:"🍚",Potato:"🥔",
  Garlic:"🧄",Cotton:"🌿",Maize:"🌽",Sugarcane:"🎋",Soybean:"🫘",
  Chilli:"🌶️",Turmeric:"💛",default:"🌱"
};

// ── TRANSLATIONS ──
const T = {
  en: {
    welcome: "👋 Welcome to *KrishiConnect!*\n\nI help you sell directly to buyers with zero middlemen. 🌱\n\nWhat language would you like to chat in?\n\n1️⃣ English\n2️⃣ हिंदी (Hindi)\n3️⃣ ಕನ್ನಡ (Kannada)",
    askName: "Great! What's your name?",
    askLocation: "Nice to meet you *{name}!* 🙏\n\nWhich city or village are you from?",
    askCrops: "Which crops do you grow?\n_(e.g. tomatoes, wheat, onions)_",
    allSet: "You're all set *{name}!* 🎉\n\nTo list produce, just tell me:\n📦 Crop name\n📏 Quantity (in kg)\n\nI'll ask for the price next!",
    askCrop: "Which crop do you want to list?",
    askQty: "How many kg of *{crop}* do you have?",
    askPrice: "What price per kg for *{crop}*?\n_(You can say: ₹20, Rs20, Rs.20, 20)_\n\n💡 Government MSP for {crop}: *₹{msp}/kg*",
    askPriceNoMsp: "What price per kg for *{crop}*?\n_(You can say: ₹20, Rs20, Rs.20, 20)_",
    aboveMsp: "✅ *Great price {name}!*\n\nMSP: ₹{msp}/kg\nYour price: ₹{price}/kg\nYou're ₹{diff} above MSP 💪\n\n*LIVE on KrishiConnect 🌾*\n─────────────────\n{emoji} {crop}\n📍 {location}\n💰 ₹{price}/kg | 📦 {qty}kg\n─────────────────\nBuyers can find you now!",
    belowMsp: "⚠️ *Warning {name}!*\n\nMSP for {crop}: ₹{msp}/kg\nYour price: ₹{price}/kg\nYou're ₹{diff} BELOW MSP!\n\nType *YES* to list anyway\nor send a new price.",
    listed: "✅ Listed at ₹{price}/kg. Your produce is live! 🌾",
    helpText: "📋 *Commands:*\n\nJust type crop name to list\n*MYLISTINGS* – your active listings\n*REMOVE [crop]* – delete a listing\n*MSP [crop]* – check MSP price\n*HELP* – this menu",
    myListings: "📋 *Your Listings:*\n─────────────────\n{list}\n─────────────────\n{count} listing(s)",
    noListings: "No active listings yet.\n\nJust type a crop name to start listing!",
    removed: "✅ *{crop}* listing removed.",
    mspInfo: "💰 *MSP for {crop}*\n─────────────────\nGovt MSP: ₹{msp}/kg\nSeason: 2024-25 · Set by CACP\n─────────────────\nAlways price above MSP! 💪",
    mspNotFound: "Sorry, no MSP data for *{crop}*.\nTry: wheat, rice, tomatoes, onions",
    notUnderstood: "I didn't understand that.\nType *HELP* to see commands 😊",
    yesConfirmed: "✅ Listed at ₹{price}/kg. Live now! 🌾",
  },
  hi: {
    welcome: "👋 *KrishiConnect* में आपका स्वागत है!\n\nमैं आपको सीधे खरीदारों से जोड़ता हूँ। 🌱\n\nभाषा चुनें:\n\n1️⃣ English\n2️⃣ हिंदी (Hindi)\n3️⃣ ಕನ್ನಡ (Kannada)",
    askName: "बढ़िया! आपका नाम क्या है?",
    askLocation: "मिलकर खुशी हुई *{name}!* 🙏\n\nआप किस शहर या गाँव से हैं?",
    askCrops: "आप कौन सी फसलें उगाते हैं?\n_(जैसे: टमाटर, गेहूँ, प्याज)_",
    allSet: "बहुत अच्छा *{name}!* 🎉\n\nफसल लिस्ट करने के लिए बस फसल का नाम बताएं:\n📦 फसल का नाम\n📏 मात्रा (किलो में)\n\nकीमत मैं अलग से पूछूँगा!",
    askCrop: "कौन सी फसल लिस्ट करना चाहते हैं?",
    askQty: "आपके पास *{crop}* कितने किलो हैं?",
    askPrice: "*{crop}* का प्रति किलो भाव क्या है?\n_(₹20, Rs20, Rs.20 या सिर्फ 20 लिखें)_\n\n💡 सरकारी MSP: *₹{msp}/किलो*",
    askPriceNoMsp: "*{crop}* का प्रति किलो भाव क्या है?\n_(₹20, Rs20, Rs.20 या सिर्फ 20 लिखें)_",
    aboveMsp: "✅ *शानदार भाव {name}!*\n\nMSP: ₹{msp}/किलो\nआपका भाव: ₹{price}/किलो\nMSP से ₹{diff} ज़्यादा 💪\n\n*KrishiConnect पर LIVE 🌾*\n─────────────────\n{emoji} {crop}\n📍 {location}\n💰 ₹{price}/किलो | 📦 {qty}किलो\n─────────────────\nखरीदार आपको देख सकते हैं!",
    belowMsp: "⚠️ *सावधान {name}!*\n\n{crop} का MSP: ₹{msp}/किलो\nआपका भाव: ₹{price}/किलो\nआप MSP से ₹{diff} कम ले रहे हैं!\n\n*YES* लिखें अगर फिर भी लिस्ट करना है\nया नया भाव भेजें।",
    listed: "✅ ₹{price}/किलो पर लिस्ट हो गया! 🌾",
    helpText: "📋 *कमांड्स:*\n\nफसल का नाम लिखें – लिस्ट करें\n*MYLISTINGS* – मेरी लिस्टिंग\n*REMOVE [फसल]* – हटाएं\n*MSP [फसल]* – MSP देखें\n*HELP* – यह मेनू",
    myListings: "📋 *आपकी लिस्टिंग:*\n─────────────────\n{list}\n─────────────────\n{count} लिस्टिंग",
    noListings: "अभी कोई लिस्टिंग नहीं है।\n\nकोई भी फसल का नाम लिखकर शुरू करें!",
    removed: "✅ *{crop}* की लिस्टिंग हटा दी गई।",
    mspInfo: "💰 *{crop} का MSP*\n─────────────────\nसरकारी MSP: ₹{msp}/किलो\nसीज़न: 2024-25\n─────────────────\nहमेशा MSP से ऊपर रखें! 💪",
    mspNotFound: "माफ़ करें, *{crop}* का MSP नहीं मिला।\nकोशिश करें: गेहूँ, चावल, टमाटर, प्याज",
    notUnderstood: "समझ नहीं आया।\n*HELP* लिखें कमांड देखने के लिए 😊",
    yesConfirmed: "✅ ₹{price}/किलो पर लिस्ट! अभी लाइव है 🌾",
  },
  kn: {
    welcome: "👋 *KrishiConnect* ಗೆ ಸ್ವಾಗತ!\n\nನಾನು ನಿಮ್ಮನ್ನು ನೇರವಾಗಿ ಖರೀದಿದಾರರೊಂದಿಗೆ ಸೇರಿಸುತ್ತೇನೆ. 🌱\n\nಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ:\n\n1️⃣ English\n2️⃣ हिंदी (Hindi)\n3️⃣ ಕನ್ನಡ (Kannada)",
    askName: "ಒಳ್ಳೆಯದು! ನಿಮ್ಮ ಹೆಸರೇನು?",
    askLocation: "*{name}* ಅವರೇ ಭೇಟಿಯಾಗಿ ಸಂತೋಷವಾಯಿತು! 🙏\n\nನೀವು ಯಾವ ಊರಿನವರು?",
    askCrops: "ನೀವು ಯಾವ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುತ್ತೀರಿ?\n_(ಉದಾ: ಟೊಮೆಟೊ, ಗೋಧಿ, ಈರುಳ್ಳಿ)_",
    allSet: "*{name}* ಅವರೇ ಎಲ್ಲಾ ಸಿದ್ಧ! 🎉\n\nಪಟ್ಟಿ ಮಾಡಲು ಬೆಳೆಯ ಹೆಸರು ಹೇಳಿ:\n📦 ಬೆಳೆಯ ಹೆಸರು\n📏 ಪ್ರಮಾಣ (ಕಿಲೋದಲ್ಲಿ)\n\nಬೆಲೆ ನಾನು ಮುಂದೆ ಕೇಳುತ್ತೇನೆ!",
    askCrop: "ಯಾವ ಬೆಳೆ ಪಟ್ಟಿ ಮಾಡಬೇಕು?",
    askQty: "ನಿಮ್ಮಲ್ಲಿ *{crop}* ಎಷ್ಟು ಕಿಲೋ ಇದೆ?",
    askPrice: "*{crop}* ಗೆ ಪ್ರತಿ ಕಿಲೋ ಬೆಲೆ ಎಷ್ಟು?\n_(₹20, Rs20, Rs.20 ಅಥವಾ ಕೇವಲ 20 ಎಂದು ಬರೆಯಿರಿ)_\n\n💡 ಸರ್ಕಾರದ MSP: *₹{msp}/ಕಿಲೋ*",
    askPriceNoMsp: "*{crop}* ಗೆ ಪ್ರತಿ ಕಿಲೋ ಬೆಲೆ ಎಷ್ಟು?\n_(₹20, Rs20, Rs.20 ಅಥವಾ ಕೇವಲ 20)_",
    aboveMsp: "✅ *ಅದ್ಭುತ ಬೆಲೆ {name}!*\n\nMSP: ₹{msp}/ಕಿಲೋ\nನಿಮ್ಮ ಬೆಲೆ: ₹{price}/ಕಿಲೋ\nMSP ಗಿಂತ ₹{diff} ಹೆಚ್ಚು 💪\n\n*KrishiConnect ನಲ್ಲಿ LIVE 🌾*\n─────────────────\n{emoji} {crop}\n📍 {location}\n💰 ₹{price}/ಕಿಲೋ | 📦 {qty}ಕಿಲೋ\n─────────────────\nಖರೀದಿದಾರರು ನಿಮ್ಮನ್ನು ಕಾಣಬಹುದು!",
    belowMsp: "⚠️ *ಎಚ್ಚರಿಕೆ {name}!*\n\n{crop} MSP: ₹{msp}/ಕಿಲೋ\nನಿಮ್ಮ ಬೆಲೆ: ₹{price}/ಕಿಲೋ\nMSP ಗಿಂತ ₹{diff} ಕಡಿಮೆ!\n\n*YES* ಎಂದು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಹೊಸ ಬೆಲೆ ಕಳುಹಿಸಿ.",
    listed: "✅ ₹{price}/ಕಿಲೋ ದರದಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ! 🌾",
    helpText: "📋 *ಆದೇಶಗಳು:*\n\nಬೆಳೆ ಹೆಸರು ಟೈಪ್ ಮಾಡಿ – ಪಟ್ಟಿ ಮಾಡಿ\n*MYLISTINGS* – ನನ್ನ ಪಟ್ಟಿಗಳು\n*REMOVE [ಬೆಳೆ]* – ತೆಗೆಯಿರಿ\n*MSP [ಬೆಳೆ]* – MSP ನೋಡಿ\n*HELP* – ಈ ಮೆನು",
    myListings: "📋 *ನಿಮ್ಮ ಪಟ್ಟಿಗಳು:*\n─────────────────\n{list}\n─────────────────\n{count} ಪಟ್ಟಿ(ಗಳು)",
    noListings: "ಇನ್ನೂ ಯಾವುದೇ ಪಟ್ಟಿ ಇಲ್ಲ.\n\nಯಾವುದಾದರೂ ಬೆಳೆ ಹೆಸರು ಟೈಪ್ ಮಾಡಿ!",
    removed: "✅ *{crop}* ಪಟ್ಟಿ ತೆಗೆಯಲಾಗಿದೆ.",
    mspInfo: "💰 *{crop} MSP*\n─────────────────\nಸರ್ಕಾರ MSP: ₹{msp}/ಕಿಲೋ\nಋತು: 2024-25\n─────────────────\nಯಾವಾಗಲೂ MSP ಗಿಂತ ಹೆಚ್ಚು ರೇಟ್ ಹಾಕಿ! 💪",
    mspNotFound: "ಕ್ಷಮಿಸಿ, *{crop}* MSP ಸಿಗಲಿಲ್ಲ.\nಪ್ರಯತ್ನಿಸಿ: ಗೋಧಿ, ಅಕ್ಕಿ, ಟೊಮೆಟೊ, ಈರುಳ್ಳಿ",
    notUnderstood: "ಅರ್ಥವಾಗಲಿಲ್ಲ.\n*HELP* ಟೈಪ್ ಮಾಡಿ 😊",
    yesConfirmed: "✅ ₹{price}/ಕಿಲೋ ದಲ್ಲಿ ಪಟ್ಟಿ! ಈಗ ಲೈವ್ ಆಗಿದೆ 🌾",
  }
};

function t(lang, key, vars = {}) {
  let str = T[lang]?.[key] || T.en[key] || key;
  Object.entries(vars).forEach(([k, v]) => { str = str.replaceAll(`{${k}}`, v); });
  return str;
}

function parsePrice(str) {
  const clean = str.replace(/[₹Rs\.]/gi, "").trim();
  const num = parseFloat(clean);
  return isNaN(num) ? null : num;
}

function normalizeCrop(input) {
  const lower = input.toLowerCase().trim();
  return CROP_CANONICAL[lower] || null;
}

function getMSP(crop) {
  const lower = crop.toLowerCase();
  return MSP_DATA[lower] || MSP_DATA[Object.keys(MSP_DATA).find(k => CROP_CANONICAL[k] === crop)] || null;
}

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function renderText(text) {
  return text.split("\n").map((line, i) => {
    let f = line
      .replace(/\*(.*?)\*/g, "<strong>$1</strong>")
      .replace(/_(.*?)_/g, "<em>$1</em>")
      .replace(/`(.*?)`/g, "<code style='background:#e8f5e9;padding:1px 5px;border-radius:3px;font-size:0.85em'>$1</code>");
    return <span key={i} dangerouslySetInnerHTML={{ __html: f }} />;
  }).reduce((acc, el, i) => i === 0 ? [el] : [...acc, <br key={`b${i}`} />, el], []);
}

function saveListing(crop, qty, price, farmerData) {
  const listings = JSON.parse(localStorage.getItem("listings") || "[]");
  const products = JSON.parse(localStorage.getItem("products") || "[]");
  const msp = getMSP(crop);
  const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 100;
  const CROP_CATEGORY = { Tomatoes:"Vegetables", Onions:"Vegetables", Potato:"Vegetables", Chilli:"Vegetables", Wheat:"Grains", Rice:"Grains", Maize:"Grains", Garlic:"Spices", Turmeric:"Spices", Cotton:"Grains", Soybean:"Grains", Sugarcane:"Grains" };
  const category = CROP_CATEGORY[crop] || "Vegetables";
  products.push({ id: newId, name: crop, price: parseFloat(price), category, location: farmerData.location || "India", quantity: parseInt(qty), farmer: farmerData.name, fromBot: true });
  localStorage.setItem("products", JSON.stringify(products));
  listings.push({ id: Date.now().toString(), farmerName: farmerData.name, location: farmerData.location, crop, quantity: parseInt(qty), price: parseFloat(price), msp, isBelowMSP: msp ? parseFloat(price) < msp : false, listedAt: new Date().toISOString(), status: "active" });
  localStorage.setItem("listings", JSON.stringify(listings));
}

export default function App() {
  const [lang, setLang] = useState(null); // null = not chosen yet
  const [messages, setMessages] = useState([
    { id: 1, sender: "bot", text: T.en.welcome, time: formatTime() }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [farmer, setFarmer] = useState(() => { try { return JSON.parse(localStorage.getItem("farmer")) || null; } catch { return null; } });
  const [step, setStep] = useState(() => { try { return localStorage.getItem("farmer") ? "done" : "lang"; } catch { return "lang"; } });
  const [pendingListing, setPendingListing] = useState(null); // { crop, qty, price }
  const [listingStep, setListingStep] = useState(null); // "crop" | "qty" | "price"
  const [currentCrop, setCurrentCrop] = useState(null);
  const [currentQty, setCurrentQty] = useState(null);
  const [demoRunning, setDemoRunning] = useState(false);
  const chatRef = useRef(null);
  const demoTimeouts = useRef([]);

  function scrollBottom() { setTimeout(() => { if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight; }, 60); }

  function addMsg(sender, text) {
    setMessages(prev => [...prev, { id: Date.now() + Math.random(), sender, text, time: formatTime() }]);
    scrollBottom();
  }

  function botReply(text) {
    setTyping(true); scrollBottom();
    return new Promise(res => setTimeout(() => { setTyping(false); addMsg("bot", text); res(); }, 1100));
  }

  async function handleSend(override) {
    const text = (override || input).trim();
    if (!text) return;
    setInput("");
    addMsg("farmer", text);
    const lower = text.toLowerCase().trim();
    const activeLang = lang || "en";

    // ── LANGUAGE SELECTION ──
    if (step === "lang") {
      let chosen = "en";
      if (["2", "hindi", "हिंदी", "hi"].includes(lower)) chosen = "hi";
      else if (["3", "kannada", "ಕನ್ನಡ", "kn"].includes(lower)) chosen = "kn";
      setLang(chosen);
      if (farmer) { setStep("done"); await botReply(t(chosen, "allSet", { name: farmer.name })); }
      else { setStep("name"); await botReply(t(chosen, "askName")); }
      return;
    }

    // ── ONBOARDING ──
    if (step === "name") {
      const f = { name: text }; setFarmer(f); setStep("location");
      await botReply(t(activeLang, "askLocation", { name: text })); return;
    }
    if (step === "location") {
      const f = { ...farmer, location: text }; setFarmer(f); setStep("crops");
      await botReply(t(activeLang, "askCrops")); return;
    }
    if (step === "crops") {
      const f = { ...farmer, crops: text.split(/[\s,،]+/) };
      setFarmer(f); setStep("done");
      localStorage.setItem("farmer", JSON.stringify(f));
      await botReply(t(activeLang, "allSet", { name: f.name })); return;
    }

    // ── LISTING FLOW: waiting for qty ──
    if (listingStep === "qty") {
      const qty = parseInt(text.replace(/[^\d]/g, ""));
      if (!qty || qty <= 0) { await botReply("Please enter a valid quantity in kg."); return; }
      setCurrentQty(qty);
      setListingStep("price");
      const msp = getMSP(currentCrop);
      if (msp) await botReply(t(activeLang, "askPrice", { crop: currentCrop, msp }));
      else await botReply(t(activeLang, "askPriceNoMsp", { crop: currentCrop }));
      return;
    }

    // ── LISTING FLOW: waiting for price ──
    if (listingStep === "price") {
      const price = parsePrice(text);
      if (!price || price <= 0) { await botReply("Please enter a valid price. (e.g. ₹20 or Rs20 or just 20)"); return; }
      setListingStep(null);
      const msp = getMSP(currentCrop);
      const currentFarmer = farmer || { name: "Farmer", location: "India" };
      if (msp && price < msp) {
        setPendingListing({ crop: currentCrop, qty: currentQty, price });
        await botReply(t(activeLang, "belowMsp", { name: currentFarmer.name, crop: currentCrop, msp, price, diff: (msp - price).toFixed(1) }));
      } else {
        saveListing(currentCrop, currentQty, price, currentFarmer);
        const emoji = CROP_EMOJIS[currentCrop] || "🌱";
        const diff = msp ? (price - msp).toFixed(1) : 0;
        await botReply(t(activeLang, "aboveMsp", { name: currentFarmer.name, crop: currentCrop, msp: msp || "N/A", price, diff, emoji, location: currentFarmer.location, qty: currentQty }));
      }
      setCurrentCrop(null); setCurrentQty(null);
      return;
    }

    // ── YES CONFIRMATION ──
    if (lower === "yes" && pendingListing) {
      const currentFarmer = farmer || { name: "Farmer", location: "India" };
      saveListing(pendingListing.crop, pendingListing.qty, pendingListing.price, currentFarmer);
      await botReply(t(activeLang, "yesConfirmed", { price: pendingListing.price }));
      setPendingListing(null); return;
    }

    // ── COMMANDS ──
    if (lower === "help") { await botReply(t(activeLang, "helpText")); return; }

    if (lower === "mylistings") {
      const ls = JSON.parse(localStorage.getItem("listings") || "[]").filter(l => l.farmerName === farmer?.name);
      if (!ls.length) { await botReply(t(activeLang, "noListings")); return; }
      const list = ls.map(l => `${CROP_EMOJIS[l.crop] || "🌱"} ${l.crop} | ${l.quantity}kg | ₹${l.price}/kg`).join("\n");
      await botReply(t(activeLang, "myListings", { list, count: ls.length })); return;
    }

    if (lower.startsWith("remove ")) {
      const cropInput = text.slice(7).trim();
      const crop = normalizeCrop(cropInput) || cropInput;
      const ls = JSON.parse(localStorage.getItem("listings") || "[]");
      localStorage.setItem("listings", JSON.stringify(ls.filter(l => l.crop.toLowerCase() !== crop.toLowerCase())));
      const ps = JSON.parse(localStorage.getItem("products") || "[]");
      localStorage.setItem("products", JSON.stringify(ps.filter(p => p.name.toLowerCase() !== crop.toLowerCase())));
      await botReply(t(activeLang, "removed", { crop })); return;
    }

    if (lower.startsWith("msp ")) {
      const cropInput = text.slice(4).trim();
      const crop = normalizeCrop(cropInput) || cropInput;
      const msp = getMSP(crop) || getMSP(cropInput);
      if (!msp) { await botReply(t(activeLang, "mspNotFound", { crop })); return; }
      await botReply(t(activeLang, "mspInfo", { crop, msp })); return;
    }

    // ── DETECT CROP NAME (start listing flow) ──
    const crop = normalizeCrop(lower);
    if (crop) {
      setCurrentCrop(crop); setListingStep("qty");
      await botReply(t(activeLang, "askQty", { crop })); return;
    }

    // ── NOT UNDERSTOOD ──
    await botReply(t(activeLang, "notUnderstood"));
  }

  // Demo script
  async function runDemo() {
    demoTimeouts.current.forEach(clearTimeout); demoTimeouts.current = [];
    localStorage.removeItem("farmer"); localStorage.removeItem("listings");
    setFarmer(null); setStep("lang"); setLang(null); setPendingListing(null);
    setListingStep(null); setCurrentCrop(null); setCurrentQty(null);
    setMessages([{ id: 1, sender: "bot", text: T.en.welcome, time: formatTime() }]);
    setDemoRunning(true);

    const script = [
      { s: "farmer", text: "1" },
      { s: "bot", text: T.en.askName },
      { s: "farmer", text: "Raju" },
      { s: "bot", text: t("en", "askLocation", { name: "Raju" }) },
      { s: "farmer", text: "Nashik" },
      { s: "bot", text: T.en.askCrops },
      { s: "farmer", text: "tomatoes onions wheat" },
      { s: "bot", text: t("en", "allSet", { name: "Raju" }) },
      { s: "farmer", text: "tomatoes" },
      { s: "bot", text: t("en", "askQty", { crop: "Tomatoes" }) },
      { s: "farmer", text: "50" },
      { s: "bot", text: t("en", "askPrice", { crop: "Tomatoes", msp: 10.5 }) },
      { s: "farmer", text: "₹20" },
      { s: "bot", text: t("en", "aboveMsp", { name: "Raju", crop: "Tomatoes", msp: 10.5, price: 20, diff: 9.5, emoji: "🍅", location: "Nashik", qty: 50 }) },
    ];

    let delay = 500;
    script.forEach((step, i) => {
      const t1 = setTimeout(() => {
        if (step.s === "farmer") { addMsg("farmer", step.text); setTimeout(() => setTyping(true), 200); }
        else { setTyping(false); addMsg("bot", step.text); }
        if (i === script.length - 1) {
          setLang("en");
          const f = { name: "Raju", location: "Nashik", crops: ["tomatoes", "onions", "wheat"] };
          localStorage.setItem("farmer", JSON.stringify(f)); setFarmer(f);
          saveListing("Tomatoes", 50, 20, f);
          setDemoRunning(false);
        }
      }, delay);
      demoTimeouts.current.push(t1);
      delay += step.s === "farmer" ? 1400 : 2000;
    });
  }

  function resetChat() {
    demoTimeouts.current.forEach(clearTimeout); setTyping(false); setDemoRunning(false);
    localStorage.removeItem("farmer"); localStorage.removeItem("listings");
    setFarmer(null); setStep("lang"); setLang(null); setPendingListing(null);
    setListingStep(null); setCurrentCrop(null); setCurrentQty(null);
    setMessages([{ id: 1, sender: "bot", text: T.en.welcome, time: formatTime() }]);
  }

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#1a472a,#2d5a27,#1a3a1a)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", fontFamily:"'Segoe UI',sans-serif", padding:"20px" }}>

      {/* Top nav */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", width:"100%", maxWidth:440, marginBottom:16 }}>
        <a href="landing.html" style={{ color:"rgba(255,255,255,0.6)", fontSize:"0.85rem", textDecoration:"none" }}>← Home</a>
        <h1 style={{ color:"#fff", fontSize:"1.2rem", fontWeight:700 }}>🌿 KrishiConnect Bot</h1>
        <a href="../consumer.html" style={{ background:"#25D366", color:"#fff", padding:"6px 14px", borderRadius:20, fontSize:"0.82rem", textDecoration:"none", fontWeight:700 }}>🛒 Marketplace</a>
      </div>

      {/* Phone Frame */}
      <div style={{ width:380, height:660, background:"#fff", borderRadius:40, boxShadow:"0 40px 80px rgba(0,0,0,0.5),0 0 0 8px #111,0 0 0 10px #333", overflow:"hidden", display:"flex", flexDirection:"column" }}>
        {/* Status */}
        <div style={{ background:"#075E54", padding:"8px 20px 4px", display:"flex", justifyContent:"space-between" }}>
          <span style={{ color:"#fff", fontSize:"0.7rem", fontWeight:600 }}>9:41</span>
          <span style={{ color:"#fff", fontSize:"0.7rem" }}>●●●●● WiFi 🔋</span>
        </div>
        {/* Header */}
        <div style={{ background:"#075E54", padding:"8px 12px 12px", display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:"1.4rem", color:"#fff" }}>←</span>
          <div style={{ width:38, height:38, background:"#25D366", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.2rem" }}>🌿</div>
          <div style={{ flex:1 }}>
            <div style={{ color:"#fff", fontWeight:700, fontSize:"0.95rem" }}>KrishiConnect Bot</div>
            <div style={{ color:"#B2DFDB", fontSize:"0.72rem", display:"flex", alignItems:"center", gap:4 }}>
              <span style={{ width:6, height:6, background:"#4CAF50", borderRadius:"50%", display:"inline-block" }}></span>online
            </div>
          </div>
          <div style={{ color:"#fff", fontSize:"1.1rem", display:"flex", gap:14 }}>📞 🔍</div>
        </div>
        {/* Chat */}
        <div ref={chatRef} style={{ flex:1, overflowY:"auto", background:"#ECE5DD", padding:"12px 10px", display:"flex", flexDirection:"column", gap:6 }}>
          {messages.map(msg => (
            <div key={msg.id} style={{ display:"flex", justifyContent:msg.sender==="farmer"?"flex-end":"flex-start", animation:"slideIn 0.2s ease" }}>
              <div style={{ maxWidth:"80%", background:msg.sender==="farmer"?"#DCF8C6":"#fff", borderRadius:msg.sender==="farmer"?"12px 12px 2px 12px":"12px 12px 12px 2px", padding:"7px 10px 5px", boxShadow:"0 1px 2px rgba(0,0,0,0.12)", fontSize:"0.83rem", lineHeight:1.5, color:"#303030" }}>
                <div style={{ whiteSpace:"pre-wrap" }}>{renderText(msg.text)}</div>
                <div style={{ textAlign:"right", fontSize:"0.62rem", color:"#8E9499", marginTop:3, display:"flex", justifyContent:"flex-end", alignItems:"center", gap:3 }}>
                  {msg.time}{msg.sender==="farmer"&&<span style={{ color:"#53BDEB" }}>✓✓</span>}
                </div>
              </div>
            </div>
          ))}
          {typing && (
            <div style={{ display:"flex" }}>
              <div style={{ background:"#fff", borderRadius:"12px 12px 12px 2px", padding:"10px 14px", boxShadow:"0 1px 2px rgba(0,0,0,0.12)", display:"flex", gap:4, alignItems:"center" }}>
                {[0,1,2].map(i => <div key={i} style={{ width:7, height:7, borderRadius:"50%", background:"#90A4AE", animation:"bounce 1s infinite", animationDelay:`${i*0.2}s` }}/>)}
              </div>
            </div>
          )}
        </div>
        {/* Input */}
        <div style={{ background:"#F0F0F0", padding:"8px 10px", display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ flex:1, background:"#fff", borderRadius:24, padding:"8px 14px", display:"flex", alignItems:"center", gap:8, boxShadow:"0 1px 2px rgba(0,0,0,0.08)" }}>
            <span style={{ fontSize:"1.1rem" }}>😊</span>
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key==="Enter" && !demoRunning && handleSend()}
              placeholder="Type a message..." disabled={demoRunning}
              style={{ flex:1, border:"none", outline:"none", fontSize:"0.85rem", background:"transparent", opacity:demoRunning?0.5:1 }}/>
          </div>
          <button onClick={() => !demoRunning && handleSend()} disabled={demoRunning}
            style={{ width:42, height:42, background:demoRunning?"#ccc":"#25D366", border:"none", borderRadius:"50%", cursor:"pointer", fontSize:"1.1rem", display:"flex", alignItems:"center", justifyContent:"center" }}>➤</button>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display:"flex", gap:12, marginTop:20, flexWrap:"wrap", justifyContent:"center" }}>
        {!demoRunning
          ? <button onClick={runDemo} style={{ background:"#25D366", color:"#fff", border:"none", padding:"10px 24px", borderRadius:24, cursor:"pointer", fontWeight:700, fontSize:"0.9rem", boxShadow:"0 4px 15px rgba(37,211,102,0.4)" }}>▶ Run Demo</button>
          : <button onClick={() => { demoTimeouts.current.forEach(clearTimeout); setTyping(false); setDemoRunning(false); }} style={{ background:"#f44336", color:"#fff", border:"none", padding:"10px 24px", borderRadius:24, cursor:"pointer", fontWeight:700 }}>⏹ Stop</button>
        }
        <button onClick={resetChat} style={{ background:"rgba(255,255,255,0.15)", color:"#fff", border:"1px solid rgba(255,255,255,0.3)", padding:"10px 24px", borderRadius:24, cursor:"pointer", fontWeight:600 }}>↺ Reset</button>
      </div>
      <p style={{ color:"rgba(255,255,255,0.45)", fontSize:"0.75rem", marginTop:10, textAlign:"center" }}>
        Type a crop name (tomato/tamatar/ಟೊಮೆಟೊ) • HELP • MSP wheat
      </p>
      <style>{`
        @keyframes bounce{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}}
        @keyframes slideIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.2);border-radius:2px}
      `}</style>
    </div>
  );
}
