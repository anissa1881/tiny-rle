F=require('fs')
i=F.readdirSync('/input')[0]
s=F.readFileSync('/input/'+i)+''
F.writeFileSync('/output/'+i.slice(0,-2)+'out',s.replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
