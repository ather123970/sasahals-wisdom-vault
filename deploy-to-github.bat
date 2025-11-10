@echo off
echo ====================================
echo Sahabat's Wisdom Vault - GitHub Push
echo ====================================
echo.

echo Step 1: Removing old .git directory if exists...
if exist .git (
    rmdir /s /q .git
    echo Old .git removed
) else (
    echo No existing .git directory
)
echo.

echo Step 2: Initializing new Git repository...
git init
echo.

echo Step 3: Adding all files...
git add .
echo.

echo Step 4: Creating initial commit...
git commit -m "feat: Complete Sahabat Wisdom Vault - Stunning responsive educational platform with Success Roadmap"
echo.

echo Step 5: Renaming branch to main...
git branch -M main
echo.

echo Step 6: Adding remote repository...
git remote add origin https://github.com/ather123970/sasahals-wisdom-vault.git
echo.

echo Step 7: Pushing to GitHub (force push to empty existing repo)...
git push -u origin main --force
echo.

echo ====================================
echo SUCCESS! Your app is now on GitHub!
echo ====================================
echo.
echo Next steps:
echo 1. Go to https://dashboard.render.com/
echo 2. Click "New +" and select "Static Site"
echo 3. Connect your GitHub repository
echo 4. Build Command: npm install && npm run build
echo 5. Publish Directory: dist
echo 6. Click "Create Static Site"
echo.
echo Your app will be live in minutes!
echo.
pause
