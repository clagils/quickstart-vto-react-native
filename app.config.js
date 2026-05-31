/** @type {import('expo/config').ExpoConfig} */
export default {
  name: 'Vitraun Try-On Quickstart',
  slug: 'quickstart-vto-react-native',
  version: '1.0.0',
  orientation: 'portrait',
  userInterfaceStyle: 'light',
  newArchEnabled: true,
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.vitraun.quickstart',
    infoPlist: {
      NSCameraUsageDescription:
        'The camera is used for the Vitraun virtual try-on.',
      NSAppTransportSecurity: {
        NSAllowsLocalNetworking: true,
        NSAllowsArbitraryLoads: true,
        NSExceptionDomains: {
          localhost: {
            NSExceptionAllowsInsecureHTTPLoads: true,
            NSIncludesSubdomains: true,
          },
          '127.0.0.1': {
            NSExceptionAllowsInsecureHTTPLoads: true,
          },
          'local.vitraun.com': {
            NSIncludesSubdomains: true,
            NSExceptionAllowsInsecureHTTPLoads: true,
            NSExceptionRequiresForwardSecrecy: false,
          },
        },
      },
    },
  },
  android: {
    package: 'com.vitraun.quickstart',
    permissions: ['CAMERA'],
  },
  plugins: [
    'expo-dev-client',
    'expo-asset',
    [
      'expo-build-properties',
      {
        android: {
          networkSecurityConfig: './config/android-network-security-config.xml',
        },
      },
    ],
  ],
}
