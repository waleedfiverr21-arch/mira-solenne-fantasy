"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Star } from "./symbols";
const links = [
  ["The books", "/books/"],
  ["The atlas", "/atlas/"],
  ["Meet Mira", "/author/"],
  ["Letters", "/letters/"],
];
export function Signature() {
  return (
    <Link href="/" className="signature" aria-label="Mira Solenne home">
      <Star />
      <span>
        MIRA SOLENNE<small>TALES OF THE MORROWLANDS</small>
      </span>
    </Link>
  );
}
export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    document.addEventListener("keydown", listener);
    return () => document.removeEventListener("keydown", listener);
  }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-arrived", "true");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".arrival").forEach((el) => {
      el.setAttribute("data-waiting", "true");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="masthead">
        <div className="wide masthead-inner">
          <Signature />
          <nav aria-label="Main navigation" className="main-nav">
            {links.map(([text, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname.startsWith(href) ? "page" : undefined}
              >
                {text}
              </Link>
            ))}
          </nav>
          <Link href="/story-compass/" className="compass-nav">
            <Star /> Find your story
          </Link>
          <button
            type="button"
            className="menu-button"
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
            aria-controls="mobile-navigation"
            onClick={() => setMenu(!menu)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
        {menu && (
          <nav
            className="mobile-navigation"
            id="mobile-navigation"
            aria-label="Mobile navigation"
          >
            {[...links, ["Find your story", "/story-compass/"]].map(
              ([text, href]) => (
                <Link key={href} href={href} onClick={() => setMenu(false)}>
                  {text}
                  <Star />
                </Link>
              ),
            )}
          </nav>
        )}
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="wide footer-top">
          <div>
            <Signature />
            <p>
              For the places we haven’t been.
              <br />
              For the people we become along the way.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <span>Wander</span>
              <Link href="/books/">All six books</Link>
              <Link href="/atlas/">The Morrowlands atlas</Link>
              <Link href="/story-compass/">Story Compass</Link>
            </div>
            <div>
              <span>Stay a little</span>
              <Link href="/author/">About Mira</Link>
              <Link href="/letters/">Letters from Mira</Link>
              <Link href="/contact/">Get in touch</Link>
            </div>
          </div>
        </div>
        <div className="wide footer-bottom">
          <span>© {new Date().getFullYear()} Mira Solenne</span>
          <Link href="/privacy/">Privacy & demo data</Link>
          <span>A CHAPTERFORM CONCEPT</span>
        </div>
        <p className="wide fiction-note">
          Mira Solenne, her biography, all six novels and the Morrowlands are
          fictional. This is an original author website concept by Chapterform.
        </p>
      </footer>
    </>
  );
}
