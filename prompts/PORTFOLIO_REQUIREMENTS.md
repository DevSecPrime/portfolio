# Personal Portfolio — Content Architecture, Creative Direction & Implementation

Act as a **Senior Creative Developer, UI/UX Designer, Frontend Architect, and Full-Stack Engineer**.

Your task is to transform my existing personal portfolio project into a premium, modern, interactive software engineer portfolio that communicates both my professional identity and creative personality.

This should not look like a generic developer template or an anime fan website. It should feel like a thoughtfully designed, high-end creative developer portfolio with strong engineering credibility.

## 1. First: Understand the Project and Existing Instructions

Before making any changes:

1. Inspect the complete existing project structure.
2. Identify the frontend and backend technologies, frameworks, architecture, dependencies, routing, styling system, and build tools.
3. Review all existing components, pages, assets, fonts, images, animations, and configuration files.
4. Read and follow existing project instructions, including:
   - `AGENTS.md`
   - `CLAUDE.md`
   - `GEMINI.md`
   - `.cursor/rules/`
   - GitHub Copilot instructions
   - Existing skills and development guidelines
   - Any other applicable AI coding instructions.
5. Reuse the existing architecture and coding conventions wherever appropriate.
6. Identify existing reusable components and avoid unnecessary duplication.
7. Do not overwrite or remove existing functionality without understanding its purpose.

Do not expose secrets, environment variables, API keys, credentials, or private configuration values in your analysis or output.

## 2. Reference Materials

Use these sources to understand my identity, professional background, and desired visual direction.

### My professional profiles

- Publishable contact and profile links are defined only in `src/content/site.ts` (`email`, `githubUrl`, `linkedinUrl`). Use that file for the live site; do not duplicate those values in other docs, prompts, or commits.

Review the GitHub and LinkedIn URLs from `site.ts` if accessible. Use them to understand my actual projects, repositories, technical interests, and professional identity.

Do not assume that every repository represents professional experience or production work.

### Design inspiration

- Behance: https://www.behance.net/search/projects/creative%20portfolio
- Reference portfolio: Uploaded `Kabir Sen Portfolio.html`

Use the uploaded HTML as a design inspiration reference, particularly for:
- Editorial typography.
- Premium layouts.
- Creative navigation.
- Project storytelling.
- Professional presentation.
- Section transitions.
- Content hierarchy.
- Contact presentation.

**Important:** The Kabir Sen portfolio is a fictional design concept. Do not reuse its name, employment history, companies, project names, statistics, testimonials, or other fictional content.

Take inspiration from the design approach, not its identity or content.

Additional visual inspiration:
- https://bruno-simon.com/
- https://itomdev.com/
- https://www.sabur-ahemad.com/
- https://devangwp.com/work/portfolio-site
- https://www.awwwards.com/websites/portfolio/
- https://www.cssdesignawards.com/
- https://godly.website/
- https://tympanus.net/codrops/

Do not copy any complete website. Develop an original visual identity.

## 3. My Actual Professional Identity and Content

Use my uploaded resume as the primary source of professional information.

### Personal and professional identity

- Name: Aryan Rajeshkumar Rana
- Professional title: Backend Software Engineer
- Location: Surat, Gujarat, India
- Professional experience: 2+ years, according to my resume.
- Current/most recent listed employer: Uniqual ITech.
- Primary specialization: Backend engineering using Node.js, NestJS, Express.js, and TypeScript.

My portfolio should communicate that I am a backend-focused engineer who enjoys building scalable applications, designing APIs and database architectures, integrating third-party services, and exploring emerging technologies.

Do not change my professional identity into a UI/UX designer or a frontend specialist.

### Professional experience

**Uniqual ITech — Software Developer**

August 2024 – Present, as listed in my resume.

Use the actual responsibilities documented in my resume:
- Backend module development and maintenance.
- Business logic and application workflows.
- Database schema design and query optimization.
- PostgreSQL, MySQL, and MongoDB.
- Authentication and authorization.
- Payment gateway integrations.
- Real-time communication using Socket.IO.
- AI-assisted product data processing using OpenAI and DeepSeek APIs.
- Production debugging and system enhancements.
- Collaboration with frontend developers and cross-functional teams.
- Mentoring junior developers.

Present this experience through a clear professional timeline.

Do not invent promotions, leadership titles, employment dates, client names, or performance metrics.

### Featured projects

Use these two projects as the primary featured projects.

**1. Drive2Deliver**

Category: On-demand multi-vendor delivery platform.

Technologies:
- NestJS
- TypeScript
- PostgreSQL
- Socket.IO
- Stripe
- Deeplink

Showcase the actual work documented in my resume:
- Backend services for a construction materials marketplace and delivery platform.
- REST APIs for products, orders, vendors, drivers, delivery scheduling, and payments.
- Order lifecycle management.
- Real-time communication and notifications.
- Automated workflows using cron jobs.
- Stripe integration.
- AI-powered bulk product processing using OpenAI and DeepSeek.
- Database architecture and SQL query optimization.

**2. SIMO**

Category: Mentorship and professional networking platform.

Technologies:
- Node.js
- NestJS
- TypeScript
- MySQL
- TypeORM
- Stripe
- Agora SDK
- JWT

Showcase:
- Mentor and mentee onboarding.
- Role switching.
- Profile management.
- Personalized recommendations.
- Real-time communication using Agora.
- Stripe payment and subscription management.
- JWT authentication.
- Database operations using MySQL and TypeORM.

Do not invent project URLs, screenshots, client names, business metrics, or claims about ownership.

If a project image or demo is unavailable, create a visually appealing project presentation using original abstract graphics, technical diagrams, or clearly identified placeholders.

### Technical arsenal

Organize my skills into meaningful categories.

**Programming**
- JavaScript
- TypeScript

**Backend**
- Node.js
- NestJS
- Express.js
- REST APIs
- Socket.IO
- WebSockets
- Cron Jobs

**Databases**
- PostgreSQL
- MySQL
- MongoDB
- TypeORM
- Database Design
- SQL Optimization
- Indexing

**Authentication and Security**
- JWT
- Passport.js
- OAuth
- Role-Based Access Control

**Integrations**
- Stripe
- Razorpay
- Agora SDK
- Apple Login
- Google Login
- OTP
- Push Notifications
- In-App Purchases

**Development Tools**
- Git
- GitHub
- GitLab
- Swagger
- Postman
- VS Code
- Cursor IDE
- Antigravity

**Server Technologies**
- PM2
- Linux
- Nginx

Present these as technologies and tools documented in my resume. Do not assign arbitrary proficiency percentages or claim expert-level knowledge without evidence.

## 4. Website Content Architecture

Design the portfolio around the following sections.

You may improve the order or introduce additional sections if they genuinely improve the experience.

### A. Hero / Introduction

Create a distinctive cinematic hero section.

It should immediately communicate:
- Who I am.
- What I specialize in.
- What kind of engineering problems I enjoy solving.
- Where visitors can explore my work.

Potential messaging direction:

"Building scalable digital experiences, one system at a time."

Or develop a stronger original headline based on my actual professional identity.

Include:
- My name.
- Backend Software Engineer title.
- Short professional introduction.
- GitHub link.
- LinkedIn link.
- Contact CTA.
- Resume download CTA, if the resume can be made publicly available.
- An interesting visual identity.

Avoid generic statements such as "I am a passionate developer" unless supported by meaningful context.

### B. About Me

Create a storytelling-oriented introduction.

Communicate:
- My backend engineering journey.
- My interest in software architecture.
- My approach to solving technical problems.
- My interest in scalable systems and modern technologies.
- My curiosity about AI and emerging technology.

Keep the tone professional, natural, and authentic.

### C. Technical Arsenal

Create an interactive skills section.

Possible visual directions:
- Technical ecosystem.
- Interactive technology cards.
- Skills constellation.
- Categorized technical toolkit.
- Interactive system architecture map.

Make the information easy to scan.

Do not make technologies look like game statistics or arbitrary proficiency scores.

### D. Professional Experience

Create a clean timeline or editorial experience layout.

Present Uniqual ITech and my actual responsibilities.

Use meaningful visual hierarchy and concise achievement-oriented descriptions without inventing numerical achievements.

### E. Featured Projects

Make this one of the strongest sections.

Present Drive2Deliver and SIMO using premium project showcase layouts.

Each project should include:
- Project name.
- Short description.
- Business context.
- My contribution.
- Technologies used.
- Key engineering challenges.
- Important features.
- Architecture or technical workflow visualization where useful.
- GitHub/demo links only when verified.

Use GSAP ScrollTrigger selectively for project transitions or pinned showcases.

The projects should communicate engineering depth, not just visual design.

### F. Learning & Growth

Create a separate section that distinguishes professional skills from technologies I am currently learning.

Currently learning, according to my resume:
- Docker
- Redis
- AWS
- CI/CD

Additional learning interests from my career interests:
- System Design.
- Scalable Distributed Systems.
- Backend Architecture.
- Database Optimization.
- DevOps and Cloud Technologies.
- AI Integration.
- AI-Assisted Software Development.

Organize the section into:
1. Currently Learning.
2. Engineering Concepts.
3. Areas I Want to Explore.
4. Future Technical Interests.

Do not describe a learning-stage technology as production expertise.

If a technology's learning status is unclear, flag it for confirmation instead of guessing.

### G. Interests & Beyond Code

I want the portfolio to communicate more than my job title.

Explore visual categories such as:
- Technology and innovation.
- AI and emerging technologies.
- Anime-inspired visual creativity.
- Creative inspiration.
- Personal interests and hobbies.

Anime references can influence the visual language, but the portfolio must remain a professional engineering portfolio.

Do not claim that I participate in particular hobbies, communities, sports, or activities unless confirmed.

If personal interests are not established by my materials, create a proposed content structure and mark the missing details for my review.

### H. Achievements & Milestones

Include this section only when actual, verifiable information is available.

Potential content:
- Education.
- Professional milestones.
- Significant project contributions.
- Technical accomplishments.
- Certifications, if verified.

My resume confirms:
- Bachelor of Engineering in Computer Engineering.
- C. K. Pithawala College of Engineering & Technology (GTU).
- 2020–2024.
- CGPA: 7.89.

Do not fabricate awards, certifications, rankings, or numerical achievements.

### I. Contact & Connect

Create a strong final CTA.

Include:
- Professional email, GitHub, and LinkedIn from `src/content/site.ts` (single source of truth for facts shown on the site).

Use a professional contact experience.

Do not publish my phone number, date of birth, or other personal information from my resume unless I explicitly approve it.

## 5. Creative Direction and Visual Identity

The website should combine three visual directions:

**Direction 1 — Anime-inspired storytelling**

Take selective inspiration from:
- Demon Slayer.
- Jujutsu Kaisen.
- Attack on Titan.

Use these as visual inspiration only:
- Cinematic atmosphere.
- Dramatic lighting.
- Energy particles.
- Subtle motion trails.
- Atmospheric backgrounds.
- Layered visual compositions.
- Strong contrast.
- Cinematic transitions.

Do not use copyrighted anime characters, official logos, screenshots, or copyrighted artwork without appropriate permission.

Prefer original graphics and abstract effects inspired by the visual atmosphere.

**Direction 2 — Premium creative developer portfolios**

Take inspiration from:
- Bruno Simon's immersive 3D storytelling.
- ITom's creative presentation.
- Awwwards-level typography and layouts.
- Godly's modern website compositions.
- Codrops' experimental interaction techniques.

**Direction 3 — Professional engineering identity**

Maintain:
- Excellent readability.
- Strong information architecture.
- Clear project explanations.
- Recruiter-friendly navigation.
- Professional typography.
- Clear contact information.

The result should feel premium, cinematic, technically sophisticated, and personal.

## 6. Selective Animation Strategy

Do not animate every section.

Animations must support the content and improve the experience.

Use the following technologies only when justified by the existing stack and performance budget.

**GSAP + ScrollTrigger**
- Cinematic hero entrance.
- Selected scroll storytelling.
- Featured project transitions.
- A small number of pinned sections where genuinely useful.

**Lenis**
- Smooth scrolling.
- Proper integration with GSAP's ticker/ScrollTrigger if required.
- Correct handling of navigation and browser scroll behavior.

**Three.js / React Three Fiber**
- One or two carefully selected 3D experiences.
- Hero visual or interactive technical visualization.
- Lazy-load expensive 3D assets.
- Provide a non-3D fallback.

Do not introduce a large 3D experience simply because it looks impressive.

**Motion**
- Interactive UI elements.
- Component transitions.
- Navigation interactions.
- Small interface animations.

**CSS**
- Hover states.
- Micro-interactions.
- Lightweight visual effects.
- Focus and active states.

### Animation principles

1. Animation must never obstruct reading.
2. Avoid excessive parallax.
3. Avoid unnecessary cursor-following effects.
4. Avoid scroll-jacking.
5. Avoid animations that make mobile navigation difficult.
6. Support `prefers-reduced-motion`.
7. Ensure animations do not cause layout shifts.
8. Use GPU-friendly transforms where appropriate.
9. Clean up GSAP timelines, observers, and event listeners.
10. Ensure all interactions work without animation.

### Performance

The portfolio must remain fast despite its visual complexity.

Pay attention to:
- Lazy loading.
- Dynamic imports.
- Image optimization.
- Font loading.
- Code splitting.
- 3D asset size.
- Animation cleanup.
- Bundle size.
- Core Web Vitals.

Do not install every animation library by default. Choose the smallest appropriate set.

## 7. Responsive Design and Accessibility

Design and test for:
- Desktop.
- Laptop.
- Tablet.
- Mobile.

The mobile experience must be intentionally designed, not just a compressed desktop layout.

Ensure:
- Responsive typography.
- Accessible navigation.
- Keyboard support.
- Visible focus states.
- Sufficient color contrast.
- Semantic HTML.
- Accessible labels.
- Meaningful image alt text.
- Reduced-motion support.
- No horizontal overflow.
- Touch-friendly interactions.

If a desktop animation is unsuitable for mobile, provide a simpler mobile alternative.

## 8. Technical Implementation Standards

Follow the existing project architecture.

Before introducing dependencies:
1. Check existing installed packages.
2. Verify framework compatibility.
3. Check whether an existing library already solves the requirement.
4. Explain why a new dependency is necessary.

Implementation should prioritize:
- Reusable components.
- Clear separation of concerns.
- Maintainable architecture.
- Type safety.
- Clean naming.
- Consistent styling.
- Responsive components.
- Reusable animation utilities.
- Performance-conscious rendering.

Avoid:
- Giant components.
- Unnecessary abstractions.
- Duplicate animation logic.
- Hardcoded repeated content.
- Unnecessary dependencies.
- Unused assets.
- Console errors.
- Placeholder content presented as real information.

If the existing application has a backend, do not modify backend functionality unless the portfolio requirements genuinely require it.

Do not introduce a database or CMS just to display static portfolio content.

## 9. Content Authenticity and Missing Information

This is mandatory.

Use the resume and verified profile information as the source of truth.

Classify information as:

- Verified: directly supported by my resume or professional profiles.
- Proposed: suggested content or design direction.
- Needs Confirmation: personal information or claims that are not verified.

Never invent:
- Professional achievements.
- Certifications.
- Employment history.
- Technical expertise.
- Client names.
- Testimonials.
- Project statistics.
- Revenue or user numbers.
- Personal hobbies.
- Awards.
- Project ownership claims.

Where information is missing, use clearly marked placeholders in the planning document and ask me to confirm it.

Do not silently convert proposed content into factual portfolio copy.

## 10. Mandatory Planning Phase — Do Not Implement Yet

Before writing or modifying application code, prepare a complete implementation proposal.

The proposal must contain:

### A. Existing Project Audit
- Current project architecture.
- Frontend and backend stack.
- Existing routes and pages.
- Existing reusable components.
- Existing dependencies.
- Existing assets.
- Existing design system.
- Existing AI instructions and development rules.

### B. Content Audit
Prepare a table containing:

| Section | Content Available | Source | Missing Information |
|---|---|---|---|
| Hero | Available / Partial | Resume / Profile | Identify gaps |
| About | Available / Partial | Resume / Profile | Identify gaps |
| Skills | Available | Resume | Identify gaps |
| Experience | Available | Resume | Identify gaps |
| Projects | Available | Resume / GitHub | Identify gaps |
| Learning | Available | Resume | Identify gaps |
| Interests | Partial | User-provided direction | Ask for confirmation |
| Achievements | Partial | Resume | Identify gaps |
| Contact | Available | Resume / Profiles | Identify gaps |

### C. Final Website Architecture

For every section, describe:
- Purpose.
- Content.
- Layout.
- Visual treatment.
- Components required.
- Desktop behavior.
- Mobile behavior.
- Navigation behavior.

### D. Animation Plan

Prepare a section-wise animation matrix:

| Section | Animation | Technology | Desktop | Mobile |
|---|---|---|---|---|
| Hero | Cinematic entrance | GSAP | Detailed | Simplified |
| About | Subtle reveal | Motion/CSS | Yes | Yes |
| Skills | Interactive cards | Motion/CSS | Yes | Yes |
| Experience | Timeline reveal | GSAP/CSS | Yes | Simplified |
| Projects | Scroll storytelling | GSAP | Yes | Simplified |
| Learning | Lightweight interactions | CSS/Motion | Yes | Yes |
| Interests | Atmospheric effects | CSS | Yes | Simplified |
| Contact | Subtle CTA interaction | CSS/Motion | Yes | Yes |

Modify this matrix according to the actual design proposal.

### E. Visual Design System

Define:
- Color palette.
- Typography.
- Font hierarchy.
- Spacing.
- Layout grid.
- Border and radius system.
- Background treatment.
- Card design.
- Iconography.
- Image direction.
- Navigation.
- Responsive breakpoints.

### F. Component Architecture

Propose:
- Page structure.
- Section components.
- Shared components.
- Animation utilities.
- Data/content structure.
- Asset organization.

Include the proposed file/folder structure.

### G. Dependencies

List:
- Existing dependencies to reuse.
- New dependencies proposed.
- Why each new dependency is needed.
- Performance and maintenance considerations.

### H. Implementation Roadmap

Break implementation into logical phases, with deliverables and verification criteria for each phase.

### I. Risks and Missing Information

List:
- Missing personal details.
- Missing project screenshots.
- Missing project URLs or demos.
- Unverified GitHub details.
- Performance risks.
- Accessibility risks.
- Technical limitations.

## 11. Approval Gate

**STOP after completing the planning phase.**

Do not:
- Modify source code.
- Create or delete components.
- Install dependencies.
- Change project configuration.
- Modify routing.
- Replace existing pages.
- Start animation implementation.
- Make database changes.

First present the complete proposal for my review.

Ask for approval before implementation.

If I request changes, update the proposal and present the revised version.

Only after I explicitly approve the architecture, content, and animation strategy may you proceed with implementation.

## 12. Implementation and Final Review — After Approval Only

Once approved, implement the portfolio in manageable phases.

After implementation:

1. Review every section against the approved architecture.
2. Verify all professional content against the resume and confirmed information.
3. Verify all project descriptions and technologies.
4. Test all navigation and external links.
5. Test desktop, tablet, and mobile layouts.
6. Test animations on desktop and mobile.
7. Verify reduced-motion behavior.
8. Check accessibility and keyboard navigation.
9. Run the project's available lint, typecheck, tests, and production build.
10. Review console errors and warnings.
11. Check performance and unnecessary dependencies.
12. Remove unused code, assets, and animations.
13. Fix issues discovered during review.
14. Document any remaining limitations.

Do not claim a test passed unless it was actually executed.

Finally, provide:
- Summary of implemented sections.
- Components and files created or modified.
- Dependencies added or removed.
- Animation implementation summary.
- Tests and build results.
- Accessibility and performance review.
- Remaining missing information.
- Any items requiring my confirmation.

---

## Final Design Goal

Create a portfolio that makes visitors think:

"This person understands backend engineering, builds real software systems, keeps learning modern technologies, and has a distinctive creative perspective."

The website should be visually memorable without sacrificing professional credibility.

**Professional identity first. Creative storytelling second. Animation only where it adds real value.**

Start with the project audit and planning proposal. Wait for my approval before implementation.