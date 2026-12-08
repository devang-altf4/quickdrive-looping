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
