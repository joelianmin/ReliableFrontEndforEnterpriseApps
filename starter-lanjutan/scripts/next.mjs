#!/usr/bin/env node
// Menjalankan Next.js tanpa telemetri (dipakai oleh npm run dev/build/start).
import { run } from './_util.mjs';

const [cmd, ...rest] = process.argv.slice(2);
const port = ['dev', 'start'].includes(cmd) ? ['-p', '3000'] : [];
process.exit(run('next', [cmd, ...port, ...rest]).ok ? 0 : 1);
