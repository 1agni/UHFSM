import type { Config } from 'tailwindcss';
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: { extend: { colors: { hud: { cyan: 'hsl(var(--hud-cyan))', amber: 'hsl(var(--hud-amber))' } } } }
} satisfies Config;
