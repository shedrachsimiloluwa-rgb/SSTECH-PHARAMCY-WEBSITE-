CHANGE THIS to the pharmacy's WhatsApp number: country code + number, digits only (e.g. 2348012345678)
const WA_NUMBER = "2347076401842";
const wa = t => "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(t);
// PRODUCT PHOTOS FOLDER: after hosting, put photos in a folder named "images" next to this file and set this to "images/".
// Each photo is named after its product, e.g. aboniki-balm.jpg (see product-photos-needed.csv). Leave empty to turn off.
const IMG_FOLDER = "images/";
const slug = n => n.toLowerCase().replace(/\(rx\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const $ = s => document.querySelector(s);
const DATA = [
["Pain & Fever","💊",["Paracetamol 500mg","Ibuprofen 400mg","Diclofenac Gel","Aspirin 75mg","Panadol Extra","Ponstan Forte","Voltaren Emulgel","Piroxicam 20mg","Buscopan","Tramadol (Rx)"]],
["Cold, Cough & Allergy","🤧",["Cough Syrup (Adult)","Cough Syrup (Children)","Loratadine 10mg","Cetirizine 10mg","Vicks VapoRub","Strepsils Lozenges","Piriton Tablets","Nasal Spray","Steam Inhalation Balm","Chlorpheniramine"]],
["Malaria & Infections","🦟",["Artemether/Lumefantrine","Artesunate Injection (Rx)","Amoxicillin 500mg (Rx)","Ciprofloxacin 500mg (Rx)","Azithromycin 500mg (Rx)","Metronidazole 400mg","Fluconazole 150mg","Clotrimazole Cream","Albendazole 400mg","Oral Rehydration Salts"]],
["Vitamins & Supplements","🍊",["Vitamin C 1000mg","Vitamin D3","Vitamin B Complex","Multivitamin Tablets","Zinc Tablets","Omega-3 Fish Oil","Calcium + Vitamin D","Iron / Folic Acid","Magnesium","Cod Liver Oil"]],
["Digestive Health","🫄",["Omeprazole 20mg","Antacid Suspension","Gaviscon","Loperamide","Lactulose Syrup","Probiotic Capsules","Bisacodyl","Simethicone Drops","ORS Sachets","Ranitidine Alternative"]],
["Heart, BP & Diabetes","❤️",["Amlodipine 5mg (Rx)","Losartan 50mg (Rx)","Metformin 500mg (Rx)","Atorvastatin 20mg (Rx)","Glucometer","Glucose Test Strips","BP Monitor","Lancets","Pulse Oximeter","Digital Thermometer"]],
["Skin Care","🧴",["Moisturising Lotion","Sunscreen SPF 50","Acne Face Wash","Hydrocortisone Cream","Antiseptic Cream","Petroleum Jelly","Medicated Soap","Anti-fungal Powder","Aloe Vera Gel","Shea Butter Cream"]],
["Baby & Mother","🍼",["Baby Diapers","Baby Wipes","Baby Lotion","Infant Formula","Gripe Water","Nipple Cream","Prenatal Vitamins","Pregnancy Test Kit","Maternity Pads","Baby Powder"]],
["Sexual & Reproductive Health","🩺",["Male Condoms","Female Condoms","Emergency Contraceptive","Oral Contraceptive Pills","Ovulation Test Kit","Lubricant Gel","Feminine Wash","Pregnancy Test Strips","HIV Self-Test Kit","Yeast Infection Treatment"]],
["First Aid & Devices","🩹",["Plasters / Band-Aids","Bandage Roll","Cotton Wool","Antiseptic Solution","Surgical Gloves","Face Masks","Hand Sanitiser","Syringes & Needles","Wound Dressing","Cold/Hot Pack"]],
["Personal Care","🪥",["Toothpaste","Toothbrush","Mouthwash","Deodorant","Sanitary Pads","Hair Care Oil","Body Soap","Cotton Buds","Eye Drops","Ear Drops"]]
];
DATA.push(
["Balms & Topical Relief","🧴",["Aboniki Balm","Vilicin Balm","Loko","Mentholatum","Masterplast Oriental Balm","Tiger Balm White Ointment","Benchiebest Mentholated Balm","Olbas Oil 12ml","Olbas for Children 12ml","Vicks VapoRub","Clove Oil","Arnicare","Xylocaine Spray","Emla 5% Cream","Czocain Gel","BabyRub Cosmetic"]],
["Piles, Veins & Wound Care","🩹",["AnuSol Plus HC","AnuSol Ointment","AnuSol Suppositories","AnuSol Cream","Germoloids","Germoloids Suppositories","Preparation H","Dr. Meyer\u2019s Pilex","Anudol Suppositories","Daflon 500mg","Phlebodia","NeoHealar","Prontosan Wound Solution","Wosan Povidone Iodine Solution","Elastoplast Sensitive"]]
);
const add = (c, arr) => DATA.find(d => d[0] === c)[2].push(...arr);
add("Cold, Cough & Allergy", ["Piriton 4mg","Loratadine Dispersible 10mg","Loranax Tablets","Zyncet","Atadyn","Allevia 120mg","Asmanol-F","Snuffle Babe","Spiriva Respimat (Rx)"]);
add("Digestive Health", ["Motilium","Domperidone 10mg","No-Spa","Imodium Classic","Imodium 2mg","Ondansetron 8mg (Rx)"]);
add("Pain & Fever", ["Prednisolone 5mg (Rx)","Voltaren 100mg"]);
add("Sexual & Reproductive Health", ["Vagisil"]);
add("Vitamins & Supplements", ["Wellman Original (30 tablets)","Wellman 50+ (30 tablets)","Wellman 70+ (30 tablets)","Wellman Plus Omega 3·6·9 (56 tablets)","Nature’s Field Vitamin E 1000IU (100 softgels)","Tocovid Suprabio 200mg (30 softgels)"]);
add("Heart, BP & Diabetes", ["Accu-Chek Active Glucose Monitor","Rapid Blood Pressure Monitor"]);
add("Baby & Mother", ["Aptamil 4 Growing Up Milk (2–3 years)"]);
add("Balms & Topical Relief", ["ThermoGel","Volini Gel","Deep Freeze Cold Gel","Bengay","Lofnac Roll-On","Voltarol","Zetgel","OsteoFlex Cream","Flexitol Heel Balm","Hirudoid","Bonjela Gel","Bonjela Cool Mint Gel","Jungle Formula Maximum Insect Repellent","Jungle Formula Strong Insect Repellent"]);
add("Skin Care", ["Palmer’s Coconut Oil Repairing Conditioner","Sudocrem","Anthisan Cream","After Bite Classic","Ivermectin Cream","Emxidine Gel","Epiderm Lotion","Hydrocortisone Cream","Dermazin (Rx)","Advantan (Rx)","Synalar-N (Rx)"]);
add("Cold, Cough & Allergy", ["Loratyn-10","Allergin Syrup","Promethazine","Carbocisteine Capsules","Sominex","Montral (Rx)","Montiget (Rx)","Seretide Diskus (Rx)","Saltrol Inhaler (Rx)"]);
add("Digestive Health", ["Avomine"]);
add("Pain & Fever", ["Predicure (Rx)"]);

add("Cold, Cough & Allergy", ["Strepsils Honey & Lemon Lozenges","Strepsils Extra Lozenges","Difflam Lozenges","Halls Mentho-Lyptus Lozenges","Tyrozets Lozenges","Saline Nasal Drops","Otrivin Nasal Spray"]);
add("First Aid & Devices", ["Artificial Tears Eye Drops","Ear Wax Removal Drops","Nebuliser Machine","Malaria Rapid Test Kit","Typhoid Rapid Test Kit","Urine Test Strips","Hepatitis B Test Kit"]);
const TOPS = [["Prescription Only Medications (POMs)","🛡️"],["Over the Counter Medications (OTCs)","💊"],["Lozenges","🍬"],["Creams/Ointments","🧴"],["Eye/Ear/Nasal Drops & Sprays","👁️"],["Dietary/Herbal Supplements","🌿"],["Medical Devices","🩺"],["Diagnostic Test Kits","🧪"],["Sexual Health","❤️"],["Wound Care/Dressings","🩹"]];
const RULES = [
  [/\(rx\)|metronidazole|fluconazole/i, 0],
  [/test kit|test strip|pregnancy test|ovulation|self-test|rapid test|test cassette/i, 7],
  [/monitor|thermometer|glucometer|oximeter|lancet|syringe|nebuli|face mask|glove|scissor|stethoscope|spacer|needle/i, 6],
  [/lozenge|strepsils|difflam|halls|tyrozets/i, 2],
  [/eye drops|ear drops|ear wax|nasal|snuffle|tears/i, 4],
  [/condom|contracepti|lubricant|feminine wash|vagisil|yeast infection|hiv/i, 8],
  [/plaster|band-aid|bandage|cotton wool|antiseptic|wound|dressing|elastoplast|povidone|iodine|neohealar|prontosan|hot\/cold|cold\/hot/i, 9],
  [/vitamin|omega|zinc|calcium|iron|folic|magnesium|cod liver|probiotic|prenatal|multivitamin|wellman|tocovid|formula|gripe|aptamil|fish oil/i, 5],
  [/cream|ointment|gel|balm|lotion|oil|roll-on|suppositor|conditioner|butter|jelly|powder|soap|wash|sunscreen|rub|spray|repellent|emulgel|hirudoid|sudocrem/i, 3]
];
const DROP = ["Hydrocortisone Cream","Baby Diapers","Baby Wipes","Toothbrush","Deodorant","Cotton Buds","Hair Care Oil","Body Soap","Maternity Pads","Baby Powder"];
const items = DATA.flatMap(([sub,i,l]) => l.filter(n => !DROP.includes(n)).map(n0 => {
  let k = 1; for (const [re,t] of RULES) if (re.test(n0)) { k = t; break; }
  const n = (k === 0 && !/\(rx\)/i.test(n0)) ? n0 + " (Rx)" : n0;
  return {n, c: TOPS[k][0], sub, i};
}));
