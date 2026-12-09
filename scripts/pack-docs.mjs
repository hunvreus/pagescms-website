import { execFileSync } from 'node:child_process';
import { mkdtempSync, renameSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { writeArchive } from './docs-archive.mjs';

if (process.argv.includes('--rebuild')) {
  if (process.env.PAGESCMS_REFERENCE_DIR || process.env.PAGESCMS_HOSTED_REFERENCE_DIR) {
    throw new Error('Unset reference directory overrides to rebuild sibling projects, or use npm run docs:pack for existing references.');
  }
  for (const cwd of ['../pagescms', '../pagescms-hosted']) {
    for (const script of ['reference:build', 'reference:check']) {
      execFileSync('pnpm', [script], { cwd, stdio: 'inherit' });
    }
  }
}

const staging = mkdtempSync(resolve('release-inputs/.pack-'));
const archive = join(staging, 'public-docs.tar.gz');
try {
  await writeArchive(archive, {
    core: process.env.PAGESCMS_REFERENCE_DIR || '../pagescms/public/reference',
    hosted: process.env.PAGESCMS_HOSTED_REFERENCE_DIR || '../pagescms-hosted/public/reference',
  });
  // Verify what the deployment will actually unpack before replacing the last good archive.
  execFileSync('tar', ['-xzf', archive, '-C', staging]);
  const env = {
    ...process.env,
    PAGESCMS_REFERENCE_DIR: join(staging, 'core'),
    PAGESCMS_HOSTED_REFERENCE_DIR: join(staging, 'hosted'),
  };
  for (const script of ['test', 'build', 'check:build']) {
    execFileSync('npm', ['run', script], { env, stdio: 'inherit' });
  }
  renameSync(archive, 'release-inputs/public-docs.tar.gz');
} finally {
  rmSync(staging, { recursive: true, force: true });
}
