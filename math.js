(function(root){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const gcd=(a,b)=>b?gcd(b,a%b):a;
const dec=(n,p)=>String(Number((n/10**p).toFixed(p)));
function num(q,a,unit='',p=0){
const s=10**p,n=Math.round(a*s),set=new Set();
const near=[n+1,n-1,n+2,n-2,n+10,n-10];let guard=0;
while(set.size<3&&guard++<200){const v=guard<100?pick(near):n+R(3,30);if(v>=0&&v!==n)set.add(v)}
const f=v=>dec(v,p)+unit;
return{q,a:f(n),w:[...set].map(f)}
}
function txt(q,a,w){return{q,a,w}}
function frac(q,n,d){const red=(x,y)=>{const g=gcd(x,y);return y/g===1?String(x/g):`${x/g}/${y/g}`};const a=red(n,d),set=new Set();let guard=0;while(set.size<3&&guard++<300){const x=Math.max(1,n+R(-3,4)),y=Math.max(2,d+R(-2,3)),c=red(x,y);if(x*d!==n*y&&c!==a)set.add(c)}return{q,a,w:[...set]}}
const G={
1:[()=>{const a=R(1,9),b=R(1,9);return num(`${a} + ${b} = ?`,a+b)},()=>{const a=R(5,18),b=R(1,Math.min(9,a));return num(`${a} - ${b} = ?`,a-b)},()=>{const a=R(11,98);return num(`${a}보다 1 큰 수는?`,a+1)},()=>{const s=new Set();while(s.size<4)s.add(R(10,99));const v=[...s],m=Math.max(...v);return txt(`가장 큰 수는? (${v.join(', ')})`,String(m),v.filter(x=>x!==m).map(String))}],
2:[()=>{const a=R(15,79),b=R(12,99-a);return num(`${a} + ${b} = ?`,a+b)},()=>{const a=R(31,99),b=R(12,a-5);return num(`${a} - ${b} = ?`,a-b)},()=>{const a=R(2,9),b=R(1,9);return num(`${a} × ${b} = ?`,a*b)},()=>{const m=R(1,5),c=R(1,99);return num(`${m}m ${c}cm는 몇 cm?`,m*100+c,'cm')}],
3:[()=>{const a=R(120,599),b=R(110,399);return num(`${a} + ${b} = ?`,a+b)},()=>{const a=R(400,999),b=R(110,399);return num(`${a} - ${b} = ?`,a-b)},()=>{const a=R(12,89),b=R(3,9);return num(`${a} × ${b} = ?`,a*b)},()=>{const b=R(2,9),c=R(2,9);return num(`${b*c} ÷ ${b} = ?`,c)}],
4:[()=>{const a=R(123,789),b=R(12,48);return num(`${a} × ${b} = ?`,a*b)},()=>{const b=R(12,45),c=R(3,25);return num(`${b*c} ÷ ${b} = ?`,c)},()=>{const d=R(5,12),a=R(1,d-2),b=R(1,d-1-a);return frac(`${a}/${d} + ${b}/${d} = ?`,a+b,d)},()=>{const a=R(11,89),b=R(11,89);return num(`${dec(a,1)} + ${dec(b,1)} = ?`,(a+b)/10,'',1)}],
5:[()=>{const a=R(5,40),b=R(2,9),c=R(2,9);return num(`${a} + ${b} × ${c} = ?`,a+b*c)},()=>{const a=R(3,20),b=R(2,15),c=R(2,8);return num(`(${a} + ${b}) × ${c} = ?`,(a+b)*c)},()=>{const [a,b]=pick([[4,6],[6,8],[8,12],[9,12],[10,15],[6,9],[12,18]]);return num(`${a}와 ${b}의 최소공배수는?`,a*b/gcd(a,b))},()=>{const r=R(2,10);return num(`반지름 ${r}cm인 원의 넓이는? (원주율 3.14)`,r*r*314/100,'cm²',2)}],
6:[()=>{const d=R(3,9),n=R(1,d-1),k=R(2,6);return frac(`${n}/${d} ÷ ${k} = ?`,n,d*k)},()=>{const p=pick([10,20,25,30,40,50,75]),t=R(2,20)*20;return num(`${t}의 ${p}%는?`,t*p/100)},()=>{const r=R(2,10);return num(`반지름 ${r}cm인 원의 둘레는? (원주율 3.14)`,r*628/100,'cm',2)},()=>{const a=R(2,12),b=R(2,9),c=R(2,9);return num(`가로 ${a}cm, 세로 ${b}cm, 높이 ${c}cm인 직육면체의 부피는?`,a*b*c,'cm³')}]
};
root.MATH={make:g=>pick(G[g])(),G};
})(typeof window!=='undefined'?window:globalThis);
