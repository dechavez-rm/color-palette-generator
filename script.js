const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container");
const shadesBtn = document.getElementById("shades-btn");
const tintsBtn = document.getElementById("tints-btn");

generateBtn.addEventListener("click", generatePalette);

// Shades and Tints buttons
if (shadesBtn) {
  shadesBtn.addEventListener("click", () => {
    const baseColor = prompt("Enter a hex color (e.g., #3498db):");
    if (baseColor && isValidHex(baseColor)) {
      generateShades(baseColor);
    } else {
      alert("Please enter a valid hex color!");
    }
  });
}

if (tintsBtn) {
  tintsBtn.addEventListener("click", () => {
    const baseColor = prompt("Enter a hex color (e.g., #3498db):");
    if (baseColor && isValidHex(baseColor)) {
      generateTints(baseColor);
    } else {
      alert("Please enter a valid hex color!");
    }
  });
}

paletteContainer.addEventListener("click", function (e) {
  let hexValue, copyBtn;

  if (e.target.classList.contains("copy-btn")) {
    hexValue = e.target.previousElementSibling.textContent;
    copyBtn = e.target;
  } else if (e.target.classList.contains("color")) {
    const box = e.target.closest(".color-box");
    if (box) {
      hexValue = box.querySelector(".hex-value").textContent;
      copyBtn = box.querySelector(".copy-btn");
    }
  }

  if (hexValue && copyBtn) {
    navigator.clipboard
      .writeText(hexValue)
      .then(() => showCopySuccess(copyBtn))
      .catch((err) => console.error("Copy failed:", err));
  }
});

// Allow clicking on color boxes to generate shades/tints
paletteContainer.addEventListener("contextmenu", function (e) {
  e.preventDefault();

  if (e.target.classList.contains("color")) {
    const box = e.target.closest(".color-box");
    if (box) {
      const hexValue = box.querySelector(".hex-value").textContent;
      showColorOptions(hexValue);
    }
  }
});

function showColorOptions(color) {
  const choice = prompt(
    `Options for ${color}:\n1 - Generate Shades\n2 - Generate Tints\n\nEnter 1 or 2:`,
  );

  if (choice === "1") {
    generateShades(color);
  } else if (choice === "2") {
    generateTints(color);
  }
}

function showCopySuccess(element) {
  element.classList.remove("far", "fa-copy");
  element.classList.add("fas", "fa-check");
  element.style.color = "#48bb78";

  setTimeout(() => {
    element.classList.remove("fas", "fa-check");
    element.classList.add("far", "fa-copy");
    element.style.color = "";
  }, 1500);
}

function generatePalette() {
  const colors = [];
  for (let i = 0; i < 5; i++) {
    colors.push(generateRandomColor());
  }
  updatePaletteDisplay(colors);
}

function generateRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function generateShades(baseColor) {
  const colors = [];

  // Generate 5 shades (mixing with black)
  for (let i = 0; i < 5; i++) {
    const ratio = (i + 1) / 6; // 1/6, 2/6, 3/6, 4/6, 5/6
    colors.push(mixColors(baseColor, "#000000", ratio));
  }

  updatePaletteDisplay(colors);
}

function generateTints(baseColor) {
  const colors = [];

  // Generate 5 tints (mixing with white)
  for (let i = 0; i < 5; i++) {
    const ratio = (i + 1) / 6; // 1/6, 2/6, 3/6, 4/6, 5/6
    colors.push(mixColors(baseColor, "#FFFFFF", ratio));
  }

  updatePaletteDisplay(colors);
}

function mixColors(color1, color2, ratio) {
  // Convert hex to RGB
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);

  // Mix the colors
  const r = Math.round(rgb1.r * (1 - ratio) + rgb2.r * ratio);
  const g = Math.round(rgb1.g * (1 - ratio) + rgb2.g * ratio);
  const b = Math.round(rgb1.b * (1 - ratio) + rgb2.b * ratio);

  // Convert back to hex
  return rgbToHex(r, g, b);
}

function hexToRgb(hex) {
  // Remove # if present
  hex = hex.replace("#", "");

  return {
    r: parseInt(hex.substring(0, 2), 16),
    g: parseInt(hex.substring(2, 4), 16),
    b: parseInt(hex.substring(4, 6), 16),
  };
}

function rgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b]
      .map((x) => {
        const hex = x.toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      })
      .join("")
      .toUpperCase()
  );
}

function isValidHex(hex) {
  return /^#?[0-9A-Fa-f]{6}$/.test(hex);
}

function updatePaletteDisplay(colors) {
  const colorBoxes = document.querySelectorAll(".color-box");

  if (colorBoxes.length === 0) {
    console.warn("No color boxes found in the DOM!");
    return;
  }

  colorBoxes.forEach((box, index) => {
    const color = colors[index];
    const colorDiv = box.querySelector(".color");
    const hexValue = box.querySelector(".hex-value");

    if (colorDiv && hexValue) {
      colorDiv.style.backgroundColor = color;
      hexValue.textContent = color;
    }
  });
}

// Generate initial palette on load
generatePalette();
