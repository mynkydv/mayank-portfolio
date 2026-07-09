# Mayank Yadav Portfolio — Setup & Deployment Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env.local` file in the project root:
```
VITE_MESHAPI_KEY=rsk_01KX39XH945PPSAZHNMBW2YAKG
```

Replace with your actual MeshAPI key.

### 3. Run Development Server
```bash
npm run dev
```

Your site will be live at `http://localhost:5173`

---

## 📋 Customization

### Update Your Information
Edit the component files in `src/components/`:

- **Hero.jsx** — Your name, tagline, and bio
- **Work.jsx** — Your projects and accomplishments
- **About.jsx** — About section content
- **Experience.jsx** — Your work history
- **Contact.jsx** — Email and phone number

### Add Your Photo
Replace the placeholder image URL in `Hero.jsx`:
```javascript
src="https://via.placeholder.com/320x320?text=Your+Photo"
```

With your actual photo URL or local path.

### Customize AI Chat System Prompt
Edit `AIChat.jsx` and modify the `SYSTEM_PROMPT` to match your current role and achievements.

---

## 🌐 Deploy to Vercel (Free)

### Option 1: Via Vercel Dashboard (Easiest)

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/mayank-portfolio
git push -u origin main
```

2. Go to https://vercel.com/new
3. Import your GitHub repository
4. Add environment variable:
   - `VITE_MESHAPI_KEY` = `rsk_01KX39XH945PPSAZHNMBW2YAKG`
5. Click "Deploy"

✅ Your site goes live in 2 minutes!

### Option 2: Via Vercel CLI (Fastest)

```bash
npm install -g vercel
vercel
```

Follow the prompts. You'll be asked to:
- Confirm project settings
- Link to GitHub (optional)
- Set environment variables

Your site will deploy automatically.

---

## 🔧 MeshAPI Setup

### Verify Your Key Has Model Permissions

1. Go to https://app.meshapi.ai/
2. Navigate to **API Keys**
3. Click your key to edit
4. Under **Allowed Models**, ensure these are enabled:
   - `anthropic/claude-sonnet-4.6`
   - `anthropic/claude-haiku-4.5` (optional)

5. Save changes

### Add Billing (Optional)
To use the chat feature, add a small balance (starting from $5):
- Go to **Billing** → Add funds
- You'll only pay for actual API usage

---

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

Preview it locally:
```bash
npm run preview
```

---

## 🎨 Customizing the Design

### Colors
Edit `tailwind.config.js` to change colors:
```javascript
colors: {
  blue: '#your-color-here',
}
```

### Fonts
The default uses system fonts. To use Google Fonts, add to `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

### Spacing & Layout
All spacing uses Tailwind's default scale. Edit `tailwind.config.js` to customize.

---

## 🐛 Troubleshooting

### Chat not working?
1. Check browser console (F12 → Console tab)
2. Verify `VITE_MESHAPI_KEY` is set in `.env.local`
3. Confirm your MeshAPI key has model permissions enabled
4. Check your MeshAPI account has positive balance

### Vercel deployment fails?
1. Ensure all dependencies are in `package.json`
2. Make sure environment variables are set in Vercel dashboard
3. Check build logs for errors

### Images not loading?
Replace placeholder image URLs with:
- Direct URLs (e.g., from Imgur, Cloudinary)
- Local paths (e.g., `/images/photo.jpg`)

---

## 📱 Mobile Responsive

This portfolio is fully responsive and works on:
- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (320px - 767px)

The chat widget adapts to mobile (full-screen on small devices).

---

## 🔐 Security Notes

- **MeshAPI Key**: Never commit `.env.local` to Git
- **GitHub**: Use `.env.local` in `.gitignore` (already set)
- **Vercel**: Always use Vercel's environment variable management (not hardcoded)

---

## 📞 Support

For issues:
1. Check Vercel logs: `vercel logs`
2. Check browser console: `F12 → Console`
3. Review MeshAPI docs: https://developers.meshapi.ai/docs

---

## ✨ Next Steps

1. ✅ Customize all content (name, photos, experience)
2. ✅ Test chat locally with your MeshAPI key
3. ✅ Deploy to Vercel
4. ✅ Add custom domain (optional, ~$10/year)
5. ✅ Monitor MeshAPI usage in dashboard

---

**You're all set! Your portfolio is now independent, self-hosted, and ready to scale.** 🚀
