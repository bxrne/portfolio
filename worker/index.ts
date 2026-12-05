export interface Env {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
}

const SITE_ORIGIN = "https://bxrne.com";

const securityHeaders: Record<string, string> = {
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self'",
    "connect-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "upgrade-insecure-requests",
    "block-all-mixed-content",
  ].join("; "),
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-DNS-Prefetch-Control": "off",
  "X-Permitted-Cross-Domain-Policies": "none",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Origin-Agent-Cluster": "?1",
};

const pathRedirects: Array<[RegExp, (match: RegExpMatchArray) => string]> = [
  [/^\/blog\/(.*?)\.md$/, (m) => `/writing/${m[1]}.md`],
  [/^\/blog\.md$/, () => `/writing.md`],
  [/^\/blog\/(.*)$/, (m) => `/writing/${m[1]}`],
  [/^\/blog\/?$/, () => `/writing`],
  [/^\/reading-list\/(.*?)\.md$/, (m) => `/reading/${m[1]}.md`],
  [/^\/reading-list\/(.*)$/, (m) => `/reading/${m[1]}`],
  [/^\/reading-list\.md$/, () => `/reading.md`],
  [/^\/reading-list\/?$/, () => `/reading`],
  [/^\/sitemap\.xml$/, () => `/sitemap-index.xml`],
];

function redirect(location: string, status = 301): Response {
  return new Response(null, {
    status,
    headers: {
      Location: location,
      "Cache-Control": "public, max-age=3600",
      ...securityHeaders,
    },
  });
}

function normalizePath(pathname: string): string {
  return pathname.replace(/\/+/g, "/");
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const hostname = url.hostname.toLowerCase();

    if (hostname === "www.bxrne.com" || hostname === "www.www.bxrne.com") {
      const target = new URL(url.pathname + url.search, SITE_ORIGIN);
      return redirect(target.toString());
    }

    const pathname = normalizePath(url.pathname);

    for (const [pattern, target] of pathRedirects) {
      const match = pathname.match(pattern);
      if (match) {
        const location = target(match) + url.search;
        return redirect(new URL(location, SITE_ORIGIN).toString());
      }
    }

    const upstream = await env.ASSETS.fetch(request);

    const existingVary = upstream.headers.get("Vary") ?? "";
    const tokens = new Set(
      existingVary
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean),
    );
    tokens.add("accept");
    tokens.add("accept-encoding");

    const headers = new Headers(upstream.headers);
    headers.set("Vary", Array.from(tokens).join(", "));

    for (const [name, value] of Object.entries(securityHeaders)) {
      headers.set(name, value);
    }

    if (pathname.startsWith("/_astro/")) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
      headers.set("CDN-Cache-Control", "public, max-age=31536000, immutable");
    } else {
      headers.set("Cache-Control", "no-store");
      headers.set("CDN-Cache-Control", "no-store");
      headers.set("Cloudflare-CDN-Cache-Control", "no-store");
    }

    return new Response(upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers,
    });
  },
};
