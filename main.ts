import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as w}from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:U='/output'}=process.env
const E=x=>({e:x}),Y=v=>v&&typeof v=='object'&&typeof v.e=='string',eD=E('#DIV/0!'),eV=E('#VALUE!'),eR=E('#REF!'),eN=E('#NAME?'),eA=E('#N/A'),eU=E('#NUM!'),eC=E('#CIRC!')
const X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>typeof v=='number'?v:v===null?0:Y(v)?v:typeof v=='boolean'?v?1:0:((m)=>m?m[2]=='%'?+m[1]/100:+m[1]:eV)(X.exec(v))
const T=v=>typeof v=='string'?v:v===null?'':Y(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15))
const B=v=>typeof v=='boolean'?v:Y(v)?v:v===null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??eV
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2
const O=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=R(a)-R(b);if(x)return x<0?-1:1;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const G=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
function K(s){const o=[];let i=0;for(;i<s.length;){G.lastIndex=i;const m=G.exec(s);if(!m)break;i=G.lastIndex;o.push(m)}return o}
const F=s=>s.charCodeAt(0)-64
const EP=Date.UTC(1899,11,30)
function S(txt){const M=new Map(),L=[]
const CL=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o}
const H=v=>Y(v)?v:Math.trunc(v)
const NM=a=>{const x=a.flatMap(n=>n.q?CL(n.q):[N(n())]);const e=x.find(Y);return e||x.filter(v=>typeof v=='number')}
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||Y(x)||v===null||Y(v)||R(x)!==R(v))continue;const o=O(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f}
const FI=x=>isFinite(x)?x:eU
const AG=(a,f)=>{const x=NM(a);return Y(x)?x:f(x)}
const VT=a=>{const v=a[0]();if(Y(v))return v;if(v===null)return eA;const q=a[1].q;return q?[v,q]:eV}
const pr=o=>({'&':2,'+':3,'-':3,'*':4,'/':4,'^':5,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1}[o]||0)
const F2={
SUM:a=>AG(a,x=>{let s=0;for(const v of x)s+=v;return FI(s)}),
AVERAGE:a=>AG(a,x=>{if(!x.length)return eD;let s=0;for(const v of x)s+=v;return FI(s/x.length)}),
MIN:a=>AG(a,x=>{let m=x.length?x[0]:0;for(const v of x)if(v<m)m=v;return m}),
MAX:a=>AG(a,x=>{let m=x.length?x[0]:0;for(const v of x)if(v>m)m=v;return m}),
COUNT:a=>{let n=0;for(const x of a){const q=x.q;if(q){for(const v of CL(q))if(typeof v=='number')n++}else{const v=x();if(v!==null&&!Y(N(v)))n++}}return n},
IF:a=>{if(![2,3].includes(a.length))return eV;const c=B(a[0]());if(Y(c))return c;return c?a[1]():a.length==3?a[2]():false},
VLOOKUP:a=>{if(![3,4].includes(a.length))return eV;const r=VT(a);if(Y(r))return r;const v=r[0],q=r[1];const c=H(N(a[2]()));if(Y(c))return c;const p=a.length==4?B(a[3]()):true;if(Y(p))return p;if(c<1)return eV;if(c>q[3]-q[1]+1)return eR;const k=LK(v,CL([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?eA:V(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(![2,3].includes(a.length))return eV;const q=a[0].q;if(!q)return eV;let r=H(N(a[1]()));if(Y(r))return r;let c=1;if(a.length==3){c=H(N(a[2]()));if(Y(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return eV;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return eR;return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(![2,3].includes(a.length))return eV;const r=VT(a);if(Y(r))return r;const v=r[0],q=r[1];let t=1;if(a.length==3){t=H(N(a[2]()));if(Y(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return eA;const k=LK(v,CL(q),t);return k<0?eA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=x.q;for(const v of q?CL(q):[x()]){const t=T(v);if(Y(t))return t;s+=t}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{if(a.length!=1)return eV;const t=T(a[0]());return Y(t)?t:t.length},
DATE:a=>{if(a.length!=3)return eV;const p=a.map(x=>H(N(x())));for(const v of p)if(Y(v))return v;if(p[0]<1900||p[0]>9999)return eU;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&&s<=2958465?s:eU},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)}
function SD(a,l){if(![1,2].includes(a.length))return eV;const t=T(a[0]());if(Y(t))return t;const n=a.length==2?H(N(a[1]())):1;if(Y(n))return n;if(n<0)return eV;return l?t.slice(0,n):n?t.slice(-n):''}
function PT(a,k){if(a.length!=1)return eV;let n=N(a[0]());if(Y(n))return n;n=Math.floor(n);if(n<61||n>2958465)return eU;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function V(c,r){const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(CI.has(x))return eC;if(x.v===undefined){const y=x.t();x.v=y===null?0:y===undefined?eV:y}return x.v}
function bi(o,a,b){const x=a()
if(o=='&'){const s=T(x);if(Y(s))return s;const t=T(b());return Y(t)?t:s+t}
if(pr(o)==1){if(Y(x))return x;const y=b();if(Y(y))return y;const p=O(x,y);return{'=':p==0,'<>':p!=0,'<':p<0,'>':p>0,'<=':p<=0,'>=':p>=0}[o]}
const u=N(x);if(Y(u))return u;const w=N(b());if(Y(w))return w
if(o=='+')return FI(u+w);if(o=='-')return FI(u-w);if(o=='*')return FI(u*w)
if(o=='/')return w==0?eD:FI(u/w)
if(u==0&&w==0)return eU;if(u==0&&w<0)return eD
const p=u**w;return p!=p?eU:FI(p)}
function J(s,C){const t=K(s);let i=0;const q=v=>t[i]?.[5]==v
const x=v=>{if(!q(v))throw new Error('x');i++}
const L=(f,q)=>{f.q=q;return f}
function e(m){let a=U();while(pr(t[i]?.[5])>m){const o=t[i++][5],l=a,r=e(pr(o));a=()=>bi(o,l,r)}return a}
function Z(){const n=t[i++];if(!n)throw new Error('e');if(n[1])return()=>+n[1];if(n[2])return()=>n[2].slice(1,-1).replaceAll('""','"');if(n[3]){const[a,b]=n[3].replaceAll('$','').split(':');const u=[F(a),+a.slice(1)],w=b?[F(b),+b.slice(1)]:u,q=[2,Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])];if(!b)C.s.push(u);else C.q.push(q);const f=()=>!b?V(u[0],u[1]):eV;f.q=q;return f}if(n[4]){const w=n[4].toUpperCase();if(q('(')){i++;const a=[];while(!q(')')){a.push(e(0));if(!q(','))break;i++}x(')');const f=F2[w];return()=>f?f(a):eN}if(w=='TRUE'||w=='FALSE')return()=>w=='TRUE';return()=>eN}const a=e(0);x(')');return a}
function U(){if(q('-')||q('+')){const o=t[i++][5],a=U();return()=>o=='+'?a():((x)=>Y(x)?x:x==0?0:-x)(N(a()))}return W()}
function W(){let a=Z();while(q('%')){i++;const p=a;a=()=>((x)=>Y(x)?x:x/100)(N(p()))}return a}
const a=e(0);if(t[i])throw new Error('z');return a}
for(const l of txt.split('\n')){if(!l)continue;const j=l.indexOf('\t'),f=l.slice(0,j),o=l.slice(j+1),m=o[0]=='=';const g={s:[],q:[]};const x={k:f,c:F(f),r:+f.slice(1),f:m,t:m?J(o.slice(1),g):null,g,v:m?undefined:o[0]=="'"?o.slice(1):o=='TRUE'?true:o=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(o)?+o:o};M.set(x.r*32+x.c,x);if(m)L.push(x)}
for(const f of L){const o=[];for(const g of f.g.s){const x=M.get(g[1]*32+g[0]);if(x&&x.f)o.push(x)}for(const r of f.g.q)for(const g of L)if(g.c>=r[1]&&g.c<=r[3]&&g.r>=r[2]&&g.r<=r[4])o.push(g);f.d=o}
const CI=new Set()
for(const f of L){const st=[...f.d],sn=new Set();while(st.length){const w=st.pop();if(w===f){CI.add(f);break}if(sn.has(w))continue;sn.add(w);for(const u of w.d)st.push(u)}}
return{o:L,g:x=>V(x.c,x.r)}}
const FV=v=>Y(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v||0)
for(const id of b(I).sort()){const s=S(c(I+'/'+id+'/workbook.txt','utf8'));a(U+'/'+id,{recursive:true});w(U+'/'+id+'/values.txt',s.o.map(x=>x.k+'\t'+FV(s.g(x))+'\n').join(''))}
