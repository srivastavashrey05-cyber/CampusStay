// CompareStay — demo dataset (beta). Real listings jaldi aayenge 🚀
// PG: n=name, a=area, c=city, lat/lng, p=3-share rent/month, g=gender, r=rating, f=food, am=amenities
const PG_DATA = {
  cities: [
    {
      name: 'Mumbai', e: '🌊', tag: 'Maximum city, maximum vibe',
      colleges: [
        { n: 'IIT Bombay', type: 'University', area: 'Powai', lat: 19.1335, lng: 72.9156 },
        { n: 'VJTI', type: 'Engineering', area: 'Matunga East', lat: 19.0352, lng: 72.8565 },
        { n: "St. Xavier's College", type: 'Arts & Science', area: 'Fort', lat: 18.9341, lng: 72.8344 },
        { n: 'NMIMS', type: 'Business', area: 'Vile Parle West', lat: 19.1073, lng: 72.8367 },
        { n: 'Mithibai College', type: 'Arts & Science', area: 'Vile Parle West', lat: 19.1009, lng: 72.8477 },
        { n: 'DJ Sanghvi College', type: 'Engineering', area: 'Vile Parle West', lat: 19.1010, lng: 72.8560 },
        { n: 'KJ Somaiya', type: 'University', area: 'Vidyavihar', lat: 19.0675, lng: 72.8696 },
        { n: 'KEM Hospital (Medical)', type: 'Medical', area: 'Parel', lat: 19.0012, lng: 72.8427 }
      ]
    },
    {
      name: 'Pune', e: '☕', tag: 'Padhai + chai, perfect combo',
      colleges: [
        { n: 'COEP Tech University', type: 'Engineering', area: 'Shivajinagar', lat: 18.5294, lng: 73.8567 },
        { n: 'Fergusson College', type: 'Arts & Science', area: 'FC Road', lat: 18.5204, lng: 73.8427 },
        { n: 'SPPU (Pune University)', type: 'University', area: 'Ganeshkhind', lat: 18.5362, lng: 73.8639 },
        { n: 'Symbiosis Centre', type: 'Business', area: 'Viman Nagar', lat: 18.5679, lng: 73.9143 },
        { n: 'MIT-WPU', type: 'University', area: 'Kothrud', lat: 18.5069, lng: 73.8077 },
        { n: 'VIT Pune', type: 'Engineering', area: 'Bibwewadi', lat: 18.4654, lng: 73.8666 },
        { n: 'B.J. Medical College', type: 'Medical', area: 'Sassoon Road', lat: 18.5280, lng: 73.8710 }
      ]
    },
    {
      name: 'Delhi', e: '🏛️', tag: 'Dilli ka dil, DU ka vibe',
      colleges: [
        { n: 'IIT Delhi', type: 'University', area: 'Hauz Khas', lat: 28.5494, lng: 77.2001 },
        { n: 'Hansraj College', type: 'Arts & Science', area: 'North Campus', lat: 28.7059, lng: 77.2101 },
        { n: 'Hindu College', type: 'Arts & Science', area: 'North Campus', lat: 28.7008, lng: 77.2065 },
        { n: 'LSR College', type: 'Arts & Science', area: 'Lajpat Nagar', lat: 28.5677, lng: 77.2365 },
        { n: 'AIIMS Delhi', type: 'Medical', area: 'Ansari Nagar', lat: 28.5672, lng: 77.2100 },
        { n: 'JNU', type: 'University', area: 'Munirka Side', lat: 28.5355, lng: 77.1682 },
        { n: 'NSUT', type: 'Engineering', area: 'Dwarka Sec 3', lat: 28.6090, lng: 77.0325 },
        { n: 'MAMC (Medical)', type: 'Medical', area: 'ITO', lat: 28.6210, lng: 77.2400 }
      ]
    },
    {
      name: 'Bengaluru', e: '🌴', tag: 'Silicon valley + filter coffee',
      colleges: [
        { n: 'IISc Bangalore', type: 'University', area: 'Malleshwaram', lat: 13.0140, lng: 77.5700 },
        { n: 'Christ University', type: 'University', area: 'Hosur Road', lat: 12.9250, lng: 77.5930 },
        { n: 'RVCE', type: 'Engineering', area: 'Mysore Road', lat: 12.9153, lng: 77.4904 },
        { n: 'PES University', type: 'Engineering', area: 'Hosur Road', lat: 12.9098, lng: 77.5996 },
        { n: 'BMS College', type: 'Engineering', area: 'Basavanagudi', lat: 12.9414, lng: 77.5470 },
        { n: 'MSRIT', type: 'Engineering', area: 'MSR Nagar', lat: 13.0298, lng: 77.5416 },
        { n: 'VIT Bangalore', type: 'University', area: 'Bommasandra', lat: 12.8087, lng: 77.6987 },
        { n: "St. John's Medical", type: 'Medical', area: 'Koramangala', lat: 12.9260, lng: 77.6210 },
        { n: 'Alliance University', type: 'University', area: 'Anekal', lat: 12.7298, lng: 77.7088 }
      ]
    },
    {
      name: 'Hyderabad', e: '🍗', tag: 'Biryani + biryani + padhai',
      colleges: [
        { n: 'Osmania University', type: 'University', area: 'Tarnaka', lat: 17.4209, lng: 78.5208 },
        { n: 'IIIT Hyderabad', type: 'University', area: 'Gachibowli', lat: 17.4459, lng: 78.3468 },
        { n: 'CBIT', type: 'Engineering', area: 'Gandipet', lat: 17.3924, lng: 78.3203 },
        { n: 'IIT Hyderabad', type: 'University', area: 'Kandi', lat: 17.5334, lng: 78.1172 },
        { n: 'Vasavi College', type: 'Engineering', area: 'Ibrahimbagh', lat: 17.3800, lng: 78.3550 },
        { n: 'Gandhi Medical', type: 'Medical', area: 'Musheerabad', lat: 17.4390, lng: 78.5060 }
      ]
    },
    {
      name: 'Kota', e: '📐', tag: 'JEE/NEET ka war zone 🔥',
      colleges: [
        { n: 'RTU Kota', type: 'University', area: 'Akelgarh', lat: 25.1470, lng: 75.8440 },
        { n: 'MBS Government College', type: 'Arts & Science', area: 'Dadabari', lat: 25.1790, lng: 75.8340 },
        { n: 'Allen Career (Hub)', type: 'Coaching Hub', area: 'Baran Road', lat: 25.1760, lng: 75.8400 },
        { n: 'Resonance (Hub)', type: 'Coaching Hub', area: 'Talwandi', lat: 25.1770, lng: 75.8410 },
        { n: 'Vibrant Academy (Hub)', type: 'Coaching Hub', area: 'Landmark City', lat: 25.1740, lng: 75.8460 },
        { n: 'Bansal Classes (Hub)', type: 'Coaching Hub', area: 'Baran Road', lat: 25.1730, lng: 75.8500 }
      ]
    }
  ],
  pgs: [
    // ---------- MUMBAI ----------
    { n: 'Zolo Prisma', a: 'Powai', c: 'Mumbai', lat: 19.1240, lng: 72.9060, p: 11500, g: 'boys', r: 4.4, f: '2 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '❄️ AC', '🚿 Hot water'] },
    { n: "Stanza Living Redwood", a: 'Powai', c: 'Mumbai', lat: 19.1290, lng: 72.9090, p: 13500, g: 'coed', r: 4.6, f: '3 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '❄️ AC', '💪 Gym', '🧹 Housekeeping'], hot: true },
    { n: 'Hive Hostels Powai', a: 'Powai', c: 'Mumbai', lat: 19.1310, lng: 72.9130, p: 9500, g: 'boys', r: 4.1, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🧺 Laundry', '🚿 Hot water'] },
    { n: 'Colive Azure', a: 'Powai', c: 'Mumbai', lat: 19.1180, lng: 72.9040, p: 12500, g: 'coed', r: 4.3, f: 'Tiffin service', am: ['🛜 WiFi', '💪 Gym', '❄️ AC', '🧹 Housekeeping'] },
    { n: 'MyPlace Chandivali', a: 'Chandivali', c: 'Mumbai', lat: 19.1150, lng: 72.9050, p: 8500, g: 'boys', r: 4.0, f: 'Breakfast included', am: ['🛜 WiFi', '🧺 Laundry', '🚿 Hot water'] },
    { n: 'Placio Vile Parle', a: 'Vile Parle West', c: 'Mumbai', lat: 19.1020, lng: 72.8420, p: 12000, g: 'girls', r: 4.5, f: '3 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '❄️ AC', '🛡️ CCTV'], hot: true },
    { n: 'Zolo Quarto', a: 'Vile Parle West', c: 'Mumbai', lat: 19.1040, lng: 72.8390, p: 10000, g: 'boys', r: 4.2, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🧺 Laundry', '🚿 Hot water'] },
    { n: 'Mangalore Girls PG', a: 'Andheri West', c: 'Mumbai', lat: 19.1070, lng: 72.8320, p: 9500, g: 'girls', r: 4.4, f: 'Home-made tiffin', am: ['🛜 WiFi', '🚿 Hot water', '🛡️ CCTV'] },
    { n: 'Colive Comet', a: 'Four Bungalows', c: 'Mumbai', lat: 19.1100, lng: 72.8420, p: 13000, g: 'coed', r: 4.5, f: '3 meals/day', am: ['🛜 WiFi', '💪 Gym', '❄️ AC', '🧺 Laundry'] },
    { n: 'Yubo Hostel Andheri', a: 'Andheri West', c: 'Mumbai', lat: 19.0950, lng: 72.8400, p: 7500, g: 'coed', r: 3.9, f: 'No meals — kitchen available', am: ['🛜 WiFi', '🍳 Kitchen access'] },
    { n: 'Shree Ram Boys Hostel', a: 'Matunga', c: 'Mumbai', lat: 19.0330, lng: 72.8590, p: 8000, g: 'boys', r: 4.2, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water', '🔌 Power backup'] },
    { n: 'Lakshmi Girls PG', a: 'King Circle', c: 'Mumbai', lat: 19.0380, lng: 72.8540, p: 9000, g: 'girls', r: 4.3, f: '2 meals/day', am: ['🛜 WiFi', '🚿 Hot water', '🧺 Laundry'] },
    { n: 'Townside Hostel Fort', a: 'Fort', c: 'Mumbai', lat: 18.9330, lng: 72.8330, p: 11000, g: 'coed', r: 4.6, f: 'Breakfast included', am: ['🛜 WiFi', '🧺 Laundry', '❄️ AC'], hot: true },
    { n: 'Bombay Studio PG', a: 'Marine Lines', c: 'Mumbai', lat: 18.9380, lng: 72.8300, p: 9500, g: 'girls', r: 4.2, f: 'Tiffin service', am: ['🛜 WiFi', '❄️ AC', '🛡️ CCTV'] },
    { n: 'Zolo Edge Sion', a: 'Sion East', c: 'Mumbai', lat: 19.0620, lng: 72.8630, p: 10500, g: 'boys', r: 4.3, f: '2 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '💪 Gym'] },
    { n: 'Sunrise PG Vidyavihar', a: 'Vidyavihar East', c: 'Mumbai', lat: 19.0690, lng: 72.8730, p: 7500, g: 'boys', r: 4.0, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Parel Medico Nest', a: 'Parel', c: 'Mumbai', lat: 19.0000, lng: 72.8450, p: 8500, g: 'girls', r: 4.2, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water', '🛡️ CCTV'] },
    { n: 'Dadar Boys Stay', a: 'Dadar East', c: 'Mumbai', lat: 19.0180, lng: 72.8430, p: 8800, g: 'boys', r: 4.0, f: '2 meals/day', am: ['🛜 WiFi', '🚿 Hot water', '🍳 Kitchen access'] },
    // ---------- PUNE ----------
    { n: 'Zolo Luxe Shivajinagar', a: 'Shivajinagar', c: 'Pune', lat: 18.5300, lng: 73.8500, p: 9500, g: 'boys', r: 4.3, f: '2 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '🚿 Hot water'] },
    { n: 'HappyHub FC Road', a: 'FC Road', c: 'Pune', lat: 18.5220, lng: 73.8450, p: 8500, g: 'coed', r: 4.4, f: 'Breakfast included', am: ['🛜 WiFi', '🧺 Laundry', '❄️ AC'] },
    { n: 'Deccan Girls Nest', a: 'Deccan Gymkhana', c: 'Pune', lat: 18.5190, lng: 73.8380, p: 9000, g: 'girls', r: 4.5, f: 'Home-made tiffin', am: ['🛜 WiFi', '🚿 Hot water', '🛡️ CCTV'] },
    { n: 'Stanza Ganeshkhind', a: 'Ganeshkhind', c: 'Pune', lat: 18.5420, lng: 73.8650, p: 12000, g: 'coed', r: 4.6, f: '3 meals/day', am: ['🛜 WiFi', '💪 Gym', '❄️ AC', '🧺 Laundry'], hot: true },
    { n: 'Sunrise Boys PG Aundh Rd', a: 'Aundh Road', c: 'Pune', lat: 18.5420, lng: 73.8380, p: 8000, g: 'boys', r: 4.1, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Zolo Viman Nagar', a: 'Viman Nagar', c: 'Pune', lat: 18.5700, lng: 73.9160, p: 11000, g: 'coed', r: 4.4, f: '3 meals/day', am: ['🛜 WiFi', '💪 Gym', '🧺 Laundry'] },
    { n: 'Colive Phoenix', a: 'Viman Nagar', c: 'Pune', lat: 18.5640, lng: 73.9160, p: 12500, g: 'coed', r: 4.5, f: '3 meals/day', am: ['🛜 WiFi', '💪 Gym', '❄️ AC', '🧹 Housekeeping'], hot: true },
    { n: 'Kothrud Nest', a: 'Kothrud', c: 'Pune', lat: 18.5060, lng: 73.8090, p: 7500, g: 'boys', r: 4.0, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'NestAway Karve Road', a: 'Karve Road', c: 'Pune', lat: 18.5040, lng: 73.8250, p: 8200, g: 'girls', r: 4.2, f: 'Tiffin service', am: ['🛜 WiFi', '🚿 Hot water', '🧺 Laundry'] },
    { n: 'Zen Stay Bibwewadi', a: 'Bibwewadi', c: 'Pune', lat: 18.4650, lng: 73.8670, p: 7000, g: 'boys', r: 3.9, f: 'Tiffin service', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Shivaji Nagar Boys PG', a: 'Shivajinagar', c: 'Pune', lat: 18.5280, lng: 73.8530, p: 8800, g: 'boys', r: 4.2, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water', '🔌 Power backup'] },
    { n: 'Model Colony Hive', a: 'Model Colony', c: 'Pune', lat: 18.5240, lng: 73.8440, p: 10000, g: 'coed', r: 4.3, f: '2 meals/day', am: ['🛜 WiFi', '💪 Gym', '❄️ AC'] },
    { n: 'Yubo Hostel Sadashiv Peth', a: 'Sadashiv Peth', c: 'Pune', lat: 18.5120, lng: 73.8500, p: 7200, g: 'boys', r: 3.8, f: 'Tiffin service', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Sassoon Medico PG', a: 'Sassoon Road', c: 'Pune', lat: 18.5270, lng: 73.8740, p: 8000, g: 'boys', r: 4.1, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water'] },
    // ---------- DELHI ----------
    { n: 'Zolo Edge Hauz Khas', a: 'Hauz Khas', c: 'Delhi', lat: 28.5520, lng: 77.1940, p: 14000, g: 'boys', r: 4.4, f: '2 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '💪 Gym'] },
    { n: 'Stanza Living Deer Park', a: 'Hauz Khas', c: 'Delhi', lat: 28.5460, lng: 77.1930, p: 15000, g: 'coed', r: 4.6, f: '3 meals/day', am: ['🛜 WiFi', '💪 Gym', '❄️ AC', '🧺 Laundry'], hot: true },
    { n: 'Katwaria Sarai Boys PG', a: 'Katwaria Sarai', c: 'Delhi', lat: 28.5420, lng: 77.1980, p: 9500, g: 'boys', r: 4.1, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Ber Sarai Girls Nest', a: 'Ber Sarai', c: 'Delhi', lat: 28.5460, lng: 77.2050, p: 11000, g: 'girls', r: 4.4, f: 'Home-made tiffin', am: ['🛜 WiFi', '❄️ AC', '🛡️ CCTV'] },
    { n: 'Malkaganj Girls PG', a: 'Malka Ganj', c: 'Delhi', lat: 28.7090, lng: 77.2050, p: 9500, g: 'girls', r: 4.2, f: '2 meals/day', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'KK Market Boys Hostel', a: 'Kamla Nagar', c: 'Delhi', lat: 28.7060, lng: 77.2080, p: 9000, g: 'boys', r: 4.0, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Roop Nagar Stay', a: 'Roop Nagar', c: 'Delhi', lat: 28.7020, lng: 77.2040, p: 8500, g: 'coed', r: 3.9, f: 'No meals — kitchen available', am: ['🛜 WiFi', '🍳 Kitchen access'] },
    { n: 'Zolo GTB Nagar', a: 'GTB Nagar', c: 'Delhi', lat: 28.7070, lng: 77.2110, p: 10500, g: 'boys', r: 4.3, f: '2 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '💪 Gym'], hot: true },
    { n: 'Lajpat Girls PG', a: 'Lajpat Nagar', c: 'Delhi', lat: 28.5680, lng: 77.2350, p: 12000, g: 'girls', r: 4.5, f: '3 meals/day', am: ['🛜 WiFi', '❄️ AC', '🧺 Laundry'] },
    { n: 'Amar Colony Coliving', a: 'Amar Colony', c: 'Delhi', lat: 28.5700, lng: 77.2390, p: 13500, g: 'coed', r: 4.6, f: '3 meals/day', am: ['🛜 WiFi', '💪 Gym', '❄️ AC', '🧹 Housekeeping'], hot: true },
    { n: 'South Ex Stay', a: 'South Extension', c: 'Delhi', lat: 28.5650, lng: 77.2310, p: 12500, g: 'coed', r: 4.2, f: 'Breakfast included', am: ['🛜 WiFi', '❄️ AC'] },
    { n: 'Safdarjung Medico PG', a: 'Safdarjung', c: 'Delhi', lat: 28.5690, lng: 77.2070, p: 11500, g: 'boys', r: 4.3, f: '2 meals/day', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Green Park Girls Hostel', a: 'Green Park', c: 'Delhi', lat: 28.5590, lng: 77.2050, p: 13000, g: 'girls', r: 4.5, f: '3 meals/day', am: ['🛜 WiFi', '❄️ AC', '💪 Gym'] },
    { n: 'Munirka Coliving', a: 'Munirka', c: 'Delhi', lat: 28.5570, lng: 77.1740, p: 10000, g: 'coed', r: 4.1, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🧺 Laundry'] },
    { n: 'JNU Corner PG', a: 'Munirka', c: 'Delhi', lat: 28.5490, lng: 77.1780, p: 9000, g: 'girls', r: 4.0, f: 'Home-made tiffin', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Dwarka Sec 7 Boys PG', a: 'Dwarka Sec 7', c: 'Delhi', lat: 28.6070, lng: 77.0340, p: 8000, g: 'boys', r: 4.0, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Zolo Dwarka Mor', a: 'Dwarka Mor', c: 'Delhi', lat: 28.6180, lng: 77.0280, p: 7500, g: 'coed', r: 3.9, f: 'No meals — kitchen available', am: ['🛜 WiFi', '🍳 Kitchen access'] },
    { n: 'ITO Boys Stay', a: 'ITO', c: 'Delhi', lat: 28.6230, lng: 77.2380, p: 9500, g: 'boys', r: 4.1, f: '2 meals/day', am: ['🛜 WiFi', '🚿 Hot water'] },
    // ---------- BENGALURU ----------
    { n: 'Mathikere Coliving', a: 'Mathikere', c: 'Bengaluru', lat: 13.0200, lng: 77.5660, p: 9500, g: 'boys', r: 4.3, f: '2 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '🚿 Hot water'] },
    { n: 'Malleshwaram Zolo', a: 'Malleshwaram', c: 'Bengaluru', lat: 13.0050, lng: 77.5680, p: 11000, g: 'coed', r: 4.5, f: '3 meals/day', am: ['🛜 WiFi', '💪 Gym', '❄️ AC'] },
    { n: 'Yeshwanthpur Hive', a: 'Yeshwanthpur', c: 'Bengaluru', lat: 13.0230, lng: 77.5530, p: 8500, g: 'boys', r: 4.1, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'MSR Nest', a: 'MSR Nagar', c: 'Bengaluru', lat: 13.0320, lng: 77.5450, p: 9000, g: 'girls', r: 4.4, f: 'Home-made tiffin', am: ['🛜 WiFi', '❄️ AC', '🛡️ CCTV'] },
    { n: 'BEL Boys PG', a: 'BEL Layout', c: 'Bengaluru', lat: 13.0370, lng: 77.5480, p: 7500, g: 'boys', r: 4.0, f: 'No meals — kitchen available', am: ['🛜 WiFi', '🍳 Kitchen access'] },
    { n: 'Jayanagar Zolo', a: 'Jayanagar 4th Block', c: 'Bengaluru', lat: 12.9290, lng: 77.5860, p: 10000, g: 'coed', r: 4.4, f: '2 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '❄️ AC'] },
    { n: 'BTM Girls Nest', a: 'BTM 2nd Stage', c: 'Bengaluru', lat: 12.9160, lng: 77.6090, p: 9000, g: 'girls', r: 4.3, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Koramangala Hive', a: 'Koramangala 5th Block', c: 'Bengaluru', lat: 12.9350, lng: 77.6160, p: 12500, g: 'coed', r: 4.6, f: '3 meals/day', am: ['🛜 WiFi', '💪 Gym', '❄️ AC', '🧺 Laundry'], hot: true },
    { n: 'Bommanahalli Stay', a: 'Bommanahalli', c: 'Bengaluru', lat: 12.9020, lng: 77.6050, p: 8000, g: 'boys', r: 4.0, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Hongasandra Girls PG', a: 'Hongasandra', c: 'Bengaluru', lat: 12.9070, lng: 77.6060, p: 8500, g: 'girls', r: 4.2, f: 'Home-made tiffin', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'RV College Stay', a: 'Mysore Road', c: 'Bengaluru', lat: 12.9170, lng: 77.4930, p: 7500, g: 'boys', r: 4.1, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Kengeri Nest', a: 'Kengeri', c: 'Bengaluru', lat: 12.9070, lng: 77.4860, p: 7000, g: 'coed', r: 3.9, f: 'No meals — kitchen available', am: ['🛜 WiFi', '🍳 Kitchen access'] },
    { n: 'Gandhi Bazaar Girls PG', a: 'Gandhi Bazaar', c: 'Bengaluru', lat: 12.9410, lng: 77.5440, p: 9500, g: 'girls', r: 4.4, f: '2 meals/day', am: ['🛜 WiFi', '🚿 Hot water', '🧺 Laundry'] },
    { n: 'Shankarapuram Boys Stay', a: 'Basavanagudi', c: 'Bengaluru', lat: 12.9440, lng: 77.5500, p: 8000, g: 'boys', r: 4.2, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Bommasandra Colive', a: 'Bommasandra', c: 'Bengaluru', lat: 12.8100, lng: 77.7020, p: 9000, g: 'coed', r: 4.3, f: '3 meals/day', am: ['🛜 WiFi', '💪 Gym', '🧺 Laundry'] },
    { n: 'Hebbagodi Nest', a: 'Hebbagodi', c: 'Bengaluru', lat: 12.8050, lng: 77.6940, p: 7500, g: 'boys', r: 4.0, f: 'No meals — kitchen available', am: ['🛜 WiFi', '🍳 Kitchen access'] },
    { n: "John's Corner PG", a: 'Koramangala', c: 'Bengaluru', lat: 12.9280, lng: 77.6230, p: 9000, g: 'girls', r: 4.3, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water'] },
    // ---------- ALLIANCE UNIVERSITY (Anekal) ----------
    { n: 'HridayNiwaas', a: 'Anekal Road', c: 'Bengaluru', lat: 12.7345, lng: 77.7115, p: 9800, g: 'coed', r: 4.5, f: '3 meals/day', am: ['🛜 High-speed WiFi', '🚿 Hot water', '🧺 Laundry', '🛡️ 24x7 Guards', '🌳 3 Private Parks', '🏏 Cricket Pitch', '🏐 Volleyball Court', '🏸 Badminton Court', '🌿 Garden & Sit-out'], owner: true, featured: true, share: 2, dep: { total: 10000, refundable: 5000 }, avail: '1 Jan 2027', ph: '8904631954', blurb: '💸 Double Sharing ₹9,800/mo | 12 months: ₹1,10,000 | Single ₹13,500/mo | Deposit ₹10,000 (₹5,000 refundable). All-in facility: 3 meals/day, WiFi, laundry, light-paani, gated villa amenities.', pics: ['assets/pg-garden.svg', 'assets/pg-chatbot.webp', 'assets/pg-park1.webp', 'assets/pg-park2.webp', 'assets/pg-park3.webp', 'assets/pg-sports.svg'], rules: ['💰 Deposit ₹10,000 — ₹5,000 refundable', '🛏️ Beds available from 1 Jan 2027', '🍛 3 meals/day included in rent'], annual: 110000 },
    { n: 'Jounieh House', a: 'Chikkahagade', c: 'Bengaluru', lat: 12.7300, lng: 77.7050, p: 9200, g: 'coed', r: 4.4, f: '3 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '❄️ AC', '🚿 Hot water'], pics: ['assets/jounieh-house-1.webp', 'assets/jounieh-house-2.webp', 'assets/jounieh-house-3.webp', 'assets/jounieh-house-4.webp'] },
    { n: 'Teresina House', a: 'Alliance Service Road', c: 'Bengaluru', lat: 12.7330, lng: 77.7080, p: 8800, g: 'girls', r: 4.5, f: 'Home-made tiffin', am: ['🛜 WiFi', '🚿 Hot water', '🛡️ CCTV'], pics: ['assets/teresina-house-1.webp', 'assets/teresina-house-2.webp', 'assets/teresina-house-3.webp', 'assets/teresina-house-4.webp'] },
    { n: 'Teresina House', a: 'Chandapura-Anekal Rd', c: 'Bengaluru', lat: 12.7350, lng: 77.7100, p: 9000, g: 'coed', r: 4.3, f: '2 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '❄️ AC'], pics: ['assets/teresina-house-1.webp', 'assets/teresina-house-2.webp', 'assets/teresina-house-3.webp', 'assets/teresina-house-4.webp'] },
    { n: 'Spielberg House', a: 'Anekal Town', c: 'Bengaluru', lat: 12.7280, lng: 77.7020, p: 9999, g: 'boys', r: 4.2, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water', '🔌 Power backup'], pics: ['assets/spielberg-house-1.webp', 'assets/spielberg-house-2.webp', 'assets/spielberg-house-3.webp', 'assets/spielberg-house-4.webp'] },
    { n: 'Frankfurt House', a: 'Chikkahagade', c: 'Bengaluru', lat: 12.7270, lng: 77.7030, p: 15499, g: 'coed', r: 4.6, f: '3 meals/day', am: ['🛜 WiFi', '💪 Gym', '❄️ AC', '🧺 Laundry'], hot: true, pics: ['assets/frankfurt-house-1.webp', 'assets/frankfurt-house-2.webp', 'assets/frankfurt-house-3.webp', 'assets/frankfurt-house-4.webp'] },
    { n: 'Alliance Corner Girls PG', a: 'Alliance Service Road', c: 'Bengaluru', lat: 12.7320, lng: 77.7070, p: 8500, g: 'girls', r: 4.5, f: 'Home-made tiffin', am: ['🛜 WiFi', '🚿 Hot water', '🛡️ CCTV'], hot: true, pics: ['assets/pg-girls-room.svg', 'assets/pg-mess.svg', 'assets/pg-lounge.svg'] },
    { n: 'Podolsk House', a: 'Chandapura-Anekal Rd', c: 'Bengaluru', lat: 12.7330, lng: 77.7040, p: 16099, g: 'boys', r: 4.4, f: '2 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '❄️ AC'], pics: ['assets/podolsk-house-1.webp', 'assets/podolsk-house-2.webp', 'assets/podolsk-house-3.webp', 'assets/podolsk-house-4.webp'] },
    { n: 'Jerez House', a: 'Alliance Service Road', c: 'Bengaluru', lat: 12.7300, lng: 77.7120, p: 7000, g: 'boys', r: 4.2, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water'], pics: ['assets/jerez-house-1.webp', 'assets/jerez-house-2.webp', 'assets/jerez-house-3.webp', 'assets/jerez-house-4.webp'] },
    { n: 'Leeds House', a: 'Chikkahagade', c: 'Bengaluru', lat: 12.7250, lng: 77.7060, p: 14999, g: 'boys', r: 4.1, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water', '🔌 Power backup'], pics: ['assets/leeds-house-1.webp', 'assets/leeds-house-2.webp', 'assets/leeds-house-3.webp', 'assets/leeds-house-4.webp'] },
    // ---------- HYDERABAD ----------
    { n: 'Tarnaka Boys PG', a: 'Tarnaka', c: 'Hyderabad', lat: 17.4270, lng: 78.5260, p: 7500, g: 'boys', r: 4.1, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Vidyanagar Girls Nest', a: 'Vidyanagar', c: 'Hyderabad', lat: 17.4230, lng: 78.5300, p: 8000, g: 'girls', r: 4.2, f: 'Home-made tiffin', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Gachibowli Zolo', a: 'Gachibowli', c: 'Hyderabad', lat: 17.4410, lng: 78.3510, p: 12000, g: 'coed', r: 4.4, f: '3 meals/day', am: ['🛜 WiFi', '💪 Gym', '❄️ AC'], hot: true },
    { n: 'Kondapur Nest', a: 'Kondapur', c: 'Hyderabad', lat: 17.4620, lng: 78.3630, p: 10000, g: 'boys', r: 4.2, f: '2 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '🚿 Hot water'] },
    { n: 'Financial District Colive', a: 'Financial District', c: 'Hyderabad', lat: 17.4230, lng: 78.3370, p: 11500, g: 'coed', r: 4.5, f: '3 meals/day', am: ['🛜 WiFi', '💪 Gym', '❄️ AC', '🧺 Laundry'] },
    { n: 'Gandipet Nest', a: 'Gandipet', c: 'Hyderabad', lat: 17.3950, lng: 78.3230, p: 6500, g: 'boys', r: 4.0, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'CBIT Corner PG', a: 'Gandipet', c: 'Hyderabad', lat: 17.3910, lng: 78.3180, p: 6000, g: 'coed', r: 3.9, f: 'No meals — kitchen available', am: ['🛜 WiFi', '🍳 Kitchen access'] },
    { n: 'Kandi Village Nest', a: 'Kandi', c: 'Hyderabad', lat: 17.5320, lng: 78.1190, p: 7000, g: 'boys', r: 4.1, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'IITH Corner Hostel', a: 'Kandi', c: 'Hyderabad', lat: 17.5340, lng: 78.1150, p: 7500, g: 'coed', r: 4.2, f: '2 meals/day', am: ['🛜 WiFi', '🧺 Laundry'] },
    { n: 'Ibrahimbagh Stay', a: 'Ibrahimbagh', c: 'Hyderabad', lat: 17.3830, lng: 78.3580, p: 8000, g: 'girls', r: 4.1, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Musheerabad Medico PG', a: 'Musheerabad', c: 'Hyderabad', lat: 17.4380, lng: 78.5090, p: 7000, g: 'boys', r: 4.0, f: '2 meals/day', am: ['🛜 WiFi', '🚿 Hot water'] },
    // ---------- KOTA ----------
    { n: 'Landmark City Boys PG', a: 'Landmark City', c: 'Kota', lat: 25.1760, lng: 75.8430, p: 6500, g: 'boys', r: 4.2, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Indra Vihar Girls Nest', a: 'Indra Vihar', c: 'Kota', lat: 25.1780, lng: 75.8420, p: 7000, g: 'girls', r: 4.4, f: '3 meals/day', am: ['🛜 WiFi', '❄️ AC', '🛡️ CCTV'], hot: true },
    { n: 'Talwandi Hive', a: 'Talwandi', c: 'Kota', lat: 25.1700, lng: 75.8380, p: 6000, g: 'boys', r: 4.0, f: 'Breakfast included', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Mahaveer Nagar Zolo', a: 'Mahaveer Nagar', c: 'Kota', lat: 25.1680, lng: 75.8520, p: 7500, g: 'coed', r: 4.3, f: '3 meals/day', am: ['🛜 WiFi', '🧺 Laundry', '💪 Gym'], hot: true },
    { n: 'Kunadi Coliving', a: 'Kunadi', c: 'Kota', lat: 25.1470, lng: 75.8490, p: 5500, g: 'boys', r: 4.1, f: '2 meals/day', am: ['🛜 WiFi', '🚿 Hot water'] },
    { n: 'Coordinator Colony Stay', a: 'Dadabari', c: 'Kota', lat: 25.1780, lng: 75.8360, p: 6200, g: 'coed', r: 4.0, f: 'Breakfast + dinner', am: ['🛜 WiFi', '🚿 Hot water'] }
  ]
};
