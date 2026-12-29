// Smoke test: run against `npm start` (default http://localhost:3000).
const base = process.env.BASE_URL ?? 'http://localhost:3000';
const auth = { cookie: 'session=demo-token' };

const checks = [
  ['home page', '/', {}, 200],
  ['dashboard redirects when signed out', '/dashboard', {}, 307],
  ['dashboard renders when signed in', '/dashboard', auth, 200],
  ['project page', '/projects/1', auth, 200],
  ['missing project is a 404', '/projects/999', auth, 404],
  ['API rejects signed-out requests', '/api/projects', {}, 401],
  ['API returns projects', '/api/projects', auth, 200],
  ['optimized local image', '/_next/image?url=%2Fimg%2Flogo.png%3Fv%3D2&w=64&q=75', {}, 200],
];

let failed = 0;
for (const [name, path, headers, expected] of checks) {
  const res = await fetch(base + path, { headers, redirect: 'manual' });
  const ok = res.status === expected;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${res.status} (expected ${expected})`);
}
console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exit(failed ? 1 : 0);
