# =============================================
# Build APK Otomatis - Belajar Anak
# Jalankan di PowerShell: .\build-apk.ps1
# =============================================

$ErrorActionPreference = "Stop"
$ProjectDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ProjectDir

Write-Host "=== Belajar Anak - Android APK Builder ===" -ForegroundColor Cyan

# 1. Cek Java (JDK 17 / 21)
$javaCmd = Get-Command java -ErrorAction SilentlyContinue
if (-not $javaCmd) {
    Write-Host "[!] Java JDK tidak ditemukan!" -ForegroundColor Yellow
    Write-Host "    Install JDK 21 dengan perintah berikut:" -ForegroundColor White
    Write-Host "    winget install EclipseAdoptium.Temurin.21.JDK" -ForegroundColor Green
    exit 1
}
Write-Host "[OK] Java ditemukan: $(java -version 2>&1 | Select-Object -First 1)" -ForegroundColor Green

# 2. Cek Android SDK
$sdkPath = $env:ANDROID_HOME
if (-not $sdkPath) { $sdkPath = $env:ANDROID_SDK_ROOT }
if (-not $sdkPath -or -not (Test-Path $sdkPath)) {
    $defaultSdk = "$env:LOCALAPPDATA\Android\Sdk"
    if (Test-Path $defaultSdk) {
        $sdkPath = $defaultSdk
        $env:ANDROID_HOME = $sdkPath
    } else {
        Write-Host "[!] Android SDK tidak ditemukan!" -ForegroundColor Yellow
        Write-Host "    Install Android Studio: winget install Google.AndroidStudio" -ForegroundColor Green
        Write-Host "    Lalu buka Android Studio -> SDK Manager -> Install Android SDK Platform 36." -ForegroundColor White
        exit 1
    }
}
Write-Host "[OK] Android SDK: $sdkPath" -ForegroundColor Green

# Pastikan local.properties ada
"sdk.dir=$($sdkPath -replace '\\','\\')" | Out-File -FilePath "$ProjectDir\android\local.properties" -Encoding ascii

# 3. Sync Capacitor
Write-Host "`n[1/2] Sync web assets ke Android..." -ForegroundColor Cyan
npx cap sync android

# 4. Build Debug APK
Write-Host "`n[2/2] Compile APK dengan Gradle..." -ForegroundColor Cyan
Set-Location "$ProjectDir\android"
.\gradlew.bat assembleDebug

$apkSource = "$ProjectDir\android\app\build\outputs\apk\debug\app-debug.apk"
$apkDest   = "$ProjectDir\BelajarAnak.apk"

if (Test-Path $apkSource) {
    Copy-Item $apkSource $apkDest -Force
    Write-Host "`n=== SUKSES! ===" -ForegroundColor Green
    Write-Host "APK siap install: $apkDest" -ForegroundColor White
} else {
    Write-Host "[ERROR] APK tidak ditemukan di $apkSource" -ForegroundColor Red
    exit 1
}
