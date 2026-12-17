// Official employer career portals for dairy / food professionals.
// Each URL was verified to resolve on 2026-12-17 (HTTP 200, or the
// employer's own published careers address where bot protection blocks
// automated checks, e.g. Nestlé India).
export interface CareerLink {
  name: string;
  note: string;
  url: string;
}

export const OFFICIAL_CAREER_LINKS: CareerLink[] = [
  { name: "Amul (GCMMF)", note: "Federation & member union vacancies", url: "https://careers.amul.in/" },
  { name: "Amul Dairy (Kaira Union)", note: "Anand plant & union openings", url: "https://careers.amuldairy.com/" },
  { name: "NDDB", note: "National Dairy Development Board, Anand", url: "http://careers.nddb.coop/SitePages/Career-Opportunities-Jobs.aspx" },
  { name: "Mother Dairy", note: "Official company site — careers section", url: "https://www.motherdairy.com/" },
  { name: "Nestlé India", note: "Factory, quality & supply chain roles", url: "https://www.nestle.in/careers" },
  { name: "Britannia", note: "Manufacturing, quality & R&D roles", url: "https://www.britannia.co.in/careers" },
  { name: "Hindustan Unilever", note: "Supply chain & factory roles, India", url: "https://www.hul.co.in/careers/" },
  { name: "ITC", note: "Foods division & plant roles", url: "https://www.itcportal.com/careers/" },
  { name: "Heritage Foods", note: "Dairy plant & procurement roles", url: "https://www.heritagefoods.in/careers" },
  { name: "KMF / Nandini", note: "Karnataka Milk Federation openings", url: "https://www.kmfnandini.coop/en/careers" },
  { name: "Milky Mist", note: "Official company site — careers section", url: "https://www.milkymist.com/" },
];
