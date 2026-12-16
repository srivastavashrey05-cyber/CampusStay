/* CompareStay — app logic (beta)
   DNA #1: Android pe iPhone jaisa feel — sab smooth, haptic on.
   i18n: 5 languages — hinglish/english/mal/tam/tel */
'use strict';

const DATA = PG_DATA;
const TYPE_E = { 'Engineering': '🏗️', 'Medical': '🩺', 'University': '🎓', 'Arts & Science': '🎨', 'Business': '📈', 'Coaching Hub': '📚' };
const G_E = { boys: '🚹', girls: '🚺', coed: '👥' };
const G_L = { boys: 'Boys', girls: 'Girls', coed: 'Co-ed' };
const PGE = ['🏠', '🛏️', '🌟', '✨', '🏙️', '🌙'];
const CMP_MAX = 3;
const R_KM = 3;

const $ = (id) => document.getElementById(id);

/* ================= i18n ================= */
const I18N = {
  hinglish: {
    label: 'Hinglish', flag: '🇮🇳', sub: 'Hindi + English',
    t: {
      stepCity: 'City', stepCollege: 'College', stepPG: 'PG',
      heroEyebrow: 'students-first · zero broker 🙅',
      heroT1: 'College chuno,', heroT2: 'PG hum dhoond denge 🏠',
      heroSub: 'Location on karo — nearest college khud pakad lenge 🎯. Ya city daalo, college chuno, 3km ke top PGs le aao. No spam, no drama.',
      locBtn: '📡 Mere aas-paas ka college auto-detect karo',
      searchPh: 'Apni city likho…', goBtn: 'Go →',
      sCities: 'cities', sColleges: 'colleges', sPGs: 'PGs', sBroker: 'broker fee',
      howTitle: 'Kaam kaise karta hai? ⚡',
      how1t: 'Location on karo', how1s: 'Aas-paas ka nearest college auto-select 🎯',
      how2t: 'College chuno', how2s: 'City me saare colleges ek jagah',
      how3t: 'PG uthao', how3s: '3km radius, distance sorted + featured picks ✨',
      how4t: 'Compare Now karo', how4s: '3 PGs compare — best deal green me',
      liveNote: '🌍 Abhi live: <b>Mumbai · Pune · Delhi · Bengaluru · Hyderabad · Kota</b> — aur cities jaldi 🚀',
      foot: 'beta 0.1 · made with 💜 + ☕',
      colHint: 'Apna college tap karo 👇 uske 3km ke PGs laa denge',
      collegesCount: '{n} colleges', miniNear: '{n} PGs · from {p}/mo', miniSoon: 'PGs jald aa rahe ✨',
      pgNearbyLoc: '📡 aapke aas-paas ke colleges', pgNearbyCity: '🎓 isi city ke doosre colleges',
      featuredTitle: '✨ featured picks — is college ke best',
      fltAll: 'Sab', fltBoys: '🚹 Boys', fltGirls: '🚺 Girls', fltCoed: '👥 Co-ed',
      fltAny: 'Any ₹', fltFood: '🍛 Khana',
      sortNear: '🧭 Nearest', sortCheap: '💸 Cheapest', sortRated: '⭐ Top',
      inRadius: '📍 {n} PGs · {km}km ke andar', locDoor: '📡 college aapke location se {d} door',
      cheapestFirst: '· 💸 cheapest first', topFirst: '· ⭐ top rated first',
      emptyT: 'Is area me PG nahi mila', emptySub: 'Filters thoda dheela karo ya doosre college pe chalo. Waada hai — jaldi listings aa rahi hain 🤝',
      emptyFeatT: 'Filters me sirf featured bache', emptyFeatSub: 'Featured picks upar hain ✨ — filter dheela karo ya unhe check karo.',
      resetBtn: 'Filters reset karo',
      mo: '/mo', cardSub: '3-share · 2-share {p}', fSub: '/mo · 3-share',
      compareBtn: '⚖️ Compare', addedBtn: '✓ Added', waBtn: 'WhatsApp 💬',
      clearBtn: 'Clear', faceoffBtn: 'Compare Now ⚖️', faceoffTitle: 'Compare Now ⚖️',
      faceoffHint: 'Green = us row me best deal 💪', enquire: '💬 enquire',
      rowArea: '🏘️ Area', row2s: '💸 2-share', row3s: '💰 3-share', rowSingle: '🛏️ Single',
      rowDist: '📍 Distance', rowRating: '⭐ Rating', rowGender: '👥 Gender', rowFood: '🍛 Food',
      rowDeposit: '💰 Deposit', rowExtras: '🎁 Extras',
      ratesTitle: 'Rates (monthly) 💸', amTitle: 'Amenities 🎁', rulesTitle: 'House rules 📏',
      rule1: '🌙 Curfew 11:30 PM (weekend thoda chill)',
      rule2: '🚶 Visitors allowed till 7 PM',
      rule3: '💰 Deposit {d} · notice period 1 month',
      rule4m: '🍛 Rent me {f} included', rule4k: '🍳 No mess — shared kitchen milta hai',
      callBtn: 'Call 📞', demoNote: 'Demo listing hai — contact number placeholder 🙏',
      savedT: 'Wishlist me save 💜', unsavedT: 'Wishlist se hata diya 🤍',
      cmpAddT: 'Compare me add ⚖️ ({a}/{b})', cmpMaxT: 'Max {m} hi compare kar sakte ⚖️', cmpClearT: 'Compare clear 🧹',
      locScanT: '📡 Location scan ho rahi…', locFailT: 'Location access nahi mili 🙏 city se try karo',
      locNoGpsT: 'Is device me GPS nahi 💔', locFoundT: '🎯 nearest college: {n} ({d})',
      noCityT: 'Ye city abhi nahi 💔 — popular try karo', typeCityT: 'Pehle city to likho 👀',
      cityNotFoundT: 'Ye city abhi nahi 💔 — chips se try karo',
      pickCityT: 'Pehle city chuno 👀', pickCollegeT: 'Pehle college chuno 👀', nothingT: 'Kuch nahi mila 💀',
      waMsg: 'Hi! Mujhe {n} ({a}, {c}) me room chahiye{extra}. Availability bata do 🙌',
      waNear: ' — {college} ke paas',
      setTitle: '⚙️ Settings', setLangLabel: '🌐 Bhasha badlo', setAbout: 'CompareStay beta — students-first, zero broker 💜',
      langChangeT: 'Bhasha badal di ✅',
      sugEmpty: '💔 Ye city abhi nahi — baaki chips try karo',
      aiTitle: '🤖 AI suggestions', aiFor: '{g} ke liye personalized',
      aiGuess: '🪄 wishlist behaviour se guess kiya — galat ho toh change karo',
      aiChange: 'change', aiAskT: '🪄 AI ko batao — kiske liye PG chahiye?',
      aiAskS: 'Ek tap me set — hum wahi gender ka dikhayenge',
      aiCoed: '🤝 {g} ke PG khatam — co-ed bhi add kiya',
      setAiLabel: '🤖 AI gender setting', aiSetT: 'AI setting save ✅',
      loginT: 'Number daalo, chalo 📱',
      loginS: 'OTP se login — PG alerts aur wishlist isi number pe sync rahenge',
      loginConsent: '🔒 Number sirf PG enquiry ke liye. No spam, kabhi share nahi.',
      loginPh: '10 digit number',
      loginSend: 'OTP bhejo →',
      otpSent: '{p} pe OTP bhej diya ✅',
      demoOtp: '🧪 demo OTP: {o}',
      verifyBtn: 'Verify karke andar 🚀',
      resendIn: 'resend {s}s',
      resend: 'OTP dobara bhejo ↻',
      changeNum: '← number badalna hai?',
      otpShort: '6 digit OTP poora daalo 👀',
      wrongT: 'OTP galat ya expire 🙏 dobara try karo',
      invalidNumT: 'Sahi 10-digit number daalo 👀',
      loginOkT: 'Login ho gaya 🎉 welcome!',
      serverErrT: 'Server nahi mila 🙏 terminal me python3 serve.py chalao',
      setAcct: '👤 Account',
      loggedAs: 'Login: {p}',
      logout: '🚪 Logout — is device se niklo',
      featLabel: '✨ Featured',
      ownLabel: '👤 Owner listing',
      ownNote: '👤 Owner listing — number seedha owner ka hai, no broker',
      depNote: '💰 Deposit ₹{d} — isme ₹{r} refundable',
      availNote: '🛏️ Beds {d} se available',
      annualRow: 'Annual (12 month)',
      share2Note: '2-sharing',
      pgsCount: '{n} PGs',
      cmpSection: '⚖️ Compare PGs',
      cmpPick: 'Tap PGs to add (max 3)',
      cmpFaceoff: 'Compare Now ⚖️',
      cmpClear: 'Clear all 🧹',
      cmpSelected: 'Selected',
      cmpNone: 'No PGs selected yet',
      liveCount: '{n} PGs match',
      sortTitle: 'Sort by',
      sortNearLabel: '🧭 Nearest',
      sortCheapLabel: '💸 Price: low to high',
      sortRatedLabel: '⭐ Top rated',
      clearFilters: 'Clear filters',
      cmpBar: '{n} selected · Compare now →',
      cmpLimit: 'Max 3 PGs can be compared',
      cmpAdded: 'Added',
      savedToast: 'Saved ❤️',
      unsavedToast: 'Removed from saved',
      vegLabel: 'Veg',
      genderBoys: 'Boys',
      genderGirls: 'Girls',
      genderCoed: 'Co-ed'
    }
  },
  english: {
    label: 'English', flag: '🌐', sub: 'Simple English',
    t: {
      stepCity: 'City', stepCollege: 'College', stepPG: 'PG',
      heroEyebrow: 'students-first · zero broker 🙅',
      heroT1: 'Pick your college,', heroT2: 'we’ll find the PG 🏠',
      heroSub: 'Turn on location — we’ll auto-detect the nearest college 🎯. Or type your city, pick a college, and get top PGs within 3km. No spam, no drama.',
      locBtn: '📡 Auto-detect the college near me',
      searchPh: 'Type your city…', goBtn: 'Go →',
      sCities: 'cities', sColleges: 'colleges', sPGs: 'PGs', sBroker: 'broker fee',
      howTitle: 'How it works ⚡',
      how1t: 'Turn on location', how1s: 'Nearest college auto-selected 🎯',
      how2t: 'Pick a college', how2s: 'All colleges of the city in one place',
      how3t: 'Grab a PG', how3s: '3km radius, distance sorted + featured picks ✨',
      how4t: 'Compare Now', how4s: 'Compare 3 PGs — best deal in green',
      liveNote: '🌍 Live now: <b>Mumbai · Pune · Delhi · Bengaluru · Hyderabad · Kota</b> — more cities soon 🚀',
      foot: 'beta 0.1 · made with 💜 + ☕',
      colHint: 'Tap your college 👇 we’ll bring its 3km PGs',
      collegesCount: '{n} colleges', miniNear: '{n} PGs · from {p}/mo', miniSoon: 'PGs coming soon ✨',
      pgNearbyLoc: '📡 colleges near you', pgNearbyCity: '🎓 other colleges in this city',
      featuredTitle: '✨ featured picks — best of this college',
      fltAll: 'All', fltBoys: '🚹 Boys', fltGirls: '🚺 Girls', fltCoed: '👥 Co-ed',
      fltAny: 'Any ₹', fltFood: '🍛 Food',
      sortNear: '🧭 Nearest', sortCheap: '💸 Cheapest', sortRated: '⭐ Top',
      inRadius: '📍 {n} PGs · within {km}km', locDoor: '📡 college is {d} from your location',
      cheapestFirst: '· 💸 cheapest first', topFirst: '· ⭐ top rated first',
      emptyT: 'No PG found in this area', emptySub: 'Loosen the filters or check another college. Promise — listings coming soon 🤝',
      emptyFeatT: 'Only featured left in filters', emptyFeatSub: 'Featured picks are up top ✨ — loosen filters or check them out.',
      resetBtn: 'Reset filters',
      mo: '/mo', cardSub: '3-share · 2-share {p}', fSub: '/mo · 3-share',
      compareBtn: '⚖️ Compare', addedBtn: '✓ Added', waBtn: 'WhatsApp 💬',
      clearBtn: 'Clear', faceoffBtn: 'Compare Now ⚖️', faceoffTitle: 'Compare Now ⚖️',
      faceoffHint: 'Green = best deal in that row 💪', enquire: '💬 enquire',
      rowArea: '🏘️ Area', row2s: '💸 2-share', row3s: '💰 3-share', rowSingle: '🛏️ Single',
      rowDist: '📍 Distance', rowRating: '⭐ Rating', rowGender: '👥 Gender', rowFood: '🍛 Food',
      rowDeposit: '💰 Deposit', rowExtras: '🎁 Extras',
      ratesTitle: 'Rates (monthly) 💸', amTitle: 'Amenities 🎁', rulesTitle: 'House rules 📏',
      rule1: '🌙 Curfew 11:30 PM (a bit chill on weekends)',
      rule2: '🚶 Visitors allowed till 7 PM',
      rule3: '💰 Deposit {d} · 1 month notice',
      rule4m: '🍛 {f} included in rent', rule4k: '🍳 No mess — shared kitchen provided',
      callBtn: 'Call 📞', demoNote: 'Demo listing — contact number is a placeholder 🙏',
      savedT: 'Saved to wishlist 💜', unsavedT: 'Removed from wishlist 🤍',
      cmpAddT: 'Added to compare ⚖️ ({a}/{b})', cmpMaxT: 'Max {m} can be compared ⚖️', cmpClearT: 'Compare cleared 🧹',
      locScanT: '📡 Scanning your location…', locFailT: 'Location access denied 🙏 try via city',
      locNoGpsT: 'No GPS on this device 💔', locFoundT: '🎯 nearest college: {n} ({d})',
      noCityT: 'That city isn’t live yet 💔 — try popular ones', typeCityT: 'Type a city first 👀',
      cityNotFoundT: 'That city isn’t live yet 💔 — try the chips',
      pickCityT: 'Pick a city first 👀', pickCollegeT: 'Pick a college first 👀', nothingT: 'Nothing found 💀',
      waMsg: 'Hi! I need a room at {n} ({a}, {c}){extra}. Please share availability 🙌',
      waNear: ' — near {college}',
      setTitle: '⚙️ Settings', setLangLabel: '🌐 Language', setAbout: 'CompareStay beta — students-first, zero broker 💜',
      langChangeT: 'Language updated ✅',
      sugEmpty: '💔 Not live yet — try other chips',
      aiTitle: '🤖 AI suggestions', aiFor: '{g} — personalized for you',
      aiGuess: '🪄 guessed from your wishlist behaviour — tap change if wrong',
      aiChange: 'change', aiAskT: '🪄 Tell AI — who is the PG for?',
      aiAskS: 'One tap to set — we’ll show only that',
      aiCoed: '🤝 {g} PGs ran out — added co-ed too',
      setAiLabel: '🤖 AI gender setting', aiSetT: 'AI setting saved ✅',
      loginT: 'Drop your number 📱',
      loginS: 'Login with OTP — PG alerts and wishlist stay linked to this number',
      loginConsent: '🔒 Your number is only for PG enquiries. No spam, never shared.',
      loginPh: '10-digit number',
      loginSend: 'Send OTP →',
      otpSent: 'OTP sent to {p} ✅',
      demoOtp: '🧪 demo OTP: {o}',
      verifyBtn: 'Verify & enter 🚀',
      resendIn: 'resend in {s}s',
      resend: 'Resend OTP ↻',
      changeNum: '← change number?',
      otpShort: 'Enter the full 6-digit OTP 👀',
      wrongT: 'OTP wrong or expired 🙏 try again',
      invalidNumT: 'Enter a valid 10-digit number 👀',
      loginOkT: 'Logged in 🎉 welcome!',
      serverErrT: 'Server not reachable 🙏 run python3 serve.py in terminal',
      setAcct: '👤 Account',
      loggedAs: 'Login: {p}',
      logout: '🚪 Logout from this device',
      featLabel: '✨ Featured',
      ownLabel: '👤 Owner listing',
      ownNote: '👤 Owner listing — number is the direct owner, no broker',
      depNote: '💰 Deposit ₹{d} — ₹{r} of it refundable',
      availNote: '🛏️ Beds available from {d}',
      annualRow: 'Annual (12 months)',
      share2Note: '2-sharing',
      pgsCount: '{n} PGs',
      cmpSection: '⚖️ Compare PGs',
      cmpPick: 'Tap PGs to add (max 3)',
      cmpFaceoff: 'Compare Now ⚖️',
      cmpClear: 'Clear all 🧹',
      cmpSelected: 'Selected',
      cmpNone: 'No PGs selected yet',
      liveCount: '{n} PGs match',
      sortTitle: 'Sort by',
      sortNearLabel: '🧭 Nearest',
      sortCheapLabel: '💸 Price: low to high',
      sortRatedLabel: '⭐ Top rated',
      clearFilters: 'Clear filters',
      cmpBar: '{n} selected · Compare now →',
      cmpLimit: 'Max 3 PGs can be compared',
      cmpAdded: 'Added',
      savedToast: 'Saved ❤️',
      unsavedToast: 'Removed from saved',
      vegLabel: 'Veg',
      genderBoys: 'Boys',
      genderGirls: 'Girls',
      genderCoed: 'Co-ed'
    }
  },
  mal: {
    label: 'മലയാളം + English', flag: '🌴', sub: 'Malayalam + English',
    t: {
      stepCity: 'നഗരം', stepCollege: 'College', stepPG: 'PG',
      heroEyebrow: 'students-first · zero broker 🙅',
      heroT1: 'College തിരഞ്ഞെടുത്തോ,', heroT2: 'PG ഞങ്ങൾ കണ്ടുപിടിക്കാം 🏠',
      heroSub: 'Location on ചെയ്യൂ — അടുത്തുള്ള college ഞങ്ങൾ കണ്ടെത്താം 🎯. അല്ലെങ്കിൽ city type ചെയ്യൂ, college pick ചെയ്യൂ, 3km-ലെ top PGs കാണാം. No spam, no drama.',
      locBtn: '📡 എന്റെ അടുത്തുള്ള college auto-detect ചെയ്യൂ',
      searchPh: 'നിങ്ങളുടെ city ടൈപ്പ് ചെയ്യൂ…', goBtn: 'Go →',
      sCities: 'cities', sColleges: 'colleges', sPGs: 'PGs', sBroker: 'broker fee',
      howTitle: 'എങ്ങനെ വർക്ക് ചെയ്യുന്നു? ⚡',
      how1t: 'Location on ചെയ്യൂ', how1s: 'അടുത്തുള്ള college auto-select 🎯',
      how2t: 'College pick ചെയ്യൂ', how2s: 'City-ലെ എല്ലാ colleges ഒരിടത്ത്',
      how3t: 'PG എടുക്കൂ', how3s: '3km radius, distance sorted + featured ✨',
      how4t: 'Compare Now ⚖️', how4s: '3 PGs compare — best deal green-ിൽ',
      liveNote: '🌍 ഇപ്പോൾ live: <b>Mumbai · Pune · Delhi · Bengaluru · Hyderabad · Kota</b> — കൂടെ cities വരുന്നു 🚀',
      foot: 'beta 0.1 · made with 💜 + ☕',
      colHint: 'നിങ്ങളുടെ college tap ചെയ്യൂ 👇 അതിന്റെ 3km PGs കൊണ്ടുവരാം',
      collegesCount: '{n} colleges', miniNear: '{n} PGs · from {p}/mo', miniSoon: 'PGs ഉടൻ വരുന്നു ✨',
      pgNearbyLoc: '📡 നിങ്ങളുടെ അടുത്തുള്ള colleges', pgNearbyCity: '🎓 ഈ city-യിലെ മറ്റ് colleges',
      featuredTitle: '✨ featured picks — ഈ college-ലെ best',
      fltAll: 'എല്ലാം', fltBoys: '🚹 Boys', fltGirls: '🚺 Girls', fltCoed: '👥 Co-ed',
      fltAny: 'Any ₹', fltFood: '🍛 ഭക്ഷണം',
      sortNear: '🧭 അടുത്തത്', sortCheap: '💸 വില കുറഞ്ഞത്', sortRated: '⭐ Top',
      inRadius: '📍 {n} PGs · {km}km-നുള്ളിൽ', locDoor: '📡 college നിങ്ങളുടെ location-ൽ നിന്ന് {d} അകലെ',
      cheapestFirst: '· 💸 cheapest ആദ്യം', topFirst: '· ⭐ top rated ആദ്യം',
      emptyT: 'ഇവിടെ PG കിട്ടിയില്ല', emptySub: 'Filters അല്പം ഇളക്കുക അല്ലെങ്കിൽ മറ്റൊരു college നോക്കൂ. പുതിയ listings ഉടൻ 🤝',
      emptyFeatT: 'Filters-ൽ featured മാത്രം ബാക്കി', emptyFeatSub: 'Featured picks മുകളിൽ ഉണ്ട് ✨ — filter ഇളക്കുക അല്ലെങ്കിൽ അത് നോക്കൂ.',
      resetBtn: 'Filters reset ചെയ്യൂ',
      mo: '/mo', cardSub: '3-share · 2-share {p}', fSub: '/mo · 3-share',
      compareBtn: '⚖️ Compare', addedBtn: '✓ Added', waBtn: 'WhatsApp 💬',
      clearBtn: 'Clear', faceoffBtn: 'Compare Now ⚖️', faceoffTitle: 'Compare Now ⚖️',
      faceoffHint: 'Green = ആ row-ലെ best deal 💪', enquire: '💬 enquire',
      rowArea: '🏘️ Area', row2s: '💸 2-share', row3s: '💰 3-share', rowSingle: '🛏️ Single',
      rowDist: '📍 Distance', rowRating: '⭐ Rating', rowGender: '👥 Gender', rowFood: '🍛 Food',
      rowDeposit: '💰 Deposit', rowExtras: '🎁 Extras',
      ratesTitle: 'Rates (monthly) 💸', amTitle: 'Amenities 🎁', rulesTitle: 'House rules 📏',
      rule1: '🌙 Curfew 11:30 PM (weekend-ൽ അല്പം chill)',
      rule2: '🚶 Visitors 7 PM വരെ',
      rule3: '💰 Deposit {d} · notice 1 month',
      rule4m: '🍛 Rent-ൽ {f} included', rule4k: '🍳 Mess ഇല്ല — shared kitchen കിട്ടും',
      callBtn: 'Call 📞', demoNote: 'Demo listing — contact number placeholder 🙏',
      savedT: 'Wishlist-ൽ save 💜', unsavedT: 'Wishlist-ൽ നിന്ന് മാറ്റി 🤍',
      cmpAddT: 'Compare-ൽ add ⚖️ ({a}/{b})', cmpMaxT: 'Max {m} മാത്രം compare ചെയ്യാം ⚖️', cmpClearT: 'Compare clear 🧹',
      locScanT: '📡 Location scan ചെയ്യുന്നു…', locFailT: 'Location access കിട്ടിയില്ല 🙏 city-യിൽ നിന്ന് try ചെയ്യൂ',
      locNoGpsT: 'ഈ device-ൽ GPS ഇല്ല 💔', locFoundT: '🎯 nearest college: {n} ({d})',
      noCityT: 'ഈ city ഇപ്പോൾ ഇല്ല 💔 — popular നോക്കൂ', typeCityT: 'ആദ്യം city type ചെയ്യൂ 👀',
      cityNotFoundT: 'ഈ city ഇപ്പോൾ ഇല്ല 💔 — chips-ൽ നിന്ന് try ചെയ്യൂ',
      pickCityT: 'ആദ്യം city pick ചെയ്യൂ 👀', pickCollegeT: 'ആദ്യം college pick ചെയ്യൂ 👀', nothingT: 'ഒന്നും കണ്ടില്ല 💀',
      waMsg: 'Hi! {n} ({a}, {c})-ൽ room വേണം{extra}. Availability പറയൂ 🙌',
      waNear: ' — {college} അടുത്ത്',
      setTitle: '⚙️ Settings', setLangLabel: '🌐 ഭാഷ മാറ്റുക', setAbout: 'CompareStay beta — students-ന് വേണ്ടി 💜',
      langChangeT: 'ഭാഷ മാറ്റി ✅',
      sugEmpty: '💔 ഈ city ഇപ്പോൾ ഇല്ല — മറ്റുള്ളവ നോക്കൂ',
      aiTitle: '🤖 AI suggestions', aiFor: '{g} — നിങ്ങൾക്ക് വേണ്ടി personalize ചെയ്തു',
      aiGuess: '🪄 wishlist behaviour-ൽ നിന്ന് guess ചെയ്തു — തെറ്റാണെങ്കിൽ change ചെയ്യൂ',
      aiChange: 'change', aiAskT: '🪄 AI-യോട് പറയൂ — PG ആർക്ക് വേണം?',
      aiAskS: 'ഒരു tap — അതു മാത്രം കാണിക്കാം',
      aiCoed: '🤝 {g} PGs തീർന്നു — co-ed കൂടി add ചെയ്തു',
      setAiLabel: '🤖 AI gender setting', aiSetT: 'AI setting save ചെയ്തു ✅',
      loginT: 'Number തരൂ, പോയാം 📱',
      loginS: 'OTP കൊണ്ട് login — PG alerts, wishlist എല്ലാം ഈ number-ൽ',
      loginConsent: '🔒 Number PG enquiry-ക്ക് മാത്രം. No spam, ആരുടെയും കയ്യിൽ തരില്ല.',
      loginPh: '10 digit number',
      loginSend: 'OTP അയക്കൂ →',
      otpSent: '{p}-ൽ OTP അയച്ചു ✅',
      demoOtp: '🧪 demo OTP: {o}',
      verifyBtn: 'Verify ചെയ്ത് അകത്ത് 🚀',
      resendIn: 'resend {s}s',
      resend: 'OTP വീണ്ടും അയക്കൂ ↻',
      changeNum: '← number മാറ്റണോ?',
      otpShort: '6 digit OTP മുഴുവനായി തരൂ 👀',
      wrongT: 'OTP തെറ്റാണ് / കാലഹരണം 🙏 വീണ്ടും try ചെയ്യൂ',
      invalidNumT: 'ശരിയായ 10 digit number തരൂ 👀',
      loginOkT: 'Login ആയി 🎉 welcome!',
      serverErrT: 'Server കിട്ടിയില്ല 🙏 terminal-ൽ python3 serve.py run ചെയ്യൂ',
      setAcct: '👤 Account',
      loggedAs: 'Login: {p}',
      logout: '🚪 Logout — ഈ device-ൽ നിന്ന്',
      featLabel: '✨ Featured',
      ownLabel: '👤 Owner listing',
      ownNote: '👤 Owner listing — number owner-inte thanne, no broker',
      depNote: '💰 Deposit ₹{d} — athil ₹{r} refundable',
      availNote: '🛏️ Beds {d} muthal available',
      annualRow: 'Annual (12 masam)',
      share2Note: '2-sharing',
      pgsCount: '{n} PGs',
      cmpSection: '⚖️ Compare PGs',
      cmpPick: 'Tap PGs to add (max 3)',
      cmpFaceoff: 'Compare Now ⚖️',
      cmpClear: 'Clear all 🧹',
      cmpSelected: 'Selected',
      cmpNone: 'No PGs selected yet',
      liveCount: '{n} PGs match',
      sortTitle: 'Sort by',
      sortNearLabel: '🧭 Nearest',
      sortCheapLabel: '💸 Price: low to high',
      sortRatedLabel: '⭐ Top rated',
      clearFilters: 'Clear filters',
      cmpBar: '{n} selected · Compare now →',
      cmpLimit: 'Max 3 PGs can be compared',
      cmpAdded: 'Added',
      savedToast: 'Saved ❤️',
      unsavedToast: 'Removed from saved',
      vegLabel: 'Veg',
      genderBoys: 'Boys',
      genderGirls: 'Girls',
      genderCoed: 'Co-ed'
    }
  },
  tam: {
    label: 'தமிழ் + English', flag: '🌺', sub: 'Tamil + English',
    t: {
      stepCity: 'நகரம்', stepCollege: 'College', stepPG: 'PG',
      heroEyebrow: 'students-first · zero broker 🙅',
      heroT1: 'College தேர்வு பண்ணுங்க,', heroT2: 'PG நாங்க தேடித் தறோம் 🏠',
      heroSub: 'Location on பண்ணுங்க — கிட்டத்துல்ல college நாங்க கண்டுபிடிப்போம் 🎯. இல்லைனா city type பண்ணி, college select பண்ணுங்க, 3km-ல top PGs பாருங்க. No spam, no drama.',
      locBtn: '📡 என் கிட்ட இருக்கும் college auto-detect பண்ணுங்க',
      searchPh: 'உங்க city type பண்ணுங்க…', goBtn: 'Go →',
      sCities: 'cities', sColleges: 'colleges', sPGs: 'PGs', sBroker: 'broker fee',
      howTitle: 'எப்படி வேலை செய்யும்? ⚡',
      how1t: 'Location on பண்ணுங்க', how1s: 'கிட்டத்துல்ல college auto-select 🎯',
      how2t: 'College select பண்ணுங்க', how2s: 'City-ல எல்லா colleges ஒரே இடத்துல',
      how3t: 'PG எடுத்துக்கோங்க', how3s: '3km radius, distance sorted + featured ✨',
      how4t: 'Compare Now ⚖️', how4s: '3 PGs compare — best deal green-ல',
      liveNote: '🌍 இப்போ live: <b>Mumbai · Pune · Delhi · Bengaluru · Hyderabad · Kota</b> — இன்னும் cities வருது 🚀',
      foot: 'beta 0.1 · made with 💜 + ☕',
      colHint: 'உங்க college-ஐ tap பண்ணுங்க 👇 அதோட 3km PGs கொண்டு வருகிறோம்',
      collegesCount: '{n} colleges', miniNear: '{n} PGs · from {p}/mo', miniSoon: 'PGs சீக்கிரம் வருது ✨',
      pgNearbyLoc: '📡 உங்கள் கிட்ட உள்ள colleges', pgNearbyCity: '🎓 இந்த city-ல இதர colleges',
      featuredTitle: '✨ featured picks — இந்த college-ஓட best',
      fltAll: 'எல்லாம்', fltBoys: '🚹 Boys', fltGirls: '🚺 Girls', fltCoed: '👥 Co-ed',
      fltAny: 'Any ₹', fltFood: '🍛 சாப்பாடு',
      sortNear: '🧭 கிட்டத்தவை', sortCheap: '💸 கம்மி விலை', sortRated: '⭐ Top',
      inRadius: '📍 {n} PGs · {km}km உள்ள', locDoor: '📡 college உங்க location-லிருந்து {d} தூரம்',
      cheapestFirst: '· 💸 cheapest முதல்ல', topFirst: '· ⭐ top rated முதல்ல',
      emptyT: 'இங்க PG கிடைக்கல', emptySub: 'Filters கொஞ்சம் தளர்த்துங்க இல்லனா இன்னொரு college பாருங்க. புது listings சீக்கிரம் 🤝',
      emptyFeatT: 'Filters-ல featured மட்டும் மீதி', emptyFeatSub: 'Featured picks மேல இருக்கு ✨ — filter தளர்த்துங்க அல்லது அத பாருங்க.',
      resetBtn: 'Filters reset பண்ணுங்க',
      mo: '/mo', cardSub: '3-share · 2-share {p}', fSub: '/mo · 3-share',
      compareBtn: '⚖️ Compare', addedBtn: '✓ Added', waBtn: 'WhatsApp 💬',
      clearBtn: 'Clear', faceoffBtn: 'Compare Now ⚖️', faceoffTitle: 'Compare Now ⚖️',
      faceoffHint: 'Green = அந்த row-ல best deal 💪', enquire: '💬 enquire',
      rowArea: '🏘️ Area', row2s: '💸 2-share', row3s: '💰 3-share', rowSingle: '🛏️ Single',
      rowDist: '📍 Distance', rowRating: '⭐ Rating', rowGender: '👥 Gender', rowFood: '🍛 Food',
      rowDeposit: '💰 Deposit', rowExtras: '🎁 Extras',
      ratesTitle: 'Rates (monthly) 💸', amTitle: 'Amenities 🎁', rulesTitle: 'House rules 📏',
      rule1: '🌙 Curfew 11:30 PM (weekend-ல கொஞ்சம் chill)',
      rule2: '🚶 Visitors 7 PM வரை',
      rule3: '💰 Deposit {d} · notice 1 month',
      rule4m: '🍛 Rent-ல {f} included', rule4k: '🍳 Mess இல்ல — shared kitchen கிடைக்கும்',
      callBtn: 'Call 📞', demoNote: 'Demo listing — contact number placeholder 🙏',
      savedT: 'Wishlist-ல save 💜', unsavedT: 'Wishlist-லிருந்து எடுத்தேன் 🤍',
      cmpAddT: 'Compare-ல add ⚖️ ({a}/{b})', cmpMaxT: 'Max {m} தான் compare பண்ணலாம் ⚖️', cmpClearT: 'Compare clear 🧹',
      locScanT: '📡 Location scan பண்ணுது…', locFailT: 'Location access கிடைக்கல 🙏 city-ல try பண்ணுங்க',
      locNoGpsT: 'இந்த device-ல GPS இல்ல 💔', locFoundT: '🎯 nearest college: {n} ({d})',
      noCityT: 'இந்த city இப்போ இல்ல 💔 — popular பாருங்க', typeCityT: 'முதல்ல city type பண்ணுங்க 👀',
      cityNotFoundT: 'இந்த city இப்போ இல்ல 💔 — chips-ல try பண்ணுங்க',
      pickCityT: 'முதல்ல city select பண்ணுங்க 👀', pickCollegeT: 'முதல்ல college select பண்ணுங்க 👀', nothingT: 'ஒன்னுமே கிடைக்கல 💀',
      waMsg: 'Hi! {n} ({a}, {c})-ல room வேணும்{extra}. Availability சொல்லுங்க 🙌',
      waNear: ' — {college} கிட்ட',
      setTitle: '⚙️ Settings', setLangLabel: '🌐 மொழி மாத்துங்க', setAbout: 'CompareStay beta — students-க்காக 💜',
      langChangeT: 'மொழி மாத்திட்டோம் ✅',
      sugEmpty: '💔 இந்த city இப்போ இல்ல — மத்தது பாருங்க',
      aiTitle: '🤖 AI suggestions', aiFor: '{g} — உங்கக்காக personalize பண்ணிருக்கோம்',
      aiGuess: '🪄 wishlist behaviour-லிருந்து guess பண்ணிருக்கோம் — தவறானா change பண்ணுங்க',
      aiChange: 'change', aiAskT: '🪄 AI-கிட்ட சொல்லுங்க — PG யாருக்கு வேணும்?',
      aiAskS: 'ஒரு tap — அத மட்டும் காமிப்போம்',
      aiCoed: '🤝 {g} PGs முடிஞ்சிடுச்சு — co-ed உம் add பண்ணிருக்கோம்',
      setAiLabel: '🤖 AI gender setting', aiSetT: 'AI setting save ஆயிடுச்சு ✅',
      loginT: 'Number தாங்க, போலாம் 📱',
      loginS: 'OTP வெச்சு login — PG alerts, wishlist எல்லாம் இந்த number-ல',
      loginConsent: '🔒 Number PG enquiry-க்கு மட்டும். No spam, யாருக்கும் தர மாட்டோம்.',
      loginPh: '10 digit number',
      loginSend: 'OTP அனுப்புங்க →',
      otpSent: '{p}-க்கு OTP அனுப்பிட்டோம் ✅',
      demoOtp: '🧪 demo OTP: {o}',
      verifyBtn: 'Verify பண்ணி உள்ள 🚀',
      resendIn: 'resend {s}s',
      resend: 'OTP மறுபடி அனுப்புங்க ↻',
      changeNum: '← number மாத்தணுமா?',
      otpShort: '6 digit OTP முழவதும் தாங்க 👀',
      wrongT: 'OTP தப்பு / expire ஆயிடுச்சு 🙏 மறுபடி try பண்ணுங்க',
      invalidNumT: 'சரியான 10 digit number தாங்க 👀',
      loginOkT: 'Login ஆயிடுச்சு 🎉 welcome!',
      serverErrT: 'Server கிடைக்கல 🙏 terminal-ல python3 serve.py run பண்ணுங்க',
      setAcct: '👤 Account',
      loggedAs: 'Login: {p}',
      logout: '🚪 Logout — இந்த device-லிருந்து',
      featLabel: '✨ Featured',
      ownLabel: '👤 Owner listing',
      ownNote: '👤 Owner listing — number owner-oda direct, no broker',
      depNote: '💰 Deposit ₹{d} — athil ₹{r} refundable',
      availNote: '🛏️ Beds {d} lerntu available',
      annualRow: 'Annual (12 masam)',
      share2Note: '2-sharing',
      pgsCount: '{n} PGs',
      cmpSection: '⚖️ Compare PGs',
      cmpPick: 'Tap PGs to add (max 3)',
      cmpFaceoff: 'Compare Now ⚖️',
      cmpClear: 'Clear all 🧹',
      cmpSelected: 'Selected',
      cmpNone: 'No PGs selected yet',
      liveCount: '{n} PGs match',
      sortTitle: 'Sort by',
      sortNearLabel: '🧭 Nearest',
      sortCheapLabel: '💸 Price: low to high',
      sortRatedLabel: '⭐ Top rated',
      clearFilters: 'Clear filters',
      cmpBar: '{n} selected · Compare now →',
      cmpLimit: 'Max 3 PGs can be compared',
      cmpAdded: 'Added',
      savedToast: 'Saved ❤️',
      unsavedToast: 'Removed from saved',
      vegLabel: 'Veg',
      genderBoys: 'Boys',
      genderGirls: 'Girls',
      genderCoed: 'Co-ed'
    }
  },
  tel: {
    label: 'తెలుగు + English', flag: '🌾', sub: 'Telugu + English',
    t: {
      stepCity: 'నగరం', stepCollege: 'College', stepPG: 'PG',
      heroEyebrow: 'students-first · zero broker 🙅',
      heroT1: 'College ఎంచుకోండి,', heroT2: 'PG మేమే వెతుకుతాం 🏠',
      heroSub: 'Location on చెయ్యండి — దగ్గరి college మేమే గుర్తిస్తాం 🎯. లేదంటే city type చెయ్యండి, college select చెయ్యండి, 3km లో top PGs చూడండి. No spam, no drama.',
      locBtn: '📡 నా దగ్గరి college auto-detect చెయ్యండి',
      searchPh: 'మీ city type చెయ్యండి…', goBtn: 'Go →',
      sCities: 'cities', sColleges: 'colleges', sPGs: 'PGs', sBroker: 'broker fee',
      howTitle: 'ఎలా పని చేస్తుంది? ⚡',
      how1t: 'Location on చెయ్యండి', how1s: 'దగ్గరి college auto-select 🎯',
      how2t: 'College select చెయ్యండి', how2s: 'City లోని అన్ని colleges ఒకే చోటు',
      how3t: 'PG తీసుకోండి', how3s: '3km radius, distance sorted + featured ✨',
      how4t: 'Compare Now ⚖️', how4s: '3 PGs compare — best deal green లో',
      liveNote: '🌍 ఇప్పుడు live: <b>Mumbai · Pune · Delhi · Bengaluru · Hyderabad · Kota</b> — ఇంకా cities వస్తున్నాయి 🚀',
      foot: 'beta 0.1 · made with 💜 + ☕',
      colHint: 'మీ college-ని tap చెయ్యండి 👇 దాని 3km PGs తెస్తాం',
      collegesCount: '{n} colleges', miniNear: '{n} PGs · from {p}/mo', miniSoon: 'PGs త్వరలో ✨',
      pgNearbyLoc: '📡 మీ దగ్గరి colleges', pgNearbyCity: '🎓 ఈ city లో ఇతర colleges',
      featuredTitle: '✨ featured picks — ఈ college లో best',
      fltAll: 'అన్నీ', fltBoys: '🚹 Boys', fltGirls: '🚺 Girls', fltCoed: '👥 Co-ed',
      fltAny: 'Any ₹', fltFood: '🍛 భోజనం',
      sortNear: '🧭 దగ్గరివి', sortCheap: '💸 తక్కువ ధర', sortRated: '⭐ Top',
      inRadius: '📍 {n} PGs · {km}km లోపు', locDoor: '📡 college మీ location నుంచి {d} దూరంలో',
      cheapestFirst: '· 💸 cheapest ముందు', topFirst: '· ⭐ top rated ముందు',
      emptyT: 'ఇక్కడ PG దొరకలేదు', emptySub: 'Filters కొంచెం వదిలేయండి లేదంటే వేరే college చూడండి. కొత్త listings త్వరలో 🤝',
      emptyFeatT: 'Filters లో featured మాత్రమే మిగిలాయి', emptyFeatSub: 'Featured picks పైన ఉన్నాయి ✨ — filter వదిలేయండి లేదా అవి చూడండి.',
      resetBtn: 'Filters reset చెయ్యండి',
      mo: '/mo', cardSub: '3-share · 2-share {p}', fSub: '/mo · 3-share',
      compareBtn: '⚖️ Compare', addedBtn: '✓ Added', waBtn: 'WhatsApp 💬',
      clearBtn: 'Clear', faceoffBtn: 'Compare Now ⚖️', faceoffTitle: 'Compare Now ⚖️',
      faceoffHint: 'Green = ఆ row లో best deal 💪', enquire: '💬 enquire',
      rowArea: '🏘️ Area', row2s: '💸 2-share', row3s: '💰 3-share', rowSingle: '🛏️ Single',
      rowDist: '📍 Distance', rowRating: '⭐ Rating', rowGender: '👥 Gender', rowFood: '🍛 Food',
      rowDeposit: '💰 Deposit', rowExtras: '🎁 Extras',
      ratesTitle: 'Rates (monthly) 💸', amTitle: 'Amenities 🎁', rulesTitle: 'House rules 📏',
      rule1: '🌙 Curfew 11:30 PM (weekend లో కొంచెం chill)',
      rule2: '🚶 Visitors 7 PM వరకు',
      rule3: '💰 Deposit {d} · notice 1 month',
      rule4m: '🍛 Rent లో {f} included', rule4k: '🍳 Mess లేదు — shared kitchen వస్తుంది',
      callBtn: 'Call 📞', demoNote: 'Demo listing — contact number placeholder 🙏',
      savedT: 'Wishlist లో save 💜', unsavedT: 'Wishlist నుంచి తీశాను 🤍',
      cmpAddT: 'Compare లో add ⚖️ ({a}/{b})', cmpMaxT: 'Max {m} వరకే compare చెయ్యవచ్చు ⚖️', cmpClearT: 'Compare clear 🧹',
      locScanT: '📡 Location scan చేస్తున్నా…', locFailT: 'Location access రాలేదు 🙏 city తో try చెయ్యండి',
      locNoGpsT: 'ఈ device లో GPS లేదు 💔', locFoundT: '🎯 nearest college: {n} ({d})',
      noCityT: 'ఈ city ఇప్పుడు లేదు 💔 — popular చూడండి', typeCityT: 'ముందు city type చెయ్యండి 👀',
      cityNotFoundT: 'ఈ city ఇప్పుడు లేదు 💔 — chips తో try చెయ్యండి',
      pickCityT: 'ముందు city select చెయ్యండి 👀', pickCollegeT: 'ముందు college select చెయ్యండి 👀', nothingT: 'ఏమీ దొరకలేదు 💀',
      waMsg: 'Hi! {n} ({a}, {c}) లో room కావాలి{extra}. Availability చెప్పండి 🙌',
      waNear: ' — {college} దగ్గర',
      setTitle: '⚙️ Settings', setLangLabel: '🌐 భాష మార్చండి', setAbout: 'CompareStay beta — students కోసం 💜',
      langChangeT: 'భాష మార్చాం ✅',
      sugEmpty: '💔 ఈ city ఇప్పుడు లేదు — మరివి చూడండి',
      aiTitle: '🤖 AI suggestions', aiFor: '{g} — మీ కోసం personalize చేశాం',
      aiGuess: '🪄 wishlist behaviour నుంచి guess చేశాం — తప్పైతే change చెయ్యండి',
      aiChange: 'change', aiAskT: '🪄 AI కి చెప్పండి — PG ఎవరికి కావాలి?',
      aiAskS: 'ఒక tap — అదే చూపిస్తాం',
      aiCoed: '🤝 {g} PGs అయిపోయాయి — co-ed కూడా add చేశాం',
      setAiLabel: '🤖 AI gender setting', aiSetT: 'AI setting save అయింది ✅',
      loginT: 'Number ఇవ్వండి, వెళ్దాం 📱',
      loginS: 'OTP తో login — PG alerts, wishlist అన్నీ ఈ number కి',
      loginConsent: '🔒 Number PG enquiry కోసం మాత్రమే. No spam, ఎవరికీ ఇవ్వం.',
      loginPh: '10 digit number',
      loginSend: 'OTP పంపండి →',
      otpSent: '{p} కి OTP పంపాం ✅',
      demoOtp: '🧪 demo OTP: {o}',
      verifyBtn: 'Verify చేసి లోపల 🚀',
      resendIn: 'resend {s}s',
      resend: 'OTP మళ్ళీ పంపండి ↻',
      changeNum: '← number మార్చాలా?',
      otpShort: '6 digit OTP పూర్తిగా ఇవ్వండి 👀',
      wrongT: 'OTP తప్పు / గతించింది 🙏 మళ్ళీ try చేయండి',
      invalidNumT: 'సరైన 10 digit number ఇవ్వండి 👀',
      loginOkT: 'Login అయ్యింది 🎉 welcome!',
      serverErrT: 'Server దొరకలేదు 🙏 terminal లో python3 serve.py run చేయండి',
      setAcct: '👤 Account',
      loggedAs: 'Login: {p}',
      logout: '🚪 Logout — ఈ device నుంచి',
      featLabel: '✨ Featured',
      ownLabel: '👤 Owner listing',
      ownNote: '👤 Owner listing — number ownerdi direct, no broker',
      depNote: '💰 Deposit ₹{d} — dheelo ₹{r} refundable',
      availNote: '🛏️ Beds {d} nunchi available',
      annualRow: 'Annual (12 nelalu)',
      share2Note: '2-sharing',
      pgsCount: '{n} PGs',
      cmpSection: '⚖️ Compare PGs',
      cmpPick: 'Tap PGs to add (max 3)',
      cmpFaceoff: 'Compare Now ⚖️',
      cmpClear: 'Clear all 🧹',
      cmpSelected: 'Selected',
      cmpNone: 'No PGs selected yet',
      liveCount: '{n} PGs match',
      sortTitle: 'Sort by',
      sortNearLabel: '🧭 Nearest',
      sortCheapLabel: '💸 Price: low to high',
      sortRatedLabel: '⭐ Top rated',
      clearFilters: 'Clear filters',
      cmpBar: '{n} selected · Compare now →',
      cmpLimit: 'Max 3 PGs can be compared',
      cmpAdded: 'Added',
      savedToast: 'Saved ❤️',
      unsavedToast: 'Removed from saved',
      vegLabel: 'Veg',
      genderBoys: 'Boys',
      genderGirls: 'Girls',
      genderCoed: 'Co-ed'
    }
  }
};

let lang = 'english';

function T(key, vars) {
  let s = (lang && I18N[lang].t[key]) || I18N.hinglish.t[key] || key;
  if (vars) for (const v in vars) s = s.split('{' + v + '}').join(vars[v]);
  return s;
}
function setLang(code) {
  if (!I18N[code]) return;
  lang = code;
  try { localStorage.setItem('cpg-lang', code); } catch (e) {}
  applyChrome();
}

/* ================= state ================= */
const city = DATA.cities.find((c) => c.name === 'Bengaluru');
const college = city?.colleges.find((c) => c.n === 'Alliance University');
const state = { screen: 'pgs', city, college, userLoc: null, filters: { g: 'any', p: 0, food: false }, sort: 'near' };
const compare = new Set();
const cache = new Map(); // pgId -> pg(+km) context

/* ================= compare sheet state ================= */
let compareSheetOpen = false;
let compareSheetTab = 'summary';
let compareSheetPriority = 'budget';
let compareSheetShowDiff = false;
let compareSheetImportance = { price: 5, distance: 5, rating: 5, amenities: 5 };
let compareSheetLastFocus = null;
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem('cpg-saves') || '[]')); } catch (e) {}

/* ================= auth — OTP login (students ke numbers collect karne ke liye) ================= */
let auth = null;
try { auth = JSON.parse(localStorage.getItem('cpg-auth') || 'null'); } catch (e) {}
const saveAuth = (a) => {
  auth = a;
  try { localStorage.setItem('cpg-auth', JSON.stringify(a)); } catch (e) {}
};

async function api(path, body) {
  const r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
  if (!r.ok) throw new Error('http ' + r.status);
  return r.json();
}

/* login flow state */
let loginStep = 'phone', loginPhone = '', devOtp = '', resendAt = 0, resTimer = null;

async function requestOtp(phone) {
  try {
    const d = await api('/api/otp/request', { phone, lang });
    loginPhone = phone;
    devOtp = d.devOtp || '';
    loginStep = 'otp';
    resendAt = Date.now() + 30000;
    render('login');
  } catch (e) { toast(T('serverErrT')); }
}

function sendOtp() {
  const el = $('login-ph');
  const ph = el ? el.value.trim() : loginPhone;
  if (!/^\d{10}$/.test(ph)) return toast(T('invalidNumT'));
  requestOtp(ph);
}

async function verifyOtp() {
  const otp = [...document.querySelectorAll('.otpbox')].map((b) => b.value).join('');
  if (otp.length !== 6) return toast(T('otpShort'));
  try {
    const d = await api('/api/otp/verify', { phone: loginPhone, otp, lang });
    if (!d.ok) return toast(T('wrongT'));
    saveAuth({ token: d.token, phone: d.phone });
    clearInterval(resTimer);
    devOtp = '';
    haptic(24);
    toast(T('loginOkT'));
    go('home');
  } catch (e) { toast(T('wrongT')); }
}

function otpCountdown() {
  clearInterval(resTimer);
  resTimer = setInterval(() => {
    const btn = document.querySelector('.resend[data-resend="1"]');
    if (!btn) return clearInterval(resTimer);
    const l = Math.ceil((resendAt - Date.now()) / 1000);
    if (l <= 0) {
      clearInterval(resTimer);
      btn.disabled = false;
      btn.dataset.act = 'login-resend';
      btn.textContent = T('resend');
    } else btn.textContent = T('resendIn', { s: l });
  }, 500);
}

function renderLogin() {
  if (loginStep === 'phone') {
    $('screen-login').innerHTML = `
    <div class="hero">
      <div class="eyebrow">CompareStay 🔐</div>
      <h1>${T('loginT')}</h1>
      <p class="sub">${T('loginS')}</p>
    </div>
    <div class="searchbox loginbox">
      <span class="s-ico">+91</span>
      <input id="login-ph" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="10" placeholder="${T('loginPh')}" />
      <button class="s-go" data-act="login-send">${T('loginSend')}</button>
    </div>
    <p class="note">${T('loginConsent')}</p>`;
    return;
  }
  const left = Math.max(0, Math.ceil((resendAt - Date.now()) / 1000));
  $('screen-login').innerHTML = `
    <div class="hero">
      <div class="eyebrow">CompareStay 🔐</div>
      <h1>${T('otpSent', { p: '+91 ' + loginPhone })}</h1>
      <p class="sub">${T('loginS')}</p>
    </div>
    <div class="otprow">${[0, 1, 2, 3, 4, 5].map((i) => `<input class="otpbox" data-i="${i}" maxlength="1" inputmode="numeric" autocomplete="one-time-code" />`).join('')}</div>
    <button class="btn primary big" data-act="login-verify">${T('verifyBtn')}</button>
    <div class="resendrow">
      <button class="resend" data-resend="1" ${left > 0 ? 'disabled' : 'data-act="login-resend"'}>${left > 0 ? T('resendIn', { s: left }) : T('resend')}</button>
      <button class="resend ghosted" data-act="login-change">${T('changeNum')}</button>
    </div>
    ${devOtp ? `<p class="note demoote">${T('demoOtp', { o: devOtp })}</p>` : ''}
    <p class="note">${T('loginConsent')}</p>`;
  if (left > 0) otpCountdown();
  const first = document.querySelector('.otpbox');
  if (first) first.focus();
}

/* ================= utils ================= */
function haversine(la1, lo1, la2, lo2) {
  const R = 6371, r = (x) => (x * Math.PI) / 180;
  const dLa = r(la2 - la1), dLo = r(lo2 - lo1);
  const a = Math.sin(dLa / 2) ** 2 + Math.cos(r(la1)) * Math.cos(r(la2)) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
const fmtKm = (km) => (km < 1 ? `${Math.round(km * 1000)}m` : `${km.toFixed(1)}km`);
function fmtP(n) { return `₹${+(n / 1000).toFixed(1)}k`; }
const roomPrice = (p, m) => Math.round((p * m) / 100) * 100;
const distIcon = (km) => (km < 0.5 ? '🚶' : km < 1.2 ? '🛴' : '🚌');
const meals = (p) => !/kitchen/i.test(p.f);

/* horizontal sliding pics — DNA rules: snap + momentum + no drag flash */
function picSlider(p) {
  if (!p.pics || !p.pics.length) return '';
  return `<div class="picslider"><span class="picflag">📸 ${p.pics.length}</span>${p.pics
    .map((s, i) => `<img src="${s}" alt="${p.n} photo ${i + 1}" loading="lazy" draggable="false" onerror="this.style.display='none';" />`)
    .join('')}</div>`;
}
const hasPics = (p) => p.pics && p.pics.length;
const getCity = (name) => DATA.cities.find((c) => c.name === name);
const pgById = (id) => DATA.pgs.find((p) => p.id === id);

function toast(msg, ms = 2400) {
  const root = $('toast-root');
  const t = document.createElement('div');
  t.className = 'toast';
  t.setAttribute('aria-live', 'polite');
  t.textContent = msg;
  root.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

/* DNA #1 — haptics: Android pe navigator.vibrate → iPhone Taptic feel */
function haptic(ms = 8) {
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
}

/* ================= data prep ================= */
DATA.pgs.forEach((p, i) => { p.id = i; });
DATA.cities.forEach((c) => c.colleges.forEach((cl) => { cl.city = c.name; }));

function pgsNear(college) {
  return DATA.pgs
    .filter((p) => p.c === college.city)
    .map((p) => ({ ...p, km: haversine(college.lat, college.lng, p.lat, p.lng) }))
    .filter((p) => p.km <= R_KM);
}

function applyFilters(list) {
  const f = state.filters;
  let out = list.filter(
    (p) =>
      (f.g === 'any' || p.g === f.g) &&
      (!f.p || p.p <= f.p) &&
      (!f.food || meals(p))
  );
  if (state.sort === 'cheap') out.sort((a, b) => a.p - b.p);
  else if (state.sort === 'rated') out.sort((a, b) => b.r - a.r);
  else out.sort((a, b) => a.km - b.km);
  return out;
}

/* ================= history ================= */
function snap() {
  return {
    screen: state.screen,
    city: state.city ? state.city.name : null,
    college: state.college ? state.college.n : null,
    filters: { ...state.filters },
    sort: state.sort
  };
}
function push() { try { history.pushState(snap(), ''); } catch (e) {} }
function applySnap(s) {
  s = s || { screen: !lang ? 'lang' : (!auth ? 'login' : 'home') };
  if (!auth && s.screen !== 'lang' && s.screen !== 'login') s.screen = 'login';
  if (auth && s.screen === 'login') s.screen = 'home';
  state.city = s.city ? getCity(s.city) : null;
  state.college = s.college && state.city ? state.city.colleges.find((c) => c.n === s.college) : null;
  if (!state.city && (s.screen === 'colleges' || s.screen === 'pgs')) s.screen = 'home';
  if (!state.college && s.screen === 'pgs') s.screen = 'colleges';
  state.filters = s.filters || { g: 'any', p: 0, food: false };
  state.sort = s.sort || 'near';
  state.screen = s.screen;
  render(state.screen);
  scrollTop();
}

/* ================= navigation ================= */
function scrollTop() {
  try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
}
/* topbar ki asli height se sticky filterbar/toast align — har language/font me exact */
function syncTopbar() {
  const bar = document.querySelector('.topbar');
  if (bar) document.documentElement.style.setProperty('--topbar-h', bar.offsetHeight + 'px');
}
function go(screen) {
  state.screen = screen;
  push();
  render(screen);
  scrollTop();
}

function pickCity(name) {
  state.city = getCity(name);
  state.college = null;
  compare.clear();
  $('city-sug').classList.add('hidden');
  $('city-input').value = '';
  if (!state.city) return toast(T('noCityT'));
  go('colleges');
}

function pickCollege(i) {
  state.college = state.city.colleges[i];
  compare.clear();
  go('pgs');
}

/* ================= location ================= */
function useLocation() {
  if (!navigator.geolocation) return toast(T('locNoGpsT'));
  toast(T('locScanT'));
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.userLoc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      let best = null;
      DATA.cities.forEach((c) => c.colleges.forEach((cl) => {
        const km = haversine(state.userLoc.lat, state.userLoc.lng, cl.lat, cl.lng);
        if (!best || km < best.km) best = { cl, c, km };
      }));
      if (!best) return toast(T('nothingT'));
      state.city = best.c;
      state.college = best.cl;
      compare.clear();
      $('city-sug').classList.add('hidden');
      $('city-input').value = '';
      go('pgs');
      toast(T('locFoundT', { n: best.cl.n, d: fmtKm(best.km) }));
    },
    () => toast(T('locFailT')),
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
  );
}

/* ================= renders ================= */
const SCREENS = ['lang', 'login', 'home', 'colleges', 'pgs', 'settings'];

function render(screen) {
  SCREENS.forEach((s) => {
    const el = $(`screen-${s}`);
    el.classList.toggle('active', s === screen);
    if (s === screen) {
      if (s === 'lang') renderLang();
      if (s === 'login') renderLogin();
      if (s === 'home') renderHome();
      if (s === 'colleges') renderColleges();
      if (s === 'pgs') renderPGs();
      if (s === 'settings') renderSettings();
    }
  });
  updateSteps();
  document.querySelector('.topbar').classList.toggle('no-steps', screen === 'lang' || screen === 'login');
  if (screen !== 'pgs') { $('cmp-tray').classList.remove('show'); closeCompareSheet(); }
  syncTopbar();
}

function updateSteps() {
  const map = { home: 1, colleges: 2, pgs: 3 };
  const cur = map[state.screen] || 0;
  const st3 = $('st3');
  if (st3) {
    st3.classList.toggle('on', cur === 3);
    st3.classList.toggle('done', cur > 3);
  }
}

function applyChrome() {}

/* ---------- language screen (bilingual neutral — lang abhi chosen nahi) ---------- */
function renderLang() {
  const opts = Object.keys(I18N)
    .map((k) => `
      <button class="card click tappable langcard" data-act="set-lang" data-lang="${k}">
        <span class="lflag">${I18N[k].flag}</span>
        <div class="info">
          <div class="name">${I18N[k].label}</div>
          <div class="meta">${I18N[k].sub}</div>
        </div>
        <span class="chev">›</span>
      </button>`)
    .join('');
  $('screen-lang').innerHTML = `
    <div class="hero">
      <div class="eyebrow">CompareStay 🌐</div>
      <h1>Choose your language<br /><span class="grad">भाषा चुनो</span> 👇</h1>
      <p class="sub">Baad me settings ⚙️ se kabhi bhi change kar sakte ho.</p>
    </div>
    <div class="list langlist">${opts}</div>`;
}

/* ---------- settings ---------- */
function renderSettings() {
  const opts = Object.keys(I18N)
    .map((k) => `
      <button class="card click tappable langcard" data-act="set-lang" data-lang="${k}">
        <span class="lflag">${I18N[k].flag}</span>
        <div class="info">
          <div class="name">${I18N[k].label}</div>
          <div class="meta">${I18N[k].sub}</div>
        </div>
        <span class="chev">${lang === k ? '✓' : '›'}</span>
      </button>`)
    .join('');
  $('screen-settings').innerHTML = `
    <div class="screenhead">
      <button class="iconbtn" data-act="go-back">←</button>
      <div><div class="eyebrow">CompareStay</div><h2>${T('setTitle')}</h2></div>
    </div>
    <div class="nbtitle">${T('setAcct')}</div>
    <div class="card click tappable acctcard" data-act="logout">
      <div class="info">
        <div class="name">${T('loggedAs', { p: auth ? auth.phone : '—' })}</div>
        <div class="meta">${T('logout')}</div>
      </div>
      <span class="chev">›</span>
    </div>
    <div class="nbtitle">${T('setLangLabel')}</div>
    <div class="list langlist" style="padding-bottom:18px">${opts}</div>
    <div class="nbtitle">${T('setAiLabel')}</div>
    <div class="chips" style="margin:0 2px 20px">${['boys', 'girls', 'coed'].map((g) => {
      let cur = null;
      try { cur = localStorage.getItem('cpg-gender'); } catch (er) {}
      return `<button class="chip${cur === g ? ' on' : ''}" data-act="set-ai" data-g="${g}">${G_E[g]} ${G_L[g]}</button>`;
    }).join('')}</div>
    <p class="note">${T('setAbout')}</p>
    <p class="foot">${T('foot')}</p>`;
}

/* ---------- home ---------- */
function renderHome() {
  const colleges = DATA.cities.reduce((a, c) => a + c.colleges.length, 0);
  $('screen-home').innerHTML = `
    <div class="hero">
      <div class="eyebrow">${T('heroEyebrow')}</div>
      <h1>${T('heroT1')}<br /><span class="grad">${T('heroT2')}</span></h1>
      <p class="sub">${T('heroSub')}</p>
    </div>
    <div class="searchbox">
      <span class="s-ico">📍</span>
      <input id="city-input" autocomplete="off" spellcheck="false" placeholder="${T('searchPh')}" />
      <button class="s-go" data-act="search-go">${T('goBtn')}</button>
      <div id="city-sug" class="sug hidden"></div>
    </div>
    <button class="locbtn" data-act="loc">${T('locBtn')}</button>
    <div class="chips" id="city-chips">${DATA.cities.map((c) => `<button class="chip" data-act="pick-city" data-city="${c.name}">${c.e} ${c.name}</button>`).join('')}</div>
    <div class="stats" id="stats">
      <span><b>${DATA.cities.length}</b> ${T('sCities')}</span>
      <span><b>${colleges}</b> ${T('sColleges')}</span>
      <span><b>${DATA.pgs.length}</b> ${T('sPGs')}</span>
      <span><b>0%</b> ${T('sBroker')}</span>
    </div>

    <!-- ⚖️ Compare section on home screen -->
    <div class="compare-section">
      <div class="compare-header">
        <h3>${T('cmpSection')}</h3>
        <span class="compare-count">${compare.size}/${CMP_MAX}</span>
      </div>
      <p class="compare-hint">${T('cmpPick')}</p>
      <div class="compare-chips scroll">
        ${DATA.pgs.slice(0, 12).map((p) => {
          const selected = compare.has(p.id);
          return `<button class="cmp-chip${selected ? ' on' : ''}" data-act="toggle-compare-home" data-id="${p.id}">${p.n}</button>`;
        }).join('')}
      </div>
      ${compare.size > 0 ? `
      <div class="compare-selected">
        <span class="compare-label">${T('cmpSelected')}</span>
        ${[...compare].map((id) => {
          const p = pgById(id);
          return `<span class="cmp-pill">${p.n} <span data-act="uncmp-home" data-id="${id}">✕</span></span>`;
        }).join('')}
      </div>
      ` : `<p class="compare-none">${T('cmpNone')}</p>`}
      ${compare.size >= 2 ? `<button class="btn primary" data-act="docmp">${T('cmpFaceoff')}</button>` : ''}
      ${compare.size > 0 ? `<button class="btn ghost" data-act="clearcmp">${T('cmpClear')}</button>` : ''}
    </div>

    <h2 class="h2">${T('howTitle')}</h2>
    <div class="how">
      <div class="card howc"><div class="he">📡</div><b>${T('how1t')}</b><span>${T('how1s')}</span></div>
      <div class="card howc"><div class="he">🎓</div><b>${T('how2t')}</b><span>${T('how2s')}</span></div>
      <div class="card howc"><div class="he">🏠</div><b>${T('how3t')}</b><span>${T('how3s')}</span></div>
      <div class="card howc"><div class="he">⚖️</div><b>${T('how4t')}</b><span>${T('how4s')}</span></div>
    </div>
    <p class="note">${T('liveNote')}</p>
    <p class="foot">${T('foot')}</p>`;
}

function renderColleges() {
  const c = state.city;
  const cards = c.colleges
    .map((cl, i) => {
      const near = pgsNear(cl);
      const minP = near.length ? Math.min(...near.map((p) => p.p)) : 0;
      const mini = near.length ? T('miniNear', { n: near.length, p: fmtP(minP) }) : T('miniSoon');
      return `
      <div class="card click tappable" style="--i:${i}" data-act="pick-college" data-i="${i}">
        <div class="cover g${i % 6}">${TYPE_E[cl.type] || '🎓'}</div>
        <div class="info">
          <div class="name">${cl.n}</div>
          <div class="meta">${TYPE_E[cl.type] || ''} ${cl.type} · ${cl.area}</div>
          <div class="mini">${mini}</div>
        </div>
        <span class="chev">›</span>
      </div>`;
    })
    .join('');
  $('screen-colleges').innerHTML = `
    <div class="screenhead">
      <div><div class="eyebrow">${c.tag}</div><h2>${c.e} ${c.name}</h2></div>
      <span class="count">${T('collegesCount', { n: c.colleges.length })}</span>
    </div>
    <p class="hint">${T('colHint')}</p>
    <div class="list">${cards}</div>`;
}

function filterChips() {
  const f = state.filters;
  const g = [['any', T('fltAll')], ['boys', T('fltBoys')], ['girls', T('fltGirls')]];
  const pr = [[0, T('fltAny')], [8000, '≤ 8k'], [12000, '≤ 12k'], [15000, '≤ 15k']];
  const on = (k, v) => (f[k] === v ? ' on' : '');
  const sep = '<span style="width:1px;background:var(--border);align-self:stretch;flex:none"></span>';
  return (
    g.map(([v, l]) => `<button class="chip${on('g', v)}" data-act="flt" data-k="g" data-v="${v}">${l}</button>`).join('') +
    sep +
    pr.map(([v, l]) => `<button class="chip${on('p', v)}" data-act="flt" data-k="p" data-v="${v}">${l}</button>`).join('') +
    sep +
    `<button class="chip${f.food ? ' on' : ''}" data-act="flt" data-k="food" data-v="1">${T('fltFood')}</button>`
  );
}

function pgCard(p, i) {
  const isSaved = saved.has(p.id);
  const inCmp = compare.has(p.id);
  const km = p.km != null ? p.km : 0;
  const walkMin = Math.max(1, Math.round(km * 12));
  const distText = km < 1 ? `${Math.round(km * 1000)}m` : `${km.toFixed(1)}km`;
  const genderTag = p.g === 'boys' ? 'gender-boys' : p.g === 'girls' ? 'gender-girls' : 'gender-coed';
  const genderLabel = p.g === 'boys' ? T('genderBoys') : p.g === 'girls' ? T('genderGirls') : T('genderCoed');
  const vegDot = meals(p) ? `<span class="veg-dot" aria-label="${T('vegLabel')}" title="${T('vegLabel')}"></span>` : '';
  const priceText = fmtP(p.p);
  const priceSub = p.share ? `3-share · 2-share ${fmtP(roomPrice(p.p, 1.35))}` : T('fSub');
  const heart = `<button class="heart mediaheart" data-act="save" data-id="${p.id}" aria-label="wishlist">${isSaved ? '❤️' : '🤍'}</button>`;
  /* Amenities row — top of card */
  const amRow = p.am && p.am.length ? `
    <div class="am-row">${p.am.map((a) => `<span class="am-chip">${a}</span>`).join('')}</div>
  ` : '';
  const info = `
    <div class="info">
      ${amRow}
      <div class="price-row">
        <span class="price-big">${priceText}</span>
        <span class="price-muted">${T('mo')} · ${priceSub}</span>
      </div>
      <div class="name">${p.n}</div>
      <div class="sub">${p.a}</div>
      <div class="meta-row">
        <span class="meta-chip meta-dist">${walkMin} min · ${distText}</span>
        <span class="meta-chip meta-rating">⭐ ${p.r}</span>
        <span class="meta-chip meta-gender ${genderTag}">${genderLabel}</span>
        ${vegDot}
      </div>
    </div>`;
  const acts = `
    <div class="acts">
      <button class="btn wa" data-act="wa" data-id="${p.id}" aria-label="WhatsApp">${T('waBtn')}</button>
      <button class="btn cmp-btn${inCmp ? ' on' : ''}" data-act="cmp" data-id="${p.id}" aria-label="compare">${inCmp ? T('cmpAdded') : T('compareBtn')}</button>
    </div>`;
  const featuredBadge = p.featured || p.owner ? `<span class="featured-badge">${T('featLabel')}</span>` : '';
  if (hasPics(p)) {
    return `
  <div class="card click tappable vcard pgcard" style="--i:${i}" data-act="open-pg" data-id="${p.id}">
    <div class="picwrap">${picSlider(p)}${heart}</div>
    <div class="cardmain">${info}</div>
    ${acts}
    ${featuredBadge}
  </div>`;
  }
  const initials = p.n.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  return `
  <div class="card click tappable pgcard" style="--i:${i}" data-act="open-pg" data-id="${p.id}">
    <div class="cardmain">
      <div class="coverwrap"><div class="cover cover-initials">${initials}</div>${heart}</div>
      ${info}
    </div>
    ${acts}
    ${featuredBadge}
  </div>`;
}

function featuredPGs(list) {
  /* owner-listed (featured:true) PGs hamesha sabse pehle */
  return [...list].sort((a, b) => ((b.featured ? 1 : 0) - (a.featured ? 1 : 0)) || ((b.owner ? 1 : 0) - (a.owner ? 1 : 0)) || (b.r - a.r) || (a.km - b.km)).slice(0, 3);
}

/* ---------- AI suggestions (DNA #3 spirit: personalized) ---------- */
/* Gender detect: 1) explicit setting  2) wishlist behaviour inference
   (kisi tarah pata kar sake — ye dono smart tarike hain) */
function aiGender() {
  try {
    const g = localStorage.getItem('cpg-gender');
    if (g === 'boys' || g === 'girls' || g === 'coed') return { g, src: 'set' };
  } catch (e) {}
  const city = state.college ? state.college.city : null;
  const sp = [...saved].map((id) => pgById(id)).filter((p) => p && p.c === city);
  if (sp.length >= 2) {
    const c = { boys: 0, girls: 0, coed: 0 };
    sp.forEach((p) => { c[p.g]++; });
    const top = ['boys', 'girls', 'coed'].reduce((a, b) => (c[b] > c[a] ? b : a), 'coed');
    if (c[top] >= 2 && c[top] / sp.length >= 0.7) return { g: top, src: 'guess' };
  }
  return null;
}

function aiSuggest(near) {
  const info = aiGender();
  if (!info) return null;
  /* AI user ke budget/food filters respect karta hai, gender AI khud decide karta hai */
  const nonG = near.filter((p) => (!state.filters.p || p.p <= state.filters.p) && (!state.filters.food || meals(p)));
  let pool = nonG.filter((p) => p.g === info.g);
  let padded = false;
  if (pool.length < 3 && info.g !== 'coed') {
    const extra = nonG.filter((p) => p.g === 'coed' && !pool.includes(p));
    if (extra.length) { padded = true; pool = pool.concat(extra); }
  }
  const scored = pool.map((p) => {
    /* distance: college se bhi, user ki current location se bhi — jo paas ho */
    const d = state.userLoc ? Math.min(p.km, haversine(state.userLoc.lat, state.userLoc.lng, p.lat, p.lng)) : p.km;
    const score = (p.r - 3.8) * 2 + Math.max(0, 2 - d) + Math.max(0, (15000 - p.p) / 15000) + (p.hot ? 0.5 : 0);
    return { ...p, aiD: d, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return { g: info.g, src: info.src, picks: scored.slice(0, 4), padded };
}

function buildAI(ai) {
  return '';
}

function renderPGs() {
  const cl = state.college;
  const near = pgsNear(cl);
  near.forEach((p) => cache.set(p.id, p));
  const filtered = applyFilters(near);
  const ai = aiSuggest(near);
  const aiIds = ai && ai.picks.length ? new Set(ai.picks.map((p) => p.id)) : new Set();
  const feat = featuredPGs(filtered.filter((p) => !aiIds.has(p.id)));
  const featIds = new Set(feat.map((p) => p.id));
  const res = filtered.filter((p) => !featIds.has(p.id) && !aiIds.has(p.id));
  const userKm = state.userLoc ? haversine(state.userLoc.lat, state.userLoc.lng, cl.lat, cl.lng) : null;

  const activeFilters = state.filters.g !== 'any' || state.filters.p > 0 || state.filters.food;
  const sortLabels = { near: T('sortNearLabel'), cheap: T('sortCheapLabel'), rated: T('sortRatedLabel') };

  const featHtml = feat.length ? `
    <div class="nbtitle">${T('featuredTitle')}</div>
    <div class="fwrap scroll-snap">${feat.map((p) => `
      <div class="card fcard featured" data-act="open-pg" data-id="${p.id}">
        ${hasPics(p) ? picSlider(p) : `<div class="fcover cover-initials">${p.n.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}</div>`}
        ${p.owner || p.featured ? `<div class="ownline">${[p.featured ? T('featLabel') : '', p.owner ? T('ownLabel') : ''].filter(Boolean).join(' · ')}</div>` : ''}
        <div class="name">${p.n}</div>
        <div class="meta-row">
          <span class="meta-chip meta-dist">${p.km != null ? Math.max(1, Math.round(p.km * 12)) + ' min · ' + (p.km < 1 ? Math.round(p.km * 1000) + 'm' : p.km.toFixed(1) + 'km') : 'Near'}</span>
          <span class="meta-chip meta-rating">⭐ ${p.r}</span>
          <span class="meta-chip meta-gender ${p.g === 'boys' ? 'gender-boys' : p.g === 'girls' ? 'gender-girls' : 'gender-coed'}">${p.g === 'boys' ? T('genderBoys') : p.g === 'girls' ? T('genderGirls') : T('genderCoed')}</span>
        </div>
        <div class="price-row">
          <span class="price-big">${fmtP(p.p)}</span>
          <span class="price-muted">${T('mo')} · ${p.share ? '3-share · 2-share ' + fmtP(roomPrice(p.p, 1.35)) : T('fSub')}</span>
        </div>
        <span class="featured-badge">${T('featLabel')}</span>
      </div>`).join('')}</div>` : '';

  const skeletonHtml = `
    <div class="card pgcard skeleton">
      <div class="cardmain">
        <div class="coverwrap"><div class="cover cover-initials">XX</div></div>
        <div class="info">
          <div class="name skeleton-line"></div>
          <div class="sub skeleton-line"></div>
          <div class="meta-row">
            <span class="meta-chip skeleton-line"></span>
            <span class="meta-chip skeleton-line"></span>
            <span class="meta-chip skeleton-line"></span>
          </div>
          <div class="price-row">
            <span class="price-big skeleton-line"></span>
            <span class="price-muted skeleton-line"></span>
          </div>
        </div>
        <div class="acts">
          <button class="btn wa skeleton-line"></button>
          <button class="btn cmp-btn skeleton-line"></button>
        </div>
      </div>
    </div>
    <div class="card pgcard skeleton">
      <div class="cardmain">
        <div class="coverwrap"><div class="cover cover-initials">XX</div></div>
        <div class="info">
          <div class="name skeleton-line"></div>
          <div class="sub skeleton-line"></div>
          <div class="meta-row">
            <span class="meta-chip skeleton-line"></span>
            <span class="meta-chip skeleton-line"></span>
            <span class="meta-chip skeleton-line"></span>
          </div>
          <div class="price-row">
            <span class="price-big skeleton-line"></span>
            <span class="price-muted skeleton-line"></span>
          </div>
        </div>
        <div class="acts">
          <button class="btn wa skeleton-line"></button>
          <button class="btn cmp-btn skeleton-line"></button>
        </div>
      </div>
    </div>
    <div class="card pgcard skeleton">
      <div class="cardmain">
        <div class="coverwrap"><div class="cover cover-initials">XX</div></div>
        <div class="info">
          <div class="name skeleton-line"></div>
          <div class="sub skeleton-line"></div>
          <div class="meta-row">
            <span class="meta-chip skeleton-line"></span>
            <span class="meta-chip skeleton-line"></span>
            <span class="meta-chip skeleton-line"></span>
          </div>
          <div class="price-row">
            <span class="price-big skeleton-line"></span>
            <span class="price-muted skeleton-line"></span>
          </div>
        </div>
        <div class="acts">
          <button class="btn wa skeleton-line"></button>
          <button class="btn cmp-btn skeleton-line"></button>
        </div>
      </div>
    </div>`;

  const listHtml = res.length
    ? res.map((p, i) => pgCard(p, i)).join('')
    : `${skeletonHtml}<div class="card empty empty-state">
      <div class="big">🔍</div>
      <h3>${T('emptyT')}</h3>
      <p>${T('emptySub')}</p>
      ${activeFilters ? `<button class="btn primary" data-act="resetflt">${T('clearFilters')}</button>` : ''}
    </div>`;

  const bits = [];
  if (userKm != null) bits.push(T('locDoor', { d: fmtKm(userKm) }));
  bits.push(T('liveCount', { n: filtered.length }));
  if (state.sort === 'cheap') bits.push(T('cheapestFirst'));
  else if (state.sort === 'rated') bits.push(T('topFirst'));

  $('screen-pgs').innerHTML = `
    <div class="screenhead">
      <div>
        <div class="eyebrow">${TYPE_E[cl.type] || ''} ${cl.type}</div>
        <h2>${cl.n}</h2>
        <div class="col-sub">${cl.area} · ${filtered.length} PGs near you · within ${R_KM} km</div>
      </div>
      <button class="btn ghost sort-btn" data-act="open-sort" aria-label="Sort">${T('sortTitle')}</button>
    </div>
    <div class="filterbar"><div class="chips scroll">${filterChips()}</div></div>
    ${near.length ? buildAI(ai) : ''}
    ${featHtml}
    <p class="rescount">${bits.join(' · ')}</p>
    <div class="pg-list-shade"><div class="list">${listHtml}</div></div>`;
  renderTray();
}

function renderTray() {
  renderCompareBar();
}

/* ================= modal ================= */
function openModal(html) {
  $('modal-root').innerHTML = `<div class="backdrop" data-act="close-modal"></div><div class="sheet"><button class="closex" data-act="close-modal">✕</button>${html}</div>`;
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  $('modal-root').innerHTML = '';
  document.body.style.overflow = '';
}
function openSortSheet() {
  const labels = { near: T('sortNearLabel'), cheap: T('sortCheapLabel'), rated: T('sortRatedLabel') };
  openModal(`
    <div class="sort-sheet">
      <h3>${T('sortTitle')}</h3>
      <div class="sort-options">
        <button class="sort-option${state.sort === 'near' ? ' on' : ''}" data-act="set-sort" data-v="near">${labels.near}</button>
        <button class="sort-option${state.sort === 'cheap' ? ' on' : ''}" data-act="set-sort" data-v="cheap">${labels.cheap}</button>
        <button class="sort-option${state.sort === 'rated' ? ' on' : ''}" data-act="set-sort" data-v="rated">${labels.rated}</button>
      </div>
    </div>`);
}
function waText(p) {
  const extra = state.college ? T('waNear', { college: state.college.n }) : '';
  return T('waMsg', { n: p.n, a: p.a, c: p.c, extra });
}
const waLink = (p) => `https://wa.me/${p.ph ? '91' + p.ph : '919800000000'}?text=${encodeURIComponent(waText(p))}`;

function openPGModal(id) {
  const p = cache.get(id) || pgById(id);
  const km = cache.get(id) ? cache.get(id).km : null;
  const dep = roomPrice(p.p, 2);
  const inr = (n) => '₹' + (+n).toLocaleString('en-IN');
  const labels = [p.featured ? T('featLabel') : '', p.owner ? T('ownLabel') : ''].filter(Boolean).join(' · ');
  const depLine = p.dep ? `Deposit ₹${inr(p.dep.total)} (₹${inr(p.dep.refundable)} refundable)` : '';
  const availLine = p.avail ? `Available from ${p.avail}` : '';
  const foodLine = meals(p) ? `${p.f} included` : 'No mess — shared kitchen';
  openModal(`
    ${hasPics(p) ? picSlider(p) : `<div class="mcover" style="background: linear-gradient(135deg, #f2f2f2, #e8e8e8);">${PGE[p.id % PGE.length]}</div>`}
    ${labels ? `<div class="pill-row"><span class="pill ${p.featured ? 'pill-feat' : ''}">${p.featured ? T('featLabel') : ''}</span><span class="pill ${p.owner ? 'pill-owner' : ''}">${p.owner ? T('ownLabel') : ''}</span></div>` : ''}
    <h2>${p.n}</h2>
    <div class="meta-line">
      <span class="meta-chip">${p.a}</span>
      <span class="meta-chip">${km != null ? `${distIcon(km)} ${fmtKm(p.km)}` : ''}</span>
      <span class="meta-chip">${G_L[p.g]}</span>
      <span class="meta-chip rating-chip">⭐ ${p.r}</span>
    </div>
    <div class="detail-section">
      <div class="detail-head">About this PG</div>
      <ul class="detail-list">
        <li><span class="bubble">🏠</span> <strong>Location:</strong> ${p.a}, ${p.c}</li>
        <li><span class="bubble">👥</span> <strong>Gender:</strong> ${G_L[p.g]}</li>
        <li><span class="bubble">📏</span> <strong>Distance:</strong> ${km != null ? fmtKm(km) + ' from college' : 'Near college'}</li>
        ${depLine ? `<li><span class="bubble">💰</span> <strong>Deposit:</strong> ${depLine}</li>` : ''}
        ${availLine ? `<li><span class="bubble">📅</span> <strong>Availability:</strong> ${availLine}</li>` : ''}
        <li><span class="bubble">🍽️</span> <strong>Food:</strong> ${foodLine}</li>
        ${p.owner ? `<li><span class="bubble">🏘️</span> <strong>Owner listing:</strong> Direct owner — no broker</li>` : ''}
      </ul>
    </div>
    <div class="detail-section">
      <div class="detail-head">Monthly Rent</div>
      <ul class="detail-list">
        ${p.share === 2 ? `
        <li><span class="bubble">👥</span> <strong>2-sharing:</strong> <span class="price-big">${inr(p.p)}/mo</span></li>
        <li><span class="bubble">📅</span> <strong>Annual (12 mo):</strong> ₹${p.annual ? (p.annual / 100000).toFixed(2) : +((p.p * 12) / 100000).toFixed(2)} L</li>` : `
        <li><span class="bubble">👥</span> <strong>3-sharing:</strong> <span class="price-big">${fmtP(p.p)}/mo</span></li>
        <li><span class="bubble">👥</span> <strong>2-sharing:</strong> <span class="price-big">${fmtP(roomPrice(p.p, 1.35))}/mo</span></li>
        <li><span class="bubble">🛏️</span> <strong>Single:</strong> <span class="price-big">${fmtP(roomPrice(p.p, 1.9))}/mo</span></li>`}
      </ul>
    </div>
    <div class="detail-section">
      <div class="detail-head">Amenities</div>
      <div class="amgrid">${p.am.map((a) => `<span class="amenity-chip">${a}</span>`).join('')}</div>
    </div>
    <div class="detail-section">
      <div class="detail-head">House Rules</div>
      <ul class="detail-list">
        ${(p.rules || [
          'Curfew 11:30 PM (weekend chill)',
          'Visitors allowed till 7 PM',
          depLine || 'Deposit · 1 month notice',
          foodLine,
          availLine || ''
        ].filter(Boolean)).map((r) => `<li><span class="bubble">✓</span> ${r}</li>`).join('')}
      </ul>
    </div>
    <div class="macts">
      <a class="btn wa" href="${waLink(p)}" target="_blank" rel="noopener">${T('waBtn')}</a>
      <a class="btn primary" href="tel:+91${p.ph || '9800000000'}">${T('callBtn')}</a>
    </div>
    <p class="mnote">${p.owner ? T('ownNote') : T('demoNote')}</p>`);
}

function openCompare() {
  const ids = [...compare].slice(0, CMP_MAX);
  const pgs = ids.map((id) => cache.get(id) || pgById(id));
  const cols = pgs.length;
  const cell = (v, best) => `<div class="cc${best ? ' win' : ''}">${v}</div>`;
  const bestIdx = (vals) => vals.indexOf(Math.min(...vals));
  const two = (p) => (p.share ? p.p : roomPrice(p.p, 1.35)); /* 2-share equivalent */
  const inr = (n) => '₹' + (+n).toLocaleString('en-IN');
  const minP = bestIdx(pgs.map(two));
  const minK = bestIdx(pgs.map((p) => (p.km != null ? p.km : 99)));
  const maxR = pgs.map((p) => p.r).indexOf(Math.max(...pgs.map((p) => p.r)));
  const rows = [
    [T('rowArea'), pgs.map((p) => cell(p.a, false)).join('')],
    [T('row2s'), pgs.map((p, i) => cell(fmtP(two(p)), i === minP)).join('')],
    [T('row3s'), pgs.map((p) => cell(p.share ? '—' : fmtP(p.p), false)).join('')],
    [T('rowSingle'), pgs.map((p) => cell(p.share ? '—' : fmtP(roomPrice(p.p, 1.9)), false)).join('')],
    [T('rowDist'), pgs.map((p, i) => cell(p.km != null ? `${distIcon(p.km)} ${fmtKm(p.km)}` : '—', i === minK)).join('')],
    [T('rowRating'), pgs.map((p, i) => cell(`${p.r}`, i === maxR)).join('')],
    [T('rowGender'), pgs.map((p) => cell(`${G_E[p.g]} ${G_L[p.g]}`, false)).join('')],
    [T('rowFood'), pgs.map((p) => cell(meals(p) ? p.f : '—', false)).join('')],
    [T('rowDeposit'), pgs.map((p) => cell(p.dep ? inr(p.dep.total) : fmtP(roomPrice(p.p, 2)), false)).join('')],
    [T('rowExtras'), pgs.map((p) => cell(p.am.length + ' 🎁', false)).join('')]
  ];
  const gridCols = `grid-template-columns: 88px repeat(${cols}, minmax(88px, 1fr));`;
  openModal(`
    <h2 style="margin-bottom:2px">${T('faceoffTitle')}</h2>
    <p class="hint" style="margin:0">${T('faceoffHint')}</p>
    <div class="cmpgrid" style="${gridCols}">
      <span></span>
      ${pgs.map((p) => `<div class="ch"><span class="ce">${PGE[p.id % PGE.length]}</span>${p.n}<br /><a href="${waLink(p)}" target="_blank" rel="noopener">${T('enquire')}</a></div>`).join('')}
      ${rows.map((r) => `<span class="cl">${r[0]}</span>${r[1]}`).join('')}
    </div>`);
}

/* ================= compare sheet (overlay on same screen) ================= */

function getComparePGs() {
  return [...compare].map((id) => {
    const p = cache.get(id) || pgById(id);
    return compareUtils.extractPG(p);
  });
}

function openCompareSheet() {
  if (compare.size < 2) return;
  compareSheetLastFocus = document.activeElement;
  compareSheetOpen = true;
  compareSheetTab = 'summary';
  compareSheetPriority = 'budget';
  renderCompareSheet();
  const root = $('cmp-sheet-root');
  const backdrop = root.querySelector('.cmp-backdrop');
  const sheet = root.querySelector('.cmp-sheet');
  if (backdrop) backdrop.classList.add('show');
  if (sheet) sheet.classList.add('show');
  document.body.style.overflow = 'hidden';
  // Focus first tab after render
  setTimeout(() => {
    const firstTab = root.querySelector('[role="tab"]');
    if (firstTab) firstTab.focus();
  }, 50);
}

function closeCompareSheet() {
  compareSheetOpen = false;
  const root = $('cmp-sheet-root');
  const backdrop = root.querySelector('.cmp-backdrop');
  const sheet = root.querySelector('.cmp-sheet');
  if (backdrop) backdrop.classList.remove('show');
  if (sheet) sheet.classList.remove('show');
  document.body.style.overflow = '';
  // Clear DOM after transition so re-renders don't bring the sheet back
  setTimeout(() => {
    if (!compareSheetOpen) root.innerHTML = '';
    try { if (compareSheetLastFocus) compareSheetLastFocus.focus(); } catch (e) {}
    compareSheetLastFocus = null;
  }, 400);
}

function toggleCompareSheetTab(tab) {
  compareSheetTab = tab;
  renderCompareSheet();
}

function toggleCompareSheetPriority(priority) {
  compareSheetPriority = priority;
  renderCompareSheet();
}

function toggleCompareSheetShowDiff() {
  compareSheetShowDiff = !compareSheetShowDiff;
  renderCompareSheet();
}

function updateCompareSheetImportance(metric, value) {
  compareSheetImportance[metric] = value;
  renderCompareSheet();
}

function removeFromSheet(id) {
  compare.delete(id);
  renderCompareBar();
  updateCompareButtons();
  if (compare.size < 2) {
    closeCompareSheet();
    return;
  }
  renderCompareSheet();
}

function renderCompareSheet() {
  const pgs = getComparePGs();
  const winners = compareUtils.categoryWinners(pgs);
  const best = compareUtils.bestMatch(pgs, compareSheetPriority)[0];
  const scores = compareUtils.metricScores(pgs);
  const weighted = compareUtils.weightedTotal(pgs, compareSheetImportance);
  const topPick = weighted[0];

  const pgHeaders = pgs.map((pg) => `
    <div class="cmp-sheet-pg">
      ${pg.photo ? `<img src="${pg.photo}" alt="${pg.name}" class="cmp-sheet-pg-photo">` : `<div class="cmp-sheet-pg-initials">${pg.initials}</div>`}
      <div class="cmp-sheet-pg-name">${pg.name}</div>
      <button class="cmp-sheet-pg-remove" data-act="uncmp-sheet" data-id="${pg.id}" aria-label="Remove ${pg.name} from comparison">✕</button>
    </div>`).join('');

  const waButtons = pgs.map((pg) => {
    const p = cache.get(pg.id) || pgById(pg.id);
    return `<a href="${waLink(p)}" target="_blank" rel="noopener" class="cmp-wa-btn" aria-label="WhatsApp ${pg.name}">${T('waBtn')} ${pg.name}</a>`;
  }).join('');

  const tabs = ['summary', 'table', 'scores'].map((t) => {
    const active = compareSheetTab === t;
    const labels = { summary: 'Summary', table: 'Table', scores: 'Scores' };
    return `<button role="tab" aria-selected="${active}" data-act="cmp-tab" data-tab="${t}" class="cmp-tab${active ? ' cmp-tab-active' : ''}">${labels[t]}</button>`;
  }).join('');

  let tabContent = '';
  if (compareSheetTab === 'summary') tabContent = renderSummaryView(pgs, winners, best);
  if (compareSheetTab === 'table') tabContent = renderTableView(pgs, winners);
  if (compareSheetTab === 'scores') tabContent = renderScoresView(pgs, scores, weighted, topPick);

  const root = $('cmp-sheet-root');
  const showCls = compareSheetOpen ? 'show' : '';
  root.innerHTML = `
    <div class="cmp-backdrop ${showCls}" data-act="close-compare-sheet"></div>
    <div class="cmp-sheet ${showCls}" role="dialog" aria-modal="true" aria-labelledby="cmp-sheet-title">
      <div class="cmp-sheet-header">
        <div class="cmp-drag-handle" role="separator" aria-label="Drag handle"></div>
        <h2 id="cmp-sheet-title">Compare PGs</h2>
        <button class="cmp-close" data-act="close-compare-sheet" aria-label="Close compare sheet">✕</button>
      </div>
      <div class="cmp-sheet-pg-headers">${pgHeaders}</div>
      <div class="cmp-sheet-tabs" role="tablist" aria-label="Compare views">${tabs}</div>
      <div class="cmp-sheet-scroll" id="cmp-sheet-scroll">${tabContent}</div>
      <div class="cmp-sheet-whatsapp-bar">${waButtons}</div>
    </div>`;

  // Initialize sliders in scores view
  if (compareSheetTab === 'scores') {
    setTimeout(() => {
      ['price', 'distance', 'rating', 'amenities'].forEach((m) => {
        const el = document.getElementById(`cmp-slider-${m}`);
        if (el) {
          el.value = compareSheetImportance[m];
          el.addEventListener('input', (e) => updateCompareSheetImportance(m, +e.target.value));
        }
      });
    }, 0);
  }

  // Animate score bars when scores tab opens
  if (compareSheetTab === 'scores') {
    setTimeout(() => {
      document.querySelectorAll('.cmp-score-bar-fill').forEach((el) => {
        const w = el.dataset.w;
        el.style.transform = `scaleX(${w})`;
      });
    }, 50);
  }
}

function renderSummaryView(pgs, winners, best) {
  const priorityLabels = { budget: 'Budget', distance: 'Distance', comfort: 'Comfort', food: 'Food' };
  const priorityChips = ['budget', 'distance', 'comfort', 'food'].map((p) => {
    const active = compareSheetPriority === p;
    return `<button class="cmp-priority-chip${active ? ' cmp-priority-chip-active' : ''}" data-act="cmp-priority" data-priority="${p}">${priorityLabels[p]}</button>`;
  }).join('');

  // Build explanation line
  let why = '';
  if (best) {
    const p = pgs.find((x) => x.id === best.id);
    if (compareSheetPriority === 'budget') {
      const priceInr = '₹' + (+p.price).toLocaleString('en-IN');
      const dist = p.distance != null ? ` and ${p.distance < 1 ? Math.round(p.distance * 1000) + 'm' : p.distance.toFixed(1) + 'km'} away` : '';
      why = `Cheapest at ${priceInr}${dist}.`;
    } else if (compareSheetPriority === 'distance') {
      const dist = p.distance != null ? (p.distance < 1 ? Math.round(p.distance * 1000) + 'm' : p.distance.toFixed(1) + 'km') : 'nearby';
      why = `Closest at ${dist}.`;
    } else if (compareSheetPriority === 'comfort') {
      why = `Best amenities and comfort rating.`;
    } else {
      why = `Great food and amenities.`;
    }
  }

  const verdicts = [
    { key: 'price', label: 'Cheapest', value: winners.price && winners.price.length ? winners.price.join(' & ') : '—' },
    { key: 'distance', label: 'Closest', value: winners.distance && winners.distance.length ? winners.distance.join(' & ') : '—' },
    { key: 'rating', label: 'Best rated', value: winners.rating && winners.rating.length ? winners.rating.join(' & ') : '—' },
    { key: 'amenities', label: 'Most amenities', value: winners.amenities && winners.amenities.length ? winners.amenities.join(' & ') : '—' },
  ];

  const verdictHtml = verdicts.map((v) => `
    <div class="cmp-verdict-card">
      <div class="cmp-verdict-label">${v.label}</div>
      <div class="cmp-verdict-value">${v.value}</div>
    </div>`).join('');

  return `
    <div class="cmp-summary">
      <div class="cmp-priority-row">
        <span class="cmp-priority-title">Priority</span>
        <div class="cmp-priority-chips">${priorityChips}</div>
      </div>
      <div class="cmp-hero-card">
        <div class="cmp-hero-badge">Best match for you</div>
        <div class="cmp-hero-name">${best ? best.name : '—'}</div>
        <div class="cmp-hero-why">${why}</div>
      </div>
      <div class="cmp-verdicts">${verdictHtml}</div>
    </div>`;
}

function renderTableView(pgs, winners) {
  const bestPrice = winners.price && winners.price.length ? winners.price : [];
  const bestDist = winners.distance && winners.distance.length ? winners.distance : [];
  const bestRating = winners.rating && winners.rating.length ? winners.rating : [];
  const bestAmenities = winners.amenities && winners.amenities.length ? winners.amenities : [];

  const inr = (n) => '₹' + (+n).toLocaleString('en-IN');

  const rows = [];
  // Section: Cost
  rows.push({ type: 'section', label: 'Cost' });
  rows.push({ type: 'data', label: 'Price per month', cells: pgs.map((p) => ({ value: p.price != null ? inr(p.price) : '—', best: bestPrice.includes(p.name) })) });
  rows.push({ type: 'data', label: 'Sharing options', cells: pgs.map((p) => ({ value: '2/3-share', best: false })) });
  rows.push({ type: 'data', label: 'Deposit', cells: pgs.map((p) => ({ value: p.deposit != null ? inr(p.deposit) : '—', best: false })) });

  // Section: Location
  rows.push({ type: 'section', label: 'Location' });
  rows.push({ type: 'data', label: 'Distance & walk time', cells: pgs.map((p) => {
    let v = '—';
    if (p.distance != null) {
      const dist = p.distance < 1 ? Math.round(p.distance * 1000) + 'm' : p.distance.toFixed(1) + 'km';
      const min = Math.max(1, Math.round(p.distance * 12));
      v = `${dist} · ${min} min walk`;
    }
    return { value: v, best: bestDist.includes(p.name) };
  })});

  // Section: Facilities
  rows.push({ type: 'section', label: 'Facilities' });
  rows.push({ type: 'data', label: 'Rating', cells: pgs.map((p) => ({ value: p.rating != null ? '⭐ ' + p.rating : '—', best: bestRating.includes(p.name) })) });
  rows.push({ type: 'data', label: 'Gender', cells: pgs.map((p) => ({ value: p.gender === 'boys' ? 'Boys' : p.gender === 'girls' ? 'Girls' : 'Co-ed', best: false })) });
  rows.push({ type: 'data', label: 'Food', cells: pgs.map((p) => ({ value: p.food || '—', best: false })) });
  rows.push({ type: 'data', label: 'Amenities', cells: pgs.map((p) => ({ value: p.amenities != null ? p.amenities + ' 🎁' : '—', best: bestAmenities.includes(p.name) })) });

  const showDiff = compareSheetShowDiff ?
    `<button class="cmp-show-diff cmp-show-diff-active" data-act="cmp-show-diff">Show differences only ✓</button>` :
    `<button class="cmp-show-diff" data-act="cmp-show-diff">Show differences only</button>`;

  const headerCells = pgs.map((pg) => `
    <th>
      ${pg.photo ? `<img src="${pg.photo}" alt="${pg.name}" class="cmp-table-pg-photo">` : `<div class="cmp-table-pg-initials">${pg.initials}</div>`}
      <span>${pg.name}</span>
    </th>`).join('');

  const bodyRows = rows.map((row) => {
    if (row.type === 'section') {
      return `<tr class="cmp-table-section"><td colspan="${pgs.length + 1}">${row.label}</td></tr>`;
    }
    const showRow = !compareSheetShowDiff || row.cells.some((c, i) => {
      const vals = row.cells.map((c2) => c2.value);
      return new Set(vals).size > 1;
    });
    if (!showRow) return '';
    const cellsHtml = row.cells.map((c, i) => `
      <td class="${c.best ? 'cmp-table-best' : ''}">
        ${c.value}
        ${c.best ? '<span class="cmp-table-best-badge">Best</span>' : ''}
      </td>`).join('');
    return `<tr><th class="cmp-table-label">${row.label}</th>${cellsHtml}</tr>`;
  }).join('');

  return `
    <div class="cmp-table-wrap">
      ${showDiff}
      <table class="cmp-table">
        <thead><tr><th></th>${headerCells}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
    </div>`;
}

function renderScoresView(pgs, scores, weighted, topPick) {
  const metricLabels = { price: 'Price', distance: 'Distance', rating: 'Rating', amenities: 'Amenities' };
  const metricColors = { price: '#f97316', distance: '#10b981', rating: '#3b82f6', amenities: '#8b5cf6' };

  const barHtml = scores.map((pg) => {
    const bars = ['price', 'distance', 'rating', 'amenities'].map((m) => {
      const s = pg.breakdown[m];
      const w = s != null ? s / 10 : 0;
      const color = metricColors[m];
      return `
        <div class="cmp-score-row">
          <span class="cmp-score-metric">${metricLabels[m]}</span>
          <div class="cmp-score-bar-track">
            <div class="cmp-score-bar-fill" style="background: ${color}; transform: scaleX(0);" data-w="${w}"></div>
          </div>
          <span class="cmp-score-value">${s != null ? s.toFixed(1) : '—'}</span>
        </div>`;
    }).join('');
    return `
      <div class="cmp-score-card">
        <div class="cmp-score-card-header" style="border-left: 4px solid ${metricColors.price}">
          ${pg.name}
        </div>
        ${bars}
      </div>`;
  }).join('');

  const sliders = ['price', 'distance', 'rating', 'amenities'].map((m) => `
    <div class="cmp-slider-row">
      <span class="cmp-slider-label">${metricLabels[m]}</span>
      <input type="range" id="cmp-slider-${m}" min="0" max="10" value="${compareSheetImportance[m]}" class="cmp-slider" />
      <span class="cmp-slider-value">${compareSheetImportance[m]}</span>
    </div>`).join('');

  return `
    <div class="cmp-scores">
      <div class="cmp-score-grid">${barHtml}</div>
      <div class="cmp-caring">
        <div class="cmp-caring-title">How much do you care?</div>
        ${sliders}
      </div>
      <div class="cmp-totals">
        ${weighted.map((w) => {
          const isTop = w.id === topPick.id;
          return `
            <div class="cmp-total-row${isTop ? ' cmp-total-top' : ''}">
              <span class="cmp-total-name">${w.name}${isTop ? ' 🏆' : ''}</span>
              <span class="cmp-total-score">${w.total.toFixed(1)} / 10</span>
            </div>`;
        }).join('')}
      </div>
    </div>`;
}

/* ================= actions ================= */
function waOpen(id) {
  const p = cache.get(id) || pgById(id);
  window.open(waLink(p), '_blank');
}
function toggleSave(id) {
  const heart = document.querySelector(`.mediaheart[data-id="${id}"]`);
  if (saved.has(id)) { saved.delete(id); toast(T('unsavedToast'), 1500); if (heart) heart.classList.remove('pop'); }
  else { saved.add(id); toast(T('savedToast'), 1500); if (heart) { heart.classList.add('pop'); setTimeout(() => heart.classList.remove('pop'), 300); } }
  try { localStorage.setItem('cpg-saves', JSON.stringify([...saved])); } catch (e) {}
  renderPGs();
}
function toggleCompare(id) {
  const wasAdding = !compare.has(id) && compare.size < CMP_MAX;
  if (compare.has(id)) { compare.delete(id); }
  else if (compare.size >= CMP_MAX) return toast(T('cmpLimit'));
  else { compare.add(id); toast(T('cmpAdded')); }
  renderCompareBar();
  updateCompareButtons();
  /* Pop-out pulse when a PG is added to compare */
  if (wasAdding) {
    const tray = $('cmp-tray');
    tray.classList.add('cmp-pulse');
    setTimeout(() => tray.classList.remove('cmp-pulse'), 500);
  }
}

/* Update the compare button on each card without re-rendering the whole list. */
function updateCompareButtons() {
  document.querySelectorAll('.cmp-btn').forEach((btn) => {
    const id = +btn.dataset.id;
    const inCmp = compare.has(id);
    btn.classList.toggle('on', inCmp);
    btn.textContent = inCmp ? T('cmpAdded') : T('compareBtn');
  });
}

/* Render the floating compare bar (replaces old tray + inline bar). */
function renderCompareBar() {
  const tray = $('cmp-tray');
  if (!compare.size) {
    tray.classList.remove('show');
    return;
  }
  const items = [...compare].map((id) => {
    const p = cache.get(id) || pgById(id);
    const initials = p.n.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    const photo = p.pics && p.pics.length ? p.pics[0] : null;
    return `
      <span class="cmp-tchip" data-act="uncmp-bar" data-id="${id}">
        ${photo ? `<img src="${photo}" alt="${p.n}" class="cmp-tchip-photo">` : `<span class="cmp-tchip-initials">${initials}</span>`}
        <span class="cmp-tchip-label">${p.n}</span>
        <span class="cmp-tchip-remove" data-act="uncmp-bar" data-id="${id}">✕</span>
      </span>`;
  }).join('');
  const disabled = compare.size < 2;
  tray.innerHTML = `
    <div class="cmp-tray-inner">
      <div class="cmp-tchip-list">${items}</div>
      <div class="cmp-tray-info">
        <span class="cmp-tray-count">${compare.size} selected</span>
        ${disabled ? '<span class="cmp-tray-helper">Pick 1 more to compare</span>' : ''}
      </div>
      <div class="cmp-tray-actions">
        <a href="#" class="cmp-tray-clear" data-act="clearcmp">${T('clearBtn')}</a>
        <button class="btn primary cmp-tray-compare" data-act="docmp" ${disabled ? 'disabled' : ''}>
          ${T('cmpFaceoff')} →
        </button>
      </div>
    </div>`;
  tray.classList.add('show');
}

/* ================= city search ================= */
function sug(q) {
  const box = $('city-sug');
  q = q.trim().toLowerCase();
  if (!q) { box.classList.add('hidden'); return; }
  const hits = DATA.cities.filter((c) => c.name.toLowerCase().includes(q));
  if (!hits.length) box.innerHTML = `<button disabled style="opacity:.6">${T('sugEmpty')}</button>`;
  else box.innerHTML = hits
    .map((c) => `<button data-act="pick-city" data-city="${c.name}">${c.e} ${c.name}<span class="st">${T('collegesCount', { n: c.colleges.length })}</span></button>`)
    .join('');
  box.classList.remove('hidden');
}
function cityGo() {
  const q = $('city-input').value.trim().toLowerCase();
  if (!q) return toast(T('typeCityT'));
  const hit = DATA.cities.find((c) => c.name.toLowerCase().startsWith(q)) || DATA.cities.find((c) => c.name.toLowerCase().includes(q));
  if (hit) { $('city-input').value = ''; $('city-sug').classList.add('hidden'); pickCity(hit.name); }
  else toast(T('cityNotFoundT'));
}

/* ================= events ================= */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el && el.tagName === 'BUTTON' && el.disabled) return;

  if (!e.target.closest('.searchbox') && $('city-sug')) $('city-sug').classList.add('hidden');
  if (!el) return;

  haptic(); /* DNA #1 — har interaction pe tactile feedback */
  const act = el.dataset.act;
  switch (act) {
    case 'set-lang': {
      const first = state.screen === 'lang';
      setLang(el.dataset.lang);
      if (first) { try { history.replaceState(snap(), ''); } catch (er) {}; state.screen = auth ? 'home' : 'login'; render(state.screen); }
      else { toast(T('langChangeT')); render(state.screen); }
      break;
    }
    case 'pick-city': pickCity(el.dataset.city); break;
    case 'pick-college': pickCollege(+el.dataset.i); break;
    case 'loc': useLocation(); break;
    case 'near-college': {
      const c = getCity(el.dataset.city);
      state.city = c;
      state.college = c.colleges[+el.dataset.i];
      compare.clear();
      go('pgs');
      break;
    }
    case 'go-home': go('home'); break;
    case 'go-settings': go('settings'); break;
    case 'go-back': go(state.city ? 'colleges' : 'home'); break;
    case 'go-colleges': state.city ? go('colleges') : toast(T('pickCityT')); break;
    case 'go-pgs': state.college ? go('pgs') : toast(T('pickCollegeT')); break;
    case 'search-go': cityGo(); break;
    case 'open-pg': openPGModal(+el.dataset.id); break;
    case 'close-modal': closeModal(); break;
    case 'wa': waOpen(+el.dataset.id); break;
    case 'save': toggleSave(+el.dataset.id); break;
    case 'cmp': toggleCompare(+el.dataset.id); break;
    case 'uncmp': compare.delete(+el.dataset.id); renderPGs(); renderHome(); break;
    case 'uncmp-home': compare.delete(+el.dataset.id); renderHome(); break;
    case 'toggle-compare-home': toggleCompare(+el.dataset.id); renderHome(); break;
    case 'clearcmp': compare.clear(); renderPGs(); renderHome(); toast(T('cmpClearT')); break;
    case 'docmp': if (compare.size >= 2) openCompareSheet(); break;
    case 'close-compare-sheet': closeCompareSheet(); break;
    case 'uncmp-sheet': removeFromSheet(+el.dataset.id); break;
    case 'uncmp-bar': compare.delete(+el.dataset.id); renderCompareBar(); updateCompareButtons(); break;
    case 'cmp-tab': toggleCompareSheetTab(el.dataset.tab); break;
    case 'cmp-priority': toggleCompareSheetPriority(el.dataset.priority); break;
    case 'cmp-show-diff': toggleCompareSheetShowDiff(); break;
    case 'resetflt': state.filters = { g: 'any', p: 0, food: false }; state.sort = 'near'; renderPGs(); break;
    case 'set-ai': {
      try { localStorage.setItem('cpg-gender', el.dataset.g); } catch (er) {}
      toast(T('aiSetT'));
      state.screen === 'settings' ? render('settings') : renderPGs();
      break;
    }
    case 'ai-ask': { try { localStorage.removeItem('cpg-gender'); } catch (er) {} renderPGs(); break; }
    case 'login-send': sendOtp(); break;
    case 'login-verify': verifyOtp(); break;
    case 'login-resend': requestOtp(loginPhone); break;
    case 'login-change': clearInterval(resTimer); loginStep = 'phone'; devOtp = ''; render('login'); break;
    case 'logout':
      try { localStorage.removeItem('cpg-auth'); } catch (er) {}
      auth = null;
      compare.clear();
      state.screen = 'login';
      render('login');
      scrollTop();
      break;
    case 'flt': {
      const k = el.dataset.k, v = el.dataset.v;
      if (k === 'food') state.filters.food = !state.filters.food;
      else if (k === 'p') state.filters.p = +v;
      else state.filters.g = v;
      renderPGs();
      break;
    }
    case 'open-sort': openSortSheet(); break;
    case 'set-sort': state.sort = el.dataset.v; closeModal(); renderPGs(); break;
    case 'chatbot-quick': handleChatInput(el.dataset.chat.split(':')[1]); break;
    case 'chatbot-toggle': toggleChatbot(); break;
    case 'chatbot-close': closeChatbot(); break;
    case 'chatbot-send': handleChatSend(); break;
  }
});

/* city-input dynamically re-render hota hai — delegation use karo */
document.addEventListener('input', (e) => {
  if (e.target.id === 'city-input') sug(e.target.value);
  else if (e.target.id === 'login-ph') e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
  else if (e.target.classList && e.target.classList.contains('otpbox')) {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 1);
    if (e.target.value) {
      const next = document.querySelector(`.otpbox[data-i="${+e.target.dataset.i + 1}"]`);
      if (next) next.focus();
      if ([...document.querySelectorAll('.otpbox')].every((b) => b.value)) verifyOtp();
    }
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target && e.target.id === 'city-input') cityGo();
  if (e.key === 'Enter' && e.target && e.target.id === 'login-ph') sendOtp();
  if (e.key === 'Enter' && e.target && e.target.id === 'chatbot-input') handleChatSend();
  if (e.key === 'Escape') { closeModal(); closeChatbot(); closeCompareSheet(); }
  if (e.key === 'Backspace' && e.target && e.target.classList && e.target.classList.contains('otpbox') && !e.target.value) {
    const prev = document.querySelector(`.otpbox[data-i="${+e.target.dataset.i - 1}"]`);
    if (prev) prev.focus();
  }
  if (e.key === 'Escape') closeModal(); closeCompareSheet();
});

window.addEventListener('popstate', (e) => { closeModal(); closeCompareSheet(); applySnap(e.state); });
window.addEventListener('resize', syncTopbar);
window.addEventListener('scroll', () => {
  const fb = document.querySelector('.filterbar');
  if (fb) fb.classList.toggle('scrolled', window.scrollY > 10);
});
try { document.fonts.ready.then(syncTopbar); } catch (e) {}

/* ================= compare sheet swipe-to-close ================= */
let cmpSheetTouchY = 0;
const cmpSheetEl = () => document.querySelector('.cmp-sheet');
document.addEventListener('touchstart', (e) => {
  if (!compareSheetOpen) return;
  const sheet = cmpSheetEl();
  if (!sheet || !e.target.closest('.cmp-sheet-scroll')) return;
  cmpSheetTouchY = e.touches[0].clientY;
}, { passive: true });
document.addEventListener('touchmove', (e) => {
  if (!compareSheetOpen || !cmpSheetTouchY) return;
  const sheet = cmpSheetEl();
  if (!sheet) return;
  const dy = e.touches[0].clientY - cmpSheetTouchY;
  if (dy > 0) sheet.style.transform = `translateY(${Math.min(dy, 100)}px)`;
}, { passive: true });
document.addEventListener('touchend', (e) => {
  if (!compareSheetOpen || !cmpSheetTouchY) return;
  const sheet = cmpSheetEl();
  if (!sheet) return;
  const dy = e.changedTouches[0].clientY - cmpSheetTouchY;
  cmpSheetTouchY = 0;
  sheet.style.transform = '';
  if (dy > 100) closeCompareSheet();
}, { passive: true });

/* ================= AI Chatbot — PG Dost ================= */
let chatOpen = false;
let chatStep = 'greeting'; // greeting -> city -> budget -> gender -> food -> share -> done
const chatPrefs = { city: null, budget: null, gender: 'any', food: false, share: 'any' };
const chatMsgs = []; // {role: 'bot'|'user', text, html}

const CHAT_STEPS = {
  city: 'Kaunsa city mein dhundna hai? 🏙️ (Mumbai, Pune, Delhi, Bengaluru, Hyderabad, Kota)',
  budget: 'Budget mahine mein kitna hai? ₹ (jaise 8000, 12000, 15000)',
  gender: 'Kaun ke liye PG chahiye? 👥 (Boys / Girls / Co-ed)',
  food: 'Khana chahiye? 🍛 (Veg / Mess / Nahi)',
  share: 'Kitne log saath rehoge? 🛏️ (2-sharing / 3-sharing / Single)'
};

function toggleChatbot() {
  chatOpen = !chatOpen;
  const panel = $('chatbot-panel');
  const btn = $('chatbot-toggle');
  panel.classList.toggle('show', chatOpen);
  btn.setAttribute('data-open', chatOpen ? '1' : '0');
  btn.textContent = chatOpen ? '✕' : '🤖';
  if (chatOpen && chatMsgs.length === 0) startChat();
}

function closeChatbot() {
  chatOpen = false;
  $('chatbot-panel').classList.remove('show');
  $('chatbot-toggle').setAttribute('data-open', '0');
  $('chatbot-toggle').textContent = '🤖';
}

function startChat() {
  streamChatFromApi('__init__', [], 'greeting', {});
}

function askStep(step) {
  chatStep = step;
  const q = CHAT_STEPS[step];
  if (step === 'done') {
    addBotMsg('Perfect! ✅ Main tumhari preferences ke hisaab se filters laga raha hoon...');
    setTimeout(applyChatPrefs, 900);
    return;
  }
  if (q) addBotMsg(q);
}

function addBotMsg(html) {
  chatMsgs.push({ role: 'bot', html });
  renderChat();
  scrollChat();
}

function addUserMsg(text) {
  chatMsgs.push({ role: 'user', text });
  renderChat();
  scrollChat();
}

function renderChat() {
  const box = $('chatbot-messages');
  box.innerHTML = chatMsgs.map((m) => `
    <div class="chat-msg ${m.role}">
      <div class="chat-bubble">${m.role === 'bot' ? m.html : escapeHtml(m.text)}</div>
    </div>
  `).join('');
  const qbox = $('chatbot-quick');
  qbox.innerHTML = quickReplies();
}

function quickReplies() {
  if (chatStep === 'city') {
    return ['Mumbai', 'Pune', 'Delhi', 'Bengaluru', 'Hyderabad', 'Kota'].map((c) =>
      `<button class="quick" data-act="chatbot-quick" data-chat="city:${c}">${c}</button>`).join('');
  }
  if (chatStep === 'gender') return ['Boys', 'Girls', 'Co-ed'].map((g) =>
    `<button class="quick" data-act="chatbot-quick" data-chat="gender:${g.toLowerCase()}">${g}</button>`).join('');
  if (chatStep === 'food') return ['Veg', 'Mess', 'Nahi'].map((f) =>
    `<button class="quick" data-act="chatbot-quick" data-chat="food:${f}">${f}</button>`).join('');
  if (chatStep === 'share') return ['2-sharing', '3-sharing', 'Single'].map((s) =>
    `<button class="quick" data-act="chatbot-quick" data-chat="share:${s}">${s}</button>`).join('');
  return '';
}

function escapeHtml(t) {
  return String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function scrollChat() {
  const box = $('chatbot-messages');
  try { box.scrollTop = box.scrollHeight; } catch (e) {}
}

function handleChatInput(text) {
  addUserMsg(text);
  const t = text.trim();
  let nextStep = chatStep;

  /* ---- client-side preference parsing (so we can filter PGs later) ---- */
  if (chatStep === 'greeting' || chatStep === 'city') {
    if (t === '__init__') {
      nextStep = 'city';
    } else {
      const hit = DATA.cities.find((c) => c.name.toLowerCase() === t.toLowerCase())
          || DATA.cities.find((c) => c.name.toLowerCase().includes(t.toLowerCase()));
      if (hit) { chatPrefs.city = hit.name; nextStep = 'budget'; }
      else { nextStep = 'city'; } /* stay on city, AI will ask again */
    }
  } else if (chatStep === 'budget') {
    const b = parseInt(t.replace(/[^0-9]/g, ''), 10);
    if (b && b >= 2000) { chatPrefs.budget = b; nextStep = 'gender'; }
  } else if (chatStep === 'gender') {
    const g = t.toLowerCase();
    if (['boys', 'girls', 'coed'].includes(g)) { chatPrefs.gender = g; nextStep = 'food'; }
  } else if (chatStep === 'food') {
    const f = t.toLowerCase();
    if (f.includes('nahi') || f.includes('no')) { chatPrefs.food = false; nextStep = 'share'; }
    else if (f.includes('veg') || f.includes('mess') || f.includes('haan') || f.includes('yes')) { chatPrefs.food = true; nextStep = 'share'; }
  } else if (chatStep === 'share') {
    const s = t.toLowerCase();
    if (s.includes('2')) { chatPrefs.share = '2'; nextStep = 'done'; }
    else if (s.includes('3')) { chatPrefs.share = '3'; nextStep = 'done'; }
    else if (s.includes('sing') || s === '1') { chatPrefs.share = '1'; nextStep = 'done'; }
  }

  /* all preferences collected → filter PGs */
  if (nextStep === 'done') {
    chatStep = 'done';
    applyChatPrefs();
    return;
  }

  chatStep = nextStep;
  const history = chatMsgs.map((m) => ({ role: m.role, content: m.html || m.text || '' }));
  streamChatFromApi(text, history, chatStep, chatPrefs);
}

/* ---- stream NVIDIA AI response (SSE) into the chat bubble ---- */
async function streamChatFromApi(userText, history, step, prefs) {
  chatMsgs.push({ role: 'bot', html: '<span style="opacity:0.7">typing…</span>' });
  renderChat();
  scrollChat();

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userText, history, step, prefs })
    });

    const ct = res.headers.get('content-type') || '';

    /* server returned plain JSON (no API key → rule-based fallback) */
    if (ct.includes('application/json')) {
      const j = await res.json();
      chatMsgs[chatMsgs.length - 1].html = j.reply || ruleBasedChatFallback(userText);
      renderChat();
      scrollChat();
      return;
    }

    if (!res.ok || !res.body) throw new Error('stream failed');

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let aiText = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const payload = line.slice(6).trim();
          if (payload === '[DONE]') continue;
          try {
            const j = JSON.parse(payload);
            const delta = j.choices?.[0]?.delta?.content;
            if (delta) {
              aiText += delta;
              chatMsgs[chatMsgs.length - 1].html = escapeHtml(aiText).replace(/\n/g, '<br>');
              renderChat();
              scrollChat();
            }
          } catch (e) {}
        }
      }
    }

    if (!aiText) {
      chatMsgs[chatMsgs.length - 1].html = ruleBasedChatFallback(userText);
    }
    renderChat();
    scrollChat();
  } catch (e) {
    chatMsgs[chatMsgs.length - 1].html = ruleBasedChatFallback(userText);
    renderChat();
    scrollChat();
  }
}

/* client-side rule-based fallback when AI is unavailable */
function ruleBasedChatFallback(text) {
  const m = text.toLowerCase();
  if (m === '__init__' || m.includes('hi') || m.includes('hello') || m.includes('namaste')) {
    return 'Namaste! 👋 Main PG Dost hoon. College ke paas best PG dhundne mein madad karunga. Pehle batao — kaunsa city? 🏙️';
  }
  if (m.includes('mumbai') || m.includes('pune') || m.includes('delhi') || m.includes('bengaluru') || m.includes('hyderabad') || m.includes('kota')) {
    return 'City note kar liya ✅ Ab budget batado — mahine mein kitna ₹? 💸';
  }
  if (m.includes('budget') || /₹/.test(m) || /\d{4,}/.test(m)) {
    return 'Budget set ✅ Kaun ke liye PG hai — Boys, Girls ya Co-ed? 👥';
  }
  if (m.includes('boy') || m.includes('girl') || m.includes('co-ed')) {
    return 'Gender set ✅ Khana chahiye? Veg / Mess / Nahi 🍛';
  }
  if (m.includes('veg') || m.includes('mess') || m.includes('nahi') || m.includes('no')) {
    return 'Food preference set ✅ Kitne log saath rehoge — 2-sharing, 3-sharing ya Single? 🛏️';
  }
  if (m.includes('2') || m.includes('3') || m.includes('single') || m.includes('sing')) {
    return 'Perfect! ✅ Main filters laga raha hoon, ek second…';
  }
  return 'Samajh nahi aaya 🙏 — city, budget, gender, food ya sharing mein se koi ek batao. Main step-by-step madad karunga 🤖';
}

function applyChatPrefs() {
  const bits = [];
  // apply city first (may navigate to colleges)
  if (chatPrefs.city) {
    const hit = DATA.cities.find((c) => c.name === chatPrefs.city);
    if (hit) {
      pickCity(hit.name);
      bits.push(`City: ${hit.name}`);
    }
  }
  // apply remaining filters (pickCity doesn't reset filters)
  if (chatPrefs.budget) { state.filters.p = chatPrefs.budget; bits.push(`Budget ₹${chatPrefs.budget}/mo`); }
  if (chatPrefs.gender !== 'any') { state.filters.g = chatPrefs.gender; bits.push(`Gender: ${chatPrefs.gender}`); }
  if (chatPrefs.food) { state.filters.food = true; bits.push('Food: haan'); }
  state.sort = 'near';

  setTimeout(() => {
    closeChatbot();
    // if we're not already on pgs screen and city is set, go to colleges so user picks college
    if (state.city && state.screen === 'colleges') {
      go('colleges');
    } else if (state.city && state.college) {
      go('pgs');
    }
    toast('Filters set! · ' + bits.join(' • ') + ' — ab apna college chuno 👇');
  }, 500);
}

function handleChatSend() {
  const el = $('chatbot-input');
  const text = el.value.trim();
  if (!text) return;
  el.value = '';
  handleChatInput(text);
}

/* ================= init ================= */
applyChrome();
state.screen = 'pgs';
render(state.screen);
try { history.replaceState(snap(), ''); } catch (e) {}
