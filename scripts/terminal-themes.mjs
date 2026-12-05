import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const normal = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];
const ansiNames = [...normal, ...normal.map((name) => `bright_${name}`)];
const roles = [
  "background", "foreground", "divider", "cursor", "cursorText",
  "selectionBackground", "selectionForeground",
  "secondaryText", "mutedText", "subtleSurface", "strongDivider", "orange",
];

export function resolvePalette(ui, layers, variant) {
  function color(value, key) {
    const reference = /^([\w-]+)\.([\w-]+)$/.exec(value);
    const hex = reference ? layers[reference[1]]?.[reference[2]] : value;
    if (!/^#[0-9a-f]{6}$/i.test(hex)) {
      throw new Error(`${variant}/ui.yaml: invalid color for ${key}: ${value}`);
    }
    return hex;
  }

  return {
    ...Object.fromEntries(roles.map((key) => [key, color(ui[key], key)])),
    ansi: Object.fromEntries(ansiNames.map((key) => [key, color(ui.ansi?.[key], `ansi.${key}`)])),
  };
}

export async function generateTerminalThemes(variants) {
  async function write(app, filename, content) {
    const dir = join("dist", app);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, filename), content);
  }
  const files = variants.flatMap(({ theme: { slug }, palette }) => [
    write("ghostty", `sophia-${slug}`, ghostty(palette)),
    write("zellij", `sophia-${slug}.kdl`, zellij(`sophia-${slug}`, palette)),
  ]);
  const palettes = Object.fromEntries(variants.map(({ theme, palette }) => [theme.slug, palette]));
  await Promise.all([...files, write("herdr", "sophia.toml", herdr(palettes))]);
}

function herdr({ dark, light }) {
  function overrides(table, p) {
    const colors = {
      panel_bg: p.background,
      sidebar_bg: p.background,
      active_row_bg: p.divider,
      selection_bg: p.selectionBackground,
      surface_dim: p.subtleSurface,
      surface0: p.divider,
      surface1: p.strongDivider,
      overlay0: p.ansi.bright_black,
      overlay1: p.mutedText,
      subtext0: p.secondaryText,
      text: p.foreground,
      accent: p.cursor,
      mauve: p.ansi.magenta,
      green: p.ansi.green,
      yellow: p.ansi.yellow,
      red: p.ansi.red,
      blue: p.ansi.blue,
      teal: p.ansi.cyan,
      peach: p.orange,
    };
    return [`[${table}]`, ...Object.entries(colors).map(([key, hex]) => `${key} = "${hex}"`)];
  }

  return [
    "# Sophia",
    "[theme]",
    "auto_switch = true",
    "",
    ...overrides("theme.custom", dark),
    "",
    ...overrides("theme.custom.light", light),
    "",
  ].join("\n");
}

function ghostty(p) {
  const palette = ansiNames.map((name, i) => `palette = ${i} = ${p.ansi[name]}`);
  return [
    `background = ${p.background}`,
    `foreground = ${p.foreground}`,
    "",
    `split-divider-color = ${p.divider}`,
    "",
    `cursor-color = ${p.cursor}`,
    `cursor-text = ${p.cursorText}`,
    "",
    `selection-background = ${p.selectionBackground}`,
    `selection-foreground = ${p.selectionForeground}`,
    "",
    ...palette.slice(0, 8),
    "",
    ...palette.slice(8),
    "",
  ].join("\n");
}

function zellij(name, p) {
  const a = p.ansi;
  function style(base, background, emphasis = [a.yellow, a.cyan, a.green, a.magenta]) {
    return { base, background, ...Object.fromEntries(emphasis.map((v, i) => [`emphasis_${i}`, v])) };
  }
  const text = style(p.foreground, p.background);
  const selected = style(p.selectionForeground, p.selectionBackground, [
    p.cursor, a.cyan, a.bright_green, p.foreground,
  ]);
  // Active ribbons reverse the cursor pair; all labels must read against the accent fill.
  const active = style(p.cursorText, p.cursor, Array(4).fill(p.cursorText));
  const players = [
    a.bright_magenta, a.cyan, a.green, a.yellow, a.blue,
    a.red, a.bright_green, a.magenta, a.bright_blue, a.bright_yellow,
  ];
  const components = {
    text_unselected: text,
    text_selected: selected,
    ribbon_unselected: style(p.foreground, p.divider),
    ribbon_selected: active,
    ribbon_hover: selected,
    table_title: style(p.cursor, p.background),
    table_cell_unselected: text,
    table_cell_selected: selected,
    list_unselected: text,
    list_selected: selected,
    frame_unselected: style(a.bright_black, p.background),
    frame_selected: style(p.cursor, p.background),
    frame_highlight: style(a.bright_cyan, p.background),
    exit_code_success: style(a.bright_green, p.background),
    exit_code_error: style(a.red, p.background),
    multiplayer_user_colors: Object.fromEntries(players.map((v, i) => [`player_${i + 1}`, v])),
    terminal_colors: a,
  };

  const blocks = Object.entries(components).map(([component, colors]) => {
    const fields = Object.entries(colors).map(([key, hex]) => `            ${key} "${hex}"`);
    return [`        ${component} {`, ...fields, "        }"].join("\n");
  });
  return ["themes {", `    ${name} {`, ...blocks, "    }", "}", ""].join("\n");
}
