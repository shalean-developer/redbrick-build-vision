import type { NextConfig } from "next";

const preview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1";
const dev = process.env.NODE_ENV !== "production";

/** Next.js adds small inline scripts to static pages, so script-src must allow inline. Nothing is loaded from other sites. */
const csp = [
  "default-src 'self'", `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`, "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:", "font-src 'self'", "connect-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
].join("; ");

/** Leaves the tests out, so the server can build without the test packages. `npm run typecheck` still covers them. */
const typescript = { tsconfigPath: "tsconfig.build.json" };

const nextConfig: NextConfig = preview
  ? { reactStrictMode: true, typescript, output: "export", basePath: process.env.NEXT_PUBLIC_BASE_PATH, trailingSlash: true, images: { unoptimized: true } }
  : {
      reactStrictMode: true, typescript,
      poweredByHeader: false,
      // The web server used to have a real folder called "projects" and still adds a slash to /projects.
      // If the app removed that slash the two would redirect for ever, so /projects/ is answered as it is. The rule below handles all other pages.
      skipTrailingSlashRedirect: true,
      // Shared Plesk hosting refuses to start many build workers.
      experimental: { cpus: 2, serverActions: { bodySizeLimit: "45mb" } },
      images: { formats: ["image/avif", "image/webp"], localPatterns: [{ pathname: "/_next/static/media/**" }, { pathname: "/brand/**" }] },

      /** Old and competing addresses lead permanently to their replacements. */
      async redirects() {
        return [
          { source: "/:path*", has: [{ type: "host", value: "www.teamedlick.co.za" }], destination: "https://teamedlick.co.za/:path*", permanent: true },
          { source: "/:path((?!projects/?$).+)/", destination: "/:path", permanent: true },
          { source: "/privacy", destination: "/privacy-policy", permanent: true },
          { source: "/terms", destination: "/terms-conditions", permanent: true },
          { source: "/quote", destination: "/contact", permanent: true },
          { source: "/request-a-quote", destination: "/contact", permanent: true },
          // Two photos of the same Sea Point roof once had a page each.
          { source: "/projects/flat-roof-bitumen-coating", destination: "/projects/torch-on-roof-membrane", permanent: true },
          { source: "/locations/johannesburg", destination: "/locations/cape-town", permanent: true },
          { source: "/services/:serviceSlug/johannesburg", destination: "/services/:serviceSlug", permanent: true },
          { source: "/services/:serviceSlug/cape-town", destination: "/services/:serviceSlug", permanent: true },
        ];
      },
      async headers() {
        return [
          { source: "/:path*", headers: [
            { key: "Content-Security-Policy", value: csp },
            { key: "Strict-Transport-Security", value: "max-age=31536000" },
            { key: "X-Frame-Options", value: "DENY" },
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ] },
          { source: "/admin/:path*", headers: [{ key: "Cache-Control", value: "private, no-store" }, { key: "X-Robots-Tag", value: "noindex, nofollow" }] },
        ];
      },
    };

export default nextConfig;
