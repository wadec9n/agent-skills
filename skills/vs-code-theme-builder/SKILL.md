---
name: vs-code-theme-builder
description: Build, tune, or review a VS Code or Cursor color theme — especially deriving an editor palette from a brand palette. TRIGGER on theme.json, tokenColors, semanticTokenColors, workbench colors, TextMate scopes. SKIP for general CSS / design-system work unrelated to editor themes.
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

This skill ships a [`demos/`](demos/) directory with sample files across ~30 languages and formats (TS, JSX, Astro, Vue, CSS, SCSS, JSON, JSONC, YAML, TOML, Markdown, MDX, Python, Go, Rust, Java, C#, C++, Ruby, PHP, SQL, Shell, Dockerfile, HTML, regex, diffs, conflict markers, broken syntax, and more). Open them in the target editor with the in-progress theme applied to exercise coverage before screenshotting.

When the user says "this feels muted," trust the lived reading experience over raw contrast numbers.

### Step 7. Measure practical contrast

At minimum check:

- `editor.foreground` on `editor.background`
- `sideBar.foreground` on `sideBar.background`
- `editorLineNumber.foreground` on `editor.background`
- `button.foreground` on `button.background`
- selected row foreground on effective selected row background

Use ratios as guardrails, not as the only truth.

## Worked example

Stationery's brand is a warm cream-and-brown stationery palette. Mapping it to editor lanes required introducing two complementary families the brand didn't own:

- **Background / surface** — editor stayed pure white (`#FFFFFF`); sidebars dropped to the brand cream (`#FCFAF6`); panels and hovers warmed slightly further (`#FFFDF9`). Brand brown was far too dark for editor background, so it lives only in keywords and accents.
- **Keywords, decorators, escapes** — `#8B3D18` / `#A83D16` (deep brand browns). The brand's hero accent worked well as the keyword family.
- **Strings, attribute values, JSON values** — `#0B784F` (forest green). Derived from the brand greens (Heritage `#2F4B3F`, Sage `#4A6B5A`) but pushed brighter and more saturated so string content reads cleanly against the cream canvas and separates from warm brown identifiers.
- **Functions, types, tags** — `#00729B` / `#005982` (cool blues). Derived from the brand's structural blue-grays (Dusty Horizon `#5A6B74`, Pale Horizon `#C4CDD4`) but pushed truer-blue and more saturated to give functions and types a distinct lane from warm brown identifiers.
- **Properties / object keys** — `#99621B` (warm tan). Distinct from keywords (deeper) and from values (green) so JSON / CSS scan cleanly.

The lesson: a two-color brand cannot drive a six-lane editor palette without one or two complementary families. The brand stays recognizable through background, keywords, and accents; the introduced families do the structural work.

## Build structure

A theme repo should have a single `build-themes.mjs` that turns palette objects into `theme-*.json`. The shape that holds up:

1. **Two palette objects** (`light`, `dark`) with the same key set — every key referenced by the transformers must exist in both.
2. **Three transformers** that take a palette and return slices of the theme: `sharedColors(p)` (workbench), `tokenColors(p)` (TextMate), `semanticTokenColors(p)` (LSP).
3. **A `theme(name, type, p)` assembler** that combines them into the VS Code theme JSON.
4. **Validators that run before writing** — these catch the three failure modes that bite hardest:

```js
// 1. Key drift between light and dark palettes
const lightKeys = new Set(Object.keys(light));
const darkKeys = new Set(Object.keys(dark));
const onlyLight = [...lightKeys].filter((k) => !darkKeys.has(k));
const onlyDark = [...darkKeys].filter((k) => !lightKeys.has(k));
if (onlyLight.length || onlyDark.length) {
  throw new Error(
    `Palette key drift — light only: [${onlyLight.join(", ")}]; dark only: [${onlyDark.join(", ")}]`,
  );
}

// 2. Malformed hex values
const HEX = /^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/;
for (const [name, palette] of Object.entries({ light, dark })) {
  for (const [key, value] of Object.entries(palette)) {
    if (
      typeof value === "string" &&
      value.startsWith("#") &&
      !HEX.test(value)
    ) {
      throw new Error(
        `${name}.${key} = "${value}" is not a valid 6/8-digit hex color`,
      );
    }
  }
}

// 3. Undefined palette keys leaking into output as the literal string "undefined"
const json = JSON.stringify(output.data, null, 2);
if (json.includes('"undefined"')) {
  throw new Error(
    `${output.path} contains "undefined" values — a palette key referenced by the transformers is missing`,
  );
}
```

For a complete, production-tuned reference (≈250 workbench keys, ≈60 token rules, full Astro / JSX / CSS / JSON / Markdown overrides), copy from Stationery rather than reinventing the mappings: <https://github.com/wadec9n/stationery-vs-code-theme/blob/main/scripts/build-themes.mjs>

## Auditing contrast

This skill ships [`scripts/audit-contrast.mjs`](scripts/audit-contrast.mjs). It reads built theme JSON, composites alpha against the editor background, and prints the lowest-contrast token rules plus key UI pairs (editor / sidebar / statusbar / button / badge / terminal).

Run it directly against any built theme without copying — accepts paths via argv:

```bash
node ${CLAUDE_SKILL_DIR}/scripts/audit-contrast.mjs path/to/theme-light.json path/to/theme-dark.json
# or labeled: light:path/to/light.json dark:path/to/dark.json
```

Or copy it into the target theme repo's `scripts/` directory if you want it to live there alongside `build-themes.mjs`. Run after the build as a guardrail — not a substitute for screenshot review. Canonical version: <https://github.com/wadec9n/stationery-vs-code-theme/blob/main/scripts/audit-contrast.mjs>

## Packaging

If shipping the theme as a VS Code extension:

- Bump the extension version for each installable improvement
- Regenerate theme JSON before packaging
- Build a new `.vsix` (e.g. `vsce package`)

## Definition of done

A new brand-derived theme is ready when:

- Code is easy to scan in both short and long sessions
- Light and dark each feel intentionally tuned, not inverted
- The editor is more readable than the source brand's website
- Major languages have been screenshot-tested
- Selections, buttons, and sidebar text are clearly readable
- Syntax lanes are distinct without becoming chaotic
- The theme still feels recognizably related to the brand
