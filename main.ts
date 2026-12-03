import fs from"fs";
const[V,U,K,G,H,J]=[1,5,4,2,0,3].map(e=>({e}));
const Z=v=>v?.e!=null;
let T=[],p=0,DL=[],at=[],F=[];
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const io=v=>T[p]?.[0]==2&&T[p][1]==v;
function lx(s){let o=[],R=/ *(?:(\d+\.?\d*|"(?:[^"]|"")*")|([$A-Za-z_][$A-Za-z0-9_.:]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;while(R.lastIndex<s.length){let m=R.exec(s);if(!m)throw 0;o.push(m[1]?[0,m[1]<"0"?m[1].slice(1,-1).replaceAll('""','"'):+m[1]]:m[2]?[1,m[2]]:[2,m[3]])}return o}
function ps(s){DL=[];T=lx(s);p=0;let t=pb(1);if(p<T.length)throw 0;return t}
function pb(m){let l;if(io("-")|io("+")){let o=T[p++][1];l=["n",o,pb(6)]}else l=pr();while(io("%")){p++;l=["p",l]}let o,q,i;while(T[p]?.[0]==2&&((q=(i="=<> &+-*/^".indexOf((o=T[p][1])[0]))<0?0:i<3?1:i<5?2:i<7?3:i<9?4:5)>=m)){p++;l=["b",o,l,pb(q+1)]}return l}
function pr(){let t=T[p++];if(!t)throw 0;if(t[0]==0)return["l",t[1]];if(t[0]==1){let w=t[1].replaceAll("$",""),v=w.toUpperCase(),m=/^([A-Z][1-9]\d?\d?)(?::([A-Z][1-9]\d?\d?))?$/.exec(w);if(m){let n=[m[2]?"g":"r",w];DL.push(n);return n}if(io("(")){p++;let a=[];for(;!io(")");p++){a.push(pb(1));if(!io(","))break}if(!io(")"))throw 0;p++;return["f",v,a]}if(v=="TRUE"|v=="FALSE")return["l",v[0]=="T"];return["m",v]}if(t[1]=="("){let e=pb(1);if(!io(")"))throw 0;p++;return e}throw 0}
const cx=(v,n,s,b,d)=>v==null?d:Z(v)?v:({number:n,string:s,boolean:b})[typeof v](v);
const tn=v=>cx(v,x=>x,s=>{let m=/^ *([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?) *(%?) *$/i.exec(s);return m?+m[1]/(m[2]?100:1):V},x=>+x,0);
const tt=v=>cx(v,x=>(x||0).toPrecision(15)*1+"",x=>x,x=>x?"TRUE":"FALSE","");
const tb=v=>cx(v,x=>x!==0,s=>({TRUE:true,FALSE:false})[s.toUpperCase()]??V,x=>x,!1);
const rk=v=>({n:0,s:1})[(typeof v)[0]]??2;
const od=(a,b)=>{a??=[0,"",false][rk(b)];b??=[0,"",false][rk(a)];let x=rk(a),y=rk(b);if(x!==y)return x-y;if(x==1)return a=a.toLowerCase(),b=b.toLowerCase(),(a>b)-(a<b);return(a>b)-(a<b)};
const fi=x=>isFinite(x)?x:U;
const wn=x=>{let v=tn(ev(x));return Z(v)?v:Math.trunc(v)};
const DS=Date.UTC(1899,11,30);
function cv(c,r){let x=at[r<<5|c];if(!x)return null;if(!x.f)return x.v;if(x.y)return{e:6};x.v??=ev(x.a)??0;return x.v}
const rc=n=>{if(!/[rg]/.test(n[0]))return null;let s=n[1].split(":"),[A,B]=cc(s[0]),[C,D]=cc(s[1]||s[0]);return["g",Math.min(A,C),Math.min(B,D),Math.max(A,C),Math.max(B,D)]};
const cs=q=>{let o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const lk=(v,l,t)=>{let f=-1,w=rk(v);for(let k=0,x;k<l.length;k++){x=l[k];if(x===null|Z(x)|rk(x)!==w)continue;let o=od(x,v);if(!t){if(!o)return k}else if(t*o<=0)f=k;else break}return f};
function sd(a,l){if(a.length-1&&a.length-2)return V;let t=tt(ev(a[0])),n=a.length>1?wn(a[1]):1;if(Z(t)|Z(n))return Z(t)?t:n;if(n<0)return V;return l?t.slice(0,n):t.slice(-n||9e9)}
function pt(a,k){if(a.length-1)return V;let n=tn(ev(a[0]));if(Z(n))return n;n=Math.floor(n);if(n<61|n>2958465)return U;let d=new Date(DS+n*864e5);return d["getUTC"+["FullYear","Month","Date"][k]]()+(k==1)}
const ag=(a,k)=>{let x=[];for(let n of a){let q=rc(n);if(q){for(let v of cs(q)){if(Z(v))return v;typeof v=="number"&&x.push(v)}}else{let v=tn(ev(n));if(Z(v))return v;x.push(v)}}let s=0,m=x.length?x[0]:0;for(let v of x){s+=v;if(k>1&&(k<3?m>v:m<v))m=v}return k==1?x.length?fi(s/x.length):H:k?m:fi(s)};
const FN={
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of cs(q))typeof v=="number"&&n++;continue}let v=ev(x);if(typeof v=="number"|v!==null&!Z(tn(v)))n++}return n},
IF:a=>{let c=a.length>1&a.length<4?tb(ev(a[0])):V;return Z(c)?c:c?ev(a[1]):a.length>2?ev(a[2]):!1},
VLOOKUP:a=>{if(a.length<3|a.length>4)return V;let v=ev(a[0]);if(Z(v))return v;if(v===null)return K;let q=rc(a[1]);if(!q)return V;let c=wn(a[2]),x=a.length>3?tb(ev(a[3])):!0;if(Z(c)|Z(x))return Z(c)?c:x;if(c<1)return V;if(c>q[3]-q[1]+1)return G;let k=lk(v,cs(["g",q[1],q[2],q[1],q[4]]),+x);if(k<0)return K;return cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(a.length<2|a.length>3)return V;let q=rc(a[0]);if(!q)return V;let r=wn(a[1]);if(Z(r))return r;let c=1;if(a.length>2){c=wn(a[2]);if(Z(c))return c}else if(q[2]===q[4]&q[3]>q[1]){c=r;r=1}if(r<1|c<1)return V;if(r>q[4]-q[2]+1|c>q[3]-q[1]+1)return G;return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(a.length<2|a.length>3)return V;let v=ev(a[0]);if(Z(v))return v;if(v===null)return K;let q=rc(a[1]);if(!q)return V;let t=1;if(a.length>2){t=wn(a[2]);if(Z(t))return t;t=(t>0)-(t<0)}if(q[2]!==q[4]&q[1]!==q[3])return K;let k=lk(v,cs(q),t);return k<0?K:k+1},
CONCAT:a=>{let s="";for(let x of a){let q=rc(x);for(let v of q?cs(q):[ev(x)]){let t=tt(v);if(Z(t))return t;s+=t}}return s},
LEFT:a=>sd(a,!0),RIGHT:a=>sd(a,!1),
LEN:a=>{let t=a.length-1?V:tt(ev(a[0]));return Z(t)?t:t.length},
DATE:a=>{if(a.length-3)return V;let w=a.map(wn);for(let n of w)if(Z(n))return n;if(w[0]<1900|w[0]>9999)return U;let s=Math.round((Date.UTC(w[0],w[1]-1,w[2])-DS)/864e5);if(s<61|s>2958465)return U;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
["SUM","AVERAGE","MIN","MAX"].forEach((n,i)=>FN[n]=a=>ag(a,i));
function ev(n){let k=n[0];if(k=="l")return n[1];if(k=="r")return cv(...cc(n[1]));if(k=="g")return V;if(k=="m")return J;if(k=="n"){let v=ev(n[2]),x;return n[1]=="+"?v:(x=tn(v),Z(x)?x:-x||0)}if(k=="p"){let x=tn(ev(n[1]));return Z(x)?x:x/100}if(k=="f")return(FN[n[1]]||(()=>J))(n[2]);return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){if(o=="&"){let s=tt(a),t=tt(b);return Z(s)?s:Z(t)?t:s+t}if("=<>".includes(o[0])){if(Z(a)|Z(b))return Z(a)?a:b;let c=od(a,b);return o=="="?c==0:o=="<>"?c!=0:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0}let x=tn(a),y=tn(b);if(Z(x)|Z(y))return Z(x)?x:y;if(o=="/")return!y?H:fi(x/y);if(o!="^")return fi(o=="+"?x+y:o=="-"?x-y:x*y);if(!x){if(!y)return U;if(y<0)return H}let q=x**y;return q!=q?U:fi(q)}
function sv(t){at=[];F=[];
for(let l of t.trim().split("\n")){let[r,c]=l.split("\t"),[C,R]=cc(r),x={c:C,r:R,ref:r,f:c[0]=="="};if(x.f){x.a=ps(c.slice(1));x.g=DL}else x.v=c[0]=="'"?c.slice(1):({TRUE:true,FALSE:false})[c]??(/^-?\d+\.?\d*$/.test(c)?+c:c);at[x.r<<5|x.c]=x;x.f&&F.push(x)}
for(let x of F){let d=new Set();for(let n of x.g){let[_,A,B,C,D]=rc(n);for(let rr=B,j;rr<=D;rr++)for(j=A;j<=C;j++){let y=at[rr<<5|j];y?.f&&d.add(y)}}x.d=d}
for(let x of F){let v=new Set(x.d),s=[...v];while(s.length){let y=s.pop();if(y===x){x.y=1;break}for(let z of y.d)if(!v.has(z))s.push(z),v.add(z)}}}
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
for(let d of fs.readdirSync(I)){sv(fs.readFileSync(`${I}/${d}/workbook.txt`,"utf8"));fs.mkdirSync(O+"/"+d,{recursive:!0});let o="";for(let x of F){let v=cv(x.c,x.r);o+=x.ref+"\t"+(Z(v)?["#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"][v.e]:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):""+v)+"\n"}fs.writeFileSync(O+"/"+d+"/values.txt",o)}
