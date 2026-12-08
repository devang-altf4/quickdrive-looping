import { existsSync, readdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const media = ['hero', 'loops'].flatMap((folder) => {
  const directory = new URL('./public/media/' + folder + '/', import.meta.url);
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(jpg|mp4)$/.test(entry.name))
    .map((entry) => '/media/' + folder + '/' + entry.name);
});

export default defineConfig({
  plugins: [react()],
  define: { __MEDIA_FILES__: JSON.stringify(media) },
  server: { host: '127.0.0.1', port: 4190, strictPort: true },
  preview: { host: '127.0.0.1', port: 4190, strictPort: true },
});

