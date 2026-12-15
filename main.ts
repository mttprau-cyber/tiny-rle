let fs=require('fs'),p=process.env,i=p.MAKEFUN_INPUT_DIR||'/input',o=p.MAKEFUN_OUTPUT_DIR||'/output',f=fs.readdirSync(i)[0];
fs.writeFileSync(o+'/'+f.slice(0,-2)+'out',`${fs.readFileSync(i+'/'+f)}`.replace(/.*\n/,'').replace(/(\w)\1*/g,m=>m.length+m[0]))
