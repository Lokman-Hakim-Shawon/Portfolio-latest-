/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "i.ibb.co.com", // allow imgbb images
      "i.ibb.co", // allow imgbb images
      "rest-api-with-mongodb-practice.vercel.app", // your API domain
      "cdn.expertphotography.com", // if you use this domain too
    ],
  },
};

export default nextConfig;
