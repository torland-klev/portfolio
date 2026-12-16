// Renders the two watercolor scenes from the home page to static SVG files.
// The light /portfolio page cuts its postcards from these files.
// Seven live copies of the filtered scene would be slow, and their filter ids would clash.
// Run after a change to WatercolorScene: node scripts/generate-scenes.mjs
import fs from 'fs'
import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'
import { createServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(path.join(root, 'package.json'))
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')

const server = await createServer({
    root,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
})
try {
    const { default: WatercolorScene } = await server.ssrLoadModule(
        '/src/components/pages/home/WatercolorScene.tsx'
    )
    const outDir = path.join(root, 'src/images/scenes')
    fs.mkdirSync(outDir, { recursive: true })
    for (const variant of ['commits', 'convictions']) {
        const svg = renderToStaticMarkup(
            React.createElement(WatercolorScene, { variant })
        )
            // The CSS module classes only start animations. A static image has none.
            .replace(/ class="[^"]*"/g, '')
            .replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')
        fs.writeFileSync(path.join(outDir, `${variant}.svg`), svg + '\n')
        console.log(`Wrote src/images/scenes/${variant}.svg`)
    }
} finally {
    await server.close()
}
