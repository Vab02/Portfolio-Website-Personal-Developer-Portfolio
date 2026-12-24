# Vaibhav Ramesh Kurhewar — Developer Portfolio

A modern, responsive personal developer portfolio built with **React.js**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview the production build**

   ```bash
   npm run preview
   ```

## Customization Checklist

Update `src/data/portfolioData.js` to replace placeholders with your live links:

- **Social URLs:** Update `PROFILE.socials.github`, `PROFILE.socials.linkedin`, and `PROFILE.socials.email`.
- **Project Repositories:** Replace `githubUrl` (and remove `isPlaceholderUrl`) in `PROJECTS`.
- **Contact Form:** Set `PROFILE.contactFormEndpoint` to your [Formspree](https://formspree.io/) endpoint URL to enable live form submissions.
- **Resume PDF:** Place your resume at `public/resume.pdf` and link the **Download Resume** button in `src/components/Hero.jsx` to `/resume.pdf`.

## GitHub Deployment

- **Vercel / Netlify:** Connect the GitHub repository; build command is `npm run build` and output directory is `dist`.
- **GitHub Pages:** Set `base: '/<your-repo-name>/'` in `vite.config.js` before running `npm run build` and deploying `dist/`.
