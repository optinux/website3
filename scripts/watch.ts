import { existsSync, watch, type FSWatcher } from 'node:fs';
import { spawn } from 'node:child_process';

const WATCH_DIRS = ['src', 'public', 'plugins'];
const WATCH_FILES = ['slate.config.ts', 'astro.config.mjs', 'package.json', 'tsconfig.json'];
const DEBOUNCE_MS = 250;

let timer: ReturnType<typeof setTimeout> | undefined;
let building = false;
let pending = false;

/** Run `bun run build`, queuing one rerun if changes arrive mid-build. */
function runBuild(): void {
  if (building) {
    pending = true;
    return;
  }
  building = true;
  console.log(`[watch] rebuilding dist/...`);

  const child = spawn(process.execPath, ['run', 'build'], {
    stdio: 'inherit',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });

  child.on('exit', (code) => {
    building = false;
    if (code !== 0) {
      console.error(`[watch] build failed (exit ${code ?? 'unknown'})`);
    }
    if (pending) {
      pending = false;
      runBuild();
    }
  });
}

function scheduleBuild(event: string, filename: string | null): void {
  // Ignore editor swap/temp files so they don't cause redundant rebuilds.
  if (filename && (filename.endsWith('~') || filename.endsWith('.swp'))) return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    console.log(`[watch] ${event}: ${filename ?? 'file changed'}`);
    runBuild();
  }, DEBOUNCE_MS);
}

const watchers: FSWatcher[] = [];

for (const dir of WATCH_DIRS) {
  if (existsSync(dir)) {
    watchers.push(watch(dir, { recursive: true }, scheduleBuild));
  }
}

for (const file of WATCH_FILES) {
  if (existsSync(file)) {
    watchers.push(watch(file, (event) => scheduleBuild(event, file)));
  }
}

function shutdown(): void {
  clearTimeout(timer);
  for (const watcher of watchers) watcher.close();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

console.log('[watch] watching for file changes...');
runBuild();
