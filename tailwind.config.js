/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          navy: '#05071A',
          indigo: '#0B1030',
        },
        energy: {
          cyan: '#39E7FF',
          violet: '#8B5CFF',
          magenta: '#FF4FD8',
          blue: '#3D6BFF',
          warm: '#FFB86B',
        },
        text: {
          primary: '#F5F7FF',
          secondary: '#B9C0D9',
          muted: '#727A99',
        }
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      backgroundImage: {
        'space-gradient': 'linear-gradient(to bottom, #05071A, #0B1030)',
      }
    },
  },
  plugins: [],
}
