import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: false },
      { source: "/search.html", destination: "/search", permanent: false },
      { source: "/detail.html", destination: "/detail", permanent: false },
      { source: "/auth.html", destination: "/auth", permanent: false },
      { source: "/login.html", destination: "/auth?mode=login", permanent: false },
      { source: "/signup.html", destination: "/auth?mode=signup", permanent: false },
      { source: "/reset-password.html", destination: "/reset-password", permanent: false },
      { source: "/library.html", destination: "/library", permanent: false },
      { source: "/social.html", destination: "/social", permanent: false }
    ];
  },
};
export default nextConfig;
