import * as React from 'react';

import { ExpoRootDetectionViewProps } from './ExpoRootDetection.types';

export default function ExpoRootDetectionView(props: ExpoRootDetectionViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
