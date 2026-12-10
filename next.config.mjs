/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Canonical host is the bare domain https://hamzabhulla.cv.
    // Both the old Vercel production host and the www host redirect
    // here permanently (308), preserving path and query. The bare host
    // itself is never redirected, so this cannot loop.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "^hamzabhulla\\.vercel\\.app$" }],
        destination: "https://hamzabhulla.cv/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "^www\\.hamzabhulla\\.cv$" }],
        destination: "https://hamzabhulla.cv/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    // No Content-Security-Policy here: the CSP is set per request by
    // proxy.ts with a fresh nonce (script-src has no 'unsafe-inline',
    // which capped the securityheaders.com grade at A). A CSP set here
    // AND by the proxy would both be enforced, and this static one would
    // keep 'unsafe-inline' effective. The other four headers are static
    // and stay here. 'frame-ancestors none' matches X-Frame-Options: DENY.
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
    ];

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
