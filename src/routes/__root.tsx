import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import wordmark from "../assets/obeeba-wordmark.png";
import markIcon from "../assets/obeeba-mark.png";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-semibold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          That room doesn't exist yet. Head back and start fresh.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. Try again or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "obeeba — Design the room. Buy the room." },
      {
        name: "description",
        content:
          "obeeba turns your phone into a 3D room scanner. Edit, remix with AI, and buy every piece — direct from real furniture manufacturers.",
      },
      { name: "author", content: "obeeba" },
      { property: "og:title", content: "obeeba — Design the room. Buy the room." },
      {
        property: "og:description",
        content:
          "Scan your room in 3D, redesign it with AI, and shop real furniture from partner manufacturers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "obeeba — Design the room. Buy the room." },
      { name: "description", content: "obeeba reimagines your space with AI-powered room design and shoppable furniture." },
      { property: "og:description", content: "obeeba reimagines your space with AI-powered room design and shoppable furniture." },
      { name: "twitter:description", content: "obeeba reimagines your space with AI-powered room design and shoppable furniture." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/6e44cb17-353f-41ed-aab2-2176f48ec933/id-preview-19da02c6--8583cc4d-1ddf-4a5d-bf15-976261f35396.lovable.app-1782922147545.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/6e44cb17-353f-41ed-aab2-2176f48ec933/id-preview-19da02c6--8583cc4d-1ddf-4a5d-bf15-976261f35396.lovable.app-1782922147545.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2" aria-label="obeeba home">
          <img src={wordmark} alt="obeeba" className="h-15 w-auto md:h-15" />
        </Link>
        <nav className="hidden items-center gap-8 text-base font-medium md:flex">
          <Link to="/app" className="hover:text-brand" activeProps={{ className: "text-brand" }}>
            The app
          </Link>
          <Link to="/partners" className="hover:text-brand" activeProps={{ className: "text-brand" }}>
            Partners
          </Link>
          <Link to="/about" className="hover:text-brand" activeProps={{ className: "text-brand" }}>
            About
          </Link>
        </nav>
        <Link
          to="/demo"
          className="inline-flex items-center rounded-full bg-brand px-4 py-2 text-base font-semibold text-brand-foreground transition-opacity hover:opacity-90"
        >
          Request a demo
        </Link>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-cream">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:grid-cols-3">
        <div>
          <img src={markIcon} alt="obeeba" className="h-50 w-auto" />
        </div>
        <div className="text-sm">
          <div className="mb-3 font-semibold">Explore</div>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/app" className="hover:text-brand">The app</Link></li>
            <li><Link to="/partners" className="hover:text-brand">Partners</Link></li>
            <li><Link to="/about" className="hover:text-brand">About</Link></li>
            <li><Link to="/demo" className="hover:text-brand">Request a demo</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="mb-3 font-semibold">Get in touch</div>
          <ul className="space-y-2 text-muted-foreground">
            <li>
              <a href="mailto:contact@obeeba.com" className="hover:text-brand">
                Customer Support
                <span className="block">contact@obeeba.com</span>
              </a>
            </li>
            <li>
              <a href="mailto:vendors@obeeba.com" className="hover:text-brand">
                Vendor Partnerships
                <span className="block">vendors@obeeba.com</span>
              </a>
            </li>
            <li>
              <a href="mailto:press@obeeba.com" className="hover:text-brand">
                Media / Other Inquiries
                <span className="block">press@obeeba.com</span>
              </a>
            </li>
            <li>
              <a
                href="https://testflight.apple.com/join/yzxSMST4"
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand"
              >
                Try on TestFlight →
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} obeeba. All rights reserved.
      </div>
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
