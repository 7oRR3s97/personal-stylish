import web from '@taskly/tailwind-config/web';
import type { Config } from 'tailwindcss';

export default {
  ...web,
  content: ['./src/**/*.{ts,tsx}', '../../packages/ui/src/**/*.{ts,tsx}'],
} satisfies Config;
