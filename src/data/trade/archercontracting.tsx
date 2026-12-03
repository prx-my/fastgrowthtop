import { HoursList } from "@/components/trade/Faq";
import type { TradeSite } from "@/components/trade/types";

// Concept mockup. Business details, services, photos and testimonials from archercontracting.com (home, gallery,
// testimonials pages), 4 Dec 2026. Hours are from the Birdeye and Nextdoor listings, not his site.
// Anything not verified (Google rating, towns served, insurance work, licence) is a .ph placeholder.
const img = (f: string) => `/builders/archercontracting/img/${f}`;
const phone = { display: "(231) 932-6736", tel: "+12319326736" };
const ph = (t: string) => <span className="ph">{t}</span>;

const hours = ["Monday to Friday, 7:30 am to 4:30 pm", "Saturday and Sunday: closed"];

export const archerContracting: TradeSite = {
  name: "Archer Contracting",
  logo: { src: img("logo-white.png"), width: 900, height: 190, alt: "Archer Contracting" },
  phone,
  email: "info@archercontracting.com",
  address: ["857 Duell Rd.", "Traverse City, MI 49686"],
  ctaLabel: "Start a project",
  rating: {
    score: ph("4.x"),
    count: ph("live count"),
    url: "https://www.google.com/search?q=Archer+Contracting+857+Duell+Rd+Traverse+City",
  },
  nav: [
    { label: "Services", href: "#services" },
    { label: "Our work", href: "#work" },
    { label: "Reviews", href: "#reviews" },
    { label: "Service area", href: "#area" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    title: <>Custom homes and remodels, built in Traverse City since&nbsp;1994</>,
    lead: "New homes, remodeling, decks, historical renovations and custom cabinetry. One local team from the first consultation to the final walkthrough.",
    note: "Office open Monday to Friday, 7:30 am to 4:30 pm.",
  },
  form: {
    title: "Start a project",
    sub: "Tell us what you’re planning. We’ll call to set up a first consultation.",
    services: ["New home", "Addition", "Kitchen or bath remodel", "Lower level or basement", "Deck or outdoor living", "Historical renovation", "Custom woodworking or cabinetry", "Windows and doors", "Something else"],
  },
  how: {
    title: "From first meeting to final walkthrough",
    lead: "The same team stays with your project from start to finish. Here’s how a build or remodel runs.",
    steps: [
      { title: "Consultation", body: "We meet at your home or lot, listen to what you want and look at what’s there." },
      { title: "Plan and estimate", body: "A clear scope and estimate, with the materials explained before anything starts." },
      { title: "One team builds it", body: "Our project managers coordinate the crew and the trades, and send you progress photos." },
      { title: "Final walkthrough", body: "We walk every room with you and finish the details before we call it done." },
    ],
    image: { src: img("kitchen-island.webp"), width: 1200, height: 798, alt: "Kitchen with a wood island and white cabinets, remodeled by Archer Contracting" },
  },
  services: {
    title: "What we build",
    groups: [
      { id: "new-homes", title: "New homes and additions", tone: "neutral", icon: null, items: [{ label: "Custom homes built to your plans" }, { label: "Additions and lower levels" }] },
      { id: "remodeling", title: "Residential remodeling", tone: "neutral", icon: null, items: [{ label: "Kitchens, baths and whole floors" }, { label: "Andersen windows and doors" }] },
      { id: "decks", title: "Decks and outdoor living", tone: "neutral", icon: null, items: [{ label: "Decks, railings and patios" }, { label: "TimberTech AZEK composite decking" }] },
      { id: "historic", title: "Historical renovations", tone: "neutral", icon: null, items: [{ label: "Older homes updated with care" }, { label: "Original character kept" }] },
      { id: "woodworking", title: "Custom woodworking and cabinetry", tone: "neutral", icon: null, items: [{ label: "Handcrafted cabinets and built-ins" }, { label: "Timber, trim and fireplace details" }] },
      { id: "repairs", title: "Insurance and water-damage repairs", tone: "neutral", icon: null, items: [{ label: "Rebuilding after burst pipes and flooding" }, { label: "Repair work after an insurance claim", note: "Confirm this is still offered" }] },
    ],
    extras: [],
    closing: "Every service gets its own page in the full site.",
  },
  proof: {
    title: "What homeowners say about Archer",
    creds: [
      "Locally owned and operated since 1994",
      "Andersen Certified Installer",
      "Award of Excellence, Builders Exchange of Northwest Michigan",
      "Member, Home Builders Association of the Grand Traverse Area",
      "Featured in Northern Home & Cottage, 2021",
      "[Michigan builder licence number, once confirmed]",
    ],
    // excerpts of testimonials published on archercontracting.com; dates and Google links to come from the live feed
    reviews: [
      { quote: "I have used Archer Contracting for two projects now, one small and one very large remodel. Both experiences have met my expectations and then some.", author: "Michelle", date: "Remodeling" },
      { quote: "We own an 1899 farmhouse in need of major remodeling and updating. After I met Jason, I knew Archer was a perfect fit.", author: "Jill", date: "Historical renovation" },
      { quote: "The job was completed on time and within budget and went above and beyond regarding standards for quality.", author: "Kim", date: "Basement addition" },
    ],
    photos: [
      { src: img("new-home-craftsman.webp"), width: 1200, height: 653, alt: "Rustic craftsman home among pine trees", caption: "Rustic craftsman, Green Lake." },
      { src: img("fireplace-stone.webp"), width: 1200, height: 1581, alt: "Stone fireplace with a wood mantel in a timber-ceilinged room", caption: "Stone fireplace and timber ceiling." },
      { src: img("deck-composite.webp"), width: 1200, height: 900, alt: "Composite deck with black metal railings", caption: "Composite deck and railings." },
    ],
  },
  area: {
    title: "Building across the Grand Traverse area",
    intro: "Based at 857 Duell Rd. in Traverse City. Our project managers live and work here.",
    towns: ["Traverse City", "Old Mission Peninsula", "Suttons Bay", "Leland", "Elk Rapids", "Interlochen", "Williamsburg", "Kingsley"],
    note: "[Towns to confirm with Scott]",
    map: {
      src: "https://www.google.com/maps?q=857+Duell+Rd,+Traverse+City,+MI+49686&output=embed",
      title: "Map showing Archer Contracting at 857 Duell Rd., Traverse City",
    },
  },
  faqs: [
    { q: "Do you build new homes as well as remodel?", a: <p>Yes. New homes and additions, kitchen, bath and whole-home remodels, decks, historical renovations and custom cabinetry.</p> },
    { q: "How does a project start?", a: <p>With a consultation at your home or lot. We talk through what you want, then come back with a scope and an estimate. Call <a href={`tel:${phone.tel}`}>{phone.display}</a> or send the project form.</p> },
    { q: "Do you work on older and historic homes?", a: <p>Yes. Historical renovation is one of our specialties, from farmhouses to cottages, keeping the character that makes them worth saving.</p> },
    { q: "Who owns Archer Contracting?", a: <p>Scott Grubb and Jason Vanderford, who worked at Archer for decades before buying the company in 2024. They still run projects themselves.</p> },
    { q: "Do you handle insurance repairs after water damage?", a: <p>{ph("Confirm with Scott, and how claims are handled")}</p> },
    { q: "Which towns do you serve?", a: <p>Traverse City and the Grand Traverse area. {ph("Final town list, once confirmed")}</p> },
    { q: "When is the office open?", a: <HoursList hours={hours} /> },
  ],
  hours,
  dispatchNote: "Send the project form any time. The office replies during business hours.",
  cta: {
    title: "Planning a build or a remodel?",
    body: `Call ${phone.display} or tell us about your project, and we’ll set up a consultation.`,
  },
  footer: {
    services: [
      { label: "New homes and additions", href: "#new-homes" },
      { label: "Residential remodeling", href: "#remodeling" },
      { label: "Decks and outdoor living", href: "#decks" },
      { label: "Historical renovations", href: "#historic" },
      { label: "Custom woodworking", href: "#woodworking" },
    ],
    company: [
      { label: "Our work", href: "#work" },
      { label: "Reviews", href: "#reviews" },
      { label: "Careers", href: "mailto:info@archercontracting.com?subject=Employment%20application" },
      { label: "Facebook", href: "https://www.facebook.com/ArcherContractingCo/" },
    ],
    bottom: "© 2026 Archer Contracting · Locally owned and operated in Traverse City since 1994",
  },
};
