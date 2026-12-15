import q from'fs'
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,n=q.readdirSync(i)[0]
q.writeFileSync(o+'/'+n.slice(0,-2)+'out',(''+q.readFileSync(i+'/'+n)).replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))