---
name: vscode-theme-builder
description: Build, tune, or review a VS Code color theme — especially when deriving an editor palette from a brand palette. TRIGGER when the user mentions theme.json, tokenColors, semanticTokenColors, workbench colors, TextMate scopes, or asks to create/refine a VS Code or Cursor theme. SKIP for general CSS/design-system work unrelated to editor themes.
---

# VS Code Theme Replication Playbook

Use this skill to turn a brand palette into a readable, usable VS Code theme. Informed by Sarah Drasner's [Creating a VS Code Theme](https://css-tricks.com/creating-a-vs-code-theme/), structural coverage from [Night Owl](https://github.com/sdras/night-owl-vscode-theme), build structure from [GitHub](https://github.com/primer/github-vscode-theme), and tuning lessons from [Stationery](https://github.com/wadec9n/stationery-vs-code-theme).

## Core principle

Match the brand, but build a readable coding theme first. Treat brand colors as the source family, not the final editor palette. When contrast, separation, or scanning suffer, use brand-adjacent accessible variants instead of the literal brand color.

## Gather inputs before starting

Ask the user for:

- Light palette: primary background, secondary surface, primary text, secondary text, accent, secondary accent, border
- Dark palette: same roles if they exist
- Brand intent: what the palette should feel like
- Whether the theme supports light, dark, or both
- Screenshot examples or sample UI if available

If any of these are missing and they materially affect output, ask before guessing.

## Design rules

### 1. Readability first

- Editor text must be easy to read for long sessions
- Comments must be readable, not decorative ghosts
- Line numbers, sidebar text, and selected rows must clear practical contrast targets
- Light themes must not rely on muddy midtones
- Dark themes must not rely on dim gray-green or gray-blue for key syntax

### 2. Build an editor palette, not a brand swatch dump

Derive a coding palette from the brand palette with explicit syntax roles:

- Background
- Surface
- Primary foreground
- Secondary foreground
- Comment
- Keyword / action
- String / data
- Function / call
- Type / class / interface
- Property / key
- Number / constant
- Punctuation
- Selection / active state

Do not map the brand's website background or CTA color directly to editor roles.

### 3. Contrast is relational

Color only works in relation to surrounding colors. Apply that directly:

- Check colors against the actual editor background, not in isolation
- Evaluate selected rows against their effective mixed background
- Tune sidebars and tabs separately from the editor
- Avoid making all syntax "high contrast" at once

### 4. Contrast is zero-sum

If everything is loud, nothing scans. Reserve the strongest contrast for:

- Keywords
- Strings
- Important function calls
- Active selections
- Errors / diagnostics

Keep punctuation, borders, and chrome quieter than the code itself.

### 5. Similar concepts share or neighbor colors

Use color families intentionally:

- Strings, tags, attributes, and structured values can live in one family
- Functions and components can share a warm family
- Types and namespaces can share a cool family
- Properties and object keys can share a structural family

Do not create rainbow noise.

## Workflow

### Step 1. Start from structure, not color guessing

Use a mature theme like GitHub, Night Owl, or Monokai as a coverage checklist — never as a color source. Ensure the theme covers:

- Workbench UI colors
- Editor colors
- Terminal ANSI colors
- Diff / merge / git colors
- Suggest / quick pick / hover / panel / peek / notebook colors
- TextMate token colors
- Semantic token colors

### Step 2. Build separate palettes for light and dark

Do not mirror light and dark mechanically. Each mode needs its own readable palette.

Typical pattern:

- Light mode: darker ink, stronger hue separation, brighter canvas
- Dark mode: brighter foregrounds, clearer hue lanes, stronger comments than feels intuitive

### Step 3. Establish syntax lanes

Before tuning language-specific scopes, decide the lanes:

- Keywords / operators
- Strings / data
- Functions / calls
- Types / classes
- Properties / object keys
- Comments / docs
- Punctuation / delimiters

If the lanes are not visibly distinct, the theme will feel muted even when contrast numbers are fine.

### Step 4. Add language-specific passes

After the base theme works, explicitly tune:

- TypeScript / JavaScript / MJS
- JSX / TSX / Astro / HTML-like templates
- CSS
- JSON / YAML / frontmatter
- Markdown / MDX
- Terminal output

Do not trust generic token coverage to handle these well.

### Step 5. Inspect scopes while tuning

Use:

- `Developer: Inspect Editor Tokens and Scopes`
- `Developer: Inspect TM Scopes`

Add targeted scopes when screenshots show a language still feels muddy.

### Step 6. Review with real screenshots

For each pass, review screenshots of:

- TS / JS
- JSX / Astro
- CSS
- JSON
- Markdown / MDX
- Terminal output

When the user says "this feels muted," trust the lived reading experience over raw contrast numbers.

### Step 7. Measure practical contrast

At minimum check:

- `editor.foreground` on `editor.background`
- `sideBar.foreground` on `sideBar.background`
- `editorLineNumber.foreground` on `editor.background`
- `button.foreground` on `button.background`
- selected row foreground on effective selected row background

Use ratios as guardrails, not as the only truth.

### Step 8. Version each meaningful improvement

If packaging a theme extension:

- Bump the extension version for each installable improvement
- Regenerate theme JSON
- Package a new VSIX

## Heuristics that hold up in practice

- Light themes need more separation than feels necessary
- Dark themes can handle brighter comments than most theme authors use
- Stronger line numbers help more than expected
- JSON keys often need to be warmer or darker than general properties in light mode
- CSS property names and values usually need distinct families
- Component tags should read differently from native tags
- Terminal ANSI palettes should be tuned separately, not reused from syntax colors
- Imported identifiers often benefit from their own role in JS / TS / MJS

## Anti-patterns

- Copying a brand palette directly into editor roles 1:1
- Making strings, properties, and comments all the same
- Using the same color for variables, functions, methods, and built-ins
- Letting sidebar chrome compete with the editor
- Treating accessibility as only a contrast-number exercise
- Borrowing colors from GitHub, Night Owl, or any other theme instead of its structural lessons

## Definition of done

A new brand-derived theme is ready when:

- Code is easy to scan in both short and long sessions
- Light and dark each feel intentionally tuned, not inverted
- The editor is more readable than the source brand's website
- Major languages have been screenshot-tested
- Selections, buttons, and sidebar text are clearly readable
- Syntax lanes are distinct without becoming chaotic
- The theme still feels recognizably related to the brand
