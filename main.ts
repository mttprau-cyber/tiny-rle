import f from'fs'
let e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',n=f.readdirSync(i)[0]
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',(''+f.readFileSync(i+'/'+n)).replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
