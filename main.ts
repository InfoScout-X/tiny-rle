// edit-fix-1
const fs=require('fs'),d=fs.readdirSync('/input')[0],a=fs.readFileSync('/input/'+d,'utf8').split('\n'),o=[]
// edit-fix-2
for(let i=1;i<=a[0];i++)o.push(a[i].replace(/(.)\1*/g,m=>m.length+m[0]))
fs.mkdirSync('/output',{recursive:true})
fs.writeFileSync('/output/'+d.slice(0,-2)+'out',o.join('\n')+'\n')
