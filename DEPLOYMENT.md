# 🚀 Deployment Guide

## Quick Upload Instructions

### 1. GitHub Setup
```bash
# If not already a git repo
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo-name.git
git push -u origin main
```

### 2. Files to Upload (Everything Except .gitignore exclusions)

**✅ INCLUDE:**
- `artifacts/portfolio/` - Your entire portfolio app
- `package.json` files - Dependencies
- `README.md` - Documentation
- `.gitignore` - Exclusions list
- Config files (`vite.config.ts`, `tsconfig.json`, etc.)

**❌ EXCLUDED (by .gitignore):**
- `node_modules/` - Dependencies
- `dist/` - Build files
- `.env*` - Environment files
- `*.log` - Log files
- `.DS_Store` - System files

### 3. Deployment Platforms

#### Netlify (Recommended)
1. Go to [netlify.com](https://netlify.com)
2. "New site from Git"
3. Connect your GitHub repo
4. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `artifacts/portfolio/dist`
5. Deploy!

#### Vercel (Also Recommended)
1. Go to [vercel.com](https://vercel.com)
2. "New Project"
3. Import from GitHub
4. Vercel auto-detects Vite
5. Deploy!

#### GitHub Pages (Free)
1. Go to repo Settings > Pages
2. Source: "GitHub Actions"
3. Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./artifacts/portfolio/dist
```

### 4. After Upload

Your site will be live at:
- Netlify: `https://your-name.netlify.app`
- Vercel: `https://your-project.vercel.app`
- GitHub Pages: `https://yourusername.github.io/your-repo`

### 5. Custom Domain (Optional)

Add your custom domain in the platform settings and update DNS records.

---

## 🎯 Pre-Upload Checklist

- [ ] All personal info updated in `src/data/portfolio.ts`
- [ ] LinkedIn link correct
- [ ] Projects have correct details
- [ ] Background animation works
- [ ] All links functional
- [ ] Mobile responsive
- [ ] No sensitive data in code

## 🔧 Troubleshooting

**Build fails?**
- Check `npm run build` locally first
- Verify all dependencies installed
- Check for TypeScript errors

**Background not working?**
- Verify Unicorn Studio project ID
- Check console for errors
- Ensure proper API keys if needed

**Links broken?**
- Check React Router paths
- Verify all slugs match filenames

---

**Ready to upload! 🚀**
