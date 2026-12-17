import { NextResponse } from "next/server";

// Automatic live jobs feed for dairy / food / manufacturing professionals.
//
// Sources are free, keyless public job APIs that were verified live on
// 2026-12-17. No scraping, no invented listings, no refreshed fake dates:
// every job below carries the posting date and apply URL from its source.
// The response is cached/revalidated every 6 hours, so the feed updates
// itself with no manual work.

export const revalidate = 21600; // 6 hours

export interface LiveJob {
  id: string;
  title: string;
  company: string;
  location: string;
  postedAt: string; // ISO date from the source
  source: string;
  applyUrl: string;
  india: boolean;
}

// Title/company must clearly belong to dairy, food, FMCG, manufacturing,
// quality, lab, production or supply-chain work.
const RELEVANT =
  /\b(dairy|milk|food|beverage|fmcg|manufactur\w*|quality assurance|quality control|quality technician|qa\/qc|laboratory|production|packaging|microbiolog\w*|nutrition|supply chain|cold chain|process engineer|plant manager|plant engineer|factory|agri\w*|farm|sanitation)\b/i;
// Exclude obviously unrelated roles that keyword-match by accident.
const EXCLUDE =
  /\b(software|developer|revenue|go-to-market|ads|campaign|finance|human resources|hr operations|it operations|e-commerce|commercial operations|platform operations|product manager|sales|customer|recruiter|designer|marketing|content|seo|data|machine learning|people operations|security operations)\b/i;
const INDIA =
  /\b(india|bangalore|bengaluru|mumbai|delhi|gurgaon|gurugram|noida|hyderabad|chennai|pune|kolkata|ahmedabad|anand|jaipur|lucknow|indore|coimbatore|erode|salem|madurai|vijayawada|kochi|remote)\b/i;

function relevant(title: string, company: string): boolean {
  const text = `${title} ${company}`;
  return RELEVANT.test(text) && !EXCLUDE.test(title);
}

async function fetchJson(url: string): Promise<unknown> {
  const res = await fetch(url, {
    headers: { "User-Agent": "DairyHubJobs/1.0 (+https://dairyhub.vercel.app)" },
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

type Raw = Record<string, unknown>;
const str = (v: unknown): string => (typeof v === "string" ? v : "");

async function fromJobsEveryHour(): Promise<LiveJob[]> {
  // India locations + manufacturing category + food-safety skill feeds.
  const feeds = [
    "https://jobseveryhour.com/api/v1/locations/india.json",
    "https://jobseveryhour.com/api/v1/categories/manufacturing.json",
    "https://jobseveryhour.com/api/v1/skills/food-safety.json",
  ];
  const out: LiveJob[] = [];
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
      });
    }
  }
  return out;
}

async function fromArbeitnow(): Promise<LiveJob[]> {
  const data = (await fetchJson("https://www.arbeitnow.com/api/job-board-api")) as {
    data?: Raw[];
  };
  const out: LiveJob[] = [];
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
    });
  }
  return out;
}

async function fromJobicy(): Promise<LiveJob[]> {
  const data = (await fetchJson(
    "https://jobicy.com/api/v2/remote-jobs?count=100&geo=india"
  )) as { jobs?: Raw[] };
  const out: LiveJob[] = [];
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
    });
  }
  return out;
}

async function fromHimalayas(): Promise<LiveJob[]> {
  const data = (await fetchJson("https://himalayas.app/jobs/api?limit=100")) as {
    jobs?: Raw[];
  };
  const out: LiveJob[] = [];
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
    });
  }
  return out;
}

export async function GET() {
  const sources: Array<[string, () => Promise<LiveJob[]>]> = [
    ["Jobs Every Hour", fromJobsEveryHour],
    ["Arbeitnow", fromArbeitnow],
    ["Jobicy", fromJobicy],
    ["Himalayas", fromHimalayas],
  ];

  const settled = await Promise.allSettled(sources.map(([, fn]) => fn()));
  const jobs: LiveJob[] = [];
  const sourceStatus: Record<string, number> = {};
  settled.forEach((result, i) => {
    const name = sources[i][0];
    if (result.status === "fulfilled") {
      sourceStatus[name] = result.value.length;
      jobs.push(...result.value);
    } else {
      sourceStatus[name] = -1; // source unreachable this cycle
    }
  });

  // Deduplicate by normalised title + company, keep the newest copy.
  const byKey = new Map<string, LiveJob>();
  for (const job of jobs) {
    if (!job.applyUrl || !job.postedAt) continue;
    const key = `${job.title.toLowerCase().trim()}|${job.company.toLowerCase().trim()}`;
    const existing = byKey.get(key);
    if (!existing || job.postedAt > existing.postedAt) byKey.set(key, job);
  }

  const deduped = [...byKey.values()]
    .sort((a, b) => {
      if (a.india !== b.india) return a.india ? -1 : 1; // India / remote first
      return b.postedAt.localeCompare(a.postedAt); // then newest first
    })
    .slice(0, 60);

  return NextResponse.json({
    jobs: deduped,
    count: deduped.length,
    sources: sourceStatus,
    fetchedAt: new Date().toISOString(),
    refreshHours: 6,
  });
}
