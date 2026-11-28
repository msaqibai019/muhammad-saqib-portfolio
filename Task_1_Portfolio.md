# Task 1 · Muhammad Saqib’s personal portfolio

## Start here — Google Antigravity

Build the working portfolio described below in the folder containing this brief. Begin by inspecting the folder for existing files and real assets. Set up the app in this folder, preserve this brief, implement both pages, run the checks, and fix issues you find. Muhammad Saqib will deploy the finished site to Vercel later. Task 2, the to-do app, is a separate project.

The audience is an Arch Technologies internship reviewer or a developer considering Saqib for an opportunity. In the first minute, they should understand who he is, see software he built, try a public demo, and find his contact details. Use clear first-person English throughout. The three years of experience mentioned in the request describe the engineering standard expected of the builder. Saqib is a student in his first internship.

## Technology and architecture

- Use current stable Next.js with the App Router, React, TypeScript, Tailwind CSS, ESLint and npm. Commit the dependency lockfile with the project when preparing the repository.
- Build a static-first home page at `/` and an article at `/writing/building-my-pharmacy-management-system`. Both URLs must open directly and survive a refresh on Vercel.
- Keep project copy, skills, contact information, URLs and image references in one typed content file, such as `src/data/portfolio.ts`. Use readable components for the navigation, theme control and project displays. Keep most content server-rendered. Use client-side code only for interactions that need it.
- The contact button is a mailto link. Theme preference uses browser storage. The AI demos run on Hugging Face. The portfolio needs no database, authentication, contact API, environment secrets or connection to the pharmacy application. SQLite belongs to the featured project.
- Supply a page title and description for each route, descriptive links, meaningful headings, and image dimensions. Use a system font fallback so a slow or unavailable font service never hides the text. Keep the default Next.js Vercel deployment setup.

## Home page content and order

1. **Header.** Use “Muhammad Saqib” as the home link, compact section links for Projects, About, Writing and Contact, and a visible light/dark control. On small screens keep the navigation usable by touch and keyboard.
2. **Introduction.** Use “Muhammad Saqib” as the main heading. Suggested opening copy: “I’m a BS Artificial Intelligence student in Swat. I build websites, develop desktop software, and train machine learning models. My projects range from an offline pharmacy management system to AI demos you can try online.” Pair the original suit portrait with a primary “View my projects” link to the featured project.
3. **Projects.** Lead with the pharmacy system as a wide feature. Follow with the restaurant site and the two AI projects. Give each a clear description, Saqib’s contribution, confirmed tools, outcome, and any available working link. Use the details below.
4. **About and education.** “I’m in the fifth semester of my BS in Artificial Intelligence at the University of Computing Sciences and Information Technology Swat (UCSIT). Outside university, I spend time coding and building my own projects. After graduation, I plan to pursue a master’s degree in AI or a related field and build expertise in the area I choose.”
5. **Skills and experience.** Show three skills with examples: web development through Saqib Restaurant, desktop development through the pharmacy system, and machine learning through the two deployed models. Use the role “Web Development Intern” at “Arch Technologies,” marked “Remote · Current.” This is Saqib’s first internship. Present university and independent projects under Projects. Keep unverified employment dates, job duties, skill percentages and seniority claims out of the site.
6. **Writing.** Use one article preview with the title “How I Built My Offline Pharmacy Management System.” Link both this preview and the featured project’s “Read project story” action to the same article. The internship asks for a writing link. This page supplies a public piece of writing.
7. **Contact.** Show the public email as readable, selectable text and link “Email me” to `mailto:msaqib1656@gmail.com`. Link “LinkedIn” to `https://www.linkedin.com/in/muhammad-saqib-3a98a3452`. Use only these confirmed public contact channels. The phone number is for the later submission report. End with a simple footer containing Saqib’s name.

There are currently no awards, certificates or testimonials to display. Use the space for real projects. Omit empty sections, dummy links, client logos, decorative statistics and unprovided social profiles.

## Project content

### 1. Pharmacy Management System — featured project

**Role:** Sole developer. Saqib built the login system, frontend, backend and database. **Stack:** Next.js and TypeScript on the frontend, Tauri for the desktop application and backend integration, SQLite for local storage.

Describe a license-based, offline desktop application for pharmacy owners. Its modules include a dashboard, sales, purchases, inventory, medicine records, suppliers, customers, expenses, dues, reports and settings. It supports automatic backups. Lead with the shop owner’s tasks rather than showing all modules as a row of badges.

**Outcome:** Saqib tested the application himself and gave it to one pharmacy owner, who has tried it. Claims of regular commercial use, multiple paying clients, error-free operation or measured business results would exceed the evidence. The source repository and technical README are private. Use a real product screenshot and the public project story.

### 2. Saqib Restaurant

“My first website was a restaurant site I built for practice and deployed on Vercel. Visitors can browse the dishes, explore the home page, and find contact information.”

Saqib built this independent learning project. The implementation stack and public URL have not been supplied. Display the description as a complete entry. Add “View website” only when Saqib provides the real URL.

### 3. Brain Tumor MRI Classifier

“I built this project during my second semester. I trained an image classification model in Google Colab using a brain MRI dataset from Kaggle, then deployed it on Hugging Face Spaces.”

A visitor uploads an MRI image and selects Submit. The app shows the model’s top prediction and a percentage score for each of four labels: no tumor, glioma, meningioma and pituitary tumor. Present it as a student machine learning project. Scores describe model outputs. No clinical performance or accuracy metric has been supplied.

**Open live demo:** https://huggingface.co/spaces/hk019/brain-tumor-mri-classifier

### 4. Diabetes Risk Predictor

“I trained a machine learning model to estimate diabetes risk and deployed it on Hugging Face Spaces.”

The demo takes eight inputs: glucose, blood pressure, insulin, BMI, skin thickness, number of pregnancies, age and diabetes pedigree function. Selecting “Analyze Patient Data” displays the model’s risk estimate. Use a brief description on the card. The supplied photo shows the input form. Only the MRI project has confirmed Kaggle and Google Colab details.

**Open live demo:** https://huggingface.co/spaces/hk019/diabetes-risk-predictor

## Writing page — ready-to-use first-person copy

# How I Built My Offline Pharmacy Management System

I built a desktop application that lets a pharmacy owner manage everyday shop records offline. Sales, purchases and medicine inventory are part of the same application. It also keeps track of suppliers, customers, expenses and dues.

### Building the application

I developed the application myself, from the login screen to the database. I used Next.js and TypeScript to build the interface, Tauri for the desktop application, and SQLite to store the records locally. The software uses a license-based system and supports automatic backups.

### A look inside the software

A pharmacy owner can add medicines, record purchases and sales, and review stock. The dashboard and reports give the owner other ways to review the shop’s records.

### Testing it with a pharmacy owner

After testing the software myself, I gave it to a pharmacy owner to try. That was the first time someone outside my own testing used the application.

**Article implementation note, for the agent only:** Add an actual screenshot, captioned with the action visible. If Saqib supplies several images of one workflow, use them to show its steps in order. If he later shares a design decision or a lesson from testing, incorporate his account. Until then, use the factual copy above. Provide a working return link to `/#projects`. Keep implementation notes off the public page.

## Visual direction and interactions

- Design a quiet, high-contrast editorial layout. Use warm ivory surfaces, near-black text and a deep blue accent in light mode. Use charcoal surfaces, off-white text and a lighter blue accent in dark mode. Verify the actual foreground/background pairs, including secondary text, buttons and focus outlines.
- Use one legible font family, such as Geist, with a consistent hierarchy. Give the name and featured pharmacy project the strongest visual emphasis. Set a comfortable maximum page width and a narrower reading width for the article. Keep related descriptions and actions together.
- Fit the supplied head-to-chest suit portrait naturally. Place it beside the introduction on wide screens. On phones, put the introduction and primary action first. Preserve the face and original proportions.
- Use real product images as evidence. Keep screenshots legible and allow opening a larger version. An ordinary link to the image works. If using a modal, support keyboard opening, Escape to close, focus containment and return to its trigger.
- Build mobile-first with normal page scrolling. Let content determine breakpoints. Stack project details on narrow phones and use more columns only when they remain easy to read. Avoid fixed-height text containers, horizontal overflow, hover-only details and sticky navigation that covers anchor headings.
- On first visit, follow the device theme. Remember a manual choice across pages and reloads. Initialize the theme before paint to prevent a flash; retain a working default if browser storage is unavailable. Use properly labeled controls with visible focus.
- Keep motion brief and purposeful. Respect reduced-motion preferences. Use readable text, descriptive alt text, semantic landmarks and logical heading order. Target at least 4.5:1 contrast for ordinary text and 3:1 for large text. The page should remain usable at 200% zoom.

## Real assets and missing inputs

Place owner-provided images under `public/images/`. Suggested names are `profile.jpg`, `pharmacy-dashboard.png`, `brain-mri-demo.webp` and `diabetes-demo.webp`. Match paths and extensions to actual files. Saqib can copy his original portrait and a pharmacy screenshot with sample data into this folder. Two reference photos for the AI demos were shared in chat and may need copying into the local project. Use original screen captures if available. Do not render an invented portrait, fake product UI, staging instructions or broken image icons. While waiting for an image, use a polished text-only layout. Continue implementing everything else.

## Build order and acceptance checks

1. Scaffold the app, set up shared colors, typography and layout, and add the confirmed content and links.
2. Implement the main page, featured project and article. Add navigation, theme persistence, the two demos and contact actions. Integrate supplied images.
3. Run the local development server. Test phone, tablet and wide layouts (for example 360, 390, 768, 1024 and 1440 pixels). Check both themes, keyboard navigation, zoom, image enlargement, article navigation and returning to Projects. Check that contact and demo links point to the exact destinations in this brief.
4. Run the configured lint command, TypeScript check and production build. Start the production build locally and verify both routes, including a direct article refresh. Check for missing assets and browser errors. Correct failures before handoff.
5. Give Saqib the local run commands, results of checks actually performed, pending real assets, and concise Vercel deployment steps. Deployment, public posting and emailing the report are later actions for Saqib.

## Internship handoff — keep off the public website

For the Month 1 report, retain screenshots of the finished portfolio on desktop and mobile, its themes, and the project article. Record the actual files and short code excerpts that explain the project layout, project data and theme switching. Include only features that were implemented and verified.

Arch Technologies requested a detailed Word report with a code explanation and relevant screenshots. The front page needs Muhammad Saqib’s full name, Web Development as the internship domain, email and phone number. When both Month 1 projects are finished, export the combined report to PDF using the required naming pattern, for example `MuhammadSaqib_WebDevelopment_Month1.pdf`. The supplied submission email is `submissions.archtech@gmail.com`. The internship also asks Saqib to share his work on LinkedIn and mention @Arch Technologies. The announced Month 1 deadline is November 28, 2026. This brief covers implementation of the portfolio only.
