import { useState, useRef, useEffect } from "react";

// ─── CONFIG ───────────────────────────────────────────────────────────────────
const SHEET_URL = "YOUR_APPS_SCRIPT_URL_HERE";

// ─── 8 LANGUAGES ──────────────────────────────────────────────────────────────
const LANGUAGES = {
  en: { native: "English",    code: "en-IN" },
  hi: { native: "हिंदी",      code: "hi-IN" },
  gu: { native: "ગુજરાતી",    code: "gu-IN" },
  mr: { native: "मराठी",      code: "mr-IN" },
  ta: { native: "தமிழ்",      code: "ta-IN" },
  te: { native: "తెలుగు",     code: "te-IN" },
  kn: { native: "ಕನ್ನಡ",      code: "kn-IN" },
  bn: { native: "বাংলা",      code: "bn-IN" },
};

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const T = {
  title:         { en:"Road Warrior EV Challenge", hi:"रोड वॉरियर ईवी चैलेंज", gu:"રોડ વૉરિયર EV ચૅલૅન્જ", mr:"रोड वॉरियर ईव्ही चॅलेंज", ta:"ரோட் வாரியர் EV சவால்", te:"రోడ్ వారియర్ EV ఛాలెంజ్", kn:"ರೋಡ್ ವಾರಿಯರ್ EV ಚಾಲೆಂಜ್", bn:"রোড ওয়ারিয়র EV চ্যালেঞ্জ" },
  subtitle:      { en:"Share your EV delivery experience", hi:"अपना ईवी डिलीवरी अनुभव साझा करें", gu:"તમારો EV ડિલિવરી અનુભવ શૅર કરો", mr:"तुमचा ईव्ही डिलिव्हरी अनुभव सांगा", ta:"உங்கள் EV டெலிவரி அனுபவத்தை பகிரவும்", te:"మీ EV డెలివరీ అనుభవాన్ని పంచుకోండి", kn:"ನಿಮ್ಮ EV ಡೆಲಿವರಿ ಅನುಭವ ಹಂಚಿಕೊಳ್ಳಿ", bn:"আপনার EV ডেলিভারি অভিজ্ঞতা শেয়ার করুন" },
  next:          { en:"Next", hi:"आगे", gu:"આગળ", mr:"पुढे", ta:"அடுத்து", te:"తర్వాత", kn:"ಮುಂದೆ", bn:"পরবর্তী" },
  prev:          { en:"Back", hi:"पीछे", gu:"પાછળ", mr:"मागे", ta:"பின்", te:"వెనక్కి", kn:"ಹಿಂದೆ", bn:"পিছনে" },
  submit:        { en:"Submit", hi:"जमा करें", gu:"સબમિટ કરો", mr:"सबमिट करा", ta:"சமர்ப்பி", te:"సమర్పించు", kn:"ಸಲ್ಲಿಸು", bn:"জমা দিন" },
  listen:        { en:"🔊 Listen", hi:"🔊 सुनें", gu:"🔊 સાંભળો", mr:"🔊 ऐका", ta:"🔊 கேளுங்கள்", te:"🔊 వినండి", kn:"🔊 ಕೇಳಿ", bn:"🔊 শুনুন" },
  required:      { en:"Required", hi:"आवश्यक", gu:"જરૂરી", mr:"आवश्यक", ta:"தேவை", te:"అవసరం", kn:"ಅಗತ್ಯ", bn:"প্রয়োজন" },
  name:          { en:"Your Name", hi:"आपका नाम", gu:"તમારું નામ", mr:"तुमचे नाव", ta:"உங்கள் பெயர்", te:"మీ పేరు", kn:"ನಿಮ್ಮ ಹೆಸರು", bn:"আপনার নাম" },
  phone:         { en:"Phone Number", hi:"फ़ोन नंबर", gu:"ફોન નંબર", mr:"फोन नंबर", ta:"தொலைபேசி எண்", te:"ఫోన్ నంబర్", kn:"ಫೋನ್ ನಂಬರ್", bn:"ফোন নম্বর" },
  state:         { en:"State", hi:"राज्य", gu:"રાજ્ય", mr:"राज्य", ta:"மாநிலம்", te:"రాష్ట్రం", kn:"ರಾಜ್ಯ", bn:"রাজ্য" },
  city:          { en:"City", hi:"शहर", gu:"શહેર", mr:"शहर", ta:"நகரம்", te:"నగరం", kn:"ನಗರ", bn:"শহর" },
  platform:      { en:"Which platform do you use?", hi:"आप कौन सा प्लेटफ़ॉर्म उपयोग करते हैं?", gu:"તમે કયો પ્લૅટફૉર્મ ઉપયોગ કરો છો?", mr:"तुम्ही कोणता प्लॅटफॉर्म वापरता?", ta:"நீங்கள் எந்த தளத்தை பயன்படுத்துகிறீர்கள்?", te:"మీరు ఏ ప్లాట్‌ఫారమ్ ఉపయోగిస్తారు?", kn:"ನೀವು ಯಾವ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಬಳಸುತ್ತೀರಿ?", bn:"আপনি কোন প্ল্যাটফর্ম ব্যবহার করেন?" },
  vehicleType:   { en:"Vehicle Type", hi:"वाहन का प्रकार", gu:"વાહનનો પ્રકાર", mr:"वाहनाचा प्रकार", ta:"வாகன வகை", te:"వాహన రకం", kn:"ವಾಹನ ವಿಧ", bn:"যানবাহনের ধরন" },
  fuelType:      { en:"Fuel Type", hi:"ईंधन का प्रकार", gu:"ઇંધણ પ્રકાર", mr:"इंधनाचा प्रकार", ta:"எரிபொருள் வகை", te:"ఇంధన రకం", kn:"ಇಂಧನ ವಿಧ", bn:"জ্বালানির ধরন" },
  evSpeed:       { en:"What is your average delivery speed?", hi:"आपकी औसत डिलीवरी गति क्या है?", gu:"તમારી સરેરાશ ડિલિવરી ઝડપ શું છે?", mr:"तुमचा सरासरी डिलिव्हरी वेग काय आहे?", ta:"உங்கள் சராசரி டெலிவரி வேகம் என்ன?", te:"మీ సగటు డెలివరీ వేగం ఎంత?", kn:"ನಿಮ್ಮ ಸರಾಸರಿ ಡೆಲಿವರಿ ವೇಗ ಎಷ್ಟು?", bn:"আপনার গড় ডেলিভারি গতি কত?" },
  chargingMethod:{ en:"How do you charge your vehicle?", hi:"आप अपने वाहन को कैसे चार्ज करते हैं?", gu:"તમે તમારું વાહન કેવી રીતે ચાર્જ કરો છો?", mr:"तुम्ही तुमचे वाहन कसे चार्ज करता?", ta:"உங்கள் வாகனத்தை எவ்வாறு சார்ஜ் செய்கிறீர்கள்?", te:"మీరు మీ వాహనాన్ని ఎలా ఛార్జ్ చేస్తారు?", kn:"ನೀವು ನಿಮ್ಮ ವಾಹನವನ್ನು ಹೇಗೆ ಚಾರ್ಜ್ ಮಾಡುತ್ತೀರಿ?", bn:"আপনি আপনার যানবাহন কীভাবে চার্জ করেন?" },
  chargeTime:    { en:"How long does charging take?", hi:"चार्जिंग में कितना समय लगता है?", gu:"ચાર્જ થવામાં કેટલો સમય લાગે છે?", mr:"चार्जिंगला किती वेळ लागतो?", ta:"சார்ஜ் ஆக எவ்வளவு நேரம் ஆகும்?", te:"ఛార్జింగ్‌కు ఎంత సమయం పట్టుతుంది?", kn:"ಚಾರ್ಜಿಂಗ್‌ಗೆ ಎಷ್ಟು ಸಮಯ ಬೇಕು?", bn:"চার্জ হতে কতক্ষণ সময় লাগে?" },
  vehicleCost:   { en:"Monthly vehicle EMI / rent", hi:"मासिक वाहन ईएमआई / किराया", gu:"માસિક વાહન EMI / ભાડું", mr:"मासिक वाहन EMI / भाडे", ta:"மாதாந்திர வாகன EMI / வாடகை", te:"నెలవారీ వాహన EMI / అద్దె", kn:"ಮಾಸಿಕ ವಾಹನ EMI / ಬಾಡಿಗೆ", bn:"মাসিক যানবাহন EMI / ভাড়া" },
  ownership:     { en:"Vehicle ownership", hi:"वाहन स्वामित्व", gu:"વાહન માલિકી", mr:"वाहन मालकी", ta:"வாகன உரிமை", te:"వాహన యాజమాన్యం", kn:"ವಾಹನ ಮಾಲೀಕತ್ವ", bn:"যানবাহনের মালিকানা" },
  rental:        { en:"Monthly vehicle rental (if rented)", hi:"मासिक किराया (यदि किराए पर)", gu:"માસિક ભાડું (જો ભાડે હોય)", mr:"मासिक भाडे (भाड्याने असल्यास)", ta:"மாதாந்திர வாடகை (வாடகை என்றால்)", te:"నెలవారీ అద్దె (అద్దెకు అయితే)", kn:"ಮಾಸಿಕ ಬಾಡಿಗೆ (ಬಾಡಿಗೆ ಆದರೆ)", bn:"মাসিক ভাড়া (ভাড়া হলে)" },
  monthlyExp:    { en:"Monthly expenses (fuel/charge + maintenance)", hi:"मासिक खर्च (ईंधन/चार्ज + रखरखाव)", gu:"માસિક ખર્ચ (ઇંધણ/ચાર્જ + જાળવણી)", mr:"मासिक खर्च (इंधन/चार्ज + देखभाल)", ta:"மாதாந்திர செலவுகள் (எரிபொருள்/சார்ஜ் + பராமரிப்பு)", te:"నెలవారీ ఖర్చులు (ఇంధనం/ఛార్జ్ + నిర్వహణ)", kn:"ಮಾಸಿಕ ವೆಚ್ಚ (ಇಂಧನ/ಚಾರ್ಜ್ + ನಿರ್ವಹಣೆ)", bn:"মাসিক খরচ (জ্বালানি/চার্জ + রক্ষণাবেক্ষণ)" },
  hasInsurance:  { en:"Do you have insurance?", hi:"क्या आपके पास बीमा है?", gu:"શું તમારી પાસે વીમો છે?", mr:"तुमच्याकडे विमा आहे का?", ta:"உங்களிடம் காப்பீடு உள்ளதா?", te:"మీకు బీమా ఉందా?", kn:"ನಿಮಗೆ ವಿಮೆ ಇದೆಯೇ?", bn:"আপনার কি বীমা আছে?" },
  insuranceType: { en:"Insurance type", hi:"बीमा प्रकार", gu:"વીમા પ્રકાર", mr:"विमा प्रकार", ta:"காப்பீட்டு வகை", te:"బీమా రకం", kn:"ವಿಮೆ ವಿಧ", bn:"বীমার ধরন" },
  insurancePrem: { en:"Monthly insurance premium (₹)", hi:"मासिक बीमा प्रीमियम (₹)", gu:"માસિક વીમા પ્રીમિયમ (₹)", mr:"मासिक विमा हप्ता (₹)", ta:"மாதாந்திர காப்பீட்டு பிரீமியம் (₹)", te:"నెలవారీ బీమా ప్రీమియం (₹)", kn:"ಮಾಸಿಕ ವಿಮೆ ಪ್ರೀಮಿಯಂ (₹)", bn:"মাসিক বীমা প্রিমিয়াম (₹)" },
  servicingCost: { en:"Monthly servicing cost (₹)", hi:"मासिक सर्विसिंग लागत (₹)", gu:"માસિક સર્વિસિંગ ખર્ચ (₹)", mr:"मासिक सर्व्हिसिंग खर्च (₹)", ta:"மாதாந்திர சர்வீசிங் செலவு (₹)", te:"నెలవారీ సర్వీసింగ్ వ్యయం (₹)", kn:"ಮಾಸಿಕ ಸರ್ವೀಸಿಂಗ್ ವೆಚ್ಚ (₹)", bn:"মাসিক সার্ভিসিং খরচ (₹)" },
  challenges:    { en:"What challenges do you face?", hi:"आपको क्या चुनौतियाँ आती हैं?", gu:"તમને કઈ સમસ્યાઓ આવે છે?", mr:"तुम्हाला काय अडचणी येतात?", ta:"நீங்கள் என்ன சவால்களை எதிர்கொள்கிறீர்கள்?", te:"మీరు ఏ సవాళ్లను ఎదుర్కొంటారు?", kn:"ನೀವು ಯಾವ ಸವಾಲುಗಳನ್ನು ಎದುರಿಸುತ್ತೀರಿ?", bn:"আপনি কী চ্যালেঞ্জের মুখোমুখি হন?" },
  currentVehicle:{ en:"Which vehicle do you currently drive?", hi:"आप अभी कौन सा वाहन चलाते हैं?", gu:"તમે હાલમાં કયું વાહન ચલાવો છો?", mr:"तुम्ही सध्या कोणते वाहन चालवता?", ta:"நீங்கள் தற்போது எந்த வாகனம் ஓட்டுகிறீர்கள்?", te:"మీరు ప్రస్తుతం ఏ వాహనం నడుపుతున్నారు?", kn:"ನೀವು ಪ್ರಸ್ತುತ ಯಾವ ವಾಹನ ಓಡಿಸುತ್ತೀರಿ?", bn:"আপনি বর্তমানে কোন যানবাহন চালান?" },
  trainingQ:     { en:"Have you received any RTO / Safety Training?", hi:"क्या आपको RTO / सुरक्षा प्रशिक्षण मिला है?", gu:"શું તમને RTO / સલામતી તાલીમ મળી છે?", mr:"तुम्हाला RTO / सुरक्षा प्रशिक्षण मिळाले आहे का?", ta:"நீங்கள் RTO / பாதுகாப்பு பயிற்சி பெற்றீர்களா?", te:"మీకు RTO / భద్రతా శిక్షణ లభించిందా?", kn:"ನಿಮಗೆ RTO / ಸುರಕ್ಷತಾ ತರಬೇತಿ ಸಿಕ್ಕಿದೆಯೇ?", bn:"আপনি কি RTO / নিরাপত্তা প্রশিক্ষণ পেয়েছেন?" },
  greeting:      { en:"Have you received any customer handling training?", hi:"क्या आपको ग्राहक सेवा प्रशिक्षण मिला है?", gu:"શું તમને ગ્રાહક સેવા તાલીમ મળી છે?", mr:"तुम्हाला ग्राहक सेवा प्रशिक्षण मिळाले आहे का?", ta:"நீங்கள் வாடிக்கையாளர் சேவை பயிற்சி பெற்றீர்களா?", te:"మీకు కస్టమర్ సర్వీస్ శిక్షణ లభించిందా?", kn:"ನಿಮಗೆ ಗ್ರಾಹಕ ಸೇವಾ ತರಬೇತಿ ಸಿಕ್ಕಿದೆಯೇ?", bn:"আপনি কি গ্রাহক সেবা প্রশিক্ষণ পেয়েছেন?" },
  appChallenges: { en:"App / platform challenges you face", hi:"ऐप / प्लेटफ़ॉर्म चुनौतियाँ", gu:"ઍપ / પ્લૅટફૉર્મ સમસ્યાઓ", mr:"ऍप / प्लॅटफॉर्म अडचणी", ta:"ஆப் / தளத்தில் சவால்கள்", te:"యాప్ / ప్లాట్‌ఫారమ్ సవాళ్లు", kn:"ಆ್ಯಪ್ / ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಸವಾಲುಗಳು", bn:"অ্যাপ / প্ল্যাটফর্মের চ্যালেঞ্জ" },
  doneTitle:     { en:"Thank you! 🎉", hi:"धन्यवाद! 🎉", gu:"આભાર! 🎉", mr:"धन्यवाद! 🎉", ta:"நன்றி! 🎉", te:"ధన్యవాదాలు! 🎉", kn:"ಧನ್ಯವಾದ! 🎉", bn:"ধন্যবাদ! 🎉" },
  doneBody:      { en:"Your response has been recorded. Share this with other delivery partners!", hi:"आपकी प्रतिक्रिया दर्ज की गई। इसे अन्य डिलीवरी पार्टनर के साथ शेयर करें!", gu:"તમારો પ્રતિભાવ નોંધ્યો. અન્ય ડિલિવરી ભાગીદારો સાથે શૅર કરો!", mr:"तुमचा प्रतिसाद नोंदवला. इतर डिलिव्हरी पार्टनरसोबत शेअर करा!", ta:"உங்கள் பதில் பதிவு செய்யப்பட்டது. மற்ற டெலிவரி பார்ட்னர்களுடன் பகிரவும்!", te:"మీ స్పందన నమోదైంది. ఇతర డెలివరీ పార్టనర్లతో పంచుకోండి!", kn:"ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ದಾಖಲಾಗಿದೆ. ಇತರ ಡೆಲಿವರಿ ಪಾರ್ಟ್ನರ್‌ಗಳಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ!", bn:"আপনার উত্তর রেকর্ড করা হয়েছে। অন্য ডেলিভারি পার্টনারদের সাথে শেয়ার করুন!" },
  shareBtn:      { en:"📲 Share on WhatsApp", hi:"📲 WhatsApp पर शेयर करें", gu:"📲 WhatsApp પર શૅર કરો", mr:"📲 WhatsApp वर शेअर करा", ta:"📲 WhatsApp-ல் பகிரவும்", te:"📲 WhatsApp లో పంచుకోండి", kn:"📲 WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ", bn:"📲 WhatsApp এ শেয়ার করুন" },
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const PLATFORMS = ["Swiggy","Zomato","Blinkit","Zepto","Amazon","Flipkart","Dunzo","Shadowfax","Delhivery","Other"];
const VEHICLE_TYPES = ["2-Wheeler","3-Wheeler","4-Wheeler","Cargo Bike"];
const FUEL_TYPES = ["EV (Electric)","Petrol","CNG","Diesel"];
const SPEEDS = ["< 20 km/h","20–30 km/h","30–40 km/h","> 40 km/h"];
const CHARGING_METHODS = ["Home charging","Office/Hub charging","Public charging station","Battery swapping"];
const CHARGE_TIMES = ["< 1 hour","1–2 hours","2–4 hours","> 4 hours"];
const COST_RANGES = ["₹0–2,000","₹2,001–5,000","₹5,001–10,000","> ₹10,000"];
const OWNERSHIP_OPTS = ["Self-owned","Company provided","Rented/Leased","Loan (EMI)"];
const YES_NO = ["Yes","No"];
const INS_TYPES = ["Third Party Only","Comprehensive","Not sure"];
const CHALLENGES_LIST = [
  "Long delivery distances","Battery running out","Slow charging","App issues","Traffic","Customer unavailability","Low earnings","Road conditions","Extreme weather","Heavy loads"
];
const APP_CHALLENGES_LIST = [
  "App crashes frequently","Order allocation issues","Navigation errors","Payment delays","Poor customer support","Low ratings unfairly","Too many cancellations","No offline mode"
];

const STATES_CITIES = {
  "Andhra Pradesh":["Visakhapatnam","Vijayawada","Guntur","Nellore","Tirupati","Other"],
  "Assam":["Guwahati","Silchar","Dibrugarh","Jorhat","Nagaon","Other"],
  "Bihar":["Patna","Gaya","Bhagalpur","Muzaffarpur","Darbhanga","Other"],
  "Delhi":["New Delhi","Dwarka","Rohini","Noida (NCR)","Gurugram (NCR)","Other"],
  "Gujarat":["Ahmedabad","Surat","Vadodara","Rajkot","Gandhinagar","Other"],
  "Haryana":["Gurugram","Faridabad","Panipat","Ambala","Hisar","Other"],
  "Jharkhand":["Ranchi","Jamshedpur","Dhanbad","Bokaro","Hazaribagh","Other"],
  "Karnataka":["Bengaluru","Mysuru","Hubli","Mangaluru","Belagavi","Other"],
  "Kerala":["Thiruvananthapuram","Kochi","Kozhikode","Thrissur","Kollam","Other"],
  "Madhya Pradesh":["Bhopal","Indore","Gwalior","Jabalpur","Ujjain","Other"],
  "Maharashtra":["Mumbai","Pune","Nagpur","Nashik","Aurangabad","Other"],
  "Odisha":["Bhubaneswar","Cuttack","Rourkela","Berhampur","Sambalpur","Other"],
  "Punjab":["Ludhiana","Amritsar","Jalandhar","Patiala","Bathinda","Other"],
  "Rajasthan":["Jaipur","Jodhpur","Udaipur","Kota","Ajmer","Other"],
  "Tamil Nadu":["Chennai","Coimbatore","Madurai","Tiruchirappalli","Salem","Other"],
  "Telangana":["Hyderabad","Warangal","Nizamabad","Khammam","Karimnagar","Other"],
  "Uttar Pradesh":["Lucknow","Kanpur","Agra","Varanasi","Prayagraj","Other"],
  "Uttarakhand":["Dehradun","Haridwar","Roorkee","Haldwani","Nainital","Other"],
  "West Bengal":["Kolkata","Howrah","Siliguri","Durgapur","Asansol","Other"],
  "Other":["Other"],
};

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function t(key, lang) { return T[key]?.[lang] || T[key]?.en || key; }

function speak(text, langCode) {
  if (!window.speechSynthesis) {
    alert("Your browser does not support text-to-speech.");
    return;
  }
  window.speechSynthesis.cancel();

  function doSpeak() {
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.85;
    u.pitch = 1;

    const voices = window.speechSynthesis.getVoices();

    // Try exact lang match first, then language prefix (e.g. "hi" for "hi-IN")
    const prefix = langCode.split("-")[0].toLowerCase();
    const match =
      voices.find(v => v.lang.toLowerCase() === langCode.toLowerCase()) ||
      voices.find(v => v.lang.toLowerCase().startsWith(prefix)) ||
      null;

    if (match) {
      u.voice = match;
      u.lang = match.lang;
    } else {
      // Fallback: let browser use its default, still set lang hint
      u.lang = langCode;
    }

    window.speechSynthesis.speak(u);
  }

  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    doSpeak();
  } else {
    // Voices not loaded yet — wait for the event
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.onvoiceschanged = null;
      doSpeak();
    };
    // Safety: if event never fires (some browsers), try after short delay
    setTimeout(() => {
      if (window.speechSynthesis.getVoices().length > 0) doSpeak();
    }, 300);
  }
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState("en");
  const [step, setStep] = useState(0); // 0=lang, 1=personal, 2=vehicle, 3=financials, 4=experience, 5=done
  const [form, setForm] = useState({
    name:"", phone:"", state:"", city:"", otherCity:"",
    platforms:[], otherPlatform:"", vehicleType:"", currentVehicle:"", fuelType:"",
    evSpeed:"", chargingMethod:"", chargeTime:"",
    vehicleCost:"", ownership:"", rental:"",
    monthlyExp:"", hasInsurance:"", insuranceType:"",
    insurancePremium:"", servicingCost:"",
    challenges:[], trainingReceived:"", greeting:"",
    appChallenges:[],
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [refCode] = useState(() => Math.random().toString(36).slice(2,8).toUpperCase());

  const lc = LANGUAGES[lang].code;

  function set(field, val) {
    setForm(f => ({ ...f, [field]: val }));
    setErrors(e => { const n={...e}; delete n[field]; return n; });
  }

  function toggleArr(field, val) {
    setForm(f => {
      const arr = f[field];
      return { ...f, [field]: arr.includes(val) ? arr.filter(x=>x!==val) : [...arr, val] };
    });
  }

  function validate(s) {
    const e = {};
    if (s===1) {
      if (!form.name.trim()) e.name="Required";
      if (!/^\d{10}$/.test(form.phone)) e.phone="10-digit number required";
      if (!form.state) e.state="Required";
      if (!form.city) e.city="Required";
      if (form.city==="Other" && !form.otherCity.trim()) e.otherCity="Please enter your city";
      if (!form.platforms.length) e.platforms="Select at least one";
      if (form.platforms.includes("Other") && !form.otherPlatform.trim()) e.otherPlatform="Please specify your platform";
    }
    if (s===2) {
      if (!form.vehicleType) e.vehicleType="Required";
      if (!form.currentVehicle.trim()) e.currentVehicle="Required";
      if (!form.fuelType) e.fuelType="Required";
      if (form.fuelType==="EV (Electric)" && !form.evSpeed) e.evSpeed="Required";
      if (form.fuelType==="EV (Electric)" && !form.chargingMethod) e.chargingMethod="Required";
      if (form.fuelType==="EV (Electric)" && !form.chargeTime) e.chargeTime="Required";
    }
    if (s===3) {
      if (!form.ownership) e.ownership="Required";
      if (!form.monthlyExp) e.monthlyExp="Required";
      if (!form.hasInsurance) e.hasInsurance="Required";
    }
    if (s===4) {
      if (!form.challenges.length) e.challenges="Select at least one";
      if (!form.greeting) e.greeting="Required";
    }
    return e;
  }

  function next() {
    const e = validate(step);
    if (Object.keys(e).length) { setErrors(e); return; }
    setStep(s => s+1);
    window.scrollTo(0,0);
  }

  async function submit() {
    const e = validate(step);
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        city: form.city === "Other" ? form.otherCity : form.city,
        platforms: form.platforms.map(p => p === "Other" && form.otherPlatform ? form.otherPlatform : p).join(", "),
        challenges: form.challenges.join(", "),
        appChallenges: form.appChallenges.join(", "),
        language: lang,
        refCode,
        timestamp: new Date().toISOString(),
      };
      if (SHEET_URL !== "YOUR_APPS_SCRIPT_URL_HERE") {
        await fetch(SHEET_URL, { method:"POST", body: JSON.stringify(payload) });
      }
    } catch(err) { console.error(err); }
    setSubmitting(false);
    setStep(5);
    window.scrollTo(0,0);
  }

  // ── SHARED UI ──────────────────────────────────────────────────────────────
  const styles = {
    wrap: { fontFamily:"'Noto Sans', sans-serif", minHeight:"100vh", background:"linear-gradient(135deg,#0f172a 0%,#1e3a5f 50%,#0f172a 100%)", display:"flex", alignItems:"center", justifyContent:"center", padding:"16px" },
    card: { background:"rgba(255,255,255,0.05)", backdropFilter:"blur(20px)", borderRadius:"24px", border:"1px solid rgba(255,255,255,0.12)", padding:"32px 28px", width:"100%", maxWidth:"520px", color:"#e2e8f0" },
    title: { fontSize:"22px", fontWeight:"800", color:"#60a5fa", marginBottom:"4px", letterSpacing:"-0.5px" },
    sub: { fontSize:"13px", color:"#94a3b8", marginBottom:"24px" },
    label: { fontSize:"13px", color:"#93c5fd", fontWeight:"600", marginBottom:"6px", display:"block" },
    input: { width:"100%", background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.15)", borderRadius:"10px", padding:"11px 14px", color:"#e2e8f0", fontSize:"14px", outline:"none", boxSizing:"border-box" },
    select: { width:"100%", background:"#1e293b", border:"1px solid rgba(255,255,255,0.15)", borderRadius:"10px", padding:"11px 14px", color:"#e2e8f0", fontSize:"14px", outline:"none", boxSizing:"border-box" },
    err: { color:"#f87171", fontSize:"12px", marginTop:"4px" },
    btn: { background:"linear-gradient(135deg,#3b82f6,#1d4ed8)", color:"#fff", border:"none", borderRadius:"12px", padding:"13px 28px", fontWeight:"700", fontSize:"15px", cursor:"pointer", width:"100%" },
    btnGhost: { background:"rgba(255,255,255,0.06)", color:"#94a3b8", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"12px", padding:"13px 28px", fontWeight:"600", fontSize:"14px", cursor:"pointer" },
    chip: { display:"inline-block", background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:"8px", padding:"7px 12px", fontSize:"13px", cursor:"pointer", margin:"4px", color:"#cbd5e1" },
    chipActive: { background:"rgba(59,130,246,0.25)", border:"1px solid #3b82f6", color:"#93c5fd" },
    listenBtn: { background:"rgba(16,185,129,0.15)", border:"1px solid rgba(16,185,129,0.3)", color:"#34d399", borderRadius:"8px", padding:"5px 12px", fontSize:"12px", cursor:"pointer", marginBottom:"10px" },
    progress: { display:"flex", gap:"6px", marginBottom:"24px" },
    progressDot: (active, done) => ({ flex:1, height:"4px", borderRadius:"4px", background: done ? "#3b82f6" : active ? "#60a5fa" : "rgba(255,255,255,0.1)" }),
    group: { marginBottom:"20px" },
    row: { display:"flex", gap:"12px" },
  };

  function Err({field}) {
    return errors[field] ? <div style={styles.err}>⚠ {errors[field]}</div> : null;
  }

  function ListenBtn({text}) {
    const [speaking, setSpeaking] = useState(false);
    function handleListen() {
      setSpeaking(true);
      speak(text, lc);
      setTimeout(() => setSpeaking(false), Math.max(1500, text.length * 80));
    }
    return (
      <button
        style={{...styles.listenBtn, opacity: speaking ? 0.6 : 1}}
        onClick={handleListen}
        disabled={speaking}
      >
        {speaking ? "🔊 Speaking…" : t("listen", lang)}
      </button>
    );
  }

  function ChipGroup({field, options, multi=false}) {
    const val = form[field];
    return (
      <div style={{display:"flex",flexWrap:"wrap",gap:"4px"}}>
        {options.map(o => {
          const active = multi ? val.includes(o) : val===o;
          return (
            <span key={o}
              style={{...styles.chip, ...(active?styles.chipActive:{})}}
              onClick={()=> multi ? toggleArr(field,o) : set(field,o)}>
              {o}
            </span>
          );
        })}
      </div>
    );
  }

  function Progress({current}) {
    const steps = [1,2,3,4];
    return <div style={styles.progress}>{steps.map(s=><div key={s} style={styles.progressDot(s===current,s<current)}/>)}</div>;
  }

  // ── STEP 0: LANGUAGE ──────────────────────────────────────────────────────
  if (step===0) return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <div style={styles.title}>🚗 Road Warrior EV Challenge</div>
        <div style={styles.sub}>Select your language / अपनी भाषा चुनें</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",marginBottom:"24px"}}>
          {Object.entries(LANGUAGES).map(([k,v])=>(
            <button key={k}
              style={{...styles.chip,...(lang===k?styles.chipActive:{}),...{display:"block",width:"100%",textAlign:"center",fontSize:"15px",padding:"12px"}}}
              onClick={()=>setLang(k)}>
              {v.native}
            </button>
          ))}
        </div>
        <button style={styles.btn} onClick={()=>setStep(1)}>{t("next",lang)} →</button>
      </div>
    </div>
  );

  // ── STEP 5: DONE ──────────────────────────────────────────────────────────
  if (step===5) {
    const shareText = encodeURIComponent(`🚗 I just completed the Road Warrior EV Challenge!\nJoin me: https://roadwarrior-india.netlify.app?ref=${refCode}`);
    return (
      <div style={styles.wrap}>
        <div style={{...styles.card,textAlign:"center"}}>
          <div style={{fontSize:"60px",marginBottom:"16px"}}>🎉</div>
          <div style={{...styles.title,fontSize:"26px",textAlign:"center"}}>{t("doneTitle",lang)}</div>
          <div style={{...styles.sub,marginBottom:"24px"}}>{t("doneBody",lang)}</div>
          <div style={{background:"rgba(59,130,246,0.1)",borderRadius:"12px",padding:"16px",marginBottom:"20px",fontSize:"13px",color:"#93c5fd"}}>
            Your Referral Code: <strong style={{fontSize:"20px",letterSpacing:"2px"}}>{refCode}</strong>
          </div>
          <a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noreferrer"
            style={{...styles.btn,display:"block",textDecoration:"none",textAlign:"center",marginBottom:"12px",background:"linear-gradient(135deg,#16a34a,#15803d)"}}>
            {t("shareBtn",lang)}
          </a>
          <button style={styles.btnGhost} onClick={()=>{setStep(0);setForm({name:"",phone:"",state:"",city:"",otherCity:"",platforms:[],otherPlatform:"",vehicleType:"",currentVehicle:"",fuelType:"",evSpeed:"",chargingMethod:"",chargeTime:"",vehicleCost:"",ownership:"",rental:"",monthlyExp:"",hasInsurance:"",insuranceType:"",insurancePremium:"",servicingCost:"",challenges:[],trainingReceived:"",greeting:"",appChallenges:[]});}}>
            New Response
          </button>
        </div>
      </div>
    );
  }

  // ── STEP 1: PERSONAL ─────────────────────────────────────────────────────
  if (step===1) return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <div style={styles.title}>{t("title",lang)}</div>
        <div style={styles.sub}>{t("subtitle",lang)}</div>
        <Progress current={1}/>

        <div style={styles.group}>
          <ListenBtn text={t("name",lang)}/>
          <label style={styles.label}>{t("name",lang)}</label>
          <input style={styles.input} value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Enter your name"/>
          <Err field="name"/>
        </div>

        <div style={styles.group}>
          <ListenBtn text={t("phone",lang)}/>
          <label style={styles.label}>{t("phone",lang)}</label>
          <input style={styles.input} type="tel" value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="10-digit mobile number"/>
          <Err field="phone"/>
        </div>

        <div style={{...styles.row,...styles.group}}>
          <div style={{flex:1}}>
            <label style={styles.label}>{t("state",lang)}</label>
            <select style={styles.select} value={form.state} onChange={e=>{set("state",e.target.value);set("city","");}}>
              <option value="">Select state</option>
              {Object.keys(STATES_CITIES).map(s=><option key={s}>{s}</option>)}
            </select>
            <Err field="state"/>
          </div>
          <div style={{flex:1}}>
            <label style={styles.label}>{t("city",lang)}</label>
            <select style={styles.select} value={form.city} onChange={e=>set("city",e.target.value)} disabled={!form.state}>
              <option value="">Select city</option>
              {(STATES_CITIES[form.state]||[]).map(c=><option key={c}>{c}</option>)}
            </select>
            <Err field="city"/>
            {form.city==="Other" && (
              <input
                style={{...styles.input, marginTop:"8px", borderColor: errors.otherCity ? "#f87171" : "rgba(255,255,255,0.15)"}}
                value={form.otherCity}
                onChange={e=>set("otherCity",e.target.value)}
                placeholder="Enter your city name… (required)"
              />
            )}
            <Err field="otherCity"/>
          </div>
        </div>

        <div style={styles.group}>
          <ListenBtn text={t("platform",lang)}/>
          <label style={styles.label}>{t("platform",lang)}</label>
          <ChipGroup field="platforms" options={PLATFORMS} multi/>
          {form.platforms.includes("Other") && (
            <input
              style={{...styles.input, marginTop:"10px", borderColor: errors.otherPlatform ? "#f87171" : "rgba(255,255,255,0.15)"}}
              value={form.otherPlatform}
              onChange={e => set("otherPlatform", e.target.value)}
              placeholder="Please specify your platform… (required)"
            />
          )}
          <Err field="otherPlatform"/>
          <Err field="platforms"/>
        </div>

        <div style={{display:"flex",gap:"10px",marginTop:"8px"}}>
          <button style={styles.btnGhost} onClick={()=>setStep(0)}>{t("prev",lang)}</button>
          <button style={styles.btn} onClick={next}>{t("next",lang)} →</button>
        </div>
      </div>
    </div>
  );

  // ── STEP 2: VEHICLE ───────────────────────────────────────────────────────
  if (step===2) return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <div style={styles.title}>{t("title",lang)}</div>
        <Progress current={2}/>

        <div style={styles.group}>
          <ListenBtn text={t("currentVehicle",lang)}/>
          <label style={styles.label}>{t("currentVehicle",lang)}</label>
          <ChipGroup field="vehicleType" options={VEHICLE_TYPES}/>
          <Err field="vehicleType"/>
          <input
            style={{...styles.input, marginTop:"10px", borderColor: errors.currentVehicle ? "#f87171" : "rgba(255,255,255,0.15)"}}
            value={form.currentVehicle}
            onChange={e => set("currentVehicle", e.target.value)}
            placeholder="e.g. Honda Activa, Tata Ace, TVS Jupiter…"
          />
          <Err field="currentVehicle"/>
        </div>

        <div style={styles.group}>
          <ListenBtn text={t("fuelType",lang)}/>
          <label style={styles.label}>{t("fuelType",lang)}</label>
          <ChipGroup field="fuelType" options={FUEL_TYPES}/>
          <Err field="fuelType"/>
        </div>

        {form.fuelType==="EV (Electric)" && <>
          <div style={styles.group}>
            <ListenBtn text={t("evSpeed",lang)}/>
            <label style={styles.label}>{t("evSpeed",lang)}</label>
            <ChipGroup field="evSpeed" options={SPEEDS}/>
            <Err field="evSpeed"/>
          </div>
          <div style={styles.group}>
            <ListenBtn text={t("chargingMethod",lang)}/>
            <label style={styles.label}>{t("chargingMethod",lang)}</label>
            <ChipGroup field="chargingMethod" options={CHARGING_METHODS}/>
            <Err field="chargingMethod"/>
          </div>
          <div style={styles.group}>
            <ListenBtn text={t("chargeTime",lang)}/>
            <label style={styles.label}>{t("chargeTime",lang)}</label>
            <ChipGroup field="chargeTime" options={CHARGE_TIMES}/>
            <Err field="chargeTime"/>
          </div>
        </>}

        <div style={{display:"flex",gap:"10px",marginTop:"8px"}}>
          <button style={styles.btnGhost} onClick={()=>setStep(1)}>{t("prev",lang)}</button>
          <button style={styles.btn} onClick={next}>{t("next",lang)} →</button>
        </div>
      </div>
    </div>
  );

  // ── STEP 3: FINANCIALS ────────────────────────────────────────────────────
  if (step===3) return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <div style={styles.title}>{t("title",lang)}</div>
        <Progress current={3}/>

        <div style={styles.group}>
          <ListenBtn text={t("ownership",lang)}/>
          <label style={styles.label}>{t("ownership",lang)}</label>
          <ChipGroup field="ownership" options={OWNERSHIP_OPTS}/>
          <Err field="ownership"/>
        </div>

        {(form.ownership==="Rented/Leased" || form.ownership==="Loan (EMI)") && (
          <div style={styles.group}>
            <label style={styles.label}>
              {form.ownership==="Loan (EMI)" ? t("vehicleCost",lang) + " — Monthly EMI (₹)" : t("rental",lang)}
            </label>
            <input
              style={styles.input}
              value={form.rental}
              onChange={e=>set("rental",e.target.value)}
              placeholder={form.ownership==="Loan (EMI)" ? "₹ EMI per month" : "₹ rent per month"}
            />
          </div>
        )}

        <div style={styles.group}>
          <label style={styles.label}>{t("monthlyExp",lang)}</label>
          <ChipGroup field="monthlyExp" options={COST_RANGES}/>
          <Err field="monthlyExp"/>
        </div>

        <div style={styles.group}>
          <ListenBtn text={t("hasInsurance",lang)}/>
          <label style={styles.label}>{t("hasInsurance",lang)}</label>
          <ChipGroup field="hasInsurance" options={YES_NO}/>
          <Err field="hasInsurance"/>
        </div>

        {form.hasInsurance==="Yes" && <>
          <div style={styles.group}>
            <label style={styles.label}>{t("insuranceType",lang)}</label>
            <ChipGroup field="insuranceType" options={INS_TYPES}/>
          </div>
          <div style={{...styles.row,...styles.group}}>
            <div style={{flex:1}}>
              <label style={styles.label}>{t("insurancePrem",lang)}</label>
              <input style={styles.input} value={form.insurancePremium} onChange={e=>set("insurancePremium",e.target.value)} placeholder="₹/month"/>
            </div>
            <div style={{flex:1}}>
              <label style={styles.label}>{t("servicingCost",lang)}</label>
              <input style={styles.input} value={form.servicingCost} onChange={e=>set("servicingCost",e.target.value)} placeholder="₹/month"/>
            </div>
          </div>
        </>}

        <div style={{display:"flex",gap:"10px",marginTop:"8px"}}>
          <button style={styles.btnGhost} onClick={()=>setStep(2)}>{t("prev",lang)}</button>
          <button style={styles.btn} onClick={next}>{t("next",lang)} →</button>
        </div>
      </div>
    </div>
  );

  // ── STEP 4: EXPERIENCE ────────────────────────────────────────────────────
  return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <div style={styles.title}>{t("title",lang)}</div>
        <Progress current={4}/>

        <div style={styles.group}>
          <ListenBtn text={t("challenges",lang)}/>
          <label style={styles.label}>{t("challenges",lang)}</label>
          <ChipGroup field="challenges" options={CHALLENGES_LIST} multi/>
          <Err field="challenges"/>
        </div>

        <div style={styles.group}>
          <ListenBtn text={t("trainingQ",lang)}/>
          <label style={styles.label}>{t("trainingQ",lang)}</label>
          <ChipGroup field="trainingReceived" options={YES_NO}/>
        </div>

        <div style={styles.group}>
          <ListenBtn text={t("greeting",lang)}/>
          <label style={styles.label}>{t("greeting",lang)}</label>
          <ChipGroup field="greeting" options={YES_NO}/>
          <Err field="greeting"/>
        </div>

        <div style={styles.group}>
          <ListenBtn text={t("appChallenges",lang)}/>
          <label style={styles.label}>{t("appChallenges",lang)}</label>
          <ChipGroup field="appChallenges" options={APP_CHALLENGES_LIST} multi/>
        </div>

        <div style={{display:"flex",gap:"10px",marginTop:"8px"}}>
          <button style={styles.btnGhost} onClick={()=>setStep(3)}>{t("prev",lang)}</button>
          <button style={styles.btn} onClick={submit} disabled={submitting}>
            {submitting ? "Submitting…" : t("submit",lang) + " ✓"}
          </button>
        </div>
      </div>
    </div>
  );
}

/*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 DEPLOYMENT GUIDE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 1. npx create-react-app roadwarrior && cd roadwarrior
 2. Replace src/App.jsx with this file
 3. npm install && npm run build
 4. Drag the "dist" folder to netlify.com/drop
 5. Get a URL like https://roadwarrior-india.netlify.app

 GOOGLE SHEETS SETUP:
 1. Open a new Google Sheet
 2. Extensions → Apps Script → paste:

    function doPost(e) {
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
      var data = JSON.parse(e.postData.contents);
      var headers = Object.keys(data);
      if (sheet.getLastRow() === 0) sheet.appendRow(headers);
      sheet.appendRow(headers.map(h => data[h]));
      return ContentService.createTextOutput("OK");
    }

 3. Deploy → New deployment → Web App → Anyone → Deploy
 4. Copy the URL and paste it into SHEET_URL at the top of this file
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*/
