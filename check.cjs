const fs=require('node:fs'), assert=require('node:assert/strict');
const script=fs.readFileSync('business-tools.html','utf8').split('<script>')[1].split('</script>')[0];
const tools=[];
new Function('tool',script.slice(0,script.indexOf('function tool'))+script.slice(script.indexOf("tool('01")))(
 (title,slug,tip,fields,compute)=>tools.push((...args)=>compute(...fields.map((f,i)=>args[i]??f[1]))));
const [sales,plan,quote]=tools;
assert.match(sales(),/20 sales to break even · 60 sales/);
assert.match(sales(300,20),/30 sales to break even · 90 sales/);
assert.match(sales(300,10),/zero/);
assert.match(sales(1,0.3,0.2,0),/10 sales to break even/);
assert.match(plan(),/3 posts fit · 230 minutes for 4 posts · 50 more/);
assert.match(plan(230),/4 posts fit/);
assert.match(plan(0),/0 posts fit/);
assert.match(plan(60,10,0,0),/above zero/);
assert.match(quote(),/45.00.*290.00/);
assert.match(quote(100,0,3,3,0),/33.34.*100.02/);
console.log('10 calculator checks passed');
