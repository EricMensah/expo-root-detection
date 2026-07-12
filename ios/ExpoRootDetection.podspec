Pod::Spec.new do |s|
  s.name           = 'ExpoRootDetection'
  s.version        = '0.1.0'
  s.summary        = 'Expo Native Module for detecting rooted Android and jailbroken iOS devices'
  s.description    = <<-DESC
    A cross-platform Expo Native Module that detects whether an Android or iOS
    device is rooted or jailbroken. Uses RootBeer on Android and multiple
    heuristic checks on iOS including file path detection, sandbox integrity
    testing, and URL scheme probing.
  DESC
  s.author         = 'Eric Mensah'
  s.homepage       = 'https://github.com/ericmensah/expo-root-detection'
  s.platforms      = {
    :ios => '15.1',
    :tvos => '15.1'
  }
  s.source         = { git: 'https://github.com/ericmensah/expo-root-detection.git', tag: s.version.to_s }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'

  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
  }

  s.source_files = "**/*.{h,m,mm,swift,hpp,cpp}"
end
