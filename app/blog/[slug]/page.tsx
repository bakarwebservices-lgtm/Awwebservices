import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';
import JsonLd from '@/components/JsonLd';
import PageHead, { crumbSchema } from '@/components/PageHead';
import EndCta from '@/components/EndCta';
import RentMeter from '@/components/home/RentMeter';
import ProfitCalc from '@/components/ProfitCalc';
import { posts, postBySlug, type PostTable } from '@/data/posts';
import { RELATED_POSTS } from '@/data/relatedPosts';
import { SITE_URL, ORG_REF, AUTHOR, AUTHOR_REF } from '@/lib/siteConfig';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = postBySlug(params.slug);
  if (!p) return {};
  const url = `${SITE_URL}/blog/${p.slug}`;
  return {
    // Long titles drop the brand suffix so the keyword and year are not cut off in results.
    title: { absolute: p.title.length > 48 ? p.title : `${p.title} | Automazio` },
    description: p.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: p.title, description: p.metaDescription, url, type: 'article', publishedTime: p.date, authors: [AUTHOR.name], images: [{ url: '/images/og.png', width: 1200, height: 630, alt: p.title }] },
    twitter: { card: 'summary_large_image', title: p.title, description: p.metaDescription, images: ['/images/og.png'] },
  };
}

const fmtDate = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function Table({ t }: { t: PostTable }) {
  return (
    <figure className="ptable-wrap">
      <table className={`ptable${t.rows[t.rows.length - 1]?.[0] === 'Result' ? ' ptable--total' : ''}`}>
        <caption>{t.caption}</caption>
        <thead><tr>{t.head.map((h, i) => <th scope="col" key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {t.rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => (j === 0 ? <th scope="row" key={j}>{c}</th> : <td key={j}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
      {t.note && <figcaption className="small muted">{t.note}</figcaption>}
    </figure>
  );
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const p = postBySlug(params.slug);
  if (!p) notFound();
  const url = `${SITE_URL}/blog/${p.slug}`;
  const picked = (RELATED_POSTS[p.slug] ?? []).flatMap((s) => postBySlug(s) ?? []);
  const related = picked.length ? picked : posts.filter((o) => o.slug !== p.slug).slice(0, 3);
  const i = p.h1.indexOf(p.paint);
  const title = i < 0 ? p.h1 : <>{p.h1.slice(0, i)}<span className="hl" data-paint>{p.paint}</span>{p.h1.slice(i + p.paint.length)}</>;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: p.title,
    description: p.metaDescription,
    url,
    mainEntityOfPage: url,
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    author: AUTHOR_REF,
    publisher: ORG_REF,
    image: `${SITE_URL}/images/og.png`,
    ...(p.sources.length ? { citation: p.sources.map((s) => s.url) } : {}),
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={crumbSchema([{ name: 'Blog', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }])} />

      <PageHead crumbs={[{ name: 'Journal', href: '/blog' }, { name: p.topic }]} label={p.topic} title={title} lead={p.answer}>
        <p className="post-meta">
          <span>By {AUTHOR.name}, {AUTHOR.role}</span><span aria-hidden="true">·</span>
          <time dateTime={p.date}>{fmtDate(p.date)}</time><span aria-hidden="true">·</span>
          {p.updated && p.updated !== p.date && <><span>Updated <time dateTime={p.updated}>{fmtDate(p.updated)}</time></span><span aria-hidden="true">·</span></>}
          <span>{p.readMins} min read</span>
        </p>
      </PageHead>

      {p.slug === 'cod-profit-calculator' && (
        <section className="section section--ink" aria-labelledby="calc-title" id="calculator">
          <div className="wrap">
            <span className="label" style={{ color: 'var(--emerald-light)' }}>Calculator</span>
            <h2 className="h2" id="calc-title" style={{ marginTop: 22, marginBottom: 40 }}>Put in <span className="hl hl--light" data-paint>your numbers</span>.</h2>
            <ProfitCalc />
          </div>
        </section>
      )}

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap post">
          <article className="prose post__body">
            {p.sections.map((s) => (
              <React.Fragment key={s.h}>
                <h2>{s.h}</h2>
                {s.short && <p className="post__answer">{s.short}</p>}
                {s.p?.map((t) => <p key={t.slice(0, 48)}>{t}</p>)}
                {s.list && <ul>{s.list.map((t) => <li key={t.slice(0, 48)}>{t}</li>)}</ul>}
                {s.table && <Table t={s.table} />}
                {s.after?.map((t) => <p key={t.slice(0, 48)}>{t}</p>)}
              </React.Fragment>
            ))}

            <h2>Common questions</h2>
            {p.faqs.map((f) => (
              <React.Fragment key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </React.Fragment>
            ))}

            {p.sources.length > 0 && (
              <div className="post__sources">
                <h2>Sources</h2>
                <ol>{p.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ol>
              </div>
            )}
            <p className="post__author"><b>About the author.</b> {AUTHOR.bio}</p>
          </article>

          <aside className="post__aside">
            <div className="post__short">
              <span className="label">In short</span>
              <ul>{p.inShort.map((t) => <li key={t.slice(0, 40)}>{t}</li>)}</ul>
            </div>
            <a className="post__next" href={p.next.href}>
              <small>Read next</small>
              <b>{p.next.label}</b>
              <span aria-hidden="true">→</span>
            </a>
          </aside>
        </div>
      </section>

      {p.slug === 'shopify-cost-per-month-pakistan' && (
        <section className="section section--ink" aria-labelledby="rent-title">
          <div className="wrap rent">
            <div>
              <span className="label" style={{ color: 'var(--emerald-light)' }}>Do the maths</span>
              <h2 className="h2" id="rent-title" style={{ marginTop: 22 }}>Rent adds up. <span className="hl hl--light" data-paint>Owning</span> doesn&rsquo;t.</h2>
              <p className="lead" style={{ marginTop: 28 }}>Slide to the number of years you plan to sell and see what the monthly bill adds up to.</p>
            </div>
            <RentMeter />
          </div>
        </section>
      )}

      <section className="section--tight section--paper2">
        <div className="wrap">
          <span className="label">Related reading</span>
          <div className="post-cards" style={{ marginTop: 28 }}>
            {related.map((o) => (
              <Link key={o.slug} href={`/blog/${o.slug}`} className="post-card">
                <small>{o.topic} · {o.readMins} min</small>
                <h3>{o.h1}</h3>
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
