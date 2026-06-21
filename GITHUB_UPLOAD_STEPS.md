# Upload This Project to GitHub

## Browser Upload

1. Go to <https://github.com/new>.
2. Repository name: `student-soc-dashboard`.
3. Description: `A browser-based SOC dashboard for cybersecurity students with simulated alerts and incident triage.`
4. Choose Public or Private.
5. Do not add a README, license, or gitignore because this project already includes them.
6. Click **Create repository**.
7. Click **uploading an existing file**.
8. Upload these files:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `README.md`
   - `LICENSE`
   - `SECURITY.md`
   - `CONTRIBUTING.md`
   - `CHANGELOG.md`
   - `.gitignore`
   - `GITHUB_UPLOAD_STEPS.md`
9. Commit with this message:

```text
Initial student SOC dashboard
```

## Run After Upload

Open `index.html` locally, or enable GitHub Pages from:

```text
Settings > Pages > Deploy from a branch > main > root
```

Your site will be available at:

```text
https://YOUR_USERNAME.github.io/student-soc-dashboard/
```

## Git Commands

If Git is installed later:

```powershell
git init
git add .
git commit -m "Initial student SOC dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/student-soc-dashboard.git
git push -u origin main
```
