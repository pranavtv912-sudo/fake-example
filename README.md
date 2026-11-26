# FF MAX PRO — Android Studio project

This is a native Android APK wrapper for the FF MAX PRO companion interface. The UI is bundled locally in the app and does not require a website to launch.

## Build an APK with Android Studio
1. Install Android Studio (current stable) and Android SDK Platform 35.
2. Open this folder as an existing project.
3. Let Gradle sync finish.
4. Select **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
5. Find the debug APK at `app/build/outputs/apk/debug/app-debug.apk`.

## Build automatically with GitHub Actions
1. Create a GitHub repository and upload all files from this project.
2. Open the **Actions** tab. Run **Build Android APK** (or push to main/master).
3. Open the completed workflow run and download the `FF-MAX-PRO-debug-apk` artifact.
4. Extract the artifact ZIP to get `app-debug.apk`.

## Notes
- Package ID: `com.ffmaxpro.companion`
- Minimum Android: 6.0 (API 23)
- This project builds a debug APK. A release APK for distribution requires signing with your own private keystore.
- The app is an independent gaming companion. It does not modify, automate, inject into, or bypass protections in Free Fire MAX. No anti-ban guarantee is made.
