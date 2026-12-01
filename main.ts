import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',U=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),Y=v=>v&&typeof v=='object'&&typeof v.e=='string';
const D=(y,m,d)=>{y-=m<=2?1:0;const a=Math.floor(y/400),b=y-a*400;return a*146097+b*365+Math.floor(b/4)-Math.floor(b/100)+Math.floor((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const C=z=>{z+=719468;const a=Math.floor(z/146097),b=z-a*146097,c=Math.floor((b-Math.floor(b/1460)+Math.floor(b/36524)-Math.floor(b/146096))/365),e=b-(365*c+Math.floor(c/4)-Math.floor(c/100)),f=Math.floor((5*e+2)/153),g=e-Math.floor((153*f+2)/5)+1,h=f+(f<10?3:-9);return[c+a*400+(h<=2?1:0),h,g]};
const P=D(1899,12,30);
const X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(Y(v))return v;if(typeof v=='boolean')return v?1:0;const m=X.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:E('#VALUE!')};
const T=v=>typeof v=='string'?v:v===null?'':Y(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15)));
const B=v=>{if(typeof v=='boolean')return v;if(Y(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:E('#VALUE!')};
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;else b=typeof a=='number'?0:typeof a=='string'?'':false}const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){const s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0}return a<b?-1:a>b?1:0};
const G=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function K(s){const o=[];let i=0;for(;i<s.length;){if(/^\s*$/.test(s.slice(i)))break;G.lastIndex=i;const m=G.exec(s);if(!m)throw new Error('t');i=G.lastIndex;o.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}return o}
const F=s=>s.charCodeAt(0)-64;
function J(s){const t=K(s);let i=0;const p=()=>t[i],q=v=>t[i]&&t[i][0]==4&&t[i][1]==v;
function x(v){if(!q(v))throw new Error('x');i++}
function A(n,o){return()=>{let a=n();while(t[i]&&t[i][0]==4&&o.includes(t[i][1])){const r=t[i++][1];a=[5,r,a,n()]}return a}}
function Z(){const e=t[i++];if(!e)throw new Error('e');if(e[0]==0)return[0,e[1]];if(e[0]==2){const[a,b]=e[1].split(':');if(!b)return[1,F(a),+a.slice(1)];const u=[F(a),+a.slice(1)],w=[F(b),+b.slice(1)];return[2,Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])]}if(e[0]==3){if(q('(')){i++;const a=[];if(!q(')')){a.push(cm());while(q(',')){i++;a.push(cm())}}x(')');return[3,e[1],a]}if(e[1]=='TRUE')return[0,true];if(e[1]=='FALSE')return[0,false];return[4,e[1]]}if(e[1]=='('){const a=cm();x(')');return a}throw new Error('u')}
function U(){if(q('-')||q('+')){const o=t[i++][1];return[6,o,U()]}return Z()}
function W(){let a=U();while(q('%')){i++;a=[7,a]}return a}
const H=A(W,['^']),V=A(H,['*','/']),S=A(V,['+','-']),Q=A(S,['&']),cm=A(Q,['=','<>','<','>','<=','>=']);
const a=cm();if(p())throw new Error('z');return a}
function S(txt){const M=new Map(),L=[];
for(const l of txt.split('\n')){if(!l)continue;const j=l.indexOf('\t'),f=l.slice(0,j),c=F(f),r=+f.slice(1),o=l.slice(j+1),m=o[0]=='=';const x={c,r,f:m,a:m?J(o.slice(1)):null,v:m?undefined:o[0]=="'"?o.slice(1):o=='TRUE'?true:o=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(o)?+o:o};M.set(r*32+c,x);if(m)L.push(x)}
function W2(n,s,q){if(n[0]==1)s.push(n);else if(n[0]==2)q.push(n);else if(n[0]==5){W2(n[2],s,q);W2(n[3],s,q)}else if(n[0]==6)W2(n[2],s,q);else if(n[0]==7)W2(n[1],s,q);else if(n[0]==3)for(const a of n[2])W2(a,s,q)}
const d=new Map();
for(const f of L){const s=[],q=[];W2(f.a,s,q);const o=new Set();for(const g of s){const x=M.get(g[2]*32+g[1]);if(x&&x.f)o.add(x)}for(const r of q)for(const g of L)if(g.c>=r[1]&&g.c<=r[3]&&g.r>=r[2]&&g.r<=r[4])o.add(g);d.set(f,[...o])}
const CI=new Set();{let n=0;const ix=new Map(),lo=new Map(),st=[],on=new Set();
const v=e=>{ix.set(e,n);lo.set(e,n);n++;st.push(e);on.add(e);for(const w of d.get(e)){if(!ix.has(w)){v(w);lo.set(e,Math.min(lo.get(e),lo.get(w)))}else if(on.has(w))lo.set(e,Math.min(lo.get(e),ix.get(w)))}if(lo.get(e)==ix.get(e)){const p=[];let w;do{w=st.pop();on.delete(w);p.push(w)}while(w!==e);if(p.length>1||d.get(e).includes(e))for(const x of p)CI.add(x)}};
for(const f of L)if(!ix.has(f))v(f)}
function V(c,r){const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(CI.has(x))return E('#CIRC!');if(x.v===undefined)x.v=H2(ev(x.a));return x.v}
const H2=v=>v===null?0:v===undefined?E('#VALUE!'):v;
const Q=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const CL=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const H3=v=>Y(v)?v:Math.trunc(v);
const NM=a=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of CL(q)){if(Y(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(Y(v))return v;o.push(v)}}return o};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||Y(x)||v===null||Y(v)||R(x)!==R(v))continue;const o=O(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const FI=x=>Number.isFinite(x)?x:E('#NUM!');
const F2={
SUM:a=>{const x=NM(a);if(Y(x))return x;let s=0;for(const v of x)s+=v;return FI(s)},
AVERAGE:a=>{const x=NM(a);if(Y(x))return x;if(!x.length)return E('#DIV/0!');let s=0;for(const v of x)s+=v;return FI(s/x.length)},
MIN:a=>{const x=NM(a);if(Y(x))return x;let m=x.length?x[0]:0;for(const v of x)if(v<m)m=v;return m},
MAX:a=>{const x=NM(a);if(Y(x))return x;let m=x.length?x[0]:0;for(const v of x)if(v>m)m=v;return m},
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of CL(q))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!Y(N(v))))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const c=B(ev(a[0]));if(Y(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E('#VALUE!');const v=ev(a[0]);if(Y(v))return v;if(v===null)return E('#N/A');const q=Q(a[1]);if(!q)return E('#VALUE!');const c=H3(N(ev(a[2])));if(Y(c))return c;const p=a.length==4?B(ev(a[3])):true;if(Y(p))return p;if(c<1)return E('#VALUE!');if(c>q[3]-q[1]+1)return E('#REF!');const k=LK(v,CL([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?E('#N/A'):V(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const q=Q(a[0]);if(!q)return E('#VALUE!');let r=H3(N(ev(a[1])));if(Y(r))return r;let c=1;if(a.length==3){c=H3(N(ev(a[2])));if(Y(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E('#REF!');return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const v=ev(a[0]);if(Y(v))return v;if(v===null)return E('#N/A');const q=Q(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length==3){t=H3(N(ev(a[2])));if(Y(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return E('#N/A');const k=LK(v,CL(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?CL(q):[ev(x)]){const t=T(v);if(Y(t))return t;s+=t}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{if(a.length!=1)return E('#VALUE!');const t=T(ev(a[0]));return Y(t)?t:t.length},
DATE:a=>{if(a.length!=3)return E('#VALUE!');const p=[];for(const x of a){const v=H3(N(ev(x)));if(Y(v))return v;p.push(v)}const y=p[0],m=p[1],dd=p[2];if(y<1900||y>9999)return E('#NUM!');const M2=y*12+(m-1),Y2=Math.floor(M2/12),s=D(Y2,M2-Y2*12+1,1)+(dd-1)-P;return s<61||s>2958465?E('#NUM!'):s},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
function SD(a,l){if(a.length<1||a.length>2)return E('#VALUE!');const t=T(ev(a[0]));if(Y(t))return t;const n=a.length==2?H3(N(ev(a[1]))):1;if(Y(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)}
function PT(a,k){if(a.length!=1)return E('#VALUE!');let n=N(ev(a[0]));if(Y(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');return C(n+P)[k]}
function ev(n){switch(n[0]){
case 0:return n[1];
case 1:return V(n[1],n[2]);
case 2:return E('#VALUE!');
case 4:return E('#NAME?');
case 6:{if(n[1]=='+')return ev(n[2]);const x=N(ev(n[2]));return Y(x)?x:x==0?0:-x}
case 7:{const x=N(ev(n[1]));return Y(x)?x:x/100}
case 3:{const f=F2[n[1]];return f?f(n[2]):E('#NAME?')}
case 5:return bn(n[1],n[2],n[3])}}
function bn(o,a,b){const x=ev(a);
if(o=='&'){const s=T(x);if(Y(s))return s;const t=T(ev(b));return Y(t)?t:s+t}
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){if(Y(x))return x;const y=ev(b);if(Y(y))return y;const p=O(x,y);return o=='='?p==0:o=='<>'?p!=0:o=='<'?p<0:o=='>'?p>0:o=='<='?p<=0:p>=0}
const u=N(x);if(Y(u))return u;const w=N(ev(b));if(Y(w))return w;
if(o=='+')return FI(u+w);if(o=='-')return FI(u-w);if(o=='*')return FI(u*w);
if(o=='/')return w==0?E('#DIV/0!'):FI(u/w);
if(u==0&&w==0)return E('#NUM!');if(u==0&&w<0)return E('#DIV/0!');
const p=Math.pow(u,w);return Number.isNaN(p)?E('#NUM!'):FI(p)}
return{o:L.map(x=>String.fromCharCode(64+x.c)+x.r),g:r=>V(F(r),+r.slice(1))}}
const FV=v=>Y(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v==0?0:v);
for(const id of readdirSync(I).sort()){const s=S(readFileSync(join(I,id,'workbook.txt'),'utf8'));mkdirSync(join(U,id),{recursive:true});writeFileSync(join(U,id,'values.txt'),s.o.map(r=>r+'\t'+FV(s.g(r))+'\n').join(''))}
