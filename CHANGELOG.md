# Change Log

All notable changes to this project will be documented in this file.
This project adheres to [Semantic Versioning].

This change log follows the format documented in [Keep a CHANGELOG].

[semantic versioning]: http://semver.org/
[keep a changelog]: http://keepachangelog.com/

## v0.13.0 - 2026-12-02

### Added

- Added initial Sophia Light version.

- Added LikeC4 language support.

## v0.12.0 - 2026-08-06

- Added MDX support.

## v0.11.0 - 2026-07-21

### Added

- Added Tera template support, including embedded code blocks highlighting.

### Changed

- Improved Python syntax highlighting detailization.

- Improved Rust syntax highlighting detailization.

## v0.10.1 - 2026-06-02

### Changed

- Rolled back the runtime code that runs the 3rd-party extensions integrations as it causes VS Code to prompt the users with a warning. I plan to rework the approach and reintroduce the integrations in the future.

## v0.10.0 - 2026-06-01

### Changed

- Made VS Code UI look more consistent. Adjusted colors and details.

### Added

- Added support for TOML, CSS, and Tailwind CSS.

- Added 3rd-party integrations support, starting with the [Tailwind Rainbow](https://marketplace.visualstudio.com/items?itemName=esdete.tailwind-rainbow) extension by [@esdete2](https://github.com/esdete2).

## v0.9.0 - 2026-05-14

### Changed

- Changed the VS Code UI theme colors, adding details and improving the feel of the theme.

- Improved the syntax highlighting, making it more granular and consistent across languages.

- Improved Rust support, adding more details and fixing some inconsistencies.

## v0.8.0 - 2025-08-19

### Added

- Added support for Go, Bash, Zsh and Fish.

## v0.7.0 - 2025-02-09

### Added

- Added support for Nix.

## v0.6.0 - 2024-10-26

### Added

- Added support for Python and basic support for Swift.

- Added decorators colors distinct from much more prominent macros.

### Changed

- Improved Rust and JavaScript syntax highlighting.

## v0.5.0 - 2024-06-30

### Added

- Added bracket blocks highlight colors.

### Changed

- Improved Rust and JavaScript syntax highlighting.

## v0.4.0 - 2024-06-20

### Added

- Added support for Rust and GraphQL.

- Added a new property color to the types layer.

### Changed

- Enabled `semanticHighlighting` option allowing the theme to use semantic tokens for syntax highlighting. It makes the theme more consistent and accurate.

- Make the macro layer yellow rather than red that is easier to confuse with the memory layer.

- Add purple tint to the runtime layer to distinguish it from the other layers better.

- Improved colors consistency.

## v0.3.0 - 2024-05-27

### Added

- Introduced a new memory layer for system languages. It uses red tint to make sure memory managment is always prominent.

- Added basic support for Rust, Astro and Just.

### Changed

- Made the data layer more bluish to distinguish it from the types that has the green tint.

## v0.2.0 - 2024-05-15

### Added

- Introduced a new data layer for primitives, array/object literals, HTML/JSX, Markdown, and data file types such as YAML and JSON.

- Added explicit support for JSX, HTML, and YAML.

- Added basic support for F#.

### Changed

- Made the semantics more nuanced and consistent in the previously supported languages.

- Removed italic and bold font styles from the theme. I plan to rethink the approach and use them more carefully in the future.

- Switched from handcrafted JSON to a set of rules and palettes in YAML built with a script. It lays the foundation for different palettes (i.e., light) and makes supporting and extending the theme easier.

## v0.1.1 - 2024-05-10

Initial public release
