# DharoHive Architecture

## System Overview

DharoHive is a full-stack web application that provides an immersive 3D virtual museum experience with browser-based Augmented Reality (AR).

The system follows a modular client-server architecture using the MERN stack. The frontend is responsible for rendering the user interface and interactive 3D scenes, while the backend manages authentication, museum content, user data, and application services.

The application is designed around a Hybrid Gallery Architecture.

Instead of loading the entire museum into a single 3D scene, the application loads only one gallery scene at a time. This approach reduces memory usage, improves loading speed, and provides better scalability as the number of galleries and artifacts increases.

The architecture separates the application into independent modules including:

- Public Website
- Authentication
- Museum Lobby
- Gallery System
- Artifact System
- Search
- Audio Guide
- AR Viewer
- Favorites
- User Profile
- Admin Dashboard
- Analytics

Each module has clearly defined responsibilities and communicates through REST APIs provided by the backend.

The project is designed to support future expansion without requiring major architectural changes.

---

# Architectural Principles

DharoHive is designed using the following architectural principles:

## 1. Modular Design

Every major feature is developed as an independent module.

Examples include:

- Authentication
- Museum Lobby
- Gallery System
- Artifact System
- AR Viewer
- Admin Dashboard

Each module should be reusable, maintainable, and independently expandable.

---

## 2. Separation of Concerns

Frontend, Backend, Database, Assets, and Business Logic remain independent.

The frontend never communicates directly with the database.

All communication must pass through secure REST APIs.

---

## 3. Scalability

The architecture must support adding new galleries, artifacts, and future modules without restructuring the application.

---

## 4. Performance First

The application should prioritize fast loading and efficient memory usage.

Only one 3D gallery scene is loaded into memory at any time.

Models, textures, and audio should be loaded only when required.

---

## 5. Maintainability

Code should remain organized into small reusable modules instead of large files.

Every component should have a single responsibility.

---

## 6. Security

Authentication is handled using JWT.

Administrative operations require authorization.

Sensitive information is never exposed to the frontend.

---

# High-Level System Architecture

DharoHive follows a layered architecture where each layer has a clearly defined responsibility.

## Presentation Layer

Responsible for the user interface.

Includes:

- Landing Website
- Authentication Pages
- Museum Lobby
- Gallery Scenes
- Artifact Information Panels
- Admin Dashboard

This layer communicates only with the Backend API.

---

## Application Layer

Responsible for business logic.

Includes:

- Authentication
- Gallery Management
- Artifact Management
- Search
- Favorites
- Audio Guide
- AR Services

This layer processes user requests and communicates with the database.

---

## Data Layer

Responsible for persistent storage.

Stores:

- Users
- Galleries
- Artifacts
- Favorites
- Analytics
- Settings

MongoDB is used as the primary database.

---

## Asset Layer

Responsible for all static resources.

Includes:

- GLB Models
- Images
- Audio Files
- HDR Environments
- Textures
- Icons

Assets are loaded only when required.

---

## Performance Layer

Responsible for maintaining smooth user experience.

Includes:

- Lazy Loading
- Scene Preloading
- Route-based Loading
- Asset Caching
- Memory Cleanup
- Loading Progress Indicators

---

# Frontend Architecture

The frontend is built using React and follows a feature-based architecture.

Instead of organizing files only by type, the application is organized into feature modules.

Each feature contains its own components, pages, hooks, services, and related logic where appropriate.

Core frontend responsibilities include:

- Rendering the user interface
- Managing application state
- Handling navigation
- Rendering 3D museum scenes
- Communicating with backend APIs
- Managing authentication state
- Displaying loading states
- Providing responsive layouts

The frontend is divided into the following major feature modules:

- Authentication
- Landing Website
- Museum Lobby
- Gallery
- Artifact
- Audio Guide
- AR Viewer
- Favorites
- User Profile
- Admin Dashboard

Shared resources such as reusable UI components, utility functions, hooks, layouts, and API services remain independent of feature modules.

This architecture improves scalability, maintainability, and code readability.

---

# Backend Architecture

The backend is built using Node.js and Express.js following a modular REST API architecture.

Its primary responsibility is to manage business logic, authentication, database communication, and secure access to museum resources.

The backend does not render user interfaces. Instead, it provides structured JSON responses that are consumed by the React frontend.

Core backend responsibilities include:

- User Authentication
- Authorization
- Gallery Management
- Artifact Management
- Search Services
- Favorites Management
- User Profile Management
- Analytics Collection
- Admin Operations

The backend is organized into independent modules including:

- Routes
- Controllers
- Models
- Middleware
- Services
- Utilities

Every request follows the following flow:

Client Request
→ Route
→ Controller
→ Service
→ Database
→ Response

Authentication and authorization middleware are executed before protected operations.

This architecture improves scalability, testing, maintainability, and future expansion.

---

# Asset Management Architecture

DharoHive separates application code from static assets to improve maintainability and loading performance.

Assets include:

- GLB Models
- Images
- Audio Guides
- HDR Environment Maps
- Textures
- Icons
- Fonts

The project uses a hybrid asset strategy.

Default museum assets are packaged with the frontend for fast loading and offline-friendly deployment.

Assets uploaded through the Admin Dashboard are managed by the backend and referenced through the database.

Only the assets required for the active gallery are loaded.

When the user leaves a gallery, unused assets should be released from memory whenever possible.

This strategy minimizes memory usage while improving loading speed and scalability.