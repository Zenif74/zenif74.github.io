import { spawn } from 'node:child_process';

interface Result { step: string; result: string; seconds: string }
const results: Result[] = [];

function run(step: string, script: string): Promise<boolean> {
  return new Promise((done) => {
    const t0 = Date.now();
    let out = '';
    const p = spawn('npm', ['run', '--silent', script], { stdio: ['ignore', 'pipe', 'pipe'] });
    p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { out += d; });
    p.on('close', (code) => {
      console.log(`\n=== ${step} ===\n${out.trim()}`);
      results.push({ step, result: code === 0 ? 'pass' : `FAIL (${code})`, seconds: ((Date.now() - t0) / 1000).toFixed(1) });
      done(code === 0);
    });
  });
}

// The first three do not depend on each other. The browser steps need the build and must not share the CPU.
const first = await Promise.all([run('typecheck', 'typecheck'), run('unit tests', 'test'), run('build', 'build')]);
let ok = first.every(Boolean);
if (first[2]) {
  ok = (await run('safari audit', 'safari:audit')) && ok;
  // Says what is missing in two lines, where the browsers would fail in two hundred.
  ok = (await run('doctor', 'doctor')) && ok;
  ok = (await run('e2e', 'test:e2e')) && ok;
  ok = (await run('hud audit', 'hud:audit')) && ok;
  ok = (await run('perf budget', 'perf:headless')) && ok;
} else results.push({ step: 'e2e, perf', result: 'SKIPPED (no build)', seconds: '0' });
console.log('\n=== summary ===');
console.table(results);
console.log(ok ? 'verify: PASS' : 'verify: FAIL');
process.exit(ok ? 0 : 1);
