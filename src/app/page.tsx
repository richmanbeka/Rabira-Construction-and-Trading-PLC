import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { cacheTag } from "next/cache";
import { Suspense } from "react";
import SiteNav from "@/components/site-nav";
import ConsultationForm from "@/components/consultation-form";
import ProjectGallery from "@/components/project-gallery";
import { ArrowRight, Building2, CheckCircle2, Droplets, Factory, Landmark, Mail, MapPin, Phone, Road, ShieldCheck, Truck, Warehouse } from "lucide-react";
import { getSiteContent } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  cacheTag("site-content");
  const content = await getSiteContent();
  return {
    title: content.seo.title,
    description: content.seo.description,
    openGraph: {
      title: content.seo.title,
      description: content.seo.description,
      type: "website",
      locale: "en_US",
      url: "https://example.com",
      images: [{ url: content.brandImage, alt: `${content.brandName} logo` }],
    },
  };
}

const serviceIcons = { water: Droplets, road: Road, building: Building2 };
const sectorIcons = [Warehouse, Landmark, Factory, Truck];
type SocialPlatform = "linkedin" | "whatsapp" | "x" | "youtube" | "tiktok";
function SocialIcon({ platform }: { platform: SocialPlatform }) {
  const labels: Record<SocialPlatform, string> = { linkedin: "in", whatsapp: "◉", x: "𝕏", youtube: "▶", tiktok: "♪" };
  return <span aria-hidden="true" className="social-letter">{labels[platform]}</span>;
}

export default function Home() {
  return <Suspense fallback={<main className="container section"><p>Loading Sample Construction content…</p></main>}><HomeContent /></Suspense>;
}

async function HomeContent() {
  const content = await getSiteContent();
  const { contact } = content;
  const firstPhone = contact.phones[0] || "+251 900 000 000";
  const socials = Object.entries(content.socials) as [SocialPlatform, string][];
  const socialNames: Record<SocialPlatform, string> = { linkedin: "LinkedIn", whatsapp: "WhatsApp", x: "X", youtube: "YouTube", tiktok: "TikTok" };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ConstructionBusiness",
      name: content.brandName,
      url: "https://example.com",
      logo: content.brandImage,
      telephone: content.contact.phones,
      email: content.contact.email,
      address: { "@type": "PostalAddress", streetAddress: content.contact.address, addressLocality: "Addis Ababa", addressCountry: "ET" },
    }).replace(/</g, "\\u003c") }} />
    <SiteNav logoSrc={content.brandImage} brandName={content.brandName} navigation={content.navigation} />
    <main>
      <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,40,78,.94) 0%, rgba(12,45,83,.76) 48%, rgba(10,43,77,.25) 100%), url("${content.hero.image.replaceAll('"', "")}")` }}><div className="container hero-inner"><div className="hero-content">
        <p className="eyebrow">{content.hero.eyebrow}</p><h1>{content.hero.title}</h1><p className="hero-lead">{content.hero.lead}</p>
        <div className="hero-actions"><a className="button button-primary" href="#construction">{content.hero.primaryButton}</a><a className="button button-ghost" href="#projects">{content.hero.secondaryButton} <ArrowRight size={16} /></a></div>
      </div></div><div className="stats-strip"><div className="container stats-grid">{content.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div></div></section>

      <section className="section" id="about"><div className="container about-grid"><div><p className="section-kicker">{content.about.eyebrow}</p><h2>{content.about.title}</h2>{content.about.paragraphs.map((p, i) => <p key={`${i}-${p}`}>{p}</p>)}</div><div className="numbers-grid">{content.about.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div></div>
        <div className="container"><h3 className="subheading">{content.team.heading}</h3><div className="leaders-grid"><article className="leader-card"><div className="leader-avatar" aria-hidden="true">{content.team.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase()}</div><div className="leader-card-content"><h4>{content.team.name}</h4><p className="role">{content.team.role}</p><p>{content.team.description}</p><h5>{content.team.areasHeading}</h5><ul className="leader-expertise">{content.team.areas.map((area) => <li key={area}>{area}</li>)}</ul></div></article></div></div>
        <div className="container pillars-grid"><article className="vision-pillar"><div className="pillar-icon"><ShieldCheck /></div><div><h4>{content.vision.heading}</h4><p>{content.vision.text}</p></div></article><article className="mission-pillar"><div className="pillar-icon"><CheckCircle2 /></div><div><h4>{content.mission.heading}</h4><ul>{content.mission.items.map((item) => <li key={item}>{item}</li>)}</ul></div></article><article className="values-pillar"><div className="pillar-icon"><Landmark /></div><div><h4>{content.values.heading}</h4><p>{content.values.text}</p></div></article></div>
      </section>

      <section className="section construction-section" id="construction"><div className="container"><div className="section-heading centered"><p className="section-kicker">{content.construction.eyebrow}</p><h2>{content.construction.title}</h2><p>{content.construction.lead}</p></div><div className="service-grid">{content.services.map((service) => { const Icon = serviceIcons[service.icon] || Building2; return <article className="service-card" key={service.title}><div className="service-title"><Icon size={30} /><h3>{service.title}</h3></div><Image src={service.image} alt={`Sample ${service.title} illustration`} width={1280} height={720} unoptimized /><p>{service.description}</p><details className="service-details"><summary>{content.construction.learnMore} <ArrowRight size={14} /></summary><h4>{content.construction.howItWorks}</h4><ol>{service.steps.map((step) => <li key={step}>{step}</li>)}</ol></details></article>; })}</div></div></section>

      <section className="section trading-section" id="trading"><div className="container"><div className="section-heading centered"><p className="section-kicker">{content.trading.eyebrow}</p><h2>{content.trading.title}</h2></div><div className="sector-grid">{content.sectors.map((sector, i) => { const Icon = sectorIcons[i % sectorIcons.length]; return <article className="sector-card" key={sector.name}><Icon className="sector-icon" size={25} /><h3>{sector.name}</h3><ul>{sector.items.map((item) => <li key={item}>{item}</li>)}</ul></article>; })}</div></div></section>

      <section className="section projects-section" id="projects"><div className="container"><div className="section-heading centered"><p className="section-kicker">{content.portfolio.eyebrow}</p><h2>{content.portfolio.title}</h2></div>{content.portfolio.projects.map((project, i) => <article className="featured-project" key={`${project.title}-${i}`}><ProjectGallery projectName={project.title} photos={project.image ? [{ src: project.image, width: 1600, height: 1067, alt: project.imageAlt }] : []} /><div className="featured-project-details"><p className="featured-project-kicker">{String(i + 1).padStart(2, "0")} · {project.category}</p><h3>{project.title}</h3>{project.period && <p className="featured-project-period">{project.period}</p>}<ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div></article>)}</div></section>

      <section className="cta-section" id="contact"><div className="container"><div className="cta"><div><p>{contact.eyebrow}</p><h2>{contact.title}</h2></div><div className="cta-actions"><ConsultationForm copy={content.form} /><a className="button button-outline" href={`tel:${firstPhone.replace(/[^\d+]/g, "")}`}>{contact.callLabel} {firstPhone}</a></div></div><div className="cta-contact">{contact.phones.map((phone) => <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, "")}`}><Phone size={15} /> {phone}</a>)}<a href={`mailto:${contact.email}`}><Mail size={15} /> {contact.email}</a><span><MapPin size={15} /> {contact.address}</span></div></div></section>
    </main>
    <footer><div className="container footer-grid"><div className="footer-brand"><div className="footer-logo-card"><Image src={content.brandImage} alt={content.brandName} width={140} height={152} unoptimized /></div><div className="footer-socials" aria-label="Email and social media"><a href={`mailto:${contact.email}`} aria-label="Email"><Mail size={17} /></a>{socials.map(([platform, url]) => url ? <a key={platform} href={url} aria-label={socialNames[platform]} target="_blank" rel="noreferrer"><SocialIcon platform={platform} /></a> : <span key={platform} role="img" aria-label={`${socialNames[platform]} icon; sample link not set`} title={`${socialNames[platform]} link not set`}><SocialIcon platform={platform} /></span>)}</div></div>
      <div><h4>{content.footer.quickLinks}</h4><Link href="/">{content.navigation.home}</Link><a href="#about">{content.navigation.about}</a><a href="#construction">{content.navigation.construction}</a><a href="#trading">{content.navigation.trading}</a><a href="#projects">{content.navigation.projects}</a></div><div><h4>{content.footer.contactHeading}</h4>{contact.phones.map((phone) => <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, "")}`}><Phone size={14} /> {phone}</a>)}<a href={`mailto:${contact.email}`}><Mail size={14} /> {contact.email}</a></div><div className="footer-location"><h4>{content.footer.locationHeading}</h4><div className="footer-map-placeholder" role="img" aria-label={content.footer.mapCaption}><span className="footer-map-pin"><MapPin size={24} /></span><span className="footer-map-caption">{content.footer.mapCaption}</span></div><p><MapPin size={15} /> {contact.address}</p></div></div><div className="footer-bottom"><div className="container"><span>© {content.footer.copyrightYear} {content.brandName}. {content.footer.rights}</span><span><Link href="/admin">{content.navigation.admin}</Link><b aria-hidden="true"> · </b><span>{content.footer.privacy} · {content.footer.terms}</span></span></div></div></footer>
  </>;
}
