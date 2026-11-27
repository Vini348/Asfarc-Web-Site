const fs = require('fs');
const env = { ...process.env };
try {
  fs.readFileSync('.env', 'utf8').split(/\r?\n/).forEach(l => {
    const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i);
    if (m && !(m[1] in env)) env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  });
} catch (e) {}
const pick = (...k) => k.map(x => env[x]).find(Boolean) || '';
const url = pick('SUPABASE_URL', 'VITE_SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_URL');
const key = pick('SUPABASE_ANON_KEY', 'VITE_SUPABASE_ANON_KEY', 'NEXT_PUBLIC_SUPABASE_ANON_KEY');
if (!url || !key) { console.error('Faltam SUPABASE_URL e/ou SUPABASE_ANON_KEY no .env'); process.exit(1); }
fs.writeFileSync('config.js', 'window.ASFARC_CONFIG=' + JSON.stringify({ url, key }) + ';\n');
console.log('config.js gerado.');
