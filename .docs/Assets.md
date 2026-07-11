# Asset Management

## Overview

DharoHive uses a structured asset management strategy to ensure fast loading, clean organization, and easy scalability.

Assets are grouped by type and loaded only when required.

---

# Asset Categories

## 3D Models

Supported Formats

- .glb (Primary)
- .gltf (Optional)

Storage Location

client/public/assets/models/

Purpose

- Museum artifacts
- Decorative objects
- Environment objects

---

## Images

Supported Formats

- .png
- .jpg
- .webp

Storage Location

client/public/assets/images/

Purpose

- Gallery banners
- Artifact thumbnails
- UI graphics

---

## Audio Guides

Supported Formats

- .mp3

Storage Location

client/public/assets/audio/

Purpose

- Artifact narration
- Gallery ambience
- UI sounds

---

## HDR Environment Maps

Supported Formats

- .hdr

Storage Location

client/public/assets/hdr/

Purpose

- Realistic scene lighting
- Environment reflections

---

## Textures

Supported Formats

- .png
- .jpg
- .webp

Storage Location

client/public/assets/textures/

Purpose

- PBR materials
- Surface details

---

## Icons

Supported Formats

- .svg

Storage Location

client/public/assets/icons/

Purpose

- Navigation
- Buttons
- Status indicators

---

## Fonts

Storage Location

client/public/assets/fonts/

Purpose

- Typography

---

# Asset Loading Strategy

DharoHive follows an on-demand loading strategy.

Assets are loaded only for the active gallery.

The loading process includes:

1. Gallery Selection
2. Asset Preloading
3. Loading Progress
4. Scene Initialization
5. Enter Gallery

Unused assets should be released from memory whenever possible after leaving a gallery.

---

# Optimization Guidelines

- Prefer GLB over OBJ.
- Compress textures before use.
- Use WebP where supported.
- Keep model polygon count optimized.
- Avoid duplicate assets.
- Reuse shared textures whenever possible.
- Lazy load heavy assets.

---

# Asset Naming Convention

Examples

ancient-statue.glb

gallery-banner.webp

artifact-audio-001.mp3

museum-night.hdr

stone-wall.webp

search-icon.svg

Use lowercase with hyphens.

Avoid spaces and special characters.