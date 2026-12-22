import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, ImagePlus, Link2, PencilLine, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Manage Website | Rabira Construction",
};

export default function AdminPage() {
  const studioUrl =
    process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || "http://localhost:3333";

  return (
    <main className="admin-login-page">
      <section className="admin-login-card admin-content-card-page">
        <div className="admin-login-brand">
          <Image
            src="/images/rabira-logo-transparent.png"
            alt="Rabira Construction and Trading PLC"
            width={88}
            height={88}
            priority
          />
          <div>
            <p>Rabira Construction</p>
            <span>&amp; Trading PLC</span>
          </div>
        </div>

        <div className="admin-login-heading">
          <p className="section-kicker">Website administration</p>
          <h1>Manage website content</h1>
          <p>
            Sign in securely with your Sanity account to update the live
            website. Changes go public when you publish them.
          </p>
        </div>

        <ul className="admin-capability-list">
          <li><PencilLine size={17} /> Add projects and edit project text</li>
          <li><ImagePlus size={17} /> Replace project and founder photos</li>
          <li><Users size={17} /> Update founder biographies and profiles</li>
          <li><Link2 size={17} /> Change email, phone, address, and LinkedIn links</li>
        </ul>

        <a
          className="admin-login-button admin-studio-button"
          href={studioUrl}
          target="_blank"
          rel="noreferrer"
        >
          Open Content Studio
          <ExternalLink size={17} aria-hidden="true" />
        </a>

        <Link className="admin-back-link" href="/">
          Back to website
        </Link>
      </section>
    </main>
  );
}
