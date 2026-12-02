/** Static export for GitHub Pages */
const basePath = process.env.BASE_PATH || ''
module.exports = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { BASE_PATH: basePath }
}
