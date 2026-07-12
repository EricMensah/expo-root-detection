import { NativeModule, requireNativeModule } from 'expo';

import { RootDetectionDetails, IOSRootDetectionDetails } from './ExpoRootDetection.types';

declare class ExpoRootDetectionModule extends NativeModule<Record<string, never>> {
  isDeviceRooted(): Promise<boolean>;
  getRootDetectionDetails(): Promise<RootDetectionDetails | IOSRootDetectionDetails>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoRootDetectionModule>('ExpoRootDetection');
