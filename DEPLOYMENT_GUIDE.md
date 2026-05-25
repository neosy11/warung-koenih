<!-- 
  DEPLOYMENT QUICK GUIDE
  
  This file contains quick instructions for deploying your website
  Copy & paste the commands into your terminal/command prompt
-->

# QUICK DEPLOYMENT GUIDE

## ✅ What You Have
Your website is now completely separated into:
- index.html (HTML structure)
- style.css (All styling)
- script.js (All functionality)
- assets/ (Folder for images/icons)
- Configuration files for different hosting platforms

## 🚀 FASTEST DEPLOYMENT (Vercel - Recommended)

### Step 1: Install Vercel CLI
```
npm install -g vercel
```

### Step 2: Deploy
```
cd nexadesign-agency
vercel
```
Follow the prompts and your site will be live in seconds!

---

## 🚀 ALTERNATIVE: Netlify

### Step 1: Drag & Drop Method (Easiest)
1. Go to https://app.netlify.com/drop
2. Drag the entire nexadesign-agency folder
3. Your site is live! (Gets a random subdomain)

### Step 2 (Optional): Connect Custom Domain
- Add your domain in Netlify Dashboard → Settings

---

## 🚀 TRADITIONAL HOSTING (cPanel, Hostinger, etc)

### Step 1: Compress Folder
- Right-click nexadesign-agency → Compress/Zip

### Step 2: Upload via File Manager
1. Login to cPanel/Hosting Dashboard
2. Open File Manager
3. Navigate to public_html folder
4. Upload the ZIP file
5. Extract/Unzip the folder

### Step 3: Set Permissions
- Make sure folders have 755 permissions
- Make sure files have 644 permissions

---

## 🚀 GITHUB PAGES (Free Forever)

### Step 1: Create GitHub Repository
- Go to github.com/new
- Create repository named "nexadesign-agency" or any name

### Step 2: Upload Files
```
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```

### Step 3: Enable Pages
1. Go to Settings → Pages
2. Select "main" branch
3. Click Save
4. Your site: https://YOUR_USERNAME.github.io/REPO_NAME

---

## 💻 LOCAL TESTING BEFORE DEPLOYMENT

### Python 3 (Pre-installed on Mac/Linux)
```
cd nexadesign-agency
python -m http.server 8000
```
Open: http://localhost:8000

### Node.js
```
npm i -g http-server
cd nexadesign-agency
http-server
```

### VS Code Live Server Extension
1. Install "Live Server" extension
2. Right-click index.html
3. Click "Open with Live Server"

---

## 📋 CHECKLIST BEFORE GOING LIVE

✅ Test on mobile browser
✅ Check all links work
✅ Test contact form (or setup form handler)
✅ Check images load properly
✅ Test on different browsers (Chrome, Firefox, Safari)
✅ Check page load speed (lighthouse.dev)
✅ Update contact information with real details
✅ Add your logo/images to assets/images folder
✅ Update company info in the content

---

## 🔧 AFTER DEPLOYMENT CHECKLIST

1. **Add Analytics**
   Add this to the <head> of index.html:
   ```html
   <!-- Google Analytics -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_ID');
   </script>
   ```

2. **Setup Form Submission**
   - Use Formspree: https://formspree.io
   - Use Netlify Forms (if hosting on Netlify)
   - Use your backend API

3. **Setup SSL/HTTPS**
   - Most platforms auto-generate SSL certificates
   - Verify the lock icon appears in browser

4. **Setup Custom Domain**
   - Point your domain's DNS to your hosting provider
   - Configure in hosting control panel

---

## 🆘 COMMON ISSUES

### "Website doesn't load"
- Wait 5-10 minutes for DNS to propagate
- Clear browser cache (Ctrl+Shift+Del)
- Check if domain DNS is pointed correctly

### "Images don't show"
- Verify images are in assets/images/ folder
- Check file paths in HTML match exactly
- Images should be in lowercase filenames

### "Form not working"
- Setup form handler (Formspree/Netlify)
- Check browser console (F12) for errors
- Verify email is configured

### "Website is slow"
- Compress/optimize images before uploading
- Use a CDN (Vercel/Netlify auto-does this)
- Check for large files blocking load

---

## 📞 SUPPORT

Issues with specific hosting platforms:
- **Vercel Help**: vercel.com/support
- **Netlify Help**: netlify.com/support
- **Hosting Provider**: Check their support docs

---

**Your site is ready! Choose your hosting and deploy now! 🎉**
