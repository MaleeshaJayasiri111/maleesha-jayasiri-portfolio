# Maleesha Jayasiri — Portfolio Website

Modern dark-glassmorphism portfolio built with **React**, **TypeScript**, **Tailwind CSS v4**, and **Vite**, inspired by `pethumio.me` and tailored to Maleesha Jayasiri's Software Engineering, Quality Assurance, Banking & FinTech, and DevOps profile.

## Customizing Your Images & CV

1. **Profile Portrait**:
   - Place your photo inside `public/images/` (e.g. `public/images/profile.jpg`).
   - Update `profileImage` in `src/data/portfolioData.ts` to `'/images/profile.jpg'`.

2. **Project Screenshots**:
   - Replace or add screenshots inside `public/projects/` and update each project's `image` path in `src/data/portfolioData.ts`.
   - You can also add a `demoUrl` or specific GitHub repository URL (`githubUrl`) per project.

3. **Direct Email Contact Form**:
   - By default, the contact form sends submissions directly to `malisha1125sjb@gmail.com` via FormSubmit AJAX (`https://formsubmit.co/ajax/malisha1125sjb@gmail.com`).
   - The **first time** a visitor submits the form, FormSubmit sends a one-time confirmation email to `malisha1125sjb@gmail.com` — click **Activate Form** once, and all future submissions arrive directly in your Gmail inbox.
   - Optionally, you can paste a free [Web3Forms](https://web3forms.com/) key into `web3formsAccessKey` inside `src/data/portfolioData.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
