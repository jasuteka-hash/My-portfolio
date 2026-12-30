import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // 相対パスにして、GitHub Pages のようなサブフォルダでも表示できるようにする
  base: './',
  plugins: [react(), tailwindcss()],
});
