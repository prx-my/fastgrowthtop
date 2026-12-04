import { HoursList } from "@/components/trade/Faq";
import type { TradeSite } from "@/components/trade/types";

// Concept mockup. Business details, services and photos from archercontracting.com (home, gallery, testimonials
// pages); Google rating, review count, reviews (verbatim) and hours from his Google Maps listing, 4 Dec 2026.
// Anything not verified (towns served, licence) is a .ph placeholder.
const img = (f: string) => `/contractors/archer/img/${f}`;
const phone = { display: "(231) 932-6736", tel: "+12319326736" };
const ph = (t: string) => <span className="ph">{t}</span>;

const hours = ["Monday to Thursday, 8 am to 4:30 pm", "Friday, 8 am to 4 pm", "Saturday and Sunday: closed"];
const googleListing = "https://www.google.com/maps/place/?q=place_id:ChIJ98peFCbNH4gReowxGlghLwM";

export const archerContracting: TradeSite = {
  name: "Archer Contracting",
  logo: { src: img("logo-white.png"), width: 900, height: 190, alt: "Archer Contracting" },
  phone,
  email: "info@archercontracting.com",
  address: ["857 Duell Rd.", "Traverse City, MI 49686"],
  ctaLabel: "Start a project",
  // as shown on Google Maps, 4 Dec 2026; the live site reads these from his Google profile
  rating: { score: "4.7", count: 34, url: googleListing },
  nav: [
    { label: "Services", href: "#services" },
    { label: "Our work", href: "#work" },
    { label: "Reviews", href: "#reviews" },
    { label: "Service area", href: "#area" },
    { label: "FAQ", href: "#faq" },
  ],
  // the full site's pages; in the mockup each jumps to its section
  menu: [
    { label: "New homes and additions", href: "#new-homes" },
    { label: "Residential remodeling", href: "#remodeling" },
    { label: "Decks and outdoor living", href: "#decks" },
    { label: "Historical renovations", href: "#historic" },
    { label: "Custom woodworking", href: "#woodworking" },
    { label: "Water-damage repairs", href: "#repairs" },
    { label: "Our work", href: "#work" },
    { label: "Reviews", href: "#reviews" },
    { label: "Service area", href: "#area" },
    { label: "FAQ", href: "#faq" },
    { label: "Start a project", href: "#request" },
  ],
  hero: {
    title: <>Custom homes and remodels, built in Traverse City since&nbsp;1994</>,
    lead: "New homes, remodeling, decks, historical renovations and custom cabinetry. One local team from the first consultation to the final walkthrough.",
    note: "Office open Monday to Friday from 8 am.",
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
      { id: "repairs", title: "Insurance and water-damage repairs", tone: "neutral", icon: null, items: [{ label: "Rebuilding after burst pipes and flooding" }, { label: "Repairs alongside your insurance claim" }] },
    ],
    extras: [],
    closing: "Every service gets its own page in the full site.",
  },
  proof: {
    title: "Google reviews",
    creds: [
      "Locally owned and operated since 1994",
      "Andersen Certified Installer",
      "Award of Excellence, Builders Exchange of Northwest Michigan",
      "Member, Home Builders Association of the Grand Traverse Area",
      "Featured in Northern Home & Cottage, 2021",
      "[Michigan builder licence number, once confirmed]",
    ],
    // verbatim Google reviews, newest first, as shown on Google Maps 4 Dec 2026 (dates go stale: the live site pulls them)
    reviews: [
      { quote: "We were extremely happy with the professionalism and quality of the finished bathroom remodel. They exceeded our expectations. We really appreciated all of the input and suggestions Archer Contracting gave us along the way. We are very satisfied with our new bathroom.", author: "Carolyn S.", date: "3 weeks ago" },
      { quote: "We would definitely recommend archer contracting as we had an exceptional experience both times we used them. They are attentive to detail and definitely take pride in making sure the work is done correctly and they stand by their work.", author: "Laura G.", date: "3 weeks ago" },
      { quote: "Jason and his team at Archer Contracting did a great job helping fix our walls from water damage and gave sound guidance to improve our insulation and roofing. Everyone who came into our house was kind and respectful. We truly appreciated their help!", author: "Becky M.", date: "7 months ago" },
      { quote: "Jason and the group at Archer were great to work with on repairing our sill plate/rim joist and changing out an old Andersen sliding door for a new 100 series. With a mid-70’s home you never know what will be found and they handled all the challenges along the way. Very impressed with the work done and an easy process from quote to finish. Having more work quoted for 2026!", author: "Jamie C.", date: "7 months ago" },
      { quote: "Archer Contracting did a fantastic job on our home. Scott and Jason were professional, stayed on budget, completed the project on time, and made sure every detail was perfect. We couldn’t be happier and would absolutely recommend them!", author: "Kally O.", date: "10 months ago" },
      { quote: "Jason and the Archer team were great to work with. They seamlessly integrated an addition with our existing house. As a person who has some building knowledge, I know there are always unexpected issues that you run into along the way. They tackled the project with ease, paid attention to detail and made sure everything was structurally sound and aesthetically pleasing. We have had several guests over and no one could tell that it was an addition.", author: "Scottie V", date: "2 years ago" },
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
    { q: "Do you repair water damage for insurance claims?", a: <p>Yes. We repair and rebuild after burst pipes, leaks and flooding, and work alongside your insurance company. What the policy covers is decided by your insurer.</p> },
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

/** Logos shown at the foot of his live site, with the links and captions it uses. */
export const archerPartners = [
  { name: "Andersen Windows & Doors", src: img("logo-andersen.webp"), width: 1064, height: 160, href: "https://www.andersenwindows.com/", caption: "Certified Installer" },
  { name: "Home Builders Association of the Grand Traverse Area", src: img("logo-hba.webp"), width: 431, height: 160, href: "https://www.hbagta.com/", caption: "Proud member" },
  { name: "TimberTech AZEK", src: img("logo-timbertech.webp"), width: 595, height: 160, href: "https://www.timbertech.com/" },
  { name: "Andrea Nichole Interior Design Co.", src: img("logo-andrea-nichole.webp"), width: 323, height: 160, href: "http://www.andreanichole.com" },
];
