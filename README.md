# Unimate · React prototype

A working React version of **Unimate**, a wellness app for international students from orientation to graduation. Unimate was my MSc Human-Computer Interaction dissertation at the University of Nottingham (2024). This repo recreates Version B, the design students preferred in testing, as code.

**Designed and built by Lalitha Akshaya Sankar** · [Portfolio case study](https://lalithaakshaya-portfolio.netlify.app/#unimate)

## What you can do

| Screen | Interactions |
|---|---|
| Splash | Moves on by itself, or tap to skip |
| Sign in | Email and password checks with inline errors · show or hide the password · Google and Facebook sign-in |
| Home | Level and points · daily check-in · tick off daily challenges (points and the level bar update) · your week · what needs your attention |
| All features | Jump to Mental Wellness, Academic Support, Community or Guidance |
| Academic Support | Assignment timeline · tap an assignment's circle to move it from Not Started to In Progress to Done; the counts at the top update |
| Community | Stats · mark interest in the next event · join upcoming events (the interested counts update) |
| Guidance & Adaptation | Tick off the adaptation checklist and watch your journey percentage change · tap an emergency or support number to call |

## Design decisions in the code

These come from the dissertation research (interviews, surveys, A/B tests, eye-tracking and think-aloud):

- **Navigation aids.** A persistent tab bar and clear back buttons, the main thing students preferred in Version B.
- **Everything in one calm place.** Wellbeing, academics, community and practical guidance share one look, so students don't juggle separate services.
- **Small, rewarding steps.** Daily challenges and the adaptation checklist give quick wins without pressure.
- **Help is always one tap away.** Emergency, campus security and NHS numbers live in Guidance.
- **Accessible by default.** Real buttons and labels, visible focus outlines, `aria-pressed` on toggles, progress bars announced to screen readers, and reduced motion respected.

## Run it locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`; the output goes to `dist/`.

## Publish on GitHub Pages

This repo includes `.github/workflows/deploy.yml`. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. Every push to `main` then builds and publishes the site.

## Project structure

```
src/
  App.jsx              screen flow and app state (points, assignments, events, checklist)
  data.js              content from the Unimate designs
  components/          phone frame, headers, tab bar, icons, toast
  screens/             Splash, SignIn, Dashboard, Features, Academic, Community, Guidance
public/img/            logo
```

## Notes

- This is a design prototype: names, events and numbers are illustrative, from the dissertation designs. No data leaves the browser.
- Career & Beyond and the daily check-in flow are not part of this prototype.
- Icons are adapted from [Lucide](https://lucide.dev) (ISC licence).
