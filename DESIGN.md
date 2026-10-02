---
name: Prathamesh Fuke Portfolio
description: Precision Systems Studio design system for elite AI/ML systems engineer and full stack portfolio.
colors:
  primary: "#00f59b"
  secondary: "#ffffff"
  accent-amber: "#fbbf24"
  neutral-bg: "#060709"
  panel-bg: "#0c0e14"
  panel-elevated: "#111420"
  border: "rgba(255, 255, 255, 0.08)"
  border-hover: "rgba(255, 255, 255, 0.18)"
  text-primary: "#f8fafc"
  text-secondary: "#cbd5e1"
  text-muted: "#94a3b8"
typography:
  display:
    fontFamily: "Space Grotesk, Plus Jakarta Sans, Syne, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Space Grotesk, Plus Jakarta Sans, Syne, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Space Grotesk, Plus Jakarta Sans, Outfit, Geist, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "normal"
  body:
    fontFamily: "Plus Jakarta Sans, Outfit, Geist, Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "normal"
  label:
    fontFamily: "JetBrains Mono, Geist Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.05em"
rounded:
  sm: "6px"
  md: "10px"
  lg: "16px"
  xl: "24px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
components:
  card:
    backgroundColor: "{colors.panel-bg}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "28px"
  filter-pill:
    backgroundColor: "rgba(255, 255, 255, 0.03)"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.full}"
    padding: "6px 16px"
  filter-pill-active:
    backgroundColor: "{colors.primary}"
    textColor: "#000000"
    rounded: "{rounded.full}"
    padding: "6px 16px"
---

# Design System: Precision Systems Studio

## Overview

**Creative North Star: "Precision Systems Studio" (Linear / Raycast / Apple Luxury Dark Craft)**

This portfolio presents the work of Prathamesh Surendra Fuke as an elite AI/ML systems engineer and full stack developer. It strips away generic AI-generated template tropes (purple gradients, cyan-on-dark glow, repetitive identical card blocks, glowing dot icons) and replaces them with an authoritative, editorial developer studio experience:

- **Strictly Protected 3D Gateway (`/`)**: The cosmic black hole, accretion disk, and orbiting celestial sections remain 100% untouched.
- **Deep Obsidian Canvas (`#060709`)**: High-contrast, OLED-grade dark canvas with ambient, cursor-following dynamic radial spotlight.
- **Ultra-Crisp Typography**: **Space Grotesk** for architectural, cyber-editorial display headings; **Outfit** & **Geist** for razor-sharp reading prose and UI labels; **JetBrains Mono** & **Geist Mono** for metrics, code blocks, dates, and quantitative values.
- **SpotlightCard Architecture**: Interactive mouse-tracking radial borders and subtle 3D perspective physics.
- **Cinematic Experience Timeline**: Illuminated tracing timeline path with active role status diodes and verifiable bullet points.
- **Flagship Project Showcase & Technical Dossier**: Tabbed slide-out drawer providing architectural breakdowns, quantitative benchmarks, and patent verification.
- **Academic SGPA Visualizer**: Interactive semester trajectory bar chart highlighting perfect 10.00 SGPA streaks.

## Colors

### Primary & Signals
- **Cyber Mint** (`#00f59b`): Primary active state, verified links, active status diode, and high-impact metrics.
- **Milestone Amber** (`#fbbf24`): Patent filings (App. No. 202621035936) and prestigious awards.
- **Milk White** (`#f8fafc`): Crisp display and heading typography.

### Neutrals & Surfaces
- **Obsidian Canvas** (`#060709`): Main viewport surface.
- **Panel Surface** (`#0c0e14`): Elevated glassmorphic cards with backdrop blur.
- **Hairline Border** (`rgba(255, 255, 255, 0.08)`): Subtle structural demarcations.
- **Text Secondary** (`#cbd5e1`): Comfortable reading copy.
- **Text Muted** (`#94a3b8`): Metadata and secondary labels.

## Typography

**Display / Headings:** Syne + Geist
**Body / Reading:** Geist + Inter
**Code / Metrics:** Geist Mono + JetBrains Mono

## Components

### Spotlight Card
- Dynamic cursor-following radial border highlight and inner surface illumination.
- Subtle 3D perspective tilt on hover.
- High-contrast typography and clear layout pacing.

### Slide-out Technical Dossier Drawer
- Spring-based smooth slide from right with backdrop blur.
- Tabbed navigation: Architecture & Thesis, Benchmarks & Metrics, and Tech Stack.
- Accessible keyboard dismissal (<kbd>Esc</kbd>) and outside click.

### Floating Dynamic Capsule Navbar
- Centered floating glass pill with blur.
- Animated spring pill indicator for active section with Framer Motion `layoutId`.
- Active role status badge and shimmery "View CV" action.
