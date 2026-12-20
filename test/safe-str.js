import assert from 'node:assert/strict';
import { safe_str_from_cps } from '../src/lib.js';

const cps = [97, 98, 99, 100]; // "abcd"
assert.equal(safe_str_from_cps(cps, 2), 'a\u2026d');
assert.equal(safe_str_from_cps(cps, 1), '\u2026');
assert.equal(safe_str_from_cps(cps, 0), '\u2026');
console.log('PASS safe_str_from_cps');
