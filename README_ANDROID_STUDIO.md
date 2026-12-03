# Panduan Membuka & Build APK StepSpin! di Android Studio

Proyek Android Studio untuk **StepSpin!** sudah tersedia di folder `android/`.

## Persyaratan
- **Node.js** 20 atau 22+
- **Android Studio** (dengan Android SDK 35 & Java 21)
- Target perangkat: **Android 10+** (`minSdkVersion = 29`, orientasi Portrait)

## Langkah-langkah Build APK di Android Studio
1. Buka terminal di folder utama proyek ini lalu jalankan:
   ```bash
   npm install
   npm run android:sync
   ```
2. Buka folder `android/` menggunakan **Android Studio** (**File → Open → pilih folder `android`**), atau jalankan:
   ```bash
   npm run android:open
   ```
3. Tunggu proses **Gradle Sync** selesai.
4. Untuk membuat file APK:
   - Klik menu **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
   - File APK akan tersimpan di `android/app/build/outputs/apk/debug/app-debug.apk`.
   - Atau lewat terminal:
     ```bash
     cd android
     ./gradlew assembleDebug
     ```
