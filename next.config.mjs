/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Solo WebP. AVIF codifica otra variante y sube CPU y RAM del optimizador.
    formats: ["image/webp"],
    // Las fuentes quedan en ~2000px. Sin 3840 el srcset no pide un bitmap enorme.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    // El default es 60s: cada visita vuelve a decodificar la misma foto.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "elabogadojudio.com" },
    ],
  },
};

export default nextConfig;
