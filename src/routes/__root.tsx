import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/sonner";
import { ORGANIZATION_LD, OG_IMAGE, WEBSITE_LD, jsonLd } from "@/lib/seo";

function ErrorFrame({
  code,
  title,
  body,
  children,
}: {
  code: string;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#001b2e] px-6 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse at 50% 30%, black 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, black 20%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[oklch(0.6_0.12_235)] opacity-25 blur-3xl"
      />
      <div className="relative w-full max-w-lg text-center">
        <a href="/" className="inline-block">
          <img src="/logo-white.png" alt="Aircraft Program" className="mx-auto h-9 w-auto" />
        </a>
        <div className="mt-10 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">
          {code}
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/65">{body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
        <p className="mt-10 text-xs text-white/40">
          Aircraft on the ground right now?{" "}
          <a
            href="/aog-request"
            className="font-semibold text-white/80 underline-offset-4 hover:underline"
          >
            Submit an AOG request
          </a>
        </p>
      </div>
    </div>
  );
}

const primaryBtn =
  "inline-flex items-center justify-center rounded-sm bg-white px-5 py-2.5 text-sm font-semibold text-[#001b2e] transition-colors hover:bg-white/90";
const ghostBtn =
  "inline-flex items-center justify-center rounded-sm border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10";

function NotFoundComponent() {
  return (
    <ErrorFrame
      code="Error 404"
      title="This page has left the ramp"
      body="The page you're looking for doesn't exist or has moved. Try one of these instead."
    >
      <Link to="/" className={primaryBtn}>
        Go home
      </Link>
      <Link to="/blog" className={ghostBtn}>
        Read the blog
      </Link>
      <Link to="/contact" className={ghostBtn}>
        Contact us
      </Link>
    </ErrorFrame>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <ErrorFrame
      code="Something went wrong"
      title="This page didn't load"
      body="Something went wrong on our end. You can try again, or head back home."
    >
      <button
        onClick={() => {
          router.invalidate();
          reset();
        }}
        className={primaryBtn}
      >
        Try again
      </button>
      <a href="/" className={ghostBtn}>
        Go home
      </a>
    </ErrorFrame>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#001b2e" },
      { name: "application-name", content: "Aircraft Program" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "Aircraft Program" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "msapplication-TileColor", content: "#001b2e" },
      { title: "Aircraft Program — AOG parts support for private and business aircraft" },
      {
        name: "description",
        content:
          "Aircraft Program helps aircraft owners and operators source hard-to-find parts quickly when downtime matters.",
      },
      { name: "author", content: "Aircraft Program" },
      {
        property: "og:title",
        content: "Aircraft Program — AOG parts support for aircraft operators",
      },
      {
        property: "og:description",
        content:
          "Retained AOG support for private and business aircraft, with smart aircraft profiles, sourcing triage and operational updates.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Aircraft Program" },
      { property: "og:locale", content: "en_GB" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:title", content: "Aircraft Program" },
      {
        name: "twitter:description",
        content: "AOG parts support for aircraft owners and operators when downtime matters.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", sizes: "192x192", href: "/icons/icon-192.png" },
      { rel: "apple-touch-icon", sizes: "512x512", href: "/icons/icon-512.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd([ORGANIZATION_LD, WEBSITE_LD])}
        />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-ZW3MNRX6B2" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-ZW3MNRX6B2');
            `,
          }}
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-sm bg-[#001b2e] px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const registerServiceWorker = () => {
      navigator.serviceWorker.register("/sw.js").catch((error) => {
        console.warn("Aircraft Program service worker registration failed", error);
      });
    };

    if (document.readyState === "complete") {
      registerServiceWorker();
      return;
    }

    window.addEventListener("load", registerServiceWorker);
    return () => window.removeEventListener("load", registerServiceWorker);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Toaster />
    </QueryClientProvider>
  );
}
