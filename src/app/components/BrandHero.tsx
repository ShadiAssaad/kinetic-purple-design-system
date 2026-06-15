import logoOnDark from "../../assets/logo/Kinetic-Purple-logo-04.svg?url";
import logoOnLight from "../../assets/logo/Kinetic-Purple-logo-03.svg?url";
import arrowGradient from "../../assets/arrows/Kinetic-Purple-Arrows-08.svg?url";
import { fonts } from "../../lib/kp-tokens";

export function BrandHero() {
  return (
    <section id="brand" className="mb-16">
      {/* Full-bleed hero */}
      <div
        className="relative w-full overflow-hidden flex flex-col justify-end"
        style={{
          background: "#000000",
          minHeight: 440,
        }}
      >
        {/* Momentum K gradient accent — bottom right */}
        <div
          className="absolute"
          style={{
            right: "-8%",
            bottom: "-12%",
            width: "62%",
            opacity: 0.9,
            backgroundImage: `url(${arrowGradient})`,
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "bottom right",
            aspectRatio: "618.69 / 313.92",
          }}
        />
        {/* Gradient scrim for legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.15) 100%)",
          }}
        />
        <div className="relative z-10 px-10 pb-12 pt-16">
          <p
            className="mb-5"
            style={{
              fontSize: 12,
              fontFamily: fonts.support,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#3BE2CA",
            }}
          >
            Kinetic Purple Design System — v1.0
          </p>
          <img
            src={logoOnDark}
            alt="Kinetic Purple"
            style={{ width: "100%", maxWidth: 640, height: "auto", display: "block" }}
          />
          <p
            className="mt-6 max-w-xl"
            style={{
              fontSize: 18,
              fontFamily: fonts.display,
              fontWeight: 900,
              lineHeight: 1.3,
              color: "#FFFFFF",
            }}
          >
            Guiding Data to Deeper Relationships.
          </p>
          <p
            className="mt-3 max-w-xl"
            style={{
              fontSize: 15,
              fontFamily: fonts.body,
              fontWeight: 400,
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.64)",
            }}
          >
            Every token, component, and pattern here exists to express
            Kinetic Purple's core idea — evolving relationships, together.
            Connect. Analyse. Empower. Expand.
          </p>
        </div>
      </div>

      {/* Light logo strip */}
      <div
        className="relative w-full overflow-hidden flex items-center px-10 py-8 border-b"
        style={{ borderColor: "rgba(0,0,0,0.10)", background: "#FFFFFF" }}
      >
        <img
          src={logoOnLight}
          alt="Kinetic Purple wordmark"
          style={{ width: "min(420px, 100%)", height: "auto" }}
        />
        <div
          className="ml-auto text-right"
          style={{
            fontSize: 12,
            fontFamily: fonts.support,
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#6E6680",
          }}
        >
          <div>Connect &middot; Analyse &middot; Empower &middot; Expand</div>
          <div style={{ color: "#7340FF" }}>Momentum K — relationship layers</div>
        </div>
      </div>
    </section>
  );
}
