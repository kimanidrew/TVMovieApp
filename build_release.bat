@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0android"
if not exist gradlew.bat (
  echo ERROR: gradlew.bat not found in %cd%
  exit /b 1
)
echo Running from %cd%
gradlew.bat clean assembleRelease --console plain > release_build_output.txt 2>&1
set ERR=%ERRORLEVEL%
echo BUILD_EXIT=!ERR!
if exist app\build\outputs\apk\release (
  echo Release APK output dir exists
  dir app\build\outputs\apk\release
) else (
  echo Release APK output dir missing
)
type release_build_output.txt | findstr /n /r "BUILD SUCCESSFUL\|FAILURE\|ERROR\|Exception\|ANDROID_ABI\|abiFilters\|arm64-v8a\|armeabi-v7a"
exit /b !ERR!
