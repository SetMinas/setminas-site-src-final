/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
            {
                protocol: "https",
                hostname: "files.manuscdn.com",
            },
            {
                protocol: "https",
                hostname: "private-us-east-1.manuscdn.com",
            },
        ],
    },
};

export default nextConfig;
