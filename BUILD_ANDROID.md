# Panduan Build & Install APK - Belajar Anak

Project Android (Capacitor) sudah siap di folder `android/` dengan optimasi khusus HP Android:
- **Orientasi Portrait terkunci** agar nyaman dimainkan balita
- **Touch & Safe-Area** (no pinch-zoom, no double-tap zoom, tap target >= 48dp)
- **Tombol Back Android** berfungsi kembali ke layar sebelumnya
- **Audio WebView** diizinkan berjalan lancar + otomatis pause saat aplikasi di-minimize
- **Ikon Aplikasi** kustom pelangi sudah terpasang di `android/app/src/main/res/mipmap-*`

---

## Cara 1: Build APK Langsung di Laptop (Lokal)

Karena saat ini Java JDK dan Android SDK belum terinstall di laptop ini, jalankan langkah berikut di PowerShell:

1. **Install Java JDK 21 & Android Studio** (sekali saja):
   ```powershell
   winget install EclipseAdoptium.Temurin.21.JDK
   winget install Google.AndroidStudio
   ```
2. Buka **Android Studio** sekali untuk mendownload Android SDK (Platform 36).
3. Jalankan script build otomatis:
   ```powershell
   cd c:\game\belajar-anak
   .\build-apk.ps1
   ```
4. File **`BelajarAnak.apk`** akan muncul di `c:\game\belajar-anak\BelajarAnak.apk`.

---

## Cara 2: Build APK Tanpa Install Apapun (GitHub Actions Cloud)

File workflow sudah disiapkan di `.github/workflows/build-apk.yml`:
1. Upload folder `c:\game\belajar-anak` ke repository GitHub.
2. Buka tab **Actions** -> **Build Android APK** -> klik **Run workflow**.
3. Setelah selesai (~2 menit), download artifact **`BelajarAnak-APK`** berisi `app-debug.apk`.

---

## Cara Install di HP Android

1. Kirim file `BelajarAnak.apk` / `app-debug.apk` ke HP Android (via USB, WhatsApp, atau Google Drive).
2. Buka file `.apk` di HP.
3. Jika muncul peringatan keamanan, pilih **Izinkan dari sumber ini (Install unknown apps)**.
4. Klik **Install** dan buka aplikasi **Belajar Anak**!
