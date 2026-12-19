function plan(rows,stock){
 const give=rows.map(()=>0)
 while(stock-->0){
  let pick=-1,low=1,step=0
  rows.forEach(([target,held,open],i)=>{
   if(!open||target<=held+give[i])return
   const ratio=(held+give[i])/target
   if(ratio<low||ratio===low&&1/target>step){pick=i;low=ratio;step=1/target}
  })
  if(pick<0)break
  give[pick]++
 }
 return give
}
if(typeof module!=='undefined')module.exports=plan
