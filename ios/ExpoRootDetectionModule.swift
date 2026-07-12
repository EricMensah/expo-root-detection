import ExpoModulesCore
import UIKit

public class ExpoRootDetectionModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExpoRootDetection")

    AsyncFunction("isDeviceRooted") { () -> Bool in
      return self.isJailbroken()
    }

    AsyncFunction("getRootDetectionDetails") { () -> [String: Bool] in
      return [
        "jailbreakFiles": self.checkJailbreakFiles(),
        "sandboxWrite":   self.checkSandboxWrite(),
        "jailbreakURL":   self.checkJailbreakURL()
      ]
    }
  }

  // MARK: - Private checks

  private func isJailbroken() -> Bool {
    return checkJailbreakFiles()
      || checkSandboxWrite()
      || checkJailbreakURL()
  }

  /// Checks for well-known jailbreak file paths.
  private func checkJailbreakFiles() -> Bool {
    let paths = [
        "/Applications/Cydia.app",
        "/Applications/Sileo.app",
        "/Applications/Zebra.app",
        "/Library/MobileSubstrate/MobileSubstrate.dylib",
        "/bin/bash",
        "/usr/sbin/sshd",
        "/etc/apt",
        "/var/jb/",                  //IMPORTANT for palera1n (rootless)
        "/var/lib/apt/"
    ]
    for path in paths {
      if FileManager.default.fileExists(atPath: path) {
        return true
      }
    }
    return false
  }

  /// Attempts to write a file outside the app sandbox.
  /// A successful write indicates the sandbox has been broken.
  private func checkSandboxWrite() -> Bool {
    let testPath = "/private/jailbreak_test_\(UUID().uuidString).txt"
    do {
      try "test".write(toFile: testPath, atomically: true, encoding: .utf8)
      // Clean up the file so we don't leave artefacts on rooted devices.
      try? FileManager.default.removeItem(atPath: testPath)
      return true
    } catch {
      return false
    }
  }

  /// Checks whether the Cydia URL scheme can be opened.
  /// Must run on the main thread; dispatched synchronously here.
  private func checkJailbreakURL() -> Bool {
    guard let url = URL(string: "cydia://package/com.example") else { return false }
    var result = false
    DispatchQueue.main.sync {
      result = UIApplication.shared.canOpenURL(url)
    }
    return result
  }
}
