export type RootDetectionDetails = {
  rootBeer: boolean;
  testKeys: boolean;
  suExists: boolean;
  dangerousProps: boolean;
};

export type IOSRootDetectionDetails = {
  jailbreakFiles: boolean;
  sandboxWrite: boolean;
  jailbreakURL: boolean;
};

// Kept for boilerplate view files — not used by the module's public API
export type ChangeEventPayload = { value: string };
export type ExpoRootDetectionViewProps = { url: string; onLoad: (event: { nativeEvent: { url: string } }) => void };
