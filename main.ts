F=require('fs')
i=F.readdirSync('/input')[0]
F.writeFileSync('/output/'+i.slice(0,-2)+'out',(F.readFileSync('/input/'+i)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))