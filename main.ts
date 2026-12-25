import fs from 'node:fs';
const [name]=fs.readdirSync('/input');
let text=fs.readFileSync('/input/'+name,'utf8');
text=text.replace(/[^\n]+/g,l=>[...l].reverse().join(''));
if(text&&!text.endsWith('\n'))text+='\n';
fs.writeFileSync('/output/'+name.replace(/\.[^.]*$/,'.out'),text);
