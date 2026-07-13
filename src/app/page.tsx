import { Catalog } from "@/components/catalog";
import { ArrowIcon } from "@/components/icons";
import { tracks } from "@/lib/tracks";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Beats Brewery home">Beats Brewery</a>
        <nav aria-label="Primary navigation">
          <a href="#catalog">Catalog</a>
          <a href="#licensing">Licensing</a>
        </nav>
        <a className="header-cta" href="#catalog">Browse the catalog</a>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy">
            <h1>Music with character.<br />Rights without guesswork.</h1>
            <p>
              Premium original tracks for creators who care about sound and clarity.
              Straightforward licensing. Real support.
            </p>
            <div className="hero-actions">
              <a className="button button--gold" href="#catalog">Browse the catalog <ArrowIcon /></a>
              <a className="button button--quiet" href="#licensing">How licensing works</a>
            </div>
          </div>
          <div className="record-visual" aria-hidden="true">
            <div className="record-visual__disc">
              <span className="record-visual__label">BB</span>
            </div>
            <div className="hero-waveform">
              {Array.from({ length: 41 }, (_, index) => (
                <i key={index} style={{ height: `${12 + ((index * 23) % 78)}%` }} />
              ))}
            </div>
          </div>
        </section>

        <Catalog tracks={tracks} />

        <section className="licensing" id="licensing" aria-labelledby="licensing-title">
          <div className="licensing-heading">
            <p className="section-index">02 / The terms</p>
            <h2 id="licensing-title">Lease vs. exclusive</h2>
            <p>Two clear ways to put the right track behind your work.</p>
          </div>
          <div className="license-options">
            <article>
              <span className="license-number">01</span>
              <div>
                <h3>Lease</h3>
                <p>
                  A lower-cost, non-exclusive license. You can release your project,
                  and the same track may be licensed to other creators under the selected terms.
                </p>
              </div>
            </article>
            <article>
              <span className="license-number">02</span>
              <div>
                <h3>Exclusive</h3>
                <p>
                  Secure the track for exclusive future use. It leaves the storefront after sale;
                  prior valid leases generally remain in force unless the final agreement says otherwise.
                </p>
              </div>
            </article>
          </div>
          <aside className="license-note">
            <strong>Built for clear fulfillment.</strong>
            <p>Real checkout will be server-enforced, webhook-driven, and paired with a snapshot of the exact license accepted at purchase.</p>
          </aside>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#top">Beats Brewery</a>
        <p>Original music. Clear rights. Built for creators.</p>
        <p className="footer-status">Foundation preview · Payments and downloads are not active yet.</p>
      </footer>
    </>
  );
}
