# 🎨 Color Palette Generator

A clean, browser-based color palette generator with shades and tints support. Built with vanilla HTML, CSS, and JavaScript.

---

## ✨ Features

- **Random Palette Generation** — generates 5 random hex colors instantly
- **Shades Generator** — darkens any base color by mixing with black across 5 steps
- **Tints Generator** — lightens any base color by mixing with white across 5 steps
- **Click to Copy** — click any color swatch or the copy icon to copy the hex value to clipboard
- **Right-click Options** — right-click any color to generate shades or tints from it directly
- **Copy Feedback** — icon briefly turns into a checkmark to confirm clipboard copy
- **Responsive Layout** — adapts gracefully to mobile screens

---

## 📁 Project Structure

```
color-palette-generator/
├── index.html       # Markup and color box structure
├── style.css        # Styling and responsive layout
└── script.js        # Palette logic, shades/tints generation, clipboard handling
```

---

## 🚀 Getting Started

No build tools or dependencies required. Just open the project in your browser.

```bash
# Clone the repo
git clone https://github.com/dechavez-rm/color-palette-generator.git

# Open in browser
cd color-palette-generator
open index.html
```

Or simply drag and drop `index.html` into any browser window.

---

## 🛠️ How It Works

### Random Palette

Clicking **Generate Palette** picks 5 random hex colors using `Math.random()` and updates the display.

### Shades

Clicking **Shades** prompts for a base hex color, then generates 5 progressively darker variants by mixing the color with `#000000` at increasing ratios.

### Tints

Clicking **Tints** prompts for a base hex color, then generates 5 progressively lighter variants by mixing the color with `#FFFFFF` at increasing ratios.

### Color Mixing Formula

```js
// Blend two hex colors at a given ratio (0 = full color1, 1 = full color2)
const r = Math.round(rgb1.r * (1 - ratio) + rgb2.r * ratio);
const g = Math.round(rgb1.g * (1 - ratio) + rgb2.g * ratio);
const b = Math.round(rgb1.b * (1 - ratio) + rgb2.b * ratio);
```

### Copy to Clipboard

Uses the `navigator.clipboard` API with event delegation on the palette container — no individual listeners per card needed.

---

## 🎮 Usage

| Action                     | Result                                 |
| -------------------------- | -------------------------------------- |
| Click **Generate Palette** | New random 5-color palette             |
| Click **Shades**           | Enter a hex → get 5 dark variants      |
| Click **Tints**            | Enter a hex → get 5 light variants     |
| Click a color swatch       | Copy hex to clipboard                  |
| Click the copy icon        | Copy hex to clipboard                  |
| Right-click a swatch       | Choose shades or tints from that color |

---

## 🧰 Built With

- **HTML5**
- **CSS3** — flexbox, grid, gradients, transitions
- **Vanilla JavaScript** — no frameworks or libraries
- **[Font Awesome 6](https://fontawesome.com/)** — icons
- **[Google Fonts — Poppins](https://fonts.google.com/specimen/Poppins)** — typography

---

## 📸 Preview

> Generate random palettes, explore shades, and copy hex codes — all in one click.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
