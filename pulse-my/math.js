function calculate(type,x,y){
if(!Number.isFinite(x)||x<=0||x>1000000)throw Error('Enter a positive value up to 1,000,000.')
if(type==='BMI'){
if(x>650||!Number.isFinite(y)||y<50||y>275)throw Error('Check kg and cm. Demo limits are 650 kg and 50–275 cm.')
return x/(y/100)**2}
if(type==='kg → g')return x*1000
if(type==='g → mg')return x*1000
if(type==='mL → L')return x/1000
if(type==='cm → m')return x/100
throw Error('Unavailable')}
if(typeof module!=='undefined')module.exports=calculate
