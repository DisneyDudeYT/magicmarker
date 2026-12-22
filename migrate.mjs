import fs from 'node:fs';
const slug=s=>String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'x';
const films=JSON.parse(fs.readFileSync('data/films.json','utf8'));
fs.mkdirSync('content/films',{recursive:true});fs.mkdirSync('content/characters',{recursive:true});
const map=new Map();
const conv=c=>{const o={...c};if(o.signature){o.mainautographs=[{picture:o.signature,caption:o.signaturecaption||''}];}delete o.signature;delete o.signaturecaption;delete o.series;return o};
for(const f of films){const {characters=[],...rest}=f;
 fs.writeFileSync(`content/films/${slug(f.name)}.json`,JSON.stringify(rest,null,1));
 for(const c of characters){const k=c.name.toLowerCase();
  if(map.has(k)){map.get(k).films.push(f.name)}else{const o=conv(c);if(o.versions)o.versions=o.versions.map(conv);o.films=[f.name];map.set(k,o)}}}
const used=new Set();
for(const c of map.values()){let s=slug(c.name),n=2;while(used.has(s))s=slug(c.name)+'-'+n++;used.add(s);
 fs.writeFileSync(`content/characters/${s}.json`,JSON.stringify(c,null,1))}
console.log(films.length+' films, '+map.size+' characters written');
