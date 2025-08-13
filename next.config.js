/* eslint-disable @typescript-eslint/no-var-requires */
const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack(config, { isServer }) {
    if (!isServer) {
      config.plugins.push(
        new NextFederationPlugin({
          name: 'authApp',
          filename: 'static/chunks/remoteEntry.js',
          extraOptions: {
            automaticPageStitching: true,
            skipSharingNextInternals: true,
          },
          exposes: {
            './RemoteDashboard': './src/pages/dashboard/index.tsx',
            './RemoteLogin': './src/pages/login/index.tsx',
            './RemoteSignup': './src/pages/signup/index.tsx',
          },
          // shared: {
          //   react: { singleton: true, requiredVersion: false },
          //   'react-dom': { singleton: true, requiredVersion: false },
          //   '@mui/material': { singleton: true, requiredVersion: false },
          //   '@emotion/react': { singleton: true, requiredVersion: false },
          //   '@emotion/styled': { singleton: true, requiredVersion: false }, // ✅ must match host
          //   axios: { singleton: true, requiredVersion: false }
          // }
        })
      );
    }

    return config;
  }
};

module.exports = nextConfig;
