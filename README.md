# Jhon Shepherd Del Socorro · Personal Portfolio

**Live site:** <https://jhonshepherddelsocorro-spec.github.io/>

My personal portfolio for the Mata Technologies **Web Development Intern Skills Showcase Challenge**. It's a responsive, single-page site built from scratch with plain HTML, CSS and JavaScript. It has a home section with my photo and bio, my projects, my public GitHub repositories loaded live from the GitHub API, my certificates, an about section and a contact form. It also has a second page, **Idea lab**, a small JavaScript project you can play with, I mostly reused assets from my portolio site https://delsocorroportfolio.x10.mx/.

![The portfolio home section on a desktop, in light mode](screenshots/desktop-light.png)

## Features

### Required sections
- **Home:** my name, profile picture and a short bio, with an intro animation when the page loads.
- **Projects:** my capstone (Hideout Pickleball Court, a live booking and management system), an Android game, and a playable Idea lab. Each one has a title, description, the tech used, and screenshots or a link.
- **Contact:** a form with name, email and message. Each field is checked as you type (required fields, a valid email, at least 10 characters), errors show next to the field, and a success alert appears on submit. As the challenge asks, nothing is emailed.

### Must-haves
- **Responsive:** checked at 320, 390, 768, 1024 and 1440 px wide, with no sideways scrolling. On phones the menu collapses into a hamburger menu and the photo moves to the top.
- **Clean layout:** CSS Grid and Flexbox, with design tokens in CSS custom properties.
- **Smooth navigation:** smooth scrolling to each section, a sticky header that highlights the section on screen, a scroll progress bar and a back-to-top button.

### Bonus
- **Dark mode toggle** that **saves your choice** in `localStorage`. Before you pick, it follows your device's setting, and a small script in `<head>` applies the theme before the page paints, so there's no flash of the wrong theme.
- **GitHub repos fetched live** from the GitHub REST API (`/users/:user` and `/users/:user/repos`). It shows loading skeletons, then the profile and repository cards. Results are cached for 10 minutes in `localStorage` to stay under the API's 60 requests per hour limit. If GitHub can't be reached, the last saved copy is shown, or a friendly message if there's none.
- **Animations:** fade-ins on scroll (IntersectionObserver), a staggered intro, hover effects on cards and buttons, and a scrolling skills ticker. All of them switch off for visitors who set "reduce motion" in their device settings.
- **Deployed online** with GitHub Pages.

### Extras
- **Idea lab** (`idea-lab.html`): spin three SVG wheels (an audience, a problem and a twist) to generate a project brief. You can lock a wheel, copy the brief or download it.
- **Hideout screenshot tabs**: switch with a click or with the arrow keys.
- **Lightbox** for screenshots and certificates, built on the native `<dialog>` element.
- **Filters** for the certificates, each showing how many it has.
- **Accessibility**: a skip link, visible focus rings, ARIA states on the tabs, menu and filters, alt text on images, and color contrast that meets WCAG AA in both themes.

## Technologies used

| | |
|---|---|
| Markup | HTML5 (semantic sections, `<dialog>`) |
| Styling | CSS3: custom properties, Grid, Flexbox, `color-mix()`, media queries, keyframe animations. **No CSS framework.** |
| Scripting | Vanilla JavaScript (ES5/ES2015 syntax), with no libraries: Fetch API, IntersectionObserver, localStorage / sessionStorage, Intl.RelativeTimeFormat |
| Data | GitHub REST API |
| Fonts | Bricolage Grotesque, DM Sans and JetBrains Mono, self-hosted as WOFF2 |
| Hosting | GitHub Pages |
| Testing | Playwright scripts that check layout, interactions and console errors at five screen sizes in both themes |

There's no build step and nothing to install. The site is static files.

## Setup instructions

**Option 1: just open it.** Download or clone the repository and open `index.html` in a browser.

**Option 2: run a local server** (recommended, so the GitHub API and fonts behave exactly as they do online):

```bash
git clone https://github.com/jhonshepherddelsocorro-spec/jhonshepherddelsocorro-spec.github.io.git
cd jhonshepherddelsocorro-spec.github.io

# any static server works, for example:
python -m http.server 8000
# or
npx serve .
```

Then open <http://localhost:8000>.

**Using it for your own portfolio:** change the `data-github-user` attribute on the `#github` section in `index.html` to your GitHub username, then replace the text and the images in `assets/`.

**Deploying to GitHub Pages:** push to a public repository, then go to **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.

## Project structure

```
├── index.html            # the portfolio (one page, six sections)
├── idea-lab.html         # the playable Idea lab
├── css/
│   ├── style.css         # all styles, light + dark themes
│   └── idea-wheel.css    # Idea lab styles
├── js/
│   ├── main.js           # theme, navigation, tabs, lightbox, filters, GitHub API, contact form
│   ├── idea-engine.js    # Idea lab: wheel data and brief generator
│   └── idea-wheel.js     # Idea lab: wheel drawing and spinning
├── assets/
│   ├── img/              # profile photo and project screenshots (WebP)
│   ├── certificates/     # certificate images
│   └── fonts/            # self-hosted fonts
└── screenshots/          # images used in this README
```

## Screenshots

| Desktop · dark | Phone · light | Phone · dark |
|---|---|---|
| ![Desktop, dark mode](screenshots/desktop-dark.png) | ![Phone, light mode](screenshots/mobile-light.png) | ![Phone, dark mode](screenshots/mobile-dark.png) |

| GitHub repos, loaded live from the API | Contact form success alert |
|---|---|
| ![The GitHub section with repository cards](screenshots/github-section.png) | ![The contact form after a successful submit](screenshots/contact-success.png) |

| Idea lab on a phone |
|---|
| ![The Idea lab with a generated brief](screenshots/idea-lab-mobile.png) |

## About the projects shown

- **Hideout Pickleball Court** is my capstone and is live at <https://hideoutpickleballcourt.online>. Its source code is private because a real business uses it every day. The admin screenshots here use synthetic sample data, with no customer records.
- **Crown & Cartograph** is an Android game I made with Godot. The APK can be downloaded from the link on the site.

## Contact

- Email: delsocorrobusiness@gmail.com
- LinkedIn: <https://www.linkedin.com/in/jhon-shepherd-del-socorro-b24046451/>
- Facebook: <https://web.facebook.com/jhonshepherd.delsocorro/>
