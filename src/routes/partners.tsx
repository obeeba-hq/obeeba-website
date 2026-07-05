import { createFileRoute, Link } from "@tanstack/react-router";
import workshop from "../assets/partners-workshop.jpg";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Partners — obeeba" },
      {
        name: "description",
        content:
          "obeeba works with 15 furniture manufacturers under LOI to bring their catalogs directly into consumers' rooms.",
      },
      { property: "og:title", content: "obeeba Partners" },
      {
        property: "og:description",
        content:
          "15 LOIs signed. A new distribution channel for makers — direct into the customer's room.",
      },
    ],
  }),
  component: Partners,
});

function Partners() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">Partners</p>
            <h1 className="mt-3 font-display text-5xl font-semibold leading-tight md:text-6xl">
              A new front door for furniture makers.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              obeeba plugs your catalog into millions of real rooms. No storefront
              buildout, no ad spend — your inventory shows up inside the customer's
              own space, ready to buy.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:vendors@obeeba.com?subject=obeeba%20partnership"
                className="inline-flex items-center rounded-full bg-brand px-6 py-3 font-semibold text-brand-foreground hover:opacity-90"
              >
                Become a partner
              </a>
              <Link
                to="/demo"
                className="inline-flex items-center rounded-full border border-ink/20 px-6 py-3 font-semibold hover:bg-cream"
              >
                See a demo
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl">
            <img
              src={workshop}
              alt="A furniture workshop with wooden chairs and fabric swatches"
              width={1600}
              height={1000}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-background md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-1">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">Traction</p>
              <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
                15 LOIs, and counting.
              </h2>
            </div>
            <p className="text-lg text-background/70 md:col-span-2">
              We've signed Letters of Intent with 15 furniture manufacturers spanning
              sofas, casegoods, lighting, and rugs — the coalition that will power
              the first version of the obeeba marketplace.
            </p>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={i}
                className="grid h-24 place-items-center rounded-2xl border border-background/15 bg-background/5 font-display text-sm text-background/60"
              >
                Partner {String(i + 1).padStart(2, "0")}
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-background/50">
            Partner names disclosed under NDA — available on request.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="font-display text-4xl font-semibold md:text-5xl">
          Ship your catalog into the customer's room.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          If you make furniture and want a direct pipeline to the moment a
          customer is designing their space, we should talk.
        </p>
        <div className="mt-8">
          <a
            href="mailto:vendors@obeeba.com?subject=obeeba%20partnership"
            className="inline-flex items-center rounded-full bg-brand px-7 py-3.5 font-semibold text-brand-foreground hover:opacity-90"
          >
            Email vendor partnerships
          </a>
        </div>
      </section>
    </>
  );
}
