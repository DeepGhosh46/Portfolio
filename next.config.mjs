/** @type {import('next').NextConfig} */
const nextConfig = {
  // Drei <Html> creates a separate ReactDOM root per overlay; React 19 StrictMode's
  // synchronous effect replay unmounts those roots mid-commit and drops the overlays.
  reactStrictMode: false,
  transpilePackages: ['three'],
};

export default nextConfig;
