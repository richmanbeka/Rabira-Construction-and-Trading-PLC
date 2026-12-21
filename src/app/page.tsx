import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/site-nav";
import ConsultationForm from "@/components/consultation-form";
import ProjectGallery from "@/components/project-gallery";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Droplets,
  Factory,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Road,
  ShieldCheck,
  Truck,
  Warehouse,
} from "lucide-react";

const serviceCards = [
  {
    title: "Water Works",
    icon: Droplets,
    image: "/images/water-works.png",
    text: "Urban and rural water schemes, pump houses, reservoirs, pipelines and HDPE/steel networks.",
  },
  {
    title: "Road Works",
    icon: Road,
    image: "/images/road-works.png",
    text: "Earthworks, road surfacing, drainage systems, excavation and municipal infrastructure.",
  },
  {
    title: "Building Works",
    icon: Building2,
    image: "/images/building-works.png",
    text: "Commercial, residential and institutional buildings constructed to strict standards.",
  },
];

const sectors = [
  { name: "Construction Materials", icon: Warehouse, items: ["Bulk cement supply", "Reinforcement bars", "Pipes and fittings"] },
  { name: "Metals & Minerals", icon: Landmark, items: ["Galvanized sheet metals", "Structural pipes", "Construction components"] },
  { name: "Industrial Machinery", icon: Factory, items: ["Water pumps", "Diesel generators", "Agricultural equipment"] },
  { name: "Commercial Vehicles", icon: Truck, items: ["Cargo trucks", "Concrete mixers", "Construction machinery"] },
];

export default function Home() {
  return (
    <>
      <SiteNav />

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-content">
              <p className="eyebrow">Engineering Ethiopia&apos;s Future</p>
            <h1>Building Reliable Infrastructure for Tomorrow</h1>
            <p className="hero-lead">Delivering quality infrastructure, sustainable water works, road and building construction across Ethiopia.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#construction">Our Construction Services</a>
              <a className="button button-ghost" href="#projects">Explore Projects <ArrowRight size={16} /></a>
            </div>
          </div>
        </div>
        <div className="stats-strip">
          <div className="container stats-grid">
            <div><strong>500m³+</strong><span>Reservoir Capacity</span></div>
            <div><strong>150km+</strong><span>Water Pipelines</span></div>
            <div><strong>Class-A</strong><span>Civil Engineering</span></div>
            <div><strong>100%</strong><span>Safety Commitment</span></div>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container about-grid">
          <div>
            <p className="section-kicker">Who We Are</p>
            <h2>A Solid Foundation in Civil Engineering &amp; Trading</h2>
            <p>Established in 2018 E.C. (October 2025 G.C.), Rabira Construction and Trading PLC provides trusted infrastructure and supply solutions in Ethiopia.</p>
            <p>Headquartered in Addis Ababa, we serve public and private sector clients with professional civil works and international trade services.</p>
          </div>
          <div className="numbers-grid">
            <div><strong>ETB 150,000</strong><span>Registered Capital</span></div>
            <div><strong>2018 E.C.</strong><span>Established</span></div>
            <div><strong>Water Works &amp; Civil</strong><span>Core Specialization</span></div>
            <div><strong>Import &amp; Export</strong><span>Global Trading</span></div>
          </div>
        </div>

        <div className="container">
          <h3 className="subheading">Founder &amp; Leadership</h3>
          <div className="leaders-grid">
            <article className="leader-card">
              <div className="leader-avatar"><span>EB</span></div>
              <div><h4>Mr. Enawu Base Juki</h4><p className="role">Founder &amp; General Manager</p><p>Extensive senior engineering and management experience with a track record across Ethiopia&apos;s infrastructure sector.</p></div>
            </article>
            <article className="leader-card">
              <div className="leader-avatar leader-avatar-alt"><span>EF</span></div>
              <div><h4>Ebise Fana</h4><p className="role">Co-Founder &amp; Director</p><p>Co-founding and commercial leadership focused on strategic partnership management.</p></div>
            </article>
          </div>
        </div>

        <div className="container pillars-grid">
          <article><div className="pillar-icon"><ShieldCheck /></div><div><h4>Our Vision</h4><p>To become a trusted leader in Ethiopian infrastructure and competitive trading.</p></div></article>
          <article><div className="pillar-icon"><CheckCircle2 /></div><div><h4>Our Mission</h4><p>Deliver high-quality work through dependable engineering and reliable supply.</p></div></article>
          <article><div className="pillar-icon"><Landmark /></div><div><h4>Core Values</h4><p>Integrity, professionalism, accountability and customer satisfaction.</p></div></article>
        </div>
      </section>

      <section className="section construction-section" id="construction">
        <div className="container">
          <div className="section-heading centered">
            <p className="section-kicker">What We Build</p>
            <h2>Construction &amp; Civil Engineering</h2>
            <p>Practical solutions, certified engineering and disciplined delivery across Ethiopia.</p>
          </div>
          <div className="service-grid">
            {serviceCards.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.title}>
                  <div className="service-title"><Icon size={30} /><h3>{service.title}</h3></div>
                  <Image src={service.image} alt={service.title} width={900} height={160} unoptimized />
                  <p>{service.text}</p>
                  <a href="#contact">Learn more <ArrowRight size={14} /></a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section trading-section" id="trading">
        <div className="container">
          <div className="section-heading centered">
            <p className="section-kicker">Trading Division</p>
            <h2>Licensed Import, Export &amp; Wholesale Trading</h2>
          </div>
          <div className="sector-grid">
            {sectors.map((sector) => {
              const Icon = sector.icon;
              return (
                <article className="sector-card" key={sector.name}>
                  <Icon className="sector-icon" size={25} />
                  <h3>{sector.name}</h3>
                  <ul>{sector.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="container">
          <div className="section-heading centered"><p className="section-kicker">Selected Work</p><h2>Projects</h2></div>
          <article className="featured-project">
            <ProjectGallery />
            <div className="featured-project-details">
              <p className="featured-project-kicker">01 · Water Works</p>
              <h3>Deder Town Water Supply Project</h3>
              <p className="featured-project-period">2024–2026</p>
              <p className="featured-project-execution">Executed under DAD Construction</p>
              <ul>
                <li>Construction of 200 m³ and 500 m³ reinforced concrete service reservoirs.</li>
                <li>Construction of three wet wells and three pump houses.</li>
                <li>Construction of two operator houses and two guard houses.</li>
                <li>Installation of three booster pumps and three standby generators.</li>
                <li>Supply and installation of steel and HDPE transmission and distribution pipelines.</li>
                <li>Supervision and coordination of site construction activities and project implementation.</li>
              </ul>
            </div>
          </article>
          <div className="project-grid">
            {[
              ["Cheleleka Town Water Project", "Water Works", "Cheleleka, Ethiopia"],
              ["Welkite Irrigation System", "Irrigation", "Welkite, Ethiopia"],
              ["Gechi Town Water Supply", "Water Works", "Gechi, Ethiopia"],
            ].map(([title, type, location], index) => (
              <article className="project-card" key={title}>
                <div className={`project-image project-image-${index}`} />
                <div className="project-body"><p>{type}</p><h3>{title}</h3><span><MapPin size={13} /> {location}</span></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="container">
          <div className="cta">
            <div><p>Start a conversation</p><h2>Have a project in mind?</h2></div>
            <div className="cta-actions">
              <ConsultationForm />
              <a className="button button-outline" href="tel:+251935888889">Call +251 935 888 889</a>
            </div>
          </div>
          <div className="cta-contact">
            <a href="tel:+251935888889"><Phone size={15} /> +251 935 888 889</a>
            <a href="tel:+251919195245"><Phone size={15} /> +251 919 195 245</a>
            <a href="mailto:rabiraconstruction@gmail.com"><Mail size={15} /> rabiraconstruction@gmail.com</a>
            <span><MapPin size={15} /> Bole Sub-City, Woreda 14, Addis Ababa, Ethiopia</span>
          </div>
        </div>
      </section>
      </main>

      <footer>
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="footer-logo-card">
              <Image src="/images/rabira-logo-transparent.png" alt="Rabira Construction and Trading PLC" width={140} height={152} />
            </div>
          </div>
          <div><h4>Quick Links</h4><Link href="/">Home</Link><a href="#about">About Us</a><a href="#construction">Construction</a><a href="#trading">Trading</a><a href="#projects">Projects</a></div>
          <div><h4>Contact</h4><a href="tel:+251935888889"><Phone size={14} /> +251 935 888 889</a><a href="tel:+251919195245"><Phone size={14} /> +251 919 195 245</a><a href="mailto:rabiraconstruction@gmail.com"><Mail size={14} /> rabiraconstruction@gmail.com</a></div>
          <div className="footer-location">
            <h4>Location</h4>
            <div className="footer-map-placeholder" role="img" aria-label="Map preview placeholder; map link coming soon">
              <span className="footer-map-pin"><MapPin size={24} /></span>
              <span className="footer-map-caption">Map link coming soon</span>
            </div>
            <p><MapPin size={15} /> Bole Sub-City, Woreda 14, Addis Ababa, Ethiopia</p>
          </div>
        </div>
        <div className="footer-bottom"><div className="container"><span>© 2026 Rabira Construction and Trading PLC. All Rights Reserved.</span><span>Privacy Policy · Terms of Service</span></div></div>
      </footer>
    </>
  );
}
