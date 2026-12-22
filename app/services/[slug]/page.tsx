import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';
import { ORG_REF, DEMO_URL } from '@/lib/siteConfig';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import EndCta from '@/components/EndCta';
import RentMeter from '@/components/home/RentMeter';
import StoreRail from '@/components/home/StoreRail';
import { storeFeatures } from '@/data/stores';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { posts } from '@/data/posts';

const POSTS_FOR: Record<string, string[]> = {
  'website-design': ['pk-vs-com-domain-pakistan', 'get-business-on-google-maps-pakistan', 'do-i-need-a-website-if-i-sell-on-instagram'],
  'e-commerce': ['shopify-vs-woocommerce-vs-custom-store-pakistan', 'shopify-cost-per-month-pakistan', 'move-from-shopify-without-losing-seo'],
  'digital-marketing': ['meta-pixel-conversions-api-setup', 'get-business-on-google-maps-pakistan', 'reduce-cod-returns-pakistan'],
  'business-automation': ['real-profit-per-order-cod', 'reduce-cod-returns-pakistan', 'meta-pixel-conversions-api-setup'],
};

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) {
    return {
      title: 'Service Not Found | Automazio',
    };
  }

  const url = `https://automazio.com/services/${service.slug}`;

  return {
    title: { absolute: service.seoTitle.length > 48 ? service.seoTitle : `${service.seoTitle} | Automazio` },
    description: service.metaDescription,
    keywords: [service.primaryKeyword, ...service.longTailKeywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${service.seoTitle} | Automazio`,
      description: service.metaDescription,
      url: url,
      type: 'website',
      images: [{ url: '/images/og.png', width: 1200, height: 630, alt: service.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.seoTitle} | Automazio`,
      description: service.metaDescription,
      images: ['/images/og.png'],
    },
  };
}

export default function DynamicServicePage({ params }: ServicePageProps) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://automazio.com' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://automazio.com/services' },
      { '@type': 'ListItem', position: 3, name: service.title, item: `https://automazio.com/services/${service.slug}` },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://automazio.com/services/${service.slug}#service`,
    url: `https://automazio.com/services/${service.slug}`,
    serviceType: service.title,
    name: service.title,
    description: service.metaDescription,
    provider: ORG_REF,
    areaServed: 'Worldwide',
    termsOfService: 'https://automazio.com/terms-of-service',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  const others = services.filter((s) => s.slug !== service.slug);
  const reading = (POSTS_FOR[service.slug] || []).map((slug) => posts.find((p) => p.slug === slug)).filter((p): p is (typeof posts)[number] => Boolean(p));
  const isStore = service.slug === 'e-commerce';
  const related = projects.filter((p) => !p.tag && (
    (service.slug === 'business-automation' && ['hybrid-one-estimating', 'hybrid-one-operations', 'vortex-rings', 'zn-interiors', 'css-kro'].includes(p.slug)) ||
    (service.slug === 'website-design' && ['zn-interiors', 'css-kro'].includes(p.slug)) ||
    (service.slug === 'e-commerce' && ['attireburg', 'vortex-rings'].includes(p.slug))
  ));

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />

      <PageHead
        crumbs={[{ name: 'Services', href: '/services' }, { name: service.short }]}
        label={service.title}
        title={service.heading}
        long
        lead={service.intro}
      >
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 36 }}>
          <a className="btn btn--emerald" href={`https://wa.me/923172366676?text=${encodeURIComponent(`Hi Automazio, I'm interested in ${service.title}.`)}`} target="_blank" rel="noopener noreferrer">Talk on WhatsApp</a>
          {isStore ? <a className="btn btn--line" href="https://stores.automazio.com">See Automazio Stores</a> : <Link className="btn btn--line" href="/work">See related work</Link>}
        </div>
      </PageHead>

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap svc-detail">
          <aside>
            <span className="label">What we handle</span>
            <h2 className="h3" style={{ marginTop: 20, maxWidth: '18ch' }}>{service.includedQ}</h2>
            <p className="svc-answer">{service.includedA}</p>
          </aside>
          <ul className="ticks">
            {service.whatWeHandle.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <div className="callout">
            <span className="label" style={{ color: 'var(--emerald-light)' }}>Why it matters</span>
            <h2 className="h3" style={{ marginTop: 20 }}>{service.whyQ}</h2>
            <p className="svc-answer" style={{ marginTop: 14 }}>{service.whyA}</p>
            <p style={{ marginTop: 14 }}>{service.whyItMatters}</p>
          </div>
        </div>
      </section>

      {isStore && (
        <>
          <section className="section section--paper2" aria-labelledby="feat-title">
            <div className="wrap feat">
              <div className="feat__aside">
                <span className="label">In every store</span>
                <h2 className="h2" id="feat-title" style={{ marginTop: 22 }}>Built in, <span className="hl" data-paint>not bolted on.</span></h2>
                <p className="lead">What Pakistani COD brands actually need, already there on day one. No app store to shop in for the basics.</p>
              </div>
              <ul className="feat__list">
                {storeFeatures.map((f) => <li key={f.title}><h3>{f.title}</h3><p>{f.text}</p></li>)}
              </ul>
            </div>
          </section>
          <section className="section section--ink" aria-labelledby="rent-title">
            <div className="wrap rent">
              <div>
                <span className="label" style={{ color: 'var(--emerald-light)' }}>Do the maths</span>
                <h2 className="h2" id="rent-title" style={{ marginTop: 22 }}>Rent adds up. <span className="hl hl--light" data-paint>Owning</span> doesn&rsquo;t.</h2>
                <p className="lead" style={{ marginTop: 28 }}>A Shopify plan plus the apps a COD store needs costs about Rs 1.3 lakh a year, for as long as you sell. Slide to see where that goes.</p>
              </div>
              <RentMeter />
            </div>
          </section>
          <section className="section" aria-labelledby="admin-title">
            <div className="wrap">
              <div className="stores-head">
                <div>
                  <span className="label">Inside the admin</span>
                  <h2 className="h2" id="admin-title" style={{ marginTop: 22, maxWidth: '14ch' }}>See your real profit. <span className="hl" data-paint>Ask it anything.</span></h2>
                </div>
                <div style={{ maxWidth: '34ch' }}>
                  <p className="lead">Every store comes with an admin built for how COD brands work. Shown here with demo data from our template store.</p>
                  <a className="btn btn--emerald" style={{ marginTop: 24 }} href={DEMO_URL} target="_blank" rel="noopener">Try the admin yourself, free for 2 hours</a>
                </div>
              </div>
              <div className="admin-shots">
                <figure>
                  <div className="frame"><div className="frame__bar"><i /><i /><i /><span>Admin · Reports</span></div><img src="/images/admin/analytics-main.webp" alt="Store admin reports showing net sales, real profit after returns, and customer cohorts" loading="lazy" /></div>
                  <figcaption><b>Profit after returns, not just sales.</b> Returns, product cost and delivery are taken out before the number you see.</figcaption>
                </figure>
                <figure>
                  <div className="frame"><div className="frame__bar"><i /><i /><i /><span>Admin · AI assistant</span></div><img src="/images/admin/ai-main.webp" alt="Store admin page for connecting Claude or ChatGPT to the store" loading="lazy" /></div>
                  <figcaption><b>Connect Claude or ChatGPT.</b> Ask for last week&rsquo;s profit, low stock or late couriers in plain words.</figcaption>
                </figure>
              </div>
            </div>
          </section>
          <StoreRail />
        </>
      )}

      <section className="section--tight" aria-labelledby="svc-faq">
        <div className="wrap svc-detail">
          <aside>
            <span className="label">Common questions</span>
            <h2 className="h3" id="svc-faq" style={{ marginTop: 20, maxWidth: '16ch' }}>What people ask before they hire us.</h2>
          </aside>
          <div className="prose svc-faq">
            {service.faqs.map((f) => (
              <React.Fragment key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section--tight">
          <div className="wrap">
            <span className="label">Related case studies</span>
            <div className="grid-work" style={{ marginTop: 32 }}>
              {related.map((p) => (
                <Link key={p.slug} className="tile" href={`/work/${p.slug}`}>
                  <div className="frame"><img src={p.screenshots[0] || p.heroImage} alt={p.title} loading="lazy" /></div>
                  <div className="tile__cap"><div><h3 className="tile__name">{p.title.split(' - ')[0]}</h3><p className="tile__sub">{p.title.split(' - ')[1]}</p></div><span className="tile__kind">Case study</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {reading.length > 0 && (
        <section className="section--tight section--paper2">
          <div className="wrap">
            <span className="label">From the journal</span>
            <div className="post-cards" style={{ marginTop: 28 }}>
              {reading.map((o) => (
                <Link key={o.slug} href={`/blog/${o.slug}`} className="post-card">
                  <small>{o.topic} · {o.readMins} min</small>
                  <h3>{o.h1}</h3>
                  <span className="post-card__go">Read <span aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section--tight">
        <div className="wrap">
          <span className="label">Also from us</span>
          <nav className="svc" aria-label="Other services" style={{ marginTop: 28 }}>
            <ul>
              {others.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>
                    <span className="svc__name">{s.short}</span>
                    <span className="svc__desc">{s.oneLine}</span>
                    <span className="svc__go">Details →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <div style={{ height: 'clamp(60px, 8vw, 120px)' }} />
      <EndCta />
    </>
  );
}
