import LogoMark from "@/components/LogoMark";

/**
 * Opening animation: the logo writes itself, then the curtain lifts.
 *
 * Pure CSS (see "Preloader" in globals.css) and part of the server HTML, so it
 * is there from the first paint and always finishes, even without JavaScript.
 * Plays once per browser tab: `src/instrumentation-client.js` skips it after
 * that. Visitors who prefer reduced motion never see it.
 */
export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-accent" />

      <div className="preloader-panel">
        <div className="preloader-glow" />

        <div className="preloader-content">
          <div className="preloader-logo">
            <LogoMark className="preloader-outline" />
            <LogoMark className="preloader-ink" />
            <span className="preloader-pen" />
          </div>

          <span className="preloader-line" />

          <p className="preloader-tagline">Graphic &amp; UX/UI Designer</p>
        </div>
      </div>
    </div>
  );
}
