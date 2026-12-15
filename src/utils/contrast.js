/**
 * Parse a 3- or 6-digit hex color string into [r, g, b].
 */
export function hexToRgb(hex) {
  if (!hex || typeof hex !== 'string') return [0, 0, 0];
  let clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    clean = clean
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (clean.length !== 6) return [0, 0, 0];
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return [0, 0, 0];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

/**
 * Compute relative luminance per WCAG 2.1.
 */
export function getLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Calculate WCAG contrast ratio between two hex colors (1 to 21).
 */
export function getContrastRatio(hex1, hex2) {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function meetsWCAGAA(ratio, isLargeText = false) {
  return ratio >= (isLargeText ? 3 : 4.5);
}

/**
 * Pick either navy (#0B1F44) or white (#FFFFFF) for best contrast against backgroundHex.
 */
export function pickAccessibleTextColor(backgroundHex) {
  const navyRatio = getContrastRatio('#0B1F44', backgroundHex);
  const whiteRatio = getContrastRatio('#FFFFFF', backgroundHex);
  return navyRatio >= whiteRatio ? '#0B1F44' : '#FFFFFF';
}
