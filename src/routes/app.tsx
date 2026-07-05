import { createFileRoute } from "@tanstack/react-router";
import appPhone from "../assets/app-phone.jpg";

const TESTFLIGHT = "https://testflight.apple.com/join/yzxSMST4";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "The obeeba App — 3D room scanning, AI design, real furniture" },
      {
        name: "description",
        content:
          "Scan your room in 3D, edit it freely, and let generative AI design it — with real, shoppable furniture from partner manufacturers.",
      },
      { property: "og:title", content: "The obeeba App" },
      {
        property: "og:description",
        content:
          "Now in TestFlight beta. Scan, design, shop — all in one iOS app.",
      },
    ],
  }),
  component: AppPage,
});

function AppPage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            The obeeba app
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold leading-tight md:text-6xl">
            A 3D room scanner, design studio, and furniture store — in your pocket.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Available now on TestFlight. Bring your iPhone, we'll bring the rest.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={TESTFLIGHT}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full bg-brand px-6 py-3 font-semibold text-brand-foreground hover:opacity-90"
            >
              Join the TestFlight
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl bg-cream">
          <img
            src={appPhone}
            alt="obeeba app on iPhone"
            width={1200}
            height={1400}
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-4xl font-semibold md:text-5xl">
            What's inside.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                t: "Instant 3D capture",
                d: "Walk around your room with your phone. obeeba builds a dimensionally accurate 3D model in under a minute — no gear, no measuring tape.",
              },
              {
                t: "Free-form editing",
                d: "Drag walls, swap floors, and move furniture as if you were rearranging the real thing. Undo is your best friend.",
              },
              {
                t: "Generative design",
                d: "Ask for 'cozy Scandinavian, budget under $3k' — obeeba proposes complete room designs using in-stock inventory.",
              },
              {
                t: "Buy what you see",
                d: "Every visible object is a real SKU from a partner manufacturer, priced and ready to ship.",
              },
            ].map((f) => (
              <div key={f.t} className="rounded-3xl border border-border/60 bg-background p-8">
                <h3 className="font-display text-2xl font-semibold">{f.t}</h3>
                <p className="mt-3 text-muted-foreground">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
