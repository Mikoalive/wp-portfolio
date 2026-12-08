/**
 * Menghasilkan PANDUAN/README.md dari PANDUAN/panduan.json.
 * Jalankan: npm run panduan
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'PANDUAN', 'panduan.json');
const target = path.join(root, 'PANDUAN', 'README.md');

const data = JSON.parse(fs.readFileSync(source, 'utf8'));
const out = [];

out.push(`# ${data.title}`, '');
out.push(data.description, '');
out.push('> File ini dihasilkan dari `panduan.json`. Jangan diedit manual:');
out.push('> ubah JSON-nya lalu jalankan `npm run panduan`.', '');
out.push('## Daftar fase', '');
out.push('| Fase | Judul | Selesai bila |');
out.push('| --- | --- | --- |');

for (const phase of data.phases) {
  out.push(`| ${phase.phase} | ${phase.title} | ${phase.doneWhen} |`);
}

out.push('');

for (const phase of data.phases) {
  out.push('---', '');
  out.push(`## Fase ${phase.phase} — ${phase.title}`, '');
  out.push(`**Tujuan:** ${phase.goal}`, '');
  out.push(`**Perkiraan waktu:** ${phase.time}`, '');
  out.push(`**Selesai bila:** ${phase.doneWhen}`, '');
  out.push('### Langkah', '');

  for (const step of phase.steps) {
    const action = step.action ? `  \`[${step.action}]\`` : '';
    out.push(`- [ ] ${step.id} ${step.text}${action}`);
  }

  out.push('');

  if (Array.isArray(phase.commands) && phase.commands.length > 0) {
    out.push('### Perintah', '');
    for (const command of phase.commands) {
      out.push(`**${command.label}**`, '');
      out.push('```powershell', command.code, '```', '');
    }
  }

  if (Array.isArray(phase.pitfalls) && phase.pitfalls.length > 0) {
    out.push('### Jebakan', '');
    for (const pitfall of phase.pitfalls) out.push(`- ${pitfall}`);
    out.push('');
  }
}

fs.writeFileSync(target, out.join('\n'), 'utf8');
console.log(`PANDUAN/README.md dibuat: ${data.phases.length} fase.`);
