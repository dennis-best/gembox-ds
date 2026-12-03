# Gembox Design System

A web-based documentation site for the Gembox design system, hosted on GitHub Pages. It follows the model of Atlassian Design System and Material Design: one place where designers, engineers, and AI agents go to learn how Gembox works and to build with it.

## Mission

Make Gembox usable by anyone, human or agent, by turning today's static documentation (Notion and Figma) into a living, code-backed reference.

Gembox is currently documented in Notion and Figma. This project replaces that split with a single site where every component is a working example, not just a picture or a description.

## Goals

1. **Living documentation.** Every component, pattern, and token has interactive prototypes and examples, so people see real behavior rather than static mockups.
2. **Engineering-first.** Production-ready, "vibe-coded" implementations of every element, with usage guidance, props/API details, and copyable code. Storybook integration if feasible.
3. **Agent-readable.** Structured so AI agents can reference the system when building Gembox designs: consistent, machine-friendly component specs, tokens, and rules.
4. **Wireframe kit (new).** A wireframe version of every component so teams can design UX and flows without being swayed by UI choices (color, polish, styling). Structure and behavior first, visual design second.
5. **Single source of truth.** Retire the Notion/Figma documentation gap by making the site the canonical reference, linked back to Figma for design assets.

## Planned sections

- **Foundations:** color, typography, spacing, iconography, elevation, motion
- **Tokens:** design tokens as the shared contract between Figma and code
- **Components:** live examples, variants, states, usage guidelines, accessibility notes, code
- **Patterns:** composed solutions to common UX problems
- **Wireframe kit:** low-fidelity counterpart for every component
- **Resources:** Figma libraries, Storybook, contribution guide, changelog

## Status

Early stage. A password-gated placeholder page is live; the documentation site itself is not built yet.

## Hosting

Published via GitHub Pages (Settings → Pages → Source: GitHub Actions) at https://dennis-best.github.io/gembox-ds/.

The site is gated by a lightweight client-side password page (`gate.js`), ported from the Forage landing page projects. It is not real security; it keeps the site out of casual view and search results. The site uses its own design system: styles come from `config/gembox-tokens.css` (Gembox tokens exported from Figma).
