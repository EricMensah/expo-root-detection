import { Platform } from 'react-native';
import ExpoRootDetectionModule from './src/ExpoRootDetectionModule';
import type {
  IOSRootDetectionDetails,
  RootDetectionDetails,
} from './src/ExpoRootDetection.types';

export type {
  IOSRootDetectionDetails,
  RootDetectionDetails,
} from './src/ExpoRootDetection.types';

const TAG = '[ExpoRootDetection]';

/**
 * Returns true if the device is rooted/jailbroken (Android and iOS).
 * Always returns false on other platforms.
 */
export async function isDeviceRooted(): Promise<boolean> {
  const platform = Platform.OS;
  console.log(`${TAG} isDeviceRooted() called - platform: ${platform}`);

  if (platform !== 'android' && platform !== 'ios') {
    console.log(`${TAG} Unsupported platform, returning false`);
    return false;
  }

  try {
    console.log(`${TAG} Calling native isDeviceRooted()...`);
    const result = await ExpoRootDetectionModule.isDeviceRooted();
    console.log(`${TAG} isDeviceRooted() result:`, result);
    return result;
  } catch (e) {
    console.error(`${TAG} isDeviceRooted() threw an error:`, e);
    return false;
  }
}

/**
 * Returns a per-check breakdown of root/jailbreak indicators.
 */
export async function getRootDetectionDetails(): Promise<
  RootDetectionDetails | IOSRootDetectionDetails
> {
  const platform = Platform.OS;
  const defaultAndroidDetails: RootDetectionDetails = {
    rootBeer: false,
    testKeys: false,
    suExists: false,
    dangerousProps: false,
  };
  const defaultIosDetails: IOSRootDetectionDetails = {
    jailbreakFiles: false,
    sandboxWrite: false,
    jailbreakURL: false,
  };

  console.log(
    `${TAG} getRootDetectionDetails() called - platform: ${platform}`,
  );

  if (platform !== 'android' && platform !== 'ios') {
    console.log(`${TAG} Unsupported platform, returning all-false defaults`);
    return defaultAndroidDetails;
  }

  try {
    console.log(`${TAG} Calling native getRootDetectionDetails()...`);
    const details = await ExpoRootDetectionModule.getRootDetectionDetails();
    console.log(
      `${TAG} getRootDetectionDetails() result:`,
      JSON.stringify(details, null, 2),
    );
    return details;
  } catch (e) {
    console.error(`${TAG} getRootDetectionDetails() threw an error:`, e);
    return platform === 'android' ? defaultAndroidDetails : defaultIosDetails;
  }
}
