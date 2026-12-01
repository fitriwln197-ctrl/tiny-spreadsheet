import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',U=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const E=c=>({e:c}),Y=v=>v&&typeof v=='object'&&typeof v.e=='string'
const X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(Y(v))return v;if(typeof v=='boolean')return v?1:0;const m=X.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:E('#VALUE!')}
const T=v=>typeof v=='string'?v:v===null?'':Y(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15)))
const B=v=>{if(typeof v=='boolean')return v;if(Y(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:E('#VALUE!')}
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2
const O=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const G=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
function K(s){const o=[];let i=0;for(;i<s.length;){G.lastIndex=i;const m=G.exec(s);if(!m)break;i=G.lastIndex;o.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}return o}
const F=s=>s.charCodeAt(0)-64
function W2(s){const a=[],b=[];for(const n of K(s)){if(n[0]!=2)continue;const[x,y]=n[1].split(':');const u=[F(x),+x.slice(1)];if(!y){a.push(u);continue}const w=[F(y),+y.slice(1)];b.push([2,Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])])}return[a,b]}
function S(txt){const M=new Map(),L=[]
const H2=v=>v===null?0:v===undefined?E('#VALUE!'):v
const CL=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o}
const H=v=>Y(v)?v:Math.trunc(v)
const NM=a=>{const o=[];for(const n of a){const q=n.q;if(q){for(const v of CL(q)){if(Y(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(n());if(Y(v))return v;o.push(v)}}return o}
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||Y(x)||v===null||Y(v)||R(x)!==R(v))continue;const o=O(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
const FI=x=>isFinite(x)?x:E('#NUM!')
const AG=(a,f)=>{const x=NM(a);return Y(x)?x:f(x)}
const VT=a=>{const v=a[0]();if(Y(v))return v;if(v===null)return E('#N/A');const q=a[1].q;return q?[v,q]:E('#VALUE!')}
const F2={
SUM:a=>AG(a,x=>{let s=0;for(const v of x)s+=v;return FI(s)}),
AVERAGE:a=>AG(a,x=>{if(!x.length)return E('#DIV/0!');let s=0;for(const v of x)s+=v;return FI(s/x.length)}),
MIN:a=>AG(a,x=>{let m=x.length?x[0]:0;for(const v of x)if(v<m)m=v;return m}),
MAX:a=>AG(a,x=>{let m=x.length?x[0]:0;for(const v of x)if(v>m)m=v;return m}),
COUNT:a=>{let n=0;for(const x of a){const q=x.q;if(q){for(const v of CL(q))if(typeof v=='number')n++}else{const v=x();if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!Y(N(v))))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const c=B(a[0]());if(Y(c))return c;return c?a[1]():a.length==3?a[2]():false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E('#VALUE!');const r=VT(a);if(Y(r))return r;const v=r[0],q=r[1];const c=H(N(a[2]()));if(Y(c))return c;const p=a.length==4?B(a[3]()):true;if(Y(p))return p;if(c<1)return E('#VALUE!');if(c>q[3]-q[1]+1)return E('#REF!');const k=LK(v,CL([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?E('#N/A'):V(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const q=a[0].q;if(!q)return E('#VALUE!');let r=H(N(a[1]()));if(Y(r))return r;let c=1;if(a.length==3){c=H(N(a[2]()));if(Y(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E('#REF!');return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const r=VT(a);if(Y(r))return r;const v=r[0],q=r[1];let t=1;if(a.length==3){t=H(N(a[2]()));if(Y(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return E('#N/A');const k=LK(v,CL(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=x.q;for(const v of q?CL(q):[x()]){const t=T(v);if(Y(t))return t;s+=t}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{if(a.length!=1)return E('#VALUE!');const t=T(a[0]());return Y(t)?t:t.length},
DATE:a=>{if(a.length!=3)return E('#VALUE!');const p=[];for(const x of a){const v=H(N(x()));if(Y(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return E('#NUM!');const s=(Date.UTC(p[0],p[1]-1,p[2])-Date.UTC(1899,11,30))/864e5;return s>=61&&s<=2958465?s:E('#NUM!')},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)}
function SD(a,l){if(a.length<1||a.length>2)return E('#VALUE!');const t=T(a[0]());if(Y(t))return t;const n=a.length==2?H(N(a[1]())):1;if(Y(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)}
function PT(a,k){if(a.length!=1)return E('#VALUE!');let n=N(a[0]());if(Y(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');const d=new Date(Date.UTC(1899,11,30)+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function V(c,r){const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(CI.has(x))return E('#CIRC!');if(x.v===undefined)x.v=H2(x.t());return x.v}
function bi(o,a,b){const x=a()
if(o=='&'){const s=T(x);if(Y(s))return s;const t=T(b());return Y(t)?t:s+t}
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){if(Y(x))return x;const y=b();if(Y(y))return y;const p=O(x,y);return o=='='?p==0:o=='<>'?p!=0:o=='<'?p<0:o=='>'?p>0:o=='<='?p<=0:p>=0}
const u=N(x);if(Y(u))return u;const w=N(b());if(Y(w))return w
if(o=='+')return FI(u+w);if(o=='-')return FI(u-w);if(o=='*')return FI(u*w)
if(o=='/')return w==0?E('#DIV/0!'):FI(u/w)
if(u==0&&w==0)return E('#NUM!');if(u==0&&w<0)return E('#DIV/0!')
const p=Math.pow(u,w);return p!=p?E('#NUM!'):FI(p)}
function J(s){const t=K(s);let i=0;const q=v=>t[i]&&t[i][0]==4&&t[i][1]==v
const pr=o=>o=='&'?2:o=='+'||o=='-'?3:o=='*'||o=='/'?4:o=='^'?5:o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='?1:0
const L=(f,q)=>{f.q=q;return f}
function e(m){let a=U();while(t[i]&&t[i][0]==4&&pr(t[i][1])>m){const o=t[i++][1],l=a,r=e(pr(o));a=()=>bi(o,l,r)}return a}
function Z(){const n=t[i++];if(!n)throw new Error('e');if(n[0]==0)return()=>n[1];if(n[0]==2){const[a,b]=n[1].split(':');const u=[F(a),+a.slice(1)];if(!b)return L(()=>V(u[0],u[1]),[2,u[0],u[1],u[0],u[1]]);const w=[F(b),+b.slice(1)];return L(()=>E('#VALUE!'),[2,Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])])}if(n[0]==3){if(q('(')){i++;const a=[];if(!q(')')){a.push(e(0));while(q(',')){i++;a.push(e(0))}}if(!q(')'))throw new Error('x');i++;const f=F2[n[1]];return()=>f?f(a):E('#NAME?')}if(n[1]=='TRUE')return()=>true;if(n[1]=='FALSE')return()=>false;return()=>E('#NAME?')}if(n[1]=='('){const a=e(0);if(!q(')'))throw new Error('x');i++;return a}throw new Error('u')}
function U(){if(q('-')||q('+')){const o=t[i++][1],a=U();return()=>{if(o=='+')return a();const x=N(a());return Y(x)?x:x==0?0:-x}}return W()}
function W(){let a=Z();while(q('%')){i++;const p=a;a=()=>{const x=N(p());return Y(x)?x:x/100}}return a}
const a=e(0);if(t[i])throw new Error('z');return a}
for(const l of txt.split('\n')){if(!l)continue;const j=l.indexOf('\t'),f=l.slice(0,j),o=l.slice(j+1),m=o[0]=='=';const x={c:F(f),r:+f.slice(1),f:m,t:m?J(o.slice(1)):null,s:m?o.slice(1):null,v:m?undefined:o[0]=="'"?o.slice(1):o=='TRUE'?true:o=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(o)?+o:o};M.set(x.r*32+x.c,x);if(m)L.push(x)}
const d=new Map()
for(const f of L){const[s,q]=W2(f.s);const o=new Set();for(const g of s){const x=M.get(g[1]*32+g[0]);if(x&&x.f)o.add(x)}for(const r of q)for(const g of L)if(g.c>=r[1]&&g.c<=r[3]&&g.r>=r[2]&&g.r<=r[4])o.add(g);d.set(f,[...o])}
const CI=new Set()
for(const f of L){const st=[...d.get(f)],sn=new Set();while(st.length){const w=st.pop();if(w===f){CI.add(f);break}if(sn.has(w))continue;sn.add(w);for(const u of d.get(w))st.push(u)}}
return{o:L.map(x=>String.fromCharCode(64+x.c)+x.r),g:r=>V(F(r),+r.slice(1))}}
const FV=v=>Y(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v==0?0:v)
for(const id of readdirSync(I).sort()){const s=S(readFileSync(I+'/'+id+'/workbook.txt','utf8'));mkdirSync(U+'/'+id,{recursive:true});writeFileSync(U+'/'+id+'/values.txt',s.o.map(r=>r+'\t'+FV(s.g(r))+'\n').join(''))}
