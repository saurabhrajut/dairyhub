import { NextResponse } from "next/server";

// Permanent real jobs feed for dairy / food professionals.
//
// Sources (all live-tested 2026-12-17/18, no invented listings or dates):
//  1. FoodTech Network RSS — daily real India food/dairy job posts with
//     true publication dates, company and location in the post body.
//  2. NDDB official careers page — parsed vacancy links (official portal).
//  3. Amul Dairy careers — server-rendered current-vacancy categories.
//  4. Free keyless global feeds (Jobs Every Hour, Arbeitnow, Jobicy,
//     Himalayas), tightened to dairy/food roles only.
//  5. Optional Adzuna India + Jooble — enabled automatically when free
//     API keys are set in the environment (ADZUNA_APP_ID, ADZUNA_APP_KEY,
//     JOOBLE_API_KEY). Without keys they are skipped gracefully.
//
// Anti-repeat / freshness: deduplicated across sources, listings older
// than 45 days (when a real date is known) are dropped, newest first
// with India/official first, "New" only for real dates within 7 days.
// Cached/revalidated every 3 hours — updates itself, no manual work.

export const revalidate = 10800; // 3 hours

export interface LiveJob {
  id: string;
  title: string;
  company: string;
  location: string;
  postedAt: string; // ISO date from source, "" if source gives none
  source: string;
  applyUrl: string;
  india: boolean;
  official: boolean;
  isNew: boolean;
  description?: string;
  salary?: string;
  skills?: string[];
}

type RawJob = Omit<LiveJob, "isNew">;

const DAY = 86400000;
const MAX_AGE_DAYS = 45;

// Dairy/food only — generic manufacturing noise removed.
const RELEVANT =
  /\b(dairy|milk|food|beverage|fmcg|quality assurance|quality control|qa\/qc|microbiolog\w*|nutrition|cold chain|agri\w*|farm|sanitation|fssai|haccp|pasteuri[sz]\w*|fermentation|bakery|confectionery|snack|edible oil|spice|tea|coffee)\b/i;
const ROLE_OK =
  /\b(manager|executive|officer|technician|technologist|engineer|supervisor|operator|analyst|scientist|head|lead|trainee|intern|specialist|coordinator|incharge|in-charge|chemist|microbiologist|production|quality|plant|factory|procurement|supply chain|regulatory|packaging|laboratory|lab)\b/i;
const EXCLUDE =
  /\b(software|developer|revenue|go-to-market|ads|campaign|finance|human resources|hr operations|it operations|e-commerce|commercial operations|platform operations|product manager|sales|customer|recruiter|designer|marketing|content|seo|machine learning|people operations|security operations|data analyst|data scientist)\b/i;
const INDIA =
  /\b(india|bangalore|bengaluru|mumbai|delhi|gurgaon|gurugram|noida|hyderabad|chennai|pune|kolkata|ahmedabad|anand|jaipur|lucknow|indore|coimbatore|erode|salem|madurai|vijayawada|kochi|haldwani|uttarakhand|gujarat|maharashtra|karnataka|tamil nadu|uttar pradesh|madhya pradesh|rajasthan|punjab|haryana|kerala|telangana|andhra|west bengal|odisha|assam|bihar|jharkhand|chhattisgarh|himachal|goa|remote)\b/i;

function relevant(title: string, company: string): boolean {
  const text = `${title} ${company}`;
  return RELEVANT.test(text) && ROLE_OK.test(title) && !EXCLUDE.test(title);
}

const UA = "Mozilla/5.0 (compatible; DairyHubJobs/2.0; +https://dairyhub.vercel.app)";

async function fetchWithTimeout(url: string, init?: RequestInit): Promise<Response> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    return await fetch(url, {
      ...init,
      signal: ctrl.signal,
      headers: { "User-Agent": UA, ...(init?.headers ?? {}) },
      next: { revalidate },
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchJson(url: string): Promise<unknown> {
  const res = await fetchWithTimeout(url);
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

async function fetchText(url: string): Promise<string> {
  const res = await fetchWithTimeout(url);
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.text();
}

type Raw = Record<string, unknown>;
const cleanDesc = (v: unknown): string => stripTags(typeof v === "string" ? v : "").slice(0, 1500);
const arr = (v: unknown): string[] => Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").slice(0, 12) : [];
const str = (v: unknown): string => (typeof v === "string" ? v : "");

function decodeEntities(s: string): string {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripTags(s: string): string {
  const noCdata = s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  return decodeEntities(noCdata.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

// ---------- 1. FoodTech Network RSS (India food/dairy, daily) ----------
async function fromFoodTechNetwork(): Promise<RawJob[]> {
  const xml = await fetchText("https://foodtechnetwork.in/feed/");
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  const out: RawJob[] = [];
  for (const item of items) {
    const cats = [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)].map((m) =>
      stripTags(m[1]).toLowerCase()
    );
    // Keep job posts only, drop news/articles.
    if (!cats.some((c) => c.includes("job"))) continue;
    const rawTitle = stripTags(item.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
    const link = stripTags(item.match(/<link>([\s\S]*?)<\/link>/)?.[1] ?? "");
    const pub = item.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] ?? "";
    const body = item.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/)?.[1] ?? "";
    const bodyText = stripTags(body);
    const company =
      bodyText.match(/Company:\s*([^|]+?)(?:\s+Position:|\s+Location:|\s+Experience:|$)/)?.[1]?.trim() ??
      "";
    const location =
      bodyText.match(/Location:\s*([^|]+?)(?:\s+Experience:|\s+Department:|\s+Eligibility|$)/)?.[1]?.trim() ??
      "India";
    // Title pattern is "Role – Company"; split for a clean card.
    const parts = rawTitle.split(/\s+[–—-]\s+/);
    const title = parts[0]?.trim() || rawTitle;
    const cleanField = (v: string) =>
      v.split(/\s+(?:Job Summary|Industry|Stipend|We are looking|Interested|Candidates|Experience|Department|Eligibility|Position|Location)\b/i)[0]
        .replace(/[.,;]+$/, "")
        .trim();
    const finalCompany =
      cleanField(company) || cleanField(parts.slice(1).join(" – ")) || "Food industry employer";
    if (!title || !link) continue;
    // Drop news/articles that carry a job category by mistake.
    if (!ROLE_OK.test(title) || /\b(confirms|partners with|launches|announces|amid|cyberattack)\b/i.test(rawTitle))
      continue;
    const posted = pub ? new Date(pub) : null;
    out.push({
      id: `ftn-${link}`,
      title,
      company: finalCompany.slice(0, 80),
      location: cleanField(location).slice(0, 80) || "India",
      postedAt: posted && !isNaN(posted.getTime()) ? posted.toISOString() : "",
      source: "FoodTech Network",
      applyUrl: link,
      india: true,
      official: false,
      description: bodyText.slice(0, 1500),
    });
  }
  return out;
}

// ---------- 2. NDDB official careers ----------
async function fromNddb(): Promise<RawJob[]> {
  const html = await fetchText(
    "https://careers.nddb.coop/SitePages/Career-Opportunities-Jobs.aspx"
  );
  const out: RawJob[] = [];
  const seen = new Set<string>();
  for (const m of html.matchAll(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = decodeEntities(m[1]).trim();
    const text = stripTags(m[2]);
    if (text.length < 8 || text.length > 120) continue;
    if (!/\b(manager|director|executive|officer|scientist|engineer|analyst|trainee)\b/i.test(text))
      continue;
    if (!/(career|job|vacanc|opportunit|apply)/i.test(href)) continue;
    const url = href.startsWith("http")
      ? href
      : `https://careers.nddb.coop${href.startsWith("/") ? "" : "/"}${href}`;
    if (seen.has(url)) continue;
    seen.add(url);
    out.push({
      id: `nddb-${url}`,
      title: text,
      company: "NDDB (National Dairy Development Board)",
      location: "Anand, Gujarat",
      postedAt: "", // listing page gives no date — never invent one
      source: "NDDB Official Portal",
      applyUrl: url,
      india: true,
      official: true,
    });
  }
  return out.slice(0, 20);
}

// ---------- 3. Amul Dairy careers (server-rendered categories) ----------
async function fromAmulDairy(): Promise<RawJob[]> {
  const html = await fetchText("https://careers.amuldairy.com/");
  const text = stripTags(
    html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ")
  );
  const m = text.match(/Current Vacancies\s*:?\s*(.+?)(?:Interested|©|$)/i);
  if (!m) return [];
  const categories = m[1].replace(/\s+/g, " ").trim().slice(0, 160);
  if (!categories) return [];
  return [
    {
      id: "amul-dairy-current-vacancies",
      title: `Current Vacancies — ${categories}`,
      company: "Amul Dairy (Kaira District Co-operative Milk Producers' Union)",
      location: "Anand, Gujarat",
      postedAt: "",
      source: "Amul Dairy Official Portal",
      applyUrl: "https://careers.amuldairy.com/",
      india: true,
      official: true,
    },
  ];
}

// ---------- 4. Free keyless global feeds (dairy/food only) ----------
async function fromJobsEveryHour(): Promise<RawJob[]> {
  const feeds = [
    "https://jobseveryhour.com/api/v1/locations/india.json",
    "https://jobseveryhour.com/api/v1/skills/food-safety.json",
  ];
  const out: RawJob[] = [];
  for (const feed of feeds) {
    const data = (await fetchJson(feed)) as { jobs?: Raw[] };
    for (const j of data.jobs ?? []) {
      const title = str(j.title);
      const company = str(j.company);
      if (!title || !relevant(title, company)) continue;
      out.push({
        id: `jeh-${str(j.url)}`,
        title,
        company,
        location: str(j.location) || "Not specified",
        postedAt: str(j.posted_at) || str(j.posted),
        source: "Jobs Every Hour",
        applyUrl: str(j.url),
        india: INDIA.test(str(j.location)),
        official: false,
        description: cleanDesc(j.description ?? j.summary),
        salary: str(j.salary),
        skills: arr(j.skills ?? j.tags),
      });
    }
  }
  return out;
}

async function fromArbeitnow(): Promise<RawJob[]> {
  const data = (await fetchJson("https://www.arbeitnow.com/api/job-board-api")) as {
    data?: Raw[];
  };
  const out: RawJob[] = [];
  for (const j of data.data ?? []) {
    const title = str(j.title);
    const company = str(j.company_name);
    if (!title || !relevant(title, company)) continue;
    const created = typeof j.created_at === "number" ? j.created_at : 0;
    out.push({
      id: `arbeitnow-${str(j.slug)}`,
      title,
      company,
      location: str(j.location) || "Not specified",
      postedAt: created ? new Date(created * 1000).toISOString() : "",
      source: "Arbeitnow",
      applyUrl: str(j.url),
      india: INDIA.test(str(j.location)),
      official: false,
      description: cleanDesc(j.description),
      skills: arr(j.tags),
    });
  }
  return out;
}

async function fromJobicy(): Promise<RawJob[]> {
  const data = (await fetchJson(
    "https://jobicy.com/api/v2/remote-jobs?count=100&geo=india"
  )) as { jobs?: Raw[] };
  const out: RawJob[] = [];
  for (const j of data.jobs ?? []) {
    const title = str(j.jobTitle);
    const company = str(j.companyName);
    if (!title || !relevant(title, company)) continue;
    out.push({
      id: `jobicy-${String(j.id ?? str(j.url))}`,
      title,
      company,
      location: str(j.jobGeo) || "Remote",
      postedAt: str(j.pubDate),
      source: "Jobicy",
      applyUrl: str(j.url),
      india: true,
      official: false,
      description: cleanDesc(j.jobExcerpt ?? j.jobDescription),
      salary: [j.annualSalaryMin, j.annualSalaryMax].filter(Boolean).join(" - "),
      skills: arr(j.jobIndustry),
    });
  }
  return out;
}

async function fromHimalayas(): Promise<RawJob[]> {
  const data = (await fetchJson("https://himalayas.app/jobs/api?limit=100")) as {
    jobs?: Raw[];
  };
  const out: RawJob[] = [];
  for (const j of data.jobs ?? []) {
    const title = str(j.title);
    const company = str(j.companyName);
    if (!title || !relevant(title, company)) continue;
    const locs = Array.isArray(j.locationRestrictions)
      ? (j.locationRestrictions as string[]).join(", ")
      : "";
    out.push({
      id: `himalayas-${str(j.guid) || str(j.applicationLink)}`,
      title,
      company,
      location: locs || "Remote",
      postedAt:
        typeof j.pubDate === "number"
          ? new Date(j.pubDate * 1000).toISOString()
          : str(j.pubDate),
      source: "Himalayas",
      applyUrl: str(j.applicationLink),
      india: INDIA.test(locs),
      official: false,
      description: cleanDesc(j.excerpt ?? j.description),
      salary: [j.minSalary, j.maxSalary].filter(Boolean).join(" - "),
      skills: arr(j.categories),
    });
  }
  return out;
}

// ---------- 5. Optional keyed India APIs (free keys, env-only) ----------
const INDIA_QUERIES = [
  "dairy",
  "milk plant",
  "food technology",
  "quality assurance food",
  "food production",
  "FMCG plant",
];

async function fromAdzuna(): Promise<RawJob[]> {
  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;
  if (!appId || !appKey) return [];
  const out: RawJob[] = [];
  for (const q of INDIA_QUERIES) {
    const url =
      `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${encodeURIComponent(appId)}` +
      `&app_key=${encodeURIComponent(appKey)}&results_per_page=20&max_days_old=45` +
      `&what=${encodeURIComponent(q)}&content-type=application/json`;
    const data = (await fetchJson(url)) as { results?: Raw[] };
    for (const j of data.results ?? []) {
      const title = stripTags(str(j.title));
      const company = str((j.company as Raw)?.display_name);
      if (!title || EXCLUDE.test(title)) continue;
      out.push({
        id: `adzuna-${String(j.id ?? str(j.redirect_url))}`,
        title,
        company: company || "Employer via Adzuna",
        location: str((j.location as Raw)?.display_name) || "India",
        postedAt: str(j.created),
        source: "Adzuna India",
        applyUrl: str(j.redirect_url),
        india: true,
        official: false,
        description: cleanDesc(j.description),
        salary: [j.salary_min, j.salary_max].filter(Boolean).join(" - "),
      });
    }
  }
  return out;
}

async function fromJooble(): Promise<RawJob[]> {
  const key = process.env.JOOBLE_API_KEY;
  if (!key) return [];
  const out: RawJob[] = [];
  for (const q of INDIA_QUERIES) {
    const res = await fetchWithTimeout(`https://jooble.org/api/${encodeURIComponent(key)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ keywords: q, location: "India", page: "1" }),
    });
    if (!res.ok) throw new Error(`jooble -> ${res.status}`);
    const data = (await res.json()) as { jobs?: Raw[] };
    for (const j of data.jobs ?? []) {
      const title = stripTags(str(j.title));
      if (!title || EXCLUDE.test(title)) continue;
      out.push({
        id: `jooble-${String(j.id ?? str(j.link))}`,
        title,
        company: str(j.company) || "Employer via Jooble",
        location: str(j.location) || "India",
        postedAt: str(j.updated),
        source: "Jooble India",
        applyUrl: str(j.link),
        india: true,
        official: false,
        description: cleanDesc(j.snippet),
        salary: str(j.salary),
      });
    }
  }
  return out;
}

export async function GET() {
  const sources: Array<[string, () => Promise<RawJob[]>]> = [
    ["FoodTech Network", fromFoodTechNetwork],
    ["NDDB Official Portal", fromNddb],
    ["Amul Dairy Official Portal", fromAmulDairy],
    ["Adzuna India", fromAdzuna],
    ["Jooble India", fromJooble],
    ["Jobs Every Hour", fromJobsEveryHour],
    ["Arbeitnow", fromArbeitnow],
    ["Jobicy", fromJobicy],
    ["Himalayas", fromHimalayas],
  ];

  const settled = await Promise.allSettled(sources.map(([, fn]) => fn()));
  const jobs: RawJob[] = [];
  const sourceStatus: Record<string, number> = {};
  settled.forEach((result, i) => {
    const name = sources[i][0];
    if (result.status === "fulfilled") {
      sourceStatus[name] = result.value.length;
      jobs.push(...result.value);
    } else {
      sourceStatus[name] = -1; // unreachable this cycle, feed continues
    }
  });

  const now = Date.now();
  // Deduplicate across sources by normalised title+company and by URL;
  // keep the copy with the newest real date (official copy wins ties).
  const byKey = new Map<string, RawJob>();
  const seenUrls = new Set<string>();
  for (const job of jobs) {
    if (!job.applyUrl) continue;
    const postedMs = job.postedAt ? Date.parse(job.postedAt) : NaN;
    if (!isNaN(postedMs) && now - postedMs > MAX_AGE_DAYS * DAY) continue; // stale
    const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    const key = `${norm(job.title)}|${norm(job.company)}`;
    const urlKey = job.applyUrl.split("?")[0].toLowerCase();
    const existing = byKey.get(key);
    if (!existing) {
      if (seenUrls.has(urlKey)) continue;
      byKey.set(key, job);
      seenUrls.add(urlKey);
    } else {
      const a = existing.postedAt ? Date.parse(existing.postedAt) : 0;
      const b = isNaN(postedMs) ? 0 : postedMs;
      if (b > a || (b === a && job.official && !existing.official)) byKey.set(key, job);
    }
  }

  const rank = (j: RawJob) => (j.official ? 0 : j.india ? 1 : 2);
  const deduped: LiveJob[] = [...byKey.values()]
    .sort((a, b) => {
      if (rank(a) !== rank(b)) return rank(a) - rank(b);
      const ta = a.postedAt ? Date.parse(a.postedAt) : 0;
      const tb = b.postedAt ? Date.parse(b.postedAt) : 0;
      return tb - ta; // newest first; undated official listings stay in rank
    })
    .slice(0, 80)
    .map((j) => ({
      ...j,
      isNew: !!j.postedAt && now - Date.parse(j.postedAt) <= 7 * DAY,
    }));

  return NextResponse.json({
    jobs: deduped,
    count: deduped.length,
    indiaCount: deduped.filter((j) => j.india).length,
    officialCount: deduped.filter((j) => j.official).length,
    sources: sourceStatus,
    fetchedAt: new Date().toISOString(),
    refreshHours: 3,
  });
}
