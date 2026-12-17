const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = fs.readFileSync(__dirname + '/js/app.js', 'utf8');
const storage = new Map();
const load = () => new Function('window','localStorage', source + `
  let merge;
  pdfToolPage = (_, config) => { merge = config.process; };
  mergeCsvRun(null);
  return {parseRanges, merge, TOOLS, suggestionKind, suggestTools, favorites, toggleFavorite};
`)({addEventListener() {}}, {getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)});
const app = load();
async function run() {
  assert.deepEqual(app.parseRanges('5', 5), [4]);
  assert.deepEqual(app.parseRanges('2-4,1,3', 4), [1,2,3,0]);
  for (const range of ['0','3-2','1-','9','']) assert.throws(() => app.parseRanges(range, 5));
  const merge = (headers, ...values) => app.merge(values.map(value => ({file:new File([value], 'data.csv')})), {headers}, {set() {}});
  const result = await merge('yes', 'a,b\r\n1,"two\nlines"', 'a,b\n3,4');
  assert.equal(await result.blob.text(), 'a,b\n1,"two\nlines"\n3,4');
  assert.equal(result.stats[1][1], '2');
  assert.equal((await merge('no','1,2','3,4')).stats[1][1], '2');
  await assert.rejects(merge('yes','a,b','b,a'), /order/);
  await assert.rejects(merge('yes','a,b','a,b\n1'), /count/);
  await assert.rejects(merge('yes','a,b','a,b\n"1'), /Unclosed/);
  assert.equal(new Set(app.TOOLS.map(t => t.id)).size, 27);
  for (const [name, contents, id] of [['a.CSV','a,b','csv-to-xlsx'],['a.xlsx','PK','xlsx-to-csv'],['a.txt','abc','text-to-pdf'],['a.csv','%PDF','merge-pdf'],['a.zip','PK','unzip']]) {
    const kind = await app.suggestionKind(new File([contents], name));
    assert.equal(app.suggestTools(kind)[0].id, id);
  }
  app.toggleFavorite('merge-pdf');
  assert.ok(load().favorites.has('merge-pdf'));
  app.toggleFavorite('merge-pdf');
  assert.equal(load().favorites.size, 0);
  console.log('Regression checks passed');
}
run().catch(error => {console.error(error); process.exitCode = 1;});
