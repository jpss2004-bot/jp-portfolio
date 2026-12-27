import type { Metadata } from "next";
import { shareImage } from "@/lib/share";
import { Archivo } from "next/font/google";
import Link from "next/link";
import type { CSSProperties } from "react";
import { OrgLogo } from "@/components/brand/OrgLogo";
import { ProjectMark } from "@/components/work/ProjectMark";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/data/i18n";
import { pick, profile } from "@/data/content";
import { ui } from "@/data/ui";
import { Footer, Header, NameReveal } from "@/components/parts";

import { StructuredData } from "@/components/StructuredData";
import { homeStructuredData } from "@/lib/structured-data";

import { JournalTeaser } from "@/components/journal/JournalTeaser";

import { SelectedWork } from "@/components/work/SelectedWork";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const meta: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "José Pablo Sámano Suárez · Software developer",
    description:
      "Software developer on contract with LegalShelf and Research Assistant at Acadia AIoT Research Hub. Computer Science at Acadia University, graduating 2028. Selected work in compliance, document AI and legal systems.",
  },
  es: {
    title: "José Pablo Sámano Suárez · Desarrollador de software",
    description:
      "Desarrollador de software por contrato en LegalShelf y asistente de investigación en Acadia AIoT Research Hub. Ciencias de la Computación en Acadia University, generación 2028. Trabajo en cumplimiento, IA documental y sistemas legales.",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = meta[locale];
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: `/${locale}`, languages: { en: "/en", es: "/es", "x-default": "/en" } },
    openGraph: {
      type: "profile",
      title: m.title,
      description: m.description,
      url: `/${locale}`,
      siteName: profile.name,
      locale: locale === "es" ? "es_MX" : "en_CA",
      alternateLocale: locale === "es" ? ["en_CA"] : ["es_MX"],
      images: [shareImage(locale, "home", m.title)],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [shareImage(locale, "home", m.title)] },
  };
}

/* The display face sets only the name, so only the home page loads it. */
const display = Archivo({ subsets: ["latin"], variable: "--font-display", display: "swap", axes: ["wdth"] });

export default async function Home({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = ui[locale];
  const es = locale === "es";

  return (
    <>
      <StructuredData data={homeStructuredData(locale, meta[locale])} />
      <a href="#main" className="skip-link">{t.skip}</a>
      <Header locale={locale} altHref="" home />

      <main id="main" tabIndex={-1}>
        {/* Hero ------------------------------------------------------------ */}
        <section className={`hero ${display.variable}`}>
          <NameReveal locale={locale} />
          <div className="hero-copy">
            <p className="identity">{t.identity}</p>
            <p className="hero-links">
              <a className="link" href={pick(profile.resume, locale)} target="_blank" rel="noreferrer">{t.links.resume}</a>
              <a className="link" href={`mailto:${profile.email}`}>{t.links.email}</a>
              <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">{t.links.linkedin}</a>
              <a className="link" href={profile.github} target="_blank" rel="noreferrer">{t.links.github}</a>
            </p>
            <p className="availability">{t.availability}</p>
          </div>
        </section>

        <section className="frame context" data-reveal="" data-tone="#c8452c" aria-label={es ? "Contexto actual" : "Current context"}>
          <ul>
            <li style={{ "--tone": "#00558a" } as CSSProperties}><span>{es ? "Desarrollador de software (por contrato)" : "Software Developer (contract)"}</span><b className="context-logo"><OrgLogo org="legalshelf" /></b><i>{es ? "may 2026 – presente" : "May 2026 – present"}</i></li>
            <li style={{ "--tone": "#113e74" } as CSSProperties}><span>{es ? "Asistente de investigación" : "Research Assistant"}</span><b className="context-logo"><OrgLogo org="acadia" decorative /><em>AIoT Research Hub</em></b><i>{es ? "sep 2026 – presente" : "Sep 2026 – present"}</i></li>
            <li style={{ "--tone": "#c8452c" } as CSSProperties}><span>{es ? "Fundador" : "Founder"}</span><b className="context-logo context-text"><span className="context-mark"><ProjectMark slug="madewise" /></span>Madewise</b><i>{es ? "dic 2026 – presente" : "Dec 2026 – present"}</i></li>
            <li style={{ "--tone": "#113e74" } as CSSProperties}><span>{es ? "Ciencias de la Computación" : "B.Sc. Computer Science"}</span><b className="context-logo"><OrgLogo org="acadia" /></b><i>{es ? "Generación 2028" : "Class of 2028"}</i></li>
          </ul>
        </section>

        <SelectedWork locale={locale} />

        <section id="experience" className="section band" data-tone="#00558a" aria-labelledby="experience-h">
          <div className="frame grid12">
            <header className="band-head" data-reveal="">
              <p className="band-num mono">02</p>
              <h2 id="experience-h" className="display-h">{es ? "Experiencia." : "Experience."}</h2>
              <p className="muted">{es ? "En paralelo con la carrera: producto en producción, diseño para investigación y sistemas a la medida para negocios locales." : "Alongside my degree: production software, design for research and custom systems for local businesses."}</p>
            </header>
            <ol className="timeline">
              {[
                { period: es ? "sep 2026 – presente" : "Sep 2026 – present", role: es ? "Asistente de investigación" : "Research Assistant", org: <a className="link" href="https://aarh.acadiau.ca/" target="_blank" rel="noreferrer">Acadia AIoT Research Hub</a>, logo: <OrgLogo org="acadia" decorative />, tone: "#113e74", place: "Wolfville, NS", body: es ? "Lidero frontend, UX y diseño visual para el hub: diseño y desarrollo las interfaces que presentan su trabajo y sus sistemas." : "I lead frontend, UX and visual design for the hub, designing and developing the interfaces that present its work and systems.", tags: ["Frontend", "UX", es ? "Diseño visual" : "Visual design"] },
                { period: es ? "may 2026 – presente" : "May 2026 – present", role: es ? "Desarrollador de software (por contrato)" : "Software Developer (contract)", org: <>LegalShelf</>, logo: <OrgLogo org="legalshelf" decorative />, tone: "#00558a", place: "", body: es ? "Construí CheckWise y Verifaid y rediseñé el sitio de LegalShelf. Trabajé tiempo completo de mayo a agosto de 2026 y desde septiembre les doy mantenimiento por contrato." : "I built CheckWise and Verifaid and redesigned the LegalShelf site. I worked full-time from May to August 2026, and since September I maintain them by contract.", tags: ["Python · FastAPI", "Next.js", "PostgreSQL", es ? "IA documental" : "Document AI"] },
                { period: es ? "dic 2026 – presente" : "Dec 2026 – present", role: es ? "Fundador" : "Founder", org: <Link className="link" href={`/${locale}/projects/madewise`}>Madewise</Link>, logo: <span className="timeline-mark"><ProjectMark slug="madewise" /></span>, tone: "#c8452c", place: "Wolfville, NS", body: es ? "Construyo sistemas a la medida para negocios locales de Nueva Escocia y lidero un equipo de tres. Construí el sitio de Madewise, su auditoría web gratuita y su portal de equipo." : "I build custom systems for local businesses in Nova Scotia and lead a team of three. I built the Madewise site, its free website audit and its team portal.", tags: [es ? "Producto" : "Product", es ? "Diseño e ingeniería" : "Design and engineering", es ? "Ventas" : "Sales"] },
                { period: es ? "nov 2026" : "Nov 2026", role: es ? "Líder de equipo, NASA Space Apps" : "Team lead, NASA Space Apps", org: <Link className="link" href={`/${locale}/projects/flaregrain`}>Flaregrain · Sparkline Foundry</Link>, logo: <span className="timeline-mark"><ProjectMark slug="flaregrain" /></span>, tone: "#e0703f", place: "Halifax, NS", body: es ? "Formé y lideré un equipo de cuatro para construir en 48 horas una herramienta que responde preguntas sobre experimentos de fuego de la NASA con citas verificables." : "I formed and led a team of four to build, in 48 hours, a tool that answers questions about NASA fire experiments with checkable citations.", tags: [es ? "Liderazgo" : "Leadership", es ? "Recuperación e IA" : "Retrieval and AI", es ? "Presentación" : "Pitch"] },
              ].map((item) => (
                <li key={item.role} data-reveal="" data-tone={item.tone} style={{ "--tone": item.tone } as CSSProperties}>
                  <p className="timeline-when mono">{item.period}{item.place ? <span>{item.place}</span> : null}</p>
                  <div className="timeline-what">
                    <p className="timeline-logo" aria-hidden="true">{item.logo}</p>
                    <h3>{item.role}</h3>
                    <p className="timeline-org">{item.org}</p>
                  </div>
                  <div className="timeline-how">
                    <p>{item.body}</p>
                    <ul>{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* About ----------------------------------------------------------- */}
        <section id="about" className="section band" data-tone="oklch(0.62 0.155 38)" aria-labelledby="about-h">
          <div className="frame grid12">
            <header className="band-head" data-reveal="">
              <p className="band-num mono">03</p>
              <h2 id="about-h" className="display-h">{es ? "Sobre mí." : "About."}</h2>
            </header>
            <div className="about-lede" data-reveal="">
              <p>{t.about.body[0]}</p>
            </div>
            <div className="about-body" data-reveal="">
              {t.about.body.slice(1).map((para) => (
                <p key={para.slice(0, 20)}>{para}</p>
              ))}
            </div>
            <dl className="about-facts about-sheet" data-reveal="">
              {t.about.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <JournalTeaser locale={locale} />

        {/* Contact --------------------------------------------------------- */}
        <section id="contact" className="section band contact-band" data-tone="oklch(0.62 0.155 38)" aria-labelledby="contact-h">
          <div className="frame grid12">
            <header className="band-head" data-reveal="">
              <p className="band-num mono">04</p>
              <h2 id="contact-h" className="display-h">{es ? "Contacto." : "Contact."}</h2>
            </header>
            <div className="contact-main" data-reveal="">
              <p className="contact-mail"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
              <p className="contact-note">{t.contact.body}</p>
            </div>
            <ul className="contact-list" data-reveal="">
              <li><a href={pick(profile.resume, locale)} target="_blank" rel="noreferrer"><span>{t.links.resume}</span><i aria-hidden="true">↗</i></a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><span>{t.links.linkedin}</span><i aria-hidden="true">↗</i></a></li>
              <li><a href={profile.github} target="_blank" rel="noreferrer"><span>{t.links.github}</span><i aria-hidden="true">↗</i></a></li>
            </ul>
            <p className="contact-avail">{t.availability}</p>
          </div>
        </section>
      </main>

      <Footer locale={locale} wide />
    </>
  );
}
