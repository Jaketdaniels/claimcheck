import { createReadStream, createWriteStream } from 'node:fs';
import { Transform } from 'node:stream';

export function copyUppercase(srcPath, destPath) {
  return new Promise((resolve) => {
    const rs = createReadStream(srcPath);
    const ws = createWriteStream(destPath);
    const upper = new Transform({
      transform(chunk, _enc, cb) {
        cb(null, chunk.toString().toUpperCase());
      },
    });
    rs.on('error', () => resolve());
    ws.on('finish', resolve);
    rs.pipe(upper).pipe(ws);
  });
}
