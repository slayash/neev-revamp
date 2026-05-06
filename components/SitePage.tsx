"use client";

import {
  getPageByKey,
  homeHighlights,
  hrefFor,
  logoSource,
  navGroups,
  PageGroup,
  PageKey,
  SitePageData
} from "@/content/siteData";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  MoveRight,
  Phone,
  X
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CSSProperties, useEffect, useMemo, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  pageKey: PageKey;
};

function splitIntoWords(element: HTMLElement) {
  if (element.dataset.splitReady === "true") return;

  const words = element.textContent?.trim().split(/\s+/) ?? [];
  element.textContent = "";

  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.className = "word";
    span.textContent = word;
    element.appendChild(span);
    if (index < words.length - 1) {
      element.appendChild(document.createTextNode(" "));
    }
  });

  element.dataset.splitReady = "true";
}

function splitIntoLetters(element: HTMLElement) {
  if (element.dataset.splitReady === "true") return;

  const letters = element.textContent?.split("") ?? [];
  element.textContent = "";

  letters.forEach((letter) => {
    const span = document.createElement("span");
    span.className = letter === " " ? "letter letter-space" : "letter";
    span.textContent = letter === " " ? "\u00a0" : letter;
    element.appendChild(span);
  });

  element.dataset.splitReady = "true";
}

function ctaFor(page: SitePageData) {
  if (page.key === "home") {
    return {
      primaryLabel: "Explore the platform",
      primaryHref: "/neev-content-suite",
      secondaryLabel: "Talk to Neev",
      secondaryHref: "/contact-us"
    };
  }

  if (page.group === "Resources") {
    return {
      primaryLabel: "Book a product walkthrough",
      primaryHref: "/contact-us",
      secondaryLabel: "See customer proof",
      secondaryHref: "/customer-stories"
    };
  }

  return {
    primaryLabel: "Book a strategy call",
    primaryHref: "/contact-us",
    secondaryLabel: "See the suite",
    secondaryHref: "/neev-content-suite"
  };
}

function groupColor(group: PageGroup) {
  switch (group) {
    case "Platform":
      return "#52BFC8";
    case "Solutions":
      return "#2E6E74";
    case "Services":
      return "#103F43";
    case "Resources":
      return "#83D8DD";
    default:
      return "#1D3033";
  }
}

export default function SitePage({ pageKey }: Props) {
  const pathname = usePathname();
  const [activeGroup, setActiveGroup] = useState<PageGroup | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const page = getPageByKey(pageKey);
  const relatedPages = page.related.map(getPageByKey);
  const callsToAction = ctaFor(page);
  const isHome = page.key === "home";

  const currentGroup = useMemo(
    () => navGroups.find((group) => group.label === (activeGroup ?? "Platform")) ?? navGroups[0],
    [activeGroup]
  );

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.15,
      smoothWheel: true
    });

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const alreadyVisible = (element: HTMLElement) => element.getBoundingClientRect().top < window.innerHeight * 0.9;

      gsap.utils.toArray<HTMLElement>("[data-word-reveal]").forEach((element) => {
        splitIntoWords(element);
        gsap.fromTo(
          element.querySelectorAll(".word"),
          { yPercent: 110, opacity: 0, rotateX: -22 },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.035,
            scrollTrigger: alreadyVisible(element)
              ? undefined
              : {
                  trigger: element,
                  start: "top 84%"
                }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-letter-reveal]").forEach((element) => {
        splitIntoLetters(element);
        gsap.fromTo(
          element.querySelectorAll(".letter"),
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.52,
            ease: "power2.out",
            stagger: 0.012,
            scrollTrigger: alreadyVisible(element)
              ? undefined
              : {
                  trigger: element,
                  start: "top 88%"
                }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-fade-up]").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: alreadyVisible(element)
              ? undefined
              : {
                  trigger: element,
                  start: "top 90%"
                }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        const speed = Number(element.dataset.speed ?? "-8");
        gsap.to(element, {
          yPercent: speed,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-divider]").forEach((element) => {
        gsap.fromTo(
          element,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: alreadyVisible(element)
              ? undefined
              : {
                  trigger: element,
                  start: "top 90%"
                }
          }
        );
      });

      gsap.fromTo(".hero-shell", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "expo.out" });
      gsap.fromTo(".hero-visual", { opacity: 0, y: 50, rotate: -1.25 }, { opacity: 1, y: 0, rotate: 0, duration: 1.1, ease: "expo.out", delay: 0.08 });

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, [page.key]);

  useEffect(() => {
    setMenuOpen(false);
    setActiveGroup(null);
  }, [pathname]);

  return (
    <>
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Neev home">
          <BrandLockup />
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <Link href="/" className={pathname === "/" ? "top-link active" : "top-link"}>
            Home
          </Link>
          {navGroups.map((group) => (
            <button
              className={activeGroup === group.label ? "top-link active" : "top-link"}
              key={group.label}
              onClick={() => setActiveGroup((value) => (value === group.label ? null : group.label))}
              type="button"
            >
              {group.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/about-us" className="quiet-link">
            About
          </Link>
          <Link href="/contact-us" className="header-cta">
            <span>Contact</span>
            <ArrowRight size={16} />
          </Link>
          <button className="menu-button" type="button" aria-label="Toggle menu" onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div className={activeGroup ? "mega-panel open" : "mega-panel"} aria-hidden={!activeGroup}>
        <div className="mega-head">
          <span data-letter-reveal>{currentGroup.label}</span>
          <button className="panel-close" onClick={() => setActiveGroup(null)} type="button" aria-label="Close explore panel">
            <X size={16} />
          </button>
        </div>
        <div className="mega-grid">
          {navGroups.map((group) => (
            <button
              className={activeGroup === group.label ? "mega-tab active" : "mega-tab"}
              key={group.label}
              onClick={() => setActiveGroup(group.label)}
              type="button"
            >
              {group.label}
            </button>
          ))}
          <div className="mega-links">
            {currentGroup.pages.map((item) => (
              <Link className="mega-link" href={hrefFor(item.slug)} key={item.key}>
                <span>{item.pageAccent}</span>
                <strong>{item.title}</strong>
                <small>{item.eyebrow}</small>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className={menuOpen ? "mobile-panel open" : "mobile-panel"} aria-hidden={!menuOpen}>
        <Link href="/">Home</Link>
        {navGroups.map((group) => (
          <div key={group.label} className="mobile-group">
            <strong>{group.label}</strong>
            {group.pages.map((item) => (
              <Link href={hrefFor(item.slug)} key={item.key}>
                {item.title}
              </Link>
            ))}
          </div>
        ))}
      </div>

      <main>
        <section className="hero-section">
          <div className="hero-shell">
            <div className="section-mark" data-letter-reveal>
              {page.eyebrow}
            </div>
            <div className="title-bar" data-divider />
            <h1 data-word-reveal>{page.headline}</h1>
            <p className="hero-intro" data-fade-up>
              {page.intro}
            </p>
            <p className="hero-note" data-fade-up>
              {page.heroNote}
            </p>

            <div className="hero-actions" data-fade-up>
              <Link className="primary-cta" href={callsToAction.primaryHref}>
                <span>{callsToAction.primaryLabel}</span>
                <ArrowRight size={18} />
              </Link>
              <Link className="secondary-cta" href={callsToAction.secondaryHref}>
                <span>{callsToAction.secondaryLabel}</span>
                <MoveRight size={18} />
              </Link>
            </div>

            <ul className="proof-line" aria-label="Core proof points">
              {page.proof.map((item) => (
                <li key={item} data-fade-up>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-visual" data-parallax data-speed="-8">
            <div className="visual-backdrop" style={{ backgroundImage: `url(${page.heroImage})` }} />
            <div className="visual-shell">
              <div className="visual-topline">
                <span className="tone-dot" style={{ "--tone": groupColor(page.group) } as CSSProperties} />
                <strong>{page.pageAccent}</strong>
                <small>{page.group}</small>
              </div>

              <div className="visual-stat">
                <page.icon size={30} />
                <strong>{page.heroStat}</strong>
                <span>{page.heroStatLabel}</span>
              </div>

              <div className="visual-columns">
                <div className="signal-panel">
                  <span>Signals</span>
                  {page.proof.map((item, index) => (
                    <div className="signal-row" key={item}>
                      <small>{String(index + 1).padStart(2, "0")}</small>
                      <b>{item}</b>
                    </div>
                  ))}
                </div>

                <div className="visual-chart">
                  <span>Lifecycle posture</span>
                  <div className="chart-bars" aria-hidden="true">
                    {[34, 64, 52, 82, 68, 91].map((value, index) => (
                      <i key={`${page.key}-${index}`} style={{ height: `${value}%` }} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="visual-footer">
                <span>{page.metrics[0]?.value}</span>
                <p>{page.metrics[0]?.label}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="metric-band">
          {page.metrics.map((metric) => (
            <article className="metric-card" key={`${metric.value}-${metric.label}`} data-fade-up>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </article>
          ))}
        </section>

        {isHome ? <AtlasSection /> : null}

        <section className="chapter-section">
          <div className="chapter-copy">
            <div className="section-mark" data-letter-reveal>
              {page.pageAccent}
            </div>
            <div className="title-bar" data-divider />
            <h2 data-word-reveal>Every page is rebuilt around clarity first, then motion.</h2>
            <p data-fade-up>
              The structure stays consistent so the brand feels unified, but the content emphasis shifts depending on whether the page is explaining a platform, a solution, a service, or a resource hub.
            </p>
          </div>

          <div className="chapter-stack">
            {page.sections.map((section, index) => (
              <article className="chapter-card" key={section.title} data-fade-up>
                <div className="chapter-number">{String(index + 1).padStart(2, "0")}</div>
                <span>{section.label}</span>
                <h3>{section.title}</h3>
                <p>{section.copy}</p>
                <ul>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="module-section">
          <div className="section-intro">
            <div className="section-mark" data-letter-reveal>
              Focus areas
            </div>
            <div className="title-bar" data-divider />
            <h2 data-word-reveal>{page.group === "Resources" ? "Editorial structure with product gravity." : "Capability blocks with a cleaner job to do."}</h2>
          </div>

          <div className="module-grid">
            {page.modules.map((module) => (
              <article className="module-card" key={module.title} data-fade-up>
                <h3>{module.title}</h3>
                <p>{module.copy}</p>
                <ul>
                  {module.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="outcome-section">
          <div className="section-intro narrow">
            <div className="section-mark" data-letter-reveal>
              Outcomes
            </div>
            <div className="title-bar" data-divider />
            <h2 data-word-reveal>Designed to make Neev feel more capable, more premium, and easier to understand.</h2>
          </div>

          <div className="outcome-grid">
            {page.outcomes.map((item) => (
              <article className="outcome-card" key={item} data-fade-up>
                <span>{page.pageAccent}</span>
                <strong>{item}</strong>
              </article>
            ))}
          </div>
        </section>

        {page.stories?.length ? <StorySection page={page} /> : null}
        {page.team?.length ? <TeamSection page={page} /> : null}
        {page.contactPoints?.length ? <ContactPointsSection page={page} /> : null}
        {page.key === "contact" ? <ContactFormSection /> : null}

        <section className="related-section">
          <div className="section-intro">
            <div className="section-mark" data-letter-reveal>
              Continue
            </div>
            <div className="title-bar" data-divider />
            <h2 data-word-reveal>Browse the rest of the redesigned Neev system.</h2>
          </div>

          <div className="related-grid">
            {relatedPages.map((item) => (
              <Link className="related-card" href={hrefFor(item.slug)} key={item.key} data-fade-up>
                <span>{item.group}</span>
                <strong>{item.title}</strong>
                <p>{item.eyebrow}</p>
                <ArrowRight size={18} />
              </Link>
            ))}
          </div>
        </section>

        <section className="cta-band">
          <div>
            <div className="section-mark inverted" data-letter-reveal>
              Neev redesign
            </div>
            <div className="title-bar invert" data-divider />
            <h2 data-word-reveal>Elegant typography, smoother motion, calmer navigation, and a much stronger enterprise first impression.</h2>
          </div>
          <Link className="band-cta" href="/contact-us">
            <span>Start a conversation</span>
            <ExternalLink size={18} />
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}

function BrandLockup() {
  return (
    <span className="brand-shell">
      <img src={logoSource} alt="Neev logo" className="brand-logo" />
      <span className="brand-type">
        <strong>Neev</strong>
        <small>data and document lifecycle</small>
      </span>
    </span>
  );
}

function AtlasSection() {
  return (
    <section className="atlas-section">
      <div className="section-intro">
        <div className="section-mark" data-letter-reveal>
          Site atlas
        </div>
        <div className="title-bar" data-divider />
        <h2 data-word-reveal>A redesigned map of every primary Neev page.</h2>
        <p data-fade-up>
          The new folder carries the full public-site shape: product pages, solution pages, services, company pages, and resource hubs, all tied together by one visual system.
        </p>
      </div>

      <div className="atlas-grid">
        <article className="atlas-card" data-fade-up>
          <span>Build system</span>
          <strong>What changed</strong>
          <ul>
            {homeHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        {navGroups.map((group) => (
          <article className="atlas-card" key={group.label} data-fade-up>
            <span>{group.label}</span>
            <strong>{group.pages.length} pages</strong>
            <ul>
              {group.pages.map((item) => (
                <li key={item.key}>
                  <Link href={hrefFor(item.slug)}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function StorySection({ page }: { page: SitePageData }) {
  return (
    <section className="story-section">
      <div className="section-intro">
        <div className="section-mark" data-letter-reveal>
          {page.group === "Resources" ? "Highlights" : "Supporting stories"}
        </div>
        <div className="title-bar" data-divider />
        <h2 data-word-reveal>{page.group === "Resources" ? "Example cards for the hub redesign." : "Proof and context that deepen the main page."}</h2>
      </div>

      <div className="story-grid">
        {page.stories?.map((story) => (
          <article className="story-card" key={story.title} data-fade-up>
            <span>{story.eyebrow}</span>
            <strong>{story.title}</strong>
            <small>{story.meta}</small>
            <p>{story.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function TeamSection({ page }: { page: SitePageData }) {
  return (
    <section className="team-section">
      <div className="section-intro">
        <div className="section-mark" data-letter-reveal>
          Leadership
        </div>
        <div className="title-bar" data-divider />
        <h2 data-word-reveal>Real people, clearer presence.</h2>
      </div>

      <div className="team-grid">
        {page.team?.map((member) => (
          <article className="team-card" key={member.name} data-fade-up>
            <span>{member.role}</span>
            <strong>{member.name}</strong>
            <p>{member.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactPointsSection({ page }: { page: SitePageData }) {
  return (
    <section className="contact-points-section">
      <div className="section-intro">
        <div className="section-mark" data-letter-reveal>
          Reach Neev
        </div>
        <div className="title-bar" data-divider />
        <h2 data-word-reveal>Contact details surfaced more clearly.</h2>
      </div>

      <div className="contact-grid">
        {page.contactPoints?.map((point) => {
          const Icon = point.href?.startsWith("mailto:")
            ? Mail
            : point.href?.startsWith("tel:")
              ? Phone
              : point.label.toLowerCase().includes("office")
                ? MapPin
                : ExternalLink;

          const content = (
            <>
              <Icon size={20} />
              <span>{point.label}</span>
              <strong>{point.value}</strong>
              <p>{point.note}</p>
            </>
          );

          if (point.href) {
            return (
              <a className="contact-card" href={point.href} key={point.label} data-fade-up>
                {content}
              </a>
            );
          }

          return (
            <article className="contact-card" key={point.label} data-fade-up>
              {content}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ContactFormSection() {
  return (
    <section className="form-section">
      <div className="section-intro">
        <div className="section-mark" data-letter-reveal>
          Intake form
        </div>
        <div className="title-bar" data-divider />
        <h2 data-word-reveal>Ask the first question with more context.</h2>
      </div>

      <form className="contact-form" data-fade-up>
        <label>
          Work email
          <input type="email" placeholder="name@company.com" />
        </label>
        <label>
          System landscape
          <input type="text" placeholder="SAP ECC, S/4HANA, cloud archive, or mixed estate" />
        </label>
        <label>
          Primary need
          <select defaultValue="Archive modernization">
            <option>Archive modernization</option>
            <option>Content Suite demo</option>
            <option>Data governance and compliance</option>
            <option>DAaaS or managed services</option>
            <option>Legacy decommissioning or carve-out</option>
          </select>
        </label>
        <label>
          Context
          <textarea rows={5} placeholder="Current pain points, timeline, business drivers, and any compliance or migration pressure." />
        </label>
        <button type="button">
          <span>Prepare inquiry</span>
          <ArrowRight size={18} />
        </button>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link href="/" className="brand" aria-label="Neev home">
          <BrandLockup />
        </Link>
        <p>CSR Next.js concept with GSAP, Lenis, parallax, and a white plus #52BFC8 system.</p>
      </div>

      <div className="footer-grid">
        {navGroups.map((group) => (
          <div key={group.label}>
            <span>{group.label}</span>
            {group.pages.slice(0, 4).map((page) => (
              <Link href={hrefFor(page.slug)} key={page.key}>
                {page.navTitle}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}
