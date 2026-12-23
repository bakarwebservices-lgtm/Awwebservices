import React from 'react';
import Link from 'next/link';
import { Mark } from '@/components/Header';
import { WHATSAPP_INQUIRY_LINK, WHATSAPP_INTL, CONTACT_EMAIL, FACEBOOK_URL, INSTAGRAM_URL, LINKEDIN_URL } from '@/lib/siteConfig';
import { services } from '@/data/services';
import { liveWork } from '@/data/stores';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__grid">
          <div className="foot__brand">
            <Link href="/" aria-label="Automazio, home"><Mark /></Link>
            <p>Websites, online stores, Meta ads and automation for growing businesses. Custom-built, and fully yours.</p>
          </div>
          <div>
            <h2>Talk</h2>
            <ul>
              <li><a href={WHATSAPP_INQUIRY_LINK} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_INTL}</a></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li><a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.short}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Live work</h2>
            <ul>
              {liveWork.slice(0, 6).map((w) => (
                <li key={w.id}><a href={w.url} target="_blank" rel="noopener noreferrer">{w.name}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="foot__big" aria-hidden="true">Own it.</div>
        <div className="foot__bottom">
          <span>© {new Date().getFullYear()} Automazio · Lahore, Pakistan</span>
          <span>
            <Link href="/connect">Connect Google</Link> &nbsp;·&nbsp; <Link href="/privacy-policy">Privacy</Link> &nbsp;·&nbsp; <Link href="/terms-of-service">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
