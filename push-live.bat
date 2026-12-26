@echo off
cd /d "%~dp0"
echo Pushing the update to GitHub...
echo.
git add -A -- . ":!push-live.bat"
git commit -m "Security fixes, preloader, dashboard logo"
git push origin main
if errorlevel 1 (
  echo.
  echo PUSH FAILED. Send a screenshot of this window to Claude.
) else (
  echo.
  echo DONE. The site updates in 1-2 minutes.
)
echo.
pause
