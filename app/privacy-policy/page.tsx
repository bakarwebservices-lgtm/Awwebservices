import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Automazio (automazio.com). Learn how we handle your contact information, analytics data, and protect your privacy.',
  alternates: {
    canonical: 'https://automazio.com/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy',
    description: 'Privacy Policy for Automazio (automazio.com). Learn how we handle your contact information, analytics data, and protect your privacy.',
    url: 'https://automazio.com/privacy-policy',
    type: 'website',
    images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'Automazio Privacy Policy' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | Automazio',
    description: 'Privacy Policy for Automazio (automazio.com).',
    images: ['/images/og.png'],
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://automazio.com' },
      { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: 'https://automazio.com/privacy-policy' },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageHead crumbs={[{ name: 'Privacy' }]} label="Legal" title="Privacy Policy" lead="Last updated: December 23, 2026" long />

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="prose">
            <p>
              Automazio (&quot;Automazio,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the website automazio.com and builds online stores for other businesses. Store owners can use <Link href="/connect">Connect Google</Link>, at connect.automazio.com, to link their own Google accounts to their store. This policy explains what information we collect, how we use it, and the choices you have.
            </p>

            <h2>Information We Collect</h2>
            <p>When you submit our contact or quote request form, we collect:</p>
            <ul>
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number (optional)</li>
              <li>Service you're interested in</li>
              <li>Budget range (optional)</li>
              <li>Project details you provide</li>
            </ul>
            <p>We do not collect payment information on automazio.com. We do not process e-commerce transactions on this site.</p>

            <h3 className="text-xl font-bold mt-6 mb-3">Automatically Collected Information</h3>
            <p>Like most websites, we use analytics tools (Google Analytics) that automatically collect:</p>
            <ul>
              <li>Pages visited and time spent on the site</li>
              <li>General location (city/country level, based on IP address)</li>
              <li>Device and browser type</li>
              <li>Referring website or search term that brought you here</li>
            </ul>

            <h2>How We Use Your Information</h2>
            <p>We use the information you provide to:</p>
            <ul>
              <li>Respond to your inquiry or quote request</li>
              <li>Understand which services and pages visitors are most interested in, to improve our site</li>
              <li>Communicate with you about a project you've inquired about</li>
            </ul>
            <p>We do not sell, rent, or trade your personal information to third parties.</p>

            <h2 id="google-user-data" style={{ scrollMarginTop: 110 }}>Google User Data (Connect Google)</h2>
            <p>
              This section applies to store owners who press <strong>Connect Google</strong> in the admin of a store built by Automazio. It covers the information we receive from Google when you sign in there and allow access.
            </p>

            <h3>What we access</h3>
            <p>You can leave out any of the Google services below, and we then don&apos;t access that service.</p>
            <ul>
              <li><strong>Your Google account email address</strong>, and the basic account identifier Google sends with it.</li>
              <li><strong>Google Analytics</strong>: the names and IDs of your accounts, properties and web data streams.</li>
              <li><strong>Google Tag Manager</strong>: the names and IDs of your accounts and web containers.</li>
              <li><strong>Google Ads</strong>: the names and IDs of the ad accounts you can open, and the name, ID and tag of their purchase conversions.</li>
            </ul>
            <p>We don&apos;t read your Analytics reports, the tags inside your containers, your campaigns, your ad spend or your billing details.</p>

            <h3>How we use it</h3>
            <ul>
              <li>To show you your own accounts, so you can choose which one belongs to your store.</li>
              <li>To create what you ask us to create: an Analytics account, property or web data stream, an empty Tag Manager container, or a purchase conversion in Google Ads.</li>
              <li>To put the matching IDs into your store, so your visits and orders are counted in your own Google accounts.</li>
              <li>To show you, in your store admin, which Google account is connected.</li>
            </ul>
            <p>
              We don&apos;t use it for anything else. We don&apos;t sell it, we don&apos;t use it for advertising or to judge creditworthiness, and we don&apos;t use it to develop or train AI models.
            </p>

            <h3>What we keep, and for how long</h3>
            <ul>
              <li><strong>Access to your Google account</strong>: only while you are choosing, for up to about an hour. It is stored encrypted during that time. We cancel it with Google and delete it when you finish or cancel. If you leave halfway, this happens automatically. We don&apos;t ask Google for lasting access, so we can&apos;t open your account later.</li>
              <li><strong>Your choices on connect.automazio.com</strong>: passed to your store and then deleted. Anything not collected is deleted within minutes, and the remaining technical record of the connection is deleted within about a day. Error logs, which can include an account ID, are deleted after a few days.</li>
              <li><strong>In your own store</strong>: the IDs you chose, their names, the email address of the Google account, and when it was connected and by which admin. These stay until you replace them or ask us to delete them.</li>
            </ul>

            <h3>Who we share it with</h3>
            <p>
              The result goes only to the store you connected from. Admins of that store who can manage its settings can see it. The measurement, container and conversion IDs appear in the code of your store&apos;s pages, because that is how Google&apos;s tags work. Our hosting and database providers store this data for us and may not use it for their own purposes. We don&apos;t give it to anyone else, unless the law requires it. Nobody at Automazio reads it, unless you ask us for help, it is needed for security, or the law requires it.
            </p>

            <h3>How to disconnect or delete it</h3>
            <ul>
              <li>Press <strong>Remove</strong> next to the service in your store&apos;s Connections page. Your store then stops using that ID.</li>
              <li>To have the saved account names and email address deleted too, email us at <a href="mailto:bakarwebservices@gmail.com">bakarwebservices@gmail.com</a>. We do this within 30 days.</li>
              <li>You can review or remove Automazio&apos;s access at any time in your <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer">Google Account</a>.</li>
              <li>Properties, containers and conversions created in your Google accounts belong to you. You can delete them in Google.</li>
            </ul>

            <h3>Limited Use</h3>
            <p>
              Automazio&apos;s use and transfer to any other app of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>, including the Limited Use requirements.
            </p>

            <h2>Cookies</h2>
            <p>
              Our site may use cookies through Google Analytics to understand site usage. You can disable cookies through your browser settings at any time; this may affect some site functionality.
            </p>

            <h2>Third-Party Services</h2>
            <p>We use the following third-party services, which have their own privacy policies:</p>
            <ul>
              <li><strong>Google Analytics</strong>: for site traffic analysis</li>
              <li><strong>Meta (Facebook)</strong>: if you arrive via a Facebook/Instagram ad, Meta's pixel may record that interaction per Meta's own privacy policy</li>
            </ul>

            <h2>Data Retention</h2>
            <p>
              We retain contact form submissions for as long as necessary to respond to your inquiry and maintain business records, or until you request deletion.
            </p>

            <h2>Your Rights</h2>
            <p>You may contact us at any time to:</p>
            <ul>
              <li>Request a copy of the information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information</li>
            </ul>
            <p>To make a request, email us at <a href="mailto:bakarwebservices@gmail.com">bakarwebservices@gmail.com</a>.</p>

            <h2>Data Security</h2>
            <p>
              We take reasonable measures to protect the information you submit to us. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2>Children's Privacy</h2>
            <p>
              Our services are intended for businesses and individuals aged 18 and older. We do not knowingly collect information from children under 18.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. The &quot;Last updated&quot; date at the top will reflect the most recent changes.
            </p>

            <h2>Contact Us</h2>
            <p className="mb-2">If you have questions about this privacy policy, contact us at:</p>
            <p className="mt-2 leading-relaxed">
              <strong>Email:</strong> <a href="mailto:bakarwebservices@gmail.com">bakarwebservices@gmail.com</a><br />
              <strong>Website:</strong> automazio.com
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
