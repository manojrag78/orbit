const orbitPreset = require('@orbit-ui/tailwind-config')

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [orbitPreset],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    '../../packages/react/src/**/*.{ts,tsx}',
  ],
}
