import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => {
  return {
    name: 'Meeb',
    slug: process.env.EXPO_PUBLIC_APP_SLUG || 'meeb-app',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    newArchEnabled: true,
    scheme: 'meebapp',

    splash: {
      image: './assets/splash.png',
      resizeMode: 'contain',
      backgroundColor: '#ffffff',
      enableFullScreenImage_legacy: true,
    },

    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.meeb.app',

      infoPlist: {
        NSCameraUsageDescription:
          'This app requires access to the camera to upload images and videos.',
        NSPhotoLibraryUsageDescription:
          'This app requires access to the photo library to upload images.',
        NSMicrophoneUsageDescription:
          'This app requires access to the microphone to record audio.',
        NSAppleMusicUsageDescription:
          'This app does not use Apple Music, but a system API may require this permission.',
        UIBackgroundModes: ['fetch', 'remote-notification'],
        ITSAppUsesNonExemptEncryption: false,
      },

      googleServicesFile: process.env.EXPO_PUBLIC_IOS_GOOGLE_SERVICES_FILE,
      entitlements: { 'aps-environment': 'production' },
      associatedDomains: ['applinks:meeb.app'], // altere se tiver domínio real
    },

    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#ffffff',
      },

      package: 'com.meeb.app',
      permissions: [
        'android.permission.CAMERA',
        'android.permission.RECORD_AUDIO',
      ],

      ...(process.env.EXPO_PUBLIC_ANDROID_GOOGLE_SERVICES_FILE && {
        googleServicesFile: process.env.EXPO_PUBLIC_ANDROID_GOOGLE_SERVICES_FILE,
      }),

      intentFilters: [
        {
          action: 'VIEW',
          autoVerify: true,
          data: [
            {
              scheme: 'https',
              host: 'meeb.app', // personalize se tiver site real
              pathPrefix: '/app/',
            },
          ],
          category: ['BROWSABLE', 'DEFAULT'],
        },
        {
          action: 'VIEW',
          data: [
            {
              scheme: 'meebapp',
            },
          ],
          category: ['BROWSABLE', 'DEFAULT'],
        },
      ],
    },

    extra: {
      eas: {
        projectId: "588a1e12-ef7b-4a88-b388-4d3e8f1b94c6"
      },
      storybookEnabled: process.env.EXPO_STORYBOOK_ENABLED,
    },

    owner: 'wrodolfull',

    plugins: [
      'expo-font',
      [
        'react-native-permissions',
        { iosPermissions: ['Camera', 'PhotoLibrary', 'MediaLibrary'] },
      ],
      [
        '@sentry/react-native/expo',
        {
          url: 'https://sentry.io/',
          project: process.env.EXPO_PUBLIC_SENTRY_PROJECT_NAME,
          organization: process.env.EXPO_PUBLIC_SENTRY_ORG_NAME,
        },
      ],

      ...(process.env.EXPO_PUBLIC_ANDROID_GOOGLE_SERVICES_FILE ||
      process.env.EXPO_PUBLIC_IOS_GOOGLE_SERVICES_FILE
        ? ['@react-native-firebase/app', '@react-native-firebase/messaging']
        : []),

      [
        'expo-build-properties',
        {
          android: {
            minSdkVersion: 24,
            compileSdkVersion: 35,
            targetSdkVersion: 35,
            enableProguardInReleaseBuilds: true,
          },
          ios: { useFrameworks: 'static' },
        },
      ],

      './with-ffmpeg-pod.js',
    ],

    androidNavigationBar: {
      backgroundColor: '#ffffff',
    },
  };
};
