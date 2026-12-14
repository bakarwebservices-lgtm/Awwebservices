'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

/**
 * Crash guard. Without it, one script error anywhere replaces the whole document with Next's blank
 * "Application error" screen (Google stored some pages that way in Dec 2026).
 *
 * - Plain <Guard>: for extras (chat, sticky button, animations). On a crash they just disappear.
 * - <Guard keep="selector">: for real content. The HTML the server sent is remembered, and on a crash it is
 *   put back as a static copy, so the text and links stay readable. If the visitor had already moved to
 *   another page, that copy is the wrong page, so `fallback` is shown instead.
 */
interface Props { name: string; keep?: string; fallback?: React.ReactNode; children: React.ReactNode }

export default function Guard(props: Props) {
  return <Boundary {...props} path={usePathname()} />;
}

/** Next signals redirects and 404s by throwing; those must pass through. */
const isNextSignal = (e: unknown) => {
  const d = (e as { digest?: unknown } | null)?.digest;
  return typeof d === 'string' && d.startsWith('NEXT_');
};

class Boundary extends React.Component<Props & { path: string | null }, { error: unknown; failed: boolean }> {
  state = { error: null as unknown, failed: false };
  private firstPath = this.props.path;
  private html = typeof document !== 'undefined' && this.props.keep
    ? document.querySelector(this.props.keep)?.outerHTML ?? ''
    : '';

  static getDerivedStateFromError(error: unknown) {
    return { error, failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error(`[${this.props.name}] stopped:`, error);
    // Text waiting for its reveal animation is hidden only while <html> has the "js" class.
    if (this.props.keep || this.props.name === 'Motion') document.documentElement.classList.remove('js');
  }

  componentDidUpdate(prev: { path: string | null }) {
    if (this.state.failed && prev.path !== this.props.path) this.setState({ error: null, failed: false });
  }

  render() {
    if (!this.state.failed) return this.props.children;
    if (isNextSignal(this.state.error)) throw this.state.error;
    const sameUrl = this.props.path === this.firstPath || this.props.name !== 'Page';
    if (this.html && sameUrl) return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: this.html }} />;
    return this.props.fallback ?? null;
  }
}
