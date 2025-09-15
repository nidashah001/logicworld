/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'source.unsplash.com',
      'via.placeholder.com'
      // Agar aap koi aur external image source use kar rahe hain, to usko bhi yahan add karen
    ],
  },
};

// CommonJS export ki jagah ES module export ka istemal karen
export default nextConfig;
