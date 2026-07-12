package expo.modules.rootdetection

import android.content.Context
import android.util.Log
import com.scottyab.rootbeer.RootBeer
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.io.File

class ExpoRootDetectionModule : Module() {
  companion object {
    private const val TAG = "ExpoRootDetection"
  }

  private val context: Context
    get() = requireNotNull(appContext.reactContext) { "React context is not available" }

  override fun definition() = ModuleDefinition {
    Name("ExpoRootDetection")

    // Returns true if ANY root indicator is detected
    AsyncFunction("isDeviceRooted") {
      Log.d(TAG, "isDeviceRooted() called")
      val rootBeer = checkRootBeer()
      val testKeys = checkTestKeys()
      val suExists = checkSuExists()
      val dangerousProps = checkDangerousProps()
      val result = rootBeer || testKeys || suExists || dangerousProps
      Log.d(TAG, "isDeviceRooted() → rootBeer=$rootBeer, testKeys=$testKeys, suExists=$suExists, dangerousProps=$dangerousProps → result=$result")
      result
    }

    // Returns a per-check breakdown
    AsyncFunction("getRootDetectionDetails") {
      Log.d(TAG, "getRootDetectionDetails() called")
      val rootBeer = checkRootBeer()
      val testKeys = checkTestKeys()
      val suExists = checkSuExists()
      val dangerousProps = checkDangerousProps()
      Log.d(TAG, "getRootDetectionDetails() → rootBeer=$rootBeer, testKeys=$testKeys, suExists=$suExists, dangerousProps=$dangerousProps")
      mapOf(
        "rootBeer" to rootBeer,
        "testKeys" to testKeys,
        "suExists" to suExists,
        "dangerousProps" to dangerousProps
      )
    }
  }

  // ---------------------------------------------------------------------------
  // Checks
  // ---------------------------------------------------------------------------

  private fun checkRootBeer(): Boolean {
    Log.d(TAG, "checkRootBeer() called")
    return try {
      val result = RootBeer(context).isRooted
      Log.d(TAG, "checkRootBeer() → $result")
      result
    } catch (e: Exception) {
      Log.e(TAG, "checkRootBeer() threw an exception", e)
      false
    }
  }

  private fun checkTestKeys(): Boolean {
    Log.d(TAG, "checkTestKeys() called")
    val tags: String? = android.os.Build.TAGS
    Log.d(TAG, "checkTestKeys() → Build.TAGS=$tags")
    val result = tags != null && tags.contains("test-keys")
    Log.d(TAG, "checkTestKeys() → $result")
    return result
  }

  private fun checkSuExists(): Boolean {
    Log.d(TAG, "checkSuExists() called")
    val paths = listOf(
      "/system/bin/su",
      "/system/xbin/su",
      "/sbin/su",
      "/system/app/Superuser.apk"
    )
    val found = paths.firstOrNull { java.io.File(it).exists() }
    if (found != null) {
      Log.d(TAG, "checkSuExists() → found su at: $found")
    } else {
      Log.d(TAG, "checkSuExists() → no su binary found")
    }
    return found != null
  }

  private fun checkDangerousProps(): Boolean {
    Log.d(TAG, "checkDangerousProps() called")
    return try {
      val debuggable = readProp("ro.debuggable")
      val secure = readProp("ro.secure")
      Log.d(TAG, "checkDangerousProps() → ro.debuggable=$debuggable, ro.secure=$secure")
      val result = debuggable == "1" || secure == "0"
      Log.d(TAG, "checkDangerousProps() → $result")
      result
    } catch (e: Exception) {
      Log.e(TAG, "checkDangerousProps() threw an exception", e)
      false
    }
  }

  private fun readProp(prop: String): String {
    Log.d(TAG, "readProp() called with prop=$prop")
    return try {
      val process = Runtime.getRuntime().exec(arrayOf("getprop", prop))
      val value = process.inputStream.bufferedReader().readLine()?.trim() ?: ""
      Log.d(TAG, "readProp() → $prop=$value")
      value
    } catch (e: Exception) {
      Log.e(TAG, "readProp() failed for prop=$prop", e)
      ""
    }
  }
}
