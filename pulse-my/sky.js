function skyline(){
let buildings=(n,y,c)=>Array.from({length:n},(_,i)=>{let x=i*25,h=15+(i*71+y*9)%68;return '<rect x="'+x+'" y="'+(y-h)+'" width="23" height="110" fill="'+c+'"/>'}).join('')
return `<svg class="sky" viewBox="0 0 600 210" aria-hidden="true"><defs>
<pattern id="windows" width="7" height="7" patternUnits="userSpaceOnUse"><path stroke="#dcffff" opacity=".6" d="M2 1v4"/></pattern>
<g id="tower"><path fill="#198e99" d="M-19 197V104h3V76h3V61h4V48h4V36h3L0 7l2 29h3v12h4v13h4v15h3v28h3v93Z"/><path fill="#79cdc8" d="M-16 195V76h4V62h4V49h7v146Z"/>
${Array.from({length:36},(_,i)=>{let w=i<4?6:i<8?10:i<14?15:i<20?18:21;return '<path d="M-'+w+' '+(40+4*i)+'h'+2*w+'" stroke="#daffff" stroke-width="1.6"/>'}).join('')}</g></defs>
<circle cx="437" cy="94" r="63" fill="#fff6cd"/><path fill="#fff" opacity=".75" d="M123 85q12-14 29-9q20-35 46-3q19-3 26 12M457 52q14-13 30-9q20-30 42-1q19-4 25 10"/>
<path fill="#b2e8df" d="M0 210Q90 98 211 133T410 125T630 88V210"/>
${buildings(25,208,'#96dad6')}
<path fill="#54b8bb" d="M235 190l7-114h-7l-6-13h20l-5-5-2-33-2 33-6 5h23l-6 13h-6l9 114M490 199V93l35-28v134M148 190v-72l25-22v94"/>
<path fill="#2c969f" d="M508 199V89l17-24v134M321 106h75v6h-75"/><path d="M329 137l27-28 26 28" stroke="#28969f" stroke-width="3" fill="none"/>
<use href="#tower" x="325"/><use href="#tower" x="388"/>
${buildings(25,244,'#48afb1')}<path fill="url(#windows)" d="M490 97l35-29v126h-35M148 119l25-23v90h-25M421 124h27v80h-27"/>
<path stroke="#398e95" stroke-width="1.8" fill="none" d="M269 47q6-2 9 4q2-7 9-7M191 34q6-2 10 4q4-8 12-7M540 75q6-2 9 4q2-7 8-7"/>
${[0,1].map(j=>Array.from({length:32},(_,i)=>'<circle cx="'+(i*20)+'" cy="'+(201+j*18-13*Math.sin(i*.55+j))+'" r="'+(18+i%5*3)+'" fill="'+['#309f9e','#177e88'][j]+'"/>').join('')).join('')}</svg>`}
