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

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-gradient-ice">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Off the trail</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This path doesn't lead anywhere on the mountain. Let's get you back to base camp.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:glow-ice"
          >
            Return home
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
    // Error logging placeholder
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. Try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:glow-ice"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent/10"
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
      { title: "Explore Manali — Discover the Magic of the Himalayas" },
      {
        name: "description",
        content:
          "Plan your perfect Himalayan adventure. Cinematic guides to Manali's destinations, hotels, restaurants and hidden trails.",
      },
      { name: "author", content: "Explore Manali" },
      { name: "theme-color", content: "#0b1220" },
      { property: "og:title", content: "Explore Manali — Discover the Magic of the Himalayas" },
      {
        property: "og:description",
        content: "Plan your perfect Himalayan adventure. Cinematic guides to Manali's destinations, hotels, restaurants and hidden trails.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@ExploreManali" },
      { name: "twitter:title", content: "Explore Manali — Discover the Magic of the Himalayas" },
      { name: "twitter:description", content: "Plan your perfect Himalayan adventure. Cinematic guides to Manali's destinations, hotels, restaurants and hidden trails." },
      { property: "og:image", content: "/og-image.avif" },
      { name: "twitter:image", content: "/og-image.avif" },
    ],
    links: [
      // Critical stylesheet - render blocking is acceptable for above-the-fold styles
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      // DNS prefetch for third-party origins (lightweight hint)
      { rel: "dns-prefetch", href: "//fonts.googleapis.com" },
      { rel: "dns-prefetch", href: "//fonts.gstatic.com" },
      { rel: "dns-prefetch", href: "//unpkg.com" },
      // Preconnect for critical fonts (establishes early connection)
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      // Preload only ONE critical font weight (LCP text)
      {
        rel: "preload",
        as: "font",
        href: "https://fonts.gstatic.com/s/poppins/v21/pxiByp8kv8JHgFVrLDz8Z1xlFd2JQEl8qw.woff2",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      // Critical image preload (LCP)
      {
        rel: "preload",
        as: "image",
        href: "/hero-mountains.avif",
        imageSrcSet: "/hero-mountains.avif",
        imageSizes: "100vw",
      },
      // Font stylesheet with display=swap for FOIT prevention
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800;900&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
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

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
