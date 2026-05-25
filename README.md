# Nexa Studio — Digital Design Agency Website

A modern, responsive web design agency portfolio site built with vanilla HTML, CSS, and JavaScript.

## 📁 Project Structure

```
nexadesign-agency/
├── index.html              # Main HTML file
├── style.css               # All styles
├── script.js               # All JavaScript functionality
├── README.md               # This file
└── assets/
    ├── images/             # Image files (add your own)
    └── icons/              # Icon files (add your own)
```

## ✨ Features

- ✅ **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- ✅ **Multi-step Form** - 4-step project inquiry form with validation
- ✅ **Smooth Animations** - Scroll reveal effects and transitions
- ✅ **FAQ Section** - Expandable accordion functionality
- ✅ **Portfolio Grid** - Showcasing design work with mock-ups
- ✅ **Modern UI** - Premium dark theme with gradient accents
- ✅ **No Dependencies** - Pure vanilla HTML/CSS/JS (except Google Fonts)
- ✅ **SEO Ready** - Proper semantic HTML, meta tags

## 🚀 Quick Start

### Local Development
1. Open `index.html` in your browser
2. No build process or server required
3. Start editing files immediately

### With Live Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (with http-server)
npx http-server

# Using VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

## 🌐 Deployment Options

### Option 1: **Vercel** (Recommended - Free & Fast)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 2: **Netlify** (Free & Easy)
```bash
# Drag & drop the folder to https://app.netlify.com/drop
# Or use Netlify CLI:
npm i -g netlify-cli
netlify deploy --prod --dir .
```

### Option 3: **GitHub Pages**
1. Create a GitHub repository
2. Push this folder to the repo
3. Go to Settings → Pages → Select main branch
4. Your site will be live at `https://username.github.io/repo-name`

### Option 4: **Traditional Hosting (Shared/VPS)**
1. Compress the entire folder to `.zip`
2. Upload via FTP/File Manager to your hosting account
3. Extract in the public_html folder (or www folder)
4. Visit your domain

### Option 5: **Docker** (For Production)
Create `Dockerfile`:
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
```

Build and run:
```bash
docker build -t nexastudio .
docker run -p 80:80 nexastudio
```

## 📝 Customization

### Edit Content
- Update text in `index.html` directly
- Change colors in `style.css` (CSS variables at top)
- Modify form fields in `index.html`

### Change Colors
Edit the CSS variables in `style.css`:
```css
:root {
  --bg: #080b12;           /* Background */
  --accent: #3b82f6;       /* Primary color */
  --cyan: #06b6d4;         /* Accent color */
  /* ... more variables ... */
}
```

### Add Images
1. Place images in `assets/images/`
2. Reference in HTML: `<img src="assets/images/filename.jpg" alt="Description">`

### Add More Sections
Copy-paste any section and modify as needed. All styling classes are reusable.

## 🔧 Form Submission

The form currently shows a success screen but doesn't send data. To enable email notifications:

### Option A: Formspree (Free)
1. Go to [formspree.io](https://formspree.io)
2. Create a form with your email
3. Replace the form's `action` attribute:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option B: Netlify Forms
1. Deploy on Netlify
2. Add `netlify` attribute to form:
```html
<form name="contact" netlify>
  <!-- form fields -->
</form>
```

### Option C: Backend Integration
Connect to your own backend API in `script.js` `submitForm()` function.

## 📱 Mobile Optimization

- Responsive breakpoints at 1024px and 768px
- Mobile menu toggle (hamburger)
- Touch-friendly buttons and forms
- Optimized images for all sizes

## 🎯 Performance Tips

1. **Images**: Compress images before uploading
2. **Cache**: Hosting services auto-cache static files
3. **CDN**: Use Vercel/Netlify for auto CDN distribution
4. **Minify**: Optional - minify CSS/JS for production

## 🔒 Security

- No sensitive data in code
- No direct backend exposure
- Form data submission through secure providers
- No external dependencies (except Google Fonts)

## 🆘 Troubleshooting

**Page looks broken?**
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console (F12) for errors

**Form not working?**
- Check browser console for JavaScript errors
- Verify form field IDs match in HTML/JS

**Images not showing?**
- Verify file paths are correct
- Check file exists in correct folder

**Website is slow?**
- Compress images
- Use Vercel/Netlify for CDN
- Check browser dev tools for bottlenecks

## 📞 Support Files

- **Google Fonts**: Syne, DM Sans (loaded from CDN)
- **Icons**: Using Unicode/Emoji (no icon library needed)
- **Colors**: All CSS variables in `:root`

## 📄 License

Feel free to use and modify for your projects!

---

**Happy deploying! 🚀**
