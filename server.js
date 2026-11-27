import { createReadStream } from 'node:fs'
import { access, stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, resolve, sep } from 'node:path'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'
import { handleBooking } from './booking-api.js'

const dist = fileURLToPath(new URL('./dist/', import.meta.url))
const port = Number(process.env.PORT || 10000)
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
}

await access(resolve(dist, 'index.html'))

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(
      new URL(request.url, 'http://localhost').pathname,
    )
    if (pathname === '/api/bookings')
      return await handleBooking(request, response)
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end()
      return
    }
    if (pathname === '/healthz') {
      response.writeHead(200, { 'Cache-Control': 'no-store' }).end('ok')
      return
    }

    const file = resolve(dist, pathname === '/' ? 'index.html' : '.' + pathname)
    const type = contentTypes[extname(file)]
    if (
      !file.startsWith(dist) ||
      pathname.split(/[\\/]/).some((part) => part.startsWith('.')) ||
      !type
    ) {
      response.writeHead(404).end()
      return
    }

    const info = await stat(file, { throwIfNoEntry: false })
    if (!info?.isFile()) {
      response.writeHead(404).end()
      return
    }
    const immutable = file.startsWith(resolve(dist, 'assets') + sep)
    response.writeHead(200, {
      'Content-Type': type,
      'Content-Length': info.size,
      'Cache-Control': immutable
        ? 'public, max-age=31536000, immutable'
        : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    })
    if (request.method === 'HEAD') response.end()
    else await pipeline(createReadStream(file), response)
  } catch (error) {
    if (response.destroyed) return
    if (response.headersSent) response.destroy()
    else response.writeHead(error instanceof URIError ? 400 : 500).end()
  }
})

server.listen(port, '0.0.0.0', () => {
  console.log('SnowSchool listening on port %d', server.address().port)
})
