# VaultofCodes Homepage

A modern responsive homepage for VaultofCodes, built using HTML, CSS and Vanilla JavaScript.

The project represents VaultofCodes as a technology startup combining:

- EdTech
- Technology training
- Internships
- Workshops
- Software products
- SaaS platforms

---

## Project Structure

```text
vaultofcodes-homepage/
│
├── index.html
├── styles.css
├── script.js
└── README.md
```

---

## Requirements

No framework or package installation is required.

You only need:

- A modern web browser
- Optional: Visual Studio Code
- Optional: Live Server extension

Supported browsers:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari

---

## Installation

### 1. Download the Project

Download the project ZIP file and extract it.

Alternatively, clone the repository using Git:

```bash
git clone https://github.com/your-username/vaultofcodes-homepage.git
```

Replace the URL with the actual GitHub repository URL.

---

### 2. Open the Project Folder

Open the extracted or cloned folder:

```bash
cd vaultofcodes-homepage
```

The folder should contain:

```text
index.html
styles.css
script.js
README.md
```

---

## Running the Project Locally

### Method 1: Open Directly in a Browser

Open the `index.html` file by double-clicking it.

The website will open in your default browser.

This method works because the project uses only static HTML, CSS and JavaScript.

---

### Method 2: Using Visual Studio Code Live Server

Live Server is recommended for development.

#### Step 1: Install Visual Studio Code

Download Visual Studio Code from:

```text
https://code.visualstudio.com/
```

#### Step 2: Open the Project

1. Open Visual Studio Code.
2. Select `File`.
3. Select `Open Folder`.
4. Choose the `vaultofcodes-homepage` folder.

#### Step 3: Install Live Server

1. Open the Extensions panel in Visual Studio Code.
2. Search for:

```text
Live Server
```

3. Install the extension published by Ritwick Dey.

#### Step 4: Start the Website

Right-click the `index.html` file and select:

```text
Open with Live Server
```

The project will open at a URL similar to:

```text
http://127.0.0.1:5500/index.html
```

or:

```text
http://localhost:5500/index.html
```

---

### Method 3: Using Python

If Python is installed, open a terminal inside the project folder and run:

```bash
python -m http.server 5500
```

On some systems, use:

```bash
python3 -m http.server 5500
```

Open the following URL in your browser:

```text
http://localhost:5500
```

To stop the server, press:

```text
Ctrl + C
```

---

### Method 4: Using Node.js

If Node.js is installed, run:

```bash
npx serve .
```

The terminal will show a local URL, usually similar to:

```text
http://localhost:3000
```

Open that URL in your browser.

To stop the server, press:

```text
Ctrl + C
```

---

## Editing the Website

### Edit HTML Content

Open:

```text
index.html
```

You can update:

- Hero heading
- Company description
- Programs
- SaaS products
- Testimonials
- Statistics
- Footer links
- Call-to-action text

---

### Edit Styles

Open:

```text
styles.css
```

You can update:

- Colors
- Fonts
- Spacing
- Card designs
- Responsive breakpoints
- Animations
- Background effects

Main design variables are located at the beginning of the CSS file:

```css
:root {
  --bg: #070a13;
  --primary: #7c3aed;
  --secondary: #06b6d4;
  --text: #f8fbff;
  --muted: #9aa7bd;
}
```

---

### Edit JavaScript Features

Open:

```text
script.js
```

The JavaScript file controls:

- Mobile navigation
- Scroll animations
- Particle background
- Lightfall effect
- Animated counters
- Program filters
- Typing text
- Magnetic buttons
- Tilt cards
- Toast notifications

---

## Testing the Website

After starting the local server, test the following:

- Open the homepage
- Scroll through all sections
- Test the navbar links
- Open and close the mobile menu
- Resize the browser window
- Test the program filters
- Hover over program cards
- Hover over SaaS product cards
- Check the animated counters
- Test the CTA buttons
- Check the footer
- Test the website on mobile view

Recommended responsive resolutions:

```text
1920 × 1080
1440 × 900
1280 × 800
768 × 1024
414 × 896
390 × 844
375 × 812
```

---

## Browser Developer Tools

To test responsive layouts:

1. Open the website.
2. Press:

```text
F12
```

3. Click the device toolbar icon.
4. Select a mobile or tablet device.
5. Refresh the page if necessary.

You can also use:

```text
Ctrl + Shift + M
```

on Windows/Linux, or:

```text
Cmd + Shift + M
```

on macOS.

---

## Troubleshooting

### Website Does Not Load

Confirm that these files are in the same folder:

```text
index.html
styles.css
script.js
```

Also confirm that these references exist in `index.html`:

```html
<link rel="stylesheet" href="styles.css">
<script src="script.js"></script>
```

---

### CSS Is Not Working

Check that the stylesheet filename is exactly:

```text
styles.css
```

The filename is case-sensitive on some servers.

---

### JavaScript Is Not Working

Check that the JavaScript filename is exactly:

```text
script.js
```

Open the browser developer console using:

```text
F12 → Console
```

Check whether any errors are displayed.

---

### Animations Are Not Visible

Make sure:

- JavaScript is enabled
- The browser is updated
- The page is served using Live Server or another local server
- The operating system does not have reduced motion enabled

The page supports reduced-motion settings. If reduced motion is enabled, some animations may be simplified.

---

## No Package Installation Required

This project does not require:

```bash
npm install
```

It does not use:

- React
- Next.js
- Tailwind CSS
- Bootstrap
- GSAP
- Framer Motion

The project is built with:

- HTML5
- CSS3
- Vanilla JavaScript
- Canvas API
- IntersectionObserver API

---

## Optional Git Setup

To create a Git repository locally:

```bash
git init
git add .
git commit -m "Create VaultofCodes homepage"
```

To connect it to GitHub:

```bash
git branch -M main
git remote add origin https://github.com/your-username/vaultofcodes-homepage.git
git push -u origin main
```

Replace the repository URL with your actual GitHub repository URL.

---

## Deployment

The project can be deployed directly to:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Any standard web hosting server

Because this is a static website, no build process is required.

---

## Quick Start

The fastest way to run the project is:

```bash
git clone https://github.com/your-username/vaultofcodes-homepage.git
cd vaultofcodes-homepage
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

---

## Completion Checklist

- [ ] Download or clone the project
- [ ] Confirm all files are in one folder
- [ ] Open the folder in Visual Studio Code
- [ ] Start Live Server
- [ ] Open the local URL
- [ ] Test desktop layout
- [ ] Test tablet layout
- [ ] Test mobile layout
- [ ] Test navigation
- [ ] Test program filters
- [ ] Test animations
- [ ] Check browser console for errors
```

The simplest local setup is:

```bash
cd vaultofcodes-homepage
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```