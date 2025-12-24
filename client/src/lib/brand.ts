// Deterministic generation logic for brand kits

export interface BrandKit {
  seed: number;
  name: string;
  niche: string;
  initials: string;
  palette: string[];
  tagline: string;
  logoSvg: string;
  logoStyle: 'geometric' | 'minimal' | 'bold' | 'modern';
  typography: {
    heading: string;
    body: string;
  };
  industry: string;
}

// Industry-specific color palettes
const INDUSTRY_PALETTES: Record<string, { hues: number[]; saturation: [number, number]; lightness: [number, number] }> = {
  tech: { hues: [210, 220, 230], saturation: [60, 80], lightness: [30, 70] },
  finance: { hues: [200, 220, 240], saturation: [40, 70], lightness: [25, 60] },
  healthcare: { hues: [140, 160, 180], saturation: [50, 75], lightness: [35, 65] },
  education: { hues: [30, 45, 60], saturation: [55, 80], lightness: [40, 70] },
  food: { hues: [10, 25, 40], saturation: [60, 85], lightness: [45, 75] },
  fashion: { hues: [300, 320, 340], saturation: [50, 80], lightness: [30, 70] },
  realestate: { hues: [15, 30, 45], saturation: [40, 70], lightness: [35, 65] },
  legal: { hues: [200, 220, 240], saturation: [30, 60], lightness: [20, 55] },
  default: { hues: [180, 200, 220], saturation: [50, 75], lightness: [30, 70] },
};

// Typography pairings
const TYPOGRAPHY_PAIRS = [
  { heading: 'Inter', body: 'Inter' },
  { heading: 'Poppins', body: 'Open Sans' },
  { heading: 'Montserrat', body: 'Lato' },
  { heading: 'Playfair Display', body: 'Source Sans Pro' },
  { heading: 'Roboto', body: 'Roboto' },
  { heading: 'Raleway', body: 'Merriweather' },
  { heading: 'Work Sans', body: 'Work Sans' },
  { heading: 'Space Grotesk', body: 'Inter' },
];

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

// Detect industry from niche
function detectIndustry(niche: string): string {
  const lower = niche.toLowerCase();
  if (lower.includes('tech') || lower.includes('ai') || lower.includes('software') || lower.includes('app')) return 'tech';
  if (lower.includes('finance') || lower.includes('bank') || lower.includes('crypto') || lower.includes('investment')) return 'finance';
  if (lower.includes('health') || lower.includes('medical') || lower.includes('wellness') || lower.includes('fitness')) return 'healthcare';
  if (lower.includes('education') || lower.includes('learn') || lower.includes('school') || lower.includes('course')) return 'education';
  if (lower.includes('food') || lower.includes('restaurant') || lower.includes('cafe') || lower.includes('dining')) return 'food';
  if (lower.includes('fashion') || lower.includes('style') || lower.includes('clothing') || lower.includes('wear')) return 'fashion';
  if (lower.includes('real estate') || lower.includes('property') || lower.includes('housing')) return 'realestate';
  if (lower.includes('law') || lower.includes('legal') || lower.includes('attorney') || lower.includes('lawyer')) return 'legal';
  return 'default';
}

export function generatePalette(seed: number, niche: string): string[] {
  const rand = (offset: number) => {
    const x = Math.sin(seed + offset) * 10000;
    return x - Math.floor(x);
  };

  const industry = detectIndustry(niche);
  const paletteConfig = INDUSTRY_PALETTES[industry] || INDUSTRY_PALETTES.default;
  
  const hue = paletteConfig.hues[Math.floor(rand(1) * paletteConfig.hues.length)];
  const satRange = paletteConfig.saturation;
  const lightRange = paletteConfig.lightness;
  
  const saturation = satRange[0] + Math.floor(rand(2) * (satRange[1] - satRange[0]));
  
  // Generate harmonious palette
  return [
    hslToHex(hue, saturation, lightRange[0] + 5), // Darkest
    hslToHex(hue, saturation, lightRange[0] + 20), // Dark
    hslToHex(hue, saturation, Math.floor((lightRange[0] + lightRange[1]) / 2)), // Primary
    hslToHex(hue, Math.max(20, saturation - 20), lightRange[1] - 10), // Light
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

// Generate SVG logo based on style
export function generateLogoSvg(
  name: string,
  initials: string,
  palette: string[],
  seed: number,
  style: 'geometric' | 'minimal' | 'bold' | 'modern'
): string {
  const rand = (offset: number) => {
    const x = Math.sin(seed + offset) * 10000;
    return x - Math.floor(x);
  };

  const primaryColor = palette[2];
  const secondaryColor = palette[1];
  const accentColor = palette[0];

  switch (style) {
    case 'geometric': {
      const shapes = Math.floor(rand(10) * 3) + 3; // 3-5 shapes
      const shapeElements: string[] = [];
      
      for (let i = 0; i < shapes; i++) {
        const x = 20 + rand(i * 2) * 60;
        const y = 20 + rand(i * 2 + 1) * 60;
        const size = 15 + rand(i * 3) * 20;
        const rotation = rand(i * 4) * 360;
        const shapeType = Math.floor(rand(i * 5) * 3);
        
        const color = i === 0 ? primaryColor : i === 1 ? secondaryColor : accentColor;
        
        if (shapeType === 0) {
          // Circle
          shapeElements.push(
            `<circle cx="${x}" cy="${y}" r="${size / 2}" fill="${color}" opacity="0.9"/>`
          );
        } else if (shapeType === 1) {
          // Square
          shapeElements.push(
            `<rect x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" fill="${color}" opacity="0.9" transform="rotate(${rotation} ${x} ${y})"/>`
          );
        } else {
          // Triangle
          const points = [
            `${x},${y - size / 2}`,
            `${x - size / 2},${y + size / 2}`,
            `${x + size / 2},${y + size / 2}`
          ].join(' ');
          shapeElements.push(
            `<polygon points="${points}" fill="${color}" opacity="0.9" transform="rotate(${rotation} ${x} ${y})"/>`
          );
        }
      }
      
      return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        ${shapeElements.join('\n        ')}
      </svg>`;
    }

    case 'minimal': {
      const letter1 = initials[0];
      const letter2 = initials[1] || '';
      const fontSize = 35;
      const x1 = letter2 ? 25 : 35;
      const x2 = 65;
      
      return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <text x="${x1}" y="60" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="300" fill="${primaryColor}" letter-spacing="-2">${letter1}</text>
        ${letter2 ? `<text x="${x2}" y="60" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="300" fill="${secondaryColor}" letter-spacing="-2">${letter2}</text>` : ''}
        <line x1="15" y1="70" x2="85" y2="70" stroke="${accentColor}" stroke-width="2" opacity="0.6"/>
      </svg>`;
    }

    case 'bold': {
      const letter1 = initials[0];
      const letter2 = initials[1] || '';
      const fontSize = 40;
      const x1 = letter2 ? 20 : 30;
      const x2 = 60;
      
      return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="15" width="80" height="70" rx="8" fill="${primaryColor}" opacity="0.15"/>
        <text x="${x1}" y="60" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="700" fill="${primaryColor}">${letter1}</text>
        ${letter2 ? `<text x="${x2}" y="60" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="700" fill="${secondaryColor}">${letter2}</text>` : ''}
      </svg>`;
    }

    case 'modern': {
      const letter1 = initials[0];
      const letter2 = initials[1] || '';
      const fontSize = 32;
      const x1 = letter2 ? 22 : 34;
      const x2 = 62;
      
      // Modern gradient background with geometric accent
      return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${primaryColor};stop-opacity:0.2" />
            <stop offset="100%" style="stop-color:${secondaryColor};stop-opacity:0.1" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="100" height="100" fill="url(#grad)" rx="12"/>
        <circle cx="75" cy="25" r="8" fill="${accentColor}" opacity="0.4"/>
        <text x="${x1}" y="58" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="600" fill="${primaryColor}" letter-spacing="-1">${letter1}</text>
        ${letter2 ? `<text x="${x2}" y="58" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="600" fill="${secondaryColor}" letter-spacing="-1">${letter2}</text>` : ''}
      </svg>`;
    }

    default:
      return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="40" fill="${primaryColor}"/>
        <text x="50" y="60" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="white" text-anchor="middle">${initials}</text>
      </svg>`;
  }
}

// Helper to swap colors in SVG for different backgrounds
export function swapSvgColors(svg: string, newColor: string): string {
  // Replace all fill and stroke colors with the new color
  return svg
    .replace(/fill="[^"]*"/g, `fill="${newColor}"`)
    .replace(/stroke="[^"]*"/g, `stroke="${newColor}"`);
}

export function generateBrand(name: string, niche: string): BrandKit {
  const seed = hashString(name + niche);
  const initials = getInitials(name);
  const palette = generatePalette(seed, niche);
  const industry = detectIndustry(niche);
  
  // Select logo style based on seed
  const styles: Array<'geometric' | 'minimal' | 'bold' | 'modern'> = ['geometric', 'minimal', 'bold', 'modern'];
  const logoStyle = styles[seed % styles.length];
  
  // Select typography pair
  const typography = TYPOGRAPHY_PAIRS[seed % TYPOGRAPHY_PAIRS.length];
  
  const logoSvg = generateLogoSvg(name, initials, palette, seed, logoStyle);
  
  return {
    seed,
    name,
    niche,
    initials,
    palette,
    tagline: generateTagline(seed, niche),
    logoSvg,
    logoStyle,
    typography,
    industry,
  };
}
