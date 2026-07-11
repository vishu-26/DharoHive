# Coding Standards

## Overview

This document defines the development standards followed throughout the DharoHive project.

Every contributor should follow these rules to maintain consistency, readability, and scalability.

---

# General Rules

- Write clean and readable code.
- Keep files small and focused.
- Avoid duplicate code.
- Prefer reusable components.
- Follow feature-based architecture.

---

# React Standards

## Components

- One component = One responsibility.
- Components use PascalCase.

Example

GalleryCard.jsx

ArtifactPanel.jsx

MuseumNavbar.jsx

---

## Hooks

Hooks use camelCase.

Examples

useAuth.js

useGallery.js

useAudio.js

---

## Variables

Use camelCase.

Example

galleryName

artifactData

currentUser

---

## Constants

Use UPPER_SNAKE_CASE.

Example

MAX_UPLOAD_SIZE

API_BASE_URL

DEFAULT_GALLERY

---

# Backend Standards

## Routes

Routes only receive requests.

Business logic should never exist inside route files.

---

## Controllers

Controllers handle:

- Request validation
- Calling services
- Returning responses

---

## Services

Services contain:

- Business logic
- Database operations
- Processing

---

## Models

Models define MongoDB schemas only.

---

# API Standards

- Use REST principles.
- Return consistent JSON.
- Handle errors gracefully.
- Use HTTP status codes correctly.

---

# Folder Rules

Every feature has its own folder.

Avoid dumping unrelated files into shared folders.

---

# Three.js Rules

- Dispose unused geometries.
- Dispose unused materials.
- Dispose unused textures.
- Load only required assets.
- Use lazy loading for galleries.

---

# Performance Rules

- Lazy load React pages.
- Lazy load gallery scenes.
- Compress textures.
- Optimize GLB models.
- Minimize re-renders.

---

# Git Rules

- One feature per commit.
- Write meaningful commit messages.
- Push only working code.
- Never commit secrets or environment variables.

---

# Documentation Rules

Every major feature should include:

- Purpose
- Dependencies
- Related API
- Future improvements

---

# Naming Conventions

Components

PascalCase

GalleryScene.jsx

ArtifactCard.jsx

Hooks

camelCase

useGallery.js

useUser.js

Folders

lowercase

gallery

artifact

authentication

Files

Use descriptive names.

Avoid abbreviations unless widely understood.

---

# Error Handling

- Never ignore errors.
- Display user-friendly messages.
- Log useful debugging information during development.
- Prevent application crashes whenever possible.

---

# Project Philosophy

DharoHive prioritizes:

1. Clean Architecture
2. Premium User Experience
3. Smooth Performance
4. Maintainable Code
5. Scalable Design

Every implementation decision should support these principles.