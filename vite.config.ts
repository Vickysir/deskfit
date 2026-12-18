import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'deskfit-offline',
      apply: 'build',
      async writeBundle({ dir }, bundle) {
        if (!dir) return
        const files = [
          ...Object.keys(bundle),
          'manifest.webmanifest',
          'icon-180.png',
          'icon-192.png',
          'icon-512.png',
        ].sort()
        const worker = await readFile('sw.js', 'utf8')
        const hash = createHash('sha256').update(worker)
        for (const file of files) {
          hash.update(file).update(await readFile(join(dir, file)))
        }
        const source = worker
          .replace('__VERSION__', hash.digest('hex').slice(0, 16))
          .replace("['__FILES__']", JSON.stringify(files))
        await writeFile(join(dir, 'sw.js'), source)
      },
    },
  ],
})
