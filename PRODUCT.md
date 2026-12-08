# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally:
- The jury of the BTS SIO E5 exam: reads each realisation, checks the competences of bloc 1 and opens the supporting documents.
- Recruiters (work-study, internship, first job): judge the technical profile in a few seconds, then dig into one or two projects.

## Product Purpose

Personal portfolio of Arthur CRIERE, BTS SIO student, SISR option (infrastructures, systems, networks), lycée Robert-Schuman, Metz, session 2027. It documents training and internship realisations, maps them to the six competences of bloc 1, presents a technology watch, and gives access to the E5 file. Success: the jury finds every proof fast; a recruiter remembers the site and the profile.

## Operating Context

Static site published on GitHub Pages (vmbr0/Portfolio-SIO-2026-CRIERE-ARTHUR), plain HTML, CSS and JavaScript, no build step. Pages: home (projects, competences matrix, path, watch, E5 file), nine project pages, a technology-watch page. Supporting PDFs live in `docs/` (names in `docs/LISEZMOI.md`).

## Capabilities and Constraints

- Each project page carries an interactive simulation (`schema-projets.js`, states in a JSON script per page).
- Home filters projects by Formation / Stage; the competences matrix must stay a real, accessible table.
- Section order on the home page is fixed: Projets, Compétences, Parcours, Veille, Dossier E5.
- Must work without a build step on GitHub Pages; third-party code is vendored into the repo.
- French only.

## Brand Commitments

Binding, from the user (2026-12-08):
- Dark background with an orange accent.
- The isometric stacked-servers illustration of the home page and its request simulation.
- The interactive simulations of the project pages.
- The section order above.
- Animation level: spectacular.

## Evidence on Hand

Real content only: nine realisations (texts in the project pages), internship at CorceLink (11 May – 19 June 2026, Lyon), technology watch on virtualisation after VMware. No photos, no testimonials, no metrics: never invent any. Supporting PDFs not yet uploaded.

## Product Principles

1. Proof before polish: every visual serves finding a realisation, a competence or a document.
2. Infrastructure is the subject: the site should feel built by someone who builds systems.
3. Impress in the first viewport, stay readable everywhere after it.
4. Every animation has a reduced-motion fallback and never hides content by default.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, keyboard navigation, visible focus, reduced motion respected, the competences matrix readable by screen readers.
