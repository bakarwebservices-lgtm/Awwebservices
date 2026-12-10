import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';
import JsonLd from '@/components/JsonLd';
import PageHead, { crumbSchema } from '@/components/PageHead';
import EndCta from '@/components/EndCta';
import { posts } from '@/data/posts';
import { SITE_URL, ORG_REF } from '@/lib/siteConfig';

const TITLE = 'Journal: owned e-commerce, COD and automation in Pakistan';
const DESC =
  'Plain answers for Pakistani businesses: what Shopify really costs, real profit per COD order, cutting COD returns and when you need a website. Written by Automazio.';

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Automazio` },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE_URL}/blog`, type: 'website', images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'Automazio Journal' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/images/og.png'] },
};

export default function BlogIndexPage() {
  const [lead, ...rest] = posts;
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Automazio Journal',
    url: `${SITE_URL}/blog`,
    publisher: ORG_REF,
    blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE_URL}/blog/${p.slug}`, datePublished: p.date, dateModified: p.updated ?? p.date })),
  };

  return (
    <>
      <JsonLd data={blogSchema} />
      <JsonLd data={crumbSchema([{ name: 'Blog', path: '/blog' }])} />
      <PageHead
        crumbs={[{ name: 'Journal' }]}
        label="Journal"
        title={<>Notes from <span className="hl" data-paint>the build.</span></>}
        lead="Plain answers to the questions Pakistani sellers ask us most: what platforms really cost, where COD profit goes, and when a website is worth it."
      />

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Link href={`/blog/${lead.slug}`} className="post-lead">
            <div>
              <small>{lead.topic} · {lead.readMins} min read</small>
              <h2 className="h2">{lead.h1}</h2>
            </div>
            <div>
              <p className="lead">{lead.answer.split('; ')[0]}.</p>
              <span className="post-card__go">Read the article <span aria-hidden="true">→</span></span>
            </div>
          </Link>
          <div className="post-cards">
            {rest.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="post-card">
                <small>{p.topic} · {p.readMins} min</small>
                <h3>{p.h1}</h3>
                <p>{p.inShort[0]}</p>
                <span className="post-card__go">Read <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <EndCta />
    </>
  );
}
