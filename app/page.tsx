import type { Metadata } from 'next';
import { srcSetFor } from '@/lib/smallImages';
import Link from 'next/link';
import React from 'react';
import JsonLd from '@/components/JsonLd';
import Reel from '@/components/home/Reel';
import Clock from '@/components/home/Clock';
import CaseList from '@/components/home/CaseList';
import DragRail from '@/components/home/DragRail';
import Words from '@/components/Words';
import EndCta from '@/components/EndCta';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { concepts } from '@/data/stores';
import { testimonials } from '@/data/testimonials';
import { WHATSAPP_LINK, ORG_ID, SAME_AS, DEMO_URL } from '@/lib/siteConfig';

const TITLE = 'Automazio | Websites, Online Stores, Ads & Automation';
const DESC =
  'Lahore agency building custom websites, online stores, Meta ad campaigns and business automation. Engineered for growth, fully owned by you.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: 'https://automazio.com' },
  openGraph: { title: TITLE, description: DESC, url: 'https://automazio.com', type: 'website', images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'Automazio' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/images/og.png'] },
};

const START_LINK = `${WHATSAPP_LINK}?text=${encodeURIComponent('Hi Automazio, I would like to discuss a project.')}`;
const MOCKUP_LINK = `${WHATSAPP_LINK}?text=${encodeURIComponent('Hi Automazio, I would like a free homepage mockup for my brand.')}`;

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function HomePage() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Automazio',
    alternateName: 'AW Web Services',
    disambiguatingDescription: 'Automazio (automazio.com, formerly AW Web Services) is a web and automation studio in Lahore, Pakistan. It is not related to Automatio (automatio.ai), a web-scraping tool.',
    url: 'https://automazio.com',
    logo: 'https://automazio.com/images/logo-mark.png',
    image: 'https://automazio.com/images/og.png',
    description: 'Automazio is a Lahore studio that builds custom websites, online stores, Meta ad funnels and business automation for businesses in Pakistan, the US and Europe. The code, data and hosting stay in the client’s name, with no monthly platform fees.',
    areaServed: ['Pakistan', 'United States', 'United Kingdom', 'Europe'],
    knowsAbout: ['Custom website development', 'E-commerce development', 'Cash on delivery e-commerce in Pakistan', 'Courier integration (PostEx, Rocket)', 'Meta ads and lead funnels', 'Business process automation', 'Next.js'],
    email: 'bakarwebservices@gmail.com',
    telephone: '+923172366676',
    address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
    sameAs: SAME_AS,
  };

  const caseSlugs = ['hybrid-one-estimating', 'hybrid-one-operations', 'vortex-rings', 'zn-interiors', 'css-kro', 'attireburg'];
  const cases = caseSlugs.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', '@id': 'https://automazio.com/#website', url: 'https://automazio.com', name: 'Automazio', inLanguage: 'en', publisher: { '@id': ORG_ID } }} />

      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <div className="hero__top">
            <span className="label">Websites · Apps · Automation · Marketing</span>
            <span className="label label--plain muted">Lahore · <Clock /> PKT</span>
          </div>
          <h1 className="hero__title">
            <span className="row"><span>We build the</span></span>
            <span className="row indent"><span><span className="hl">systems</span> behind</span></span>
            <span className="row"><span>growing brands.</span></span>
          </h1>
          <div className="hero__bottom">
            <p className="lead">
              Automazio is a Lahore studio that builds websites, online stores, business apps, automation and Meta ads
              for companies in Pakistan, the US and Europe. Built around how you work, and fully yours.
            </p>
            <p className="hero__note">
              <span>No vendor lock-in. <b>Code, data and hosting stay in your name.</b></span>
            </p>
            <div className="hero__actions">
              <a className="btn btn--emerald" href={DEMO_URL} target="_blank" rel="noopener">
                Try our store admin free <Arrow />
              </a>
              <a className="btn btn--line" href={START_LINK} target="_blank" rel="noopener noreferrer">Start a project</a>
            </div>
          </div>
        </div>
        <Reel />
      </section>

      {/* THE IDEA */}
      <section className="section">
        <div className="wrap statement-grid">
          <span className="label">How we work</span>
          <Words text="Most businesses run on a Facebook page, a few rented tools and a spreadsheet someone updates by hand. We replace that with *one* system you own: the site, the store, the ads and the automation behind them." />
        </div>
      </section>

      {/* SERVICES */}
      <section className="section section--paper2" aria-labelledby="svc-title" style={{ paddingTop: 'clamp(72px, 8vw, 128px)' }}>
        <div className="wrap">
          <div className="stores-head">
            <div>
              <span className="label">What we do</span>
              <h2 className="h2" id="svc-title" style={{ marginTop: 22 }}>
                Five services, <span className="hl" data-paint>one team.</span>
              </h2>
            </div>
            <p className="lead" style={{ maxWidth: '32ch' }}>Take one, or let them work together: the site brings people in, the ads bring more, the automation handles what follows.</p>
          </div>
          <nav className="svc" aria-label="Services">
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>
                    <span className="svc__name">{s.short}</span>
                    <span className="svc__desc">{s.oneLine}</span>
                    <span className="svc__go">Details <Arrow /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="section section--ink" aria-labelledby="cases-title">
        <div className="wrap">
          <div className="stores-head">
            <div>
              <span className="label" style={{ color: 'var(--emerald-light)' }}>Apps &amp; automation</span>
              <h2 className="h2" id="cases-title" style={{ marginTop: 22, maxWidth: '14ch' }}>
                Systems that run the business.
              </h2>
            </div>
            <p className="lead" style={{ maxWidth: '32ch' }}>
              Estimating apps, company operations apps, profit engines and AI graders, each built around how one team actually works.
            </p>
          </div>
          <CaseList items={cases} />
        </div>
      </section>

      {/* E-COMMERCE: one band, the full story lives on stores.automazio.com */}
      <section className="storeband" id="stores" aria-labelledby="storeband-title">
        <div className="wrap storeband__in">
          <div>
            <span className="label">Online stores</span>
            <h2 className="h3" id="storeband-title" style={{ marginTop: 16 }}>Selling online in Pakistan? Stores have their own home now.</h2>
          </div>
          <div className="storeband__shots" aria-hidden="true">
            {['baytak', 'azeem', 'hma', 'vortex'].map((id) => (
              <img key={id} src={`/images/work/${id}-mobile.webp`} srcSet={srcSetFor(`/images/work/${id}-mobile.webp`)} sizes="100px" alt="" width={540} height={1168} loading="lazy" />
            ))}
          </div>
          <div className="storeband__actions">
            <a className="btn" href="https://stores.automazio.com" target="_blank" rel="noopener noreferrer">Automazio Stores <Arrow /></a>
            <a className="storeband__try" href={DEMO_URL} target="_blank" rel="noopener">Or try the admin yourself, free for 2 hours</a>
          </div>
        </div>
      </section>

      {/* CONCEPTS / FREE MOCKUP */}
      <section className="section" aria-labelledby="concepts-title">
        <div className="wrap concepts-head">
          <div>
            <span className="label">Concepts & mockups</span>
            <h2 className="h2" id="concepts-title" style={{ marginTop: 22 }}>
              See it <span className="hl" data-paint>before you pay.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              For new clients we design the homepage first, free, from your logo and a few photos. Here are concepts we made for florists, auto shops, HVAC firms, fashion and sports brands:
            </p>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', marginTop: 28 }}>
              <a className="btn" href={MOCKUP_LINK} target="_blank" rel="noopener noreferrer">Ask for mine <Arrow /></a>
              <span className="drag-hint"><i aria-hidden="true">↔</i> Drag to browse</span>
            </div>
          </div>
        </div>
        <DragRail label="Concept homepages">
          {concepts.map((c) => (
            <a key={c.id} className="concept" href={c.url} target="_blank" rel="noopener noreferrer" draggable={false}>
              <div className="frame">
                <div className="frame__bar"><i /><i /><i /><span>Concept · {c.niche}</span></div>
                <img src={`/images/work/${c.id}-desktop.webp`} srcSet={srcSetFor(`/images/work/${c.id}-desktop.webp`)} sizes="(max-width: 760px) 92vw, 520px" alt={`${c.name} concept homepage`} width={1200} height={750} loading="lazy" draggable={false} />
              </div>
              <div className="concept__cap">
                <b>{c.name}</b>
                <span>{c.niche}</span>
              </div>
            </a>
          ))}
        </DragRail>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section--paper2" aria-labelledby="quotes-title">
        <div className="wrap">
          <span className="label" id="quotes-title">In their words</span>
          <div className="quotes" style={{ marginTop: 48 }}>
            {testimonials.map((t) => (
              <figure className="quote" key={t.id} data-rise>
                <figcaption className="quote__who">
                  <img src={t.avatar} alt="" width={56} height={56} loading="lazy" />
                  <div>
                    <b>{t.name}</b>
                    <span>{t.title}, {t.company}</span>
                  </div>
                </figcaption>
                <blockquote>
                  <p className="quote__big">{t.highlight}</p>
                  <details>
                    <summary>Read the full note</summary>
                    <p className="quote__body">{t.quote}</p>
                  </details>
                </blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <EndCta />
    </>
  );
}
