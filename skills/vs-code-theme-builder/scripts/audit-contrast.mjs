// Reports the lowest-contrast token rules and key UI pairs against
// `editor.background`. Use as a guardrail, not a substitute for
// reviewing real screenshots — a pair that scans well by eye but
// scores low is usually fine; a pair that scores high but feels muddy
// is not.
//
// Usage:
//   node audit-contrast.mjs                              # default paths below
//   node audit-contrast.mjs theme.json                   # single theme
//   node audit-contrast.mjs light:foo.json dark:bar.json # labeled themes
//
// Canonical version:
//   https://github.com/wadec9n/stationery-vs-code-theme/blob/main/scripts/audit-contrast.mjs

import { readFileSync } from "node:fs";
import { basename } from "node:path";

const DEFAULT_THEME_PATHS = [
  ["light", "themes/theme-light.json"],
  ["dark", "themes/theme-dark.json"],
];

// "label:path/to/theme.json" → ["label", "path/to/theme.json"].
// Bare path → derive label from the filename.
// The colon-position guard avoids splitting Windows drive paths like "C:/...".
const parseThemeArg = (arg) => {
  const colonIndex = arg.indexOf(":");
  if (colonIndex > 0 && colonIndex < 10) {
    return [arg.slice(0, colonIndex), arg.slice(colonIndex + 1)];
  }
  return [basename(arg, ".json"), arg];
};

const themePaths =
  process.argv.length > 2
    ? process.argv.slice(2).map(parseThemeArg)
    : DEFAULT_THEME_PATHS;

// Parses #rrggbb or #rrggbbaa. Channels are 0–255; alpha is 0–1.
const parseHexColor = (value) => {
  const hex = value?.replace("#", "");
  if (!hex || !/^[0-9a-fA-F]{6,8}$/.test(hex)) return null;

  return {
    r: Number.parseInt(hex.slice(0, 2), 16),
    g: Number.parseInt(hex.slice(2, 4), 16),
    b: Number.parseInt(hex.slice(4, 6), 16),
    a: hex.length >= 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1,
  };
};

// Porter-Duff "over": flatten a translucent foreground onto an opaque
// background. VS Code themes use 8-digit hex frequently (selections,
// highlights), and luminance is only meaningful on opaque colors.
const flattenForegroundOntoBackground = (foreground, background) => ({
  r: foreground.r * foreground.a + background.r * (1 - foreground.a),
  g: foreground.g * foreground.a + background.g * (1 - foreground.a),
  b: foreground.b * foreground.a + background.b * (1 - foreground.a),
  a: 1,
});

// WCAG 2.x sRGB → linear-light per channel. Constants come from the spec.
const srgbChannelToLinear = (value) => {
  const sRGB = value / 255;
  return sRGB <= 0.03928 ? sRGB / 12.92 : ((sRGB + 0.055) / 1.055) ** 2.4;
};

// WCAG 2.x relative luminance with Rec. 709 channel weights.
const relativeLuminance = (color) =>
  0.2126 * srgbChannelToLinear(color.r) +
  0.7152 * srgbChannelToLinear(color.g) +
  0.0722 * srgbChannelToLinear(color.b);

// WCAG 2.x contrast ratio. The +0.05 term models ambient viewing flare.
const contrastRatio = (foregroundHex, backgroundHex) => {
  let foreground = parseHexColor(foregroundHex);
  const background = parseHexColor(backgroundHex);
  if (!foreground || !background) return null;

  if (foreground.a < 1) {
    foreground = flattenForegroundOntoBackground(foreground, background);
  }

  const foregroundLuminance = relativeLuminance(foreground);
  const backgroundLuminance = relativeLuminance(background);
  const lighter = Math.max(foregroundLuminance, backgroundLuminance);
  const darker = Math.min(foregroundLuminance, backgroundLuminance);
  return (lighter + 0.05) / (darker + 0.05);
};

const UI_CONTRAST_PAIRS = [
  ["editor.foreground", "editor.background"],
  ["editorLineNumber.foreground", "editor.background"],
  ["sideBar.foreground", "sideBar.background"],
  ["statusBar.foreground", "statusBar.background"],
  ["button.foreground", "button.background"],
  ["badge.foreground", "badge.background"],
  ["terminal.foreground", "terminal.background"],
];

const TOKEN_ROWS_TO_PRINT = 12;

for (const [themeLabel, themeFile] of themePaths) {
  const theme = JSON.parse(readFileSync(themeFile, "utf8"));
  const editorBackground = theme.colors["editor.background"];
  const tokenContrastRows = [];

  for (const rule of theme.tokenColors) {
    const foreground = rule.settings?.foreground;
    if (!foreground) continue;

    // Token rules rarely set their own background; when they don't, they
    // paint onto editor.background.
    const background = rule.settings?.background || editorBackground;
    const ratio = contrastRatio(foreground, background);
    if (!ratio) continue;

    tokenContrastRows.push({
      ratio,
      foreground,
      background,
      scope: rule.name || String(rule.scope).slice(0, 90),
    });
  }

  tokenContrastRows.sort((a, b) => a.ratio - b.ratio);

  console.log(`\n${themeLabel.toUpperCase()} lowest token contrasts`);
  for (const row of tokenContrastRows.slice(0, TOKEN_ROWS_TO_PRINT)) {
    console.log(
      `${row.ratio.toFixed(2)} ${row.foreground} on ${row.background} ${row.scope}`,
    );
  }

  console.log(`\n${themeLabel.toUpperCase()} UI pairs`);
  for (const [foregroundKey, backgroundKey] of UI_CONTRAST_PAIRS) {
    const foreground = theme.colors[foregroundKey];
    const background = theme.colors[backgroundKey];
    if (!foreground || !background) continue;
    const ratio = contrastRatio(foreground, background);
    console.log(
      `${ratio.toFixed(2)} ${foregroundKey} on ${backgroundKey}: ${foreground} / ${background}`,
    );
  }
}
