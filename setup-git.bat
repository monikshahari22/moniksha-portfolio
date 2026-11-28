@echo off
echo ========================================================
echo  Initializing Git Repository for H. Moniksha Portfolio
echo ========================================================
echo.

git init
git add .
git commit -m "feat: complete single-page developer portfolio"
git branch -M main
git remote add origin https://github.com/monikshahari22/portfolio.git

echo.
echo ========================================================
echo  Git repository initialized with main branch!
echo  To push to GitHub, run: git push -u origin main
echo ========================================================
pause
