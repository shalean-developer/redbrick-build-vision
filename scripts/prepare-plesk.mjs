import fs from 'node:fs';
import path from 'node:path';
const base='/b/team-edlick';
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory()){if(!['node_modules','.git','.next','out','public'].includes(e.name))walk(p);continue;}if(!/\.(tsx|ts)$/.test(p))continue;let s=fs.readFileSync(p,'utf8');s=s.replace(/(["'`])\/(assets\/|projects\/gallery\/|brand\/)/g, '$1'+base+'/$2');fs.writeFileSync(p,s);}}
for(const dir of ['app','components','lib'])walk(dir);
