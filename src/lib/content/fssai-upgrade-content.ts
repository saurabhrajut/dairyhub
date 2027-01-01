// FSSAI upgrade topics (2027-01-01): licensing/FoSCoS, Schedule 4 hygiene,
// sampling and analysis, labelling, penalties, compliance checklist.
// Numbers verified against FSSAI/FoSCoS official material and the FSS Act.
// Licensing tiers reflect the FoSCoS Kind of Business eligibility updated
// 01.04.2026. Always check the latest gazette before compliance use.

export type FssaiUpgradeSection = {
  title: string;
  p?: string;
  list?: string[];
  table?: { headers: string[]; rows: string[][] };
};

export type FssaiUpgradeTopic = {
  title: string;
  intro: string;
  sections: FssaiUpgradeSection[];
};

export const fssaiUpgradeContent: Record<
  "hi" | "en",
  Record<string, FssaiUpgradeTopic>
> = {
  hi: {
    licensing: {
      title: "Licensing, Registration aur FoSCoS",
      intro:
        "Har food business ko shuru karne se pehle FSSAI registration ya licence chahiye (FSS Act Section 31). Application sirf <b>FoSCoS</b> portal (foscos.fssai.gov.in) par hoti hai — purana FLRS system band hai. Licence ka 14-digit number label par aur premises par display karna mandatory hai.",
      sections: [
        {
          title: "Dairy Unit ke liye Category (FoSCoS, 01.04.2026 se updated)",
          table: {
            headers: ["Category", "Annual Turnover", "Fee / Saal"],
            rows: [
              ["Basic Registration (Form A)", "Rs. 1.5 crore tak", "Rs. 100"],
              ["State Licence (Form B)", "Rs. 1.5 crore se zyada, Rs. 50 crore tak", "Rs. 5,000"],
              ["Central Licence (Form B)", "Rs. 50 crore se zyada", "Rs. 7,500"],
            ],
          },
          list: [
            "<b>Petty milkman / milk vendor:</b> Registration category me aata hai, turnover limit ke andar.",
            "<b>Central licence turnover se alag bhi mandatory</b> hai importers, exporters/100% EOU, e-commerce FBO, proprietary food aur health supplement banane walon, aur multi-state business ke head office ke liye.",
            "Har alag premises/unit ke liye alag licence ya registration chahiye. Head office ka central licence unit ke licence ki jagah nahi leta.",
            "Category hamesha FoSCoS par latest Kind of Business eligibility se confirm karo, kyunki limits amendment se badalti hain.",
          ],
        },
        {
          title: "FoSCoS par Apply karne ke Steps",
          list: [
            "<b>Step 1:</b> foscos.fssai.gov.in par account banao aur Kind of Business (KoB) sahi chuno — dairy unit ke liye 'Dairy units' category.",
            "<b>Step 2:</b> Form A (registration) ya Form B (licence) bharo: premises, products, capacity, responsible person.",
            "<b>Step 3:</b> Documents upload karo — ID/address proof, premises proof, food safety management plan, water test report, list of products.",
            "<b>Step 4:</b> Fee online pay karo. Application Food Safety Officer / Designated Officer ke paas inspection ke liye jaati hai.",
            "<b>Step 5:</b> Inspection me Schedule 4 hygiene conditions check hoti hain. Kami mili to rectification ka time milta hai, phir licence issue hota hai.",
            "<b>Annual return:</b> Licensed manufacturers/importers ko Form D-1 har saal 31 May tak FoSCoS par file karna hota hai.",
          ],
        },
        {
          title: "Scientific Wajah — Licence kyun Zaroori hai",
          p: "Doodh high water activity (aw lagbhag 0.99) aur near-neutral pH (6.6-6.8) wala food hai, isliye bacteria isme bahut tez badhte hain. Licence system ka matlab hai ki har dairy unit ek traceable, inspectable premises hai jahan temperature control, potable water, pest control aur trained food handlers verify ho sakte hain. Bina licence ke product ka source trace nahi hota, aur recall impossible ho jata hai.",
        },
      ],
    },
    schedule4: {
      title: "Schedule 4 — Hygiene aur Sanitation (GMP/GHP)",
      intro:
        "Licensing Regulations ke <b>Schedule 4</b> me har licensed food business ke liye sanitary aur hygienic requirements diye hain. Ye plant ke roz ke kaam ka legal base hai — FSSAI inspection isi par hota hai.",
      sections: [
        {
          title: "Premises aur Equipment",
          list: [
            "Plant ki location pollution source se door, drainage sahi, floors/walls washable aur crack-free hone chahiye.",
            "Food contact surfaces food-grade stainless steel (SS 304/316) ki hon, rust aur coating peel na ho.",
            "Raw aur finished product ke flow me cross-contamination na ho — one-way flow rakho, raw area se finished area me bina hygiene step ke entry nahi.",
            "Cold storage aur chillers me calibrated thermometer, temperature record roz maintain karo.",
          ],
        },
        {
          title: "Water, Cleaning aur Pest Control",
          list: [
            "<b>Potable water:</b> Processing me sirf peene layak paani. Water test report NABL lab se periodically karwana hota hai.",
            "<b>CIP/Cleaning:</b> Equipment ke liye written cleaning schedule, chemical concentration aur contact time record ke saath. Cleaning ke baad rinse water ka pH neutral check karo.",
            "<b>Pest control:</b> Licensed pest control operator se contract, bait map aur service records. Plant ke andar chemical spray food contact surface par kabhi nahi.",
            "<b>Waste:</b> Solid/liquid waste ka alag disposal, ETP jahan applicable ho. Drain me doodh behna BOD load badhata hai.",
          ],
        },
        {
          title: "Food Handlers ki Hygiene",
          list: [
            "Har food handler ka medical fitness certificate aur periodic health check.",
            "Hair cap, apron, gloves jahan zaroori; haath dhona entry par aur har break ke baad — soap + sanitizer.",
            "Bimari (bukhar, dast, jaundice, skin infection) wala handler food handling se door rakho.",
            "FoSTaC training: har licensed unit me kam se kam ek trained Food Safety Supervisor hona chahiye.",
          ],
        },
        {
          title: "Records jo Inspection me Maange Jaate hain",
          list: [
            "Licence display, Form D-1 annual return, water test report, pest control records, medical certificates, FoSTaC certificate.",
            "Raw milk reception records (fat/SNF, temperature, platform tests), pasteurization charts, CIP records, dispatch records.",
            "Traceability: batch/lot number se raw material se finished product tak ka link ek ghante me nikalna chahiye.",
          ],
        },
      ],
    },
    sampling: {
      title: "Sampling, Analysis aur Food Analyst",
      intro:
        "FSSAI ka enforcement sampling par chalta hai. Food Safety Officer (FSO) Section 38 ke tahat sample le sakta hai, aur analysis notified Food Analyst / NABL accredited lab me hota hai.",
      sections: [
        {
          title: "Sample Lene ki Prakriya",
          list: [
            "FSO sample ko parts me baant kar seal karta hai — ek part Food Analyst ko, bache hue parts Designated Officer ke paas rehte hain taaki appeal/re-test ho sake.",
            "Sample par label: product, date, jagah, FBO ka naam, FSO ke sign. FBO ko sample lene ki notice (Form V) di jaati hai.",
            "Perishable dairy sample cold chain me lab bheja jata hai taaki microbial count raste me na badhe.",
            "Report aane par agar sample sub-standard/misbranded/unsafe nikla to adjudication ya prosecution shuru hota hai. FBO ko referral lab se re-analysis mangne ka haq hai, prescribed time ke andar.",
          ],
        },
        {
          title: "Plant ke liye Scientific Sampling Rules",
          list: [
            "<b>Representative sample:</b> Tanker/tank ko achhe se mix karke, upar-neeche dono jagah se lo. Bina mix kiye fat upar aa jata hai aur sample galat aata hai.",
            "<b>Sample bottle:</b> Saaf, dry, sterile (micro ke liye). Chemical test ke liye preservative sirf prescribed ho tabhi.",
            "<b>Temperature:</b> Sample 0-4 degree C par rakho, freeze mat karo jab tak method na kahe. Der se test = acidity badhi hui milegi.",
            "<b>Duplicate aur retention sample:</b> Har batch ka retention sample shelf life tak rakho taaki complaint aaye to wahi batch test ho sake.",
          ],
        },
        {
          title: "Sub-standard, Misbranded, Unsafe — Fark",
          table: {
            headers: ["Category", "Matlab", "Example (Dairy)"],
            rows: [
              ["Sub-standard", "Standard se neeche, lekin unsafe nahi", "Toned milk me fat 2.8% (limit 3.0%)"],
              ["Misbranded", "Label galat ya gumrah karne wala", "Frozen dessert ko 'Ice Cream' likhna"],
              ["Unsafe", "Sehat ke liye hanikarak", "Doodh me formalin, detergent, zyada aflatoxin M1"],
            ],
          },
        },
      ],
    },
    labelling: {
      title: "Labelling Regulations 2020 — Dairy Label Checklist",
      intro:
        "Food Safety and Standards (Labelling and Display) Regulations, 2020 ke tahat pre-packaged dairy product ke label par neeche wali jaankari mandatory hai. Label galat = misbranded food.",
      sections: [
        {
          title: "Label par Mandatory Jaankari",
          list: [
            "Product ka naam (standard naam, jaise 'Toned Milk', 'Paneer') aur brand naam.",
            "Ingredients ki list descending order me, allergen declaration (milk ek major allergen hai).",
            "Nutritional information per 100 g/ml: energy, protein, carbohydrate, total sugar, added sugar, total fat, saturated fat, trans fat, cholesterol, sodium.",
            "Veg logo (hara dot), net quantity, batch/lot number, manufacturing/packing date, best before / use by date.",
            "FBO ka naam-pata, <b>FSSAI licence number</b> aur FSSAI logo, consumer care details.",
            "Storage condition (jaise 'Store at 4 degree C or below') aur use ke instructions jahan zaroori hon.",
          ],
        },
        {
          title: "Claims ke Rules",
          list: [
            "'High protein', 'low fat', 'no added sugar' jaise nutrition claims sirf tab jab product prescribed criteria pura kare.",
            "Health claims (bimari theek karne wale daave) bina approval ke nahi. Advertisement bhi label ke barabar zimmedari rakhta hai.",
            "Analogue product par dairy naam nahi chalega — 'Frozen Dessert', 'Dairy Analogue' saaf likhna hoga.",
            "Front-of-pack par high fat/sugar/salt ki jaankari ke rules samay ke saath badalte hain — latest amendment check karo.",
          ],
        },
      ],
    },
    penalties: {
      title: "Penalties aur Punishment (FSS Act Chapter IX)",
      intro:
        "Galti ki gambhirta ke hisaab se penalty badhti hai. Neeche maximum limits hain; asal penalty adjudicating officer / court tay karta hai. Jan Vishwas Amendment 2023 ke baad kuch provisions decriminalise hue hain — latest text hamesha check karo.",
      sections: [
        {
          title: "Monetary Penalties",
          table: {
            headers: ["Section", "Galti", "Maximum Penalty"],
            rows: [
              ["50", "Maangi gayi nature/quality ka food na dena", "Rs. 5 lakh"],
              ["51", "Sub-standard food", "Rs. 5 lakh"],
              ["52", "Misbranded food", "Rs. 3 lakh"],
              ["53", "Misleading advertisement", "Rs. 10 lakh"],
              ["54", "Extraneous matter (bahari cheez)", "Rs. 1 lakh"],
              ["56", "Unhygienic conditions me processing", "Rs. 1 lakh"],
            ],
          },
        },
        {
          title: "Unsafe Food — Section 59",
          table: {
            headers: ["Nuksaan", "Saza (Maximum)"],
            rows: [
              ["Koi injury nahi", "Jail aur fine, Section 59 ke tahat (amended text check karo)"],
              ["Non-grievous injury", "1 saal tak jail + Rs. 3 lakh tak fine"],
              ["Grievous injury", "6 saal tak jail + Rs. 5 lakh tak fine"],
              ["Death", "Kam se kam 7 saal, umar qaid tak + kam se kam Rs. 10 lakh fine"],
            ],
          },
          list: [
            "<b>Bina licence business:</b> Section 63 ke tahat bhaari monetary penalty (Jan Vishwas 2023 ke baad decriminalised, Rs. 10 lakh tak).",
            "<b>FSO ko rokna/dhamkana:</b> Section 62 — 3 mahine tak jail + Rs. 1 lakh tak fine.",
            "Repeat offence par saza dugni ho sakti hai aur licence cancel ho sakta hai (Section 64).",
          ],
        },
      ],
    },
    complianceChecklist: {
      title: "Compliance Checklist aur Common Galtiyan",
      intro:
        "Roz ke plant kaam me ye checklist FSSAI inspection aur audit dono me kaam aati hai. Pehle wo galtiyan jo sabse zyada pakdi jaati hain.",
      sections: [
        {
          title: "Sabse Common Non-Compliances",
          list: [
            "Licence expire/renewal pending, ya licence par product category add nahi karwayi.",
            "Label par purana licence number, galat best-before, ya nutrition table purane format me.",
            "Water test report, medical certificate ya pest control record expire.",
            "Pasteurization chart/record me gap, CIP record copy-paste jaisa ek jaisa roz.",
            "Raw milk platform test record nahi, ya fat/SNF payment record se match nahi karta.",
            "Cold store temperature record me roz ek hi value — auditor turant pakad leta hai.",
          ],
        },
        {
          title: "Har Mahine ki Self-Check",
          list: [
            "Licence validity aur FoSCoS par details (premises, products, capacity) updated hain ya nahi.",
            "Calibration: thermometer, weighing scale, fat/SNF analyzer (milkoscan) ki calibration due date.",
            "Retention samples, complaint register aur recall mock-drill ka record.",
            "Training records: naye handlers ka medical + FoSTaC supervisor valid hai ya nahi.",
            "Label stock: purane label naye regulation se match karte hain ya nahi, khaas kar nutrition aur claims.",
          ],
        },
        {
          title: "Scientific Deep Point — Limit ke Peeche ki Wajah",
          list: [
            "<b>Fat/SNF dono alag-alag pass</b> karne hote hain. Sirf total solids milana kaafi nahi, kyunki paani milakar SNF girta hai aur cream nikalne se fat girta hai — dono alag adulteration pakadte hain.",
            "<b>Phosphatase negative</b> matlab pasteurization temperature-time pura mila. Enzyme heat se inactivate hota hai, isliye ye process ka saboot hai, sirf temperature chart ka nahi.",
            "<b>Freezing point</b> doodh ke dissolved lactose aur salts se banta hai. Paani milte hi freezing point 0 degree C ki taraf badhta hai — isliye cryoscopy added water ka sabse pakka test hai.",
            "<b>RM value</b> ghee me volatile fatty acids (butyric acid) naapta hai jo sirf milk fat me hote hain. Vegetable oil milte hi RM gir jata hai.",
          ],
        },
      ],
    },
  },
  en: {
    licensing: {
      title: "Licensing, Registration and FoSCoS",
      intro:
        "Every food business needs FSSAI registration or a licence before starting (FSS Act Section 31). Applications are filed only on the <b>FoSCoS</b> portal (foscos.fssai.gov.in); the old FLRS system is closed. The 14-digit licence number must be printed on labels and displayed at the premises.",
      sections: [
        {
          title: "Category for a Dairy Unit (FoSCoS, updated 01.04.2026)",
          table: {
            headers: ["Category", "Annual Turnover", "Fee / Year"],
            rows: [
              ["Basic Registration (Form A)", "Up to Rs. 1.5 crore", "Rs. 100"],
              ["State Licence (Form B)", "Above Rs. 1.5 crore, up to Rs. 50 crore", "Rs. 5,000"],
              ["Central Licence (Form B)", "Above Rs. 50 crore", "Rs. 7,500"],
            ],
          },
          list: [
            "<b>Petty milkman / milk vendor:</b> falls in the registration category within the turnover limit.",
            "<b>Central licence is also mandatory regardless of turnover</b> for importers, exporters/100% EOUs, e-commerce FBOs, proprietary food and health supplement makers, and the head office of a multi-state business.",
            "Each separate premises/unit needs its own licence or registration. A head-office central licence does not replace unit licences.",
            "Always confirm the category against the latest Kind of Business eligibility on FoSCoS, because limits change by amendment.",
          ],
        },
        {
          title: "Steps to Apply on FoSCoS",
          list: [
            "<b>Step 1:</b> Create an account on foscos.fssai.gov.in and choose the correct Kind of Business (KoB); for a dairy unit, the 'Dairy units' category.",
            "<b>Step 2:</b> Fill Form A (registration) or Form B (licence): premises, products, capacity, responsible person.",
            "<b>Step 3:</b> Upload documents: ID/address proof, premises proof, food safety management plan, water test report, list of products.",
            "<b>Step 4:</b> Pay the fee online. The application goes to the Food Safety Officer / Designated Officer for inspection.",
            "<b>Step 5:</b> Inspection checks Schedule 4 hygiene conditions. Gaps get rectification time, then the licence is issued.",
            "<b>Annual return:</b> Licensed manufacturers/importers must file Form D-1 on FoSCoS every year by 31 May.",
          ],
        },
        {
          title: "The Science Behind Licensing",
          p: "Milk has high water activity (aw about 0.99) and near-neutral pH (6.6-6.8), so bacteria multiply very fast in it. Licensing makes every dairy unit a traceable, inspectable premises where temperature control, potable water, pest control and trained food handlers can be verified. Without a licence the product source cannot be traced and a recall becomes impossible.",
        },
      ],
    },
    schedule4: {
      title: "Schedule 4 — Hygiene and Sanitation (GMP/GHP)",
      intro:
        "<b>Schedule 4</b> of the Licensing Regulations sets the sanitary and hygienic requirements for every licensed food business. It is the legal base of daily plant work and of every FSSAI inspection.",
      sections: [
        {
          title: "Premises and Equipment",
          list: [
            "Plant location away from pollution sources, proper drainage, washable crack-free floors and walls.",
            "Food contact surfaces in food-grade stainless steel (SS 304/316), with no rust or peeling coating.",
            "No cross-contamination between raw and finished product flow: keep one-way flow, no entry from raw area to finished area without a hygiene step.",
            "Calibrated thermometers in cold stores and chillers, with daily temperature records.",
          ],
        },
        {
          title: "Water, Cleaning and Pest Control",
          list: [
            "<b>Potable water:</b> only drinking-quality water in processing, with periodic water test reports from a NABL lab.",
            "<b>CIP/cleaning:</b> written cleaning schedule with chemical concentration and contact time records. Check rinse water pH is neutral after cleaning.",
            "<b>Pest control:</b> contract with a licensed pest control operator, bait map and service records. Never spray chemicals on food contact surfaces inside the plant.",
            "<b>Waste:</b> separate solid/liquid waste disposal, ETP where applicable. Milk going down the drain raises BOD load sharply.",
          ],
        },
        {
          title: "Food Handler Hygiene",
          list: [
            "Medical fitness certificate and periodic health checks for every food handler.",
            "Hair cap, apron and gloves where needed; hand washing at entry and after every break, soap plus sanitizer.",
            "Keep handlers with illness (fever, diarrhoea, jaundice, skin infection) away from food handling.",
            "FoSTaC training: at least one trained Food Safety Supervisor in every licensed unit.",
          ],
        },
        {
          title: "Records Asked for in Inspection",
          list: [
            "Licence display, Form D-1 annual return, water test report, pest control records, medical certificates, FoSTaC certificate.",
            "Raw milk reception records (fat/SNF, temperature, platform tests), pasteurization charts, CIP records, dispatch records.",
            "Traceability: the link from batch/lot number to raw material and finished product should come out within an hour.",
          ],
        },
      ],
    },
    sampling: {
      title: "Sampling, Analysis and the Food Analyst",
      intro:
        "FSSAI enforcement runs on sampling. A Food Safety Officer (FSO) can take samples under Section 38, and analysis is done by a notified Food Analyst / NABL accredited laboratory.",
      sections: [
        {
          title: "How a Sample Is Taken",
          list: [
            "The FSO divides and seals the sample into parts: one part goes to the Food Analyst, the remaining parts stay with the Designated Officer so appeal/re-test is possible.",
            "The sample label carries product, date, place, FBO name and the FSO signature. The FBO receives notice of sampling (Form V).",
            "Perishable dairy samples travel to the lab in cold chain so the microbial count does not rise on the way.",
            "If the report finds the sample sub-standard, misbranded or unsafe, adjudication or prosecution begins. The FBO has the right to seek re-analysis from a referral lab within the prescribed time.",
          ],
        },
        {
          title: "Scientific Sampling Rules for the Plant",
          list: [
            "<b>Representative sample:</b> mix the tanker/tank well and draw from top and bottom. Without mixing, fat rises and the sample reads wrong.",
            "<b>Sample bottle:</b> clean, dry and sterile for microbiology. Preservative for chemical tests only when prescribed.",
            "<b>Temperature:</b> hold the sample at 0-4 degree C and do not freeze unless the method says so. Delayed testing shows inflated acidity.",
            "<b>Duplicate and retention samples:</b> keep a retention sample of every batch up to shelf life so a complaint can be tested on the same batch.",
          ],
        },
        {
          title: "Sub-standard, Misbranded, Unsafe — the Difference",
          table: {
            headers: ["Category", "Meaning", "Dairy Example"],
            rows: [
              ["Sub-standard", "Below the standard, but not unsafe", "Toned milk fat 2.8% (limit 3.0%)"],
              ["Misbranded", "False or misleading label", "Calling frozen dessert 'Ice Cream'"],
              ["Unsafe", "Injurious to health", "Formalin or detergent in milk, excess aflatoxin M1"],
            ],
          },
        },
      ],
    },
    labelling: {
      title: "Labelling Regulations 2020 — Dairy Label Checklist",
      intro:
        "Under the Food Safety and Standards (Labelling and Display) Regulations, 2020, the following information is mandatory on a pre-packaged dairy label. A wrong label means misbranded food.",
      sections: [
        {
          title: "Mandatory Label Information",
          list: [
            "Product name (the standard name, such as 'Toned Milk', 'Paneer') and brand name.",
            "Ingredient list in descending order, with allergen declaration (milk is a major allergen).",
            "Nutrition information per 100 g/ml: energy, protein, carbohydrate, total sugar, added sugar, total fat, saturated fat, trans fat, cholesterol, sodium.",
            "Veg logo (green dot), net quantity, batch/lot number, manufacturing/packing date, best before / use by date.",
            "FBO name and address, <b>FSSAI licence number</b> and FSSAI logo, consumer care details.",
            "Storage condition (such as 'Store at 4 degree C or below') and use instructions where needed.",
          ],
        },
        {
          title: "Rules for Claims",
          list: [
            "Nutrition claims like 'high protein', 'low fat' or 'no added sugar' only when the product meets the prescribed criteria.",
            "No health claims (disease-cure promises) without approval. An advertisement carries the same responsibility as the label.",
            "Dairy names cannot be used for analogue products: 'Frozen Dessert' or 'Dairy Analogue' must be stated clearly.",
            "Front-of-pack high fat/sugar/salt information rules change over time: check the latest amendment.",
          ],
        },
      ],
    },
    penalties: {
      title: "Penalties and Punishment (FSS Act Chapter IX)",
      intro:
        "Penalty rises with the seriousness of the offence. The figures below are maximum limits; the adjudicating officer or court decides the actual penalty. Some provisions were decriminalised by the Jan Vishwas Amendment 2023: always check the latest text.",
      sections: [
        {
          title: "Monetary Penalties",
          table: {
            headers: ["Section", "Offence", "Maximum Penalty"],
            rows: [
              ["50", "Food not of the nature/quality demanded", "Rs. 5 lakh"],
              ["51", "Sub-standard food", "Rs. 5 lakh"],
              ["52", "Misbranded food", "Rs. 3 lakh"],
              ["53", "Misleading advertisement", "Rs. 10 lakh"],
              ["54", "Extraneous matter", "Rs. 1 lakh"],
              ["56", "Processing under unhygienic conditions", "Rs. 1 lakh"],
            ],
          },
        },
        {
          title: "Unsafe Food — Section 59",
          table: {
            headers: ["Harm", "Punishment (Maximum)"],
            rows: [
              ["No injury", "Imprisonment and fine under Section 59 (check amended text)"],
              ["Non-grievous injury", "Up to 1 year imprisonment + fine up to Rs. 3 lakh"],
              ["Grievous injury", "Up to 6 years imprisonment + fine up to Rs. 5 lakh"],
              ["Death", "Minimum 7 years, extendable to life + fine of at least Rs. 10 lakh"],
            ],
          },
          list: [
            "<b>Business without licence:</b> heavy monetary penalty under Section 63 (decriminalised after Jan Vishwas 2023, up to Rs. 10 lakh).",
            "<b>Obstructing/threatening an FSO:</b> Section 62, up to 3 months imprisonment + fine up to Rs. 1 lakh.",
            "A repeat offence can double the punishment and lead to licence cancellation (Section 64).",
          ],
        },
      ],
    },
    complianceChecklist: {
      title: "Compliance Checklist and Common Mistakes",
      intro:
        "This checklist serves both FSSAI inspection and internal audit in daily plant work, starting with the mistakes caught most often.",
      sections: [
        {
          title: "Most Common Non-Compliances",
          list: [
            "Licence expired or renewal pending, or a product category not added to the licence.",
            "Old licence number on the label, wrong best-before, or nutrition table in the old format.",
            "Expired water test report, medical certificate or pest control record.",
            "Gaps in pasteurization charts/records, or CIP records that look copy-pasted identical every day.",
            "No raw milk platform test records, or fat/SNF not matching payment records.",
            "The same cold store temperature value recorded every day: an auditor spots it instantly.",
          ],
        },
        {
          title: "Monthly Self-Check",
          list: [
            "Licence validity, and whether FoSCoS details (premises, products, capacity) are updated.",
            "Calibration due dates: thermometers, weighing scales, fat/SNF analyzer (milkoscan).",
            "Retention samples, complaint register and recall mock-drill record.",
            "Training records: medical fitness of new handlers and a valid FoSTaC supervisor.",
            "Label stock: whether old labels still match the current regulation, especially nutrition and claims.",
          ],
        },
        {
          title: "Scientific Deep Point — Why the Limit Exists",
          list: [
            "<b>Fat and SNF must pass independently.</b> Matching total solids is not enough, because added water drops SNF and cream removal drops fat: the two limits catch two different adulterations.",
            "<b>Negative phosphatase</b> proves the pasteurization temperature-time was actually achieved. The enzyme is inactivated by heat, so it is evidence of the process, not just of a temperature chart.",
            "<b>Freezing point</b> comes from dissolved lactose and salts in milk. Added water moves it towards 0 degree C, which is why cryoscopy is the surest added-water test.",
            "<b>RM value</b> measures volatile fatty acids (butyric acid) found only in milk fat. Vegetable oil adulteration pulls the RM value down.",
          ],
        },
      ],
    },
  },
};
