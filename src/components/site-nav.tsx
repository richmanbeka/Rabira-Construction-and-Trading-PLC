"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Settings2, Sun, X } from "lucide-react";
import type { SiteContent } from "@/data/site-content-default";

const themeSubscribers = new Set<() => void>();

function getThemeSnapshot() {
  const savedTheme = window.localStorage.getItem("sample-theme");
  return savedTheme ? savedTheme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function subscribeToTheme(callback: () => void) {
  themeSubscribers.add(callback);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystemThemeChange = () => {
    if (!window.localStorage.getItem("sample-theme")) callback();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === "sample-theme") callback();
  };
  media.addEventListener("change", onSystemThemeChange);
  window.addEventListener("storage", onStorage);
  return () => {
    themeSubscribers.delete(callback);
    media.removeEventListener("change", onSystemThemeChange);
    window.removeEventListener("storage", onStorage);
  };
}

export default function SiteNav({ logoSrc = "/images/sample-logo.png", brandName = "Sample Construction and Trading PLC", navigation }: { logoSrc?: string; brandName?: string; navigation: SiteContent["navigation"] }) {
  const [open, setOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("/");
  const darkMode = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, () => false);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";

    function syncActiveLink() {
      setActiveLink(window.location.hash || "/");
    }

    syncActiveLink();
    window.addEventListener("hashchange", syncActiveLink);
    return () => window.removeEventListener("hashchange", syncActiveLink);
  }, [darkMode]);

  function toggleTheme() {
    const nextDarkMode = !darkMode;
    document.documentElement.dataset.theme = nextDarkMode ? "dark" : "light";
    window.localStorage.setItem("sample-theme", nextDarkMode ? "dark" : "light");
    themeSubscribers.forEach((subscriber) => subscriber());
  }

  function selectLink(href: string) {
    setActiveLink(href);
    setOpen(false);
  }

  const links = [
    { label: navigation.home, href: "/" },
    { label: navigation.about, href: "#about" },
    { label: navigation.construction, href: "#construction" },
    { label: navigation.trading, href: "#trading" },
    { label: navigation.projects, href: "#projects" },
    { label: navigation.contact, href: "#contact" },
  ];

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="container nav-inner">
        <Link className="brand" href="/" aria-label={`${brandName} home`} onClick={() => selectLink("/")}>
          <Image src={logoSrc} alt={brandName} width={72} height={72} priority unoptimized />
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
          {navigation.quote}
        </a>

        <Link className="admin-nav-button" href="/admin" aria-label="Open website admin">
          <Settings2 size={16} />
          <span>{navigation.admin}</span>
        </Link>

        <button
          className="theme-toggle"
          type="button"
          aria-pressed={darkMode}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          onClick={toggleTheme}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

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
