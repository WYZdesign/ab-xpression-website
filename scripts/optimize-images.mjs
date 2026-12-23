import sharp from 'sharp'
import { readdirSync, statSync } from 'fs'
import { join } from 'path'

const inputDir = join(process.cwd(), 'public', 'gallery')
const outputDir = join(process.cwd(), 'public', 'gallery', 'optimized')

const files = readdirSync(inputDir).filter(f => f.endsWith('.jpg') || f.endsWith('.jpeg') || f.endsWith('.png'))

console.log(`Found ${files.length} images to optimize`)

for (const file of files) {
  const inputPath = join(inputDir, file)
  const stats = statSync(inputPath)
  const sizeKB = (stats.size / 1024).toFixed(1)
  
  try {
    // Create optimized versions
    await sharp(inputPath)
      .resize(1920, 1080, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(join(outputDir, file.replace(/\.(jpg|jpeg|png)$/i, '-opt.jpg')))
    
    // Also create a thumbnail for the grid
    await sharp(inputPath)
      .resize(400, 400, { fit: 'cover' })
      .jpeg({ quality: 70, mozjpeg: true })
      .toFile(join(outputDir, file.replace(/\.(jpg|jpeg|png)$/i, '-thumb.jpg')))
    
    const outStats = statSync(join(outputDir, file.replace(/\.(jpg|jpeg|png)$/i, '-opt.jpg')))
    console.log(`${file}: ${sizeKB}KB → ${(outStats.size / 1024).toFixed(1)}KB (${((1 - outStats.size / stats.size) * 100).toFixed(1)}% reduction)`)
  } catch (err) {
    console.error(`Failed to optimize ${file}:`, err.message)
  }
}

console.log('Done!')