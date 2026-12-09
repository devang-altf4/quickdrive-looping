export const phone = '+971 50 525 9245';
export const call = 'tel:+971505259245';
export const whatsapp = 'https://wa.me/971505259245?text=Hi%2C%20I%20need%20a%20quote';
export const reviewsLink = 'https://g.page/r/CZICc_LdShREEAE/review';
export const hours = 'Mon–Sun, 7:30 AM – 11:00 PM GST';
export const contacts = [
  ['Reservations', phone, call],
  ['Pickup & delivery', '+971 50 104 4862', 'tel:+971501044862'],
  ['Head office', '+971 4 338 0051', 'tel:+97143380051'],
];
export const socials = [
  ['Instagram', 'https://instagram.com/quickdriveofficial'],
  ['Facebook', 'https://facebook.com/Quickdriverentacars'],
  ['LinkedIn', 'https://linkedin.com/company/quickdrive-rent-a-car'],
  ['X', 'https://twitter.com/AQuickdrive'],
];
export const periods = ['Daily', 'Weekly', 'Monthly'] as const;
export type Period = typeof periods[number];
export const number = new Intl.NumberFormat('en-AE');
export const fleet = [
  ["MG ZS","Standard SUV",5,[88,532,2280],"mg-zs"],
  ["Mitsubishi ASX","Standard SUV",5,[89,539,2130],"mitsubishi-asx"],
  ["JAC J7","Large Car",5,[100,602,2340],"jac-j7"],
  ["Mitsubishi Xpander Prime","Van",7,[176,1057,2670],"mitsubishi-xpander"],
  ["Citroen C5","Standard SUV",5,[104,623,2400],"citroen-c5"],
  ["Mitsubishi Eclipse Cross","Standard SUV",5,[104,672,2460],"mitsubishi-eclipse-cross"],
  ["Citroen C3","Standard SUV",5,[85,539,1800],"citroen-c3"],
  ["MG3","Small",5,[77,455,1500],"mg3"],
  ["Mitsubishi Attrage Prime","Small",5,[74,448,1470],"mitsubishi-attrage"],
  ["MG5 Plus","Medium",5,[81,483,1680],"mg5-plus"],
  ["Hyundai Accent","Medium",5,[93,553,1950],"hyundai-accent"],
  ["Hyundai Tucson","Standard SUV",5,[119,714,2670],"hyundai-tucson"],
] as const;
export const branches = [
  ["Dubai","Al Jaddaf","Shop 1, Jaddaf Heights Building, Al Jaddaf",321,129],
  ["Abu Dhabi","Capital Mall","Shop RC044, Capital Mall, Mohamed Bin Zayed City",245,217],
  ["Sharjah","Al Yarmook","Al Estiqal Street, Halwan Suburb, Al Yarmook",350,111],
  ["Ajman","Al Rashidiya","Shop 3, Al Rashidiya 3",371,91],
  ["Ras Al Khaimah","Al Hamra Mall","Shop 125, Ground Floor, Al Hamra Mall",399,57],
] as const;
export const reviews = [
  ["Bablu Rahaman","Outstanding Car Rental Experience! Highly Recommended!"],
  ["MD SAIFAN","Really appreciate the excellent service from Said. He was easy to coordinate with, very responsive, and handled the car delivery with great p…"],
  ["Monir Ahammed","Quick Drive Rent a Car delivered a great experience. Said anowar was knowledgeable, polite, and very helpful."],
];
export const faqs = [
  ["How much does it cost to rent a car in Dubai?","Rental plans start from AED 74 daily, AED 448 weekly, and AED 1,470 monthly. SUV and luxury rates depend on the model. Standard insurance is included. Pay online at booking and get 10% off instantly."],
  ["Can tourists rent a car in Dubai?","Yes. Visitors need a valid passport, visit visa with entry stamp, a home-country driving licence, and an International Driving Permit if the licence isn’t in English or Arabic. There’s no minimum stay requirement."],
  ["Do I need to pay a security deposit?","Most vehicles require a refundable deposit from AED 500, depending on the model and rental duration."],
  ["Is insurance included in the rental price?","Standard insurance is included with every booking. For extra peace of mind, add Super CDW at AED 25/day or AED 250/month covering excess, windows, mirrors, wheels and tyres."],
  ["Can I rent a car in Dubai and drive to other emirates?","Absolutely. All our cars are cleared for travel across the UAE — Abu Dhabi, Sharjah, Ajman, RAK, Fujairah, and UAQ. Salik and Darb tolls apply as standard."],
  ["What happens if the car breaks down?","Call us. Our roadside team operates 24/7 across the UAE. We’ll either repair the car on the spot or deliver a replacement — usually within a couple of hours."],
  ["Do I get charged for Salik tolls?","All our cars have Salik stickers. Each toll gate crossing costs AED 5, and the total is deducted from your security deposit at the end. No admin fees on top."],
  ["Can someone else drive my rental car?","The car is registered to the primary driver. Additional drivers cost AED 15/day or AED 150/month. They’ll need to submit the same documents as the primary renter."],
  ["Is monthly car rental cheaper than buying?","For stays under two years, monthly rental can be cheaper. Plans from AED 1,470 include insurance, maintenance, registration and roadside support."],
  ["How do I book a car with Quick Drive?","Browse the fleet and book online, call +971 50 525 9245, or WhatsApp the same number. We’ll confirm availability."],
];
export const categories = [
  ['Economy from AED 70/day', 'cat-small.jpg'],
  ['Sedans', 'cat-sedan.jpg'],
  ['Standard SUVs', 'cat-suv.jpg'],
  ['Large SUVs', 'cat-large-suv.jpg'],
  ['Sport — Mustang, Camaro, Challenger', 'cat-sports.jpg'],
  ['Luxury — Range Rover Sport, Escalade', 'cat-luxury.jpg'],
  ['Electric — JAC ES30X 2025', 'cat-electric.png'],
];
export const plans = [
  ['Daily', 'from AED 74', 'You pick the car, tell us where and when, and we deliver it.'],
  ['Weekly', 'from AED 448', 'Drops your effective daily rate by 15–25%.'],
  ['Monthly', 'from AED 1,470', 'Insurance, maintenance, and roadside assistance included. Extend as needed — no penalty.'],
  ['Lease-to-own', '1–5 years', 'Economy, SUV, luxury, bus and commercial vehicles. Monthly, quarterly or yearly terms.'],
];
export const films = [
  ['Free doorstep delivery', 'To your home, hotel, office or airport across the UAE.', 'delivery'],
  ['Airport pickup that works', 'Your car can be waiting at DXB T1, T2, T3 or DWC, as well as AUH and SHJ. No kiosk, no counter, no upsell.', 'airport'],
  ['24/7 roadside assistance', 'Flat tyre at 11pm on Sheikh Zayed Road? Call us. Our roadside team operates 24/7 across the UAE.', 'roadside'],
];
export const steps = [
  ['Browse the fleet', 'Choose your car online.'],
  ['Choose your pickup', 'Hotel, airport or office.'],
  ['Book your car', 'Book online, call or WhatsApp us. Pay online and save 10%.'],
  ['Drive away', 'Need more time? Extend with a call.'],
];
export const included = [
  'Personal Accident Insurance (PAI)', 'Collision Damage Waiver (CDW)',
  'Third Party Liability (TPL)', 'Theft Protection (TP)', '24/7 roadside assistance',
  'Free cancellation', 'Free delivery in Dubai, Sharjah and Ajman', 'Tabby Buy Now Pay Later',
];

// Pickup & drop-off points, as listed in the quickdrive.ae booking form.
export const locations: [string, [string, boolean][]][] = [
  ['Dubai', [['DXB Airport - T1', true], ['DXB Airport - T2', true], ['DXB Airport - T3', true], ['DWC Airport', true], ['Dubai office', false], ['Dubai City (all locations)', false]]],
  ['Abu Dhabi', [['AUH Airport - T1', true], ['AUH Airport - T2', true], ['AUH Airport - T3', true], ['Abu Dhabi office', false], ['Abu Dhabi City (all locations)', false], ['Musaffah', false]]],
  ['Sharjah', [['SHJ Airport', true], ['Sharjah City (all locations)', false], ['Sharjah Office', false]]],
  ['Ajman', [['Ajman City (all locations)', false]]],
  ['Ras Al Khaimah', [['RAK Airport', true], ['RAK City (all locations)', false]]],
  ['Umm Al Quwain', [['UAQ City (all locations)', false]]],
  ['Self pickup', [['Self Pickup', false]]],
];
export const carTypes: Record<string, string> = {
  Small: 'Small Cars', Medium: 'Medium Cars', 'Large Car': 'Large Cars', 'Standard SUV': 'Standard SUVs', Van: 'Vans',
};
export const sorts = ['Featured', 'Daily (low to high)', 'Daily (high to low)', 'Weekly (low to high)', 'Monthly (low to high)'] as const;
export const mileage = ['250 km/day', '1,700 km/week', '5,000 km/month'];
export const bookingIncludes = [
  'Personal Accident Insurance (PAI)', 'Collision Damage Waiver (CDW)', 'Third Party Liability (TPL)',
  'Theft Protection (TP)', '24/7 roadside assistance', 'Free cancellation up to 24 hours before pickup',
];
export const extras = [
  ['Full insurance (SCDW)', 35, 300, 'Zero excess on accidents'],
  ['Child seat (9–18 kg)', 25, 200, ''],
  ['Baby seat (0–13 kg)', 25, 200, ''],
  ['Booster (15–45 kg)', 25, 200, ''],
  ['Additional driver', 25, 200, 'Driver aged 25 to 65'],
] as const;
export const policies = [
  ['Security deposit & payment', [
    'We accept Cash or Credit Card (Visa / Mastercard).',
    'Credit card: a security deposit of AED 1,000 is pre-authorised at the time of rental and released by the bank 21–30 days after return, to clear late traffic fines, Salik tolls or RTA-reported damage.',
    'Cash / debit card: AED 1,000 cash deposit, held for 30 days after return, then refunded by bank transfer or Western Union, net of fines and tolls.',
  ]],
  ['Insurance excess', [
    'Excess where the hirer is at fault, or for a hit-and-run with a police report: AED 1,500 — or zero with Super Collision Damage Waiver (SCDW).',
    'A police report is required in case of an accident.',
    'Insurance is not valid if the driver’s name is not on the agreement.',
  ]],
  ['Good to know', [
    'A minimum booking of two days is required for all rentals.',
    'Fuel policy: same to same.',
    'Salik costs AED 5 per gate, deducted from the deposit. No processing fees.',
  ]],
] as const;
// Per-car copy, taken from each car's page on quickdrive.ae.
export const carCopy: Record<string, { intro: string; points: string[] }> = {
  'mitsubishi-asx': {
    intro: 'A compact SUV that has been on UAE roads in big numbers for over a decade — rental fleets keep buying it because it does not break.',
    points: ['2.0L 4-cylinder petrol, CVT automatic', '416L boot (1,193L seats folded)', 'Apple CarPlay, Bluetooth, reverse camera', 'Cruise control, tinted windows', 'Around 7.5–8.5 L/100 km in city driving'],
  },
  'mg-zs': {
    intro: 'A smart compact SUV with one of the larger boots in its class and an equipment list from a higher price bracket.',
    points: ['1.5L 4-cylinder petrol, automatic', '359L boot (1,166L seats folded)', '10-inch touchscreen, Apple CarPlay & Android Auto', 'Reverse camera with parking sensors', 'ISOFIX child seat mounts'],
  },
  'citroen-c3': {
    intro: 'A stylish compact hatchback — easy in tight city spaces, comfortable on longer drives, and light on fuel.',
    points: ['1.6L petrol engine', '7-inch touchscreen, Apple CarPlay & Android Auto', 'Keyless entry, push-button start', 'Rear view camera and parking sensors', 'Climate control'],
  },
  'jac-j7': {
    intro: 'JAC’s flagship sedan: a proper three-box body and a rear cabin that works for four adults on a serious journey.',
    points: ['1.5T turbo, dual-clutch automatic', 'Quiet at motorway speeds', 'Large touchscreen, ambient lighting', 'Lane departure & forward collision warning', 'Six airbags'],
  },
  'mitsubishi-attrage': {
    intro: 'One of the most economical and reliable compact sedans in its class — ideal for the city and inter-emirate trips.',
    points: ['1.2L MIVEC petrol, CVT automatic', 'Up to 20 km/l, 42L tank', 'Approx. 450L boot', 'Rear camera and parking sensors', 'Smart keyless entry with push start'],
  },
  'mitsubishi-eclipse-cross': {
    intro: 'SUV style without the premium price — sharper than most rivals and tuned for comfort on Sheikh Zayed Road.',
    points: ['1.5L turbo, CVT automatic', 'Wider cabin than it looks', 'Free inter-emirate travel', 'Airport pickup at DXB T1, T2, T3 and Al Maktoum'],
  },
};
