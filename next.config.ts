import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Landing page estática do Instituto (Google Meu Negócio): public/lp/index.html
  async rewrites() {
    return [
      { source: "/lp", destination: "/lp/index.html" },
      // Landing do transplante sem raspar (Google Ads): public/lp/sem-raspar/index.html
      { source: "/semraspar", destination: "/lp/sem-raspar/index.html" },
      // Frauches Fellow (curso observacional para médicos): public/fellow/index.html
      { source: "/fellow", destination: "/fellow/index.html" },
      // Guia gratuito (funil de anúncios): public/manual/
      { source: "/manual", destination: "/manual/index.html" },
      { source: "/manual/obrigado", destination: "/manual/obrigado.html" },
    ];
  },
  async redirects() {
    return [
      { source: "/lp/sem-raspar", destination: "/semraspar", permanent: true },
      { source: "/sem-raspar", destination: "/semraspar", permanent: true },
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
