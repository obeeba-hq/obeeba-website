import { createFileRoute, Link } from "@tanstack/react-router";
import heroRoom from "../assets/hero-room.jpg";
import appPhone from "../assets/app-phone.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const TESTFLIGHT = "https://testflight.apple.com/join/yzxSMST4";

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="aurora" />
        <div aria-hidden className="pointer-events-none absolute inset-0 grid-fade" />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="grid items-center gap-14 md:grid-cols-2">
            <div>
              <span className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                </span>
                Now on TestFlight
                <span aria-hidden className="absolute inset-0 marquee-shimmer opacity-70" />
              </span>
              <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
                Design the room.<br />
                <span className="text-shine">Buy the room.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg text-muted-foreground">
                obeeba is the line between you and the people who make your furniture.
                Scan your space in 3D from your phone, redesign it with AI, and shop
                every piece — real, buyable, straight from the manufacturer.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={TESTFLIGHT}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex items-center overflow-hidden rounded-full bg-brand px-6 py-3 text-base font-semibold text-brand-foreground shadow-[0_10px_40px_-10px_rgba(227,83,54,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_50px_-10px_rgba(227,83,54,0.8)]"
                >
                  <span className="relative z-10">Try on TestFlight</span>
                  <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </a>
                <Link
                  to="/demo"
                  className="inline-flex items-center rounded-full border border-ink/20 bg-background/60 px-6 py-3 text-base font-semibold text-foreground backdrop-blur transition-colors hover:bg-cream"
                >
                  Request a demo
                </Link>
              </div>
              <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 text-sm">
                <div>
                  <dt className="text-muted-foreground">Partner LOIs</dt>
                  <dd className="font-display text-2xl font-semibold">15</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Live on</dt>
                  <dd className="font-display text-2xl font-semibold">iOS</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Stage</dt>
                  <dd className="font-display text-2xl font-semibold">Beta</dd>
                </div>
              </dl>
            </div>
            <div className="relative">
              <div className="glow-ring overflow-hidden rounded-3xl border border-border/60 shadow-2xl">
                <img
                  src={heroRoom}
                  alt="A warm living room being scanned into a 3D model by obeeba"
                  width={1600}
                  height={1200}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="float-slow absolute -bottom-6 -left-6 hidden rounded-2xl border border-border/60 bg-background/80 p-4 shadow-xl backdrop-blur md:block">
                <div className="text-xs font-semibold uppercase tracking-wide text-brand">
                  Scanning
                </div>
                <div className="mt-1 font-display text-lg">Living room · 24 m²</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">How it works</p>
            <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
              From an empty room to a checkout cart — in one app.
            </h2>
          </div>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                n: "01",
                t: "Scan your room",
                d: "Point your phone. obeeba builds an accurate 3D model of your space in under a minute.",
              },
              {
                n: "02",
                t: "Edit & generate",
                d: "Move walls, swap styles, or let generative AI propose designs tuned to your taste and budget.",
              },
              {
                n: "03",
                t: "Buy the pieces",
                d: "Every chair, lamp, and rug on screen is a real product from a partner manufacturer. Tap to buy.",
              },
            ].map((s) => (
              <li
                key={s.n}
                className="rounded-3xl border border-border/60 bg-background p-8 transition-shadow hover:shadow-lg"
              >
                <div className="font-display text-sm text-brand">{s.n}</div>
                <h3 className="mt-2 font-display text-2xl font-semibold">{s.t}</h3>
                <p className="mt-3 text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* APP */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <div className="overflow-hidden rounded-3xl bg-cream">
              <img
                src={appPhone}
                alt="The obeeba iOS app showing a 3D model of a room being edited"
                width={1200}
                height={1400}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">The app</p>
            <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
              Your room, your canvas.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              obeeba isn't a mood board — it's your actual room, rendered in 3D,
              furnished with real inventory you can order today.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "LiDAR-quality room capture from any recent iPhone",
                "Free-form editing: move, resize, restyle every object",
                "Generative design suggestions in your color and budget lane",
                "Every item priced, in stock, and shippable",
              ].map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-1 grid h-6 w-6 flex-none place-items-center rounded-full bg-brand/15 text-brand">
                    ✓
                  </span>
                  <span className="text-foreground">{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={TESTFLIGHT}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full bg-brand px-6 py-3 text-base font-semibold text-brand-foreground hover:opacity-90"
              >
                Get the TestFlight build
              </a>
              <Link
                to="/app"
                className="inline-flex items-center rounded-full border border-ink/20 px-6 py-3 text-base font-semibold hover:bg-cream"
              >
                Tour the app →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRACTION */}
      <section className="border-y border-border/60 bg-ink text-background">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="grid gap-10 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">Where we are</p>
              <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
                Early, but moving fast.
              </h2>
            </div>
            <p className="text-lg text-background/70">
              We're building the first real-world checkout for interior design —
              starting with a coalition of makers ready to ship.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { k: "15", l: "Letters of Intent from partner furniture manufacturers" },
              { k: "iOS", l: "TestFlight beta live and open for testers" },
              { k: "Q2", l: "Design partner cohort — join the first 50 households" },
            ].map((s) => (
              <div key={s.l} className="rounded-3xl border border-background/15 bg-background/5 p-8">
                <div className="font-display text-5xl font-semibold text-brand">{s.k}</div>
                <p className="mt-3 text-background/80">{s.l}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              to="/partners"
              className="inline-flex items-center rounded-full bg-brand px-6 py-3 text-base font-semibold text-brand-foreground hover:opacity-90"
            >
              See our partners →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-display text-4xl font-semibold md:text-6xl">
            Want to see it in your room?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
            Sign up for a guided demo. We'll walk you through the app, scan a
            room with you, and show a design generated in seconds.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              to="/demo"
              className="inline-flex items-center rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-brand-foreground hover:opacity-90"
            >
              Request a demo
            </Link>
            <a
              href={TESTFLIGHT}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-ink/20 px-7 py-3.5 text-base font-semibold hover:bg-cream"
            >
              Try it now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
