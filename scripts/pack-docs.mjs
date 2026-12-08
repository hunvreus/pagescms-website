import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, renameSync, rmSync, utimesSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { readArtifact } from './sync-docs.mjs';

const staging = mkdtempSync(resolve('release-inputs/.pack-'));
const archive = join(staging, 'public-docs.tar.gz');
const paths = [];

function stage(name, source) {
  const { manifest } = readArtifact(source, { hosted: name === 'hosted' });
  // Never include unrelated files from the checkout in a public release.
  for (const path of ['manifest.json', ...manifest.files.map(file => file.path)]) {
    const relative = join(name, path);
    const target = join(staging, relative);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(join(source, path), target);
    utimesSync(target, 0, 0);
    paths.push(relative);
  }
  return join(staging, name);
}

try {
  const env = {
    ...process.env,
    PAGESCMS_REFERENCE_DIR: stage('core', process.env.PAGESCMS_REFERENCE_DIR || '../pagescms/public/reference'),
    PAGESCMS_HOSTED_REFERENCE_DIR: stage('hosted', process.env.PAGESCMS_HOSTED_REFERENCE_DIR || '../pagescms-hosted/public/reference'),
  };
  for (const script of ['test', 'build', 'check:build']) {
    execFileSync('npm', ['run', script], { env, stdio: 'inherit' });
  }
  execFileSync('tar', ['-czf', archive, ...paths.sort()], {
    cwd: staging,
    env: { ...process.env, COPYFILE_DISABLE: '1' },
  });
  renameSync(archive, 'release-inputs/public-docs.tar.gz');
} finally {
  rmSync(staging, { recursive: true, force: true });
}
