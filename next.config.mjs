const nextConfig = {
  output: "export",
  ...(process.env.SEO_BUILD ? { distDir: ".next-seo" } : {}),
  images: { unoptimized: true },
};
export default nextConfig;
