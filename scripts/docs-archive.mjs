import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { create, WriteEntry } from 'tar';
import { readArtifact } from './sync-docs.mjs';

export function writeArchive(file, sources) {
  const entries = [];
  for (const name of ['core', 'hosted']) {
    const source = sources[name];
    const { manifest } = readArtifact(source, { hosted: name === 'hosted' });
    // Package only public files. Ignore local permissions, ownership and timestamps.
    const paths = ['manifest.json', ...manifest.files.map(entry => entry.path)];
    for (const path of paths.sort()) {
      const data = readFileSync(join(source, path));
      entries.push(new WriteEntry({ path: `${name}/${path}`, mode: 0o644 }, data));
    }
  }
  return create({ file, gzip: true, portable: true, noMtime: true }, entries);
}
