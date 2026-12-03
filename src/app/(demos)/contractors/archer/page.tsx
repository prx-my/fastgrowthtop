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
import { archerContracting as site } from "@/data/trade/archercontracting";
import "./archer.css";

// Raleway is the Google font on his live site; his Lulo Clean headings are a Wix-only face
const raleway = Raleway({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-raleway", display: "swap" });

const img = (f: string) => `/builders/archercontracting/img/${f}`;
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
  icons: { icon: "/builders/archercontracting/img/icon.png" },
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

/** His own published testimonials (not Google reviews), credentials, then project photos. */
function Testimonials() {
  const { proof, rating } = site;
  return (
    <div className="wrap">
      <div className="proof-head">
        <h2 id="reviews-title">{proof.title}</h2>
        <p className="small">
          <span className="ph">Google rating {rating.score} from {rating.count} reviews, shown live</span>
        </p>
      </div>
      <div className="ah-quotes">
        {proof.reviews.map((r) => (
          <figure key={r.author}>
            <blockquote><p>“{r.quote}”</p></blockquote>
            <figcaption className="small"><strong>{r.author}</strong> · {r.date}</figcaption>
          </figure>
        ))}
      </div>
      <ul className="creds">
        {proof.creds.map((c) => <li key={c}>{c.startsWith("[") ? <span className="ph">{c}</span> : c}</li>)}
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
        <Section id="reviews" tone="tint" labelledBy="reviews-title"><Testimonials /></Section>
        <Section id="area" labelledBy="area-title">
          <ServiceArea site={site} />
          <Faq site={site} />
        </Section>
      </main>
      <div className="dark">
        <CtaBand site={site} />
        <SiteFooter site={site} />
      </div>
    </div>
  );
}
