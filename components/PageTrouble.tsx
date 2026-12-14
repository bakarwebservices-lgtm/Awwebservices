/** Shown in place of a page's content when it crashed and there is no saved copy to show. */
export default function PageTrouble() {
  return (
    <section className="notfound">
      <div className="wrap">
        <span className="label">Something broke</span>
        <h1 className="h1" style={{ marginTop: 24, maxWidth: '14ch' }}>This page didn&rsquo;t load properly.</h1>
        <p className="lead" style={{ marginTop: 24 }}>Reload it. If it keeps happening, message us and we&rsquo;ll help you directly.</p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 36 }}>
          <a href="" className="btn">Reload the page</a>
          <a href="/" className="btn btn--line">Back to home</a>
        </div>
      </div>
    </section>
  );
}
