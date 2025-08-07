import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
   colors: {deepPurple: 'hsl(278, 68%, 11%)',
      },
  fontFamily: {
        grotesk: ['"Space Grotesk"', 'sans-serif'],
      },
})

