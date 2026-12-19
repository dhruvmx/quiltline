const assert=require('node:assert/strict'),plan=require('./allocate.js')
for(let a=0;a<12;a++)for(let b=0;b<12;b++)for(let stock=0;stock<25;stock++){
 const rows=[[a,0,true],[b,1,true],[4,0,false]]
 let p=plan(rows,stock)
 assert.equal(p[2],0)
 assert.equal(p[0]+p[1],Math.min(stock,a+Math.max(0,b-1)))
 assert(p[0]<=a&&p[1]<=Math.max(0,b-1))
 if(a*b>0){
 let best=0
 for(let i=0;i<=Math.min(a,stock);i++)best=Math.max(best,Math.min(i/a,(1+stock-i)/b))
 assert.equal(Math.min(p[0]/a,(1+p[1])/b),best)
 }
}
console.log('3600 cases passed')
