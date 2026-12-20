// Sarathi offline brain — zero API, works in web + Android bundle.
// Retrieval over curated dairy/food knowledge + calculator intents.
// Language: 'Hinglish' | 'English' (auto-detected when user writes Hinglish).

export type SarathiLang = "Haryanvi" | "Hinglish" | "English";

export interface SarathiAnswer {
  text: string;
  suggestions: string[];
  links: { label: string; href: string }[];
  matched: boolean;
}

const HINGLISH_WORDS = [
  "kya", "kaise", "kitna", "kitni", "kyun", "kyu", "hai", "hain", "mera", "meri",
  "doodh", "dahi", "makkhan", "milawat", "batao", "bata", "karna", "chahiye",
  "wala", "wali", "mein", "me", "ka", "ki", "ke", "nahi", "bhai", "yaar",
  "samjhao", "hota", "hoti", "banana", "banaye", "check", "karo", "karu",
];

export function detectLanguage(message: string, selected: string): SarathiLang {
  // App me jo language select hai, jawab hamesha usi me.
  // Hinglish select = Sarathi Haryanvi boli me jawab dega (user ki training).
  if (selected === "Haryanvi" || selected === "Hinglish" || selected === "hi") return "Haryanvi";
  if (selected === "English" || selected === "en") return "English";
  const words = message.toLowerCase().split(/[^a-z]+/);
  return words.filter((w) => HINGLISH_WORDS.includes(w)).length >= 2 ? "Haryanvi" : "English";
}


// Haryanvi style: Hinglish select hone par Sarathi Haryanvi boli me jawab deta
// hai — "bhai", "ar", "se", "konya", "ke", "manne", "tanne" wala desi andaaz,
// technical shabd aur number bilkul waise hi rehte hain.
export function toHaryanvi(text: string): string {
  let t = text;
  const swaps: Array<[RegExp, string]> = [
    [/\bNamaste\b/g, "Ram Ram"],
    [/\bdost\b/gi, "bhai"],
    [/\bDost\b/g, "Bhai"],
    [/\baur\b/gi, "ar"],
    [/\bhai\b/gi, "se"],
    [/\bhain\b/gi, "se"],
    [/\bhoon\b/gi, "su"],
    [/\bnahi\b/gi, "konya"],
    [/\bkya\b/gi, "ke"],
    [/\bkaise\b/gi, "kis tarah"],
    [/\bkyun\b/gi, "kyu"],
    [/\bmujhe\b/gi, "manne"],
    [/\btumhe\b/gi, "tanne"],
    [/\btumhara\b/gi, "tera"],
    [/\btumhari\b/gi, "teri"],
    [/\btum\b/gi, "tu"],
    [/\baapka\b/gi, "tera"],
    [/\baapki\b/gi, "teri"],
    [/\baap\b/gi, "tu"],
    [/\bkar raha\b/gi, "kar rya"],
    [/\bkar rahi\b/gi, "kar ryi"],
    [/\bkhol raha\b/gi, "khol rya"],
    [/\bho gaya\b/gi, "ho gya"],
    [/\bho gayi\b/gi, "ho gyi"],
    [/\bkar diya\b/gi, "kar diya se"],
    [/\bkhol diya\b/gi, "khol diya se"],
    [/\bkar do\b/gi, "kar de"],
    [/\bbolo\b/gi, "bol"],
    [/\bbatao\b/gi, "bata"],
    [/\bbata do\b/gi, "bata de"],
    [/\bchahiye\b/gi, "chahiye se"],
    [/\bmein\b/gi, "me"],
    [/\bwala\b/gi, "aala"],
    [/\bwali\b/gi, "aali"],
    [/\bchalte hain\b/gi, "chale se"],
    [/\bkar sakta\b/gi, "kar saku"],
    [/\bde sakta\b/gi, "de saku"],
    [/\bdeta hoon\b/gi, "deta su"],
    [/\bkarta hoon\b/gi, "karta su"],
    [/\blagbhag\b/gi, "lagbhag"],
  ];
  for (const [re, rep] of swaps) t = t.replace(re, rep);
  return t;
}

interface KB {
  keys: string[];
  slug?: string;
  label: string;
  en: string;
  hi: string;
  followEn: string[];
  followHi: string[];
}

const KB: KB[] = [
  {
    keys: ["snf", "clr", "lactometer", "richmond", "total solids", "ts "],
    slug: "lab-calculations", label: "Lab Calculations",
    en: "**SNF (Solids-Not-Fat)** is everything in milk except fat and water — protein, lactose and minerals. Two formulas are used in India:\n• **Richmond:** SNF = CLR/4 + 0.21×Fat + 0.36\n• **Modified/Pricing:** SNF = CLR/4 + 0.25×Fat + 0.72\nCLR is the corrected lactometer reading at 27°C. Give me your CLR and fat values and I will calculate both instantly — no calculator hunting, friend. 😄",
    hi: "**SNF** matlab doodh me fat aur paani chhod kar baaki sab — protein, lactose, minerals. India me do formula chalte hain:\n• **Richmond:** SNF = CLR/4 + 0.21×Fat + 0.36\n• **Modified/Pricing:** SNF = CLR/4 + 0.25×Fat + 0.72\nCLR matlab 27°C par corrected lactometer reading. Apna CLR aur fat bata do, dono formula se turant calculate kar dunga — calculator dhundhne ki tension khatam, dost! 😄",
    followEn: ["CLR 28 fat 4.5 SNF?", "How to check milk adulteration?", "What is standardization?"],
    followHi: ["CLR 28 fat 4.5 SNF kitna?", "Doodh me milawat kaise check karein?", "Standardization kya hota hai?"],
  },
  {
    keys: ["fat", "gerber", "butyrometer", "cream"],
    slug: "compositional-analysis", label: "Compositional Analysis",
    en: "**Milk fat** is tested by the Gerber method: 10 ml sulphuric acid + 10.75 ml milk + 1 ml amyl alcohol in a butyrometer, centrifuge, then read the fat column directly in %. Cow milk is typically 3.5–4.5% fat, buffalo 6–8%. FSSAI minimum: cow milk 3.2% fat / 8.3% SNF, buffalo 5.0% / 9.0% (verify the latest amendment on fssai.gov.in). Fat is money in dairy — literally, payment runs on it! 💰",
    hi: "**Doodh ka fat** Gerber method se test hota hai: butyrometer me 10 ml sulphuric acid + 10.75 ml doodh + 1 ml amyl alcohol, centrifuge karo, fat column seedha % me padho. Cow milk me aam taur par 3.5–4.5% fat, buffalo me 6–8%. FSSAI minimum: cow 3.2% fat / 8.3% SNF, buffalo 5.0% / 9.0% (latest amendment fssai.gov.in par verify kar lena). Dairy me fat hi paisa hai dost — payment isi par chalta hai! 💰",
    followEn: ["CLR 28 fat 4.5 SNF?", "How is paneer made?", "FSSAI standards for toned milk?"],
    followHi: ["CLR 28 fat 4.5 SNF kitna?", "Paneer kaise banta hai?", "Toned milk ke FSSAI standards?"],
  },
  {
    keys: ["adulteration", "milawat", "urea", "detergent", "starch", "synthetic milk", "nakli"],
    slug: "adulteration", label: "Adulteration Detection",
    en: "Common **milk adulterants** and quick tests:\n• **Water** — lactometer/CLR drops, freezing point rises\n• **Urea** — DMAB reagent gives yellow colour\n• **Starch** — iodine turns blue-black\n• **Detergent** — methylene blue test, excess froth\n• **Neutralizers (soda)** — rosalic acid test turns pink\nScreening test first, then a confirmatory test before rejecting a consignment — one test alone can give false positives. The Adulteration section has full procedures with sensitivity and references. 🕵️",
    hi: "**Doodh ki milawat** aur quick tests:\n• **Paani** — CLR gir jata hai, freezing point badh jata hai\n• **Urea** — DMAB reagent se peela rang\n• **Starch** — iodine se neela-kaala rang\n• **Detergent** — methylene blue test, zyada jhaag\n• **Soda (neutralizer)** — rosalic acid se gulabi rang\nPehle screening test, phir confirmatory test — ek test par consignment reject mat karna, false positive bhi hota hai. Adulteration section me poori procedure references ke saath hai. 🕵️",
    followEn: ["What is HACCP?", "CLR 28 fat 4.5 SNF?", "How is ghee purity tested?"],
    followHi: ["HACCP kya hota hai?", "CLR 28 fat 4.5 SNF kitna?", "Ghee ki shuddhata kaise check karein?"],
  },
  {
    keys: ["paneer", "chhena", "chenna"],
    slug: "products-processing", label: "Products Processing",
    en: "**Paneer making:** standardize milk (about 4.5% fat), heat to 85–90°C, cool to 70°C, coagulate with 1–2% citric acid solution till clear whey separates, drain, press 15–20 min, chill in water. Yield is roughly 18–20 kg per 100 litres. FSSAI: paneer moisture max 60%, fat on dry matter min 50%. Soft paneer ka secret? Overheating mat karo — rubber ban jayega! 😄",
    hi: "**Paneer banana:** doodh standardize karo (lagbhag 4.5% fat), 85–90°C garam karke 70°C par thanda karo, 1–2% citric acid solution se phado jab tak saaf whey alag na ho, chhano, 15–20 min press karo, paani me thanda karo. 100 litre me lagbhag 18–20 kg paneer banta hai. FSSAI: moisture max 60%, dry matter par fat min 50%. Soft paneer ka secret? Zyada garam mat karo — rubber ban jayega! 😄",
    followEn: ["How is cheese different from paneer?", "What is standardization?", "FSSAI standards for paneer?"],
    followHi: ["Cheese aur paneer me kya farak hai?", "Standardization kya hota hai?", "Paneer ke FSSAI standards?"],
  },
  {
    keys: ["ghee", "rm value", "reichert", "polenske", "baudouin"],
    slug: "compositional-analysis", label: "Compositional Analysis",
    en: "**Ghee purity tests:** Reichert-Meissl (RM) value min 28 for most regions, Polenske value 1.0–2.0, Baudouin test detects sesame/vanaspati (pink colour = positive), BR reading at 40°C is 40–43. Ghee is about 99.5%+ fat with a smoke point near 250°C. If RM value drops, someone has been generous with cheap oil — pakda gaya! 🔍",
    hi: "**Ghee ki shuddhata tests:** Reichert-Meissl (RM) value zyadaatar regions me min 28, Polenske value 1.0–2.0, Baudouin test vanaspati pakadta hai (gulabi rang = positive), 40°C par BR reading 40–43. Ghee lagbhag 99.5%+ fat hota hai, smoke point kareeb 250°C. RM value gira matlab kisi ne sasta tel milaya hai — pakda gaya! 🔍",
    followEn: ["How is butter made?", "Milk adulteration tests?", "What is HACCP?"],
    followHi: ["Makkhan kaise banta hai?", "Doodh milawat tests?", "HACCP kya hota hai?"],
  },
  {
    keys: ["haccp", "ccp", "food safety", "hazard"],
    slug: "quality-concepts", label: "Quality Concepts",
    en: "**HACCP** = Hazard Analysis and Critical Control Points. 7 principles: hazard analysis → CCPs → critical limits → monitoring → corrective action → verification → records. In pasteurised milk, the pasteuriser (≥72°C for 15 s, HTST) is CCP-1 and seal integrity is usually CCP-2. Quality Concepts section me full worked HACCP plan table hai — exam aur audit dono me kaam aayega. 📋",
    hi: "**HACCP** matlab Hazard Analysis and Critical Control Points. 7 principles: hazard analysis → CCP → critical limits → monitoring → corrective action → verification → records. Pasteurised doodh me pasteuriser (≥72°C, 15 second HTST) CCP-1 hota hai aur seal integrity aam taur par CCP-2. Quality Concepts section me poora worked HACCP plan table hai — exam aur audit dono me kaam aayega. 📋",
    followEn: ["What is pasteurization?", "What is CIP?", "FSSAI standards for milk?"],
    followHi: ["Pasteurization kya hota hai?", "CIP kya hota hai?", "Doodh ke FSSAI standards?"],
  },
  {
    keys: ["pasteur", "htst", "uht", "steriliz"],
    slug: "dairy-processing", label: "Dairy Processing",
    en: "**Pasteurization** kills pathogens without cooking the milk:\n• **HTST:** 72°C for 15 seconds (most common)\n• **LTLT/batch:** 63°C for 30 minutes\n• **UHT:** 135–150°C for 2–5 seconds, aseptic pack, months of shelf life\nAlkaline phosphatase test negative = pasteurization proper hua. FDV (flow diversion valve) under-temperature milk ko wapas bhej deta hai — plant ka chowkidar! 🛡️",
    hi: "**Pasteurization** doodh ko pakaye bina germs maarta hai:\n• **HTST:** 72°C, 15 second (sabse common)\n• **LTLT/batch:** 63°C, 30 minute\n• **UHT:** 135–150°C, 2–5 second, aseptic pack, mahino ki shelf life\nAlkaline phosphatase test negative matlab pasteurization sahi hua. FDV kam temperature wale doodh ko wapas bhej deta hai — plant ka chowkidar! 🛡️",
    followEn: ["What is HACCP?", "How does a separator work?", "What is homogenization?"],
    followHi: ["HACCP kya hota hai?", "Separator kaise kaam karta hai?", "Homogenization kya hota hai?"],
  },
  {
    keys: ["standardization", "standardisation", "pearson", "toned", "double toned", "skim"],
    slug: "advanced-standardization", label: "Advanced Standardization",
    en: "**Standardization** adjusts fat/SNF to the legal target — e.g. toned milk 3.0% fat / 8.5% SNF, double toned 1.5% / 9.0%, full cream 6.0% / 9.0%. Pearson square gives mixing proportions of two streams. Give me quantities and fat values, or use the Advanced Standardization calculator in Tools — it even warns before issuing a QA certificate if the batch is off-target. 🎯",
    hi: "**Standardization** matlab fat/SNF ko legal target par lana — jaise toned milk 3.0% fat / 8.5% SNF, double toned 1.5% / 9.0%, full cream 6.0% / 9.0%. Pearson square do streams milane ka ratio deta hai. Quantity aur fat bata do, ya Tools me Advanced Standardization calculator use karo — batch off-target ho to certificate se pehle warning bhi deta hai. 🎯",
    followEn: ["CLR 28 fat 4.5 SNF?", "FSSAI standards for toned milk?", "How is paneer made?"],
    followHi: ["CLR 28 fat 4.5 SNF kitna?", "Toned milk FSSAI standards?", "Paneer kaise banta hai?"],
  },
  {
    keys: ["fssai", "standard", "regulation", "legal", "limit"],
    slug: "fssai-standards", label: "FSSAI Standards",
    en: "**FSSAI milk standards** (Food Products Standards and Food Additives Regulations, 2011, Regulation 2.1): cow milk min 3.2% fat / 8.3% SNF, buffalo 5.0% / 9.0%, toned 3.0% / 8.5%, double toned 1.5% / 9.0%, full cream 6.0% / 9.0%, skimmed max 0.5% fat / 8.7% SNF. Always verify the latest amendment at fssai.gov.in before an audit — rules update hote rehte hain, dost. 📜",
    hi: "**FSSAI doodh standards** (Food Products Standards Regulations, 2011, Regulation 2.1): cow milk min 3.2% fat / 8.3% SNF, buffalo 5.0% / 9.0%, toned 3.0% / 8.5%, double toned 1.5% / 9.0%, full cream 6.0% / 9.0%, skimmed max 0.5% fat / 8.7% SNF. Audit se pehle latest amendment fssai.gov.in par zaroor verify karna — rules update hote rehte hain dost. 📜",
    followEn: ["What is HACCP?", "Milk adulteration tests?", "What is standardization?"],
    followHi: ["HACCP kya hota hai?", "Milawat tests?", "Standardization kya hota hai?"],
  },
  {
    keys: ["cip", "cleaning", "caustic", "sanitiz", "sanitis"],
    slug: "cip-process", label: "CIP Process",
    en: "**CIP (Cleaning-In-Place)** typical cycle: pre-rinse → caustic circulation (1.5–2% NaOH, 70–80°C) → rinse → acid (0.5–1% HNO₃) → rinse → sanitizer. Remember **TACT**: Time, Action (flow velocity ~1.5 m/s), Concentration, Temperature. CIP sahi to product safe — safai hi aadhi quality hai! ✨",
    hi: "**CIP (Cleaning-In-Place)** ka typical cycle: pre-rinse → caustic circulation (1.5–2% NaOH, 70–80°C) → rinse → acid (0.5–1% HNO₃) → rinse → sanitizer. **TACT** yaad rakho: Time, Action (flow ~1.5 m/s), Concentration, Temperature. CIP sahi to product safe — safai hi aadhi quality hai dost! ✨",
    followEn: ["What is HACCP?", "What is pasteurization?", "ETP kya hota hai?"],
    followHi: ["HACCP kya hota hai?", "Pasteurization kya hota hai?", "ETP kya hota hai?"],
  },
  {
    keys: ["protein", "casein", "kjeldahl", "whey"],
    slug: "milk-chemistry", label: "Milk Chemistry",
    en: "Milk **protein** is about 3.2–3.5%: roughly 80% **casein** (in micelles with calcium phosphate, κ-casein hairy layer outside) and 20% **whey proteins** (β-lactoglobulin, α-lactalbumin). Kjeldahl measures nitrogen × 6.38 = protein. Casein micelle ka diagram Milk Chemistry → Protein Chemistry me hai, dekhna zaroor — chhota sa gola, bada kaam! 🔬",
    hi: "Doodh me **protein** lagbhag 3.2–3.5% hota hai: kareeb 80% **casein** (micelle ke roop me, bahar κ-casein ki hairy layer) aur 20% **whey protein**. Kjeldahl me nitrogen × 6.38 = protein. Casein micelle ka diagram Milk Chemistry → Protein Chemistry me hai, zaroor dekhna — chhota sa gola, bada kaam! 🔬",
    followEn: ["How is paneer made?", "What is lactose?", "CLR 28 fat 4.5 SNF?"],
    followHi: ["Paneer kaise banta hai?", "Lactose kya hota hai?", "CLR 28 fat 4.5 SNF kitna?"],
  },
  {
    keys: ["lactose", "sugar"],
    slug: "milk-chemistry", label: "Milk Chemistry",
    en: "**Lactose** is milk sugar, about 4.6–4.9% in cow milk. It gives slight sweetness and feeds starter cultures in dahi/cheese making. In concentrated products it can crystallize and cause sandy texture — seeding with fine lactose crystals controls crystal size in condensed milk. Meetha hai, par zyada meetha bhi problem hai! 🍬",
    hi: "**Lactose** doodh ki cheeni hai, cow milk me lagbhag 4.6–4.9%. Halki mithaas deti hai aur dahi/cheese ke starter culture ka khana hai. Concentrated products me crystallize hokar sandy texture de sakti hai — condensed milk me fine lactose seed daalkar crystal size control karte hain. Meethi hai, par zyada meethi bhi problem hai! 🍬",
    followEn: ["How is dahi made?", "What is casein?", "Ice cream overrun kya hai?"],
    followHi: ["Dahi kaise banta hai?", "Casein kya hota hai?", "Ice cream overrun kya hai?"],
  },
  {
    keys: ["dahi", "curd", "yogurt", "yoghurt", "starter"],
    slug: "products-processing", label: "Products Processing",
    en: "**Dahi making:** heat milk to 85–90°C (hold 10–15 min for body), cool to 42–43°C, inoculate 1–2% starter culture, incubate undisturbed till acidity reaches about 0.7–0.8% lactic acid, then chill. FSSAI dahi: min 3.0% fat / 8.5% SNF (for the standard category). Culture ko disturb kiya to dahi rooth jata hai — whey alag! 😄",
    hi: "**Dahi banana:** doodh 85–90°C garam karo (body ke liye 10–15 min rakho), 42–43°C thanda karke 1–2% starter culture milao, bina hilaye jamne do jab tak acidity 0.7–0.8% lactic acid na ho, phir thanda karo. FSSAI dahi: min 3.0% fat / 8.5% SNF. Culture ko hilaya to dahi rooth jata hai — whey alag ho jata hai! 😄",
    followEn: ["How is paneer made?", "What is lactose?", "Butter kaise banta hai?"],
    followHi: ["Paneer kaise banta hai?", "Lactose kya hota hai?", "Makkhan kaise banta hai?"],
  },
  {
    keys: ["butter", "makkhan", "churning", "churn"],
    slug: "dairy-processing", label: "Dairy Processing",
    en: "**Butter making:** cream (35–40% fat) is ripened, churned till fat globules clump and buttermilk separates (phase inversion: oil-in-water becomes water-in-oil), then washed, salted and worked. FSSAI table butter: min 80% fat, max 16% moisture. Churning me sabr chahiye dost — jaldi ki to cream hi reh jayegi! 🧈",
    hi: "**Makkhan banana:** cream (35–40% fat) ko ripen karke churn karte hain jab tak fat globules judkar buttermilk alag na ho (phase inversion), phir wash, namak aur working. FSSAI table butter: min 80% fat, max 16% moisture. Churning me sabr chahiye dost — jaldi ki to cream hi reh jayegi! 🧈",
    followEn: ["How is ghee tested?", "What is homogenization?", "Paneer kaise banta hai?"],
    followHi: ["Ghee test kaise hota hai?", "Homogenization kya hota hai?", "Paneer kaise banta hai?"],
  },
  {
    keys: ["cheese", "mozzarella", "rennet"],
    slug: "products-processing", label: "Products Processing",
    en: "**Cheese** vs paneer: cheese uses rennet/starter culture, curd is cooked, pressed and ripened (days to months) — flavour develops with age. Paneer is acid-coagulated and eaten fresh. Mozzarella is a pasta-filata cheese: curd is stretched in hot water, isiliye pizza par woh lambi cheese pull aati hai! 🍕",
    hi: "**Cheese** vs paneer: cheese me rennet/starter culture lagta hai, curd cook-press karke ripen karte hain (dino se mahino tak) — umar ke saath flavour badhta hai. Paneer acid se phat-ta hai aur fresh khaya jata hai. Mozzarella pasta-filata cheese hai: curd garam paani me stretch hota hai, isiliye pizza par woh lambi cheese pull aati hai! 🍕",
    followEn: ["How is paneer made?", "What is casein?", "What is HACCP?"],
    followHi: ["Paneer kaise banta hai?", "Casein kya hota hai?", "HACCP kya hota hai?"],
  },
  {
    keys: ["ice cream", "overrun", "freezer"],
    slug: "products-processing", label: "Products Processing",
    en: "**Ice cream overrun** is the air whipped in: Overrun % = (volume of ice cream − volume of mix) / volume of mix × 100. Typical 70–100% for premium, up to about 120% for economy. Mix is pasteurized, homogenized, aged at 4°C, then frozen with continuous whipping. Hawa free hai, par overrun zyada to quality gayi! 🍦",
    hi: "**Ice cream overrun** matlab andar bhari hawa: Overrun % = (ice cream ka volume − mix ka volume) / mix ka volume × 100. Premium me 70–100%, economy me lagbhag 120% tak. Mix pasteurize, homogenize, 4°C par age, phir whip karte hue freeze. Hawa free hai dost, par overrun zyada to quality gayi! 🍦",
    followEn: ["What is homogenization?", "How is dahi made?", "What is lactose?"],
    followHi: ["Homogenization kya hota hai?", "Dahi kaise banta hai?", "Lactose kya hota hai?"],
  },
  {
    keys: ["homogen"],
    slug: "dairy-processing", label: "Dairy Processing",
    en: "**Homogenization** forces milk at high pressure (typically 150–200 bar, two-stage) through a narrow valve gap, breaking fat globules from ~3.5 µm to under 1 µm so cream does not rise. Done at 60–65°C, usually before/after pasteurization in the line. Cream upar nahi aayegi, par chai me malai dhundhne wale naraz ho jayenge! 😄",
    hi: "**Homogenization** me doodh ko high pressure (aam taur par 150–200 bar, two-stage) se tang valve gap se nikala jata hai, fat globules ~3.5 µm se 1 µm se chhote ho jate hain, isliye cream upar nahi aati. 60–65°C par karte hain. Cream upar nahi aayegi, par chai me malai dhundhne wale naraz ho jayenge! 😄",
    followEn: ["What is pasteurization?", "Separator kaise kaam karta hai?", "What is standardization?"],
    followHi: ["Pasteurization kya hota hai?", "Separator kaise kaam karta hai?", "Standardization kya hota hai?"],
  },
  {
    keys: ["separator", "separation", "skim milk machine", "clarifier"],
    slug: "dairy-processing", label: "Dairy Processing",
    en: "A **cream separator** is a disc-stack centrifuge spinning at 6,000–10,000 rpm. Heavier skim milk moves outward, lighter cream collects near the centre — gravity ka bada bhai, centrifugal force! Separation is best at 40–50°C. Clarifier similar hai, bas woh gandagi/sediment nikalta hai. 🌀",
    hi: "**Cream separator** disc-stack centrifuge hai, 6,000–10,000 rpm par ghoomta hai. Bhari skim milk bahar ki taraf, halki cream beech me ikatthi — gravity ka bada bhai, centrifugal force! Separation 40–50°C par best hota hai. Clarifier bhi aisa hi hai, bas woh gandagi nikalta hai. 🌀",
    followEn: ["What is homogenization?", "Butter kaise banta hai?", "What is standardization?"],
    followHi: ["Homogenization kya hota hai?", "Makkhan kaise banta hai?", "Standardization kya hota hai?"],
  },
  {
    keys: ["spray dry", "milk powder", "powder", "dryer"],
    slug: "products-processing", label: "Products Processing",
    en: "**Milk powder** is made by concentrating milk in an evaporator (to about 45–50% total solids), then spray drying: atomized droplets meet hot air (inlet ~180–200°C, outlet ~80–90°C) and dry in seconds. Skim milk powder moisture is typically max 4%. Doodh hawa me udta hai aur powder bankar girta hai — magic nahi, engineering hai! ✨",
    hi: "**Milk powder** banane me pehle evaporator me doodh concentrate karte hain (lagbhag 45–50% total solids), phir spray drying: chhoti boondein garam hawa (inlet ~180–200°C, outlet ~80–90°C) me seconds me sookh jati hain. Skim milk powder me moisture aam taur par max 4%. Doodh hawa me udta hai aur powder bankar girta hai — magic nahi dost, engineering hai! ✨",
    followEn: ["What is evaporation?", "Membrane filtration kya hai?", "What is standardization?"],
    followHi: ["Evaporation kya hota hai?", "Membrane filtration kya hai?", "Standardization kya hota hai?"],
  },
  {
    keys: ["microb", "spc", "plate count", "coliform", "bacteria", "tntc"],
    slug: "microbiology", label: "Microbiology",
    en: "**SPC (Standard Plate Count)** estimates total viable bacteria: serial dilutions, pour plate, incubate 37°C for 48 h, count plates with 30–300 colonies. More than 300 = TNTC (too numerous to count), fewer than 30 = TFTC. Pasteurised milk should have low counts and coliforms absent in 0.1 ml. Chhote germs, bade rules! 🦠",
    hi: "**SPC (Standard Plate Count)** se total bacteria gin-te hain: serial dilution, pour plate, 37°C par 48 ghante incubate, 30–300 colonies wali plate count karo. 300 se zyada = TNTC, 30 se kam = TFTC. Pasteurised doodh me count kam aur coliform 0.1 ml me absent hona chahiye. Chhote germs, bade rules dost! 🦠",
    followEn: ["What is pasteurization?", "What is HACCP?", "Autoclave kaise kaam karta hai?"],
    followHi: ["Pasteurization kya hota hai?", "HACCP kya hota hai?", "Autoclave kaise kaam karta hai?"],
  },
  {
    keys: ["autoclave", "incubator", "lab equipment", "equipment"],
    slug: "lab-equipments", label: "Lab Equipments",
    en: "**Autoclave** sterilizes with saturated steam at 121°C and 15 psi for 15–20 minutes — media, glassware, sab sterile. Lab Equipments section me sab 53 equipments ke outside + inside parts wale labelled diagrams hain. Koi specific equipment batao, usi ka kaam samjha dunga! 🧪",
    hi: "**Autoclave** 121°C aur 15 psi saturated steam se 15–20 minute me sterilize karta hai — media, glassware sab sterile. Lab Equipments section me sab 53 equipments ke bahar + andar parts wale labelled diagrams hain. Koi specific equipment batao dost, usi ka kaam samjha dunga! 🧪",
    followEn: ["SPC test kaise hota hai?", "What is Kjeldahl method?", "pH meter calibration?"],
    followHi: ["SPC test kaise hota hai?", "Kjeldahl method kya hai?", "pH meter calibration kaise karein?"],
  },
  {
    keys: ["acidity", "ph", "sour", "khatta"],
    slug: "lab-calculations", label: "Lab Calculations",
    en: "Fresh milk **acidity** is about 0.13–0.16% lactic acid (natural acidity), pH 6.6–6.8. Titratable acidity: titrate 10 ml milk with 0.1 N NaOH using phenolphthalein; % lactic acid = titre (ml) × 0.09. Acidity zyada matlab bacteria ne party kar li — doodh phatne wala hai! 🍋",
    hi: "Taaze doodh ki **acidity** lagbhag 0.13–0.16% lactic acid hoti hai, pH 6.6–6.8. Titratable acidity: 10 ml doodh ko 0.1 N NaOH se titrate karo; % lactic acid = titre (ml) × 0.09. Acidity zyada matlab bacteria ne party kar li dost — doodh phatne wala hai! 🍋",
    followEn: ["CLR 28 fat 4.5 SNF?", "Dahi kaise banta hai?", "Milk adulteration tests?"],
    followHi: ["CLR 28 fat 4.5 SNF kitna?", "Dahi kaise banta hai?", "Milawat tests?"],
  },
  {
    keys: ["job", "naukri", "vacancy", "career", "interview"],
    slug: "dairy-jobs", label: "Dairy Jobs",
    en: "Jobs ke liye homepage ka **Jobs** button dabao — wahan real live dairy/food jobs hain, India/Official/Global tabs ke saath, roz update hoti hain. Interview preparation ke liye yahin Gyan AI mode me mock interview bhi hai. Naukri pakki karne ka pehla step: sahi jagah apply karna! 💼",
    hi: "Naukri ke liye homepage ka **Jobs** button dabao dost — wahan real live dairy/food jobs hain, India/Official/Global tabs ke saath, roz update hoti hain. Interview ki taiyari ke liye yahin Gyan AI mode me mock interview bhi hai. Naukri pakki karne ka pehla step: sahi jagah apply karna! 💼",
    followEn: ["What is HACCP?", "Interview me kya puchte hain?", "CLR 28 fat 4.5 SNF?"],
    followHi: ["HACCP kya hota hai?", "Interview me kya puchte hain?", "CLR 28 fat 4.5 SNF kitna?"],
  },
  {
    keys: ["etp", "effluent", "bod", "cod", "waste water", "wastewater"],
    slug: "etp", label: "ETP",
    en: "**ETP (Effluent Treatment Plant)** treats dairy wastewater: screening → equalization → aeration (activated sludge, microbes eat BOD) → secondary clarifier → disinfection. Dairy effluent BOD can be 800–1,500 mg/L, discharge limit is typically 30 mg/L BOD for inland surface water (verify current CPCB/state norms). Plant ka kachra, nadi ka dushman — ETP uska ilaaj hai! 💧",
    hi: "**ETP (Effluent Treatment Plant)** dairy ke gande paani ko saaf karta hai: screening → equalization → aeration (microbes BOD khate hain) → clarifier → disinfection. Dairy effluent ka BOD 800–1,500 mg/L tak hota hai, discharge limit aam taur par 30 mg/L hai (current CPCB/state norms verify kar lena). Plant ka kachra nadi ka dushman hai dost — ETP uska ilaaj hai! 💧",
    followEn: ["What is CIP?", "What is HACCP?", "Water testing kaise hota hai?"],
    followHi: ["CIP kya hota hai?", "HACCP kya hota hai?", "Water testing kaise hota hai?"],
  },
  {
    keys: ["freezing point", "cryoscope", "added water"],
    slug: "lab-calculations", label: "Lab Calculations",
    en: "Milk **freezing point** is about −0.540°C (Hortvet). Added water pushes it towards 0°C, so a cryoscope is the most reliable added-water test. Roughly, every 1% added water raises freezing point by about 0.0054°C. Paani milaya? Cryoscope pakad lega, jhooth nahi chalega! 🥶",
    hi: "Doodh ka **freezing point** lagbhag −0.540°C hota hai. Paani milane se ye 0°C ki taraf badhta hai, isliye cryoscope added-water ka sabse bharosemand test hai. Har 1% paani par freezing point kareeb 0.0054°C badh jata hai. Paani milaya? Cryoscope pakad lega dost, jhooth nahi chalega! 🥶",
    followEn: ["Milk adulteration tests?", "CLR 28 fat 4.5 SNF?", "What is HACCP?"],
    followHi: ["Milawat tests?", "CLR 28 fat 4.5 SNF kitna?", "HACCP kya hota hai?"],
  },
];

function num(message: string, label: RegExp): number | null {
  const m = message.match(label);
  return m ? parseFloat(m[1]) : null;
}

function calculatorAnswer(message: string, lang: SarathiLang): SarathiAnswer | null {
  const msg = message.toLowerCase();
  const clr = num(msg, /clr[^0-9]*([0-9]+(?:\.[0-9]+)?)/);
  const fat = num(msg, /fat[^0-9]*([0-9]+(?:\.[0-9]+)?)/);
  if (clr !== null && fat !== null && /(snf|ts|total solids|kitna|calculate|nikalo)/.test(msg)) {
    const richmond = clr / 4 + 0.21 * fat + 0.36 + 1e-9;
    const modified = clr / 4 + 0.25 * fat + 0.72;
    const text = lang !== "English"
      ? `Lo dost, calculation ready hai! 🧮\nCLR **${clr}**, Fat **${fat}%**\n• **Richmond formula:** SNF = ${clr}/4 + 0.21×${fat} + 0.36 = **${richmond.toFixed(2)}%** (TS = ${(richmond + fat).toFixed(2)}%)\n• **Modified/Pricing formula:** SNF = ${clr}/4 + 0.25×${fat} + 0.72 = **${modified.toFixed(2)}%** (TS = ${(modified + fat).toFixed(2)}%)\nDifference ${(modified - richmond).toFixed(2)}% hai — payment me kaunsa formula chal raha hai, ye pehle confirm kar lena, wahi asli paisa hai! 💰`
      : `Here you go, friend! 🧮\nCLR **${clr}**, Fat **${fat}%**\n• **Richmond:** SNF = ${clr}/4 + 0.21×${fat} + 0.36 = **${richmond.toFixed(2)}%** (TS = ${(richmond + fat).toFixed(2)}%)\n• **Modified/Pricing:** SNF = ${clr}/4 + 0.25×${fat} + 0.72 = **${modified.toFixed(2)}%** (TS = ${(modified + fat).toFixed(2)}%)\nDifference is ${(modified - richmond).toFixed(2)}% — confirm which formula your payment uses, that is where the money hides! 💰`;
    return {
      text, matched: true,
      suggestions: lang !== "English" ? ["Standardization kya hota hai?", "Milawat kaise check karein?"] : ["What is standardization?", "How to check adulteration?"],
      links: [{ label: "Lab Calculations", href: "/?topic=lab-calculations" }],
    };
  }
  // Pearson square: "1000 litre 4.5 fat ko 3.0 fat banana skim 0.1" style
  const qty = num(msg, /([0-9]+(?:\.[0-9]+)?)\s*(?:litre|liter|ltr|kg)/);
  const target = num(msg, /(?:target|banana|chahiye|to)\D*([0-9]+(?:\.[0-9]+)?)\s*%?\s*fat/);
  if (qty !== null && fat !== null && target !== null && fat > target) {
    const skimFat = 0.1;
    const skimQty = (qty * (fat - target)) / (target - skimFat);
    const text = lang !== "English"
      ? `Pearson square laga diya dost! 🧮\n**${qty} litre** doodh (${fat}% fat) ko **${target}% fat** karne ke liye lagbhag **${skimQty.toFixed(1)} litre skim milk** (0.1% fat) milana padega. Total ho jayega ${(qty + skimQty).toFixed(1)} litre. SNF bhi check kar lena, sirf fat milana kaafi nahi hota! 🎯`
      : `Pearson square done, friend! 🧮\nTo bring **${qty} litres** at ${fat}% fat down to **${target}% fat**, add about **${skimQty.toFixed(1)} litres of skim milk** (0.1% fat). Total becomes ${(qty + skimQty).toFixed(1)} litres. Check SNF too — fat alone does not make legal milk! 🎯`;
    return {
      text, matched: true,
      suggestions: lang !== "English" ? ["CLR 28 fat 4.5 SNF kitna?"] : ["CLR 28 fat 4.5 SNF?"],
      links: [{ label: "Advanced Standardization", href: "/?topic=advanced-standardization" }],
    };
  }
  return null;
}

export function isCalculatorQuestion(message: string): boolean {
  return calculatorAnswer(message, "English") !== null;
}

function sarathiBrainInner(
  message: string,
  selectedLanguage: string,
  userName: string = "Dost",
): SarathiAnswer {
  const lang = detectLanguage(message, selectedLanguage);
  const msg = message.toLowerCase().trim();
  const first = userName.split(" ")[0] || "Dost";

  const calc = calculatorAnswer(message, lang);
  if (calc) return calc;

  if (/^(hi|hello|hey|namaste|namaskar|oye|yo)\b/.test(msg)) {
    return {
      matched: true,
      text: lang !== "English"
        ? `Namaste ${first} dost! 🙏 Main **Sarathi**, tumhara dairy wala dost. Fat, SNF, paneer, milawat, HACCP — kuch bhi pucho. Calculation bhi kar deta hoon, jaise "CLR 28 fat 4.5 SNF kitna?" 😄`
        : `Hello ${first}, friend! 🙏 I am **Sarathi**, your dairy companion. Ask me about fat, SNF, paneer, adulteration, HACCP — I even calculate, try "CLR 28 fat 4.5 SNF?" 😄`,
      suggestions: lang !== "English"
        ? ["CLR 28 fat 4.5 SNF kitna?", "Doodh me milawat kaise check karein?", "Paneer kaise banta hai?"]
        : ["CLR 28 fat 4.5 SNF?", "How to check milk adulteration?", "How is paneer made?"],
      links: [],
    };
  }
  if (/(joke|hasao|funny|mazak)/.test(msg)) {
    return {
      matched: true,
      text: lang !== "English"
        ? `Ek lactometer ne doodh se kaha: "Tum kitne bhi paani mila lo, main tumhari asliyat naap hi lunga!" 🥛🤣 Aur sunau, ya koi dairy sawal hai dost?`
        : `The lactometer told the milk: "Add all the water you want, I will still measure your truth!" 🥛🤣 Want another one, or shall we talk dairy, friend?`,
      suggestions: lang !== "English" ? ["CLR 28 fat 4.5 SNF kitna?", "HACCP kya hota hai?"] : ["CLR 28 fat 4.5 SNF?", "What is HACCP?"],
      links: [],
    };
  }
  if (/(who are you|tum kaun|aap kaun|your name|tumhara naam)/.test(msg)) {
    return {
      matched: true,
      text: lang !== "English"
        ? `Main **Sarathi** hoon dost — DairyHub ka apna chatbot. Offline bhi chalta hoon, online free AI mile to aur smart ho jata hoon. Dairy/food ka koi bhi sawal pucho! 🤖`
        : `I am **Sarathi**, DairyHub's own chatbot. I work offline too, and get smarter when free online AI is available. Ask me anything dairy or food! 🤖`,
      suggestions: lang !== "English" ? ["Paneer kaise banta hai?", "Milawat tests?"] : ["How is paneer made?", "Adulteration tests?"],
      links: [],
    };
  }

  let best: KB | null = null;
  let bestScore = 0;
  for (const entry of KB) {
    let score = 0;
    for (const k of entry.keys) if (msg.includes(k)) score += k.length;
    if (score > bestScore) { bestScore = score; best = entry; }
  }
  if (best && bestScore >= 3) {
    return {
      matched: true,
      text: lang !== "English" ? best.hi : best.en,
      suggestions: lang !== "English" ? best.followHi : best.followEn,
      links: best.slug ? [{ label: best.label, href: `/?topic=${best.slug}` }] : [],
    };
  }

  return {
    matched: false,
    text: lang !== "English"
      ? `Dost, is sawal ka pakka jawab mere offline dimaag me nahi mila — galat gyaan dene se accha hai sach bol dun! 😅 Dairy/food se juda sawal thoda aur clear karke pucho, jaise fat, SNF, paneer, ghee, milawat, HACCP, CIP, FSSAI. Calculation chahiye to values bata do, turant kar dunga.`
      : `Friend, my offline brain does not have a certain answer for that — better honest than wrong! 😅 Ask me something dairy/food with a keyword like fat, SNF, paneer, ghee, adulteration, HACCP, CIP or FSSAI. For calculations, just give me the values.`,
    suggestions: lang !== "English"
      ? ["CLR 28 fat 4.5 SNF kitna?", "Paneer kaise banta hai?", "HACCP kya hota hai?"]
      : ["CLR 28 fat 4.5 SNF?", "How is paneer made?", "What is HACCP?"],
    links: [],
  };
}


export function sarathiBrain(
  message: string,
  selectedLanguage: string,
  userName: string = "Dost",
): SarathiAnswer {
  const ans = sarathiBrainInner(message, selectedLanguage, userName);
  if (detectLanguage(message, selectedLanguage) === "Haryanvi") {
    return { ...ans, text: toHaryanvi(ans.text) };
  }
  return ans;
}
