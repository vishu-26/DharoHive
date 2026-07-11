# DharoHive Roadmap

> **Project:** DharoHive – 3D Virtual Museum with Augmented Reality  
> **Stack:** MERN (MongoDB, Express, React, Node.js)  
> **Current Phase:** Phase 0 – Planning & Architecture  
> **Workflow:** Plan → Review → Implement → Test

---

## 1. Project Vision

DharoHive is a modern web-based virtual museum that allows users to explore cultural and historical artifacts inside a fully interactive 3D environment.

Visitors can freely navigate through museum galleries, interact with exhibits, read detailed information, listen to audio guides, and experience selected artifacts in Augmented Reality (AR).

The application is designed as both a college major project and a professional portfolio project, emphasizing clean architecture, scalability, accessibility, and an immersive user experience.

**Long-term goal:** Deliver a production-quality virtual museum platform that demonstrates modern full-stack web development, interactive 3D graphics, and browser-based Augmented Reality while maintaining clean software architecture and excellent user experience.

---

## 2. Project Scope

### In Scope (v1 / MVP)

- User authentication and role-based access
- Interactive 3D museum walkthrough with multiple galleries
- Artifact display with detailed information panels
- Optimized GLB model rendering in the browser
- Basic search and category browsing
- Audio guide support for selected exhibits
- Augmented Reality viewing for selected artifacts
- Admin dashboard for museum content management
- RESTful API backed by MongoDB
- Responsive, accessible web interface

### Scope Boundaries

- Single museum instance (not a multi-tenant platform in v1)
- Web-first delivery (browser-based; no native mobile apps in v1)
- Curated content managed through the admin panel (not user-generated exhibits)
- English-language interface for the initial release

---

## 3. Target Users

| User Segment | Description | Primary Need |
|---|---|---|
| **General Visitors** | Students, tourists, culture enthusiasts, casual learners | Explore artifacts immersively without visiting a physical museum |
| **Educators & Students** | Teachers and learners using the museum for study or assignments | Access structured, readable information about historical and cultural items |
| **Researchers & Enthusiasts** | People seeking deeper context on specific artifacts or periods | Search, browse by category, and review detailed exhibit metadata |
| **Museum Administrators** | Staff or project owners managing museum content | Create, update, and organize galleries, artifacts, and media assets |
| **Portfolio Reviewers** | Recruiters, instructors, and technical evaluators | Assess full-stack, 3D, and AR capabilities in a polished demo |

---

## 4. User Roles

### Visitor (Authenticated User)

- Register and log in
- Navigate the 3D museum environment
- View galleries and artifact details
- Use search and category filters
- Listen to audio guides
- Save favorite artifacts
- Launch AR experiences for supported artifacts

### Admin

- All visitor capabilities
- Manage galleries (create, edit, archive)
- Manage artifacts (metadata, media, 3D model associations)
- Manage categories and exhibit organization
- Upload and associate GLB models, images, and audio files
- Publish or unpublish content

### Guest (Unauthenticated — Optional for MVP)

- Limited preview of public galleries or landing content
- Prompted to register or log in for full interaction

> **Note:** Role enforcement and guest access policy will be finalized during Phase 0 planning review.

---

## 5. Core Features

| Feature | Description |
|---|---|
| **Authentication** | Secure registration, login, and session management using JWT |
| **3D Museum Environment** | Immersive gallery spaces rendered with React Three Fiber and Three.js |
| **Gallery Navigation** | Move between rooms and zones within the virtual museum |
| **Artifact Exhibits** | Display artifacts with titles, descriptions, historical context, and media |
| **GLB Model Rendering** | Load and display optimized 3D models with PBR materials |
| **Camera Navigation** | Intuitive first-person or orbit-style movement through the scene |
| **Information Panels** | Contextual UI overlays for reading exhibit details without leaving the scene |
| **Audio Guide** | Optional narration or ambient audio tied to specific artifacts or galleries |
| **Search** | Find artifacts by name, keyword, or category |
| **Categories** | Browse exhibits organized by theme, era, or culture |
| **Favorites** | Save artifacts to a personal list for quick revisit |
| **Guided Tour** | Structured path through highlighted exhibits (stretch goal within core module planning) |
| **AR Viewer** | View selected artifacts in Augmented Reality via WebXR (with fallback strategy) |
| **Admin Dashboard** | Web interface for content and asset management |

---

## 6. Future Enhancements

Features planned for post-MVP releases. Not part of v1 delivery.

| Enhancement | Rationale |
|---|---|
| **Multi-language support (i18n)** | Reach broader audiences beyond English-speaking users |
| **Guided tour builder (admin)** | Allow admins to define custom tour paths dynamically |
| **Advanced analytics dashboard** | Track visitor engagement, popular exhibits, and session metrics |
| **Social sharing & embeddable exhibits** | Share individual artifacts or galleries via link or embed |
| **Commentary or curator notes** | Layer expert commentary on top of standard artifact info |
| **Virtual events & timed exhibitions** | Host temporary themed collections with start/end dates |
| **Collaborative or multiplayer visits** | Shared sessions where multiple users explore together |
| **Offline / PWA support** | Partial offline access for repeat visitors |
| **Native mobile apps** | Dedicated iOS/Android clients beyond the responsive web app |
| **Multi-museum / multi-tenant platform** | Support multiple institutions from a single deployment |
| **AI-powered exhibit recommendations** | Suggest artifacts based on browsing history and interests |
| **Accessibility enhancements beyond baseline** | Advanced screen-reader 3D alternatives, sign-language guides |

---

## 7. Development Phases (Phase 0 to Phase 7)

Each phase must be completed and reviewed before the next phase begins. No major feature work should start without an approved plan for that phase.

---

### Phase 0 – Planning & Architecture

**Status:** Active  
**Goal:** Establish project foundation through documentation, scope agreement, and architectural decisions before any application code is written.

**Focus areas:**
- Complete all planning documents in `.docs/`
- Define MVP boundaries and out-of-scope items
- Agree on folder structure, API surface, database schema outline, and UI direction
- Review and approve the roadmap, architecture, and coding rules

---

### Phase 1 – Backend Foundation

**Goal:** Stand up a secure, modular Express API with MongoDB connectivity and authentication.

**Focus areas:**
- Project scaffolding for the server
- Environment configuration and database connection
- User model and JWT-based authentication
- Core middleware (error handling, validation, CORS)
- Base API conventions and health-check endpoints
- Initial REST routes for users and authentication

---

### Phase 2 – Frontend Foundation

**Goal:** Establish the React client shell with routing, authentication flow, and shared UI patterns.

**Focus areas:**
- Project scaffolding for the client
- Application routing and layout structure
- Login, registration, and protected route handling
- API integration layer and global state approach
- Responsive base layout with Tailwind CSS
- Reusable UI component library foundations

---

### Phase 3 – 3D Museum Environment

**Goal:** Build the immersive 3D museum space that visitors navigate.

**Focus areas:**
- React Three Fiber scene setup
- HDRI environment and lighting configuration
- Gallery room layout and spatial structure
- GLB model loading pipeline with optimization considerations
- Camera controls and movement within the museum
- Performance baseline for 3D rendering

---

### Phase 4 – Museum Interaction Features

**Goal:** Connect the 3D environment to real museum content and visitor interactions.

**Focus areas:**
- Gallery and artifact data integration from the API
- Information panels and exhibit detail views
- Search and category browsing from within the museum UI
- Favorites functionality
- Audio guide playback for supported artifacts
- Guided tour flow (if included in MVP scope confirmation)

---

### Phase 5 – Augmented Reality

**Goal:** Enable browser-based AR viewing for selected artifacts.

**Focus areas:**
- WebXR AR session setup for supported devices and browsers
- AR artifact viewer component
- Fallback experience for unsupported environments
- Admin flagging of which artifacts support AR
- AR-specific UX (placement, scaling, exit flow)

---

### Phase 6 – Admin Dashboard

**Goal:** Provide administrators with a full content management interface.

**Focus areas:**
- Admin-only routes and layout
- Gallery CRUD operations
- Artifact CRUD operations with metadata and media associations
- Category management
- Asset upload workflow (images, audio, GLB references)
- Content publish/unpublish controls

---

### Phase 7 – Testing, Optimization & Deployment

**Goal:** Harden the application for production release and public demo.

**Focus areas:**
- End-to-end and integration testing across critical user flows
- 3D and AR performance optimization
- Accessibility audit and remediation
- Security review (auth, input validation, file uploads)
- Production deployment of client and server
- Documentation updates and demo preparation

---

## 8. Milestones

| # | Milestone | Phase | Success Criteria |
|---|---|---|---|
| M0 | **Planning Complete** | Phase 0 | All `.docs/` files reviewed and approved; MVP scope signed off |
| M1 | **API Online** | Phase 1 | Server runs locally; auth endpoints functional; database connected |
| M2 | **Client Shell Ready** | Phase 2 | User can register, log in, and reach protected pages |
| M3 | **3D Walkthrough Demo** | Phase 3 | User can navigate a rendered gallery space with at least one GLB model |
| M4 | **Interactive Museum Live** | Phase 4 | User can browse artifacts, read info panels, search, and save favorites |
| M5 | **AR Experience Working** | Phase 5 | At least one artifact viewable in AR on a supported device |
| M6 | **Admin CMS Complete** | Phase 6 | Admin can manage galleries, artifacts, and assets without code changes |
| M7 | **Production Release** | Phase 7 | Application deployed, tested, and demo-ready for portfolio presentation |

---

## 9. Deliverables for Each Phase

### Phase 0 Deliverables

- [ ] Completed `.docs/Roadmap.md` (this document)
- [ ] Completed `.docs/Architecture.md`
- [ ] Completed `.docs/FolderStructure.md`
- [ ] Completed `.docs/Database.md`
- [ ] Completed `.docs/API.md`
- [ ] Completed `.docs/UI.md`
- [ ] Completed `.docs/Assets.md`
- [ ] Completed `.docs/CodingRules.md`
- [ ] Approved MVP definition and out-of-scope list
- [ ] Phase 0 review sign-off before any code is written

### Phase 1 Deliverables

- [ ] Server project scaffold
- [ ] MongoDB connection established
- [ ] User registration and login API
- [ ] JWT authentication middleware
- [ ] Standardized API error response format
- [ ] Environment variable documentation
- [ ] API health-check endpoint

### Phase 2 Deliverables

- [ ] Client project scaffold
- [ ] Application routing structure
- [ ] Login and registration pages
- [ ] Protected route mechanism
- [ ] API service layer
- [ ] Base responsive layout and navigation
- [ ] Shared UI component foundations

### Phase 3 Deliverables

- [ ] React Three Fiber scene integrated into the client
- [ ] At least one gallery environment rendered
- [ ] GLB model loading demonstrated
- [ ] Camera navigation controls functional
- [ ] HDRI environment configured
- [ ] Documented 3D performance baseline

### Phase 4 Deliverables

- [ ] Gallery and artifact API integration in the 3D UI
- [ ] Information panel for exhibit details
- [ ] Search interface with results
- [ ] Category browsing
- [ ] Favorites add/remove and list view
- [ ] Audio guide playback for at least one artifact

### Phase 5 Deliverables

- [ ] AR-enabled artifact viewer
- [ ] WebXR session on supported browsers/devices
- [ ] Documented fallback for unsupported environments
- [ ] Admin-configurable AR eligibility per artifact

### Phase 6 Deliverables

- [ ] Admin dashboard layout and navigation
- [ ] Gallery management (create, edit, delete)
- [ ] Artifact management with full metadata
- [ ] Category management
- [ ] Media and 3D asset upload workflow
- [ ] Publish/unpublish content controls

### Phase 7 Deliverables

- [ ] Test coverage for critical user flows
- [ ] Performance optimization report for 3D and AR
- [ ] Accessibility review outcomes
- [ ] Production deployment (client + server + database)
- [ ] Updated documentation reflecting the shipped product
- [ ] Portfolio-ready demo script and walkthrough

---

## 10. Definition of MVP (Minimum Viable Product)

The MVP is the smallest complete version of DharoHive that demonstrates the project's core value proposition: **an interactive 3D virtual museum with artifact exploration, basic discovery tools, admin content management, and AR support.**

### MVP Must Include

| Capability | Included |
|---|---|
| User registration and login | Yes |
| JWT-based authenticated sessions | Yes |
| Interactive 3D museum with navigable galleries | Yes |
| Multiple galleries with distinct content | Yes |
| Artifact detail information (text, images) | Yes |
| GLB 3D model rendering for artifacts | Yes |
| Basic search by keyword or name | Yes |
| Category-based browsing | Yes |
| Admin dashboard for content management | Yes |
| Gallery and artifact CRUD via admin | Yes |
| AR viewing for at least one selected artifact | Yes |
| Responsive web UI | Yes |

### MVP May Defer (Acceptable Simplifications)

| Capability | MVP Stance |
|---|---|
| Guided tour | Simplified or deferred if time-constrained |
| Favorites | Include if Phase 4 schedule allows; otherwise post-MVP |
| Guest (unauthenticated) browsing | Optional; full access may require login |
| Audio guide | Include for at least one artifact; full coverage post-MVP |
| Advanced admin analytics | Deferred |

### MVP Success Definition

A reviewer can register, log in, walk through a 3D museum, inspect artifacts with meaningful information, search and browse by category, experience AR on a supported device, and an admin can add or edit content — all without manual database or code changes.

---

## 11. Out of Scope Features (v1)

The following are intentionally excluded from the first release. They may be reconsidered in future enhancement cycles.

| Feature | Reason for Exclusion |
|---|---|
| Native iOS or Android applications | Web-first strategy; responsive design covers mobile browsers |
| Multi-museum / multi-tenant architecture | Adds significant complexity beyond single-institution MVP |
| User-generated content or public artifact submissions | Requires moderation workflow not needed for curated museum demo |
| Real-time multiplayer / shared sessions | Complex networking layer outside MVP goals |
| Payment, ticketing, or e-commerce | Not aligned with portfolio/education use case |
| Live chat or visitor messaging | Out of scope for v1 social features |
| AI-generated descriptions or recommendations | Post-MVP enhancement |
| Full internationalization (i18n) | English-only for v1 to reduce scope |
| Offline / PWA mode | Requires additional caching strategy beyond MVP |
| Advanced analytics and visitor heatmaps | Admin analytics deferred to post-MVP |
| VR headset support (beyond AR) | WebXR AR is in scope; full VR is a separate effort |
| Blockchain or NFT-based artifact ownership | Not relevant to project goals |
| Automated 3D model generation | All models are curated and admin-uploaded |
| Email verification, password reset, OAuth login | May be added post-MVP; not required for demo MVP |
| Role beyond Visitor and Admin (e.g., Curator, Editor) | Two-role model sufficient for v1 |
| Public API for third-party integrations | Internal API only for v1 |

---

## Release Plan

| Release | Phases | Description |
|---|---|---|
| **v0.1 – Planning** | Phase 0 | Documentation and architecture approval |
| **v0.5 – Foundation** | Phases 1–2 | Backend and frontend scaffolding with auth |
| **v0.8 – Museum Beta** | Phases 3–4 | 3D environment with interactive content |
| **v0.9 – Feature Complete** | Phases 5–6 | AR and admin dashboard integrated |
| **v1.0 – MVP Launch** | Phase 7 | Tested, optimized, and deployed production release |

---

## Changelog Reference

Release notes and version history will be maintained in the project repository upon first tagged release (v1.0).
