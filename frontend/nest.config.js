/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizeCss: false, // 💥 Desactiva lightningcss
  },
};

export default nextConfig;
