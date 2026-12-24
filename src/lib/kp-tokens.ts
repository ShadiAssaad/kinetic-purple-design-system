// Kinetic Purple design tokens — shared across the design system showcase.
// Source of truth: "KP design system/Kinetic Purple.pdf" brand guidelines.

export const fonts = {
  sans: "'Montserrat', sans-serif",
  mono: "'SF Mono', 'Menlo', monospace",
};

// The 16 type levels as inline styles. The values live in theme.css; the same
// levels exist as Tailwind classes (text-heading-1, text-body-s, ...).
const level = (name: string) => ({
  fontFamily: fonts.sans,
  fontSize: `var(--text-${name})`,
  lineHeight: `var(--text-${name}--line-height)`,
  fontWeight: `var(--text-${name}--font-weight)`,
  letterSpacing: `var(--text-${name}--letter-spacing, normal)`,
});

export const textStyles = {
  displayL: level("display-l"),
  displayM: level("display-m"),
  heading1: level("heading-1"),
  heading2: level("heading-2"),
  heading3: level("heading-3"),
  heading4: level("heading-4"),
  metricL: level("metric-l"),
  metricM: level("metric-m"),
  bodyL: level("body-l"),
  body: level("body"),
  bodyS: level("body-s"),
  label: level("label"),
  labelS: level("label-s"),
  caption: level("caption"),
  overline: {
    ...level("overline"),
    textTransform: "uppercase" as const,
  },
  micro: level("micro"),
};

// For the few places that change weight on a state, such as the active nav item.
export const weights = {
  text: "var(--kp-weight-text)",
  interface: "var(--kp-weight-interface)",
};

// Dark text for bright accent fills, and accent-coloured text for light surfaces.
export const ink = "#0A0A0F";
export const accentText = {
  coral: "var(--kp-coral-text)",
  magenta: "var(--kp-magenta-text)",
  aqua: "var(--kp-aqua-text)",
  lightBlue: "var(--kp-light-blue-text)",
};

export type ColorToken = {
  name: string;
  hex: string;
  pantone?: string;
  rgb?: string;
  cmyk?: string;
  role: string;
  textOn: string;
  textOnWhite?: string;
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
    textOn: ink,
    textOnWhite: "#007A6E",
  },
  {
    name: "Magenta Mist",
    hex: "#BD58E9",
    pantone: "PANTONE 2582 C",
    rgb: "R189 G88 B233",
    cmyk: "C52 M69 Y0 K0",
    role: "Human-centric accent. Highlights, illustration.",
    textOn: ink,
    textOnWhite: "#7E22CE",
  },
  {
    name: "Light Blue",
    hex: "#43B4F9",
    pantone: "PANTONE 298 C",
    rgb: "R120 G190 B249",
    cmyk: "C67 M18 Y0 K0",
    role: "Informational accent. Calm, analytical contexts.",
    textOn: ink,
    textOnWhite: "#0B6FA8",
  },
  {
    name: "Blazing Coral",
    hex: "#FF6B57",
    pantone: "PANTONE 178 C",
    rgb: "R255 G107 B87",
    cmyk: "C0 M70 Y60 K0",
    role: "Vibrancy, urgency. Fills and charts; use the dark shade for errors and delete.",
    textOn: ink,
    textOnWhite: "#C4321C",
  },
];

export const allColors = [...primaryColors, ...secondaryColors];

export const gradients = {
  signature: "linear-gradient(135deg, #000000 0%, #2A1466 55%, #7340FF 100%)",
  energy: "linear-gradient(90deg, #7340FF 0%, #BD58E9 100%)",
  growth: "linear-gradient(90deg, #7340FF 0%, #3BE2CA 100%)",
};

export const sectionLabel = {
  ...textStyles.overline,
  color: "#7340FF",
};
