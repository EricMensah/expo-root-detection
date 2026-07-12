import { registerWebModule, NativeModule } from 'expo';

import { RootDetectionDetails } from './ExpoRootDetection.types';

class ExpoRootDetectionModule extends NativeModule<Record<string, never>> {
  async isDeviceRooted(): Promise<boolean> {
    return false;
  }

  async getRootDetectionDetails(): Promise<RootDetectionDetails> {
    return { rootBeer: false, testKeys: false, suExists: false, dangerousProps: false };
  }
}

export default registerWebModule(ExpoRootDetectionModule, 'ExpoRootDetection');
