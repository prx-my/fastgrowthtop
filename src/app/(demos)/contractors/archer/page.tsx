import type { Metadata } from "next";
import Image from "next/image";
import { Raleway } from "next/font/google";
import { Faq } from "@/components/trade/Faq";
import { HowItWorks } from "@/components/trade/HowItWorks";
import { RequestForm } from "@/components/trade/RequestForm";
import { Section } from "@/components/trade/Section";
import { ServiceArea } from "@/components/trade/ServiceArea";
import { CtaBand, SiteFooter } from "@/components/trade/SiteFooter";
import { SiteHeader } from "@/components/trade/SiteHeader";
import { archerContracting as site, archerPartners } from "@/data/trade/archercontracting";
import "./archer.css";

// Raleway is the Google font on his live site; his Lulo Clean headings are a Wix-only face
const raleway = Raleway({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-raleway", display: "swap" });

const img = (f: string) => `/contractors/archer/img/${f}`;
const servicePhoto: Record<string, { src: string; alt: string }> = {
  "new-homes": { src: img("new-home-craftsman.webp"), alt: "Rustic craftsman home built by Archer Contracting" },
  remodeling: { src: img("kitchen-lakeview.webp"), alt: "Remodeled kitchen with tall windows and a lake view" },
  decks: { src: img("deck-lake.webp"), alt: "Wood deck with railings beside a lake home" },
  historic: { src: img("historic-farmhouse.webp"), alt: "Red two-story farmhouse with white trim" },
  woodworking: { src: img("timber-ceiling.webp"), alt: "Wood ceiling with exposed timber trusses" },
  repairs: { src: img("bath-remodel.webp"), alt: "Rebuilt bathroom with a white vanity and walk-in shower" },
};

export const metadata: Metadata = {
  title: "Archer Contracting homepage concept | Schrader Web Solutions",
  description: "Concept mockup of a new homepage for Archer Contracting, Traverse City. Not the live site.",
  robots: { index: false, follow: false },
  icons: { icon: "/contractors/archer/img/icon.png" },
};

/** Full-bleed photo of his own lake-home project, headline and buttons on the left, project form on the right. */
function PhotoHero() {
  return (
    <>
      <Image className="ah-photo" src={img("hero-lakehouse.webp")} alt="" fill preload sizes="100vw" />
      <div className="wrap hero-grid">
        <div className="hero-intro">
          <h1 id="hero-title">{site.hero.title}</h1>
          <p className="lead">{site.hero.lead}</p>
          <div className="btns">
            <a className="btn btn-primary" href="#request">Start a project</a>
            <a className="btn btn-ghost" href={`tel:${site.phone.tel}`} aria-label={`Call ${site.phone.display}, ${site.name}`}>Call {site.phone.display}</a>
          </div>
        </div>
        <RequestForm site={site} />
        <ul className="hero-extra ah-trust small">
          {site.proof.creds.slice(0, 4).map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>
    </>
  );
}

function ServiceCards() {
  return (
    <div className="wrap">
      <h2 id="services-title">{site.services.title}</h2>
      <div className="ah-cards">
        {site.services.groups.map((g) => (
          <article className="ah-card" id={g.id} key={g.id}>
            <Image src={servicePhoto[g.id].src} alt={servicePhoto[g.id].alt} width={1200} height={800} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            <h3>{g.title}</h3>
            <ul className="small muted">
              {g.items.map((it) => (
                <li key={it.label}>{it.label}{it.note && <> <span className="ph">[{it.note}]</span></>}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="svc-close small muted">{site.services.closing}</p>
    </div>
  );
}

const googleG = (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z" />
    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9h-4v3.1A12 12 0 0 0 12 24z" />
    <path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.8l4-3z" />
    <path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4A12 12 0 0 0 1.4 6.6l4 3.1c.9-2.8 3.5-4.9 6.6-4.9z" />
  </svg>
);

/** His Google rating and newest reviews, verbatim, then his credentials. */
function GoogleReviews() {
  const { proof, rating } = site;
  return (
    <div className="wrap">
      <div className="proof-head">
        <div>
          <h2 id="reviews-title">{proof.title}</h2>
          <p className="muted">What homeowners across the Grand Traverse area say on Google.</p>
        </div>
        <div className="ah-score">
          <span className="big-num">{rating.score}</span>
          <div>
            <span className="ah-stars" aria-hidden="true">★★★★★</span>
            <p className="small"><a href={rating.url}>{rating.count} reviews on Google</a></p>
          </div>
          <a className="btn btn-ghost" href={rating.url}>Read all reviews</a>
        </div>
      </div>
      <div className="ah-reviews">
        {proof.reviews.map((r) => (
          <figure className="ah-review" key={r.author}>
            <figcaption>
              <span className="avatar" aria-hidden="true">{r.author[0]}</span>
              <span><strong>{r.author}</strong><span className="small muted">{r.date}</span></span>
              {googleG}
            </figcaption>
            <span className="ah-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
            <blockquote><p>{r.quote}</p></blockquote>
          </figure>
        ))}
      </div>
      <ul className="creds">
        {proof.creds.map((c) => <li key={c}>{c.startsWith("[") ? <span className="ph">{c}</span> : c}</li>)}
      </ul>
    </div>
  );
}

/** The logos from the foot of his live site, on a light band so they read in their own colours. */
function Partners() {
  return (
    <div className="wrap">
      <h2 id="partners-title" className="ah-partners-title">Proud to work with</h2>
      <ul className="ah-partners">
        {archerPartners.map((p) => (
          <li key={p.name}>
            <a href={p.href} target="_blank" rel="noopener noreferrer">
              <Image src={p.src} width={p.width} height={p.height} alt={p.name} sizes="240px" />
            </a>
            {p.caption && <span className="small muted">{p.caption}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function OurWork() {
  return (
    <div className="wrap">
      <h2 id="work-title">Recent work</h2>
      <div className="photos">
        {site.proof.photos.map((p) => (
          <figure className="shot" key={p.src}>
            <Image src={p.src} width={p.width} height={p.height} alt={p.alt} sizes="(min-width: 768px) 33vw, 100vw" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <div className={`trade archer ${raleway.variable}`}>
      <a className="skip" href="#main">Skip to main content</a>
      <div className="note"><div className="wrap">Concept mockup prepared by Schrader Web Solutions. Not the live site.</div></div>
      <SiteHeader site={site} />
      <main id="main">
        <Section className="hero ah-hero" tone="navy" labelledBy="hero-title"><PhotoHero /></Section>
        <Section id="services" labelledBy="services-title"><ServiceCards /></Section>
        <Section id="how" tone="linen" labelledBy="how-title"><HowItWorks site={site} /></Section>
        <Section id="work" labelledBy="work-title"><OurWork /></Section>
        <Section id="reviews" tone="tint" labelledBy="reviews-title"><GoogleReviews /></Section>
        <Section id="area" labelledBy="area-title">
          <ServiceArea site={site} />
          <Faq site={site} />
        </Section>
        <Section id="partners" tone="linen" className="ah-partners-band" labelledBy="partners-title"><Partners /></Section>
      </main>
      <div className="dark">
        <CtaBand site={site} />
        <SiteFooter site={site} />
        <p className="wrap ah-credit">Website by <a href="https://schrader.co">Schrader Web Solutions</a></p>
      </div>
    </div>
  );
}
