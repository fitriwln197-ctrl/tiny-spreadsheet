import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as w}from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:U='/output'}=process.env
const E=x=>({e:x}),Y=v=>v&&typeof v=='object',eD=E('#DIV/0!'),eV=E('#VALUE!'),eR=E('#REF!'),eN=E('#NAME?'),eA=E('#N/A'),eU=E('#NUM!'),eC=E('#CIRC!'),X=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/,N=v=>typeof v=='number'?v:v===null?0:Y(v)?v:typeof v=='boolean'?v?1:0:((m)=>m?m[4]=='%'?+m[1]/100:+m[1]:eV)(X.exec(v)),T=v=>typeof v=='string'?v:v===null?'':Y(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15),B=v=>typeof v=='boolean'?v:Y(v)?v:v===null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??eV,R=v=>typeof v=='number'?0:typeof v=='string'?1:2,O=(a,b)=>{a=a??(typeof b=='number'?0:typeof b=='string'?'':false);b=b??(typeof a=='number'?0:typeof a=='string'?'':false);const x=R(a)-R(b);if(x)return x<0?-1:1;if(R(a)==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},G=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
function K(s){const o=[];G.lastIndex=0;let m;while(m=G.exec(s))o.push(m);return o}
const F=s=>s.charCodeAt(0)-64,EP=Date.UTC(1899,11,30)
function S(txt){const M={},L=[];let VQ
const CL=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o},HN=t=>{const v=N(t());return Y(v)?v:Math.trunc(v)},NM=a=>{const x=a.flatMap(n=>n.q?CL(n.q):[N(n())]);return x.find(Y)||x.filter(v=>typeof v=='number')},LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||Y(x)||v===null||Y(v)||R(x)!==R(v))continue;const o=O(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f},FI=x=>isFinite(x)?x:eU,AG=(a,f)=>{const x=NM(a);return x.e?x:f(x)},VT=a=>{const v=a[0]();if(Y(v))return v;if(v===null)return eA;VQ=a[1].q;return VQ?v:eV},pr=o=>({'&':2,'+':3,'-':3,'*':4,'/':4,'^':5,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1}[o]||0)
const F2={
SUM:a=>AG(a,x=>FI(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>AG(a,x=>x.length?FI(x.reduce((s,v)=>s+v,0)/x.length):eD),
MIN:a=>AG(a,x=>x.length?x.reduce((m,v)=>v<m?v:m):0),
MAX:a=>AG(a,x=>x.length?x.reduce((m,v)=>v>m?v:m):0),
COUNT:a=>{let n=0;for(const x of a){const q=x.q;if(q){for(const v of CL(q))if(typeof v=='number')n++}else{const v=x();if(v!==null&&!Y(N(v)))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return eV;const c=B(a[0]());if(Y(c))return c;return c?a[1]():a.length==3?a[2]():false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return eV;const v=VT(a);if(Y(v))return v;const q=VQ;const c=HN(a[2]);if(Y(c))return c;const p=a.length==4?B(a[3]()):true;if(Y(p))return p;if(c<1)return eV;if(c>q[3]-q[1]+1)return eR;const k=LK(v,CL([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?eA:V(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return eV;const q=a[0].q;if(!q)return eV;let r=HN(a[1]);if(Y(r))return r;let c=1;if(a.length==3){c=HN(a[2]);if(Y(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return eV;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return eR;return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return eV;const v=VT(a);if(Y(v))return v;const q=VQ;let t=1;if(a.length==3){t=HN(a[2]);if(Y(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return eA;const k=LK(v,CL(q),t);return k<0?eA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=x.q;for(const v of q?CL(q):[x()]){const t=T(v);if(Y(t))return t;s+=t}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{if(a.length!=1)return eV;const t=T(a[0]());return Y(t)?t:t.length},
DATE:a=>{if(a.length!=3)return eV;const p=a.map(HN);const e=p.find(Y);if(e)return e;if(p[0]<1900||p[0]>9999)return eU;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&&s<=2958465?s:eU},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)}
function SD(a,l){if(a.length<1||a.length>2)return eV;const t=T(a[0]());if(Y(t))return t;const n=a.length==2?HN(a[1]):1;if(Y(n))return n;if(n<0)return eV;return l?t.slice(0,n):n?t.slice(-n):''}
function PT(a,k){if(a.length!=1)return eV;let n=N(a[0]());if(Y(n))return n;n=Math.floor(n);if(n<61||n>2958465)return eU;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function V(c,r){const x=M[r*32+c];if(!x)return null;if(x.v!==undefined)return x.v;if(x.z)return eC;const y=x.t();x.v=y===null?0:y;return x.v}
function bi(o,a,b){const x=a()
if(o=='&'){const s=T(x),t=T(b());if(Y(s))return s;if(Y(t))return t;return s+t}
if(pr(o)==1){if(Y(x))return x;const y=b();if(Y(y))return y;const p=O(x,y);return{'=':p==0,'<>':p!=0,'<':p<0,'>':p>0,'<=':p<=0,'>=':p>=0}[o]}
const u=N(x),w=N(b());if(Y(u))return u;if(Y(w))return w
return{'+':()=>FI(u+w),'-':()=>FI(u-w),'*':()=>FI(u*w),'/':()=>w==0?eD:FI(u/w),'^':()=>{if(u==0)return w==0?eU:w<0?eD:0;const p=u**w;return p!=p?eU:FI(p)}}[o]()}
function J(s,C){const t=K(s);let i=0;const q=v=>t[i]?.[5]==v
function e(m){let a=U();while(pr(t[i]?.[5])>m){const o=t[i++][5],l=a,r=e(pr(o));a=()=>bi(o,l,r)}return a}
function Z(){const n=t[i++];if(n[1])return()=>+n[1];if(n[2])return()=>n[2].slice(1,-1).replace(/""/g,'"');if(n[3]){const[a,b]=n[3].replaceAll('$','').split(':');const u=[F(a),+a.slice(1)],w=b?[F(b),+b.slice(1)]:u,q=[2,Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])];if(!b)C.s.push(u);else C.q.push(q);const f=()=>!b?V(u[0],u[1]):eV;f.q=q;return f}if(n[4]){const w=n[4].toUpperCase();if(q('(')){i++;const a=[];for(;!q(')');i+=q(',')?1:0)a.push(e(0));i++;const f=F2[w];return()=>f?f(a):eN}return()=>({TRUE:true,FALSE:false}[w]??eN)}const a=e(0);i++;return a}
function U(){if(q('-')||q('+')){const o=t[i++][5],a=U();return()=>o=='+'?a():((x)=>Y(x)?x:-x||0)(N(a()))}return W()}
function W(){let a=Z();while(q('%')){i++;const p=a;a=()=>((x)=>Y(x)?x:x/100)(N(p()))}return a}
return e(0)}
for(const l of txt.split('\n')){if(!l)continue;const j=l.indexOf('\t'),f=l.slice(0,j),o=l.slice(j+1),m=o[0]=='=';const g={s:[],q:[]};const x={k:f,c:F(f),r:+f.slice(1),t:m?J(o.slice(1),g):null,g,v:m?undefined:o[0]=="'"?o.slice(1):o=='TRUE'?true:o=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(o)?+o:o};M[x.r*32+x.c]=x;if(m)L.push(x)}
for(const f of L)f.d=[...f.g.s.map(g=>M[g[1]*32+g[0]]).filter(x=>x&&x.t),...f.g.q.flatMap(r=>L.filter(g=>g.c>=r[1]&&g.c<=r[3]&&g.r>=r[2]&&g.r<=r[4]))]
for(const f of L){const st=[...f.d],sn=[];while(st.length){const w=st.pop();if(w===f){f.z=1;break}if(sn.includes(w))continue;sn.push(w);st.push(...w.d)}}
return L.map(x=>x.k+'\t'+FV(V(x.c,x.r))+'\n').join('')}
const FV=v=>Y(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v||0
for(const id of b(I).sort()){a(U+'/'+id,{recursive:true});w(U+'/'+id+'/values.txt',S(c(I+'/'+id+'/workbook.txt','utf8')))}
