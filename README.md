# Quadeca Vanisher Night

A dark theme for T3 Code. A lighthouse beam sweeps across the water in a 27-second loop. With reduced motion enabled, the scene stays still.

![A lighthouse shining over dark blue water under a starry sky](preview.jpg)

[**Download the theme (.zip)**](https://github.com/maherr/t3-lighthouse/archive/refs/heads/main.zip)

## Install

1. Extract the ZIP. Copy `quadeca-vanisher-night.json` and `quadeca-vanisher-night.webp` together, keeping both filenames unchanged.
2. Put both files in the themes folder on the machine running your T3 Code desktop environment or web server. Create the folder if needed.

   | System | Folder |
   | --- | --- |
   | macOS or Linux | `~/.t3/userdata/themes/` |
   | Windows | `%USERPROFILE%\.t3\userdata\themes\` |

   If you set a custom T3 state directory, use its `themes` folder.
3. Open **Settings → Appearance**, choose **Dark**, then select **Quadeca Vanisher Night**. Reload T3 Code if the theme hasn't appeared yet.

If the colors change but the lighthouse is missing, check that the WebP is next to the JSON. Importing the JSON alone only installs the colors and CSS.

This uses [T3 Code environment themes](https://github.com/pingdotgg/t3code/blob/main/docs/user/appearance.md#environment-themes). The hosted app.t3.codes site and mobile app don't load them.

## Artwork

The lighthouse and sea stack come from the “Waging War” sequence at 8:41 in Quadeca's [*Vanisher, Horizon Scraper*](https://www.youtube.com/watch?v=8oeOwmJa8vk&t=521s). This is an unofficial fan theme.

## Editing the theme

The JSON is the source of truth. To edit its CSS as ordinary text, run these commands from the repository root with `jq` installed.

```sh
theme=quadeca-vanisher-night.json
work=$(mktemp -d) &&
  jq -ej .css "$theme" > "$work/theme.css" &&
  "${EDITOR:-vi}" "$work/theme.css" &&
  jq -j .css "$theme" | diff -u - "$work/theme.css"
```

After reviewing the diff, run this in the same shell to replace only the CSS.

```sh
test -s "$work/theme.css" &&
  jq --rawfile css "$work/theme.css" '.css = $css' "$theme" > "$work/theme.json" &&
  mv "$work/theme.json" "$theme"
```

Run `node tests/theme.mjs` to check the scene and controls in both motion modes. Put `chrome-headless-shell` on your PATH or set `CHROME` to its path. Installation needs only the JSON and WebP.
