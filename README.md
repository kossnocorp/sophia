<div align="center">
  <img alt="Sophia Theme preview" src="./preview.png" />

  <h1>Sophia Theme</h1>

  <h3>Code semantics-focused theme for Visual Studio Code</h3>
</div>

## Supported Languages

I carefully crafted colors for the given languages, considering their semantics and idioms to the best of my ability.

I'm not a polyglot by any means, so if you notice an idiosyncrasy, please [DM me](https://twitter.com/kossnocorp) or [open a GitHub issue](https://github.com/kossnocorp/sophia/issues/new).

- **JavaScript**
- **TypeScript**
- **Rust**
- **Python**
- **JSX**
- **Markdown**
- **MDX**
- **JSON**
- **YAML**
- **TOML**
- **HTML**
- **GraphQL**
- **Makefile**
- **Justfile**
- **Nix**
- **Go**
- **Bash**
- **Zsh**
- **Fish**¹
- **Tailwind**²
- **Tera**
- **LikeC4**
- Swift
- F#

The languages marked with **bold** are the ones I'm the most proficient in and/or have the most detailed support for.

- ¹ Fish works the best when identified as _Shell Script_, so that it uses _Bash_/_Zsh_ parsing rules. I think the future is in [`fish-lsp`](https://github.com/ndonfris/fish-lsp) by [@https://github.com/ndonfris](https://github.com/ndonfris), but currently the tokens it generates are barebones and not enough for semantic highlighting.

- ² Tailwind class names highlighting can be enabled by installing the [Tailwind Rainbow](https://marketplace.visualstudio.com/items?itemName=esdete.tailwind-rainbow) extension.

- ³ Tera support tested on

Other languages might work well, but I haven't tested them yet.

## Getting Started

**Ghostty:** Copy both files from [`dist/ghostty/`](dist/ghostty/) into your Ghostty config directory's `themes/` folder. In your Ghostty config, set:

```ini
theme = light:sophia-light,dark:sophia-dark
```

**Zellij:** Copy both `.kdl` files from [`dist/zellij/`](dist/zellij/) into your Zellij config directory's `themes/` folder (`zellij setup --check` shows its location). To follow the terminal's appearance on Zellij 0.46+, add this to `config.kdl`:

```kdl
theme_dark "sophia-dark"
theme_light "sophia-light"
```

For a fixed theme, use `theme "sophia-dark"` or `theme "sophia-light"`.

**Herdr TUI:** Merge the theme tables from [`dist/herdr/sophia.toml`](dist/herdr/sophia.toml) into `~/.config/herdr/config.toml`, replacing any existing theme tables. Sophia Dark is the default; Herdr switches to Sophia Light when the host terminal reports a light appearance. Run `herdr config check`, then choose **reload config** in Herdr’s global menu. See [Herdr’s theme configuration](https://herdr.dev/tui/docs/configuration/#theme) for how the overrides work.

### Editing the palettes

Each variant in [`src/themes/`](src/themes/) has a `syntax.yaml` for syntax layers and a `ui.yaml` for interface roles and the 16 ANSI colors. A UI color can be a quoted hex value or a syntax reference such as `data.primitive`. Run `pnpm build` to regenerate the VS Code, Ghostty, Herdr, and Zellij themes.

## Changelog

See [the changelog](./CHANGELOG.md).

## License

[MIT © Sasha Koss](https://kossnocorp.mit-license.org/)
