import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const input  = path.join(__dirname, '../public/perfil1.jpeg')
const output = path.join(__dirname, '../public/perfil1-opt.webp')

// Imagem original: 1737 x 3088 px (portrait)
// Recorte quadrado de toda a largura, começando levemente abaixo do topo

const SRC_W    = 1737
const cropSize = SRC_W
const cropLeft = 0
const cropTop  = Math.round(3088 * 0.04) // ~124px — pega o rosto com um toque de topo

console.log(`Processando: ${input}`)
console.log(`Recorte: left=${cropLeft}, top=${cropTop}, size=${cropSize}`)

await sharp(input)
  .extract({
    left:   cropLeft,
    top:    cropTop,
    width:  cropSize,
    height: cropSize,
  })
  .resize(400, 400, { kernel: sharp.kernel.lanczos3 })
  .webp({ quality: 92, effort: 6 })
  .toFile(output)

console.log(`✅ Imagem otimizada salva em: ${output}`)
