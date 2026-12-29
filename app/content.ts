export const firm = {
  phone: "+91 98497 01209",
  email: "office@springforthcap.com",
  map: "https://maps.app.goo.gl/jmRpotpLbFGxyQh27",
  address: "T-Hub, Raidurgam, Hyderabad, Telangana, India",
};

export const navigation = [
  ["home", "Home"],
  ["about", "About us"],
  ["services", "Services"],
  ["why", "Why Springforth"],
  ["leadership", "Leadership"],
  ["team", "Team"],
  ["transactions", "Transactions"],
  ["events", "Events"],
  ["insights", "Market insights"],
] as const;

export const services = [
  {
    id: "strategy",
    name: "Strategic Advisory",
    stage: "Strategy & positioning",
    intro: "We help owners decide where to invest, how to expand and which parts of the business could be worth more under a different structure.",
    capabilities: ["Business plans and expansion strategy", "Business valuation and value creation", "India market entry", "Family business advisory"],
  },
  {
    id: "private-capital",
    name: "Private Capital",
    stage: "Capital & transaction solutions",
    intro: "We help founders raise private equity, from setting the terms of a round to finding investors who share the company’s growth plans.",
    capabilities: ["Private equity syndication", "Deal structure and investor positioning", "Financial and impact investor selection", "Investor outreach and negotiations"],
  },
  {
    id: "structured-debt",
    name: "Structured Debt Solutions",
    stage: "Capital & transaction solutions",
    intro: "We work with management teams to match borrowing terms and repayment schedules to their cash flows, assets and investment plans.",
    capabilities: ["Capital structure review", "Custom debt and hybrid financing", "Off-balance-sheet financing options", "Domestic and international lender outreach"],
  },
  {
    id: "mergers",
    name: "Mergers & Acquisitions",
    stage: "Capital & transaction solutions",
    intro: "We advise buyers and sellers on domestic and cross-border deals, from identifying a strategic fit to negotiating a purchase or sale.",
    capabilities: ["Buy-side and sell-side advisory", "Acquisition searches and buyer outreach", "Joint ventures and strategic alliances", "Spin-offs and carve-outs"],
  },
  {
    id: "transaction-advisory",
    name: "Transaction Advisory",
    stage: "Execution & closure",
    intro: "We coordinate the work between an initial offer and a signed agreement, helping management teams respond to diligence requests and resolve open issues.",
    capabilities: ["Due diligence and transaction structuring", "Documentation and closing coordination", "Coordination with legal and external advisors", "Go-to-market planning"],
  },
] as const;

export const sectors = [
  { id: "auto", name: "Auto Components", description: "A new customer programme can require tooling and capacity well before orders turn into cash. We help suppliers explore funding for that investment and evaluate acquisitions along the supply chain." },
  { id: "banking", name: "BFSI", description: "For banking, financial services and insurance businesses, we help management teams assess funding needs, identify institutional investors and explore strategic partnerships." },
  { id: "logistics", name: "Logistics", description: "We work with operators considering new warehouses, fleet expansion or a wider distribution network. Our advice covers capital requirements, financing structures and potential acquisitions." },
  { id: "pharma", name: "Pharmaceuticals", description: "We help pharmaceutical businesses assess the capital needed for a production facility, a new product portfolio or entry into another market, and identify investors or partners." },
  { id: "health", name: "Healthcare", description: "We advise healthcare providers on funding new facilities, acquiring complementary practices and bringing in a partner to expand a hospital or diagnostics network." },
  { id: "energy", name: "Energy & Renewables", description: "We help energy businesses compare equity and structured credit for project development, capacity expansion and investments in operating assets." },
  { id: "media", name: "Media & Entertainment", description: "We work with founders to evaluate investment in content and distribution, identify strategic partners and prepare for a capital raise or sale." },
  { id: "consumer", name: "Consumer Goods", description: "We help consumer brands plan for the working capital, production capacity and distribution investment required to reach new customers." },
  { id: "technology", name: "Information Technology", description: "We support technology founders as they evaluate growth funding, enter new markets or consider a strategic buyer for their business." },
] as const;

export const growthSteps = [
  {
    id: "capital",
    label: ["Assess", "capital needs"],
    compact: ["Capital", "needs"],
    detail: "We review cash flow and investment plans to work out how much capital you need and when.",
  },
  {
    id: "opportunities",
    label: ["Evaluate", "growth options"],
    compact: ["Growth", "options"],
    detail: "We compare new markets, capacity expansion and acquisitions against your goals and budget.",
  },
  {
    id: "structure",
    label: ["Build a", "tailored plan"],
    compact: ["Tailored", "plan"],
    detail: "We design a mix of equity, debt or strategic partnerships that fits your cash flow and ownership goals.",
  },
  {
    id: "execution",
    label: ["Execute", "the plan"],
    compact: ["Execute", "the plan"],
    detail: "We approach investors and lenders, negotiate terms and coordinate due diligence through closing.",
  },
  {
    id: "growth",
    label: ["Grow the", "business"],
    compact: ["Business", "growth"],
    detail: "Your team can put the funding to work by opening a new location, adding capacity or integrating an acquisition.",
  },
] as const;

export const facts = [
  { icon: "calendar", value: "2011", label: "Year founded" },
  { icon: "handshake", value: "50", suffix: "+", label: "Completed transactions" },
  { icon: "coins", value: "$450M", suffix: "+", label: "Total transaction value" },
  { icon: "globe", value: "3", label: "Countries served" },
];

export const strengths = [
  {
    icon: "target",
    title: "Advice built around founders",
    description: "We start with what owners want to achieve, including how much control to retain, when to raise capital and what a future exit could look like.",
  },
  {
    icon: "briefcase",
    title: "Partners stay involved",
    description: "A senior partner works with management, investors and external advisors through preparation, negotiation and closing.",
  },
  {
    icon: "research",
    title: "Research across nine sectors",
    description: "We combine sector research with AI-assisted analysis of investors and alternative investment funds to identify likely partners for each business.",
  },
  {
    icon: "chart",
    title: "Mid-market experience",
    description: "Our team has completed more than 50 transactions across equity, structured credit and M&A, including both domestic and cross-border work.",
  },
  {
    icon: "network",
    title: "A network beyond capital",
    description: "Our relationships with founders, lenders, private equity funds and corporate buyers give clients several routes to a deal.",
  },
];

export type Person = {
  id: string;
  name: string;
  role: string;
  prior?: string;
  linkedin?: string;
};

export const leadership: Person[] = [
  { id: "richard", name: "Richard B Saldanha", role: "Chairman", prior: "Blackstone · Unilever", linkedin: "richard-b-saldanha-550b2a2" },
  { id: "kalyan", name: "Kalyan V Sivalenka, CFA", role: "Founder & MD", prior: "Citibank · Kotak", linkedin: "kalyansivalenka" },
  { id: "maheen", name: "M. Maheen Kannu", role: "Director", prior: "Gati", linkedin: "maheenkannu" },
  { id: "pradeep", name: "Pradeep Dhobale", role: "Director", prior: "FICCI · ITC", linkedin: "pradeep-dhobale-b840b112" },
  { id: "samir", name: "Samir Bhandari", role: "Advisory Partner", prior: "Nomura · J.P. Morgan" },
  { id: "pranav", name: "Pranav Joshi", role: "Advisory Partner", prior: "Citibank · Kotak" },
  { id: "vikash", name: "Vikash Kumar", role: "Advisory Partner", prior: "SBI Caps · Deloitte", linkedin: "vikash-in" },
  { id: "charan", name: "Charan Damaraju", role: "Partner, Client Relations", prior: "HDFC Bank", linkedin: "charansrihari" },
  { id: "dinesh", name: "Dinesh Thakur", role: "Partner, Client Relations", prior: "HDFC Bank · Kotak", linkedin: "dinesh-thakur18" },
  { id: "manish", name: "Manish Jain, CFA", role: "Advisory Partner", prior: "Citibank · Fidelity", linkedin: "manish-jain-cfa-2569a91" },
  { id: "suresh", name: "Suresh Dundigalla", role: "Advisory Partner", prior: "ABN AMRO · ICICI Bank", linkedin: "dundigalla-suresh-b1509a9b" },
  { id: "joshua", name: "Dr. Joshua Kumar", role: "Advisory Partner", prior: "Knight Frank", linkedin: "dr-joshua-kumar-51047636" },
];

export const team: Person[] = [
  { id: "dipeesha", name: "Dipeesha Pal", role: "Senior Associate", linkedin: "dipeesha-pal-81b120193" },
  { id: "rithwik", name: "Rithwik Ravipati", role: "Senior Analyst", linkedin: "rithwik-ravipati-64a6491b3" },
  { id: "kiran-kashyap", name: "Kiran Kashyap", role: "Analyst", linkedin: "kiran-kashyap-sai" },
  { id: "rishika", name: "Rishika Kaleru", role: "IB Operations", linkedin: "rishika-kaleru-745214334" },
  { id: "harshita", name: "Harshita Sharma", role: "Junior Analyst", linkedin: "harshita-kumari-3130221b2" },
  { id: "srujan", name: "Srujan Vaddiraju", role: "Junior Analyst", linkedin: "srujan-vaddiraju" },
  { id: "kruthi", name: "Kruthi Kura", role: "Junior Analyst", linkedin: "kruthi-kv" },
  { id: "bharat", name: "Bharat Kumar", role: "IT Support", linkedin: "bharathkumar-parunandula-23021bb1" },
  { id: "kiran-matta", name: "Kiran Matta", role: "IT Support", linkedin: "kiranmatta455" },
];

export const articleUrl = "/equity-or-structured-debt-choosing-the-right-capital-route/";
export const articleTitle = "Equity or Structured Debt: Choosing the Right Capital Route";
