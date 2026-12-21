"use client";

// Verification & Validation upgrade (2026-12-21): real plant problems first —
// at-a-glance verification vs validation, IQ/OQ/PQ and worst-case visuals,
// a practical checklist with action thresholds, troubleshooting of the
// failures dairy plants actually see, and a long deep topic on validation
// science. Every number is identical in English and Hinglish; only the
// explanation language changes with the global language toggle. Limits
// marked typical are teaching starting points — the plant SOP, customer
// specification, certification scheme and law stay final.

type Lang = "hi" | "en";

const L = {
  hi: {
    glanceTitle: "Ek Nazar Mein — Verification vs Validation Asliyat Me",
    glanceCaption:
      "Verification poochhta hai: jo likha tha, waisa ho raha hai kya? Validation poochhta hai: jo likha hai, wahi kaafi hai kya? Dono ka saboot alag hai — ek ke bina dusra adhoora hai. Neeche ke number dono language me same hain.",
    steps: [
      { name: "1. Validation (Pehle Saboot)", note: "Process chalne se pehle: 72 °C / 15 second, CIP 1.5% NaOH 75 °C — ye limit sach me khatra khatm karti hai, iska scientific saboot protocol me likha ho.", color: "bg-sky-100 border-sky-300 text-sky-900" },
      { name: "2. Verification (Roz ki Jaanch)", note: "Chalte process me: aaj ka temperature record, aaj ka ATP swab, aaj ka calibration — likha hua sach me ho raha hai ya nahi.", color: "bg-amber-100 border-amber-300 text-amber-900" },
      { name: "3. Monitoring (CCP par Nazar)", note: "Har batch, har ghanta: pasteurizer chart, divert valve, metal detector test piece — limit cross hote hi turant action, baad me nahi.", color: "bg-orange-100 border-orange-300 text-orange-900" },
      { name: "4. Calibration (Naap Sahi Hai?)", note: "Thermometer galat to saara record galat. Reference se milan, due date se pehle — overdue instrument ka data validation me bekaar hai.", color: "bg-purple-100 border-purple-300 text-purple-900" },
      { name: "5. Revalidation (Badlaav ke Baad)", note: "Nayi machine, naya chemical, recipe badli, season badla — purana saboot khatm. Change control ke saath dobara validation, warna audit finding pakki.", color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
      { name: "6. Record (Saboot Sambhalo)", note: "Protocol pehle approve, result baad me — ulta karna sabse aam galti hai. Raw data, sign, date; correction ek line kaat kar, sign + date ke saath.", color: "bg-red-100 border-red-300 text-red-900" },
    ],
    ncTitle: "Validation Fail Hone ke Real Plant Sanket",
    nc: [
      "Pasteurizer chart par temperature theek, lekin phosphatase positive — holding time ya divert me gadbad, validation dobara karo",
      "CIP ke baad ATP baar-baar fail (>30 RLU typical) — chemical concentration, temperature ya flow me se ek asal me kam hai",
      "Nayi packing film aayi, seal validation purani film ka — seal leak ka khatra, film badalte hi revalidation zaroori",
      "Shelf-life 7 din likhi hai, lekin garmi me 5 din me kharab — shelf-life validation asli storage condition par nahi hua",
      "Ek baar pass ho gaya matlab hamesha pass nahi — trend dekho, dheere-dheere bigadna bhi fail ka pehla sanket hai",
    ],
    traceTitle: "IQ / OQ / PQ — Machine Validation ke Teen Kadam",
    trace: [
      "IQ (Installation): machine sahi lagi hai? Drawing, utility (steam, paani, hawa), safety, calibration certificate — kagaz aur asliyat milao",
      "OQ (Operation): khaali aur worst-case me chalti hai? Sabse zyada load, sabse kam temperature, sabse tez speed par bhi limit ke andar",
      "PQ (Performance): asli product ke saath lagataar 3 batch (typical) specification me — yahi asal saboot hai, ek batch kaafi nahi",
      "Teeno ka protocol pehle approve hota hai, acceptance criteria pehle likhe jaate hain — result dekh kar criteria badalna validation nahi, dhokha hai",
      "Deviation mile to chhupao mat: kaaran, asar, sudhaar likho — bina deviation wala validation report auditor ko sabse zyada shak karata hai",
    ],
    evidenceTitle: "Worst-Case Soch — Sabse Mushkil Haalat me Test",
    evidence: [
      "Sabse thanda doodh, sabse zyada flow, sabse ganda tank, sabse purana gasket — validation in haalaton me pass ho to roz ka kaam aasan hai",
      "Cold spot dhoondho: tank ka woh kona jahan temperature sabse kam aur safai sabse mushkil — wahi se sample lo, aasan jagah se nahi",
      "Dead leg 1.5× diameter se lamba ho to CIP wahan pahunchta hi nahi — design ki galti chemical badha kar theek nahi hoti",
      "Worst-case ka matlab jaan-boojh kar fail karna nahi — matlab woh haalat jisme fail hone ki sambhavna sabse zyada hai, wahi pehle test karo",
    ],
    checkTitle: "Validation Checklist aur Action Thresholds (Real Plant)",
    checkIntro:
      "Validation ek baar ki file nahi hai — ye roz/hafta/mahina ki verification se zinda rehta hai. Neeche wahi checklist hai jo auditor ke sawalon se pehle plant ko khud kar leni chahiye. Number dono language me same hain.",
    dailyTitle: "Roz / Hafta / Mahina Jaanch (Checklist)",
    checkHead: ["Kab", "Kya check karo", "Galat mile to pehla step"],
    checks: [
      ["Roz (har shift)", "CCP monitoring record usi time — pasteurization temperature/time, divert test, metal detector test piece", "Limit cross = divert + hold; record baad me bharna band karo"],
      ["Roz", "CIP verification: alkali titration, final rinse pH 6.5–7.5, conductivity, ATP swab cold spot se", "ATP fail = dobara CIP, kaaran dekho — sirf swab dobara mat lo"],
      ["Roz", "Calibration sticker date: thermometer, scale, pH meter — due date paas hai kya", "Overdue instrument band karo; uske record par sawal uthega"],
      ["Hafta (weekly)", "Trend dekho: ATP, micro, phosphatase, seal leak — pichhle hafte se bigda ya sudhra", "Bigadta trend = revalidation ki taiyaari, fail ka intezaar mat karo"],
      ["Hafta", "Change log review: koi machine, chemical, film, recipe, supplier badla kya", "Badlaav hai to change control + revalidation plan usi hafte banao"],
      ["Mahina (monthly)", "Ek validation file uthao: protocol, raw data, deviation, approval — poori hai kya", "Adhoori file audit me fail hai; raw data bina report bekaar hai"],
      ["Mahina", "Shelf-life / retention sample check: asli storage temperature par product kaisa hai", "Samay se pehle kharab = shelf-life validation dobara, date ghatao"],
      ["3 Mahina (quarterly)", "Revalidation calendar review: kaunsi validation due hai, kaunsi overdue", "Overdue validation = process bina saboot ke chal raha hai, turant plan karo"],
    ],
    threshTitle: "Action Threshold — Kab Rukna / Hold Karna Hai (Typical)",
    threshHead: ["Signal", "Threshold (typical)", "Action"],
    thresh: [
      ["Pasteurization CCP", "72 °C / 15 second se kam (typical HTST)", "Divert + product hold, dobara pasteurize ya reject — dispatch bilkul nahi"],
      ["Phosphatase test", "Positive result", "Batch hold, holding time/divert/calibration jaancho — validation par sawal hai"],
      ["CIP ke baad ATP", "<10 RLU pass, 10–30 caution, >30 fail (typical, meter ke hisab se)", "Fail = dobara CIP + kaaran; caution baar-baar = process bigad raha hai"],
      ["Final rinse pH", "6.5–7.5 se bahar", "Chemical reh gaya hai — rinse badhao, product contact mat karo"],
      ["Metal detector", "Test piece (Fe 1.5 mm, Non-Fe 2.0 mm, SS 2.5 mm typical) na pakde", "Line roko, pichhle achhe check ke baad ka product dobara chalao"],
      ["Calibration", "Due date nikal gayi", "Instrument use band, turant calibrate; purane data ka asar jaancho"],
      ["Change bina revalidation", "Machine/chemical/film/recipe badla, validation purana", "Production rok kar risk jaancho — ye audit me major finding hai"],
    ],
    threshNote:
      "Note: Upar ke number typical teaching example hain. Asli limit apne plant ki SOP, customer specification, certification scheme (jaise FSSC 22000 / ISO 22000) aur kanoon (FSSAI) se final hogi — validation wahi saabit karta hai jo tumne khud likha hai.",
    calcTitle: "Worked Examples — Validation me Poochhe Jaane Wale Hisaab",
    calc: [
      "Log reduction: 10,00,000 (10⁶) bacteria se 10 (10¹) bache = 5 log reduction — pasteurization ka saboot isi bhasha me likha jata hai.",
      "Holding time: tube volume 50 litre, flow 10,000 litre/ghaanta = 2.78 litre/second → holding time = 50 ÷ 2.78 ≈ 18 second (15 second se zyada, pass — lekin sabse tez kana isse jaldi nikalta hai, safety factor rakho).",
      "CIP chemical: 500 litre me 1.5% NaOH = 7.5 kg shudh NaOH; 50% stock solution ho to 15 kg stock lagega — titration se asal concentration confirm karo, andaz se nahi.",
      "ATP trend: 4 hafte ke average 6, 9, 14, 22 RLU — abhi fail nahi, lekin disha saaf hai; trend par action lena hi verification ka asal kaam hai.",
      "Shelf-life safety margin: test me product 9 din theek raha, label par 7 din likho — 2 din ka margin hi asli duniya ki garmi aur deri sambhalta hai.",
    ],
    troubleTitle: "Troubleshooting — Validation ki Real Problems",
    troubleIntro:
      "Ye wo problems hain jo dairy plant me validation ko baar-baar fail karti hain. Har ek ke peeche kaaran aur woh sudhaar hai jo saboot ke saath dikhana padta hai.",
    troubleHead: ["Problem", "Asli Kaaran", "Sudhaar"],
    trouble: [
      ["Chart theek, phosphatase positive", "Holding tube me flow zyada, divert valve leak, ya thermometer galat padh raha hai", "Flow + holding time dobara naapo, divert test karo, thermometer reference se milao — phir revalidation"],
      ["ATP baar-baar fail, CIP waisa hi hai", "Alkali kamzor, temperature kam, spray ball band, ya dead leg me gandagi jami hai", "Titration + temperature + flow teeno naapo; spray ball khol kar dekho; cold spot se swab lo"],
      ["Validation ek baar pass, phir kabhi nahi dekha", "File almari me band; trend, change aur revalidation ka system hi nahi", "Revalidation calendar + change control banao; har badlaav par sawal: validation par asar hai kya"],
      ["Protocol result ke baad banaya gaya", "Pehle test, phir kagaz — acceptance criteria result ke hisab se likhe gaye", "Protocol pehle approve karo; deviation likho; ye aadat audit me data integrity finding banti hai"],
      ["Nayi film/machine, purana validation", "Badlaav ko chhota samjha gaya, kisi ne QA ko bataya hi nahi", "Change control form bina badlaav nahi; seal/process revalidation pehle, production baad me"],
      ["Shelf-life label se pehle kharab", "Validation fridge ke 4 °C par hua, asli dukaan me 10–12 °C milta hai", "Asli storage condition par test karo; temperature abuse wala sample bhi rakho; margin rakho"],
      ["Calibration overdue, record phir bhi bhara", "Due list kisi ke paas nahi, backup instrument nahi", "Calibration calendar + reminder; overdue = use band ka sakht niyam; data ka asar jaancho"],
      ["Sample aasan jagah se, hamesha pass", "Cold spot / dead leg se kabhi sample liya hi nahi — pass hona tay tha", "Sampling map banao: sabse mushkil jagah pehle; wahi asal saboot hai"],
      ["Deviation chhupaya, report saaf-saaf", "Fail dikhane ka dar; lekin bina deviation wali report sabse zyada shak karati hai", "Deviation likho, kaaran + sudhaar ke saath — auditor imaandari ko number deta hai"],
      ["Operator ko limit yaad nahi, record perfect", "Training sirf sign sheet par; validation ka matlab floor tak pahuncha hi nahi", "Kaam par sikhana + chhota interview test; bhasha wahi jo operator samjhe (Hinglish)"],
    ],
    safetyTitle: "Validation ke Din — Sach hi Sabse Bada Saboot Hai",
    safety: [
      "Jo fail hua, wahi likho — chhupaya hua fail baad me recall ban kar aata hai, likha hua fail sudhaar ban kar.",
      "Raw data sambhalo: chart, printout, titration reading — sirf summary report validation nahi hoti.",
      "Acceptance criteria pehle, test baad me — ye ek niyam aadhi audit findings khatm kar deta hai.",
      "Chemical validation me PPE aur safety pehle: caustic/acid ke test me aankh aur haath ki suraksha bina koi shortcut nahi.",
      "Validation team me production, QA aur maintenance teeno hon — akeli QA ki file floor par nahi chalti.",
    ],
    deepTitle: "Validation Deep Science — Saboot ki Soch Samjho",
    deepIntro:
      "Validation ka matlab form bharna nahi hai — ye saabit karna hai ki process har baar, sabse mushkil haalat me bhi, surakshit product dega. Neeche woh gehri baatein hain jo ek achhe QA ko aam operator se alag karti hain.",
    deep: [
      {
        h: "1. Verification aur Validation — Do Alag Sawal",
        p: [
          "Validation aage ki taraf dekhta hai: kya ye process, in limiton par, khatre ko sach me khatm karega? Iska saboot scientific literature, challenge study aur apne trial se aata hai. Verification peeche ki taraf dekhta hai: kya aaj process waisa hi chala jaisa validate kiya tha? Iska saboot roz ke record, calibration aur trend se aata hai.",
          "Dono me se ek gayab ho to system andha hai. Sirf validation ho aur verification na ho, to pata hi nahi chalega process kab bigda. Sirf verification ho aur validation na ho, to tum roz wahi galat limit badi imaandari se naap rahe ho — record perfect, product khatarnak.",
          "HACCP ki bhasha me yehi farq sabse zyada poochha jata hai. CCP ki critical limit validate hoti hai, monitoring verify hoti hai, aur poora plan saal me ek baar revalidate hota hai. Ye teen shabd sahi jagah use karna hi aadhi audit taiyaari hai.",
        ],
      },
      {
        h: "2. Worst-Case aur Cold Spot — Validation ki Asli Kasauti",
        p: [
          "Aasan haalat me har process pass hota hai. Validation ka kaam woh haalat dhoondhna hai jisme process sabse kamzor hai: sabse zyada flow par holding time sabse kam, sabse thande doodh par temperature sabse neeche, tank ke sabse door wale kone par CIP sabse kamzor. Inhi jagahon ko cold spot kehte hain.",
          "Temperature mapping isiliye ki jati hai — ek thermometer nahi, kai jagah sensor laga kar dekho sabse thandi jagah kaunsi hai. Wahi jagah routine monitoring ke liye chuno. Jo plant sirf aasan jagah naapta hai, woh apne aap ko dhokha de raha hai, auditor ko nahi.",
          "Worst-case ka ek aur matlab hai: sabse bura sangam. Garmi ka mausam, zyada load, purana gasket, naya operator — ye sab ek saath aayein to kya hoga? Validation me inhe ek-ek karke nahi, soch kar ek saath test kiya jata hai, kyunki asal fail hamesha sangam se hota hai.",
        ],
      },
      {
        h: "3. Log Reduction aur D-Value — Garmi ka Ganit",
        p: [
          "Pasteurization ka saboot 'temperature theek tha' nahi hai — saboot hai kitne bacteria mare. D-value woh samay hai jisme kisi temperature par bacteria ki sankhya 90% (1 log) kam ho jati hai. 72 °C par 15 second isiliye rakha gaya kyunki ye sabse khatarnak doodh-wale pathogen ko kai log kam kar deta hai, swad aur poshan bachaye rakh kar.",
          "Z-value batata hai temperature kitna badhane se D-value das guna kam ho jata hai — aam taur par lagbhag 10 °C ke aas-paas. Isi ganit se UHT (135–150 °C, kuch second) aur HTST (72 °C, 15 second) dono ek hi suraksha de sakte hain, alag raaste se.",
          "Is ganit ko samajhne wala QA kabhi 'thoda temperature kam tha, koi baat nahi' nahi kehta — kyunki use pata hai 2 °C ki kami log reduction ko kitna gira deti hai. Validation ki file me ye hisaab likha hona chahiye, sirf chart chipkaya hona kaafi nahi.",
        ],
      },
      {
        h: "4. Cleaning Validation — Saaf Dikhna aur Saaf Hona Alag Hai",
        p: [
          "Aankh se saaf dikhna sabse kamzor saboot hai. Cleaning validation me teen saboot chahiye: chemical bacha to nahi (final rinse pH/conductivity), protein/fat bacha to nahi (ATP ya protein swab), aur jeevanu bache to nahi (micro swab). Teeno alag sawal hain, ek ka jawab dusre ka nahi hota.",
          "ATP test tez hai lekin jeevanu nahi ginata — ye khaane ke avashesh ki urja naapta hai. Isiliye ATP pass aur micro fail ek saath ho sakta hai, aur ulta bhi. Samajhdaar plant ATP ko roz ki verification aur micro ko samay-samay ki validation ke liye rakhta hai.",
          "Allergen cleaning sabse sakht hai: doodh ke baad dusra product bane to protein ka trace bhi khatra hai. Wahan visual + ATP kaafi nahi, allergen-specific swab chahiye. Jo plant ye farq nahi samajhta, uska cleaning validation kagaz par pass aur asliyat me fail hai.",
        ],
      },
      {
        h: "5. Change Control — Validation ki Sabse Badi Dushman Chuppi Hai",
        p: [
          "Process validation ko sabse zyada nuksan fail hone se nahi, bina bataye badlaav se hota hai. Nayi film, naya chemical supplier, pump ki speed badli, gasket ka material badla — har badlaav purane saboot ko kamzor karta hai. Change control ka ek hi sawal hai: is badlaav se validation par asar padega kya?",
          "Jawab 'nahi' bhi chalega, bas likha hua aur socha hua ho. Bina likhe badlaav par auditor ka sawal seedha hota hai: tumhe kaise pata product ab bhi surakshit hai? Us samay koi jawab nahi hota, kyunki saboot purani haalat ka hai.",
          "Isiliye revalidation calendar date se nahi, badlaav se chalta hai. Samay par revalidation (jaise saal me ek baar) aur badlaav par revalidation — dono chahiye. Jo plant sirf calendar dekhta hai, woh beech ke badlaavon ko bhool jata hai.",
        ],
      },
      {
        h: "6. Data Integrity — Saboot Jhootha to Validation Jhootha",
        p: [
          "Validation ki poori imarat data par khadi hai. ALCOA+ ka matlab hai data Attributable (kisne liya), Legible (padha ja sake), Contemporaneous (usi samay ka), Original (asli), Accurate (sahi) — aur poora, ek-roop, sthayi aur uplabdh. Inme se ek bhi gayab ho to saboot kamzor hai.",
          "Sabse aam gadbad hai protocol baad me banana aur result ke hisab se criteria likhna. Ye chhoti lagti hai lekin audit ki bhasha me ye data falsification ke paas hai. Sahi tareeka ek hi hai: protocol pehle approve, test phir, deviation jo aaye woh likho, report sabse baad me.",
          "Aur aakhri baat: validation file ka matlab almari sajana nahi hai. Uska matlab hai ki kal ko koi sawal uthe — customer, auditor ya court — to tum kagaz se saabit kar sako ki process surakshit tha. Jo file ye nahi kar sakti, woh validation nahi, sirf kagaz hai.",
        ],
      },
    ],
  },
  en: {
    glanceTitle: "At a Glance — Verification vs Validation in Reality",
    glanceCaption:
      "Verification asks: is what was written actually happening? Validation asks: is what is written enough? The evidence for each is different — without one, the other is incomplete. The numbers below are identical in both languages.",
    steps: [
      { name: "1. Validation (Proof First)", note: "Before the process runs: 72 °C / 15 seconds, CIP 1.5% NaOH at 75 °C — scientific proof in the protocol that these limits truly remove the hazard.", color: "bg-sky-100 border-sky-300 text-sky-900" },
      { name: "2. Verification (Daily Checking)", note: "While the process runs: today's temperature record, today's ATP swab, today's calibration — is the written thing really happening?", color: "bg-amber-100 border-amber-300 text-amber-900" },
      { name: "3. Monitoring (Watching the CCP)", note: "Every batch, every hour: pasteurizer chart, divert valve, metal detector test piece — act the moment a limit is crossed, not later.", color: "bg-orange-100 border-orange-300 text-orange-900" },
      { name: "4. Calibration (Is the Measurement True?)", note: "A wrong thermometer makes every record wrong. Compare against a reference before the due date — data from an overdue instrument is worthless in validation.", color: "bg-purple-100 border-purple-300 text-purple-900" },
      { name: "5. Revalidation (After Change)", note: "New machine, new chemical, recipe changed, season changed — the old proof expires. Revalidate under change control, or the audit finding is certain.", color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
      { name: "6. Records (Keep the Proof)", note: "Protocol approved first, results after — reversing this is the most common mistake. Raw data, sign, date; correct with one line, sign + date.", color: "bg-red-100 border-red-300 text-red-900" },
    ],
    ncTitle: "Real Plant Signs That Validation Is Failing",
    nc: [
      "Pasteurizer chart looks fine but phosphatase is positive — holding time or divert trouble; revalidate",
      "ATP fails again and again after CIP (>30 RLU typical) — chemical concentration, temperature or flow is truly short somewhere",
      "New packing film arrived, seal validation is for the old film — seal-leak risk; revalidation is due the moment film changes",
      "Shelf life says 7 days but product spoils in 5 in summer — shelf-life validation was not done at real storage conditions",
      "Passing once does not mean passing forever — watch the trend; slow drift is the first sign of failure",
    ],
    traceTitle: "IQ / OQ / PQ — The Three Steps of Machine Validation",
    trace: [
      "IQ (Installation): is the machine installed right? Drawing, utilities (steam, water, air), safety, calibration certificates — match paper to reality",
      "OQ (Operation): does it run empty and at worst case? Highest load, lowest temperature, fastest speed — still inside limits",
      "PQ (Performance): with real product, 3 consecutive batches (typical) inside specification — this is the real proof; one batch is not enough",
      "All three protocols are approved first, acceptance criteria written first — changing criteria after seeing results is not validation, it is deception",
      "Do not hide deviations: write cause, impact, correction — a validation report with no deviation makes an auditor most suspicious",
    ],
    evidenceTitle: "Worst-Case Thinking — Test the Hardest Condition",
    evidence: [
      "Coldest milk, highest flow, dirtiest tank, oldest gasket — if validation passes here, daily work is easy",
      "Find the cold spot: the corner where temperature is lowest and cleaning hardest — sample from there, not from the easy place",
      "A dead leg longer than 1.5× diameter never sees CIP — a design fault cannot be fixed by adding more chemical",
      "Worst case does not mean failing on purpose — it means testing first where failure is most likely",
    ],
    checkTitle: "Validation Checklist & Action Thresholds (Real Plant)",
    checkIntro:
      "Validation is not a one-time file — daily/weekly/monthly verification keeps it alive. This is the checklist a plant should run itself before the auditor asks. Numbers are identical in both languages.",
    dailyTitle: "Daily / Weekly / Monthly Checks (Checklist)",
    checkHead: ["When", "What to check", "First step if wrong"],
    checks: [
      ["Daily (every shift)", "CCP monitoring record filled at the time — pasteurization temperature/time, divert test, metal detector test piece", "Limit crossed = divert + hold; stop filling records afterwards"],
      ["Daily", "CIP verification: alkali titration, final rinse pH 6.5–7.5, conductivity, ATP swab from the cold spot", "ATP fail = re-CIP and find the cause — do not just re-swab"],
      ["Daily", "Calibration sticker dates: thermometer, scale, pH meter — is a due date near?", "Stop using an overdue instrument; its records will be questioned"],
      ["Weekly", "Read the trend: ATP, micro, phosphatase, seal leaks — better or worse than last week?", "A worsening trend = prepare revalidation; do not wait for failure"],
      ["Weekly", "Review the change log: any machine, chemical, film, recipe or supplier changed?", "If changed, make the change-control + revalidation plan the same week"],
      ["Monthly", "Pick one validation file: protocol, raw data, deviations, approval — is it complete?", "An incomplete file fails an audit; a report without raw data is worthless"],
      ["Monthly", "Shelf-life / retention sample check at real storage temperature", "Spoiling early = redo shelf-life validation and shorten the date"],
      ["Quarterly", "Review the revalidation calendar: which validations are due, which overdue?", "An overdue validation means the process runs without proof — plan at once"],
    ],
    threshTitle: "Action Thresholds — When to Stop / Hold (Typical)",
    threshHead: ["Signal", "Threshold (typical)", "Action"],
    thresh: [
      ["Pasteurization CCP", "Below 72 °C / 15 seconds (typical HTST)", "Divert + hold product, re-pasteurize or reject — never dispatch"],
      ["Phosphatase test", "Positive result", "Hold the batch; check holding time/divert/calibration — validation is in question"],
      ["ATP after CIP", "<10 RLU pass, 10–30 caution, >30 fail (typical, meter-dependent)", "Fail = re-CIP + cause; repeated caution = process is drifting"],
      ["Final rinse pH", "Outside 6.5–7.5", "Chemical remains — extend rinsing, no product contact"],
      ["Metal detector", "Test piece (Fe 1.5 mm, Non-Fe 2.0 mm, SS 2.5 mm typical) not detected", "Stop the line; re-run product since the last good check"],
      ["Calibration", "Due date passed", "Stop using the instrument, calibrate at once; assess impact on old data"],
      ["Change without revalidation", "Machine/chemical/film/recipe changed, validation is old", "Stop and assess risk — this is a major audit finding"],
    ],
    threshNote:
      "Note: The numbers above are typical teaching examples. Real limits come from your plant SOP, customer specification, certification scheme (such as FSSC 22000 / ISO 22000) and law (FSSAI) — validation proves what you yourself wrote.",
    calcTitle: "Worked Examples — Calculations Asked in Validation",
    calc: [
      "Log reduction: from 1,000,000 (10⁶) bacteria to 10 (10¹) remaining = 5 log reduction — pasteurization proof is written in this language.",
      "Holding time: tube volume 50 litres, flow 10,000 litres/hour = 2.78 litres/second → holding time = 50 ÷ 2.78 ≈ 18 seconds (above 15 seconds, pass — but the fastest particle exits sooner, keep a safety factor).",
      "CIP chemical: 1.5% NaOH in 500 litres = 7.5 kg pure NaOH; with 50% stock solution that is 15 kg of stock — confirm real concentration by titration, not by guess.",
      "ATP trend: 4-week averages 6, 9, 14, 22 RLU — not failed yet, but the direction is clear; acting on trend is the real job of verification.",
      "Shelf-life safety margin: product stayed good 9 days in test, label 7 days — the 2-day margin absorbs real-world heat and delay.",
    ],
    troubleTitle: "Troubleshooting — Real Validation Problems",
    troubleIntro:
      "These are the problems that fail validation again and again in dairy plants. Each carries its cause and the correction that must be shown with evidence.",
    troubleHead: ["Problem", "Real Cause", "Correction"],
    trouble: [
      ["Chart fine, phosphatase positive", "Flow too high in holding tube, divert valve leaking, or thermometer reading wrong", "Re-measure flow + holding time, test divert, compare thermometer to reference — then revalidate"],
      ["ATP fails repeatedly, CIP unchanged", "Weak alkali, low temperature, blocked spray ball, or soil built up in a dead leg", "Measure titration + temperature + flow; open and inspect spray ball; swab the cold spot"],
      ["Validated once, never looked at again", "File locked in a cupboard; no trend, change or revalidation system", "Build a revalidation calendar + change control; every change asks: does validation still hold?"],
      ["Protocol written after the results", "Test first, paper later — acceptance criteria written to fit the result", "Approve protocol first; record deviations; this habit becomes a data-integrity finding"],
      ["New film/machine, old validation", "Change judged too small; nobody told QA", "No change without a change-control form; seal/process revalidation first, production after"],
      ["Spoils before the labelled shelf life", "Validated at fridge 4 °C; the real shop gives 10–12 °C", "Test at real storage conditions; include temperature-abuse samples; keep a margin"],
      ["Calibration overdue, records still filled", "Due list owned by nobody, no backup instrument", "Calibration calendar + reminders; overdue = stop-use rule; assess data impact"],
      ["Samples from easy places, always pass", "Cold spot / dead leg never sampled — passing was guaranteed", "Make a sampling map: hardest place first; that is the real proof"],
      ["Deviation hidden, report spotless", "Fear of showing failure; but a report without deviations raises most suspicion", "Write the deviation with cause + correction — auditors reward honesty"],
      ["Operator cannot recall limits, records perfect", "Training was only a sign sheet; validation never reached the floor", "Train on the job + short interview test; in the language the operator understands (Hinglish)"],
    ],
    safetyTitle: "On Validation Day — Truth Is the Biggest Proof",
    safety: [
      "Write what failed — a hidden failure returns as a recall; a written failure returns as an improvement.",
      "Keep raw data: charts, printouts, titration readings — a summary report alone is not validation.",
      "Acceptance criteria first, test after — this one rule ends half of all audit findings.",
      "PPE and safety first in chemical validation: no shortcut with eyes and hands around caustic/acid tests.",
      "Production, QA and maintenance all sit on the validation team — a QA-only file does not run on the floor.",
    ],
    deepTitle: "Validation Deep Science — Understand the Logic of Proof",
    deepIntro:
      "Validation does not mean filling forms — it means proving the process will give safe product every time, even in the hardest condition. Below is the deep thinking that separates a good QA from an ordinary operator.",
    deep: [
      {
        h: "1. Verification and Validation — Two Different Questions",
        p: [
          "Validation looks forward: will this process, at these limits, truly remove the hazard? Its proof comes from scientific literature, challenge studies and your own trials. Verification looks backward: did the process today run as validated? Its proof comes from daily records, calibration and trends.",
          "If either is missing, the system is blind. Validation without verification means you will never know when the process drifted. Verification without validation means you faithfully measure the wrong limit every day — perfect records, dangerous product.",
          "In HACCP language this distinction is asked most. A CCP critical limit is validated, monitoring is verified, and the whole plan is revalidated periodically. Using these three words in the right place is half of audit preparation.",
        ],
      },
      {
        h: "2. Worst Case and Cold Spot — The Real Test of Validation",
        p: [
          "Every process passes in easy conditions. Validation's job is finding where the process is weakest: highest flow gives shortest holding time, coldest milk gives lowest temperature, the farthest tank corner gets the weakest CIP. These places are called cold spots.",
          "That is why temperature mapping is done — not one thermometer, but sensors at many points to find the coldest place. Choose that place for routine monitoring. A plant that measures only easy places deceives itself, not the auditor.",
          "Worst case also means the worst combination. Summer heat, high load, old gasket, new operator — what happens when all arrive together? Validation tests combinations thoughtfully, because real failures always come from combinations.",
        ],
      },
      {
        h: "3. Log Reduction and D-Value — The Mathematics of Heat",
        p: [
          "Pasteurization proof is not 'temperature was fine' — it is how many bacteria died. D-value is the time at a given temperature to reduce bacteria by 90% (1 log). 72 °C for 15 seconds exists because it cuts the most dangerous milk pathogens by several logs while saving taste and nutrition.",
          "Z-value tells how much temperature rise cuts D-value tenfold — commonly around 10 °C. By this mathematics UHT (135–150 °C, a few seconds) and HTST (72 °C, 15 seconds) can give the same safety by different routes.",
          "A QA who understands this mathematics never says 'temperature was a little low, no problem' — because they know what a 2 °C shortfall does to log reduction. This calculation belongs in the validation file; a pasted chart alone is not enough.",
        ],
      },
      {
        h: "4. Cleaning Validation — Looking Clean and Being Clean Differ",
        p: [
          "Looking clean to the eye is the weakest proof. Cleaning validation needs three proofs: no chemical left (final rinse pH/conductivity), no protein/fat left (ATP or protein swab), and no microbes left (micro swab). Three different questions; one answer does not serve for another.",
          "ATP is fast but does not count microbes — it measures energy from food residue. So ATP pass with micro fail can happen together, and the reverse. A wise plant uses ATP for daily verification and micro for periodic validation.",
          "Allergen cleaning is the strictest: after milk, another product means even a trace of protein is a hazard. There visual + ATP is not enough; an allergen-specific swab is needed. A plant that misses this difference passes cleaning validation on paper and fails it in reality.",
        ],
      },
      {
        h: "5. Change Control — Silence Is Validation's Biggest Enemy",
        p: [
          "Process validation is harmed less by failure than by unannounced change. New film, new chemical supplier, pump speed raised, gasket material changed — every change weakens the old proof. Change control asks one question: will this change affect validation?",
          "A written, considered 'no' is acceptable. On an unwritten change the auditor's question is direct: how do you know the product is still safe? There is no answer then, because the proof belongs to the old condition.",
          "That is why the revalidation calendar runs on change, not only on dates. Periodic revalidation (such as yearly) and change-based revalidation — both are needed. A plant watching only the calendar forgets the changes in between.",
        ],
      },
      {
        h: "6. Data Integrity — False Proof Means False Validation",
        p: [
          "The whole building of validation stands on data. ALCOA+ means data is Attributable (who took it), Legible, Contemporaneous (of that moment), Original, Accurate — and complete, consistent, enduring and available. Lose any one and the proof weakens.",
          "The most common fault is writing the protocol afterwards and fitting criteria to results. It looks small, but in audit language it stands near data falsification. The right way is one: protocol approved first, test next, deviations written as they come, report last.",
          "And the final point: a validation file is not for decorating a cupboard. It exists so that tomorrow, if a question rises — customer, auditor or court — you can prove from paper that the process was safe. A file that cannot do that is not validation, only paper.",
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

export function ValidationAtAGlance({ lang }: { lang: Lang }) {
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
              <text x="43" y="92" fontSize="11" fontWeight="bold" textAnchor="middle" fill="#075985">IQ</text>
              <text x="43" y="107" fontSize="9" textAnchor="middle" fill="#075985">installed?</text>
              <rect x="119" y="60" width="62" height="72" rx="6" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2" />
              <text x="150" y="90" fontSize="11" fontWeight="bold" textAnchor="middle" fill="#854d0e">OQ</text>
              <text x="150" y="105" fontSize="9" textAnchor="middle" fill="#854d0e">worst-case</text>
              <text x="150" y="118" fontSize="9" textAnchor="middle" fill="#854d0e">runs?</text>
              <rect x="226" y="70" width="62" height="52" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
              <text x="257" y="92" fontSize="11" fontWeight="bold" textAnchor="middle" fill="#166534">PQ</text>
              <text x="257" y="107" fontSize="9" textAnchor="middle" fill="#166534">3 batches</text>
              <g stroke="#4f46e5" strokeWidth="3" fill="none">
                <line x1="74" y1="96" x2="119" y2="96" /><line x1="181" y1="96" x2="226" y2="96" />
              </g>
              <text x="150" y="30" fontSize="11" textAnchor="middle" fill="#334155">protocol first → test after</text>
              <text x="150" y="168" fontSize="11" textAnchor="middle" fill="#334155">criteria fixed before results</text>
            </svg>
            <ul className="list-disc pl-5 space-y-1 mt-2 text-xs sm:text-sm">
              {t.trace.map((x) => <li key={x} className="break-words">{x}</li>)}
            </ul>
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-indigo-900 mb-2 text-sm sm:text-base break-words">{t.evidenceTitle}</h3>
            <svg viewBox="0 0 300 190" className="w-full max-w-full h-auto rounded-xl border border-gray-200 bg-slate-50" role="img" aria-label={t.evidenceTitle}>
              <rect x="55" y="35" width="190" height="105" rx="14" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
              <circle cx="90" cy="115" r="16" fill="#dc2626" />
              <text x="90" y="119" fontSize="8" fontWeight="bold" textAnchor="middle" fill="#ffffff">COLD</text>
              <circle cx="215" cy="60" r="13" fill="#16a34a" />
              <text x="215" y="64" fontSize="8" fontWeight="bold" textAnchor="middle" fill="#ffffff">HOT</text>
              <text x="150" y="90" fontSize="11" fontWeight="bold" textAnchor="middle" fill="#312e81">sample the cold spot</text>
              <text x="150" y="168" fontSize="11" textAnchor="middle" fill="#334155">dead leg ≤ 1.5× diameter</text>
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

export function ValidationChecklistTopic({ lang }: { lang: Lang }) {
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

export function ValidationTroubleshootingTopic({ lang }: { lang: Lang }) {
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

export function ValidationDeepTopic({ lang }: { lang: Lang }) {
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
