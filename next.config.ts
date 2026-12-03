import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Landing page estática do Instituto (Google Meu Negócio): public/lp/index.html
  async rewrites() {
    return [{ source: "/lp", destination: "/lp/index.html" }];
  },
  async redirects() {
    return [
      {
        source: "/en/blog",
        destination: "/en",
        permanent: false,
      },
      {
        source: "/blog/minoxidil-funciona",
        destination: "/blog/minoxidil-para-queda-de-cabelo",
        permanent: true,
      },
      {
        source: "/blog/preco-transplante-capilar",
        destination: "/blog/quanto-custa-transplante-capilar",
        permanent: true,
      },
      {
        source: "/blog/resultado-transplante-capilar",
        destination: "/blog/resultado-transplante-capilar-linha-do-tempo",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
