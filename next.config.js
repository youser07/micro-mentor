/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // Enable image optimization
    images: {
      domains: [],
    },
    // Suppress Vercel build warnings for external packages
    webpack: (config) => {
      config.externals.push({
        'utf-8-validate': 'commonjs utf-8-validate',
        'bufferutil': 'commonjs bufferutil',
      })
      return config
    },
  }
  
  module.exports = nextConfig