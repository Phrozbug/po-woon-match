import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43',
        },
        orange: {
          50: '#fff5f0',
          100: '#ffe0d1',
          200: '#ffc5a3',
          300: '#ffa375',
          400: '#ff7f47',
          500: '#ff5b1a',
          600: '#e64400',
          700: '#cc3d00',
          800: '#b33500',
          900: '#992d00',
        },
      },
    },
  },
  plugins: [],
}
export default config

