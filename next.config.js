/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "truuxxyaaqwgrhgcnjqi.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  async redirects() {
    return [
      // La guía combinada Z3/Z4 pasó a ser solo de la Z4 (la Z3 tiene su propia guía).
      { source: "/guias/bmw-z3-z4", destination: "/guias/bmw-z4", permanent: true },
    ];
  },
};

module.exports = nextConfig;
