# expo-root-detection

A cross-platform Expo Native Module that detects whether an Android or iOS device is **rooted** or **jailbroken**.

## Features

- **Android** - Root detection via RootBeer library, test-keys check, su binary detection, and dangerous system properties
- **iOS** - Jailbreak detection via known file paths, sandbox integrity test, and Cydia URL scheme check
- **Web** - Graceful fallback (always returns `false`)
- **TypeScript** - Full type definitions included
- **Expo** - Built with Expo Modules API (SDK 50+)

## Installation

### npm

```bash
npx expo install expo-root-detection
```

### yarn

```bash
yarn add expo-root-detection
```

Then run the prebuild command to generate native projects:

```bash
npx expo prebuild
```

## API

### `isDeviceRooted()`

Returns a `Promise<boolean>` indicating whether the device is rooted (Android) or jailbroken (iOS).

```ts
import { isDeviceRooted } from 'expo-root-detection';

const rooted = await isDeviceRooted();
if (rooted) {
  console.log('Device is rooted/jailbroken');
}
```

### `getRootDetectionDetails()`

Returns a `Promise` with a breakdown of individual detection checks that triggered.

#### Android return type: `RootDetectionDetails`

```ts
import { getRootDetectionDetails } from 'expo-root-detection';

const details = await getRootDetectionDetails();
// details: RootDetectionDetails
```

| Property | Type | Description |
| --- | --- | --- |
| `rootBeer` | `boolean` | RootBeer library detected root |
| `testKeys` | `boolean` | Build tagged with `test-keys` |
| `suExists` | `boolean` | `su` binary found on filesystem |
| `dangerousProps` | `boolean` | `ro.debuggable=1` or `ro.secure=0` |

#### iOS return type: `IOSRootDetectionDetails`

```ts
import { getRootDetectionDetails } from 'expo-root-detection';

const details = await getRootDetectionDetails();
// details: IOSRootDetectionDetails
```

| Property | Type | Description |
| --- | --- | --- |
| `jailbreakFiles` | `boolean` | Known jailbreak file paths exist |
| `sandboxWrite` | `boolean` | App can write outside its sandbox |
| `jailbreakURL` | `boolean` | `cydia://` URL scheme is openable |

## Usage Example

```tsx
import React, { useEffect, useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { isDeviceRooted } from 'expo-root-detection';

export default function App() {
  const [rooted, setRooted] = useState<boolean | null>(null);

  useEffect(() => {
    isDeviceRooted().then(setRooted);
  }, []);

  if (rooted === null) return null;

  if (rooted) {
    Alert.alert('Security Warning', 'This device appears to be rooted.');
  }

  return (
    <View>
      <Text>Device rooted: {rooted ? 'Yes' : 'No'}</Text>
    </View>
  );
}
```

## Platform Support

| Platform | Status |
| --- | --- |
| Android | Full support |
| iOS | Full support |
| Web | Returns `false` (no detection) |
| Other | Returns `false` (unsupported) |

## Types

```ts
type RootDetectionDetails = {
  rootBeer: boolean;
  testKeys: boolean;
  suExists: boolean;
  dangerousProps: boolean;
};

type IOSRootDetectionDetails = {
  jailbreakFiles: boolean;
  sandboxWrite: boolean;
  jailbreakURL: boolean;
};
```

## License

MIT
