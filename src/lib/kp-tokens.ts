// Kinetic Purple design tokens — shared across the design system showcase.
// Source of truth: "KP design system/Kinetic Purple.pdf" brand guidelines.

export const fonts = {
  display: "'Nexa', 'Gotham', sans-serif",
  body: "'Gotham', 'Montserrat', sans-serif",
  support: "'Montserrat', sans-serif",
  accent: "'TT Fors Trial', 'Gotham', sans-serif",
  mono: "'SF Mono', 'Menlo', monospace",
};

export type ColorToken = {
  name: string;
  hex: string;
  pantone?: string;
  rgb?: string;
  cmyk?: string;
  role: string;
  textOn: string;
};

export const primaryColors: ColorToken[] = [
  {
    name: "Midnight Black",
    hex: "#000000",
    pantone: "PANTONE Black C",
    rgb: "R0 G0 B0",
    cmyk: "C100 M100 Y100 K100",
    role: "Ground. Stability, authority, premium dark surfaces.",
    textOn: "#FFFFFF",
  },
  {
    name: "Cosmic Purple",
    hex: "#7340FF",
    pantone: "PANTONE 2725 C",
    rgb: "R115 G64 B255",
    cmyk: "C79 M75 Y0 K0",
    role: "Primary brand color. Balance, motion, dynamic relationships.",
    textOn: "#FFFFFF",
  },
];

export const secondaryColors: ColorToken[] = [
  {
    name: "Aqua Charge",
    hex: "#3BE2CA",
    pantone: "PANTONE 333 C",
    rgb: "R59 G226 B202",
    cmyk: "C60 M0 Y33 K0",
    role: "Growth, progress, energy. Success states.",
    textOn: "#003B33",
  },
  {
    name: "Magenta Mist",
    hex: "#BD58E9",
    pantone: "PANTONE 2582 C",
    rgb: "R189 G88 B233",
    cmyk: "C52 M69 Y0 K0",
    role: "Human-centric accent. Highlights, illustration.",
    textOn: "#FFFFFF",
  },
  {
    name: "Light Blue",
    hex: "#43B4F9",
    pantone: "PANTONE 298 C",
    rgb: "R120 G190 B249",
    cmyk: "C67 M18 Y0 K0",
    role: "Informational accent. Calm, analytical contexts.",
    textOn: "#00263D",
  },
  {
    name: "Blazing Coral",
    hex: "#FF6B57",
    pantone: "PANTONE 178 C",
    rgb: "R255 G107 B87",
    cmyk: "C0 M70 Y60 K0",
    role: "Vibrancy, urgency. Error/destructive states.",
    textOn: "#FFFFFF",
  },
];

export const allColors = [...primaryColors, ...secondaryColors];

export const gradients = {
  signature: "linear-gradient(135deg, #000000 0%, #2A1466 55%, #7340FF 100%)",
  energy: "linear-gradient(90deg, #7340FF 0%, #BD58E9 100%)",
  growth: "linear-gradient(90deg, #7340FF 0%, #3BE2CA 100%)",
};

export const sectionLabel = {
  fontFamily: fonts.support,
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: "0.16em",
  textTransform: "uppercase" as const,
  color: "#7340FF",
};
