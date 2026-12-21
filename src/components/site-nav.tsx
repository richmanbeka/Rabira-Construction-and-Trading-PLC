"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#about" },
  { label: "Construction Division", href: "#construction" },
  { label: "Trading Division", href: "#trading" },
  { label: "Projects", href: "#projects" },
  { label: "Contact Us", href: "#contact" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("/");

  useEffect(() => {
    function syncActiveLink() {
      setActiveLink(window.location.hash || "/");
    }

    syncActiveLink();
    window.addEventListener("hashchange", syncActiveLink);
    return () => window.removeEventListener("hashchange", syncActiveLink);
  }, []);

  function selectLink(href: string) {
    setActiveLink(href);
    setOpen(false);
  }

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="container nav-inner">
        <Link className="brand" href="/" aria-label="Rabira home" onClick={() => selectLink("/")}>
          <Image src="/images/rabira-logo-transparent.png" alt="Rabira Construction and Trading PLC" width={72} height={72} priority />
        </Link>

        <div className="nav-links" id="site-menu" data-open={open || undefined}>
          {links.map((link) =>
            link.href.startsWith("#") ? (
              <a
                key={link.href}
                href={link.href}
                className={activeLink === link.href ? "active" : undefined}
                aria-current={activeLink === link.href ? "location" : undefined}
                onClick={() => selectLink(link.href)}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={activeLink === link.href ? "active" : undefined}
                aria-current={activeLink === link.href ? "page" : undefined}
                onClick={(event) => {
                  selectLink(link.href);
                  if (window.location.pathname === "/") {
                    event.preventDefault();
                    window.history.replaceState(
                      null,
                      "",
                      `${window.location.pathname}${window.location.search}`,
                    );
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        <a className="quote-button" href="#contact" onClick={() => selectLink("#contact")}>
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
