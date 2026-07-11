# User Flow

## Overview

This document defines how different types of users interact with the DharoHive platform.

The application supports three primary user roles:

- Guest Visitor
- Registered User
- Administrator

Each user follows a different journey based on permissions and available features.

---

# Guest User Flow

Landing Page
↓
Browse About Page
↓
Browse Features
↓
Gallery Preview
↓
Continue as Guest OR Login/Register
↓
Museum Lobby (Limited Access)
↓
View Gallery Preview
↓
Explore Selected Gallery
↓
View Artifact Information
↓
Return to Lobby

Guest users cannot:

- Save Favorites
- Access User Profile
- Access Admin Features
- Submit Reviews

---

# Registered User Flow

Landing Page
↓
Login
↓
Museum Lobby
↓
Select Gallery
↓
Gallery Preview
↓
Assets Preload
↓
Enter Gallery
↓
Explore 3D Museum
↓
Select Artifact
↓
Artifact Information Panel
↓
Listen to Audio Guide
↓
Launch AR (Supported Devices)
↓
Add to Favorites
↓
Return to Lobby
↓
Logout

---

# Administrator Flow

Login
↓
Admin Dashboard
↓
Manage Galleries
↓
Manage Artifacts
↓
Manage Categories
↓
Upload Models
↓
Save as Draft
↓
Preview
↓
Publish
↓
View Analytics
↓
Logout

---

# Error Flow

404 Page
↓
Return Home

Unauthorized Access
↓
Login Page

Model Loading Failure
↓
Retry Loading
OR
Return to Lobby

Network Failure
↓
Display Friendly Error
↓
Retry Request

---

# Navigation Rules

- Public pages are accessible without authentication.
- Guest users have limited museum access.
- Registered users have full visitor functionality.
- Administrator routes require authentication and authorization.
- Every gallery returns users to the Museum Lobby after exit.