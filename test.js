const assert = require('assert');
const {info, daysIn} = require('./script.js');
for (let d=25; d<=31; d++) assert.strictEqual(info(2026,12,d).left, 32-d);
assert.strictEqual(info(2027,1,1).left, 0);
assert.strictEqual(info(2027,1,2), null);
assert.strictEqual(info(2026,2,29), null);
assert.strictEqual(daysIn(2028,2), 29);
const notes = new Set();
for (let t=Date.UTC(2026,0,1); t<=Date.UTC(2027,0,1); t+=864e5){
  const x = new Date(t); notes.add(info(x.getUTCFullYear(), x.getUTCMonth()+1, x.getUTCDate()).note);
}
assert.strictEqual(notes.size, 366);
console.log('All date tests passed');
