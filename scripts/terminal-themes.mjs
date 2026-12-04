import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const normal = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];
const ansiNames = [...normal, ...normal.map((name) => `bright_${name}`)];
const roles = [
  "background", "foreground", "divider", "cursor", "cursorText",
  "selectionBackground", "selectionForeground",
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

export async function generateTerminalThemes(slug, palette) {
  async function write(app, filename, content) {
    const dir = join("dist", app);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, filename), content);
  }
  await Promise.all([
    write("ghostty", `sophia-${slug}`, ghostty(palette)),
    write("zellij", `sophia-${slug}.kdl`, zellij(`sophia-${slug}`, palette)),
  ]);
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
