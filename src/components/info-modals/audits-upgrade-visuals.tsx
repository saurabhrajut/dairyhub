"use client";

// Audits upgrade (2026-12-21): real plant problems first — at-a-glance
// audit evidence flow, non-conformity severity, traceability mass balance,
// a practical checklist with action thresholds, troubleshooting of the
// findings auditors actually raise in dairy plants, and a long deep topic
// on audit science. Every number is identical in English and Hinglish;
// only the explanation language changes with the global language toggle.
// Limits marked typical are teaching starting points — the plant SOP,
// customer specification, certification scheme and law stay final.

type Lang = "hi" | "en";

const L = {
  hi: {
    glanceTitle: "Ek Nazar Mein — Audit Asliyat Me Kya Dhoondhta Hai",
    glanceCaption:
      "Auditor kagaz nahi, saboot dhoondhta hai: jo SOP me likha hai, wahi floor par ho raha hai ya nahi, aur record usi samay ka hai ya baad me banaya gaya. Neeche ke number dono language me same hain.",
    steps: [
      { name: "1. Document (SOP / Specification)", note: "Likha kya hai — limit, frequency, zimmedaar kaun. SOP purana ya bina approval = pehli finding.", color: "bg-sky-100 border-sky-300 text-sky-900" },
      { name: "2. Floor Observation (Asliyat)", note: "Operator wahi kar raha hai jo likha hai? Auditor bina bole dekhta hai — haath dhona, temperature check, label lagana.", color: "bg-amber-100 border-amber-300 text-amber-900" },
      { name: "3. Record (Saboot)", note: "Record usi time bhara gaya ya shift ke end me ek saath? Ek hi pen, ek hi handwriting, gol number (sab 4.0 °C) = shak.", color: "bg-orange-100 border-orange-300 text-orange-900" },
      { name: "4. Interview (Samajh)", note: "Operator se poochha jata hai: limit cross ho to kya karoge? Jawab na aaye to training sirf kagaz par hai.", color: "bg-purple-100 border-purple-300 text-purple-900" },
      { name: "5. Trend (Pattern)", note: "Ek din ka record nahi, 3 mahine ka trend — baar-baar wahi galti matlab system kamzor hai, aadmi nahi.", color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
      { name: "6. CAPA (Sudhaar)", note: "Correction (turant theek) + Corrective Action (kaaran khatm) + saboot ki dobara nahi hua. Sirf 'training de di' CAPA nahi hai.", color: "bg-red-100 border-red-300 text-red-900" },
    ],
    ncTitle: "Non-Conformity (NC) ki Gambhirta — Real Plant Examples",
    nc: [
      "Critical: pasteurizer divert kaam nahi kar raha, pathogen positive product dispatch, metal detector band karke production — turant rok, product hold",
      "Major: CCP record 2 din se missing, calibration 1 mahina overdue, mock recall me batch trace nahi hua — system fail ka saboot",
      "Minor: ek record me sign missing, label par ek digit galat lekin trace ho gaya, training record file me nahi mila",
      "Observation: gasket purani dikh rahi hai, drain ke paas halki badboo, SOP review date paas aa rahi hai — aaj theek karo, kal NC banega",
      "Ek hi minor baar-baar mile to major ban jata hai — auditor pattern dekhta hai, ek galti nahi",
    ],
    traceTitle: "Traceability + Mass Balance — Mock Recall ka Asli Test",
    trace: [
      "Ek step peeche (kis supplier ka doodh/powder) aur ek step aage (kis customer ko gaya) — batch code se dono taraf trace hona chahiye",
      "Mass balance example: 10,000 kg input → 9,850 kg product + 100 kg wastage/sample = 9,950 kg, farq 50 kg (0.5%) — samjhaya ja sake to pass",
      "Aam taur par 98–102% ke andar balance samjhane layak mana jata hai (typical) — isse bahar matlab record ya wastage jhootha hai",
      "Mock recall ka time note karo: batch dhoondhne me kitne ghante lage — jitna tez, utna majboot system (apna target khud fix karo)",
      "Rework kahan gaya, kis batch me mila — rework ka record na ho to poori traceability toot jaati hai",
    ],
    evidenceTitle: "Saboot ka Trikon (Evidence Triangle)",
    evidence: [
      "Kehna (interview) + Dikhna (observation) + Likha (record) — teeno ek baat kahein to audit pass",
      "Teeno me farq mile wahi finding hai: SOP me haath dhona 30 second, floor par 5 second, record me tick pehle se laga",
      "Photo/video saboot sabse majboot hota hai — auditor drain, ceiling, kone ki photo leta hai jahan safai nahi pahunchti",
      "Purana record sudhaarna ho to ek line kaato, sign + date karo — correction fluid ya page badalna data falsification mana jata hai",
    ],
    checkTitle: "Audit-Ready Checklist aur Action Thresholds (Real Plant)",
    checkIntro:
      "Audit ke ek din pehle ki taiyaari nahi chalti — ye roz/hafta/mahina ki aadat hai. Neeche wahi checklist hai jo auditor ke sawalon se pehle plant ko khud kar leni chahiye. Number dono language me same hain.",
    dailyTitle: "Roz / Hafta / Mahina Jaanch (Checklist)",
    checkHead: ["Kab", "Kya check karo", "Galat mile to pehla step"],
    checks: [
      ["Roz (har shift)", "CCP record usi time bhara hai ya nahi — pasteurization temperature/time, metal detector test piece check", "Record baad me bharna band karo, supervisor usi shift me sign kare"],
      ["Roz", "Cold store / chiller temperature record + thermometer calibration sticker date", "Temperature limit se upar = product hold + QA ko batao, record me chhupao mat"],
      ["Roz", "Personal hygiene: haath dhona, nail/jewellery, bimar karmchari ki report, visitor entry", "Bimar aadmi ko food area se hatao — yahi sabse aam critical finding hai"],
      ["Hafta (weekly)", "GMP round: drain, ceiling, light cover, pest signs, chemical store label, tooti tile/paint", "Photo ke saath list banao, zimmedaar + date fix karo — bina date ki list audit me fail hai"],
      ["Hafta", "Calibration due list: thermometer, weighing scale, pH meter, metal detector", "Due se pehle calibrate karo; overdue instrument ka record audit me bekaar mana jata hai"],
      ["Mahina (monthly)", "Mock recall + mass balance (98–102% typical) ek batch par, time note karke", "Trace na ho to batch coding system theek karo — ye major NC hai"],
      ["Mahina", "Internal audit ek area ka + purani NC ka CAPA band hua ya nahi, saboot ke saath", "CAPA sirf kagaz par band mat karo — floor par jaakar verify karo"],
      ["3 Mahina (quarterly)", "Trend review: micro, complaint, wastage, NC repeat — management review me", "Repeat NC ka matlab CAPA kamzor hai — kaaran dobara dhoondho (5-Why)"],
    ],
    threshTitle: "Action Threshold — Kab Rukna / Hold Karna Hai (Typical)",
    threshHead: ["Signal", "Threshold (typical)", "Action"],
    thresh: [
      ["Pasteurization CCP", "Temperature/time limit se neeche (jaise 72 °C / 15 second se kam)", "Divert + product hold, dobara pasteurize ya reject — dispatch bilkul nahi"],
      ["Metal detector", "Test piece (jaise Fe 1.5 mm, Non-Fe 2.0 mm, SS 2.5 mm typical) pakda na jaye", "Line roko, pichhla achha check ke baad ka product dobara chalao"],
      ["Cold store temperature", "Limit se upar (jaise chilled 4 °C se zyada) lambe samay tak", "Product hold, temperature history dekho, QA faisla kare — record sudhaaro mat"],
      ["Calibration", "Due date nikal gayi", "Instrument band karo ya turant calibrate — uske purane record par sawal uthega"],
      ["Mock recall / mass balance", "Batch trace na ho ya balance 98–102% se bahar (typical)", "Major NC samjho — coding/record system ka root cause nikalo"],
      ["Pathogen / antibiotic positive", "Ek bhi positive result", "Batch hold, dispatch roka hua wapas, kaaran + customer ko batana pad sakta hai"],
      ["Record me hera-pheri", "Correction fluid, ek saath bhare record, pehle se tick", "Data integrity finding — training + supervisor verification shuru karo"],
    ],
    threshNote:
      "Note: Upar ke number typical teaching example hain. Asli limit apne plant ki SOP, customer specification, certification scheme (jaise FSSC 22000 / ISO 22000) aur kanoon (FSSAI) se final hogi — audit wahi maangta hai jo tumne khud likha hai.",
    calcTitle: "Worked Examples — Audit me Poochhe Jaane Wale Hisaab",
    calc: [
      "Mass balance: Input 10,000 kg, product 9,850 kg, wastage + sample 100 kg → kul 9,950 kg, farq 50 kg = 0.5% (98–102% ke andar, samjhaya ja sakta hai).",
      "Audit score samajhna: 100 sawalon me 92 pass = 92% — lekin 1 critical NC ho to score ke bawjud fail ho sakta hai, isliye sirf % mat dekho.",
      "CAPA time: Critical = turant (usi din), Major = aam taur par 7–30 din me saboot ke saath band, Minor = 30–90 din (scheme ke hisab se badalta hai).",
      "Sampling ka sach: 1,000 pouch me 5 check karke 'sab theek hai' nahi keh sakte — sample jitna bada, bharosa utna zyada; isliye trend + process control zaroori hai.",
      "Repeat NC rate: 20 NC me 6 purani wali dohraayi = 30% repeat — ye batata hai CAPA kaam nahi kar raha, aadmi ko dosh dena bekaar hai.",
    ],
    troubleTitle: "Troubleshooting — Auditor Jo Real Problems Pakadta Hai",
    troubleIntro:
      "Ye wo findings hain jo dairy plant audit me baar-baar aati hain. Har ek ke peeche kaaran aur woh sudhaar hai jo auditor ko saboot ke saath dikhana padta hai.",
    troubleHead: ["Problem (Finding)", "Asli Kaaran", "Sudhaar (CAPA)"],
    trouble: [
      ["Record ek saath bhare hue, sab number gol (4.0, 4.0, 4.0)", "Operator shift ke end me yaad se bharta hai, supervisor bina dekhe sign karta hai", "Record point par rakho, usi time bharo; data logger lagao jahan ho sake; supervisor spot-check kare"],
      ["CCP limit cross, phir bhi product dispatch", "Hold/tag system kamzor, production ka dabav, QA ko pata hi nahi chala", "Hold area + laal tag, dispatch se pehle QA release sign; limit cross = automatic hold niyam"],
      ["Mock recall me batch trace nahi hua", "Batch code badla lekin record nahi, rework ka hisaab nahi, silo mixing ka record nahi", "Batch coding SOP sakht karo, rework register, silo in-out record; mahine me mock recall practice"],
      ["Calibration overdue, sticker purana", "Due list kisi ke paas nahi, ek hi aadmi par nirbhar", "Calibration calendar + reminder, backup instrument; overdue = use band ka niyam"],
      ["Haath dhona / hygiene floor par nahi dikhta", "Handwash station door/khaali, training sirf sign sheet par", "Station paas rakho, soap/towel hamesha; supervisor roz observation record kare"],
      ["Drain/ceiling/kone me gandagi, pest signs", "Safai schedule me mushkil jagah shamil nahi, pest control sirf spray par nirbhar", "Master cleaning schedule me har jagah + frequency; proofing (jaali, darwaza band) pehle, spray baad me"],
      ["Chemical bina label / khaane ke paas rakha", "Chemical store alag nahi, chhoti bottle me bhar kar label bhool gaye", "Alag band store, har bottle par naam + khatra label; food-grade chemical alag pehchan ke saath"],
      ["Training record hai, operator ko jawab nahi aata", "Training matlab sign karwana samjha gaya, samjhaya nahi gaya", "Kaam par sikhana + chhota test/interview; bhasha wahi jo operator samjhe (Hinglish)"],
      ["Purani NC dobara mil gayi (repeat finding)", "CAPA me sirf 'training de di', kaaran khatm nahi hua", "5-Why se root cause, system badlo (design/process), 1 mahina baad verify karo"],
      ["Supplier COA hai, apni jaanch nahi", "COA par andha bharosa, supplier approval sirf kagaz par", "Risk ke hisab se apni verification testing + saal me supplier audit/review"],
    ],
    safetyTitle: "Audit ke Din — Sach Bolna hi Sabse Badi Taiyaari Hai",
    safety: [
      "Jo nahi pata, saaf bolo 'mujhe nahi pata, record dekh kar batata hoon' — galat jawab jhooth se bhi bura lagta hai.",
      "Record chhupana ya audit se pehle badalna data falsification hai — ek aisi finding poori certification khatm kar sakti hai.",
      "Auditor ke saath ek escort rakho jo area jaanta ho; bheed ikatthi mat karo, kaam normal chalne do.",
      "Finding mile to behes mat karo — saboot maango, note karo, CAPA me sudhaaro; sahi baat ho to vinamrata se record dikhao.",
      "Audit ke baad 7 din ke andar CAPA plan banao — der karna bhi ek finding ban jata hai.",
    ],
    deepTitle: "Audit Deep Science — System Samjho, Sirf Checklist Nahi",
    deepIntro:
      "Audit ka matlab galti pakadna nahi hai — ye jaanchna hai ki system itna majboot hai ki galti product tak pahunche hi na. Neeche woh gehri baatein hain jo ek achhe QA ko aam operator se alag karti hain.",
    deep: [
      {
        h: "1. Audit Ek Sampling Hai, Poori Sachchai Nahi",
        p: [
          "Auditor 2 din me poora saal nahi dekh sakta — wo sample leta hai: kuch record, kuch operator, kuch kone. Isliye audit pass hone ka matlab 'sab perfect hai' nahi, matlab 'sample me system chalta dikha'. Samajhdaar plant audit ke liye nahi, roz ke liye system chalata hai, taaki koi bhi sample uthao, sach nikle.",
          "Sampling ka ganit samjho: agar 5% record galat hain aur auditor 20 record dekhe, to kam se kam ek galat milne ki sambhavna lagbhag 64% hai. Matlab chhoti laparwahi bhi pakdi jaati hai. Isi liye 'ek hi to galti hai' wali soch khatarnak hai — pattern hi system ki pehchan hai.",
          "Isi wajah se internal audit external se sakht hona chahiye. Jo plant khud apni kamzori dhoondh kar theek karta hai, use bahar wala auditor aaram se pass karta hai. Jo sirf bahar wale ke liye sajta hai, uska sajaya hua hissa hi sabse pehle pakda jata hai — kyunki asliyat se mel nahi khaata.",
        ],
      },
      {
        h: "2. Data Integrity — ALCOA+ ka Matlab",
        p: [
          "Record ka niyam ALCOA+ hai: Attributable (kisne bhara), Legible (padha ja sake), Contemporaneous (usi time bhara), Original (asli copy), Accurate (sahi), aur saath me Complete, Consistent, Enduring, Available. Ek bhi toote to record ka bharosa khatm — phir product sahi hote hue bhi audit fail hota hai.",
          "Sabse aam tod: contemporaneous. Temperature subah ka, record shaam ko bhara gaya — number sahi bhi ho to saboot jhootha hai. Iska ilaaj aadmi ko daantna nahi, system badalna hai: record wahi rakho jahan kaam hota hai, pen wahi bandho, aur jahan ho sake data logger lagao jo khud likhe.",
          "Correction ka sahi tareeka: ek line se kaato taaki purana padha ja sake, paas me sahi likho, sign aur date karo. Correction fluid, page phaadna ya naya page banana — ye sab chhupana mana jata hai. Auditor galti maaf kar deta hai, chhupana nahi.",
        ],
      },
      {
        h: "3. Root Cause — Aadmi Galat Nahi, System Kamzor Hota Hai",
        p: [
          "Har finding ke peeche 5 baar 'kyun' poochho. Record nahi bhara — kyun? Bhool gaya — kyun? Record door rakha tha — kyun? Jagah fix nahi thi — kyun? SOP me likha hi nahi tha. Asli kaaran SOP hai, operator nahi. CAPA wahi hona chahiye jahan kaaran hai, warna wahi galti naye aadmi ke saath dohraayegi.",
          "'Training de di' sabse kamzor CAPA hai, kyunki ye maan leta hai ki kaaran sirf jaankari ki kami thi. Agar station door hai, samay nahi hai, ya upkaran kharab hai to training se kuch nahi hoga. Majboot CAPA system badalta hai: jagah badlo, design badlo, automatic karo, ya galti hona hi mushkil bana do (jaise rang wala tag, band taala, alarm).",
          "CAPA band karne se pehle effectiveness check karo: 1 mahina baad wahi jagah dobara dekho. Sudhaar tika hai to band karo, nahi to kaaran galat pakda tha. Bina verification ke band CAPA hi repeat finding ki jad hai.",
        ],
      },
      {
        h: "4. Risk-Based Soch — Har Jagah Barabar Dhyaan Nahi",
        p: [
          "Audit ka samay seemit hai, isliye dhyaan wahan jata hai jahan khatra bada hai: pasteurization, metal detection, allergen, antibiotic, thanda rakhna (cold chain), aur woh jagah jahan product khula hota hai. Daftar ki file se zyada mahatva filler ke paas ke drain ka hai — kyunki wahi se Listeria product tak ja sakta hai.",
          "Apne plant me bhi yahi soch rakho: pehle woh check jo jaan se juda hai (CCP), phir woh jo kanoon se (label, license), phir woh jo quality se (swaad, wazan). Sab kuch ek saath theek karne ki koshish me sabse zaroori cheez chhoot jaati hai.",
          "HACCP ka saar yahi hai — khatra pehchano, woh point pakdo jahan control ho sakta hai, wahan limit rakho, nazar rakho, aur limit toote to pehle se tay karo kya karna hai. Audit asal me yahi jaanchta hai ki ye soch kagaz se floor tak gayi ya nahi.",
        ],
      },
      {
        h: "5. Food Safety Culture — Jab Koi Dekh Nahi Raha",
        p: [
          "Asli pariksha audit ke din nahi, raat ki shift me hai jab supervisor nahi hota. Culture ka matlab hai: operator khud haath dhota hai, khud hold lagata hai, khud galti batata hai — bina dare. Jahan galti batane par daant padti hai, wahan galti chhupti hai, aur chhupi galti hi recall banti hai.",
          "Management ka vyavhaar hi culture hai. Agar boss khud bina cap ke plant me ghusta hai, to SOP ki koi value nahi. Agar production ka dabav QA ke hold ko tod deta hai, to poora system kagazi hai. Auditor ye sab dekh leta hai — logon ke chehre aur vyavhaar se.",
          "Culture naapne ka tareeka: kitni galtiyan khud report hui, kitne near-miss likhe gaye, kitne operator ne sawal poochha. Zero report wala plant perfect nahi hota — wo dara hua hota hai. Zyada report, kam recall — yahi sehatmand system ki pehchan hai.",
        ],
      },
      {
        h: "6. Audit ke Baad — Asli Kaam Tab Shuru Hota Hai",
        p: [
          "Report aate hi har NC ko malik (owner) aur date do. Bina malik ki NC kabhi band nahi hoti. Pehle correction (jo galat hai use theek karo), phir root cause, phir corrective action, phir verification — ye chaar step alag-alag likho, ek me mat ghusao.",
          "Management review me sirf score mat dekho — repeat NC, trend, complaint aur wastage ek saath dekho. Ye chaaro milkar batate hain system sudhar raha hai ya sirf saj raha hai. Paise wahan lagao jahan repeat hota hai, wahan nahi jahan shor zyada hai.",
          "Aur sabse badi baat: audit ko dushman mat samjho. Achha auditor muft ka consultant hai — wo woh dikhata hai jo roz dekh-dekh kar tumhe dikhna band ho gaya hai. Jo plant har audit se seekhta hai, use customer khud dhoondhta hai; jo sirf certificate ke liye audit karata hai, wo har saal wahi ladai ladta hai.",
        ],
      },
    ],
  },
  en: {
    glanceTitle: "At a Glance — What an Audit Really Looks For",
    glanceCaption:
      "An auditor hunts evidence, not paper: does the floor do what the SOP says, and was the record written at that moment or made up later? The numbers below are identical in both languages.",
    steps: [
      { name: "1. Document (SOP / Specification)", note: "What is written — the limit, the frequency, who is responsible. An outdated or unapproved SOP is the first finding.", color: "bg-sky-100 border-sky-300 text-sky-900" },
      { name: "2. Floor Observation (Reality)", note: "Is the operator doing what is written? The auditor watches silently — hand washing, temperature checks, labelling.", color: "bg-amber-100 border-amber-300 text-amber-900" },
      { name: "3. Record (Evidence)", note: "Was it filled at the time or all together at shift end? One pen, one handwriting, round numbers (all 4.0 °C) raise suspicion.", color: "bg-orange-100 border-orange-300 text-orange-900" },
      { name: "4. Interview (Understanding)", note: "The operator is asked: what will you do if the limit is crossed? No answer means training exists only on paper.", color: "bg-purple-100 border-purple-300 text-purple-900" },
      { name: "5. Trend (Pattern)", note: "Not one day's record but a 3-month trend — the same mistake again and again means a weak system, not a weak person.", color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
      { name: "6. CAPA (Improvement)", note: "Correction (fix now) + Corrective Action (kill the cause) + proof it did not repeat. 'Training given' alone is not CAPA.", color: "bg-red-100 border-red-300 text-red-900" },
    ],
    ncTitle: "Non-Conformity (NC) Severity — Real Plant Examples",
    nc: [
      "Critical: pasteurizer divert not working, pathogen-positive product dispatched, production with the metal detector off — stop at once, hold the product",
      "Major: CCP records missing for 2 days, calibration 1 month overdue, batch not traced in a mock recall — proof the system failed",
      "Minor: one missing signature, one wrong digit on a label but traceability intact, a training record not found in the file",
      "Observation: a gasket looking old, a slight drain smell, an SOP review date approaching — fix today or it becomes an NC tomorrow",
      "The same minor found repeatedly becomes a major — the auditor reads the pattern, not the single mistake",
    ],
    traceTitle: "Traceability + Mass Balance — The Real Mock Recall Test",
    trace: [
      "One step back (whose milk/powder) and one step forward (which customer) — both directions must trace from the batch code",
      "Mass balance example: 10,000 kg input → 9,850 kg product + 100 kg wastage/sample = 9,950 kg, difference 50 kg (0.5%) — explainable means pass",
      "A balance within 98–102% is generally treated as explainable (typical) — outside it, the records or the wastage are not truthful",
      "Note the mock recall time: how many hours to find the batch — the faster, the stronger the system (set your own target)",
      "Where did rework go, into which batch — without a rework record, the whole traceability chain breaks",
    ],
    evidenceTitle: "The Evidence Triangle",
    evidence: [
      "Said (interview) + Seen (observation) + Written (record) — when all three agree, the audit passes",
      "Where the three differ, there is the finding: SOP says 30-second hand wash, the floor does 5 seconds, the record is pre-ticked",
      "Photo/video evidence is the strongest — the auditor photographs drains, ceilings and corners where cleaning never reaches",
      "To correct an old record, strike one line, sign and date it — correction fluid or replacing the page counts as data falsification",
    ],
    checkTitle: "Audit-Ready Checklist and Action Thresholds (Real Plant)",
    checkIntro:
      "Preparation the day before an audit does not work — this is a daily/weekly/monthly habit. This is the checklist a plant should run itself before the auditor asks. Numbers are identical in both languages.",
    dailyTitle: "Daily / Weekly / Monthly Checks (Checklist)",
    checkHead: ["When", "What to check", "First step if wrong"],
    checks: [
      ["Daily (every shift)", "CCP records filled at the time — pasteurization temperature/time, metal detector test-piece check", "Stop back-filling; the supervisor signs within the same shift"],
      ["Daily", "Cold store / chiller temperature record + thermometer calibration sticker date", "Above limit = hold product + inform QA; never hide it in the record"],
      ["Daily", "Personal hygiene: hand washing, nails/jewellery, sick-worker reporting, visitor entry", "Remove a sick person from the food area — the most common critical finding"],
      ["Weekly", "GMP round: drains, ceiling, light covers, pest signs, chemical-store labels, broken tiles/paint", "Make a photo list with owner + date — a list without dates fails an audit"],
      ["Weekly", "Calibration due list: thermometers, weighing scales, pH meter, metal detector", "Calibrate before due; records from an overdue instrument count for nothing"],
      ["Monthly", "Mock recall + mass balance (98–102% typical) on one batch, timing it", "If it does not trace, fix the batch-coding system — that is a major NC"],
      ["Monthly", "Internal audit of one area + whether old NC CAPAs closed, with evidence", "Do not close CAPA on paper alone — verify on the floor"],
      ["Quarterly (3 months)", "Trend review: micro, complaints, wastage, repeat NCs — in management review", "A repeat NC means weak CAPA — find the cause again (5-Why)"],
    ],
    threshTitle: "Action Thresholds — When to Stop / Hold (Typical)",
    threshHead: ["Signal", "Threshold (typical)", "Action"],
    thresh: [
      ["Pasteurization CCP", "Below the temperature/time limit (e.g. under 72 °C / 15 seconds)", "Divert + hold product, re-pasteurize or reject — never dispatch"],
      ["Metal detector", "Test piece not detected (e.g. Fe 1.5 mm, Non-Fe 2.0 mm, SS 2.5 mm typical)", "Stop the line; re-run product since the last good check"],
      ["Cold store temperature", "Above limit (e.g. chilled above 4 °C) for a long period", "Hold product, review temperature history, QA decides — do not fix the record"],
      ["Calibration", "Due date passed", "Stop using it or calibrate at once — its old records will be questioned"],
      ["Mock recall / mass balance", "Batch does not trace, or balance outside 98–102% (typical)", "Treat as a major NC — find the root cause in coding/records"],
      ["Pathogen / antibiotic positive", "Even one positive result", "Hold the batch, recall what was dispatched; the customer may have to be told"],
      ["Record tampering", "Correction fluid, back-filled records, pre-ticked checks", "Data-integrity finding — start training + supervisor verification"],
    ],
    threshNote:
      "Note: The numbers above are typical teaching examples. The real limit is finalised by your plant SOP, customer specification, certification scheme (such as FSSC 22000 / ISO 22000) and law (FSSAI) — an audit asks for what you yourself wrote.",
    calcTitle: "Worked Examples — Calculations Asked in Audits",
    calc: [
      "Mass balance: Input 10,000 kg, product 9,850 kg, wastage + sample 100 kg → total 9,950 kg, difference 50 kg = 0.5% (within 98–102%, explainable).",
      "Reading an audit score: 92 of 100 questions passed = 92% — but one critical NC can fail you despite the score, so never look at % alone.",
      "CAPA timing: Critical = immediate (same day), Major = usually closed with evidence in 7–30 days, Minor = 30–90 days (varies by scheme).",
      "The truth about sampling: checking 5 of 1,000 pouches cannot prove 'all are fine' — the bigger the sample, the stronger the confidence; hence trends + process control matter.",
      "Repeat NC rate: 6 of 20 NCs are repeats = 30% repeat — it shows CAPA is not working; blaming people is pointless.",
    ],
    troubleTitle: "Troubleshooting — Real Problems Auditors Catch",
    troubleIntro:
      "These are the findings that come up again and again in dairy plant audits. Behind each is the cause and the fix that must be shown to the auditor with evidence.",
    troubleHead: ["Problem (Finding)", "Real Cause", "Fix (CAPA)"],
    trouble: [
      ["Records back-filled, all numbers round (4.0, 4.0, 4.0)", "The operator fills from memory at shift end; the supervisor signs without looking", "Keep the record at the point of work, fill it then; fit data loggers where possible; supervisor spot-checks"],
      ["CCP limit crossed, product still dispatched", "Weak hold/tag system, production pressure, QA never informed", "Hold area + red tag, QA release signature before dispatch; limit crossed = automatic hold rule"],
      ["Batch not traced in mock recall", "Batch code changed without a record, no rework account, no silo-mixing record", "Strict batch-coding SOP, rework register, silo in-out record; practise mock recall monthly"],
      ["Calibration overdue, old sticker", "Nobody owns the due list; dependence on one person", "Calibration calendar + reminders, a backup instrument; overdue = do-not-use rule"],
      ["Hand washing / hygiene not seen on the floor", "Handwash station far away or empty; training only on a sign sheet", "Keep the station close, soap/towel always; supervisor records daily observation"],
      ["Dirt in drains/ceiling/corners, pest signs", "Hard places missing from the cleaning schedule; pest control relying only on spray", "Master cleaning schedule with every place + frequency; proofing (mesh, closed doors) first, spray later"],
      ["Chemical unlabelled / kept near food", "No separate chemical store; refilled small bottles never labelled", "Separate locked store, name + hazard label on every bottle; food-grade chemicals clearly identified"],
      ["Training record exists, operator cannot answer", "Training was treated as getting signatures, not teaching", "Teach on the job + a short test/interview; in the language the operator understands (Hinglish)"],
      ["Old NC found again (repeat finding)", "CAPA was only 'training given'; the cause was never killed", "5-Why root cause, change the system (design/process), verify after 1 month"],
      ["Supplier COA accepted, no own testing", "Blind trust in the COA; supplier approval only on paper", "Risk-based verification testing of your own + yearly supplier audit/review"],
    ],
    safetyTitle: "Audit Day — Honesty Is the Best Preparation",
    safety: [
      "If you do not know, say so plainly: 'I do not know, I will check the record and tell you' — a wrong answer looks worse than silence.",
      "Hiding or altering records before an audit is data falsification — one such finding can end the whole certification.",
      "Keep one escort who knows the area with the auditor; do not gather a crowd, and let work run normally.",
      "When a finding comes, do not argue — ask for the evidence, note it, fix it in CAPA; if you are right, politely show the record.",
      "Make the CAPA plan within 7 days of the audit — delay itself becomes a finding.",
    ],
    deepTitle: "Audit Deep Science — Understand the System, Not Just the Checklist",
    deepIntro:
      "An audit is not about catching mistakes — it tests whether the system is strong enough that a mistake never reaches the product. Below are the deeper ideas that separate a good QA from an ordinary operator.",
    deep: [
      {
        h: "1. An Audit Is a Sample, Not the Whole Truth",
        p: [
          "An auditor cannot see a whole year in 2 days — they take a sample: some records, some operators, some corners. So passing an audit does not mean 'everything is perfect'; it means 'the system was seen working in the sample'. A wise plant runs the system for every day, not for the audit, so any sample picked tells the truth.",
          "Understand the sampling maths: if 5% of records are wrong and the auditor reads 20, the chance of finding at least one wrong record is about 64%. Small carelessness gets caught. That is why 'it is only one mistake' is a dangerous thought — the pattern is the system's identity.",
          "That is why internal audits must be stricter than external ones. A plant that finds and fixes its own weaknesses passes an outside auditor easily. A plant that only decorates for the outsider gets caught on the decorated part first — because it does not match reality.",
        ],
      },
      {
        h: "2. Data Integrity — What ALCOA+ Means",
        p: [
          "The record rule is ALCOA+: Attributable (who filled it), Legible (readable), Contemporaneous (filled at the time), Original (the first copy), Accurate (correct), plus Complete, Consistent, Enduring and Available. Break even one and the record loses trust — then the audit fails even if the product is fine.",
          "The most common break is contemporaneous: a morning temperature written in the evening. Even a correct number is then false evidence. The cure is not scolding people but changing the system: keep the record where the work happens, tie the pen there, and fit data loggers that write by themselves where possible.",
          "The right way to correct: strike one line so the old value stays readable, write the correct one beside it, sign and date. Correction fluid, tearing a page or making a new page all count as hiding. An auditor forgives a mistake, not a cover-up.",
        ],
      },
      {
        h: "3. Root Cause — The System Is Weak, Not the Person",
        p: [
          "Ask 'why' five times behind every finding. The record was not filled — why? Forgot — why? The record was kept far away — why? It had no fixed place — why? The SOP never said. The real cause is the SOP, not the operator. CAPA must sit where the cause is, or the same mistake repeats with a new person.",
          "'Training given' is the weakest CAPA because it assumes the only cause was lack of knowledge. If the station is far, time is short or equipment is broken, training changes nothing. Strong CAPA changes the system: move the place, change the design, automate it, or make the mistake hard to make (coloured tags, locks, alarms).",
          "Before closing a CAPA, check effectiveness: look at the same place again after 1 month. If the fix held, close it; if not, the cause was wrong. CAPA closed without verification is the root of repeat findings.",
        ],
      },
      {
        h: "4. Risk-Based Thinking — Not Every Place Deserves Equal Attention",
        p: [
          "Audit time is limited, so attention goes where the danger is big: pasteurization, metal detection, allergens, antibiotics, keeping cold (the cold chain), and places where product is open. The drain near the filler matters more than an office file — because Listeria can travel from there into the product.",
          "Keep the same thinking in your plant: first the checks tied to life (CCPs), then those tied to law (label, licence), then those tied to quality (taste, weight). Trying to fix everything at once makes the most important thing slip.",
          "That is the essence of HACCP — identify the hazard, catch the point where it can be controlled, set a limit there, watch it, and decide in advance what to do when the limit breaks. An audit really tests whether this thinking travelled from paper to the floor.",
        ],
      },
      {
        h: "5. Food Safety Culture — When Nobody Is Watching",
        p: [
          "The real test is not audit day but the night shift when no supervisor is around. Culture means the operator washes hands, applies a hold and reports a mistake on their own — without fear. Where reporting a mistake brings a scolding, mistakes hide, and a hidden mistake becomes a recall.",
          "Management behaviour is the culture. If the boss walks the plant without a cap, the SOP has no value. If production pressure breaks QA's hold, the whole system is paper. An auditor sees all this — in people's faces and behaviour.",
          "How to measure culture: how many mistakes were self-reported, how many near-misses written, how many operators asked questions. A plant with zero reports is not perfect — it is frightened. More reports, fewer recalls — that is a healthy system.",
        ],
      },
      {
        h: "6. After the Audit — The Real Work Starts Then",
        p: [
          "As soon as the report arrives, give every NC an owner and a date. An NC without an owner never closes. Write the four steps separately — correction (fix what is wrong), root cause, corrective action, verification — do not merge them into one.",
          "In management review, do not look at the score alone — read repeat NCs, trends, complaints and wastage together. Together they show whether the system is improving or only being decorated. Spend money where things repeat, not where the noise is loudest.",
          "And the biggest point: do not treat the auditor as an enemy. A good auditor is a free consultant — they show you what you have stopped seeing from looking at it every day. A plant that learns from every audit is sought out by customers; one that audits only for the certificate fights the same battle every year.",
        ],
      },
    ],
  },
};

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl shadow-sm mb-4 sm:mb-5 w-full max-w-full min-w-0 overflow-hidden box-border">
    <div className="bg-gradient-to-r from-indigo-800 to-indigo-500 p-3 sm:p-5">
      <h2 className="text-sm sm:text-xl font-bold text-white leading-tight break-words">{title}</h2>
    </div>
    <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 leading-relaxed min-w-0">{children}</div>
  </div>
);

const Table = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <div className="overflow-x-auto w-full max-w-full min-w-0 my-3 rounded-xl border border-gray-200">
    <table className="w-full min-w-[520px] text-xs sm:text-sm" style={{ borderCollapse: "collapse" }}>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} className="border border-gray-200 bg-slate-50 px-3 py-2 text-left font-semibold text-slate-700">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (
              <td key={j} className="border border-gray-200 px-3 py-2 align-top break-words">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export function AuditsAtAGlance({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <div className="w-full max-w-full min-w-0">
      <Card title={t.glanceTitle}>
        <p className="mb-3 break-words">{t.glanceCaption}</p>
        <div className="space-y-2" role="img" aria-label={t.glanceTitle}>
          {t.steps.map((s) => (
            <div key={s.name} className={`border-2 rounded-xl px-3 py-2 sm:px-4 sm:py-3 ${s.color}`}>
              <div className="font-bold text-[13px] sm:text-[15px] break-words">{s.name}</div>
              <div className="text-xs sm:text-sm break-words">{s.note}</div>
            </div>
          ))}
        </div>
        <h3 className="font-bold text-indigo-900 mt-5 mb-2 text-sm sm:text-lg break-words">{t.ncTitle}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 min-w-0">
          {t.nc.map((x) => (
            <div key={x} className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-xs sm:text-sm break-words min-w-0">{x}</div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 min-w-0">
          <div className="min-w-0">
            <h3 className="font-bold text-indigo-900 mb-2 text-sm sm:text-base break-words">{t.traceTitle}</h3>
            <svg viewBox="0 0 300 190" className="w-full max-w-full h-auto rounded-xl border border-gray-200 bg-slate-50" role="img" aria-label={t.traceTitle}>
              <rect x="12" y="70" width="62" height="52" rx="6" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
              <text x="43" y="92" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#075985">Supplier</text>
              <text x="43" y="107" fontSize="9" textAnchor="middle" fill="#075985">1 step back</text>
              <rect x="119" y="60" width="62" height="72" rx="6" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2" />
              <text x="150" y="90" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#854d0e">Batch</text>
              <text x="150" y="105" fontSize="9" textAnchor="middle" fill="#854d0e">10,000 kg in</text>
              <text x="150" y="118" fontSize="9" textAnchor="middle" fill="#854d0e">9,950 kg out</text>
              <rect x="226" y="70" width="62" height="52" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
              <text x="257" y="92" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#166534">Customer</text>
              <text x="257" y="107" fontSize="9" textAnchor="middle" fill="#166534">1 step fwd</text>
              <g stroke="#4f46e5" strokeWidth="3" fill="none">
                <line x1="74" y1="96" x2="119" y2="96" /><line x1="181" y1="96" x2="226" y2="96" />
              </g>
              <text x="150" y="30" fontSize="11" textAnchor="middle" fill="#334155">traceability →</text>
              <text x="150" y="168" fontSize="11" textAnchor="middle" fill="#334155">mass balance 98–102% (typical)</text>
            </svg>
            <ul className="list-disc pl-5 space-y-1 mt-2 text-xs sm:text-sm">
              {t.trace.map((x) => <li key={x} className="break-words">{x}</li>)}
            </ul>
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-indigo-900 mb-2 text-sm sm:text-base break-words">{t.evidenceTitle}</h3>
            <svg viewBox="0 0 300 190" className="w-full max-w-full h-auto rounded-xl border border-gray-200 bg-slate-50" role="img" aria-label={t.evidenceTitle}>
              <polygon points="150,28 62,150 238,150" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
              <circle cx="150" cy="52" r="17" fill="#4f46e5" />
              <text x="150" y="56" fontSize="9" fontWeight="bold" textAnchor="middle" fill="#ffffff">Said</text>
              <circle cx="82" cy="140" r="17" fill="#0284c7" />
              <text x="82" y="144" fontSize="9" fontWeight="bold" textAnchor="middle" fill="#ffffff">Seen</text>
              <circle cx="218" cy="140" r="17" fill="#16a34a" />
              <text x="218" y="144" fontSize="8" fontWeight="bold" textAnchor="middle" fill="#ffffff">Written</text>
              <text x="150" y="112" fontSize="11" fontWeight="bold" textAnchor="middle" fill="#312e81">all 3 agree = pass</text>
              <text x="150" y="180" fontSize="11" textAnchor="middle" fill="#334155">interview · observation · record</text>
            </svg>
            <ul className="list-disc pl-5 space-y-1 mt-2 text-xs sm:text-sm">
              {t.evidence.map((x) => <li key={x} className="break-words">{x}</li>)}
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function AuditsChecklistTopic({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <Card title={t.checkTitle}>
      <p className="mb-2 break-words">{t.checkIntro}</p>
      <h3 className="font-bold text-indigo-900 mt-4 mb-1 text-sm sm:text-lg break-words">{t.dailyTitle}</h3>
      <Table head={t.checkHead} rows={t.checks} />
      <h3 className="font-bold text-indigo-900 mt-5 mb-1 text-sm sm:text-lg break-words">{t.threshTitle}</h3>
      <Table head={t.threshHead} rows={t.thresh} />
      <p className="text-xs sm:text-sm bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 break-words">{t.threshNote}</p>
      <h3 className="font-bold text-indigo-900 mt-5 mb-2 text-sm sm:text-lg break-words">{t.calcTitle}</h3>
      <ul className="list-disc pl-5 space-y-1.5">
        {t.calc.map((x) => <li key={x} className="break-words">{x}</li>)}
      </ul>
    </Card>
  );
}

export function AuditsTroubleshootingTopic({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <Card title={t.troubleTitle}>
      <p className="mb-2 break-words">{t.troubleIntro}</p>
      <Table head={t.troubleHead} rows={t.trouble} />
      <h3 className="font-bold text-indigo-900 mt-5 mb-2 text-sm sm:text-lg break-words">{t.safetyTitle}</h3>
      <ul className="list-disc pl-5 space-y-1.5">
        {t.safety.map((x) => <li key={x} className="break-words">{x}</li>)}
      </ul>
    </Card>
  );
}

export function AuditsDeepTopic({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <Card title={t.deepTitle}>
      <p className="mb-2 break-words">{t.deepIntro}</p>
      {t.deep.map((s) => (
        <div key={s.h} className="min-w-0">
          <h3 className="font-bold text-indigo-900 mt-5 mb-2 text-sm sm:text-lg break-words">{s.h}</h3>
          {s.p.map((para) => (
            <p key={para.slice(0, 40)} className="mb-3 break-words">{para}</p>
          ))}
        </div>
      ))}
    </Card>
  );
}
