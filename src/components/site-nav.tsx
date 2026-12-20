"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/", active: true },
  { label: "About Us", href: "#about" },
  { label: "Construction Division", href: "#construction" },
  { label: "Trading Division", href: "#trading" },
  { label: "Projects", href: "#projects" },
  { label: "Contact Us", href: "#contact" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="container nav-inner">
        <Link className="brand" href="/" aria-label="Rabira home" onClick={() => setOpen(false)}>
          <Image src="/images/rabira-logo.png" alt="Rabira Construction and Trading PLC" width={72} height={72} priority />
        </Link>

        <div className="nav-links" id="site-menu" data-open={open || undefined}>
          {links.map((link) =>
            link.href.startsWith("#") ? (
              <a key={link.href} href={link.href} className={link.active ? "active" : undefined} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href} className={link.active ? "active" : undefined} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            )
          )}
        </div>

        <a className="quote-button" href="#contact" onClick={() => setOpen(false)}>
          Get a Quote
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  );
}
