import fs from 'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>{throw[c]},A=Array.isArray;
const N=v=>{if(A(v))throw v;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v==null)return 0;let s=v.trim(),d=1;if(s.at(-1)=='%'){d=100;s=s.slice(0,-1)}if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s))E('#VALUE!');return Number(s)/d};
const T=v=>{if(A(v))throw v;if(typeof v=='string')return v;if(v==null)return '';if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)};
const B=v=>{if(A(v))throw v;if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v==null)return!1;const l=v.toLowerCase();return l=='true'?!0:l=='false'?!1:E('#VALUE!')};
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2,D=[0,'',!1];
function cmp(a,b){if(a===b)return 0;if(a==null)a=D[R(b)];if(b==null)b=D[R(a)];const x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return x==2?a==b?0:a?1:-1:a==b?0:a<b?-1:1}
const TK=/\s+|"(?:[^"]|"")*"|\d*\.?\d+|\$?[A-Za-z]\$?\d+|[A-Za-z]+|<=|>=|<>|[=<>+\-*/^%(),:&]/g;
function tk(s){const t=[];let m;while(m=TK.exec(s)){const x=m[0];if(x[0]=='"')t.push([1,x.slice(1,-1).replace(/""/g,'"')]);else if(/^[0-9.]/.test(x))t.push([0,+x]);else if(/[A-Za-z]/.test(x)){const u=x.toUpperCase();t.push(/\d/.test(x)?[4,u.replace(/\$/g,'')]:[5,u])}else if(!/^\s/.test(x))t.push([8,x])}return t}
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ps(t){let i=0;const pk=()=>t[i],nx=()=>t[i++],P=c=>pk()&&pk()[0]==8&&pk()[1]==c;
function ex(m){let l=un();while(pk()&&PR[pk()[1]]>=m){const o=nx()[1];l=[8,o,l,ex(PR[o]+1)]}return l}
function un(){if(P('-')||P('+')){const o=nx()[1];return[6,o,un()]}let n=pr();while(P('%')){nx();n=[7,n]}return n}
function pr(){const x=nx();if(!x)return null;
if(x[0]<2)return x;
if(x[0]==4){if(P(':')){nx();return[4,x[1],nx()[1]]}return x}
if(x[0]==5){const w=x[1];if(w=='TRUE'||w=='FALSE')return[2,w=='TRUE'];
if(P('(')){nx();const a=[];while(pk()&&pk()[1]!=')'){a.push(pk()[1]==','?null:ex(0));if(pk()&&pk()[1]==',')nx()}nx();return[5,w,a]}
return[3,w]}
if(x[0]==8&&x[1]=='('){const e=ex(0);if(P(')'))nx();return e}
return[3,'']}
return ex(0)}
function rc(r){return[r.charCodeAt(0)-65,+r.slice(1)]}
function tab(n){if(!n||n[0]!=4)E('#VALUE!');const a=rc(n[1]),b=n[2]?rc(n[2]):a,c1=Math.min(a[0],b[0]),c2=Math.max(a[0],b[0]),r1=Math.min(a[1],b[1]),r2=Math.max(a[1],b[1]);return{w:c2-c1+1,h:r2-r1+1,at:(r,c)=>String.fromCharCode(65+c1+c)+(r1+r)}}
function rg(n){const t=tab(n),o=[];for(let r=0;r<t.h;r++)for(let c=0;c<t.w;c++)o.push(t.at(r,c));return o}
const sV=r=>{try{const v=V(r);if(v!=null)return v}catch(e){}};
let C,Q=new Set();
function V(r){const c=C.get(r);if(!c)return null;if(c.v!==undefined){if(A(c.v))throw c.v;return c.v}if(Q.has(r))throw c.v=['#CIRC!'];Q.add(r);try{return c.v=ev(c.f)}catch(e){throw c.v=A(e)?e:['#VALUE!']}finally{Q.delete(r)}}
const F=r=>{if(!isFinite(r))E('#NUM!');return r},G=x=>Math.trunc(N(ev(x)));
function ev(n){if(!n)return null;const k=n[0];if(k<3)return n[1];if(k==3)E('#NAME?');if(k==4)return n[2]?E('#VALUE!'):V(n[1]);if(k==7)return N(ev(n[1]))/100;if(k==6){const v=N(ev(n[2]));return n[1]=='-'?-v:v}if(k==5)return fn(n[1],n[2]);if(k==8){const o=n[1];if(o=='&')return T(ev(n[2]))+T(ev(n[3]));if(PR[o]==1){const c=cmp(ev(n[2]),ev(n[3]));return eval(c+(o=='='?'==':o=='<>'?'!=':o)+0)}const a=N(ev(n[2])),b=N(ev(n[3]));if(o=='/'&&!b)E('#DIV/0!');if(o!='^')return F(eval('a'+o+'b'));if(!a&&!b)E('#NUM!');if(!a&&b<0)E('#DIV/0!');return F(Math.pow(a,b))}return null}
function L(a){const o=[];for(const x of a){if(!x)continue;if(x[0]==4){for(const r of rg(x)){const v=V(r);typeof v=='number'&&o.push(v)}}else o.push(N(ev(x)))}return o}
function lk(v,g,n,t){let b=-1;for(let i=0;i<n;i++){const x=g(i);if(x===undefined||typeof x!=typeof v)continue;const m=cmp(x,v);if(t==0?m==0:t>0?m>0:m<0){if(!t)b=i;break}if(t)b=i}return b}
function fn(w,a){
if(w=='IF')return B(ev(a[0]))?(a[1]?ev(a[1]):!1):(a[2]?ev(a[2]):!1);
if(w=='SUM')return F(L(a).reduce((x,y)=>x+y,0));
if(w=='AVERAGE'){const l=L(a);if(!l.length)E('#DIV/0!');return F(l.reduce((x,y)=>x+y,0))/l.length}
if(w=='MIN'||w=='MAX'){const l=L(a);if(!l.length)return 0;return F(w=='MIN'?Math.min(...l):Math.max(...l))}
if(w=='COUNT'){let n=0;for(const x of a){if(!x)continue;if(x[0]==4){for(const r of rg(x)){typeof sV(r)=='number'&&n++}}else{try{const v=ev(x);if(v!=null){try{N(v);n++}catch{}}}catch{}}}return n}
if(w=='CONCAT'){let s='';for(const x of a){if(!x)continue;if(x[0]==4){for(const r of rg(x))s+=T(V(r))}else s+=T(ev(x))}return s}
if(w=='LEFT'||w=='RIGHT'){const t=T(ev(a[0]));const n=a[1]?G(a[1]):1;if(n<0)E('#VALUE!');return w=='LEFT'?t.slice(0,n):n==0?'':t.slice(-n)}
if(w=='LEN')return T(ev(a[0])).length;
if(w=='DATE'){const y=G(a[0]),mo=G(a[1]),d=G(a[2]);if(y<1900|y>9999)E('#NUM!');const s=Math.floor(Date.UTC(y,mo-1,d)/864e5)+25569;if(s<61|s>2958465)E('#NUM!');return s}
if(w=='YEAR'||w=='MONTH'||w=='DAY'){const s=Math.floor(N(ev(a[0])));if(s<61|s>2958465)E('#NUM!');const dt=new Date((s-25569)*864e5);return w=='YEAR'?dt.getUTCFullYear():w=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
if(w=='VLOOKUP'){const v=ev(a[0]);if(v==null)E('#N/A');const t=tab(a[1]),c=G(a[2]),ap=a[3]?B(ev(a[3])):1;if(c<1|c>t.w)E(c<1?'#VALUE!':'#REF!');const r=lk(v,i=>sV(t.at(i,0)),t.h,ap?1:0);if(r<0)E('#N/A');return V(t.at(r,c-1))}
if(w=='INDEX'){const t=tab(a[0]),q=G(a[1]),b=a.length<3&&t.h==1&&t.w>1,r=b?1:q,c=b?q:a.length<3?1:G(a[2]);if(r<1|c<1)E('#VALUE!');if(r>t.h|c>t.w)E('#REF!');return V(t.at(r-1,c-1))}
if(w=='MATCH'){const v=ev(a[0]);if(v==null)E('#N/A');const t=tab(a[1]),u=t.h>1,ty=a[2]?Math.sign(N(ev(a[2]))):1;if(t.h>1&&t.w>1)E('#N/A');const r=lk(v,i=>sV(t.at(u?i:0,u?0:i)),Math.max(t.h,t.w),ty);if(r<0)E('#N/A');return r+1}
E('#NAME?')}
const fmt=v=>A(v)?v[0]:v==null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE';
function load(txt){C=new Map();const ord=[];for(let ln of txt.split(/\r?\n/)){const t=ln.indexOf('\t');if(t<0)continue;const ref=ln.slice(0,t),ct=ln.slice(t+1);if(ct[0]=='='){let f;try{f=ps(tk(ct.slice(1)))}catch(e){f=[3,'']}C.set(ref,{f});ord.push(ref)}else C.set(ref,{v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?!0:ct=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct})}return ord}
const ids=fs.readdirSync(I).filter(x=>x[0]=='i').sort();
for(const id of ids){const ord=load(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));const out=[];for(const r of ord){let v;try{v=V(r)}catch(e){v=A(e)?e:['#VALUE!']}out.push(r+'\t'+fmt(v))}fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',out.join('\n')+'\n')}
