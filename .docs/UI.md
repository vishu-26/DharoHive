# DharoHive UI

## Overview

<!-- TODO: Design goals and user experience principles -->

## Design System

### Colors

<!-- TODO: Color palette -->

### Typography

<!-- TODO: Font families, sizes, and weights -->

### Spacing & Layout

<!-- TODO: Grid, spacing scale, and breakpoints -->

### Components

<!-- TODO: Reusable UI component inventory -->

## Pages & Routes

### Public Pages

| Page | Route | Purpose |
|------|-------|---------|
| Landing Page | / | Welcome page of DharoHive |
| About | /about | About the museum |
| Features | /features | Features of the project |
| Gallery Preview | /gallery-preview | Preview museum galleries |
| Contact | /contact | Contact information |
| Login | /login | User login |
| Register | /register | User registration |

---

### User Pages

| Page | Route | Purpose |
|------|-------|---------|
| Museum Lobby | /lobby | Main museum entrance |
| Gallery | /gallery/:id | Open selected gallery |
| Artifact Details | /artifact/:id | Artifact information |
| Favorites | /favorites | Saved artifacts |
| Profile | /profile | User profile |
| Settings | /settings | User settings |

---

### Admin Pages

| Page | Route | Purpose |
|------|-------|---------|
| Dashboard | /admin | Admin dashboard |
| Manage Galleries | /admin/galleries | Manage galleries |
| Manage Artifacts | /admin/artifacts | Manage artifacts |
| Manage Users | /admin/users | Manage users |
| Analytics | /admin/analytics | View statistics |

---

### Error Pages

| Page | Route | Purpose |
|------|-------|---------|
| 404 | * | Page not found |
| Unauthorized | /unauthorized | Access denied |

### Page Name

<!-- TODO: Route, purpose, and key elements -->

## User Flows

### 1. Guest User

Landing Page
→ Browse About Page
→ Browse Features
→ Preview Galleries
→ Login/Register
OR
→ Continue as Guest
→ Museum Lobby (Limited Access)

---

### 2. Registered User

Login
→ Museum Lobby
→ Select Gallery
→ Explore 3D Gallery
→ Click Artifact
→ View Artifact Information
→ Listen to Audio Guide
→ Launch AR (Supported Artifacts)
→ Add to Favorites
→ Return to Lobby
→ Logout

---

### 3. Admin User

Login
→ Admin Dashboard
→ Manage Galleries
→ Manage Artifacts
→ Manage Users
→ View Analytics
→ Logout

---

### Navigation Rules

- Public pages are accessible to everyone.
- Guests can explore the museum with limited features.
- Registered users have full museum access.
- Only Admin users can access the Admin Dashboard.

## Accessibility

<!-- TODO: WCAG targets and accessibility guidelines -->

## Responsive Behavior

<!-- TODO: Mobile, tablet, and desktop breakpoints -->

## State Management

<!-- TODO: Client-side state approach -->

## Loading & Error States

<!-- TODO: UX patterns for async and error scenarios -->

## Internationalization

<!-- TODO: i18n strategy (if applicable) -->
