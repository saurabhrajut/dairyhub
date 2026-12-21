"use client";
// Dairy Industry upgrade visuals + long deep topics (both languages, same numbers).
// Current data verified 2026-12-21 from PIB factsheet (25 Nov 2026) / BAHS 2025.
type Lang = "hi" | "en";
const T = {
  hi: {
    dash: "Current Data Dashboard — Bharat Dairy Udyog (2024-25)",
    src: "Source: PIB Factsheet 25 Nov 2026; Basic Animal Husbandry Statistics 2025 (DAHD). Number dono language me same hain.",
    prod: "Doodh Utpadan 2024-25", growth: "Growth (2023-24 se)", percap: "Per Capita Uplabdhata", rank: "Vishwa Rank",
    trend: "Utpadan Trend (million tonnes)", coop: "Sahakari Network", states: "Top 5 Rajya (2024-25 share)",
    fed: "Milk Federations", unions: "District Unions", villages: "Gaon Coverage", farmers: "Kisan Sadasya",
    proc: "Sahakari Procurement", sales: "Liquid Milk Sales", ason: "31 Oct 2026 tak (PIB)",
    chain: "Value Chain — Gaon se Glass tak",
    chainSteps: ["Kisan / Pashu", "Village Society (test + payment)", "Chilling / BMC", "District Union Plant", "Federation / Brand", "Retail / Consumer"],
    curTitle: "Current Data aur Deep Analysis (2024-25)",
    deepTitle: "Deep Economics, Chunautiyan aur Bhavishya",
  },
  en: {
    dash: "Current Data Dashboard — Indian Dairy Industry (2024-25)",
    src: "Source: PIB Factsheet 25 Nov 2026; Basic Animal Husbandry Statistics 2025 (DAHD). Numbers are identical in both languages.",
    prod: "Milk Production 2024-25", growth: "Growth (over 2023-24)", percap: "Per Capita Availability", rank: "Global Rank",
    trend: "Production Trend (million tonnes)", coop: "Cooperative Network", states: "Top 5 States (2024-25 share)",
    fed: "Milk Federations", unions: "District Unions", villages: "Village Coverage", farmers: "Farmer Members",
    proc: "Cooperative Procurement", sales: "Liquid Milk Sales", ason: "As on 31 Oct 2026 (PIB)",
    chain: "Value Chain — Village to Glass",
    chainSteps: ["Farmer / Animal", "Village Society (test + payment)", "Chilling / BMC", "District Union Plant", "Federation / Brand", "Retail / Consumer"],
    curTitle: "Current Data and Deep Analysis (2024-25)",
    deepTitle: "Deep Economics, Challenges and Future",
  },
};
const YEARS = [
  { y: "2020-21", v: 209.96 }, { y: "2021-22", v: 222.07 }, { y: "2022-23", v: 230.58 },
  { y: "2023-24", v: 239.30 }, { y: "2024-25", v: 247.87 },
];
const STATES = [
  { n: "Uttar Pradesh", v: 15.66 }, { n: "Rajasthan", v: 14.82 }, { n: "Madhya Pradesh", v: 9.12 },
  { n: "Gujarat", v: 7.78 }, { n: "Maharashtra", v: 6.71 },
];
export function DairyIndustryHomeVisuals({ lang }: { lang: Lang }) {
  const t = T[lang];
  const cards = [
    { label: t.prod, value: "247.87 MT" }, { label: t.growth, value: "+3.58%" },
    { label: t.percap, value: "485 g/day" }, { label: t.rank, value: "#1" },
  ];
  return (
    <div className="bg-white border border-indigo-200 rounded-2xl shadow-sm p-3 sm:p-5 min-w-0 overflow-x-hidden">
      <h3 className="font-bold text-indigo-900 text-sm sm:text-lg mb-3 break-words">{t.dash}</h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 min-w-0">
            <div className="text-lg sm:text-2xl font-extrabold text-indigo-800">{c.value}</div>
            <div className="text-[11px] sm:text-xs text-gray-600 break-words">{c.label}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="min-w-0">
          <h4 className="font-semibold text-sm text-gray-800 mb-2">{t.trend}</h4>
          {YEARS.map((r) => (
            <div key={r.y} className="flex items-center gap-2 text-xs mb-1.5 min-w-0">
              <span className="w-16 shrink-0 text-gray-600">{r.y}</span>
              <div className="flex-1 min-w-0 bg-gray-100 rounded-full h-4 overflow-hidden">
                <div className="bg-indigo-500 h-4 rounded-full" style={{ width: `${(r.v / 247.87) * 100}%` }} />
              </div>
              <span className="w-14 shrink-0 font-semibold text-gray-800">{r.v.toFixed(2)}</span>
            </div>
          ))}
          <h4 className="font-semibold text-sm text-gray-800 mt-4 mb-2">{t.states}</h4>
          {STATES.map((s) => (
            <div key={s.n} className="flex items-center gap-2 text-xs mb-1.5 min-w-0">
              <span className="w-28 shrink-0 text-gray-600 break-words">{s.n}</span>
              <div className="flex-1 min-w-0 bg-gray-100 rounded-full h-4 overflow-hidden">
                <div className="bg-emerald-500 h-4 rounded-full" style={{ width: `${(s.v / 15.66) * 100}%` }} />
              </div>
              <span className="w-14 shrink-0 font-semibold text-gray-800">{s.v.toFixed(2)}%</span>
            </div>
          ))}
        </div>
        <div className="min-w-0">
          <h4 className="font-semibold text-sm text-gray-800 mb-2">{t.coop}</h4>
          <div className="grid grid-cols-2 gap-2 text-center">
            {[[t.fed, "22"], [t.unions, "241"], [t.villages, "2.45 lakh"], [t.farmers, "1.65 crore"]].map(([l, v]) => (
              <div key={l} className="bg-emerald-50 border border-emerald-100 rounded-xl p-2 min-w-0">
                <div className="font-extrabold text-emerald-800">{v}</div>
                <div className="text-[11px] text-gray-600 break-words">{l}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-xs text-gray-700 space-y-1">
            <p><strong>{t.proc}:</strong> 690.90 lakh kg/day</p>
            <p><strong>{t.sales}:</strong> 462.95 lakh litres/day</p>
            <p className="text-gray-500">{t.ason}</p>
          </div>
        </div>
      </div>
      <h4 className="font-semibold text-sm text-gray-800 mt-4 mb-2">{t.chain}</h4>
      <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs">
        {t.chainSteps.map((s, i) => (
          <span key={s} className="inline-flex items-center gap-1.5 min-w-0">
            <span className="bg-slate-100 border border-slate-200 rounded-full px-2.5 py-1 font-medium text-slate-700 break-words">{s}</span>
            {i < t.chainSteps.length - 1 && <span className="text-indigo-400 font-bold">→</span>}
          </span>
        ))}
      </div>
      <p className="text-[11px] text-gray-500 mt-3 break-words">{t.src}</p>
    </div>
  );
}

const CUR: Record<Lang, string[]> = {
  en: [
    "<strong>Production:</strong> India produced <strong>247.87 million tonnes</strong> of milk in 2024-25, up <strong>3.58%</strong> from 239.30 MT in 2023-24, and remains the world's largest milk producer with nearly one-fourth of global output (PIB factsheet, 25 Nov 2026; BAHS 2025). The five-year path — 209.96 (2020-21), 222.07, 230.58, 239.30, 247.87 MT — shows steady compounding, not a one-year jump. Since 2014-15 (146.31 MT) production has risen 69.41% at about 5.41% CAGR.",
    "<strong>Per capita availability</strong> reached <strong>485 grams per person per day</strong> in 2024-25, up from 319 g/day in 2014-15 (+52.03%). Availability is not the same as consumption: it is production divided by population, before losses, calf feeding, processing conversion and regional inequality. A high national average can hide low intake in poorer households and states, which is why nutrition policy looks at distribution, not only the mean.",
    "<strong>Productivity:</strong> average bovine productivity rose from 1,640 kg/animal/year (2014-15) to <strong>2,800 kg/animal/year</strong> (2024-25). This is the real engine of growth: more milk per animal means lower cost per litre, lower methane intensity per litre, and less pressure on fodder land. The gap with high-yield systems abroad is still large, so genetics, feed quality, animal health and heat-stress management decide the next decade.",
    "<strong>Geography:</strong> the top five states in 2024-25 — Uttar Pradesh 15.66%, Rajasthan 14.82%, Madhya Pradesh 9.12%, Gujarat 7.78%, Maharashtra 6.71% — together supply about 54.09% of India's milk. Procurement, chilling and processing investment therefore concentrates in these belts, while eastern and north-eastern states remain deficit regions where cooperative expansion (White Revolution 2.0) is targeted.",
    "<strong>Cooperative network:</strong> 22 milk federations, 241 district unions, 28 marketing dairies and 25 Milk Producer Organisations cover about 2.45 lakh villages and 1.65 crore farmer members (PIB, 25 Nov 2026). As on 31 Oct 2026 cooperatives procured 690.90 lakh kg/day and sold 462.95 lakh litres/day of liquid milk; the balance goes into products such as paneer, curd, butter, ghee and powder, which is where value addition and flush-season balancing happen.",
    "<strong>How to read these numbers like a professional:</strong> always check the year, the source and the definition. Production (MT) is a survey estimate (Integrated Sample Survey), procurement (lakh kg/day) is an organised-sector flow, and per capita availability (g/day) is a derived ratio. Mixing these three is the most common error in dairy presentations. In this app every current figure carries its source and date so it can be re-verified.",
  ],
  hi: [
    "<strong>Utpadan:</strong> Bharat ne 2024-25 me <strong>247.87 million tonnes</strong> doodh banaya, 2023-24 ke 239.30 MT se <strong>3.58%</strong> zyada, aur Bharat duniya ka sabse bada doodh utpadak hai — global utpadan ka lagbhag ek-chauthai (PIB factsheet, 25 Nov 2026; BAHS 2025). Paanch saal ka rasta — 209.96 (2020-21), 222.07, 230.58, 239.30, 247.87 MT — dikhata hai ki growth steady hai, ek saal ki chhalang nahi. 2014-15 (146.31 MT) se utpadan 69.41% badha hai, lagbhag 5.41% CAGR par.",
    "<strong>Per capita uplabdhata</strong> 2024-25 me <strong>485 gram per vyakti per din</strong> pahunchi, 2014-15 ke 319 g/day se zyada (+52.03%). Uplabdhata aur khapat ek cheez nahi hai: ye utpadan ko aabadi se bhaag dena hai, nuksaan, bachde ko pilana, processing conversion aur kshetriya asamanata se pehle. Uncha national average garib parivaron aur rajyon ki kam khapat ko chhupa sakta hai, isliye poshan neeti sirf average nahi, bantwara bhi dekhti hai.",
    "<strong>Productivity:</strong> ausat bovine productivity 1,640 kg/pashu/saal (2014-15) se badh kar <strong>2,800 kg/pashu/saal</strong> (2024-25) ho gayi. Yahi growth ka asli engine hai: per pashu zyada doodh matlab per litre kam laagat, per litre kam methane intensity, aur chaara zameen par kam dabav. Videsh ke high-yield system se antar abhi bhi bada hai, isliye genetics, feed quality, pashu swasthya aur garmi ke tanav ka prabandhan agla dashak tay karega.",
    "<strong>Bhugol:</strong> 2024-25 ke top paanch rajya — Uttar Pradesh 15.66%, Rajasthan 14.82%, Madhya Pradesh 9.12%, Gujarat 7.78%, Maharashtra 6.71% — mil kar Bharat ke lagbhag 54.09% doodh dete hain. Isliye procurement, chilling aur processing nivesh inhi belton me kendrit hai, jabki purvi aur uttar-purvi rajya ghate wale kshetra hain jahan sahakari vistaar (White Revolution 2.0) ka lakshya hai.",
    "<strong>Sahakari network:</strong> 22 milk federations, 241 district unions, 28 marketing dairies aur 25 Milk Producer Organisations lagbhag 2.45 lakh gaon aur 1.65 crore kisan sadasyon ko jodte hain (PIB, 25 Nov 2026). 31 Oct 2026 tak sahakari procurement 690.90 lakh kg/day aur liquid milk sales 462.95 lakh litres/day thi; bacha hua doodh paneer, dahi, makkhan, ghee aur powder jaise products me jata hai, jahan value addition aur flush-season balancing hota hai.",
    "<strong>In numberon ko professional ki tarah kaise padhein:</strong> hamesha saal, source aur paribhasha check karo. Utpadan (MT) ek survey estimate hai (Integrated Sample Survey), procurement (lakh kg/day) sangathit kshetra ka flow hai, aur per capita uplabdhata (g/day) ek derived ratio hai. In teeno ko milana dairy presentation ki sabse aam galti hai. Is app me har current figure ke saath source aur date di hai taaki dobara verify ho sake.",
  ],
};
const DEEP: Record<Lang, string[]> = {
  en: [
    "<strong>The economics in one line:</strong> dairy converts low-value biomass (crop residue, green fodder, oil cakes) into daily cash income. Unlike seasonal crops, milk pays every day or every ten days, which smooths rural household cash flow, funds school fees and inputs, and makes women — who do most animal care — central economic actors. Any policy that raises feed cost faster than milk price squeezes this engine first at the smallest farmer.",
    "<strong>Organised vs unorganised:</strong> a large share of marketable surplus still moves through informal channels (local vendors, halwais, direct sale). Organised procurement brings testing, chilling, transparent fat/SNF payment and food-safety control, but must compete on price and convenience. The professional question is never only 'how much milk', it is 'how much milk, of what quality, chilled how fast, paid how transparently'.",
    "<strong>Quality is the next frontier:</strong> bacterial load, somatic cell count, antibiotic residue, aflatoxin in feed, and adulteration decide whether Indian dairy can enter premium domestic and export markets. Payment on fat/SNF alone rewards solids; payment that also rewards hygiene (low SPC/SCC) changes farmer behaviour at the village society, which is the cheapest point of quality control in the whole chain.",
    "<strong>Climate and sustainability:</strong> heat stress cuts yield and fertility; methane from enteric fermentation is the sector's biggest emission. The practical levers are productivity per animal, balanced ration feeding, manure biogas, fodder planning for summer, shade and water in sheds, and breeding for heat tolerance. Sustainability in Indian dairy will be won by efficiency per litre, not by reducing milk for a protein-deficient population.",
    "<strong>Technology shift:</strong> automated milk collection with instant testing, bulk milk coolers, solar chilling, route optimisation, plant automation, rapid antibiotic and adulteration tests, and data systems that trace a can of milk from village to plant. Each technology must answer one question: does it lower cost per litre, raise quality, or reduce loss? If none, it is decoration.",
    "<strong>Future outlook:</strong> demand growth from income, urbanisation and value-added products (curd, paneer, cheese, flavoured milk, protein products) remains strong, while supply growth must come from productivity rather than animal numbers. The winners will be institutions — cooperatives, producer companies and private dairies alike — that pay farmers transparently, chill fast, test honestly and convert flush-season surplus into storable products without destroying farmer price.",
  ],
  hi: [
    "<strong>Arthashastra ek line me:</strong> dairy kam-mulya biomass (fasal avashesh, hara chaara, khali) ko roz ki nakad aay me badalta hai. Mausami fasal ke ulta, doodh roz ya har das din me paisa deta hai, jo gramin parivar ke cash flow ko sthir karta hai, school fees aur input ka kharcha nikalta hai, aur mahilaon ko — jo pashu dekhbhal ka zyada kaam karti hain — kendriya arthik bhumika deta hai. Jo neeti feed laagat ko doodh keemat se tez badhaye, wo is engine ko sabse pehle sabse chhote kisan par dabati hai.",
    "<strong>Sangathit vs asangathit:</strong> marketable surplus ka bada hissa abhi bhi anaupcharik channel (sthaniya vikreta, halwai, seedhi bikri) se jata hai. Sangathit procurement testing, chilling, pardarshi fat/SNF payment aur food-safety control lata hai, lekin use keemat aur suvidha par pratispardha karni padti hai. Professional sawal kabhi sirf 'kitna doodh' nahi hota, sawal hai 'kitna doodh, kaisi quality ka, kitni jaldi thanda, kitna pardarshi payment'.",
    "<strong>Quality agla morcha hai:</strong> bacterial load, somatic cell count, antibiotic residue, feed me aflatoxin, aur milawat tay karte hain ki Bharatiya dairy premium gharelu aur export bazaar me ghus sakta hai ya nahi. Sirf fat/SNF par payment solids ko inaam deta hai; swachhta (kam SPC/SCC) par bhi inaam dene wala payment gaon society par kisan ka vyavhaar badalta hai, jo poori chain me quality control ka sabse sasta bindu hai.",
    "<strong>Jalvaayu aur sthirata:</strong> garmi ka tanav yield aur prajanan ghatata hai; enteric fermentation se methane kshetra ka sabse bada utsarjan hai. Vyavharik upaay hain per pashu productivity, santulit aahar, gobar biogas, garmi ke liye chaara yojana, shed me chhaon aur paani, aur garmi sahne wali nasl. Bharatiya dairy me sthirata per litre karyakushalta se jeeti jayegi, protein-kami wali aabadi ka doodh ghata kar nahi.",
    "<strong>Technology badlav:</strong> turant testing ke saath automated milk collection, bulk milk cooler, solar chilling, route optimisation, plant automation, tez antibiotic aur milawat test, aur data system jo doodh ke can ko gaon se plant tak trace kare. Har technology ko ek sawal ka jawab dena hoga: kya ye per litre laagat ghatati hai, quality badhati hai, ya nuksaan kam karti hai? Agar koi nahi, to ye sajawat hai.",
    "<strong>Bhavishya ka drishtikon:</strong> aay, shahrikaran aur value-added products (dahi, paneer, cheese, flavoured milk, protein products) se maang growth majboot hai, jabki aapoorti growth pashu sankhya se nahi, productivity se aani chahiye. Jeet un sansthanon ki hogi — sahakari, producer company aur private dairy sab — jo kisan ko pardarshi payment dein, jaldi chill karein, imaandari se test karein aur flush-season ke atirikt doodh ko kisan keemat bigade bina sangrah yogya products me badlein.",
  ],
};
export function DairyIndustryCurrentTopic({ lang }: { lang: Lang }) {
  return <div>{CUR[lang].map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: p }} />)}</div>;
}
export function DairyIndustryDeepTopic({ lang }: { lang: Lang }) {
  return <div>{DEEP[lang].map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: p }} />)}</div>;
}
export const dairyIndustryNewTitles = {
  hi: { current: T.hi.curTitle, deep: T.hi.deepTitle },
  en: { current: T.en.curTitle, deep: T.en.deepTitle },
};
