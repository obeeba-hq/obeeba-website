import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { requestDemo } from "../lib/demo.functions";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Request a demo — Obeeba" },
      {
        name: "description",
        content:
          "Book a guided demo of the Obeeba app. We'll scan a room with you and generate a design in seconds.",
      },
      { property: "og:title", content: "Request an Obeeba demo" },
      {
        property: "og:description",
        content:
          "See Obeeba in your room. Book a 20-minute walkthrough with the team.",
      },
    ],
  }),
  component: Demo,
});

function Demo() {
  const submit = useServerFn(requestDemo);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    setStatus("sending");
    try {
      await submit({ data });
      // mailto fallback so the lead lands directly in Irene's inbox too
      const subject = encodeURIComponent(`Obeeba demo request — ${data.name}`);
      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\nRole: ${data.role || "—"}\n\n${data.message || ""}`,
      );
      window.open(`mailto:irene.tang@obeeba.com?subject=${subject}&body=${body}`, "_blank");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">Request a demo</p>
      <h1 className="mt-3 font-display text-5xl font-semibold leading-tight md:text-6xl">
        See Obeeba in your room.
      </h1>
      <p className="mt-5 text-lg text-muted-foreground">
        A 20-minute walkthrough with the team. We'll scan a real room, generate a
        design, and answer anything about the roadmap.
      </p>

      <form onSubmit={onSubmit} className="mt-10 space-y-5 rounded-3xl border border-border/60 bg-cream p-8">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold">Name</span>
            <input
              name="name"
              required
              maxLength={100}
              className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:border-brand"
              placeholder="Jane Doe"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Email</span>
            <input
              name="email"
              type="email"
              required
              maxLength={255}
              className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:border-brand"
              placeholder="jane@example.com"
            />
          </label>
        </div>
        <label className="block">
          <span className="text-sm font-semibold">Role or company (optional)</span>
          <input
            name="role"
            maxLength={100}
            className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:border-brand"
            placeholder="Homeowner, designer, manufacturer…"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">What are you hoping to see? (optional)</span>
          <textarea
            name="message"
            maxLength={1000}
            rows={4}
            className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:border-brand"
            placeholder="A quick note helps us tailor the demo."
          />
        </label>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center rounded-full bg-brand px-6 py-3 font-semibold text-brand-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Request demo"}
          </button>
          {status === "sent" && (
            <span className="text-sm font-medium text-brand">
              Thanks — we'll be in touch. Your email app just opened as a backup.
            </span>
          )}
          {status === "error" && (
            <span className="text-sm font-medium text-destructive">{error}</span>
          )}
        </div>
      </form>

      <p className="mt-6 text-sm text-muted-foreground">
        Prefer email? Write to{" "}
        <a href="mailto:irene.tang@obeeba.com" className="text-brand underline">
          irene.tang@obeeba.com
        </a>
        .
      </p>
    </section>
  );
}
