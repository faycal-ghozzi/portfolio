/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/CV_Faycal_GHOZZI.pdf",
        destination: "/CV_Faycal_GHOZZI_EN.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
