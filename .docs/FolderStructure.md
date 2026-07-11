# Folder Structure

## Overview

DharoHive follows a feature-based architecture.

The project is divided into frontend, backend, shared resources, documentation, and static assets.

This structure improves:

- Scalability
- Maintainability
- Code Reusability
- Team Collaboration
- Feature Isolation

---

# Project Structure

```
DharoHive/
│
├── client/
├── server/
├── shared/
├── .docs/
├── README.md
└── PROJECT_CONTEXT.md
```

---

# Client Structure

```
client/
│
├── public/
│   └── assets/
│       ├── models/
│       ├── images/
│       ├── audio/
│       ├── hdr/
│       ├── textures/
│       ├── icons/
│       └── fonts/
│
└── src/
    ├── app/
    ├── features/
    │   ├── authentication/
    │   ├── landing/
    │   ├── lobby/
    │   ├── gallery/
    │   ├── artifact/
    │   ├── favorites/
    │   ├── profile/
    │   ├── admin/
    │   └── search/
    │
    ├── shared/
    │   ├── components/
    │   ├── hooks/
    │   ├── services/
    │   ├── utils/
    │   └── constants/
    │
    ├── scenes/
    ├── layouts/
    ├── routes/
    └── styles/
```

---

# Server Structure

```
server/
│
└── src/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── services/
    ├── utils/
    └── uploads/
        ├── models/
        ├── images/
        └── audio/
```

---

# Shared Directory

The shared directory stores resources that may be reused by both frontend and backend in the future.

Examples:

- Constants
- Validation Schemas
- Shared Utilities
- Configuration Files

---

# Documentation Directory

The `.docs` folder contains all planning and architecture documents.

No source code should be stored inside this directory.

---

# Folder Naming Rules

- Folder names use lowercase.
- Feature folders represent business modules.
- Components remain inside their related feature whenever possible.
- Shared components remain inside `shared/components`.

---

# Best Practices

- Keep features isolated.
- Avoid deeply nested folders.
- Store reusable code in shared.
- Separate assets from source code.
- Keep uploads outside frontend source files.