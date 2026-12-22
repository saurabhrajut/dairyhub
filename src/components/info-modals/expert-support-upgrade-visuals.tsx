"use client";

// Expert Support upgrade (2026-12-22): at-a-glance how consultation works,
// how to ask a question an expert can actually answer, real consultation
// problems + troubleshooting, and a deep guide. English + Hinglish (Roman),
// numbers identical in both. No prices are invented here — an expert's own
// listed fee (or "fee on request") is what the card shows.

type Lang = "hi" | "en";

const L = {
  hi: {
    glanceTitle: "Ek Nazar Mein — Expert Consultation Kaise Kaam Karta Hai",
    glanceCaption:
      "Sahi expert chuno, saaf sawal bhejo, jawab chat me milega. Fee expert khud apni profile me likhta hai — card par jo dikhe wahi hai, chhupa charge nahi.",
    steps: [
      { name: "1. Expert Chuno", note: "Specialization, tags aur experience dekho — CIP ki problem hai to CIP tag wala expert, FSSAI ki hai to compliance wala.", color: "bg-sky-100 border-sky-300 text-sky-900" },
      { name: "2. Online Status Dekho", note: "Green dot = expert online hai, jawab jaldi milega. Offline expert ko bhi message ja sakta hai, jawab uske online aane par milega.", color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
      { name: "3. Saaf Sawal Bhejo", note: "Plant, product, number aur problem — jaise: 5000 L/day toned milk, SNF 8.2 aa raha hai jabki target 8.5 hai, CLR 27. Sirf 'SNF kam hai' se expert andaza lagayega.", color: "bg-amber-100 border-amber-300 text-amber-900" },
      { name: "4. Chat Me Baat Karo", note: "Jawab isi chat me aayega, purani baat-cheet bhi yahin milegi. Expert ne phone/WhatsApp diya ho to wahan bhi baat ho sakti hai.", color: "bg-purple-100 border-purple-300 text-purple-900" },
      { name: "5. Fee Pehle Samjho", note: "Card par ₹/hr fee expert ki apni hai. 'Fee on request' matlab pehle chat me fee confirm karo, phir consultation shuru karo.", color: "bg-orange-100 border-orange-300 text-orange-900" },
      { name: "6. Khud Expert Bano", note: "'Join as a Real Expert' se apni profile banao — specialization, tags, fee aur number do, profile turant directory me dikhegi.", color: "bg-rose-100 border-rose-300 text-rose-900" },
    ],
    askTitle: "Achha Sawal Kaise Likhein — Expert Ko Ye 5 Cheezein Do",
    ask: [
      "Product + capacity: toned milk 5000 L/day, paneer 200 kg/day — scale se jawab badal jata hai",
      "Asli number: Fat, SNF, CLR, temperature, pH, jo bhi problem se juda hai — bina number ke salah andaza hoti hai",
      "Target kya hai: SNF 8.5 chahiye, shelf life 7 din chahiye — expert gap dekh kar rasta deta hai",
      "Ab tak kya try kiya: SMP badhaya, temperature badhaya — dohra salah bachega",
      "Photo/record ki jaankari shabdon me: rang, badboo, jhaag, deposit kahan hai — jo dikh raha hai wahi likho",
    ],
    problemTitle: "Real Consultation Problems — Kaaran Aur Hal",
    problemHead: ["Problem", "Asli kaaran", "Hal"],
    problems: [
      ["Expert jawab nahi de raha", "Expert offline hai ya notification band hai", "Green dot wala expert chuno; urgent ho to WhatsApp/phone (profile me diya ho to) use karo"],
      ["Jawab generic lag raha hai", "Sawal me number/scale nahi tha", "Upar wali 5 cheezein jod kar dobara poochho — jawab specific ho jayega"],
      ["Fee par confusion", "Consultation se pehle fee confirm nahi ki", "Pehle chat me ₹/hr aur samay confirm karo, phir aage badho"],
      ["Galat specialization ka expert chuna", "Sirf naam dekh kar chat kholi", "Search me tag likho — CIP, HACCP, FSSAI, ETP — sahi expert upar aayega"],
      ["Apni profile par client nahi aa rahe", "Tags khaali hain ya status offline hai", "Dashboard me online karo, 3-5 sahi tags aur saaf bio likho"],
      ["Purani chat nahi mil rahi", "Dusre expert ki chat khol li", "Usi expert ki card kholo — chat expert ke hisaab se alag rehti hai"],
    ],
    deepTitle: "Deep Guide — Expert Se Zyada Se Zyada Fayda Kaise Lein",
    deep: [
      "Consultation ka matlab hai expert ke experience ko apni problem par lagana. Ek achha expert pehle sawal poochhta hai, seedha jawab nahi deta — kyunki dairy plant ki har problem ke peeche 3-4 kaaran ho sakte hain. SNF kam aane ka kaaran doodh ki quality bhi ho sakti hai, CLR reading ki galti bhi, aur standardization ka hisaab bhi. Isliye expert ko number do, wo kaaran alag karega.",
      "Fee wala model saaf rakho: card ki ₹/hr fee expert ki apni ghoshit fee hai, DairyHub beech me koi chhupa charge nahi jodta. Consultation shuru karne se pehle chat me do cheezein confirm karo — kul samay kitna lagega aur fee usi hisaab se kitni hogi. Ye ek line baad ke saare confusion khatm kar deti hai.",
      "Apni jaankari ki hifazat bhi samjho: chat me wahi bhejo jo problem ke liye zaroori hai. Plant ka naam, customer ka naam ya recipe ke exact formula tabhi do jab expert ko sach me chahiye ho. Aam taur par number aur process ki jaankari hi kaafi hoti hai — jaise temperature, samay, Fat/SNF, equipment ka type.",
      "Expert banna hai to profile hi tumhari dukaan hai: sahi specialization, 3-5 tags jo asal kaam dikhayein, saaf bio me saal aur plant ka type, aur status online jab sach me uplabdh ho. Offline dikh kar jawab na dena profile ki saakh khatm karta hai; online reh kar jaldi jawab dena hi client laata hai.",
      "Aakhir me, expert ki salah ko apne plant par chhote trial se parakho. Salah sahi disha deti hai, lekin har plant ka doodh, paani aur machine alag hai. Ek batch par try karo, number note karo, phir poora badlav karo — yahi professional tarika hai, aur yahi baat expert bhi kahega.",
    ],
    note: "Note: Expert ki fee aur uplabdhata expert khud apni profile me deta hai. Koi bhi bada badlav plant par trial ke bina mat karo, aur food safety se juda faisla apni SOP/FSSAI niyam se final karo.",
  },
  en: {
    glanceTitle: "At a Glance — How Expert Consultation Works",
    glanceCaption:
      "Pick the right expert, send a clear question, get the answer in chat. The fee is set by the expert on their own profile — what the card shows is what it is, no hidden charge.",
    steps: [
      { name: "1. Choose the Expert", note: "Check specialization, tags and experience — a CIP problem needs a CIP-tagged expert, an FSSAI problem a compliance one.", color: "bg-sky-100 border-sky-300 text-sky-900" },
      { name: "2. Check Online Status", note: "Green dot = expert is online, reply will be quick. You can message an offline expert too; the reply comes when they are back.", color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
      { name: "3. Send a Clear Question", note: "Plant, product, numbers and problem — e.g. 5000 L/day toned milk, SNF coming 8.2 against target 8.5, CLR 27. Just 'SNF is low' forces guessing.", color: "bg-amber-100 border-amber-300 text-amber-900" },
      { name: "4. Talk in Chat", note: "The reply comes in this chat, and your earlier conversation stays here. If the expert shared phone/WhatsApp, you can talk there too.", color: "bg-purple-100 border-purple-300 text-purple-900" },
      { name: "5. Understand the Fee First", note: "The ₹/hr fee on the card is the expert's own. 'Fee on request' means confirm the fee in chat first, then start.", color: "bg-orange-100 border-orange-300 text-orange-900" },
      { name: "6. Become an Expert", note: "Use 'Join as a Real Expert' to create your profile — specialization, tags, fee and number; it appears in the directory instantly.", color: "bg-rose-100 border-rose-300 text-rose-900" },
    ],
    askTitle: "How to Ask Well — Give the Expert These 5 Things",
    ask: [
      "Product + capacity: toned milk 5000 L/day, paneer 200 kg/day — the answer changes with scale",
      "Real numbers: Fat, SNF, CLR, temperature, pH — whatever the problem touches; without numbers advice is a guess",
      "Your target: SNF 8.5 needed, shelf life 7 days needed — the expert works from the gap",
      "What you already tried: raised SMP, raised temperature — avoids repeated advice",
      "What you see, in words: colour, smell, foam, where the deposit is — describe exactly that",
    ],
    problemTitle: "Real Consultation Problems — Cause and Fix",
    problemHead: ["Problem", "Real cause", "Fix"],
    problems: [
      ["Expert is not replying", "Expert is offline or notifications are off", "Pick a green-dot expert; if urgent, use WhatsApp/phone if shared on the profile"],
      ["Reply feels generic", "The question had no numbers or scale", "Add the 5 things above and ask again — the reply becomes specific"],
      ["Confusion about fee", "Fee was not confirmed before consulting", "Confirm ₹/hr and time in chat first, then proceed"],
      ["Wrong specialization chosen", "Chat opened by name alone", "Search by tag — CIP, HACCP, FSSAI, ETP — the right expert surfaces"],
      ["No clients on my profile", "Tags are empty or status is offline", "Go online in the dashboard, add 3-5 true tags and a clear bio"],
      ["Old chat not found", "Opened a different expert's chat", "Open the same expert's card — chats are separate per expert"],
    ],
    deepTitle: "Deep Guide — Getting the Most From an Expert",
    deep: [
      "Consultation means applying an expert's experience to your problem. A good expert asks questions first instead of answering directly — because every dairy plant problem can have 3-4 causes. Low SNF can be milk quality, a wrong CLR reading, or the standardization calculation itself. Give numbers, and the expert can separate the causes.",
      "Keep the fee model clean: the ₹/hr on the card is the expert's own declared fee; DairyHub adds no hidden charge in between. Before starting, confirm two things in chat — how much time it will take and what the fee comes to. That one line removes all later confusion.",
      "Protect your information too: send only what the problem needs. Plant name, customer name or exact recipe formulas only when the expert truly needs them. Usually numbers and process details are enough — temperature, time, Fat/SNF, equipment type.",
      "If you want to be an expert, your profile is your shop: correct specialization, 3-5 tags showing real work, a clear bio with years and plant type, and online status only when truly available. Showing offline and not replying kills a profile's reputation; being online and replying fast brings clients.",
      "Finally, test expert advice on a small trial in your plant. Advice gives direction, but every plant's milk, water and machines differ. Try one batch, note the numbers, then make the full change — that is the professional way, and the expert will say the same.",
    ],
    note: "Note: Fee and availability are set by the expert on their own profile. Never make a big plant change without a trial, and finalize food-safety decisions against your SOP/FSSAI rules.",
  },
};

export function ExpertSupportAtAGlance({ lang }: { lang: Lang }) {
  const t = L[lang];
  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="min-w-0">
        <h3 className="text-sm sm:text-base font-bold text-slate-800 break-words">{t.glanceTitle}</h3>
        <p className="text-[11px] sm:text-xs text-slate-500 mt-1 leading-normal break-words">{t.glanceCaption}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {t.steps.map((s) => (
          <div key={s.name} className={`min-w-0 rounded-xl border p-3 ${s.color}`}>
            <p className="text-[11px] sm:text-xs font-bold break-words">{s.name}</p>
            <p className="text-[10px] sm:text-[11px] mt-1 leading-normal break-words">{s.note}</p>
          </div>
        ))}
      </div>
      <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
        <h4 className="text-xs sm:text-sm font-bold text-slate-800 break-words">{t.askTitle}</h4>
        <ul className="mt-2 space-y-1.5">
          {t.ask.map((a) => (
            <li key={a} className="text-[11px] sm:text-xs text-slate-600 leading-normal break-words">• {a}</li>
          ))}
        </ul>
      </div>
      <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
        <h4 className="text-xs sm:text-sm font-bold text-slate-800 break-words">{t.problemTitle}</h4>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-[10px] sm:text-[11px]">
            <thead>
              <tr className="border-b border-slate-200">
                {t.problemHead.map((h) => (
                  <th key={h} className="py-1.5 pr-2 font-bold text-slate-700">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.problems.map((row) => (
                <tr key={row[0]} className="border-b border-slate-100 align-top">
                  {row.map((cell, i) => (
                    <td key={i} className="py-1.5 pr-2 text-slate-600 leading-normal">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
        <h4 className="text-xs sm:text-sm font-bold text-slate-800 break-words">{t.deepTitle}</h4>
        <div className="mt-2 space-y-2">
          {t.deep.map((p) => (
            <p key={p.slice(0, 24)} className="text-[11px] sm:text-xs text-slate-600 leading-relaxed break-words">{p}</p>
          ))}
        </div>
        <p className="mt-3 text-[10px] sm:text-[11px] text-slate-500 italic leading-normal break-words">{t.note}</p>
      </div>
    </div>
  );
}
