import fs from"node:fs";
const E=["#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"];
const V={e:1},U={e:5},K={e:4},G={e:2},H={e:0},J={e:3};
const Z=v=>v&&v.e!=null;
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const R=/\s*(?:(\d+(?:\.\d+)?|"(?:[^"]|"")*")|([\$A-Za-z_][\$A-Za-z0-9_.:]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const P={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
let T=[],p=0,DL=[],at=[],F=[];
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const rf=v=>/^[A-Z][1-9]\d{0,2}(:[A-Z][1-9]\d{0,2})?$/.test(v);
const io=v=>T[p]&&T[p][0]==2&&T[p][1]==v;
function lx(s){let o=[];R.lastIndex=0;while(R.lastIndex<s.length){let m=R.exec(s);if(!m)throw 0;o.push(m[1]!=null?[0,m[1][0]=='"'?m[1].slice(1,-1).replaceAll('""','"'):+m[1]]:m[2]!=null?[1,m[2]]:[2,m[3]])}return o}
function ps(s){DL=[];T=lx(s.trim());p=0;let t=pb(1);if(p<T.length)throw 0;return t}
function pb(m){let l;if(io("-")||io("+")){let o=T[p++][1];l=["n",o,pb(6)]}else l=pr();while(io("%")){p++;l=["p",l]}while(T[p]&&T[p][0]==2){let o=T[p][1],q=P[o]||0;if(q<m)break;p++;l=["b",o,l,pb(q+1)]}return l}
function pr(){let t=T[p++];if(!t)throw 0;if(t[0]==0)return["l",t[1]];if(t[0]==1){let w=t[1].replaceAll("$",""),v=w.toUpperCase(),s=w.split(":");if(rf(w)){let n=[s.length==2?"g":"r",w];DL.push(n);return n}if(io("(")){p++;let a=[];for(;;){if(io(")"))break;a.push(pb(1));if(!io(","))break;p++}if(!io(")"))throw 0;p++;return["f",v,a]}if(v=="TRUE"||v=="FALSE")return["l",v=="TRUE"];return["m",v]}if(t[0]==2&&t[1]=="("){let e=pb(1);if(!io(")"))throw 0;p++;return e}throw 0}
const cx=(v,n,s,b,d)=>v===null?d:Z(v)?v:typeof v=="number"?n(v):typeof v=="string"?s(v):b(v);
const tn=v=>cx(v,x=>x,s=>{let m=N.exec(s);return m?+m[1]/(m[2]?100:1):V},x=>+x,0);
const tt=v=>cx(v,x=>""+(x===0?0:Number(x.toPrecision(15))),x=>x,x=>x?"TRUE":"FALSE","");
const tb=v=>cx(v,x=>x!==0,s=>({TRUE:true,FALSE:false})[s.toUpperCase()]??V,x=>x,false);
const rk=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const od=(a,b)=>{if(a===null)a=[0,"",false][rk(b)];if(b===null)b=[0,"",false][rk(a)];let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return+a<+b?-1:+a>+b?1:0};
const fi=x=>isFinite(x)?x:U;
const wh=v=>Z(v)?v:Math.trunc(v);
const DS=Date.UTC(1899,11,30);
function cv(c,r){let x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.y)return{e:6};if(x.v===undefined&&(x.v=ev(x.a))===null)x.v=0;return x.v}
const rc=n=>{if(n[0]!="r"&&n[0]!="g")return null;let s=n[1].split(":"),a=cc(s[0]),b=cc(s[1]||s[0]);return["g",Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]};
const cs=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const nb=a=>{let o=[];for(let n of a){let q=rc(n);if(q){for(let v of cs(q)){if(Z(v))return v;if(typeof v=="number")o.push(v)}}else{let v=tn(ev(n));if(Z(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1,w=rk(v);for(let k=0;k<l.length;k++){let x=l[k];if(x===null||Z(x)||rk(x)!==w)continue;let o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
function sd(a,l){if(a.length>2||!a.length)return V;let t=tt(ev(a[0]));if(Z(t))return t;let n=a.length>1?wh(tn(ev(a[1]))):1;if(Z(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(t.length-n)}
function pt(a,k){if(a.length-1)return V;let n=tn(ev(a[0]));if(Z(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;let d=new Date(DS+n*864e5);return d["getUTC"+["FullYear","Month","Date"][k]]()+(k==1)}
const ag=(a,k)=>{let x=nb(a);if(Z(x))return x;let s=0,m=x.length?x[0]:0;for(let v of x){s+=v;if(k==2&&v<m)m=v;if(k==3&&v>m)m=v}if(k==1)return x.length?fi(s/x.length):H;return k?m:fi(s)};
const FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of cs(q))if(typeof v=="number")n++;continue}let v=ev(x);if(typeof v=="number")n++;else if(v!==null&&typeof v!="object"&&!Z(tn(v)))n++}return n},
IF:a=>{let c=a.length>1&&a.length<4?tb(ev(a[0])):V;return Z(c)?c:c?ev(a[1]):a.length>2?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;let v=ev(a[0]);if(Z(v))return v;if(v===null)return K;let q=rc(a[1]);if(!q)return V;let c=wh(tn(ev(a[2])));if(Z(c))return c;let x=a.length>3?tb(ev(a[3])):true;if(Z(x))return x;if(c<1)return V;if(c>q[3]-q[1]+1)return G;let k=lk(v,cs(["g",q[1],q[2],q[1],q[4]]),x?1:0);if(k<0)return K;return cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;let q=rc(a[0]);if(!q)return V;let r=wh(tn(ev(a[1])));if(Z(r))return r;let c=1;if(a.length>2){c=wh(tn(ev(a[2])));if(Z(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return G;return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;let v=ev(a[0]);if(Z(v))return v;if(v===null)return K;let q=rc(a[1]);if(!q)return V;let t=1;if(a.length>2){t=wh(tn(ev(a[2])));if(Z(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return K;let k=lk(v,cs(q),t);return k<0?K:k+1},
CONCAT:a=>{let s="";for(let x of a){let q=rc(x);for(let v of q?cs(q):[ev(x)]){let t=tt(v);if(Z(t))return t;s+=t}}return s},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{let t=a.length-1?V:tt(ev(a[0]));return Z(t)?t:t.length},
DATE:a=>{if(a.length-3)return V;let w=a.map(x=>wh(tn(ev(x))));for(let n of w)if(Z(n))return n;if(w[0]<1900||w[0]>9999)return U;let s=Math.round((Date.UTC(w[0],w[1]-1,w[2])-DS)/864e5);if(!(s>=61&&s<=2958465))return U;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){let k=n[0];if(k=="l")return n[1];if(k=="r"){let a=cc(n[1]);return cv(a[0],a[1])}if(k=="g")return V;if(k=="m")return J;if(k=="n"){let v=ev(n[2]);if(n[1]=="+")return v;let x=tn(v);return Z(x)?x:x?-x:0}if(k=="p"){let x=tn(ev(n[1]));return Z(x)?x:x/100}if(k=="f"){let f=FN[n[1]];return f?f(n[2]):J}return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){if(o=="&"){let s=tt(a);if(Z(s))return s;let t=tt(b);return Z(t)?t:s+t}if(o[0]=="="||o[0]=="<"||o[0]==">"){if(Z(a))return a;if(Z(b))return b;let c=od(a,b);return o=="="?c==0:o=="<>"?c!=0:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0}let x=tn(a);if(Z(x))return x;let y=tn(b);if(Z(y))return y;if(o=="/")return!y?H:fi(x/y);if(o!="^")return fi({"+":x+y,"-":x-y,"*":x*y}[o]);if(!x){if(!y)return U;if(y<0)return H}let q=x**y;return q!=q?U:fi(q)}
const cn=c=>c[0]=="'"?c.slice(1):({TRUE:true,FALSE:false})[c]??(/^-?\d+(\.\d+)?$/.test(c)?+c:c);
const fv=v=>Z(v)?E[v.e]:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):""+(v||0);
function sv(t){at=[];F=[];
for(let l of t.split("\n")){if(!l)continue;let[r,c]=l.split("\t"),y=cc(r),x={c:y[0],r:y[1],ref:r,f:c[0]=="="};if(x.f){x.a=ps(c.slice(1));x.g=DL}else x.v=cn(c);at[x.r*32+x.c]=x;if(x.f)F.push(x)}
for(let x of F){let d=new Set();for(let n of x.g){let q=rc(n);for(let rr=q[2];rr<=q[4];rr++)for(let j=q[1];j<=q[3];j++){let y=at[rr*32+j];if(y&&y.f)d.add(y)}}x.d=[...d]}
for(let x of F){let s=[...x.d],v=new Set(s);while(s.length){let y=s.pop();if(y===x){x.y=1;break}for(let z of y.d)if(!v.has(z)){v.add(z);s.push(z)}}}}
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
for(let d of fs.readdirSync(I)){sv(fs.readFileSync(I+"/"+d+"/workbook.txt","utf8"));fs.mkdirSync(O+"/"+d,{recursive:true});fs.writeFileSync(O+"/"+d+"/values.txt",F.map(x=>x.ref+"\t"+fv(cv(x.c,x.r))+"\n").join(""))}
