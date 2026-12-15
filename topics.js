const units=['Foundations','Rates & approximation','Modes of convergence','Limit theorems & inference','Strong laws & likelihood']
const lessons=[
 ['characteristic-functions','Characteristic functions','2, 4–9',9,'c.f.',0],
 ['moments','Moments & Taylor expansions','5–8, 10, 12–13',6,'Taylor',0],
 ['levy','Continuity theorem','9–11',5,'Continuity theorem',0],
 ['weak-law','Weak law of large numbers','1, 10–11, 23–24',10,'WLLN',0],
 ['sample-variance','Sample variance','2–4, 38',8,'Variance',0],
 ['clt','Central limit theorem','1, 11–15, 22–24',10,'CLT',0],
 ['rates','Rates under fractional moments','11–14',9,'Rates',1],
 ['stochastic-order','Orders in probability','14, 17, 46',6,'Stochastic orders',1],
 ['berry-esseen','Berry–Esseen inequality','13, 15, 18',5,'Berry–Esseen',1],
 ['probability-law','Probability versus distribution','19–24, 30–32',10,'Probability & distribution',2],
 ['moments-tails','Lᵣ convergence & tail bounds','25–28, 32–33',10,'Moments & tails',2],
 ['almost-sure','Almost sure convergence','27–33, 36',10,'Almost surely',2],
 ['borel-cantelli','Borel–Cantelli lemmas','29–33, 41, 48–50, 52',12,'Borel–Cantelli',2],
 ['mapping','Continuous mapping & arithmetic','34–37',12,'Mapping',3],
 ['slutsky','Slutsky’s theorem','37, 41–47',15,'Slutsky',3],
 ['studentization','Consistency & studentization','37–39, 41',9,'Studentization',3],
 ['delta','The delta method','39–41',9,'Delta method',3],
 ['strong-law','Strong law & truncation','33, 48–54, 56',12,'Truncation',4],
 ['subsequences','Closing the strong law proof','55–58',14,'Geometric indices',4],
 ['likelihood','Maximum likelihood estimation','59–61',7,'MLE',4]
].map(([id,name,pages,min,short,unit],i)=>{
 const [c,l]=[['#b29aff','#7253cb'],['#62e1c7','#008373'],['#ffb678','#b05f17'],['#76b9ff','#2f71ab'],['#f19ccd','#b44483'],['#c2d98a','#598031']][i%6]
 return {id,name,pages,min,short,unit,c,l}
})
