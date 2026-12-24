@echo off
setlocal
cd /d "%~dp0"
if "%~1"=="" (
  echo Drag the ZIP downloaded from Google Drive onto this file.
  echo You can also drag an extracted project folder onto it.
  pause
  exit /b 1
)
where ffmpeg >nul 2>nul
if errorlevel 1 (
  echo FFmpeg is required. Install FFmpeg and add its bin folder to PATH.
  pause
  exit /b 1
)
where ffprobe >nul 2>nul
if errorlevel 1 (
  echo ffprobe is required. Install FFmpeg and add its bin folder to PATH.
  pause
  exit /b 1
)
where py >nul 2>nul
if errorlevel 1 (
  python "%~dp0import-media.py" "%~1"
) else (
  py -3 "%~dp0import-media.py" "%~1"
)
set result=%errorlevel%
echo.
if "%result%"=="0" (
  echo Import complete. Commit and push all updated files in GitHub Desktop.
) else (
  echo Some files were not imported. Check the results above.
)
pause
exit /b %result%
