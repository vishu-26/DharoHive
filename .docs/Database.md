# DharoHive Database Design

## Database Overview

DharoHive uses MongoDB as its primary database.

The database stores all persistent information required by the application, including users, museum galleries, artifacts, user interactions, and administrative data.

The database is designed with the following objectives:

- Scalability
- Maintainability
- Fast querying
- Easy expansion
- Secure data storage

Every major feature of the application has its own logical collection.

Collections remain independent but are connected using document references where appropriate.

This approach allows future expansion without redesigning the database.

---

# Database Collections

DharoHive is divided into the following primary collections:

## Users

Stores user accounts, authentication details, profile information, and roles.

---

## Galleries

Stores information about each museum gallery including title, description, banner, thumbnail, and visibility status.

---

## Artifacts

Stores detailed information for every museum artifact including its 3D model, images, audio guide, category, and gallery reference.

---

## Categories

Stores reusable artifact categories that help organize exhibits across multiple galleries.

---

## Favorites

Stores artifacts bookmarked by users for quick access.

---

## Visits

Stores visitor analytics including visited galleries, viewed artifacts, session information, and timestamps.

---

## Reviews

Stores ratings and user feedback for museum artifacts.

---

## Settings

Stores application-wide configuration including featured gallery, homepage content, theme settings, and future museum options.