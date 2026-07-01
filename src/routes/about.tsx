import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Obeeba" },
      {
        name: "description",
        content:
          "Obeeba connects consumers directly with furniture manufacturers through 3D room scanning and generative AI design.",
      },
      { property: "og:title", content: "About Obeeba" },
      {
        property: "og:description",
        content:
          "The story behind Obeeba — a direct line between rooms and the people who make what fills them.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 py-20 md:py-28">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">About Obeeba</p>
        <h1 className="mt-3 font-display text-5xl font-semibold leading-tight md:text-6xl">
          Furniture shopping is broken. We're fixing the middle.
        </h1>
        <p className="mt-6 text-xl text-muted-foreground">
          Every room is different. Every catalog is the same. Obeeba puts your
          actual space between the design and the purchase — so what you see is
          what you get.
        </p>
      </section>

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold">Our mission</h2>
            <p className="mt-4 text-muted-foreground">
              To be the direct line between the people who live in rooms and the
              people who build what goes in them — cutting out the guesswork,
              the returns, and the endless scrolling.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">How we do it</h2>
            <p className="mt-4 text-muted-foreground">
              A phone-native 3D scanner, a generative design engine trained on
              real product catalogs, and partnerships with the manufacturers who
              actually build the furniture.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="font-display text-4xl font-semibold md:text-5xl">
          Come build the future of home with us.
        </h2>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            to="/demo"
            className="inline-flex items-center rounded-full bg-brand px-6 py-3 font-semibold text-brand-foreground hover:opacity-90"
          >
            Request a demo
          </Link>
          <a
            href="mailto:irene.tang@obeeba.com"
            className="inline-flex items-center rounded-full border border-ink/20 px-6 py-3 font-semibold hover:bg-cream"
          >
            Say hello
          </a>
        </div>
      </section>
    </>
  );
}
