import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';
import JsonLd from '@/components/JsonLd';
import { ORG_ID } from '@/lib/siteConfig';
import PageHead, { crumbSchema } from '@/components/PageHead';
import EndCta from '@/components/EndCta';
import { services } from '@/data/services';
import { srcSetFor } from '@/lib/smallImages';

export const metadata: Metadata = {
  title: 'Services: websites, stores, ads and automation',
  description: 'Explore custom web development, owned e-commerce systems, Meta ads management, business workflow automation, and virtual assistance services.',
  alternates: {
    canonical: 'https://automazio.com/services',
  },
  openGraph: {
    title: 'Services Overview | Web Design, E-Commerce & Automation | Automazio',
    description: 'Explore custom web development, owned e-commerce systems, Meta ads management, business workflow automation, and virtual assistance services.',
    url: 'https://automazio.com/services',
    type: 'website',
    images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'Automazio Overview' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services Overview | Web Design, E-Commerce & Automation | Automazio',
    description: 'Custom e-commerce platforms, business workflow automation, web design, and digital marketing.',
    images: ['/images/og.png'],
  },
};

const serviceImages: Record<string, string> = {
  'website-design': '/images/services/website-design.webp',
  'digital-marketing': '/images/services/digital-marketing.webp',
  'e-commerce': '/images/services/e-commerce.webp',
  'business-automation': '/images/services/business-automation.webp',
  'virtual-assistance': '/images/services/virtual-assistance.webp',
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={crumbSchema([{ name: 'Services', path: '/services' }])} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': 'https://automazio.com/services#webpage', url: 'https://automazio.com/services', name: 'Automazio services', isPartOf: { '@id': 'https://automazio.com/#website' }, about: { '@id': ORG_ID }, mainEntity: { '@type': 'ItemList', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://automazio.com/services/${s.slug}`, name: s.title })) } }} />
      <PageHead
        crumbs={[{ name: 'Services' }]}
        label="What we do"
        title={<>Five services. <span className="hl" data-paint>One team.</span></>}
        lead="Each one stands on its own. Together they cover the whole path: people find you, trust you, buy, and the work after the sale runs itself."
      />
      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap svc-rows">
          {services.map((s, i) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="svc-row">
              <div className="frame svc-row__img">
                <img src={serviceImages[s.slug]} srcSet={srcSetFor(serviceImages[s.slug])} sizes="(max-width: 900px) 100vw, 50vw" width={1376} height={768} alt={s.title} loading={i < 1 ? 'eager' : 'lazy'} />
              </div>
              <div className="svc-row__body">
                <span className="label">{s.title}</span>
                <h2 className="h2" style={{ marginTop: 18 }}>{s.short}</h2>
                <p className="lead" style={{ marginTop: 18 }}>{s.heading}</p>
                <ul className="svc-row__list">
                  {s.whatWeHandle.slice(0, 3).map((w) => <li key={w}>{w}</li>)}
                </ul>
                <span className="link" style={{ marginTop: 24 }}>Read more about {s.short.toLowerCase()}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <div style={{ height: 'clamp(60px, 8vw, 120px)' }} />
      <EndCta />
    </>
  );
}
