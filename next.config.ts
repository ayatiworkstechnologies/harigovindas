import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  // Allow opening the dev server from other devices on the local network (phones, tablets).
  allowedDevOrigins: ['192.168.29.96', '192.168.1.151', '192.168.*.*'],
};
export default nextConfig;
