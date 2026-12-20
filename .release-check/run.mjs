import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
if (process.env.VERCEL === '1' || process.env.GITHUB_ACTIONS === 'true') {
  execFileSync(process.execPath,[process.env.npm_execpath,'ci','--ignore-scripts','--no-audit','--no-fund'],{cwd:fileURLToPath(new URL('.',import.meta.url)),stdio:'inherit'});
  await import('./controle.mjs');
}
