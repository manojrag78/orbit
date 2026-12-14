const orbitPreset = require('@orbit-ui/tailwind-config')

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [orbitPreset],
  content: [
    '../../packages/react/src/**/*.{ts,tsx}',
    '../../packages/forms/src/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
}
