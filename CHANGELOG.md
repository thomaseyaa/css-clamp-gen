# Changelog

## 0.3.0

- Unified output formatter registry: a single `format(name, scale)` helper now
  dispatches to `clamp`, `tailwind`, `css`, and `dtcg` formatters.
- New CLI flags: `--format`, `--theme`, `--prefix`, `--group`, `--output`.
- New `--output <path>` flag writes the formatted result to a file.
- React + Vite playground in `playground/` with live preview, scale builder,
  output switcher and copy-to-clipboard.
- Fix: drop redundant `0rem +` term when intercept rounds to zero.
- Fix: collapse preferred value when slope rounds to zero.

## 0.2.0

- New fluid scale module (`buildScale`) and Tailwind-style preset
  (`TAILWIND_TYPOGRAPHY` covering `text-xs` through `text-9xl`).
- Modular scale builder with musical ratios (minor-third, perfect-fourth,
  golden, …) and custom numeric ratios.
- New Tailwind config output (`toTailwindConfig`, `toTailwindConfigMulti`)
  and a CLI `--scale tailwind --format tailwind` shortcut.
- CSS custom properties output (`toCssVariables`) with prefix and selector
  options; auto-sanitises names starting with a digit.
- DTCG JSON output (`toDtcg`, `toDtcgDocument`) with configurable `$type`
  and optional `$description`.

## 0.1.0

- Initial CLI and `generateClamp`/`generateFluidScale` API (extracted from the
  original 2022 prototype).
