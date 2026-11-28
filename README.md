# H. Moniksha — Developer Portfolio Website

A clean, minimal, and responsive single-page developer portfolio website built using hand-crafted **HTML5**, **CSS3**, and **Vanilla JavaScript** (zero external frameworks or heavy dependencies).

---

## 📁 Project Structure

```
moniksha-portfolio/
├── index.html       # Semantic HTML5 markup containing all 7 required sections
├── style.css        # Clean CSS design system, responsive grid/flexbox, Light & Dark themes
├── script.js        # Vanilla JS for theme toggle, mobile navigation, active links & clipboard copy
└── README.md        # Documentation and deployment guide
```

---

## 🚀 Sections Included (In Order)

1. **Header / Navbar**: Monogram logo (`HM`), nav links to *About*, *Skills*, *Projects*, *Education*, *Contact*, dark/light theme switch, and mobile drawer.
2. **About / Hero**: Bio introduction as a 2nd-year IT student at Dr. Mahalingam College of Engineering and Technology, Pollachi, profile photo (`profile.jpg`), call-to-actions, and social links.
3. **Skills**: Cards for `C`, `HTML`, `CSS`, and `Java` with clean categorization and modern typography.
4. **Projects**:
   - **Bus Reservation System** (Tech: `C`, `HTML`, `CSS`, `Java`)
   - **Portfolio Website** (Tech: `HTML`, `CSS`, `JavaScript`)
   - **Tecfino Web Page** (Tech: `HTML`, `CSS`)
5. **Education / Experience**: Academic details for B.Tech in IT (2nd Year) at Dr. Mahalingam College of Engineering and Technology, Pollachi (CGPA: 8.5).
6. **Contact**: Direct email (`monikshahari22@gmail.com`) with one-click copy, LinkedIn profile link, GitHub profile link, pre-filled contact email composer, and a designated placeholder for the Vercel live link.
7. **Footer**: Copyright `© 2026 H. Moniksha`, social icon links to LinkedIn & GitHub, and back-to-top button.

---

## 🖼️ Adding Your Profile Photo

1. Save your headshot/profile photo as **`profile.jpg`**.
2. Place `profile.jpg` directly inside this project folder (`moniksha-portfolio/`).
3. Refresh `index.html` in your browser.

---

## 💻 Running Locally

Simply double-click **`index.html`** or right-click and choose **Open with > Chrome / Edge / Firefox**.

---

## 🌐 Deploying to Vercel & Pushing to Git

### 1. Initialize Git and Push to GitHub

Open your terminal / command prompt in this folder:

```bash
git init
git add .
git commit -m "Initial commit: developer portfolio website"
git branch -M main
git remote add origin https://github.com/monikshahari22/portfolio.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and log in with your GitHub account.
2. Click **"Add New..."** > **"Project"**.
3. Import your `portfolio` repository.
4. Keep the default settings (Framework Preset: *Other*) and click **Deploy**.
5. Your portfolio will be live in seconds at `https://your-portfolio-name.vercel.app`.

### 3. Update Vercel Live Link in `index.html`

Open `index.html`, locate the Vercel live link section (around lines 330–337), and update the URL:

```html
<!-- VERCEL LIVE URL PLACEHOLDER -->
<a href="https://your-actual-url.vercel.app" target="_blank" rel="noopener noreferrer" class="contact-card-link" id="vercelLiveLink">
  https://your-actual-url.vercel.app
</a>
```
