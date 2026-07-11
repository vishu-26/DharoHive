# DharoHive API Design

## API Overview

DharoHive follows a RESTful API architecture.

The backend exposes secure HTTP endpoints that allow the frontend to communicate with application services.

All business logic remains on the server.

The frontend never communicates directly with the database.

Every request follows this flow:

Client
→ API Route
→ Controller
→ Service
→ Database
→ Response

The API is organized into independent modules based on application features.

Each module manages its own endpoints while following consistent request and response structures.

The API is designed to support future expansion without breaking existing functionality.

---

# API Modules

The backend API is organized into independent feature modules.

Each module is responsible for a specific area of the application.

## Authentication API

Responsible for:

- User Registration
- User Login
- User Logout
- Token Validation

---

## Gallery API

Responsible for:

- Gallery Information
- Gallery Listing
- Gallery Details

---

## Artifact API

Responsible for:

- Artifact Information
- Artifact Search
- Artifact Details

---

## Category API

Responsible for organizing artifacts into reusable categories.

---

## Favorites API

Responsible for saving and retrieving bookmarked artifacts.

---

## Profile API

Responsible for user profile management.

---

## Admin API

Responsible for museum administration including galleries, artifacts, users, and settings.

---

## Analytics API

Responsible for collecting visitor statistics and museum usage information.

---

## Search API

Responsible for searching galleries and artifacts.