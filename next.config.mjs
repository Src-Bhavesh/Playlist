/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "playlist.runable.site",
        pathname: "/thumbs/**",
      },
      {
        protocol: "https",
        hostname: "upbusdriver.wtf",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "hrtcplaylist.vercel.app",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "ramslam007.github.io",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;