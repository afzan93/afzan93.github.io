const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
fs.writeFileSync('index.html',read('shell.html').replace('CSS',()=>read('main.css')).replace('DATA',()=>['apps','icons','library'].map(k=>'const '+k+'='+read(k+'.json')+';').join('\n')).replace('CODE',()=>['integration','math','sky','modules','app'].map(k=>read(k+'.js')).join('\n')))

