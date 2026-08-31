import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { useScrolled } from "../lib/hooks";
import { CloseIcon, GitHubIcon, MenuIcon } from "./icons";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={scrolled ? "nav scrolled" : "nav"}>
        <div className="nav-inner">
          <a href="#top" className="nav-logo">
            <span className="dot" aria-hidden="true" />
            {profile.name}
          </a>

          <nav aria-label="Primary">
            <ul className="nav-links">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
              <li>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                >
                  <GitHubIcon />
                </a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {open && (
        <div className="nav-mobile" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            className="nav-toggle"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            style={{ position: "absolute", top: "1.3rem", right: "var(--gutter)" }}
          >
            <CloseIcon />
          </button>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
