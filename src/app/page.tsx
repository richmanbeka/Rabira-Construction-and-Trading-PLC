import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import SiteNav from "@/components/site-nav";
import ConsultationForm from "@/components/consultation-form";
import ProjectGallery from "@/components/project-gallery";
import { getPublishedSiteContent } from "@/sanity/content";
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
    steps: [
      "Assess water demand, source, and site conditions.",
      "Plan the intake, pumping, storage, and distribution network.",
      "Install reservoirs, pumps, and transmission and distribution pipelines.",
      "Test system flow and operation before handover.",
    ],
  },
  {
    title: "Road Works",
    icon: Road,
    image: "/images/road-works.png",
    text: "Earthworks, road surfacing, drainage systems, excavation and municipal infrastructure.",
    steps: [
      "Survey the route, ground conditions, and drainage needs.",
      "Clear, shape, and compact the road subgrade.",
      "Build pavement layers, surface, and drainage structures.",
      "Inspect the finished road and complete handover.",
    ],
  },
  {
    title: "Building Works",
    icon: Building2,
    image: "/images/building-works.png",
    text: "Commercial, residential and institutional buildings constructed to strict standards.",
    steps: [
      "Confirm project requirements, design, and site conditions.",
      "Prepare the site and construct foundations and structural frame.",
      "Complete walls, roofing, utilities, and finishes.",
      "Inspect the building and prepare it for handover.",
    ],
  },
];

const dederProjectPhotos = [
  { src: "/images/projects/deder/01.jpg", width: 591, height: 1280 },
  { src: "/images/projects/deder/02.jpg", width: 1280, height: 590 },
  { src: "/images/projects/deder/03.jpg", width: 1280, height: 591 },
  { src: "/images/projects/deder/04.jpg", width: 591, height: 1280 },
  { src: "/images/projects/deder/05.jpg", width: 1280, height: 591 },
  { src: "/images/projects/deder/06.jpg", width: 768, height: 1024 },
  { src: "/images/projects/deder/07.jpg", width: 768, height: 1024 },
  { src: "/images/projects/deder/08.jpg", width: 768, height: 1024 },
  { src: "/images/projects/deder/09.jpg", width: 768, height: 1024 },
  { src: "/images/projects/deder/10.jpg", width: 1280, height: 576 },
  { src: "/images/projects/deder/11.jpg", width: 1280, height: 576 },
];

const chelelekaProjectPhotos = [
  { src: "/images/projects/cheleleka/01.jpg", width: 1280, height: 576 },
  { src: "/images/projects/cheleleka/02.jpg", width: 1280, height: 576 },
  { src: "/images/projects/cheleleka/03.jpg", width: 1280, height: 576 },
  { src: "/images/projects/cheleleka/04.jpg", width: 1280, height: 576 },
  { src: "/images/projects/cheleleka/05.jpg", width: 1280, height: 576 },
  { src: "/images/projects/cheleleka/06.jpg", width: 768, height: 1024 },
  { src: "/images/projects/cheleleka/07.jpg", width: 1280, height: 590 },
];

const gechiProjectPhotos = [
  { src: "/images/projects/gechi/01.png", width: 1280, height: 576 },
  { src: "/images/projects/gechi/02.png", width: 1280, height: 576 },
  { src: "/images/projects/gechi/03.png", width: 576, height: 1280 },
  { src: "/images/projects/gechi/04.png", width: 1280, height: 576 },
];

const welkiteProjectPhotos = [
  { src: "/images/projects/welkite/01.jpg", width: 1280, height: 590 },
  { src: "/images/projects/welkite/02.jpg", width: 590, height: 1280 },
  { src: "/images/projects/welkite/03.jpg", width: 1024, height: 768 },
  { src: "/images/projects/welkite/04.jpg", width: 590, height: 1280 },
  { src: "/images/projects/welkite/05.jpg", width: 590, height: 1280 },
  { src: "/images/projects/welkite/06.jpg", width: 1280, height: 590 },
  { src: "/images/projects/welkite/07.jpg", width: 1280, height: 590 },
  { src: "/images/projects/welkite/08.jpg", width: 590, height: 1280 },
  { src: "/images/projects/welkite/09.jpg", width: 1280, height: 590 },
  { src: "/images/projects/welkite/10.jpg", width: 1280, height: 590 },
  { src: "/images/projects/welkite/11.jpg", width: 590, height: 1280 },
];

const sectors = [
  { name: "Construction Materials", icon: Warehouse, items: ["Bulk cement supply", "Reinforcement bars", "Pipes and fittings"] },
  { name: "Metals & Minerals", icon: Landmark, items: ["Galvanized sheet metals", "Structural pipes", "Construction components"] },
  { name: "Industrial Machinery", icon: Factory, items: ["Water pumps", "Diesel generators", "Agricultural equipment"] },
  { name: "Commercial Vehicles", icon: Truck, items: ["Cargo trucks", "Concrete mixers", "Construction machinery"] },
];

type SitePhoto = {
  alt?: string;
  localUrl?: string;
  imageUrl?: string;
  width?: number;
  height?: number;
};

type SiteProject = {
  _key: string;
  title: string;
  category?: string;
  period?: string;
  execution?: string;
  description?: string[];
  gallery?: SitePhoto[];
};

type SiteFounder = {
  _key: string;
  name: string;
  role?: string;
  biography?: string[];
  education?: string;
  expertise?: string[];
  photoUrl?: string;
  imageUrl?: string;
  email?: string;
  linkedin?: string;
};

type SiteContent = {
  heroTitle?: string;
  heroLead?: string;
  aboutParagraphs?: string[];
  projects?: SiteProject[];
  founders?: SiteFounder[];
  contact?: {
    email?: string;
    phones?: string[];
    address?: string;
    linkedin?: string;
  };
};

export default function Home() {
  return (
    <Suspense fallback={<main className="container section"><p>Loading Rabira Construction content…</p></main>}>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  const { data } = await getPublishedSiteContent();
  const content = data as SiteContent | null;
  const contactEmail = content?.contact?.email || "rabiraconstruction@gmail.com";
  const contactPhones = content?.contact?.phones?.length
    ? content.contact.phones
    : ["+251 935 888 889", "+251 919 195 245"];
  const contactAddress =
    content?.contact?.address || "Bole Sub-City, Woreda 14, Addis Ababa, Ethiopia";
  const companyLinkedin =
    content?.contact?.linkedin ||
    "https://www.linkedin.com/in/rabira-construction-and-trading-plc-41a721393/";

  return (
    <>
      <SiteNav />

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-content">
              <p className="eyebrow">Engineering Ethiopia&apos;s Future</p>
            <h1>{content?.heroTitle || "Building Reliable Infrastructure for Tomorrow"}</h1>
            <p className="hero-lead">{content?.heroLead || "Delivering quality infrastructure, sustainable water works, road and building construction across Ethiopia."}</p>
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
            {(content?.aboutParagraphs?.length
              ? content.aboutParagraphs
              : [
                  "Rabira Construction and Trading PLC is a legally registered Ethiopian Private Limited Company, co-founded in 2018 E.C. (October 2025 G.C.) by Mr. Enawu Dase Juki and Ebise Fana. Headquartered in Bole Sub-City, Woreda 14, Addis Ababa, the company is registered under Commercial Registration No. AACATB/2/0232827/2018.",
                  "Licensed in civil construction, water works, road and building construction, site preparation, and international import and export, Rabira serves public institutions and private clients across Ethiopia.",
                  "Rabira builds on a strong technical foundation to deliver water supply, reservoir, pipeline, irrigation, road, and building projects. The company combines quality construction with dependable trading services for public institutions and private clients across Ethiopia.",
                ]
            ).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p>
              Commercial Registration No. AACATB/2/0232827/2018 — Class-A Civil Engineering / Water Works &amp; General Construction Contractor.
            </p>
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
            {content?.founders?.length
              ? content.founders.map((founder) => (
                  <article className="leader-card" key={founder._key}>
                    {founder.imageUrl || founder.photoUrl ? (
                      <Image
                        className="leader-avatar-image"
                        src={founder.imageUrl || founder.photoUrl || ""}
                        alt={founder.name}
                        width={768}
                        height={1024}
                        unoptimized
                      />
                    ) : (
                      <div className="leader-avatar" aria-hidden="true">
                        {founder.name.slice(0, 1)}
                      </div>
                    )}
                    <div className="leader-card-content">
                      <h4>{founder.name}</h4>
                      {founder.role ? <p className="role">{founder.role}</p> : null}
                      {founder.biography?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      {founder.education ? (
                        <>
                          <h5>Academic Background</h5>
                          <p>{founder.education}</p>
                        </>
                      ) : null}
                      {founder.expertise?.length ? (
                        <>
                          <h5>Areas of Expertise</h5>
                          <ul className="leader-expertise">
                            {founder.expertise.map((item) => <li key={item}>{item}</li>)}
                          </ul>
                        </>
                      ) : null}
                      {founder.email || founder.linkedin ? (
                        <div className="leader-socials" aria-label={`${founder.name} contact links`}>
                          {founder.email ? (
                            <a href={`mailto:${founder.email}`}>
                              <Mail size={15} aria-hidden="true" />
                              {founder.email}
                            </a>
                          ) : null}
                          {founder.linkedin || founder.name.toLowerCase().includes("enawu") ? (
                            <a href={founder.linkedin || "https://www.linkedin.com/in/enawu-dase-85a34729b/"} target="_blank" rel="noreferrer">
                              <span className="linkedin-mark" aria-hidden="true">in</span>
                              LinkedIn
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </article>
                ))
              : (
            <>
            <article className="leader-card">
              <Image className="leader-avatar-image" src="/images/team/enawu-dase-juki.png" alt="Mr. Enawu Dase Juki" width={768} height={1024} />
              <div className="leader-card-content">
                <h4>Mr. Enawu Dase Juki</h4>
                <p className="role">Founder &amp; General Manager · Hydraulic and Water Resources Engineer</p>
                <p>Mr. Enawu Dase Juki is a Hydraulic and Water Resources Engineer with a BSc from Ambo University, Ethiopia (2019). As Founder and General Manager of Rabira Construction and Trading PLC, he leads construction operations, project coordination, resource management, and business development.</p>
                <p>His professional work focuses on water supply infrastructure, irrigation development, hydraulic engineering, and construction project management.</p>
                <h5>Academic Background</h5>
                <p>BSc in Hydraulic and Water Resources Engineering<br />Ambo University, Ethiopia · 2019</p>
                <h5>Areas of Expertise</h5>
                <ul className="leader-expertise">
                  <li>Water Supply Infrastructure</li>
                  <li>Hydraulic Engineering</li>
                  <li>Irrigation Projects</li>
                  <li>Construction Management</li>
                  <li>Project Planning and Coordination</li>
                </ul>
                <div className="leader-socials" aria-label="Contact links to be added">
                  <a href="mailto:enawudase45@gmail.com" aria-label="Email Enawu Dase Juki"><Mail size={15} aria-hidden="true" />enawudase45@gmail.com</a>
                  <a
                    href="https://www.linkedin.com/in/enawu-dase-85a34729b/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Enawu Dase Juki on LinkedIn"
                  >
                    <span className="linkedin-mark" aria-hidden="true">in</span>
                    LinkedIn
                  </a>
                </div>
              </div>
            </article>
            <article className="leader-card">
              <Image className="leader-avatar-image" src="/images/team/ebise-fana.png" alt="Ebise Fana" width={768} height={890} />
              <div><h4>Ebise Fana</h4><p className="role">Co-Founder &amp; Director</p><p>Co-founding and commercial leadership focused on strategic partnership management.</p></div>
            </article>
            </>
            )}
          </div>
        </div>

        <div className="container pillars-grid">
          <article className="vision-pillar"><div className="pillar-icon"><ShieldCheck /></div><div><h4>Our Vision</h4><p>To become one of Ethiopia&apos;s most trusted and competitive multi-sector construction and trading companies by delivering quality infrastructure and supply solutions that contribute to sustainable national development.</p></div></article>
          <article className="mission-pillar"><div className="pillar-icon"><CheckCircle2 /></div><div><h4>Our Mission</h4><ul>
            <li>Deliver high-quality water, road, building, and civil construction projects safely and on schedule.</li>
            <li>Maintain the highest engineering standards and superior workmanship across all project phases.</li>
            <li>Provide reliable import, export, and wholesale supply of construction materials, industrial machinery, and vehicles.</li>
            <li>Ensure complete customer satisfaction through transparent communication and accountability.</li>
            <li>Promote safe, environmentally responsible working practices across all operational sites.</li>
            <li>Build long-term strategic partnerships with public institutions and private clients across Ethiopia.</li>
          </ul></div></article>
          <article className="values-pillar"><div className="pillar-icon"><Landmark /></div><div><h4>Core Values</h4><p>Integrity, professionalism, accountability, quality, teamwork, transparency, customer satisfaction, and safety.</p></div></article>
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
                  <details className="service-details">
                    <summary>Learn more <ArrowRight size={14} /></summary>
                    <h4>How it works</h4>
                    <ol>{service.steps.map((step) => <li key={step}>{step}</li>)}</ol>
                  </details>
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
          {content?.projects?.length ? content.projects.map((project, index) => {
            const photos = (project.gallery || [])
              .map((photo) => ({
                src: photo.imageUrl || photo.localUrl || "",
                width: photo.width || 1280,
                height: photo.height || 720,
                alt: photo.alt,
              }))
              .filter((photo) => photo.src);

            return (
              <article className="featured-project" key={project._key}>
                <ProjectGallery projectName={project.title} photos={photos} />
                <div className="featured-project-details">
                  <p className="featured-project-kicker">
                    {String(index + 1).padStart(2, "0")} · {project.category || "Project"}
                  </p>
                  <h3>{project.title}</h3>
                  {project.period ? <p className="featured-project-period">{project.period}</p> : null}
                  {project.execution ? <p className="featured-project-execution">{project.execution}</p> : null}
                  {project.description?.length ? (
                    <ul>{project.description.map((item) => <li key={item}>{item}</li>)}</ul>
                  ) : null}
                </div>
              </article>
            );
          }) : (
          <>
          <article className="featured-project">
            <ProjectGallery projectName="Deder Town Water Supply Project" photos={dederProjectPhotos} />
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
          <article className="featured-project">
            <ProjectGallery projectName="Cheleleka Town Water Supply Project" photos={chelelekaProjectPhotos} />
            <div className="featured-project-details">
              <p className="featured-project-kicker">02 · Water Works</p>
              <h3>Cheleleka Town Water Supply Project</h3>
              <p className="featured-project-period">2022–2024</p>
              <p className="featured-project-execution">Executed under DAD Construction</p>
              <ul>
                <li>Construction of a 500 m³ reinforced concrete service reservoir.</li>
                <li>Construction of a generator house and administrative site office.</li>
                <li>Execution of main pipeline installation works.</li>
                <li>Expansion of the town water distribution network.</li>
                <li>Coordination and supervision of civil and pipeline construction.</li>
              </ul>
            </div>
          </article>
          <article className="featured-project">
            <ProjectGallery projectName="Welkite Medium-Scale Irrigation Project" photos={welkiteProjectPhotos} />
            <div className="featured-project-details">
              <p className="featured-project-kicker">03 · Irrigation</p>
              <h3>Welkite Medium-Scale Irrigation Project</h3>
              <p className="featured-project-period">2021–2022</p>
              <p className="featured-project-execution">Executed under DAD Construction</p>
              <ul>
                <li>Construction of diversion headworks and protective wing walls.</li>
                <li>Excavation and lining of main and secondary irrigation canals.</li>
                <li>Construction of associated hydraulic control structures.</li>
                <li>Supervision and coordination of irrigation infrastructure construction activities.</li>
              </ul>
            </div>
          </article>
          <article className="featured-project">
            <ProjectGallery projectName="Gechi Town Water Supply Project" photos={gechiProjectPhotos} />
            <div className="featured-project-details">
              <p className="featured-project-kicker">04 · Water Works</p>
              <h3>Gechi Town Water Supply Project</h3>
              <p className="featured-project-period">2020–2021</p>
              <p className="featured-project-execution">Executed under DAD Construction</p>
              <ul>
                <li>Construction of a 200 m³ reinforced concrete service reservoir.</li>
                <li>Installation of water distribution systems and pipeline networks.</li>
                <li>Construction of a generator house and chemical dosing house.</li>
                <li>Execution of associated civil and ancillary construction works.</li>
              </ul>
            </div>
          </article>
          </>
          )}
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="container">
          <div className="cta">
            <div><p>Start a conversation</p><h2>Have a project in mind?</h2></div>
            <div className="cta-actions">
              <ConsultationForm />
              <a className="button button-outline" href={`tel:${contactPhones[0].replace(/[^\d+]/g, "")}`}>
                Call {contactPhones[0]}
              </a>
            </div>
          </div>
          <div className="cta-contact">
            {contactPhones.map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                <Phone size={15} /> {phone}
              </a>
            ))}
            <a href={`mailto:${contactEmail}`}><Mail size={15} /> {contactEmail}</a>
            <span><MapPin size={15} /> {contactAddress}</span>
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
            <div className="footer-socials" aria-label="Email and LinkedIn">
              <a href={`mailto:${contactEmail}`} aria-label="Email Rabira Construction and Trading PLC"><Mail size={17} /></a>
              {companyLinkedin ? (
                <a href={companyLinkedin} target="_blank" rel="noreferrer" aria-label="Rabira on LinkedIn">
                  <span className="linkedin-mark" aria-hidden="true">in</span>
                </a>
              ) : null}
            </div>
          </div>
          <div><h4>Quick Links</h4><Link href="/">Home</Link><a href="#about">About Us</a><a href="#construction">Construction</a><a href="#trading">Trading</a><a href="#projects">Projects</a></div>
          <div>
            <h4>Contact</h4>
            {contactPhones.map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                <Phone size={14} /> {phone}
              </a>
            ))}
            <a href={`mailto:${contactEmail}`}><Mail size={14} /> {contactEmail}</a>
          </div>
          <div className="footer-location">
            <h4>Location</h4>
            <div className="footer-map-placeholder" role="img" aria-label="Map preview placeholder; map link coming soon">
              <span className="footer-map-pin"><MapPin size={24} /></span>
              <span className="footer-map-caption">Map link coming soon</span>
            </div>
            <p><MapPin size={15} /> {contactAddress}</p>
          </div>
        </div>
        <div className="footer-bottom"><div className="container"><span>© 2026 Rabira Construction and Trading PLC. All Rights Reserved.</span><span><Link href="/admin">Manage Website</Link><b aria-hidden="true"> · </b><span>Privacy Policy · Terms of Service</span></span></div></div>
      </footer>
    </>
  );
}
