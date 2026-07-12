import { requireNativeView } from 'expo';
import * as React from 'react';

import { ExpoRootDetectionViewProps } from './ExpoRootDetection.types';

const NativeView: React.ComponentType<ExpoRootDetectionViewProps> =
  requireNativeView('ExpoRootDetection');

export default function ExpoRootDetectionView(props: ExpoRootDetectionViewProps) {
  return <NativeView {...props} />;
}
