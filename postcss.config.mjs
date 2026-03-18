/**
 * PostCSS configuration for Tailwind CSS v4
 * - Uses @tailwindcss/postcss (new in v4 — replaces tailwindcss + autoprefixer)
 * - No tailwind.config.js needed in v4 — config lives in CSS via @theme
 */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
