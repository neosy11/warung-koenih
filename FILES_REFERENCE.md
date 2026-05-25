📦 PROJECT FILES - QUICK REFERENCE
═════════════════════════════════════════════════════════════════════════════

FILE STRUCTURE
═════════════════════════════════════════════════════════════════════════════

nexadesign-agency/                          ← Your project root folder
│
├─ 📄 START_HERE.md                         ← 👈 READ THIS FIRST!
│                                              Complete overview & checklist
│
├─ 📄 index.html                            ← Main HTML file
│  └─ Content: Navigation, Hero, Services, Portfolio, Testimonials,
│             FAQ, Contact Form, Footer
│
├─ 🎨 style.css                             ← All styling (1000+ lines)
│  └─ Contains: Colors, layouts, animations, responsive breakpoints
│
├─ 📝 script.js                             ← All functionality
│  └─ Contains: Form logic, animations, menu toggle, validations
│
├─ 📁 assets/                               ← Media folder
│  ├─ images/                               ← Add your images here
│  └─ icons/                                ← Add custom icons here
│
├─ 📄 README.md                             ← Full documentation
│  └─ Features, customization, form setup, deployment options
│
├─ 📄 DEPLOYMENT_GUIDE.md                   ← Step-by-step deployment
│  └─ Vercel, Netlify, GitHub Pages, Traditional hosting instructions
│
├─ 📄 package.json                          ← NPM configuration
│  └─ For Node.js tools and scripts
│
├─ 📄 vercel.json                           ← Vercel deployment config
│  └─ Use when deploying to Vercel
│
├─ 📄 netlify.toml                          ← Netlify deployment config
│  └─ Use when deploying to Netlify
│
├─ 📄 .gitignore                            ← Git ignore rules
│  └─ Tells Git which files to ignore
│
└─ 📄 FILES_REFERENCE.md                    ← This file!


FILE PURPOSES
═════════════════════════════════════════════════════════════════════════════

📄 index.html
   Purpose:    Main HTML document structure
   Size:       ~200KB
   Contains:   All HTML markup, semantic sections, form fields
   Edit:       Use for content changes, adding sections, updating text
   Deploy:     Required for deployment

🎨 style.css  
   Purpose:    All styling and visual design
   Size:       ~50KB
   Contains:   Colors, layouts, animations, responsive design
   Edit:       Use for color changes, styling tweaks, custom designs
   Deploy:     Required for deployment
   Note:       CSS variables at top for easy theming

📝 script.js
   Purpose:    All interactive functionality
   Size:       ~15KB
   Contains:   Form handling, animations, menu toggle
   Edit:       Use for form customization, new features
   Deploy:     Required for deployment

📁 assets/
   Purpose:    Folder for images, icons, and other media
   Contains:   images/ subdirectory, icons/ subdirectory
   Edit:       Add your images and icons here
   Deploy:     Required if you add images

📄 README.md
   Purpose:    Complete project documentation
   Edit:       Reference only (optional to edit)
   Read:       Before deployment, for setup & customization

📄 DEPLOYMENT_GUIDE.md
   Purpose:    Step-by-step deployment instructions
   Edit:       Reference only (optional to edit)
   Read:       When ready to deploy to hosting

📄 START_HERE.md
   Purpose:    Quick overview and getting started guide
   Edit:       Reference only (optional to edit)
   Read:       First thing to read!

📄 package.json
   Purpose:    Node.js package configuration
   Use:        Optional, for npm scripts and metadata
   Edit:       Only if using Node.js tools

📄 vercel.json
   Purpose:    Configuration for Vercel deployment
   Use:        Only if deploying to Vercel
   Edit:       Rarely needed (pre-configured)

📄 netlify.toml
   Purpose:    Configuration for Netlify deployment
   Use:        Only if deploying to Netlify
   Edit:       Rarely needed (pre-configured)

📄 .gitignore
   Purpose:    Git ignore rules for version control
   Use:        When using Git/GitHub
   Edit:       Rarely needed


HOW TO EDIT EACH FILE
═════════════════════════════════════════════════════════════════════════════

INDEX.HTML (Content & Structure)
─────────────────────────────────

What to edit:
  ✓ Text content (headings, paragraphs)
  ✓ Links and URLs
  ✓ Button text
  ✓ Form field labels
  ✓ Contact information
  ✓ Company name/details
  ✗ Do NOT edit HTML structure heavily

Example changes:
  Change: "Layanan Kami" → "Our Services"
  Change: "hello@nexastudio.id" → your email
  Add: New service description
  Add: Additional testimonials


STYLE.CSS (Colors & Design)
───────────────────────────

What to edit:
  ✓ Colors (hex codes in :root)
  ✓ Font sizes (if needed)
  ✓ Spacing (padding, margins)
  ✓ Animation speeds
  ✗ Do NOT edit structure names heavily

Example changes:
  Change: --accent: #3b82f6 → #ff0000 (new brand color)
  Change: --bg: #080b12 → #000000 (darker background)
  Modify: Hover effects, animations
  Add: New color variables


SCRIPT.JS (Functionality)
─────────────────────────

What to edit:
  ✓ Form validation rules
  ✓ Animation timing
  ✓ API endpoints (for form submission)
  ✓ Function behaviors
  ✗ Do NOT rename functions lightly

Example changes:
  Change: Form validation requirements
  Change: Animation speeds
  Connect: External API for form data
  Add: New interactive features


ASSETS/ (Media)
───────────────

What to add:
  ✓ Your company logo
  ✓ Portfolio project screenshots
  ✓ Team photos
  ✓ Icon files
  ✓ Optimized images

Don't forget:
  • Compress images before uploading
  • Use descriptive filenames
  • Organize in images/ and icons/ folders
  • Reference correctly in HTML


DEPLOYMENT FILES
═════════════════════════════════════════════════════════════════════════════

Choose based on where you're deploying:

📍 Vercel Deployment
    Use: vercel.json (pre-configured)
    Command: vercel deploy
    Time: <1 minute

📍 Netlify Deployment
    Use: netlify.toml (pre-configured)
    Method: Drag & drop folder OR netlify deploy
    Time: <1 minute

📍 GitHub Pages
    Use: .gitignore (pre-configured)
    Method: Push to GitHub + enable Pages
    Time: 1-2 minutes

📍 Traditional Hosting
    Use: None (upload everything)
    Method: FTP/File Manager upload
    Time: 5-10 minutes


QUICK EDIT GUIDE
═════════════════════════════════════════════════════════════════════════════

1️⃣  CHANGE COMPANY NAME
    In index.html:
    - Find: "Nexa Studio"
    - Replace with: Your company name
    - Locations: Navigation, hero, footer (multiple places)

2️⃣  CHANGE CONTACT INFO
    In index.html:
    - Find: "hello@nexastudio.id"
    - Replace with: your email
    - Find: "+62 812 3456 7890"
    - Replace with: your phone

3️⃣  CHANGE BRAND COLORS
    In style.css:
    - Find: --accent: #3b82f6
    - Replace with: your color (hex)
    - Find: --cyan: #06b6d4
    - Replace with: your color (hex)

4️⃣  CHANGE SERVICE DESCRIPTIONS
    In index.html:
    - Find: service-card divs
    - Edit: Service names and descriptions

5️⃣  ADD YOUR IMAGES
    1. Place images in assets/images/
    2. In index.html, update image sources
    3. Example: src="assets/images/your-image.jpg"

6️⃣  CHANGE TESTIMONIALS
    In index.html:
    - Find: testi-card sections
    - Edit: Names, roles, text, quotes

7️⃣  UPDATE SOCIAL LINKS
    In index.html (footer):
    - Find: social-btn links
    - Update href to your social profiles


TESTING BEFORE DEPLOY
═════════════════════════════════════════════════════════════════════════════

✓ Open index.html in browser
✓ Test on mobile (use browser DevTools)
✓ Test all links
✓ Test form (if form handler setup)
✓ Check all images load
✓ Scroll through entire page
✓ Test hamburger menu on mobile
✓ Click all navigation links
✓ Expand FAQ items
✓ Test all buttons


COMMON ISSUES & SOLUTIONS
═════════════════════════════════════════════════════════════════════════════

Issue: Images don't show
Fix: Check file path, ensure images in assets/images/, verify filenames

Issue: Colors don't change after edit
Fix: Clear browser cache (Ctrl+Shift+Delete), hard refresh (Ctrl+F5)

Issue: Form doesn't work after deployment
Fix: Setup form handler (Formspree/Netlify), check form action attribute

Issue: Website slow after deployment
Fix: Compress images, use CDN (Vercel/Netlify auto-handles), optimize

Issue: Links broken after deployment
Fix: Use relative paths (not absolute), check trailing slashes

Issue: Mobile menu doesn't work
Fix: Check script.js is loading, console for errors (F12)


📊 FILE SIZES
═════════════════════════════════════════════════════════════════════════════

index.html:        ~200KB
style.css:         ~50KB
script.js:         ~15KB
Total (no images): ~265KB
Total with images: Depends on your images (typically 1-5MB for quality site)

Load times on typical hosting:
- Vercel/Netlify:  <0.5 seconds
- Traditional:     1-2 seconds


💡 TIPS
═════════════════════════════════════════════════════════════════════════════

1. Always test locally before deploying
2. Keep backups of your files
3. Use version control (Git) for tracking changes
4. Compress images to <100KB each
5. Use meaningful file names
6. Keep folder structure organized
7. Comment your custom CSS/JS
8. Validate HTML (https://validator.w3.org)


🚀 READY TO DEPLOY?
═════════════════════════════════════════════════════════════════════════════

1. Read: START_HERE.md
2. Follow: DEPLOYMENT_GUIDE.md
3. Choose: Your hosting platform
4. Deploy: 3 easy steps
5. Done! ✨


════════════════════════════════════════════════════════════════════════════
