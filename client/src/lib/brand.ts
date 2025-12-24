
// Deterministic generation logic

export interface BrandKit {
  seed: number;
  name: string;
  niche: string;
  initials: string;
  palette: string[];
  tagline: string;
}

// Simple hash function to generate a seed from string
export function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

// Generate HSL to Hex
function hslToHex(h: number, s: number, l: number): string {
  l /= 100;
  const a = (s * Math.min(l, 1 - l)) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

export function generatePalette(seed: number): string[] {
  // Deterministic random using seed
  const rand = (offset: number) => {
    const x = Math.sin(seed + offset) * 10000;
    return x - Math.floor(x);
  };

  const hue = Math.floor(rand(1) * 360);
  const saturation = 40 + Math.floor(rand(2) * 50); // 40-90%
  
  // Monochromatic / Analogous scheme
  return [
    hslToHex(hue, saturation, 15), // Dark
    hslToHex(hue, saturation, 35), // Primary
    hslToHex(hue, saturation, 60), // Medium
    hslToHex((hue + 180) % 360, 20, 96), // Light/Contrast
    hslToHex(hue, 10, 98), // Background
  ];
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function generateTagline(seed: number, niche: string): string {
  const templates = [
    `The future of ${niche}.`,
    `Redefining ${niche} for everyone.`,
    `${niche}, reimagined.`,
    `Simply the best ${niche}.`,
    `Your new favorite ${niche} tool.`,
    `Master your ${niche}.`,
    `${niche} made simple.`,
    `Elevating ${niche} standards.`,
  ];
  const index = seed % templates.length;
  return templates[index];
}

export function generateBrand(name: string, niche: string): BrandKit {
  const seed = hashString(name + niche);
  return {
    seed,
    name,
    niche,
    initials: getInitials(name),
    palette: generatePalette(seed),
    tagline: generateTagline(seed, niche),
  };
}
