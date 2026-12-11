F=require('fs')
i=F.readdirSync('/input').shift()
F.writeFileSync('/output/'+i.replace(/..$/,'out'),F.readFileSync('/input/'+i,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))