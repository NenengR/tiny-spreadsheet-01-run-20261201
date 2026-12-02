import fs from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
let m,v
const[DV,VA,RF,NM,NF,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>[c])
const th=e=>{throw e}
const fin=x=>isFinite(x)?x:th(NU)
const X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i
const tn=v=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?v?1:0:(m=X.exec(v))?+m[1]/(m[2]?100:1):th(VA)
const ts=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+''
const tb=v=>typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!==0:(m=v.toUpperCase())=='TRUE'?true:m=='FALSE'?false:th(VA)
const rk=v=>({number:0,string:1}[typeof v]??2)
const df=v=>[0,'',false][rk(v)]
const ord=(a,b)=>{a=a??df(b);b=b??df(a);const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a-b}
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[a-z]\$?[1-9]\d{0,2}(?::\$?[a-z]\$?[1-9]\d{0,2})?)(?![\w.(])|([a-z_][\w.]*)|(<=|>=|<>|[-+*/^&=<>%(),]))/gi
function parse(s){const t=[],P=p=>[p.charCodeAt(0)-64,+p.slice(1)];let i=0
for(const q of s.matchAll(TK)){let g=1;while(q[g]===undefined)g++;const w=q[g]
if(g==3){const z=w.replaceAll('$','').split(':'),a=P(z[0]),b=z[1]?P(z[1]):a;t.push([2,['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]])}
else t.push([g-1,g==1?+w:g==2?w.slice(1,-1).replaceAll('""','"'):g==4?w.toUpperCase():w])}
const is=w=>t[i]?.[0]==4&&t[i][1]==w,ex=w=>{if(!is(w))throw 0;i++}
const pri=()=>{const x=t[i++];if(!x)throw 0;if(x[0]<3)return x[0]<2?['l',x[1]]:x[1]
if(x[0]==3){if(is('(')){i++;const a=[];while(!is(')')){a.push(e(4));if(!is(','))break;i++}ex(')');return['f',x[1],a]}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['w',x[1]]}
if(x[1]=='('){const z=e(4);ex(')');return z}throw 0}
const una=()=>is('-')||is('+')?['n',t[i++][1],una()]:pri()
const pct=()=>{let a=una();for(;is('%');i++)a=['n','%',a];return a}
const e=d=>{let a=d?e(d-1):pct();while(t[i]?.[0]==4&&['^','*/','+-','&','<=>=<>'][d].includes(t[i][1]))a=['b',t[i++][1],a,d?e(d-1):pct()];return a}
const r=e(4);if(i<t.length)throw 0;return[r,t]}
function solve(txt){const at=new Map(),fml=[]
for(const ln of txt.split('\n')){if(!ln)continue;const[ref,ct]=ln.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),f=ct[0]=='=';const x={c,r,ref,p:f?parse(ct.slice(1)):0,v:f?null:ct[0]=="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(+ct==ct?+ct:ct)};at.set(r*32+c,x);if(f)fml.push(x)}
const rect=q=>q[0]=='g'?q:null
const cells=(q,f)=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(f(c,r));return o}
for(const x of fml){const s=new Set();for(const t of x.p[1])if(t[0]==2)for(const y of cells(rect(t[1]),(c,r)=>at.get(r*32+c)))if(y?.p)s.add(y);x.s=s}
const circ=new Set()
for(const x of fml){const s=new Set([x]),q=[...x.s];while(q.length){const w=q.pop();if(w===x){circ.add(x);break}if(!s.has(w)){s.add(w);q.push(...w.s)}}}
const cell=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.p)return x.v;if(circ.has(x))th(CI);if(x.v==null)x.v=ev(x.p[0])??0;return x.v}
const cellV=(c,r)=>{try{return cell(c,r)}catch(e){return e}}
const nums=a=>a.flatMap(x=>{const q=rect(x);return q?cells(q,cell).filter(v=>typeof v=='number'):[tn(ev(x))]})
const lk=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x==null||Array.isArray(x)||rk(x)!==rk(v))continue;const d=ord(x,v);if(!t){if(!d)return k}else if(t<0?d>=0:d<=0)f=k;else break}return f}
const num=a=>Math.trunc(tn(ev(a)))
const cnt=(a,l,h)=>!(a.length<l||a.length>h)
const ag=(a,f)=>f(nums(a))
const vr=a=>{const v=ev(a[0]);if(v==null)th(NF);const q=rect(a[1]);if(!q)th(VA);return[v,q]}
const side=(a,L)=>{if(!cnt(a,1,2))th(VA);const t=ts(ev(a[0]));const q=a.length==2?num(a[1]):1;if(q<0)th(VA);return L?t.slice(0,q):q===0?'':t.slice(-q)}
const part=(a,k)=>{if(!cnt(a,1,1))th(VA);const z=Math.floor(tn(ev(a[0])));if(z<61||z>2958465)th(NU);const d=new Date((z-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const FN={
SUM:a=>fin(nums(a).reduce((s,z)=>s+z,0)),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,z)=>s+z,0)/x.length):th(DV)),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){n+=cells(q,cellV).filter(v=>typeof v=='number').length}else{try{const v=ev(x);if(v!=null&&typeof v!='string')n++;else if(X.test(v))n++}catch{}}}return n},
IF:a=>{if(!cnt(a,2,3))th(VA);const c=tb(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!cnt(a,3,4))th(VA);const[v,q]=vr(a);const col=num(a[2]);const ap=a.length==4?tb(ev(a[3])):true;if(col<1)th(VA);if(col>q[3]-q[1]+1)th(RF);const k=lk(v,cells(q.with(3,q[1]),cellV),ap?1:0);if(k<0)th(NF);return cell(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(!cnt(a,2,3))th(VA);const q=rect(a[0]);if(!q)th(VA);const[,A,B,C,D]=q;let row=num(a[1]),col=a.length==3?num(a[2]):1;if(a.length<3&&B==D&&C>A){col=row;row=1}if(row<1||col<1)th(VA);if(row>D-B+1||col>C-A+1)th(RF);return cell(A+col-1,B+row-1)},
MATCH:a=>{if(!cnt(a,2,3))th(VA);const[v,q]=vr(a);const t=a.length==3?Math.sign(num(a[2])):1;if(q[2]!=q[4]&&q[1]!=q[3])th(NF);const k=lk(v,cells(q,cellV),t);return k<0?th(NF):k+1},
CONCAT:a=>a.flatMap(x=>{const q=rect(x);return q?cells(q,cell):[ev(x)]}).map(ts).join(''),
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{if(!cnt(a,1,1))th(VA);return ts(ev(a[0])).length},
DATE:a=>{if(!cnt(a,3,3))th(VA);const[y,mo,d]=a.map(num);if(y<1900||y>9999)th(NU);const s=Date.UTC(y,mo-1,d)/864e5+25569;return s<61||s>2958465?th(NU):s},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2)}
function ev(n){const k=n[0]
if(k=='l')return n[1]
if(k=='g')return n[1]==n[3]&&n[2]==n[4]?cell(n[1],n[2]):th(VA)
if(k=='w')th(NM)
if(k=='n'){const z=ev(n[2]);if(n[1]=='+')return z;const x=tn(z);return n[1]=='%'?x/100:-x||0}
if(k=='f'){const f=FN[n[1]];if(!f)th(NM);return f(n[2])}
const o=n[1]
if('&=<>'.includes(o[0])){const a=ev(n[2]),b=ev(n[3]);if(o=='&')return ts(a)+ts(b);const d=ord(a,b);return eval('d'+(o=='='?'==':o=='<>'?'!=':o)+'0')}
const x=tn(ev(n[2])),y=tn(ev(n[3]))
if(o!='^')return o=='+'?fin(x+y):o=='-'?fin(x-y):o=='*'?fin(x*y):y===0?th(DV):fin(x/y)
if(x===0)return y===0?th(NU):y<0?th(DV):0
return fin(Math.pow(x,y))}
return fml.map(x=>(v=cellV(x.c,x.r),x.ref+'\t'+(Array.isArray(v)?v[0]:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):v+'')+'\n')).join('')}
for(const d of fs.readdirSync(I)){const p=O+'/'+d;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',solve(fs.readFileSync(I+'/'+d+'/workbook.txt')+''))}
