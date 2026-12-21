const c=require('./math'),a=require('node:assert/strict')
a.equal(c('BMI',81,180),25);a.equal(c('cm → m',175),1.75);a.equal(c('kg → g',.5),500);a.equal(c('g → mg',.3),300);a.equal(c('mL → L',200),.2)
for(let x of [0,-1,NaN,Infinity,undefined]){a.throws(()=>c('BMI',x,170));a.throws(()=>c('BMI',55,x))}
console.log('15 checks passed')
