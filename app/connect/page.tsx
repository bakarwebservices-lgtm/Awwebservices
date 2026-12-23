import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';
import JsonLd from '@/components/JsonLd';
import PageHead, { crumbSchema } from '@/components/PageHead';

const description =
  'Automazio store owners connect Google Analytics, Google Tag Manager and Google Ads to their own store with one Google sign-in. What it does, what each permission is for, and how to remove it.';

export const metadata: Metadata = {
  title: 'Connect Google to your Automazio store',
  description,
  alternates: { canonical: 'https://automazio.com/connect' },
  openGraph: {
    title: 'Connect Google to your Automazio store',
    description,
    url: 'https://automazio.com/connect',
    type: 'website',
    images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'Automazio' }],
  },
};

/** The home page of our Google sign-in app (Google Cloud project automazio-connect). Google's reviewers read it: keep it in step with what cloudflare/connect really does. */
export default function ConnectPage() {
  return (
    <>
      <JsonLd data={crumbSchema([{ name: 'Connect Google', path: '/connect' }])} />

      <PageHead
        crumbs={[{ name: 'Connect Google' }]}
        label="For Automazio store owners"
        title="Connect Google to your store, without the codes."
        lead="Automazio builds online stores. Each store has an admin where the owner can connect their own Google Analytics, Google Tag Manager and Google Ads by signing in with Google once."
        long
      />

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="prose">
            <h2>What it does</h2>
            <p>
              Normally a store owner has to open three Google products, find the right ID in each one and paste it into the store. With Automazio, the owner presses <strong>Connect Google</strong> in the store admin, signs in, and chooses which account to use. Automazio then puts the right IDs into that owner&apos;s store.
            </p>

            <h2>How it works</h2>
            <ul>
              <li>In the store admin, the owner opens Connections and presses Connect Google.</li>
              <li>Google asks the owner to sign in and allow access. Each permission can be left out.</li>
              <li>Automazio shows one short page for each service. The owner picks an existing account, asks us to create what is missing, or skips it.</li>
              <li>The IDs are saved in the owner&apos;s store, and Automazio&apos;s access to the Google account is cancelled.</li>
            </ul>

            <h2>What each Google permission is for</h2>
            <h3>Google Analytics</h3>
            <p>
              We show the owner their Analytics accounts and properties so they can pick one. If they ask us to, we create an account, a property or a web data stream for the store. We save the measurement ID, so the store&apos;s visits reach the owner&apos;s own Analytics.
            </p>
            <h3>Google Tag Manager</h3>
            <p>
              We show the owner their Tag Manager accounts and web containers so they can pick one, or we create a new, empty container for the store. We save the container ID. We don&apos;t read, change or publish the tags inside a container.
            </p>
            <h3>Google Ads</h3>
            <p>
              We show the owner their Google Ads accounts so they can pick one. We then use an existing purchase conversion, or create one for the store, and save its conversion ID and label so Google Ads can count the store&apos;s orders. We don&apos;t create or change campaigns, ads, budgets or billing.
            </p>
            <h3>Email address</h3>
            <p>We show which Google account was used, so the owner can see later which one is connected.</p>

            <h2>Your access stays yours</h2>
            <ul>
              <li>We only ask for access while you are connecting. Automazio cannot sign in to your Google account again later.</li>
              <li>We don&apos;t sell your Google data, use it for our own advertising, or use it to train AI models.</li>
              <li>To disconnect, press Remove next to the service in your store&apos;s Connections page. You can also review Automazio&apos;s access in your <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer">Google Account</a>.</li>
            </ul>
            <p>
              The full details are in our <Link href="/privacy-policy#google-user-data">Privacy Policy</Link>. Our <Link href="/terms-of-service">Terms of Service</Link> apply too.
            </p>

            <h2>Who can use it</h2>
            <p>
              Connect Google works from the admin of a store built by Automazio. If you have a question about it, email <a href="mailto:bakarwebservices@gmail.com">bakarwebservices@gmail.com</a>. If you don&apos;t have a store yet, see our <Link href="/services/e-commerce">online stores</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
