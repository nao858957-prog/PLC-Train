(()=>{function _(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t||{}))r==null||r===!1||(s==="class"?n.className=r:s==="html"?n.innerHTML=r:s==="style"&&typeof r=="object"?Object.assign(n.style,r):s.startsWith("on")&&typeof r=="function"?n.addEventListener(s.slice(2),r):s in n&&typeof r!="string"?n[s]=r:n.setAttribute(s,r===!0?"":r));for(let s of e.flat())s==null||s===!1||n.appendChild(typeof s=="string"||typeof s=="number"?document.createTextNode(String(s)):s);return n}var Fr;function Nt(i,t="info",e=3500){Fr||(Fr=_("div",{class:"toast-box"}),document.body.appendChild(Fr));let n=_("div",{class:"toast "+t,html:i});Fr.appendChild(n),setTimeout(()=>{n.classList.add("out"),setTimeout(()=>n.remove(),400)},e)}function Je(i,t,e={}){let n=()=>{r.remove(),e.onClose&&e.onClose()},s=_("div",{class:"win-title"},_("span",{},i),_("button",{class:"win-x",onclick:n,title:"\u9589\u3058\u308B"},"\xD7")),r=_("div",{class:"win"+(e.modal?" modal":"")+(e.cls?" "+e.cls:"")},s,_("div",{class:"win-body"},t));e.width&&(r.style.width=e.width+"px");let o=e.modal?_("div",{class:"modal-bg"},r):r;document.body.appendChild(o),r.style.left=(e.x??Math.max(20,(window.innerWidth-(e.width||420))/2))+"px",r.style.top=(e.y??Math.max(40,window.innerHeight*.18))+"px";let a,l,c=!1;s.addEventListener("pointerdown",u=>{u.target.tagName!=="BUTTON"&&(c=!0,a=u.clientX-r.offsetLeft,l=u.clientY-r.offsetTop,s.setPointerCapture(u.pointerId))}),s.addEventListener("pointermove",u=>{c&&(r.style.left=u.clientX-a+"px",r.style.top=Math.max(0,u.clientY-l)+"px")}),s.addEventListener("pointerup",()=>{c=!1});let h={el:r,close:()=>{(e.modal?o:r).remove(),e.onClose&&e.onClose()}};return s.querySelector(".win-x").onclick=h.close,h}function yn(i,t,e=["\u306F\u3044","\u3044\u3044\u3048"]){return new Promise(n=>{let s=_("div",{},_("div",{class:"msg",html:t})),r=_("div",{class:"btn-row"}),o;e.forEach((a,l)=>r.appendChild(_("button",{class:"btn"+(l===0?" primary":""),onclick:()=>{o.close(),n(l)}},a))),s.appendChild(r),o=Je(i,s,{modal:!0,width:420,onClose:()=>n(-1)}),setTimeout(()=>r.querySelector("button")?.focus(),0)})}var ol="plctrain.progress.v1",en={get(){try{return JSON.parse(localStorage.getItem(ol))||{}}catch{return{}}},done(i){return!!this.get()[i]},mark(i){let t=this.get();if(!t[i]){t[i]=Date.now();try{localStorage.setItem(ol,JSON.stringify(t))}catch{}return!0}return!1},clear(){try{localStorage.removeItem(ol)}catch{}}},al={get(i,t){try{let e=localStorage.getItem("plctrain."+i);return e===null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("plctrain."+i,JSON.stringify(t))}catch{}}};var ke={X:512,Y:512,M:8192,L:8192,B:2048,SM:2048,T:256,C:256,D:4096,SD:2048},Zd={X:1,Y:1,B:1,H:1},Kd=/^(SM|SD|X|Y|M|L|B|T|C|D)([0-9A-F]+)$/;function re(i){if(!i)return null;i=String(i).trim().toUpperCase();let t=i.match(Kd);if(!t)return null;let e=t[1],n=!!Zd[e];if(!n&&/[A-F]/.test(t[2]))return null;let s=parseInt(t[2],n?16:10);return isNaN(s)||s<0||s>=ke[e]?null:{type:e,n:s,name:e+(n?s.toString(16).toUpperCase():String(s))}}function Li(i){if(!i)return null;i=String(i).trim().toUpperCase();let t=i.match(/^K(-?\d+)$/);return t?{type:"K",value:parseInt(t[1],10),name:"K"+parseInt(t[1],10)}:(t=i.match(/^H([0-9A-F]+)$/),t?{type:"K",value:parseInt(t[1],16),name:"H"+t[1]}:re(i))}var ll=i=>["X","Y","M","L","B","SM","T","C"].includes(i);var Jd=["OUT","SET","RST","PLS","PLF","FN"],Ns=i=>i&&Jd.includes(i.t);var Br={MOV:2,MOVP:2,INC:1,INCP:1,DEC:1,DECP:1,"+":3,"+P":3,"-":3,"-P":3,ADD:3,ADDP:3,SUB:3,SUBP:3,ZRST:2,ZRSTP:2};function ch(){return{X:new Uint8Array(ke.X),Y:new Uint8Array(ke.Y),M:new Uint8Array(ke.M),L:new Uint8Array(ke.L),B:new Uint8Array(ke.B),SM:new Uint8Array(ke.SM),D:new Int16Array(ke.D),SD:new Int16Array(ke.SD),TC:new Uint8Array(ke.T),TS:new Uint8Array(ke.T),TN:new Int32Array(ke.T),TA:new Float64Array(ke.T),CC:new Uint8Array(ke.C),CS:new Uint8Array(ke.C),CN:new Int32Array(ke.C)}}function zn(){return{cells:new Array(12).fill(null),v:new Array(12).fill(!1),dirty:!1}}function Os(i=20){let t=[];for(let e=0;e<i;e++)t.push(zn());return{rows:t,comments:{}}}function Ii(i){return JSON.parse(JSON.stringify(i))}var jd=i=>i.cells.every(t=>!t)&&i.v.every(t=>!t);function Vn(i){let t=[],e=0;for(;e<i.length;){if(jd(i[e])){e++;continue}let n=e;for(;n<i.length-1&&i[n].v.some((s,r)=>s&&r>0);)n++;t.push({s:e,e:n}),e=n+1}return t}function hh(i){if(!i)return 0;switch(i.t){case"H":return 0;case"NO":case"NC":return 1;case"P":case"F":return 2;case"CMP":return 3;case"OUT":{let t=re(i.d);return t&&(t.type==="T"||t.type==="C")?4:1}case"SET":case"RST":return 1;case"PLS":case"PLF":return 2;case"FN":return 1+(i.ops?i.ops.length:0);default:return 1}}function ai(i){let t=0,e=Vn(i.rows);for(let{s:n,e:s}of e){for(let r=n;r<=s;r++)for(let o of i.rows[r].cells)t+=hh(o);t+=s-n}return t+1}function kr(i){let t=new Map,e=0;for(let{s:n,e:s}of Vn(i.rows)){t.set(n,e);for(let r=n;r<=s;r++)for(let o of i.rows[r].cells)e+=hh(o);e+=s-n}return t.set("END",e),t}function Us(i){let t=[],e=i.rows,n=(l,c)=>l>=0&&l<e.length&&c>=0&&c<12&&!!e[l].cells[c],s=(l,c)=>{let h=l,u=l;for(;h>0&&e[h-1].v[c];)h--;for(;u<e.length-1&&e[u].v[c];)u++;return[h,u]},r=(l,c)=>{if(c===0)return!0;let[h,u]=s(l,c);for(let d=h;d<=u;d++)if(n(d,c-1))return!0;return!1},o=(l,c)=>{let[h,u]=s(l,c+1);for(let d=h;d<=u;d++)if(n(d,c+1))return!0;return!1};for(let l=0;l<e.length;l++)for(let c=0;c<12;c++){let h=e[l].cells[c];h&&(c===11&&!Ns(h)&&t.push({r:l,c,msg:"\u51FA\u529B\u5217\uFF08\u53F3\u7AEF\uFF09\u306B\u306F\u63A5\u70B9\u30FB\u6A2A\u7DDA\u306F\u7F6E\u3051\u307E\u305B\u3093"}),c!==11&&Ns(h)&&t.push({r:l,c,msg:"\u30B3\u30A4\u30EB\u30FB\u5FDC\u7528\u547D\u4EE4\u306F\u53F3\u7AEF\u306B\u7F6E\u3044\u3066\u304F\u3060\u3055\u3044"}),r(l,c)||t.push({r:l,c,msg:"\u5DE6\u5074\u306E\u56DE\u8DEF\u3068\u3064\u306A\u304C\u3063\u3066\u3044\u307E\u305B\u3093"}),c!==11&&!o(l,c)&&t.push({r:l,c,msg:"\u53F3\u5074\u306E\u56DE\u8DEF\u3068\u3064\u306A\u304C\u3063\u3066\u3044\u307E\u305B\u3093\uFF08\u51FA\u529B\u307E\u3067\u7DDA\u304C\u5FC5\u8981\uFF09"}))}for(let{s:l,e:c}of Vn(e)){let h=!1;for(let u=l;u<=c;u++)e[u].cells[11]&&(h=!0);h||t.push({r:l,c:0,msg:"\u56DE\u8DEF\u306B\u51FA\u529B\uFF08\u30B3\u30A4\u30EB/\u547D\u4EE4\uFF09\u304C\u3042\u308A\u307E\u305B\u3093"})}let a=new Map;return e.forEach((l,c)=>{let h=l.cells[11];if(h&&h.t==="OUT"){let u=re(h.d);u&&u.type!=="T"&&u.type!=="C"&&(a.has(u.name)?t.push({r:c,c:11,msg:`\u4E8C\u91CD\u30B3\u30A4\u30EB: ${u.name} \u306F\u65E2\u306B ${a.get(u.name)+1}\u884C\u76EE\u3067\u4F7F\u308F\u308C\u3066\u3044\u307E\u3059`,warn:!0}):a.set(u.name,c))}}),t}var kn=class{constructor(){this.mem=ch(),this.program=null,this.rungs=[],this.cellState=new Map,this.timeMs=0,this.scanCount=0,this.scanTimeMs=0,this.running=!1,this.lastError=null}load(t){this.program=Ii(t),this.rungs=Vn(this.program.rows),this.cellState.clear()}clearDevices(t=!0){let e=this.mem.X.slice();this.mem=ch(),t&&this.mem.X.set(e),this.cellState.clear(),this.scanCount=0}getBit(t){let e=typeof t=="string"?re(t):t;if(!e)return 0;let n=this.mem;switch(e.type){case"T":return n.TS[e.n];case"C":return n.CS[e.n];case"D":case"SD":return n[e.type][e.n]?1:0;default:return n[e.type][e.n]}}setBit(t,e){let n=typeof t=="string"?re(t):t;if(!n)return;let s=this.mem;switch(e=e?1:0,n.type){case"T":s.TS[n.n]=e;break;case"C":s.CS[n.n]=e;break;case"D":case"SD":s[n.type][n.n]=e;break;default:s[n.type][n.n]=e}}getWord(t){let e=typeof t=="string"?Li(t):t;if(!e)return 0;let n=this.mem;switch(e.type){case"K":return e.value;case"T":return n.TN[e.n];case"C":return n.CN[e.n];case"D":case"SD":return n[e.type][e.n];default:return this.getBit(e)}}setWord(t,e){let n=typeof t=="string"?Li(t):t;if(!n)return;let s=this.mem;switch(e=e|0,n.type){case"T":s.TN[n.n]=e;break;case"C":s.CN[n.n]=e;break;case"D":case"SD":s[n.type][n.n]=e;break;case"K":break;default:this.setBit(n,e&1)}}updateSpecial(t){let e=this.mem.SM;this.timeMs+=t;let n=this.timeMs;e[400]=1,e[401]=0,e[402]=this.scanCount===0?1:0,e[403]=this.scanCount===0?0:1,e[409]=Math.floor(n/5)%2,e[410]=Math.floor(n/50)%2,e[411]=Math.floor(n/100)%2,e[412]=Math.floor(n/500)%2,e[413]=Math.floor(n/1e3)%2,this.mem.SD[520]=Math.round(this.scanTimeMs*10)}scan(t){if(!this.program)return;this.updateSpecial(t);let e=this.program.rows;for(let{s:n,e:s}of this.rungs)this.evalRung(e,n,s,t);this.scanCount++,this.scanTimeMs=.2+Qd(this)*4e-4}evalRung(t,e,n,s){let r=n-e+1,o=new Array(r).fill(!0);for(let a=0;a<11;a++){let l=new Array(r);for(let u=0;u<r;u++){let d=t[e+u].cells[a];l[u]=d?this.evalContact(d,o[u],(e+u)*12+a):!1}let c=new Array(r).fill(!1),h=0;for(;h<r;){let u=h;for(;u<r-1&&t[e+u].v[a+1];)u++;let d=!1;for(let f=h;f<=u;f++)if(l[f]){d=!0;break}for(let f=h;f<=u;f++)c[f]=d;h=u+1}o=c}for(let a=0;a<r;a++){let l=t[e+a].cells[11];l&&this.execOut(l,o[a],(e+a)*12+11,s)}}evalContact(t,e,n){switch(t.t){case"H":return e;case"NO":return e&&!!this.getBit(t.d);case"NC":return e&&!this.getBit(t.d);case"P":case"F":{let s=!!this.getBit(t.d),r=this.cellState.has(n)?this.cellState.get(n):s;return this.cellState.set(n,s),e&&(t.t==="P"?s&&!r:!s&&r)}case"CMP":{let s=this.getWord(t.a),r=this.getWord(t.b),o=!1;switch(t.op){case"=":o=s===r;break;case"<>":o=s!==r;break;case">":o=s>r;break;case"<":o=s<r;break;case">=":o=s>=r;break;case"<=":o=s<=r;break}return e&&o}}return!1}edge(t,e){let n=!!this.cellState.get(t);return this.cellState.set(t,e),e&&!n}execOut(t,e,n,s){let r=this.mem;switch(t.t){case"OUT":{let o=re(t.d);if(!o)return;if(o.type==="T"){let a=this.getWord(t.k);r.TC[o.n]=e?1:0,e?r.TS[o.n]||(r.TA[o.n]+=s,r.TN[o.n]=Math.min(a,Math.floor(r.TA[o.n]/100)),r.TN[o.n]>=a&&(r.TS[o.n]=1)):(r.TA[o.n]=0,r.TN[o.n]=0,r.TS[o.n]=0)}else if(o.type==="C"){let a=this.getWord(t.k);r.CC[o.n]=e?1:0,this.edge(n,e)&&r.CN[o.n]<a&&r.CN[o.n]++,r.CS[o.n]=r.CN[o.n]>=a?1:0}else this.setBit(o,e);break}case"SET":e&&this.setBit(t.d,1);break;case"RST":{if(!e)break;let o=re(t.d);if(!o)break;o.type==="T"?(r.TA[o.n]=0,r.TN[o.n]=0,r.TS[o.n]=0):o.type==="C"?(r.CN[o.n]=0,r.CS[o.n]=0):o.type==="D"||o.type==="SD"?r[o.type][o.n]=0:this.setBit(o,0);break}case"PLS":this.setBit(t.d,this.edge(n,e));break;case"PLF":{let o=!!this.cellState.get(n);this.cellState.set(n,e),this.setBit(t.d,!e&&o);break}case"FN":{let o=t.name,a=/P$/.test(o)&&o!=="P";if(!(a?this.edge(n,e):e))break;a&&(o=o.slice(0,-1));let c=t.ops;switch(o){case"MOV":this.setWord(c[1],this.getWord(c[0]));break;case"INC":this.setWord(c[0],this.getWord(c[0])+1);break;case"DEC":this.setWord(c[0],this.getWord(c[0])-1);break;case"+":case"ADD":this.setWord(c[2],this.getWord(c[0])+this.getWord(c[1]));break;case"-":case"SUB":this.setWord(c[2],this.getWord(c[0])-this.getWord(c[1]));break;case"ZRST":{let h=re(c[0]),u=re(c[1]);if(h&&u&&h.type===u.type)for(let d=h.n;d<=u.n;d++)h.type==="D"?r.D[d]=0:this.setBit({type:h.type,n:d},0);break}}break}}}};function Qd(i){return i._stepsFor!==i.program&&(i._steps=ai(i.program),i._stepsFor=i.program),i._steps}function zr(i,t){if(!i||!t)return!1;let e=n=>{let s=n.rows.map(r=>({c:r.cells,v:r.v}));for(;s.length&&s[s.length-1].c.every(r=>!r)&&s[s.length-1].v.every(r=>!r);)s.pop();return JSON.stringify(s)};return e(i)===e(t)}function uh(i,t){let e=Math.max(i.rows.length,t.rows.length),n=[];for(let s=0;s<e;s++){let r=i.rows[s],o=t.rows[s],a=JSON.stringify(r?{c:r.cells,v:r.v}:{c:new Array(12).fill(null),v:new Array(12).fill(!1)}),l=JSON.stringify(o?{c:o.cells,v:o.v}:{c:new Array(12).fill(null),v:new Array(12).fill(!1)});a!==l&&n.push(s)}return n}var cl={LD:["NO","series"],AND:["NO","series"],LDI:["NC","series"],ANI:["NC","series"],OR:["NO","parallel"],ORI:["NC","parallel"],LDP:["P","series"],ANDP:["P","series"],ORP:["P","parallel"],LDF:["F","series"],ANDF:["F","series"],ORF:["F","parallel"]},dh=/^(LD|AND|OR)?(=|<>|>=|<=|>|<)$/,fh=[["LD / AND  X0","a\u63A5\u70B9\uFF08\u76F4\u5217\uFF09  [F5]"],["LDI / ANI  X1","b\u63A5\u70B9\uFF08\u76F4\u5217\uFF09  [F6]"],["OR  Y20","a\u63A5\u70B9\uFF08\u4E26\u5217\uFF09  [Shift+F5]"],["ORI  M0","b\u63A5\u70B9\uFF08\u4E26\u5217\uFF09  [Shift+F6]"],["LDP / LDF  X0","\u7ACB\u4E0A\u308A / \u7ACB\u4E0B\u308A\u30D1\u30EB\u30B9\u63A5\u70B9"],["OUT  Y20","\u30B3\u30A4\u30EB  [F7]"],["OUT  T0 K30","\u30BF\u30A4\u30DE\uFF08100ms\u5358\u4F4D: K30=3.0\u79D2\uFF09"],["OUT  C0 K5","\u30AB\u30A6\u30F3\u30BF\uFF085\u56DE\u3067\u63A5\u70B9ON\uFF09"],["SET  M0  /  RST  M0","\u30BB\u30C3\u30C8 / \u30EA\u30BB\u30C3\u30C8  [F8]"],["PLS  M1","1\u30B9\u30AD\u30E3\u30F3\u3060\u3051ON\u3059\u308B\u30D1\u30EB\u30B9"],["MOV  K10 D0","\u6570\u5024\u8EE2\u9001  [F8]"],["INC  D0  /  + D0 K1 D0","\u52A0\u7B97"],["LD=  D0 K5  /  LD>= ...","\u6BD4\u8F03\u63A5\u70B9"]];function ze(i){return{ok:!1,err:i}}function tf(i,t="\u63A5\u70B9"){let e=re(i);return e?ll(e.type)?[e,null]:[null,`${e.name} \u306F\u30EF\u30FC\u30C9\u30C7\u30D0\u30A4\u30B9\u3067\u3059\u3002${t}\u306B\u306F\u4F7F\u3048\u307E\u305B\u3093`]:[null,`\u30C7\u30D0\u30A4\u30B9\u300C${i||""}\u300D\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093\uFF08\u4F8B: X0, Y20, M0, T0\uFF09`]}function Vr(i,t="LD"){let e=String(i||"").trim().toUpperCase().split(/\s+/).filter(Boolean);if(!e.length)return ze("\u547D\u4EE4\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044");let n=e[0];if(cl[n]||dh.test(n)||["OUT","SET","RST","PLS","PLF"].includes(n)||Br[n]!==void 0?e.shift():n=t,cl[n]){let[o,a]=cl[n],[l,c]=tf(e[0]);return c?ze(c):{ok:!0,place:a,cell:{t:o,d:l.name}}}let r=n.match(dh);if(r){let o=r[1]==="OR"?"parallel":"series",a=Li(e[0]),l=Li(e[1]);return!a||!l?ze("\u6BD4\u8F03\u547D\u4EE4\u306F2\u3064\u306E\u30AA\u30DA\u30E9\u30F3\u30C9\u304C\u5FC5\u8981\u3067\u3059\uFF08\u4F8B: LD= D0 K5\uFF09"):{ok:!0,place:o,cell:{t:"CMP",op:r[2],a:a.name,b:l.name}}}if(n==="OUT"){let o=re(e[0]);if(!o)return ze(`\u30C7\u30D0\u30A4\u30B9\u300C${e[0]||""}\u300D\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093`);if(o.type==="X")return ze("X\uFF08\u5165\u529B\uFF09\u306F\u30B3\u30A4\u30EB\u306B\u3067\u304D\u307E\u305B\u3093\u3002\u5165\u529B\u306F\u30BB\u30F3\u30B5\u3084\u30B9\u30A4\u30C3\u30C1\u3067\u6C7A\u307E\u308A\u307E\u3059");if(o.type==="SM")return ze("\u7279\u6B8A\u30EA\u30EC\u30FCSM\u306F\u51FA\u529B\u306B\u4F7F\u3048\u307E\u305B\u3093");if(o.type==="T"||o.type==="C"){let a=Li(e[1]);return!a||!(a.type==="K"||a.type==="D")?ze(`${o.type==="T"?"\u30BF\u30A4\u30DE":"\u30AB\u30A6\u30F3\u30BF"}\u306F\u8A2D\u5B9A\u5024\u304C\u5FC5\u8981\u3067\u3059\uFF08\u4F8B: OUT ${o.name} K30\uFF09`):a.type==="K"&&a.value<=0?ze("\u8A2D\u5B9A\u5024\u306F1\u4EE5\u4E0A\u306B\u3057\u3066\u304F\u3060\u3055\u3044"):{ok:!0,place:"out",cell:{t:"OUT",d:o.name,k:a.name}}}return ll(o.type)?{ok:!0,place:"out",cell:{t:"OUT",d:o.name}}:ze(`${o.name} \u306F\u30EF\u30FC\u30C9\u30C7\u30D0\u30A4\u30B9\u3067\u3059\u3002\u6570\u5024\u306F MOV \u547D\u4EE4\u3067\u6271\u3044\u307E\u3059`)}if(n==="SET"||n==="RST"||n==="PLS"||n==="PLF"){let o=re(e[0]);return o?o.type==="X"?ze("X\uFF08\u5165\u529B\uFF09\u306F\u66F8\u304D\u63DB\u3048\u3067\u304D\u307E\u305B\u3093"):n!=="RST"&&!["Y","M","L","B"].includes(o.type)?ze(`${n} \u306B\u4F7F\u3048\u308B\u306E\u306F Y, M, L, B \u3067\u3059`):{ok:!0,place:"out",cell:{t:n,d:o.name}}:ze(`\u30C7\u30D0\u30A4\u30B9\u300C${e[0]||""}\u300D\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093`)}if(Br[n]!==void 0){let o=Br[n],a=e.slice(0,o);if(a.length<o)return ze(`${n} \u306F\u30AA\u30DA\u30E9\u30F3\u30C9\u304C${o}\u500B\u5FC5\u8981\u3067\u3059`);for(let l=0;l<o;l++){let c=Li(a[l]);if(!c)return ze(`\u30AA\u30DA\u30E9\u30F3\u30C9\u300C${a[l]}\u300D\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093`);if((n.startsWith("MOV")&&l===1||/^(INC|DEC)/.test(n)||o===3&&l===2)&&c.type==="K")return ze("\u8EE2\u9001\u5148\uFF08\u66F8\u304D\u8FBC\u307F\u5148\uFF09\u306B\u5B9A\u6570K\u306F\u6307\u5B9A\u3067\u304D\u307E\u305B\u3093");a[l]=c.name}return{ok:!0,place:"out",cell:{t:"FN",name:n,ops:a}}}return ze("\u547D\u4EE4\u3092\u8A8D\u8B58\u3067\u304D\u307E\u305B\u3093")}function hl(i){if(!i)return"";switch(i.t){case"NO":return"LD "+i.d;case"NC":return"LDI "+i.d;case"P":return"LDP "+i.d;case"F":return"LDF "+i.d;case"CMP":return"LD"+i.op+" "+i.a+" "+i.b;case"OUT":return"OUT "+i.d+(i.k?" "+i.k:"");case"SET":case"RST":case"PLS":case"PLF":return i.t+" "+i.d;case"FN":return i.name+" "+i.ops.join(" ");default:return""}}function ph(i){if(i==null||i==="")return null;if(i==="-")return{t:"H"};if(i[0]==="[")return Vr("LD"+i.slice(1,-1).trim().replace(/^(\S+)/,"$1")).cell;if(i[0]==="/")return{t:"NC",d:i.slice(1)};if(i[0]==="^")return{t:"P",d:i.slice(1)};if(i[0]==="_")return{t:"F",d:i.slice(1)};if(/\s/.test(i)){let t=Vr(i);if(!t.ok)throw new Error(i+": "+t.err);return t.cell}return{t:"NO",d:i}}function te(i,t=[]){let e=zn(),n=i.map(ph),s=n[n.length-1],r=s&&["OUT","SET","RST","PLS","PLF","FN"].includes(s.t),o=r?n.slice(0,-1):n;if(o.forEach((a,l)=>{e.cells[l]=a}),r){for(let a=o.length;a<11;a++)e.cells[a]={t:"H"};e.cells[11]=s}for(let a of t)e.v[a]=!0;return e}function mh(i,t=11,e=[]){let n=zn();for(let s=t;s<11;s++)n.cells[s]={t:"H"};n.cells[11]=ph(i);for(let s of e)n.v[s]=!0;return n}function Di(i,t={},e=12){let n=i.map(s=>s);for(let s=0;s<e;s++)n.push(zn());return{rows:n,comments:{...t}}}var ef=[["X0","\u904B\u8EE2\u62BC\u30DC\u30BF\u30F3","\u904B\u8EE2PB\uFF08a\u63A5\u70B9\uFF09"],["X1","\u505C\u6B62\u62BC\u30DC\u30BF\u30F3","\u505C\u6B62PB\uFF08b\u63A5\u70B9\uFF1A\u62BC\u3055\u306A\u3044\u3068ON\uFF09"],["X2","\u975E\u5E38\u505C\u6B62","\u975E\u5E38\u505C\u6B62\uFF08b\u63A5\u70B9\uFF1A\u62BC\u3055\u306A\u3044\u3068ON\uFF09"],["X3","\u30EF\u30FC\u30AF\u5230\u7740\u30BB\u30F3\u30B5","\u5149\u96FB\u30BB\u30F3\u30B5PH1\uFF08\u30B3\u30F3\u30D9\u30A2\u7D42\u7AEF\uFF09"],["X4","\u30B7\u30EA\u30F3\u30C0\u524D\u9032\u7AEF","\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1SW1"],["X5","\u30B7\u30EA\u30F3\u30C0\u5F8C\u9000\u7AEF","\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1SW2"],["X6","\u30A4\u30F3\u30D0\u30FC\u30BF\u7570\u5E38","\u30A4\u30F3\u30D0\u30FC\u30BF\u7570\u5E38\u51FA\u529B\uFF08A-C\u63A5\u70B9\uFF09"],["X7","\u30DD\u30F3\u30D7\u904E\u8CA0\u8377","\u30B5\u30FC\u30DE\u30EB\u30EA\u30EC\u30FCTHR\uFF0897-98\uFF09"],["X8","\u81EA\u52D5/\u624B\u52D5","\u30BB\u30EC\u30AF\u30BFSS\uFF08\u81EA\u52D5\u3067ON\uFF09"],["X9","\u30EA\u30BB\u30C3\u30C8\u62BC\u30DC\u30BF\u30F3","\u30EA\u30BB\u30C3\u30C8PB\uFF08a\u63A5\u70B9\uFF09"],["XA","\u30EF\u30FC\u30AF\u6295\u5165\u30BB\u30F3\u30B5","\u5149\u96FB\u30BB\u30F3\u30B5PH2\uFF08\u30B3\u30F3\u30D9\u30A2\u5165\u53E3\uFF09"],["Y20","\u30B3\u30F3\u30D9\u30A2\u904B\u8EE2","\u4E2D\u7D99\u30EA\u30EC\u30FCCR1 \u2192 \u30A4\u30F3\u30D0\u30FC\u30BFSTF"],["Y21","\u30B7\u30EA\u30F3\u30C0\u524D\u9032","\u96FB\u78C1\u5F01SOL1\uFF08\u30B7\u30F3\u30B0\u30EB\u30BD\u30EC\u30CE\u30A4\u30C9\uFF09"],["Y22","\u904B\u8EE2\u8868\u793A\u706F","PL1 \u7DD1"],["Y23","\u7570\u5E38\u8868\u793A\u706F","PL2 \u8D64"],["Y24","\u30DD\u30F3\u30D7\u904B\u8EE2","\u4E2D\u7D99\u30EA\u30EC\u30FCCR2 \u2192 \u96FB\u78C1\u63A5\u89E6\u5668MC1"],["Y25","\u30D6\u30B6\u30FC","BZ1"]],Gn=Object.fromEntries(ef.map(([i,t])=>[i,t])),gh={startFail:"\u904B\u8EE2PB\u306E\u63A5\u70B9\u4E0D\u826F\uFF08X0\u304C\u5165\u3089\u306A\u3044\uFF09",stopWireBreak:"\u505C\u6B62PB\u306E\u914D\u7DDA\u5916\u308C\uFF08X1\u304C\u5E38\u306BOFF\uFF09",estopWireBreak:"\u975E\u5E38\u505C\u6B62\u306E\u914D\u7DDA\u5916\u308C\uFF08X2\u304C\u5E38\u306BOFF\uFF09",ph1Dirty:"\u5230\u7740\u30BB\u30F3\u30B5PH1\u306E\u30EC\u30F3\u30BA\u6C5A\u308C\uFF08X3\u304C\u5165\u3089\u306A\u3044\uFF09",ph1Stuck:"\u5230\u7740\u30BB\u30F3\u30B5PH1\u306E\u5149\u8EF8\u30BA\u30EC\uFF08X3\u304C\u5165\u308A\u3063\u3071\u306A\u3057\uFF09",sw4Shift:"\u524D\u9032\u7AEF\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1\u306E\u4F4D\u7F6E\u30BA\u30EC\uFF08X4\u304C\u5165\u3089\u306A\u3044\uFF09",sw5Shift:"\u5F8C\u9000\u7AEF\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1\u306E\u4F4D\u7F6E\u30BA\u30EC\uFF08X5\u304C\u5165\u3089\u306A\u3044\uFF09",airLow:"\u30A8\u30A2\u5727\u4F4E\u4E0B\uFF08\u30B7\u30EA\u30F3\u30C0\u304C\u52D5\u304B\u306A\u3044\uFF09",cr1Fail:"\u4E2D\u7D99\u30EA\u30EC\u30FCCR1\u306E\u30B3\u30A4\u30EB\u65AD\u7DDA\uFF08Y20\u304C\u51FA\u3066\u3082\u30B3\u30F3\u30D9\u30A2\u505C\u6B62\uFF09",invTrip:"\u30A4\u30F3\u30D0\u30FC\u30BF\u904E\u96FB\u6D41\u30C8\u30EA\u30C3\u30D7\uFF08X6 ON\uFF09",thrTrip:"\u30DD\u30F3\u30D7\u306E\u30B5\u30FC\u30DE\u30EB\u30C8\u30EA\u30C3\u30D7\uFF08X7 ON\uFF09"},oe={ph2X:.12,ph1X:.76,pusherX:.76,endX:1,workW:.07,convSpeed:.12,cylTime:.6},nf=1,li=class{constructor(){this.reset()}reset(){this.btn={start:!1,stop:!1,estop:!1,reset:!1,auto:!0},this.works=[],this.cyl=0,this.belt=0,this.convRunning=!1,this.pumpRunning=!1,this.lamps={run:!1,alarm:!1,buzzer:!1},this.autoSupply=!0,this.spawnTimer=1.5,this.spawnInterval=4,this.count={ok:0,over:0},this.airOk=!0,this.jam=!1,this.time=0}addWork(){return this.works.some(t=>t.x<oe.workW*1.6&&t.y<.3)?!1:(this.works.push({id:nf++,x:0,y:0,state:"conv"}),!0)}sensors(){let t=e=>this.works.some(n=>n.state==="conv"&&n.y<.35&&Math.abs(n.x-e)<oe.workW*.55);return{ph1:t(oe.ph1X),ph2:t(oe.ph2X),fwd:this.cyl>=.97,back:this.cyl<=.03}}step(t,e){let n=t/1e3;this.time+=n,this.convRunning=!!e.conveyor,this.pumpRunning=!!e.pump,this.lamps.run=!!e.lampRun,this.lamps.alarm=!!e.lampAlarm,this.lamps.buzzer=!!e.buzzer;let s=e.air!==void 0?e.air:1,r=e.sol?1:0,o=1/oe.cylTime*s;this.cyl<r?this.cyl=Math.min(1,this.cyl+o*n):this.cyl>r&&(this.cyl=Math.max(0,this.cyl-o*n)),this.autoSupply&&(this.spawnTimer-=n,this.spawnTimer<=0&&(this.addWork()?this.spawnTimer=this.spawnInterval:this.spawnTimer=.5)),this.convRunning&&(this.belt=(this.belt+oe.convSpeed*n)%1);let a=this.works.filter(c=>c.state==="conv").sort((c,h)=>h.x-c.x),l=1/0;for(let c of a){if(c.y>.05){l=1/0;continue}let h=c.x+(this.convRunning?oe.convSpeed*n:0);this.cyl>.25&&c.x<oe.pusherX-oe.workW*.9&&(h=Math.min(h,oe.pusherX-oe.workW*.9)),h=Math.min(h,l-oe.workW*1.05),c.x=Math.max(c.x,h),l=c.x}for(let c of this.works)if(c.state==="conv"){if(Math.abs(c.x-oe.pusherX)<oe.workW*.6){let h=this.cyl*.75;h>c.y&&(c.y=h),c.y>=.7&&(c.state="ok",c.t=.6,this.count.ok++)}c.x>oe.endX+.02&&(c.state="fall",c.t=.6,this.count.over++)}for(let c of this.works)c.state!=="conv"&&(c.t-=n,c.state==="ok"?c.y+=n*.6:c.x+=n*.2);this.works=this.works.filter(c=>c.state==="conv"||c.t>0)}},qi=class{constructor(t){this.m=t,this.faults={},this.invAlarm=!1,this.thrTrip=!1}setFaults(t){this.faults={...t},this.invAlarm=!!t.invTrip,this.thrTrip=!!t.thrTrip}inputs(){let t=this.m,e=this.faults,n=t.sensors();return{X0:t.btn.start&&!e.startFail,X1:!t.btn.stop&&!e.stopWireBreak,X2:!t.btn.estop&&!e.estopWireBreak,X3:e.ph1Stuck?!0:n.ph1&&!e.ph1Dirty,X4:n.fwd&&!e.sw4Shift,X5:n.back&&!e.sw5Shift,X6:this.invAlarm,X7:this.thrTrip,X8:t.btn.auto,X9:t.btn.reset,XA:n.ph2}}actuators(t){let e=this.faults;return this.m.btn.reset&&(e.invTrip||(this.invAlarm=!1),e.thrTrip||(this.thrTrip=!1)),{conveyor:t("Y20")&&!e.cr1Fail&&!this.invAlarm,sol:t("Y21"),air:e.airLow?0:1,pump:t("Y24")&&!this.thrTrip,lampRun:t("Y22"),lampAlarm:t("Y23"),buzzer:t("Y25")}}};function _h(i,t){return function(n){let s=t.inputs();for(let o in s)i.setBit(o,s[o]);i.scan(n);let r=t.actuators(o=>!!i.getBit(o));t.m.step(n,r)}}var Gr=class{constructor(t,e,n,s){this.m=e,this.w=n,this.getInputs=s,this.root=_("div",{class:"machine"}),t.appendChild(this.root),this.canvas=_("canvas",{class:"machine-canvas"}),this.root.appendChild(_("div",{class:"panel-title"},"\u6A21\u64EC\u88C5\u7F6E\uFF08\u4E0A\u304B\u3089\u898B\u305F\u56F3\uFF09")),this.root.appendChild(this.canvas),this.buildPanel(),this.resize()}resize(){let n=window.devicePixelRatio||1;this.canvas.width=440*n,this.canvas.height=230*n,this.canvas.style.width="100%",this.canvas.style.aspectRatio="440/230",this.W=440,this.H=230,this.dpr=n}buildPanel(){let t=this.m,e=(h,u,d,f)=>{let p=_("button",{class:"pb "+u,title:f},_("span",{},h)),v=m=>{m.preventDefault(),t.btn[d]=!0,p.classList.add("pressed")},g=()=>{t.btn[d]=!1,p.classList.remove("pressed")};return p.addEventListener("pointerdown",v),p.addEventListener("pointerup",g),p.addEventListener("pointerleave",g),p};this.lampRun=_("div",{class:"lamp green"}),this.lampAlarm=_("div",{class:"lamp red"}),this.buzzer=_("div",{class:"buzzer"},"\u{1F514}");let n=_("button",{class:"estop",title:"\u975E\u5E38\u505C\u6B62\uFF08\u30AF\u30EA\u30C3\u30AF\u3067\u30ED\u30C3\u30AF\uFF0F\u89E3\u9664\uFF09"},`\u975E\u5E38
\u505C\u6B62`);n.onclick=()=>{t.btn.estop=!t.btn.estop,n.classList.toggle("pressed",t.btn.estop)};let s=_("button",{class:"selector",title:"\u81EA\u52D5/\u624B\u52D5\u30BB\u30EC\u30AF\u30BF (X8)"},"\u81EA\u52D5");s.onclick=()=>{t.btn.auto=!t.btn.auto,s.textContent=t.btn.auto?"\u81EA\u52D5":"\u624B\u52D5",s.classList.toggle("manual",!t.btn.auto)};let r=_("button",{class:"btn small"},"\u30EF\u30FC\u30AF\u6295\u5165");r.onclick=()=>t.addWork();let o=_("input",{type:"checkbox",checked:t.autoSupply});o.onchange=()=>{t.autoSupply=o.checked};let a=_("button",{class:"btn small"},"\u30EF\u30FC\u30AF\u5168\u64A4\u53BB");a.onclick=()=>{t.works=[],t.count.ok=0,t.count.over=0},this.root.appendChild(_("div",{class:"op-panel"},_("div",{class:"op-group"},_("label",{},"\u904B\u8EE2 X0"),e("\u904B\u8EE2","green","start","\u904B\u8EE2\u62BC\u30DC\u30BF\u30F3 X0")),_("div",{class:"op-group"},_("label",{},"\u505C\u6B62 X1"),e("\u505C\u6B62","red","stop","\u505C\u6B62\u62BC\u30DC\u30BF\u30F3 X1\uFF08b\u63A5\u70B9\uFF09")),_("div",{class:"op-group"},_("label",{},"\u30EA\u30BB\u30C3\u30C8 X9"),e("\uFF98\uFF7E\uFF6F\uFF84","blue","reset","\u30EA\u30BB\u30C3\u30C8\u62BC\u30DC\u30BF\u30F3 X9")),_("div",{class:"op-group"},_("label",{},"SS X8"),s),_("div",{class:"op-group"},_("label",{},"\u975E\u5E38\u505C\u6B62 X2"),n),_("div",{class:"op-group"},_("label",{},"\u904B\u8EE2\u706F Y22"),this.lampRun),_("div",{class:"op-group"},_("label",{},"\u7570\u5E38\u706F Y23"),this.lampAlarm),_("div",{class:"op-group"},_("label",{},"BZ Y25"),this.buzzer))),this.root.appendChild(_("div",{class:"op-row"},r,_("label",{class:"chk"},o," \u81EA\u52D5\u4F9B\u7D66"),a));let l=_("div",{class:"fault-box hidden"});for(let[h,u]of Object.entries(gh)){let d=_("input",{type:"checkbox"});d.dataset.k=h,d.onchange=()=>{let f={...this.w.faults};d.checked?f[h]=!0:delete f[h],this.w.setFaults(f)},l.appendChild(_("label",{class:"chk"},d," "+u))}this.faultBox=l;let c=_("button",{class:"link"},"\u8B1B\u5E2B\u30E2\u30FC\u30C9\uFF1A\u6545\u969C\u3092\u4ED5\u8FBC\u3080 \u25BC");c.onclick=()=>{l.classList.toggle("hidden"),this.syncFaultBox()},this.root.appendChild(c),this.root.appendChild(l)}syncFaultBox(){for(let t of this.faultBox.querySelectorAll("input"))t.checked=!!this.w.faults[t.dataset.k]}draw(){let{m:t}=this,e=this.canvas.getContext("2d"),n=this.getInputs();e.setTransform(this.dpr,0,0,this.dpr,0,0),e.clearRect(0,0,this.W,this.H),e.fillStyle="#eef1f4",e.fillRect(0,0,this.W,this.H);let s=40,r=360,o=95,a=46,l=m=>s+m*r;e.fillStyle="#d9e4d0",e.fillRect(l(oe.pusherX)-26,12,52,o-16),e.fillStyle="#4b6b3a",e.font="11px sans-serif",e.textAlign="center",e.fillText("\u826F\u54C1\u30B7\u30E5\u30FC\u30C8",l(oe.pusherX),26),e.fillText(`OK ${t.count.ok}`,l(oe.pusherX),40),e.fillStyle="#3b3f45",e.fillRect(s,o,r,a),e.strokeStyle="#55606b",e.lineWidth=2;let c=18,h=t.belt*r%c;for(let m=s+h;m<s+r;m+=c)e.beginPath(),e.moveTo(m,o+3),e.lineTo(m,o+a-3),e.stroke();e.fillStyle="#8a939c",e.fillRect(s-6,o-5,r+12,5),e.fillRect(s-6,o+a,r+12,5),e.fillStyle="#c94",e.fillRect(l(1)+6,o-8,14,a+16),e.fillStyle="#933",e.save(),e.translate(l(1)+28,o+a/2),e.rotate(Math.PI/2),e.fillText(`\u6D41\u51FA ${t.count.over}`,0,0),e.restore(),e.fillStyle=t.convRunning?"#2a7":"#678",e.fillRect(4,o+6,30,34),e.fillStyle="#fff",e.font="bold 12px sans-serif",e.fillText("M1",19,o+27),e.font="10px monospace",e.fillStyle="#123";let u=this.w.invAlarm?"E.OC1":t.convRunning?"60.00":"0.00";e.fillStyle="#111",e.fillRect(2,o+a+14,44,16),e.fillStyle=this.w.invAlarm?"#f44":"#3f6",e.fillText(u,24,o+a+26),e.fillStyle="#456",e.font="9px sans-serif",e.fillText("INV",24,o+a+40);for(let m of t.works){let M=l(m.x),E=o+a/2-m.y*100,T=oe.workW*r;e.fillStyle=m.state==="fall"?"#c55":"#e8a33c",e.strokeStyle="#8a5a12",e.lineWidth=1.5,e.fillRect(M-T/2,E-T/2,T,T),e.strokeRect(M-T/2,E-T/2,T,T)}let d=(m,M,E)=>{let T=l(m);e.strokeStyle=M?"rgba(255,40,40,.9)":"rgba(255,80,80,.35)",e.lineWidth=M?2:1,e.setLineDash([4,3]),e.beginPath(),e.moveTo(T,o-10),e.lineTo(T,o+a+10),e.stroke(),e.setLineDash([]),e.fillStyle="#334",e.fillRect(T-7,o+a+8,14,12),e.fillRect(T-7,o-20,14,12),e.fillStyle=M?"#ffb000":"#553",e.beginPath(),e.arc(T,o+a+14,3,0,7),e.fill(),e.fillStyle="#223",e.font="10px sans-serif",e.fillText(E,T,o+a+32)};d(oe.ph2X,n.XA,"PH2(XA)"),d(oe.ph1X,n.X3,"");let f=l(oe.pusherX),p=o+a+66;e.fillStyle="#9aa6b2",e.fillRect(f-9,p,18,70);let v=22+t.cyl*75;e.fillStyle="#cfd6dc",e.fillRect(f-3,p-v,6,v),e.fillStyle="#555",e.fillRect(f-18,p-v-5,36,6);let g=(m,M,E)=>{e.fillStyle="#222",e.fillRect(f+9,m,8,12),e.fillStyle=M?"#f33":"#511",e.fillRect(f+11,m+3,4,4),e.fillStyle="#223",e.textAlign="left",e.fillText(E,f+20,m+10),e.textAlign="center"};g(p+4,n.X4,"SW1 \u524D\u9032\u7AEF X4"),g(p+52,n.X5,"SW2 \u5F8C\u9000\u7AEF X5"),e.textAlign="left",e.fillStyle="#223",e.fillText("PH1(X3)",f+12,o+a+32),e.fillText("SOL1(Y21)",f-74,p+30),e.textAlign="center",e.fillStyle=t.pumpRunning?"#3a8ed8":"#89a",e.beginPath(),e.arc(this.W-26,30,16,0,7),e.fill(),e.fillStyle="#fff",e.font="bold 10px sans-serif",e.fillText("P",this.W-26,34),e.fillStyle="#223",e.font="9px sans-serif",e.fillText("\u30DD\u30F3\u30D7",this.W-26,58),this.w.thrTrip&&(e.fillStyle="#d22",e.fillText("THR!",this.W-26,70)),this.lampRun.classList.toggle("on",t.lamps.run),this.lampAlarm.classList.toggle("on",t.lamps.alarm),this.buzzer.classList.toggle("on",t.lamps.buzzer)}};var ul="192.168.3.39",Hr=class{constructor(t={}){this.plc=new kn,this.conn={iface:"USB",pcIp:"192.168.1.10",plcIp:"192.168.3.250",tested:!1,...t.conn||{}},this.cable={usb:!1,eth:!1,...t.cable||{}},this.switchPos=t.switchPos||"STOP",this.remoteStop=!1,this.plcProgram=null,this.plcComments=null,this.plcHasComments=!1,t.plcProgram&&this.setPlcProgram(t.plcProgram,t.plcComments!==!1)}setPlcProgram(t,e=!0){this.plcProgram=Ii(t),this.plcHasComments=e,this.plcComments=e?{...t.comments||{}}:{},this.plc.load(this.plcProgram),this.plc.clearDevices(!0)}hasProgram(){return!!this.plcProgram}running(){return this.hasProgram()&&this.switchPos==="RUN"&&!this.remoteStop}errorState(){return!this.hasProgram()&&this.switchPos==="RUN"}connectedNow(){return this.conn.iface==="USB"?this.cable.usb:this.cable.eth&&this.ethOk()}ethOk(t=this.conn){let e=/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/,n=t.pcIp.match(e),s=t.plcIp.match(e);if(!n||!s||[...n.slice(1),...s.slice(1)].some(o=>+o>255)||t.plcIp!==ul||n.slice(1,4).join(".")!==s.slice(1,4).join("."))return!1;let r=+n[4];return!(r===0||r===255||t.pcIp===t.plcIp)}},Xr=class{constructor(t,e){this.ed=e;let n=e.online;this.root=_("div",{class:"plc-unit"}),t.appendChild(_("div",{class:"panel-title"},"PLC\u672C\u4F53\uFF08CPU\u30FB\u5165\u529B\u30FB\u51FA\u529B\u30E6\u30CB\u30C3\u30C8\uFF09")),t.appendChild(this.root);let s=(M,E)=>{let T=_("span",{class:"led "+E});return[T,_("div",{class:"led-row"},T,_("span",{},M))]},[r,o]=s("POWER","green"),[a,l]=s("RUN","green"),[c,h]=s("ERROR","red");this.leds={lp:r,lr:a,le:c},this.sw=_("div",{class:"runsw",title:"\u30AF\u30EA\u30C3\u30AF\u3067 RUN / STOP \u5207\u66FF"},_("div",{class:"knob"}),_("span",{class:"lbl-run"},"RUN"),_("span",{class:"lbl-stop"},"STOP")),this.sw.onclick=()=>{n.switchPos=n.switchPos==="RUN"?"STOP":"RUN",n.switchPos==="RUN"&&(n.remoteStop=!1),e.emit("switch:"+n.switchPos)};let u=_("button",{class:"btn tiny",title:"\u30EA\u30BB\u30C3\u30C8\uFF08\u30A8\u30E9\u30FC\u89E3\u9664\u30FB\u30C7\u30D0\u30A4\u30B9\u30AF\u30EA\u30A2\uFF09"},"RESET");u.onclick=()=>{if(n.switchPos==="RUN"){Nt("RESET\u306FSTOP\u72B6\u614B\u3067\u884C\u3044\u307E\u3059","warn");return}n.plc.clearDevices(!0),Nt("PLC\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3057\u305F\uFF08\u30C7\u30D0\u30A4\u30B9\u30AF\u30EA\u30A2\uFF09","ok")},this.usb=_("div",{class:"port usb",title:"USB\u30DD\u30FC\u30C8\uFF08\u30AF\u30EA\u30C3\u30AF\u3067\u30B1\u30FC\u30D6\u30EB\u629C\u304D\u5DEE\u3057\uFF09"},"USB"),this.eth=_("div",{class:"port eth",title:"Ethernet\u30DD\u30FC\u30C8\uFF08\u30AF\u30EA\u30C3\u30AF\u3067LAN\u30B1\u30FC\u30D6\u30EB\u629C\u304D\u5DEE\u3057\uFF09"},"LAN"),this.usb.onclick=()=>{n.cable.usb=!n.cable.usb,e.emit("cable:usb"),Nt(n.cable.usb?"USB\u30B1\u30FC\u30D6\u30EB\u3092\u63A5\u7D9A\u3057\u307E\u3057\u305F":"USB\u30B1\u30FC\u30D6\u30EB\u3092\u5916\u3057\u307E\u3057\u305F")},this.eth.onclick=()=>{n.cable.eth=!n.cable.eth,e.emit("cable:eth"),Nt(n.cable.eth?"LAN\u30B1\u30FC\u30D6\u30EB\u3092\u63A5\u7D9A\u3057\u307E\u3057\u305F":"LAN\u30B1\u30FC\u30D6\u30EB\u3092\u5916\u3057\u307E\u3057\u305F")};let d=_("div",{class:"unit cpu"},_("div",{class:"unit-name"},"CPU"),o,l,h,this.sw,u,_("div",{class:"ports"},this.usb,this.eth),_("div",{class:"ip-label"},"IP: "+ul)),f=(M,E,T,R)=>{let w=[],x=_("div",{class:"io-grid"});for(let b=0;b<T;b++){let N=M+(E+b).toString(16).toUpperCase(),C=_("span",{class:"io-led"},(E+b).toString(16).toUpperCase().slice(-1));C.title=N,w.push([N,C]),x.appendChild(C)}return[w,_("div",{class:"unit io"},_("div",{class:"unit-name"},R),x,_("div",{class:"io-base"},`${M}${E.toString(16).toUpperCase()}\u301C`))]},[p,v]=f("X",0,16,"\u5165\u529B DC24V"),[g,m]=f("Y",32,16,"\u51FA\u529B \u30EA\u30EC\u30FC");this.ioLeds=[...p,...g],this.root.append(_("div",{class:"unit psu"},_("div",{class:"unit-name"},"\u96FB\u6E90"),_("span",{class:"led green on"}),_("div",{class:"psu-txt"},"AC100-240V")),d,v,m)}update(){let t=this.ed.online,e=performance.now();this.leds.lp.classList.add("on"),this.leds.lr.classList.toggle("on",t.running()),this.leds.le.classList.toggle("on",t.errorState()&&Math.floor(e/300)%2===0),this.sw.classList.toggle("run",t.switchPos==="RUN"),this.usb.classList.toggle("plugged",t.cable.usb),this.eth.classList.toggle("plugged",t.cable.eth);for(let[n,s]of this.ioLeds){let r=(n[0]==="X"||t.running())&&!!t.plc.getBit(n);s._on!==r&&(s.classList.toggle("on",r),s._on=r)}}};function dl(i){let t=i.online,e={...t.conn},n=_("input",{type:"radio",name:"iface",checked:e.iface==="USB"}),s=_("input",{type:"radio",name:"iface",checked:e.iface==="ETH"}),r=_("input",{value:e.plcIp,class:"ip"}),o=_("input",{value:e.pcIp,class:"ip"}),a=_("div",{class:"eth-box"},_("div",{class:"form-row"},_("label",{},"PLC\u5074 IP\u30A2\u30C9\u30EC\u30B9"),r),_("div",{class:"form-row"},_("label",{},"\u30D1\u30BD\u30B3\u30F3\u5074 IP\u30A2\u30C9\u30EC\u30B9"),o,_("span",{class:"note"},"\uFF08Windows\u306E\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u8A2D\u5B9A\uFF09")),_("div",{class:"form-row"},_("label",{},"\u30B5\u30D6\u30CD\u30C3\u30C8\u30DE\u30B9\u30AF"),_("span",{},"255.255.255.0"))),l=_("div",{class:"conn-res"}),c=()=>{a.classList.toggle("disabled",!s.checked)};n.onchange=s.onchange=c,c();let h=()=>({iface:s.checked?"ETH":"USB",plcIp:r.value.trim(),pcIp:o.value.trim()}),u=()=>{let p=h();t.conn={...t.conn,...p,tested:!1};let v=!1,g=[];if(p.iface==="USB")v=t.cable.usb,v||(g=["USB\u30B1\u30FC\u30D6\u30EB\u304C\u63A5\u7D9A\u3055\u308C\u3066\u3044\u306A\u3044\uFF08PLC\u672C\u4F53\u306EUSB\u30DD\u30FC\u30C8\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u63A5\u7D9A\uFF09","USB\u30C9\u30E9\u30A4\u30D0\u304C\u672A\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB","PLC\u306E\u96FB\u6E90\u304C\u5165\u3063\u3066\u3044\u306A\u3044"]);else{v=t.cable.eth&&t.ethOk(p),t.cable.eth||g.push("LAN\u30B1\u30FC\u30D6\u30EB\u304C\u63A5\u7D9A\u3055\u308C\u3066\u3044\u306A\u3044\uFF08PLC\u672C\u4F53\u306ELAN\u30DD\u30FC\u30C8\u3092\u30AF\u30EA\u30C3\u30AF\uFF09"),p.plcIp!==ul&&g.push("PLC\u5074IP\u30A2\u30C9\u30EC\u30B9\u304C\u9055\u3046\uFF08CPU\u30E6\u30CB\u30C3\u30C8\u306B\u8CBC\u3089\u308C\u305F\u30E9\u30D9\u30EB\u3092\u78BA\u8A8D\uFF09");let m=M=>M.split(".").slice(0,3).join(".");m(p.plcIp)!==m(p.pcIp)&&g.push("\u30D1\u30BD\u30B3\u30F3\u3068PLC\u306E\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u30A2\u30C9\u30EC\u30B9\uFF08IP\u306E\u524D3\u3064\uFF09\u304C\u9055\u3046 \u2192 PC\u306EIP\u3092\u540C\u3058\u30BB\u30B0\u30E1\u30F3\u30C8\u306B\u8A2D\u5B9A"),p.pcIp===p.plcIp&&g.push("\u30D1\u30BD\u30B3\u30F3\u3068PLC\u306EIP\u30A2\u30C9\u30EC\u30B9\u304C\u91CD\u8907\u3057\u3066\u3044\u308B"),!g.length&&!v&&g.push("IP\u30A2\u30C9\u30EC\u30B9\u306E\u66F8\u5F0F\u304C\u6B63\u3057\u304F\u306A\u3044\uFF080\u301C255\u306E\u6570\u5B574\u3064\uFF09")}v?(t.conn.tested=!0,l.innerHTML=`<div class="ok-box">\u2714 ${p.iface==="USB"?"USB":"Ethernet\uFF08"+p.plcIp+"\uFF09"} \u3067 CPU\u30E6\u30CB\u30C3\u30C8\u306B\u63A5\u7D9A\u3057\u307E\u3057\u305F\u3002</div>`,i.emit("connTest:"+p.iface)):(l.innerHTML=`<div class="err-box">\u2716 PLC\u3068\u306E\u901A\u4FE1\u304C\u3067\u304D\u307E\u305B\u3093\u3002<br><b>\u8003\u3048\u3089\u308C\u308B\u539F\u56E0\uFF1A</b><ul>${g.map(m=>`<li>${m}</li>`).join("")}</ul></div>`,i.emit("connFail:"+p.iface))},d=_("div",{class:"conn-dlg"},_("div",{class:"conn-diagram"},_("div",{class:"cd-box"},"\u{1F4BB} \u30D1\u30BD\u30B3\u30F3\u5074I/F",_("label",{class:"chk"},n," \u30B7\u30EA\u30A2\u30EB/USB"),_("label",{class:"chk"},s," Ethernet\u30DC\u30FC\u30C9")),_("div",{class:"cd-arrow"},"\u21C4"),_("div",{class:"cd-box"},"\u{1F7EB} PLC\u5074I/F",_("div",{},"CPU\u30E6\u30CB\u30C3\u30C8"))),a,_("div",{class:"btn-row"},_("button",{class:"btn",onclick:u},"\u901A\u4FE1\u30C6\u30B9\u30C8"),_("button",{class:"btn primary",onclick:()=>{let p=h();(p.iface!==t.conn.iface||p.plcIp!==t.conn.plcIp||p.pcIp!==t.conn.pcIp)&&(t.conn={...t.conn,...p,tested:!1}),i.emit("connSave"),f.close()}},"OK")),l),f=Je("\u63A5\u7D9A\u5148\u6307\u5B9A Connection",d,{width:520})}async function fl(i,t=1200){return new Promise(e=>{let n=_("div",{class:"pbar"},_("div",{class:"pbar-in"})),s=Je(i,_("div",{},_("div",{},"\u51E6\u7406\u4E2D..."),n),{modal:!0,width:360}),r=performance.now(),o=()=>{let a=Math.min(1,(performance.now()-r)/t);n.firstChild.style.width=a*100+"%",a<1?requestAnimationFrame(o):(s.close(),e())};o()})}function Fs(i){let t=i.online;return t.conn.tested?t.connectedNow()?!0:(Nt("PLC\u3068\u306E\u901A\u4FE1\u304C\u3067\u304D\u307E\u305B\u3093\uFF08\u30B1\u30FC\u30D6\u30EB\u30FBIP\u8A2D\u5B9A\u3092\u78BA\u8A8D\uFF09","err"),!1):(Nt("\u63A5\u7D9A\u5148\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002<b>\u30AA\u30F3\u30E9\u30A4\u30F3 \u2192 \u63A5\u7D9A\u5148\u6307\u5B9A</b>\u3067\u901A\u4FE1\u30C6\u30B9\u30C8\u3092\u884C\u3063\u3066\u304F\u3060\u3055\u3044","err",5e3),!1)}async function pl(i){let t=i.online;if(!Fs(i)||i.hasDirty()&&(await yn("PLC\u66F8\u8FBC","\u672A\u5909\u63DB\u306E\u56DE\u8DEF\u304C\u3042\u308A\u307E\u3059\u3002\u5909\u63DB\u3057\u3066\u304B\u3089\u66F8\u304D\u8FBC\u307F\u307E\u3059\u304B\uFF1F",["\u5909\u63DB\u3057\u3066\u7D9A\u884C","\u30AD\u30E3\u30F3\u30BB\u30EB"])!==0||!i.convert()))return;let e=_("input",{type:"checkbox",checked:!0}),n=_("input",{type:"checkbox",checked:!0}),s=_("input",{type:"checkbox",checked:!0}),r=ai(i.prog),o=_("div",{},_("p",{},"\u66F8\u304D\u8FBC\u3080\u30C7\u30FC\u30BF\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002"),_("table",{class:"tbl"},_("tr",{},_("th",{},""),_("th",{},"\u30C7\u30FC\u30BF\u540D"),_("th",{},"\u5185\u5BB9")),_("tr",{},_("td",{},e),_("td",{},"\u30D1\u30E9\u30E1\u30FC\u30BF"),_("td",{},"PLC\u30B7\u30B9\u30C6\u30E0\u8A2D\u5B9A\u30FBI/O\u5272\u4ED8")),_("tr",{},_("td",{},n),_("td",{},"\u30D7\u30ED\u30B0\u30E9\u30E0 MAIN"),_("td",{},`${r} \u30B9\u30C6\u30C3\u30D7`)),_("tr",{},_("td",{},s),_("td",{},"\u30C7\u30D0\u30A4\u30B9\u30B3\u30E1\u30F3\u30C8"),_("td",{},"\u30B3\u30E1\u30F3\u30C8\u3082PLC\u306B\u4FDD\u5B58\uFF08\u8AAD\u51FA\u6642\u306B\u5FA9\u5143\u3067\u304D\u308B\uFF09")))),a=_("div",{class:"btn-row"});o.appendChild(a);let l=Je("\u30AA\u30F3\u30E9\u30A4\u30F3\u30C7\u30FC\u30BF\u64CD\u4F5C\uFF1APLC\u66F8\u8FBC",o,{modal:!0,width:520});a.append(_("button",{class:"btn primary",onclick:async()=>{if(!n.checked){Nt("\u30D7\u30ED\u30B0\u30E9\u30E0\u306B\u30C1\u30A7\u30C3\u30AF\u3092\u5165\u308C\u3066\u304F\u3060\u3055\u3044","warn");return}if(l.close(),t.running()){if(await yn("PLC\u66F8\u8FBC",'PLC\u306FRUN\u4E2D\u3067\u3059\u3002<br>\u30EA\u30E2\u30FC\u30C8STOP\u3092\u5B9F\u884C\u3057\u3066\u304B\u3089\u66F8\u304D\u8FBC\u307F\u307E\u3059\u304B\uFF1F<br><span class="note">\u203B\u5B9F\u6A5F\u3067\u306F\u3001\u8A2D\u5099\u304C\u505C\u6B62\u3057\u3066\u5B89\u5168\u306A\u3053\u3068\u3092\u78BA\u8A8D\u3057\u3066\u304B\u3089\u884C\u3044\u307E\u3059\u3002</span>',["\u30EA\u30E2\u30FC\u30C8STOP\u3057\u3066\u66F8\u8FBC","\u30AD\u30E3\u30F3\u30BB\u30EB"])!==0)return;t.remoteStop=!0,i.emit("remoteStop")}if(!t.plcProgram&&!e.checked){Nt("\u521D\u56DE\u306F\u30D1\u30E9\u30E1\u30FC\u30BF\u3082\u66F8\u304D\u8FBC\u3080\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059","err");return}await fl("PLC\u66F8\u8FBC\u4E2D"),t.setPlcProgram(i.prog,s.checked),i.emit("write"),s.checked&&i.emit("writeComments"),t.switchPos==="RUN"?await yn("PLC\u66F8\u8FBC","\u66F8\u8FBC\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\u3002<br>\u30EA\u30E2\u30FC\u30C8RUN\u3092\u5B9F\u884C\u3057\u307E\u3059\u304B\uFF1F",["\u306F\u3044\uFF08RUN\uFF09","\u3044\u3044\u3048"])===0&&(t.remoteStop=!1,i.emit("remoteRun")):Nt("\u66F8\u8FBC\u5B8C\u4E86\u3002PLC\u672C\u4F53\u306E\u30B9\u30A4\u30C3\u30C1\u304C <b>STOP</b> \u3067\u3059\u3002RUN\u306B\u3059\u308B\u3068\u904B\u8EE2\u3092\u958B\u59CB\u3057\u307E\u3059","ok",5e3)}},"\u5B9F\u884C"),_("button",{class:"btn",onclick:()=>l.close()},"\u30AD\u30E3\u30F3\u30BB\u30EB"))}async function ml(i){let t=i.online;if(!Fs(i))return;if(!t.plcProgram){Nt("PLC\u306B\u30D7\u30ED\u30B0\u30E9\u30E0\u304C\u66F8\u304D\u8FBC\u307E\u308C\u3066\u3044\u307E\u305B\u3093","warn");return}if(await yn("PLC\u8AAD\u51FA","\u7DE8\u96C6\u4E2D\u306E\u30D7\u30ED\u30B0\u30E9\u30E0\u306F\u3001PLC\u5185\u306E\u30D7\u30ED\u30B0\u30E9\u30E0\u3067<b>\u4E0A\u66F8\u304D</b>\u3055\u308C\u307E\u3059\u3002<br>\u3088\u308D\u3057\u3044\u3067\u3059\u304B\uFF1F",["\u5B9F\u884C","\u30AD\u30E3\u30F3\u30BB\u30EB"])!==0)return;await fl("PLC\u8AAD\u51FA\u4E2D",900),i.snapshot();let n=Ii(t.plcProgram);n.comments=t.plcHasComments?{...t.plcComments}:{},i.loadProgram(n,{keepUndo:!0}),i.emit("read"),t.plcHasComments?Nt("PLC\u8AAD\u51FA\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F","ok"):Nt("PLC\u306B\u30C7\u30D0\u30A4\u30B9\u30B3\u30E1\u30F3\u30C8\u304C\u66F8\u304D\u8FBC\u307E\u308C\u3066\u3044\u306A\u304B\u3063\u305F\u305F\u3081\u3001<b>\u30B3\u30E1\u30F3\u30C8\u306F\u8AAD\u307F\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F</b>\u3002<br>\u66F8\u8FBC\u6642\u306F\u30B3\u30E1\u30F3\u30C8\u3082\u66F8\u304D\u8FBC\u3080\u306E\u304C\u304A\u3059\u3059\u3081\u3067\u3059","warn",6e3)}async function Wr(i){let t=i.online;if(!Fs(i))return;if(!t.plcProgram){Nt("PLC\u306B\u30D7\u30ED\u30B0\u30E9\u30E0\u304C\u66F8\u304D\u8FBC\u307E\u308C\u3066\u3044\u307E\u305B\u3093","warn");return}await fl("\u7167\u5408\u4E2D",600),i.emit("verify");let e=zr(t.plcProgram,i.prog);if(i.marks.clear(),e){Je("\u7167\u5408\u7D50\u679C",_("div",{class:"ok-box"},"\u2714 PLC\u3068\u30A8\u30C7\u30A3\u30BF\u306E\u30D7\u30ED\u30B0\u30E9\u30E0\u306F\u4E00\u81F4\u3057\u3066\u3044\u307E\u3059\u3002"),{width:400});return}i.emit("verifyMismatch");let n=uh(t.plcProgram,i.prog);n.forEach(s=>i.marks.add(s)),Je("\u7167\u5408\u7D50\u679C",_("div",{},_("div",{class:"err-box"},`\u2716 \u4E0D\u4E00\u81F4\u304C\u3042\u308A\u307E\u3059\uFF08${n.length}\u884C\uFF09\u3002\u7D2B\u8272\u306E\u884C\u304C\u7570\u306A\u308A\u307E\u3059\u3002`),_("p",{},`\u30A8\u30C7\u30A3\u30BF: ${ai(i.prog)}\u30B9\u30C6\u30C3\u30D7 \uFF0F PLC: ${ai(t.plcProgram)}\u30B9\u30C6\u30C3\u30D7`),_("p",{class:"note"},"\u73FE\u5834\u3067\u8AB0\u304B\u304C\u30D7\u30ED\u30B0\u30E9\u30E0\u3092\u5909\u66F4\u3057\u305F\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002\u3069\u3061\u3089\u304C\u6700\u65B0\u304B\u78BA\u8A8D\u3057\u3066\u304B\u3089\u3001PLC\u8AAD\u51FA \u307E\u305F\u306F PLC\u66F8\u8FBC \u3092\u884C\u3044\u307E\u3057\u3087\u3046\u3002")),{width:460})}async function xh(i){let t=i.online;if(!Fs(i))return;let e=_("div",{},_("p",{},`PLC\u72B6\u614B\uFF1A<b>${t.running()?"RUN":"STOP"}</b>\uFF08\u672C\u4F53\u30B9\u30A4\u30C3\u30C1\uFF1A${t.switchPos}\uFF09`.replace(/<\/?b>/g,"")),_("p",{class:"note"},"\u30EA\u30E2\u30FC\u30C8RUN\u306F\u672C\u4F53\u30B9\u30A4\u30C3\u30C1\u304CRUN\u306E\u3068\u304D\u306E\u307F\u6709\u52B9\u3067\u3059\u3002")),n=_("div",{class:"btn-row"});e.appendChild(n);let s=Je("\u30EA\u30E2\u30FC\u30C8\u64CD\u4F5C",e,{width:380});n.append(_("button",{class:"btn primary",onclick:()=>{if(t.switchPos!=="RUN"){Nt("\u672C\u4F53\u30B9\u30A4\u30C3\u30C1\u304CSTOP\u306E\u305F\u3081\u3001\u30EA\u30E2\u30FC\u30C8RUN\u3067\u304D\u307E\u305B\u3093","err");return}if(!t.plcProgram){Nt("\u30D7\u30ED\u30B0\u30E9\u30E0\u304C\u66F8\u304D\u8FBC\u307E\u308C\u3066\u3044\u307E\u305B\u3093","err");return}t.remoteStop=!1,i.emit("remoteRun"),s.close()}},"RUN"),_("button",{class:"btn",onclick:()=>{t.remoteStop=!0,i.emit("remoteStop"),s.close()}},"STOP"))}async function gl(i){let t=i.online;if(!Fs(i))return;if(!t.plcProgram){Nt("\u5148\u306BPLC\u66F8\u8FBC\u3092\u884C\u3063\u3066\u304F\u3060\u3055\u3044","warn");return}if(!i.convert(!0)){Nt("\u5909\u63DB\u30A8\u30E9\u30FC\u304C\u3042\u308A\u307E\u3059","err");return}await yn("RUN\u4E2D\u66F8\u8FBC","PLC\u304CRUN\u306E\u307E\u307E\u3001\u5909\u66F4\u3057\u305F\u56DE\u8DEF\u3092\u66F8\u304D\u8FBC\u307F\u307E\u3059\u3002<br><br>\u26A0 \u5B9F\u6A5F\u3067\u306F\u3001\u66F8\u304D\u8FBC\u3093\u3060\u77AC\u9593\u304B\u3089\u65B0\u3057\u3044\u56DE\u8DEF\u3067\u52D5\u4F5C\u3057\u307E\u3059\u3002<br>\u51FA\u529B\u304C\u6025\u306B\u5909\u5316\u3057\u306A\u3044\u304B\u3001<b>\u5468\u56F2\u306E\u5B89\u5168\u3092\u78BA\u8A8D</b>\u3057\u3066\u304B\u3089\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",["\u5B9F\u884C","\u30AD\u30E3\u30F3\u30BB\u30EB"])===0&&(t.plcProgram=Ii(i.prog),t.plc.load(t.plcProgram),t.plcHasComments&&(t.plcComments={...i.prog.comments||{}}),i.emit("onlineChange"),i.emit("write"),Nt("RUN\u4E2D\u66F8\u8FBC\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F","ok"))}function _l(i,t="X0"){i.emit("devmon");let e=_("input",{value:t,class:"dev-in"}),n=_("table",{class:"tbl devmon"}),s=_("select",{},_("option",{value:"dec"},"10\u9032"),_("option",{value:"hex"},"16\u9032")),r,o=()=>{if(!document.body.contains(n))return;let l=re(e.value),c=i.online.plc;if(!l)return n.innerHTML="<tr><td>\u30C7\u30D0\u30A4\u30B9\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u4F8B X0, Y20, M0, D0, T0\uFF09</td></tr>",requestAnimationFrame(o);let h=["D","SD"].includes(l.type),u=["T","C"].includes(l.type),d="",f=l.type==="X"||l.type==="Y"||l.type==="B";if(h||u){d+=`<tr><th>\u30C7\u30D0\u30A4\u30B9</th>${u?"<th>\u63A5\u70B9</th><th>\u30B3\u30A4\u30EB</th>":""}<th>\u73FE\u5728\u5024</th><th>\u30B3\u30E1\u30F3\u30C8</th></tr>`;for(let p=0;p<16;p++){let v=l.type+(l.n+p),g=c.getWord(v),m=s.value==="hex"?(g&65535).toString(16).toUpperCase().padStart(4,"0")+"H":g,M=u?`<td class="${c.getBit(v)?"b1":"b0"}">${c.getBit(v)?1:0}</td><td>${(l.type==="T"?c.mem.TC:c.mem.CC)[l.n+p]}</td>`:"";d+=`<tr><td class="dn">${v}</td>${M}<td class="num">${m}</td><td class="cm">${i.prog.comments?.[v]||""}</td></tr>`}}else{let p=f?l.n&-16:Math.floor(l.n/16)*16;d+="<tr><th>\u30C7\u30D0\u30A4\u30B9</th>"+[...Array(16)].map((v,g)=>`<th>${(15-g).toString(16).toUpperCase()}</th>`).join("")+"</tr>";for(let v=0;v<8;v++){let g=p+v*16,m=l.type+(f?g.toString(16).toUpperCase():g);d+=`<tr><td class="dn">${m}</td>`;for(let M=15;M>=0;M--){let E=g+M,T=l.type+(f?E.toString(16).toUpperCase():E),R=c.getBit(T);d+=`<td class="bit ${R?"b1":"b0"}" data-d="${T}" title="${T} ${i.prog.comments?.[T]||""}\uFF08Shift+\u30AF\u30EA\u30C3\u30AF\u3067\u53CD\u8EE2\uFF09">${R}</td>`}d+="</tr>"}}n._h!==d&&(n.innerHTML=d,n._h=d),requestAnimationFrame(o)};n.addEventListener("click",l=>{let c=l.target.closest("td.bit");c&&l.shiftKey&&i.toggleDevice(c.dataset.d)}),e.addEventListener("keydown",l=>{l.stopPropagation()});let a=_("div",{},_("div",{class:"form-row"},_("label",{},"\u5148\u982D\u30C7\u30D0\u30A4\u30B9"),e,s,_("button",{class:"btn small",onclick:()=>$i(i,e.value)},"\u73FE\u5728\u5024\u5909\u66F4")),_("div",{class:"note"},"\u30D3\u30C3\u30C8\u30C7\u30D0\u30A4\u30B9\u306F\u300C1=ON\u300D\u3002Shift+\u30AF\u30EA\u30C3\u30AF\u3067ON/OFF\u53CD\u8EE2\uFF08\u73FE\u5728\u5024\u5909\u66F4\uFF09"),n);r=Je("\u30C7\u30D0\u30A4\u30B9/\u30D0\u30C3\u30D5\u30A1\u30E1\u30E2\u30EA\u4E00\u62EC\u30E2\u30CB\u30BF",a,{width:640,x:80,y:120}),o()}function $i(i,t=""){let e=_("input",{value:t,class:"dev-in"}),n=_("input",{value:"0",class:"dev-in",style:{width:"80px"}}),s=_("span",{class:"cur-val"}),r=()=>{if(!document.body.contains(s))return;let l=re(e.value);s.textContent=l?["D","SD","T","C"].includes(l.type)?`\u73FE\u5728\u5024: ${i.online.plc.getWord(l)}${["T","C"].includes(l.type)?"\uFF08\u63A5\u70B9 "+(i.online.plc.getBit(l)?"ON":"OFF")+"\uFF09":""}`:`\u73FE\u5728: ${i.online.plc.getBit(l)?"ON":"OFF"}`:"",requestAnimationFrame(r)},o=l=>()=>{let c=re(e.value);if(!c){Nt("\u30C7\u30D0\u30A4\u30B9\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093","err");return}if(!i.online.conn.tested){Nt("PLC\u3068\u63A5\u7D9A\u3055\u308C\u3066\u3044\u307E\u305B\u3093","err");return}l(c)};[e,n].forEach(l=>l.addEventListener("keydown",c=>c.stopPropagation()));let a=_("div",{},_("div",{class:"form-row"},_("label",{},"\u30C7\u30D0\u30A4\u30B9"),e,s),_("div",{class:"btn-row left"},_("button",{class:"btn",onclick:o(l=>i.setDevice(l.name,1))},"ON"),_("button",{class:"btn",onclick:o(l=>i.setDevice(l.name,0))},"OFF"),_("button",{class:"btn",onclick:o(l=>i.toggleDevice(l.name))},"ON/OFF\u53CD\u8EE2")),_("div",{class:"form-row"},_("label",{},"\u30EF\u30FC\u30C9\u5024"),n,_("button",{class:"btn",onclick:o(l=>{if(!["D","SD","T","C"].includes(l.type)){Nt("\u30EF\u30FC\u30C9\u30C7\u30D0\u30A4\u30B9\uFF08D, T, C\uFF09\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044","warn");return}i.setDevice(l.name,parseInt(n.value,10)||0,!0)})},"\u8A2D\u5B9A")),_("div",{class:"note"},"\u26A0 \u5B9F\u6A5F\u3067\u306E\u73FE\u5728\u5024\u5909\u66F4\u306F\u3001\u8A2D\u5099\u3092\u4E88\u671F\u305B\u305A\u52D5\u304B\u3059\u5371\u967A\u304C\u3042\u308A\u307E\u3059\u3002\u5FC5\u305A\u5468\u56F2\u306E\u5B89\u5168\u3092\u78BA\u8A8D\u3057\u3001\u30C6\u30B9\u30C8\u5F8C\u306F\u5143\u306B\u623B\u3057\u307E\u3057\u3087\u3046\u3002"));Je("\u73FE\u5728\u5024\u5909\u66F4",a,{width:460,x:140,y:160}),r()}function vh(i,t){let e=re(t);if(!e)return[];let n=[],s=kr(i.prog),r=0;return i.prog.rows.forEach((o,a)=>{s.has(a)&&(r=s.get(a)),o.cells.forEach((l,c)=>{if(!l)return;if([l.d,l.a,l.b,l.k,...l.ops||[]].filter(Boolean).map(u=>re(u)?.name).includes(e.name)){let u={NO:"a\u63A5\u70B9",NC:"b\u63A5\u70B9",P:"\u7ACB\u4E0A\u308A",F:"\u7ACB\u4E0B\u308A",CMP:"\u6BD4\u8F03",OUT:"\u30B3\u30A4\u30EB",SET:"SET",RST:"RST",PLS:"PLS",PLF:"PLF",FN:l.name}[l.t];n.push({r:a,c,kind:u,step:r})}})}),n}function xl(i){let t=_("input",{class:"dev-in",placeholder:"\u4F8B: Y21"}),e=_("div",{class:"search-res"}),n=[],s=-1,r=()=>{let a=re(t.value);if(!a){e.textContent="\u30C7\u30D0\u30A4\u30B9\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093";return}if((!n.length||n.dev!==a.name)&&(n=vh(i,a.name),n.dev=a.name,s=-1,i.emit("search:"+a.name)),!n.length){e.textContent=`${a.name} \u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F`;return}s=(s+1)%n.length;let l=n[s];i.cur={r:l.r,c:l.c},i.scrollToCursor(),e.textContent=`${s+1}/${n.length} \u4EF6\u76EE\uFF1A${l.r+1}\u884C\u76EE\uFF08\u30B9\u30C6\u30C3\u30D7${l.step}\uFF09\u306E ${l.kind}`};t.addEventListener("keydown",a=>{a.stopPropagation(),a.key==="Enter"&&r()});let o=_("div",{},_("div",{class:"form-row"},_("label",{},"\u691C\u7D22\u30C7\u30D0\u30A4\u30B9"),t,_("button",{class:"btn primary",onclick:r},"\u6B21\u3092\u691C\u7D22")),e,_("div",{class:"note"},"\u30B3\u30C4\uFF1A\u52D5\u304B\u306A\u3044\u51FA\u529B\u304C\u3042\u308C\u3070\u3001\u307E\u305A\u305D\u306E\u51FA\u529B\u306E\u300C\u30B3\u30A4\u30EB\u300D\u3092\u63A2\u3057\u3001ON\u3059\u308B\u6761\u4EF6\uFF08\u5DE6\u5074\u306E\u63A5\u70B9\uFF09\u3092\u9806\u306B\u30E2\u30CB\u30BF\u3067\u78BA\u8A8D\u3057\u307E\u3059\u3002"));Je("\u30C7\u30D0\u30A4\u30B9\u691C\u7D22",o,{width:440,x:160,y:140}),setTimeout(()=>t.focus(),0)}function yh(i){let t=_("input",{class:"dev-in",placeholder:"\u4F8B: M0"}),e=_("table",{class:"tbl"}),n=()=>{let s=re(t.value);if(!s)return;i.emit("search:"+s.name);let r=vh(i,s.name);e.innerHTML="<tr><th>\u30C7\u30D0\u30A4\u30B9</th><th>\u4F7F\u308F\u308C\u65B9</th><th>\u884C</th><th>\u30B9\u30C6\u30C3\u30D7</th></tr>"+r.map(o=>`<tr data-r="${o.r}" data-c="${o.c}" class="click"><td>${s.name}</td><td>${o.kind}</td><td>${o.r+1}</td><td>${o.step}</td></tr>`).join("")+(r.length?"":"<tr><td colspan=4>\u4F7F\u7528\u7B87\u6240\u306A\u3057</td></tr>")};e.addEventListener("click",s=>{let r=s.target.closest("tr.click");r&&(i.cur={r:+r.dataset.r,c:+r.dataset.c},i.scrollToCursor())}),t.addEventListener("keydown",s=>{s.stopPropagation(),s.key==="Enter"&&n()}),Je("\u30AF\u30ED\u30B9\u30EA\u30D5\u30A1\u30EC\u30F3\u30B9",_("div",{},_("div",{class:"form-row"},_("label",{},"\u30C7\u30D0\u30A4\u30B9"),t,_("button",{class:"btn primary",onclick:n},"\u691C\u7D22")),e),{width:440,x:180,y:150})}function bh(i){let t=[];for(let s=0;s<16;s++)t.push("X"+s.toString(16).toUpperCase());for(let s=0;s<16;s++)t.push("Y"+(32+s).toString(16).toUpperCase());for(let s=0;s<20;s++)t.push("M"+s);for(let s=0;s<10;s++)t.push("T"+s);for(let s=0;s<5;s++)t.push("C"+s);for(let s=0;s<10;s++)t.push("D"+s);let e=new Set;i.prog.rows.forEach(s=>s.cells.forEach(r=>r&&[r.d,r.a,r.b,...r.ops||[]].forEach(o=>{let a=re(o);a&&e.add(a.name)})));for(let s of e)t.includes(s)||t.push(s);let n=_("table",{class:"tbl cmt-tbl"},_("tr",{},_("th",{},"\u30C7\u30D0\u30A4\u30B9"),_("th",{},"\u30B3\u30E1\u30F3\u30C8"),_("th",{},"\u4F7F\u7528")));for(let s of t){let r=_("input",{value:i.prog.comments?.[s]||""});r.addEventListener("keydown",o=>o.stopPropagation()),r.onchange=()=>{i.prog.comments=i.prog.comments||{},r.value?i.prog.comments[s]=r.value:delete i.prog.comments[s],i.save(),i.emit("comment")},n.appendChild(_("tr",{},_("td",{class:"dn"},s),_("td",{},r),_("td",{},e.has(s)?"\u25CF":"")))}Je("\u30C7\u30D0\u30A4\u30B9\u30B3\u30E1\u30F3\u30C8",_("div",{class:"scroll-400"},_("p",{class:"note"},"\u30B3\u30E1\u30F3\u30C8\u306F\u300C\u5F8C\u304B\u3089\u898B\u305F\u4EBA\u304C\u5206\u304B\u308B\u300D\u305F\u3081\u306E\u6700\u91CD\u8981\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8\u3067\u3059\u3002"),n),{width:460,x:100,y:90})}var Sh=84,Ve=58,sn=54,pn=6,Bs=class{constructor(t,e={}){this.opts=e,this.saveKey=e.saveKey||"editor.free",this.prog=al.get(this.saveKey,null)||Os(16),(!this.prog.comments||!Object.keys(this.prog.comments).length)&&(this.prog.comments={...Gn,...this.prog.comments||{}}),this.cur={r:0,c:0},this.CW=Sh,this.mode="write",this.showComments=!0,this.undo=[],this.redo=[],this.errors=[],this.marks=new Set,this.events=new Set,this.listeners=[],this.machine=new li,this.wiring=new qi(this.machine),this.online=new Hr(e.onlineInit),this.build(t),this.loop=this.loop.bind(this),this.last=performance.now(),this.acc=0,this.raf=requestAnimationFrame(this.loop)}destroy(){cancelAnimationFrame(this.raf),this.destroyed=!0,document.querySelectorAll(".win, .modal-bg").forEach(t=>t.remove()),window.removeEventListener("resize",this._onResize)}emit(t){this.events.add(t),this.listeners.forEach(e=>e(t))}build(t){let e=_("div",{class:"ed-root"});this.root=e,t.appendChild(e),e.appendChild(this.buildMenu()),e.appendChild(this.buildToolbar());let n=_("div",{class:"ed-main"});e.appendChild(n),this.lessonPane=_("div",{class:"ed-lesson hidden"}),n.appendChild(this.lessonPane);let s=_("div",{class:"ed-side"}),r=_("div",{class:"ed-center"});this.tabTitle=_("div",{class:"ed-tab"});let o=_("button",{class:"pane-tg",title:"\u30EC\u30C3\u30B9\u30F3\u6B04\u306E\u8868\u793A/\u975E\u8868\u793A"},"\u25E7 \u30EC\u30C3\u30B9\u30F3"),a=_("button",{class:"pane-tg",title:"\u88C5\u7F6E\u30FBPLC\u6B04\u306E\u8868\u793A/\u975E\u8868\u793A"},"\u88C5\u7F6E\u30FBPLC \u25E8");o.onclick=()=>{this.lessonPane.classList.toggle("collapsed")},a.onclick=()=>{s.classList.toggle("collapsed")},r.appendChild(_("div",{class:"ed-tabs"},o,this.tabTitle,_("span",{style:{flex:1}}),a)),this.wrap=_("div",{class:"ed-canvas-wrap",tabIndex:0}),this.canvas=_("canvas",{class:"ed-canvas"}),this.wrap.appendChild(this.canvas),r.appendChild(this.wrap),n.appendChild(r),n.appendChild(s),this.plcView=new Xr(s,this),this.machineView=new Gr(s,this.machine,this.wiring,()=>this.lastInputs||{}),this.status=_("div",{class:"ed-status"}),e.appendChild(this.status),this.wrap.addEventListener("keydown",l=>this.onKey(l)),this.canvas.addEventListener("mousedown",l=>this.onMouse(l)),this.canvas.addEventListener("dblclick",l=>this.onDbl(l)),this._onResize=()=>this.machineView.resize(),window.addEventListener("resize",this._onResize),setTimeout(()=>this.wrap.focus(),50)}buildMenu(){let t=[["\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8",[["\u65B0\u898F\u4F5C\u6210",()=>this.newProject()],["\u30D5\u30A1\u30A4\u30EB\u306B\u4FDD\u5B58\uFF08\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8\uFF09",()=>this.exportFile()],["\u30D5\u30A1\u30A4\u30EB\u304B\u3089\u958B\u304F\uFF08\u30A4\u30F3\u30DD\u30FC\u30C8\uFF09",()=>this.importFile()]]],["\u7DE8\u96C6",[["\u5143\u306B\u623B\u3059  Ctrl+Z",()=>this.doUndo()],["\u3084\u308A\u76F4\u3057  Ctrl+Y",()=>this.doRedo()],["\u884C\u633F\u5165  Shift+Insert",()=>this.insertRow()],["\u884C\u524A\u9664  Shift+Delete",()=>this.deleteRow()],["\u66F8\u8FBC\u30E2\u30FC\u30C9  F2",()=>this.setMode("write")],["\u8AAD\u51FA\u30E2\u30FC\u30C9  Shift+F2",()=>this.setMode("read")]]],["\u691C\u7D22",[["\u30C7\u30D0\u30A4\u30B9\u691C\u7D22  Ctrl+F",()=>xl(this)],["\u30AF\u30ED\u30B9\u30EA\u30D5\u30A1\u30EC\u30F3\u30B9",()=>yh(this)]]],["\u5909\u63DB",[["\u5909\u63DB  F4",()=>this.convert()],["\u5909\u63DB\uFF0BRUN\u4E2D\u66F8\u8FBC  Shift+Alt+F4",()=>gl(this)]]],["\u8868\u793A",[["\u30B3\u30E1\u30F3\u30C8\u8868\u793A \u5207\u66FF  Ctrl+F5",()=>{this.showComments=!this.showComments}],["\u30C7\u30D0\u30A4\u30B9\u30B3\u30E1\u30F3\u30C8\u7DE8\u96C6",()=>bh(this)]]],["\u30AA\u30F3\u30E9\u30A4\u30F3",[["\u63A5\u7D9A\u5148\u6307\u5B9A",()=>dl(this)],["PLC\u66F8\u8FBC",()=>pl(this)],["PLC\u8AAD\u51FA",()=>ml(this)],["PLC\u3068\u306E\u7167\u5408",()=>Wr(this)],["\u30EA\u30E2\u30FC\u30C8\u64CD\u4F5C\uFF08RUN/STOP\uFF09",()=>xh(this)],["\u30E2\u30CB\u30BF\u958B\u59CB  F3",()=>this.startMonitor()],["\u30E2\u30CB\u30BF\u505C\u6B62  Ctrl+F3",()=>this.setMode("write")]]],["\u30C7\u30D0\u30C3\u30B0",[["\u30C7\u30D0\u30A4\u30B9\u4E00\u62EC\u30E2\u30CB\u30BF",()=>_l(this)],["\u73FE\u5728\u5024\u5909\u66F4",()=>$i(this)]]]],e=_("div",{class:"ed-menubar"});for(let[s,r]of t){let o=_("div",{class:"dd"});for(let[l,c]of r)o.appendChild(_("div",{class:"dd-item",onclick:()=>{n(),c()}},l));let a=_("div",{class:"menu"},_("span",{},s),o);a.addEventListener("click",l=>{if(l.target.closest(".dd"))return;let c=a.classList.contains("open");n(),c||a.classList.add("open")}),a.addEventListener("mouseenter",()=>{e.querySelector(".menu.open")&&(n(),a.classList.add("open"))}),e.appendChild(a)}let n=()=>e.querySelectorAll(".menu.open").forEach(s=>s.classList.remove("open"));return document.addEventListener("click",s=>{e.contains(s.target)||n()}),e}buildToolbar(){let t=_("div",{class:"ed-toolbar"}),e=(n,s,r,o,a="")=>{let l=_("button",{class:"tb "+a,title:`${r}  [${s}]`},_("span",{class:"sym",html:n}),_("span",{class:"key"},s));return l.onclick=()=>{o(),this.wrap.focus()},l};return t.append(e("<b>\u270E</b>","F2","\u66F8\u8FBC\u30E2\u30FC\u30C9",()=>this.setMode("write"),"mode-w"),e("<b>\u{1F441}</b>","F3","\u30E2\u30CB\u30BF\u958B\u59CB",()=>this.startMonitor(),"mode-m"),e("<b>\u21C4</b>","F4","\u5909\u63DB",()=>this.convert(),"conv"),_("span",{class:"tb-sep"}),e("\u2524&nbsp;\u251C","F5","a\u63A5\u70B9",()=>this.openInput("LD")),e("\u2524&nbsp;\u251C<sub>OR</sub>","sF5","\u4E26\u5217a\u63A5\u70B9",()=>this.openInput("OR")),e("\u2524/\u251C","F6","b\u63A5\u70B9",()=>this.openInput("LDI")),e("\u2524/\u251C<sub>OR</sub>","sF6","\u4E26\u5217b\u63A5\u70B9",()=>this.openInput("ORI")),e("\u2524\u2191\u251C","sF7","\u7ACB\u4E0A\u308A\u30D1\u30EB\u30B9",()=>this.openInput("LDP")),e("\u2500( )","F7","\u30B3\u30A4\u30EB",()=>this.openInput("OUT")),e("\u2500[ ]","F8","\u5FDC\u7528\u547D\u4EE4",()=>this.openInput("SET")),_("span",{class:"tb-sep"}),e("\u2500\u2500","F9","\u6A2A\u7DDA\u5165\u529B",()=>this.placeH()),e("\u2502","sF9","\u7E26\u7DDA\u5165\u529B",()=>this.toggleV(!0)),e("<s>\u2500\u2500</s>","cF9","\u6A2A\u7DDA\u524A\u9664",()=>this.delH()),e("<s>\u2502</s>","cF10","\u7E26\u7DDA\u524A\u9664",()=>this.toggleV(!1)),_("span",{class:"tb-sep"}),e("\u2699","","\u63A5\u7D9A\u5148\u6307\u5B9A",()=>dl(this)),e("\u2913PLC","","PLC\u66F8\u8FBC",()=>pl(this)),e("\u2912PLC","","PLC\u8AAD\u51FA",()=>ml(this)),e("\u2261","","PLC\u3068\u306E\u7167\u5408",()=>Wr(this)),e("\u25A6","","\u30C7\u30D0\u30A4\u30B9\u4E00\u62EC\u30E2\u30CB\u30BF",()=>_l(this)),e("\u2710","","\u73FE\u5728\u5024\u5909\u66F4",()=>$i(this))),t}snapshot(){this.undo.push(JSON.stringify(this.prog)),this.undo.length>100&&this.undo.shift(),this.redo=[]}doUndo(){this.undo.length&&(this.redo.push(JSON.stringify(this.prog)),this.prog=JSON.parse(this.undo.pop()),this.save())}doRedo(){this.redo.length&&(this.undo.push(JSON.stringify(this.prog)),this.prog=JSON.parse(this.redo.pop()),this.save())}save(){al.set(this.saveKey,this.prog)}loadProgram(t,{keepUndo:e=!1}={}){e||(this.undo=[],this.redo=[]),this.prog=Ii(t),this.prog.comments||(this.prog.comments={}),this.errors=[],this.marks.clear(),this.cur={r:0,c:0},this.save()}ensureRows(t){for(;this.prog.rows.length<t;)this.prog.rows.push(zn())}dirty(t){this.prog.rows[t]&&(this.prog.rows[t].dirty=!0),this.errors=[],this.marks.clear()}hasDirty(){return this.prog.rows.some(t=>t.dirty)}setMode(t){this.mode=t,t!=="monitor"&&(this.monitorOn=!1)}requireWrite(){return this.mode!=="write"?(Nt(this.mode==="monitor"?"\u30E2\u30CB\u30BF\u4E2D\u306F\u7DE8\u96C6\u3067\u304D\u307E\u305B\u3093\u3002<b>F2</b>\u3067\u66F8\u8FBC\u30E2\u30FC\u30C9\u306B\u623B\u3057\u3066\u304F\u3060\u3055\u3044":"\u8AAD\u51FA\u30E2\u30FC\u30C9\u3067\u3059\u3002<b>F2</b>\u3067\u66F8\u8FBC\u30E2\u30FC\u30C9\u306B\u3057\u3066\u304F\u3060\u3055\u3044","warn"),!1):!0}openInput(t,e=""){if(!this.requireWrite())return;document.querySelectorAll(".in-box").forEach(M=>M.remove());let{r:n,c:s}=this.cur,r=this.canvas.getBoundingClientRect(),o=r.left+sn+s*this.CW-this.wrap.scrollLeft*0+0,a=r.top+pn+(n+1)*Ve,l=_("select",{class:"in-sym"},...[["LD","\u2524 \u251C  a\u63A5\u70B9"],["LDI","\u2524/\u251C  b\u63A5\u70B9"],["OR","\u2524 \u251C  \u4E26\u5217a"],["ORI","\u2524/\u251C  \u4E26\u5217b"],["LDP","\u2524\u2191\u251C \u7ACB\u4E0A\u308A"],["LDF","\u2524\u2193\u251C \u7ACB\u4E0B\u308A"],["OUT","( )  \u30B3\u30A4\u30EB"],["SET","[ ]  \u5FDC\u7528\u547D\u4EE4"]].map(([M,E])=>_("option",{value:M,selected:M===t||t==="RST"&&M==="SET"},E))),c=_("input",{class:"in-text",value:e,spellcheck:!1,autocomplete:"off"}),h=_("div",{class:"in-msg"}),u=_("div",{class:"in-help hidden"},_("table",{},...fh.map(([M,E])=>_("tr",{},_("td",{},M),_("td",{},E))))),d=_("button",{class:"btn primary small"},"OK"),f=_("button",{class:"btn small"},"\u30AD\u30E3\u30F3\u30BB\u30EB"),p=_("button",{class:"btn small"},"?"),v=_("div",{class:"in-box"},_("div",{class:"in-title"},"\u56DE\u8DEF\u5165\u529B"),_("div",{class:"in-row"},l,c,d,f,p),h,u);document.body.appendChild(v),v.style.left=Math.min(window.innerWidth-480,Math.max(4,o))+"px",v.style.top=Math.min(window.innerHeight-120,a+4)+"px";let g=()=>{v.remove(),this.wrap.focus()},m=()=>{let M=l.value;M==="SET"&&!/^\s*(SET|RST|PLS|PLF|MOV|INC|DEC|\+|-|ADD|SUB|ZRST)/i.test(c.value)&&(M="SET");let E=Vr(c.value,M);if(!E.ok){h.textContent=E.err,c.focus();return}g(),this.place(E)};d.onclick=m,f.onclick=g,p.onclick=()=>u.classList.toggle("hidden"),c.addEventListener("keydown",M=>{M.key==="Enter"&&(M.preventDefault(),m()),M.key==="Escape"&&(M.preventDefault(),g()),M.stopPropagation()}),c.focus(),c.setSelectionRange(c.value.length,c.value.length)}place(t){if(!this.requireWrite())return;let{r:e,c:n}=this.cur;this.ensureRows(e+3);let s=this.prog.rows;if(t.place==="out"){this.snapshot();let r=s[e],o=r.cells.every(a=>!a);r.cells[11]=t.cell;for(let a=Math.min(n,11);a<11;a++)r.cells[a]||(r.cells[a]={t:"H"});o&&n>0&&e>0&&s[e-1].cells[n-1]&&s[e-1].cells[11]&&(s[e-1].v[n]=!0),this.dirty(e),e>0&&this.dirty(e-1),this.cur={r:e+1,c:0}}else{if(n===11){Nt("\u53F3\u7AEF\u306F\u51FA\u529B\uFF08\u30B3\u30A4\u30EB\uFF09\u5C02\u7528\u306E\u5217\u3067\u3059\u3002\u63A5\u70B9\u306F\u305D\u306E\u5DE6\u306B\u7F6E\u3044\u3066\u304F\u3060\u3055\u3044","warn");return}this.snapshot(),s[e].cells[n]=t.cell,t.place==="parallel"&&e>0&&(s[e-1].v[n+1]=!0,n>0&&(s[e-1].v[n]=!0),this.dirty(e-1)),this.dirty(e),this.cur={r:e,c:Math.min(11,n+1)}}this.ensureRows(this.cur.r+3),this.save()}placeH(){if(!this.requireWrite())return;let{r:t,c:e}=this.cur;if(e===11){Nt("\u53F3\u7AEF\u306E\u5217\u306B\u306F\u6A2A\u7DDA\u3092\u7F6E\u3051\u307E\u305B\u3093","warn");return}this.snapshot(),this.ensureRows(t+2),this.prog.rows[t].cells[e]={t:"H"},this.dirty(t),this.cur.c=Math.min(11,e+1),this.save()}delH(){if(!this.requireWrite())return;let t=this.prog.rows[this.cur.r]?.cells[this.cur.c];t&&t.t==="H"&&(this.snapshot(),this.prog.rows[this.cur.r].cells[this.cur.c]=null,this.dirty(this.cur.r),this.save())}toggleV(t){if(!this.requireWrite())return;let{r:e,c:n}=this.cur;if(n===0){Nt("\u5DE6\u7AEF\uFF08\u6BCD\u7DDA\uFF09\u306B\u306F\u7E26\u7DDA\u306F\u4E0D\u8981\u3067\u3059\u3002\u7E26\u7DDA\u306F\u30AB\u30FC\u30BD\u30EB\u306E<b>\u5DE6\u5074</b>\u306B\u3001\u4E0B\u306E\u884C\u306B\u5411\u304B\u3063\u3066\u5F15\u304B\u308C\u307E\u3059","warn");return}this.snapshot(),this.ensureRows(e+2),this.prog.rows[e].v[n]=t,this.dirty(e),this.dirty(e+1),this.save()}deleteCell(){if(!this.requireWrite())return;let t=this.prog.rows[this.cur.r];!t||!t.cells[this.cur.c]||(this.snapshot(),t.cells[this.cur.c]=null,this.dirty(this.cur.r),this.save())}insertRow(){if(!this.requireWrite())return;this.snapshot();let t=this.cur.r,e=zn();t>0&&(e.v=this.prog.rows[t-1].v.slice()),this.prog.rows.splice(t,0,e),e.dirty=!0,this.save()}deleteRow(){this.requireWrite()&&(this.snapshot(),this.prog.rows.splice(this.cur.r,1),this.ensureRows(this.cur.r+3),this.prog.rows[this.cur.r]&&(this.prog.rows[this.cur.r].dirty=!0),this.save())}convert(t=!1){let e=Us(this.prog),n=e.filter(l=>!l.warn);if(this.errors=e,n.length){let l=n[0];return this.cur={r:l.r,c:l.c},this.scrollToCursor(),t||Nt(`\u5909\u63DB\u30A8\u30E9\u30FC\uFF08${n.length}\u4EF6\uFF09\uFF1A${l.r+1}\u884C\u76EE ${l.msg}`,"err",5e3),!1}let s=this.prog.rows,r=[],o=Vn(s);for(let{s:l,e:c}of o)for(let h=l;h<=c;h++)s[h].dirty=!1,r.push(s[h]);let a=this.cur.r;this.prog.rows=r;for(let l=0;l<4;l++)this.prog.rows.push(zn());if(this.cur={r:Math.min(a,r.length),c:0},this.emit("convert"),!t){let l=e.filter(c=>c.warn);Nt(`\u5909\u63DB\u5B8C\u4E86\uFF08${ai(this.prog)}\u30B9\u30C6\u30C3\u30D7\uFF09`+(l.length?`<br>\u26A0 ${l[0].msg}`:""),l.length?"warn":"ok")}return this.save(),!0}startMonitor(){let t=this.online;if(!t.conn.tested){Nt("PLC\u3068\u63A5\u7D9A\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002<b>\u30AA\u30F3\u30E9\u30A4\u30F3 \u2192 \u63A5\u7D9A\u5148\u6307\u5B9A</b>\u3067\u901A\u4FE1\u30C6\u30B9\u30C8\u3092\u884C\u3063\u3066\u304F\u3060\u3055\u3044","err",5e3);return}if(!t.connectedNow()){Nt("PLC\u3068\u306E\u901A\u4FE1\u304C\u3067\u304D\u307E\u305B\u3093\u3002\u30B1\u30FC\u30D6\u30EB\u63A5\u7D9A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044","err");return}if(this.hasDirty()){Nt("\u672A\u5909\u63DB\u306E\u56DE\u8DEF\u304C\u3042\u308A\u307E\u3059\u3002<b>F4</b>\u3067\u5909\u63DB\u3057\u3066\u304F\u3060\u3055\u3044","warn");return}if(!t.plcProgram||!zr(t.plcProgram,this.prog)){yn("\u30E2\u30CB\u30BF","PLC\u306E\u30D7\u30ED\u30B0\u30E9\u30E0\u3068\u30A8\u30C7\u30A3\u30BF\u306E\u30D7\u30ED\u30B0\u30E9\u30E0\u304C\u4E00\u81F4\u3057\u307E\u305B\u3093\u3002<br>\u3053\u306E\u307E\u307E\u3067\u306F\u30E2\u30CB\u30BF\u3067\u304D\u307E\u305B\u3093\u3002<br><br>\u30FB\u73FE\u5834\u306EPLC\u304C\u6700\u65B0\u306A\u3089 <b>PLC\u8AAD\u51FA</b><br>\u30FB\u30A8\u30C7\u30A3\u30BF\u304C\u6700\u65B0\u306A\u3089 <b>PLC\u66F8\u8FBC</b><br>\u3092\u884C\u3063\u3066\u304F\u3060\u3055\u3044\u3002<br>\uFF08\u9055\u3044\u306F <b>PLC\u3068\u306E\u7167\u5408</b> \u3067\u78BA\u8A8D\u3067\u304D\u307E\u3059\uFF09",["\u7167\u5408\u3059\u308B","\u9589\u3058\u308B"]).then(e=>{e===0&&Wr(this)});return}this.mode="monitor",this.monitorOn=!0,this.emit("monitor"),Nt('\u30E2\u30CB\u30BF\u958B\u59CB\uFF1A\u5C0E\u901A\u3057\u3066\u3044\u308B\u63A5\u70B9\u30FBON\u3057\u3066\u3044\u308B\u30B3\u30A4\u30EB\u304C<b style="color:#36f">\u9752</b>\u3067\u8868\u793A\u3055\u308C\u307E\u3059',"ok")}cellAt(t){let e=this.canvas.getBoundingClientRect(),n=t.clientX-e.left,s=t.clientY-e.top,r=Math.floor((n-sn)/this.CW),o=Math.floor((s-pn)/Ve);return{r:Math.max(0,o),c:Math.max(0,Math.min(11,r))}}onMouse(t){let e=this.cellAt(t);this.cur=e,this.ensureRows(e.r+3),this.wrap.focus()}onDbl(t){let e=this.cellAt(t),n=this.prog.rows[e.r]?.cells[e.c];if(this.mode==="monitor"){let s=n&&(n.d||(n.t==="CMP"?n.a:n.ops&&n.ops[n.ops.length-1]));if(!s)return;let r=re(s);t.shiftKey&&r&&n.d&&!["T","C"].includes(r.type)&&!(n.t==="OUT"&&(r.type==="T"||r.type==="C"))?this.toggleDevice(r.name):$i(this,s);return}if(n&&n.t!=="H"){let s=n.t==="NC"?"LDI":n.t==="OUT"?"OUT":Ns(n)?"SET":"LD";this.openInput(s,hl(n))}else this.openInput("LD")}toggleDevice(t){let n=this.online.plc.getBit(t)?0:1;this.setDevice(t,n)}setDevice(t,e,n=!1){let s=this.online.plc,r=re(t);r&&(n?s.setWord(r,e):s.setBit(r,e),this.emit("curChange:"+r.name),r.type==="X"&&this.lastInputs&&r.name in this.lastInputs?Nt(`${r.name} \u3092${e?"ON":"OFF"}\u3057\u307E\u3057\u305F\u304C\u3001X\u306F\u5165\u529B\u30E6\u30CB\u30C3\u30C8\u304B\u3089\u6BCE\u30B9\u30AD\u30E3\u30F3\u53D6\u308A\u8FBC\u307E\u308C\u308B\u305F\u3081\u3001\u3059\u3050\u5B9F\u969B\u306E\u5165\u529B\u72B6\u614B\u306B\u623B\u308A\u307E\u3059\uFF08\u5B9F\u6A5F\u3068\u540C\u3058\uFF09\u3002<br>\u5165\u529B\u306F\u64CD\u4F5C\u30D1\u30CD\u30EB\u3084\u30BB\u30F3\u30B5\u3067\u5909\u5316\u3055\u305B\u307E\u3057\u3087\u3046\u3002`,"warn",6e3):r.type==="Y"&&this.online.running()&&Nt(`${r.name} \u3092\u5909\u66F4\u3057\u307E\u3057\u305F\u3002\u305F\u3060\u3057\u30E9\u30C0\u30FC\u3067 ${r.name} \u306E\u30B3\u30A4\u30EB\u304C\u52D5\u3044\u3066\u3044\u308B\u3068\u6B21\u306E\u30B9\u30AD\u30E3\u30F3\u3067\u4E0A\u66F8\u304D\u3055\u308C\u307E\u3059\u3002<br>\u26A0 \u5B9F\u6A5F\u3067\u306F\u51FA\u529B\u306E\u5F37\u5236\u5909\u66F4\u3067\u8A2D\u5099\u304C\u7A81\u7136\u52D5\u304F\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u5468\u56F2\u306E\u5B89\u5168\u3092\u5FC5\u305A\u78BA\u8A8D\uFF01`,"warn",6e3))}onKey(t){let e=t.key,n=t.ctrlKey||t.metaKey;if((/^F\d+$/.test(e)||n&&["z","y","f"].includes(e.toLowerCase()))&&t.preventDefault(),e==="F2"){t.shiftKey?this.setMode("read"):this.setMode("write");return}if(e==="F3"){n?this.setMode("write"):this.startMonitor();return}if(e==="F4"){t.shiftKey&&t.altKey?gl(this):this.convert();return}if(e==="F5"){n?this.showComments=!this.showComments:this.openInput(t.shiftKey?"OR":"LD");return}if(e==="F6"){this.openInput(t.shiftKey?"ORI":"LDI");return}if(e==="F7"){this.openInput(t.shiftKey?"LDP":"OUT");return}if(e==="F8"){this.openInput(t.shiftKey?"LDF":"SET");return}if(e==="F9"){n?this.delH():t.shiftKey?this.toggleV(!0):this.placeH();return}if(e==="F10"){n&&this.toggleV(!1);return}if(n&&e.toLowerCase()==="z"){this.doUndo();return}if(n&&e.toLowerCase()==="y"){this.doRedo();return}if(n&&e.toLowerCase()==="f"){xl(this);return}let r={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[e];if(r){t.preventDefault(),this.cur.r=Math.max(0,this.cur.r+r[0]),this.cur.c=Math.max(0,Math.min(11,this.cur.c+r[1])),this.ensureRows(this.cur.r+3),this.scrollToCursor();return}if(e==="Home"){this.cur.c=0,t.preventDefault();return}if(e==="End"){this.cur.c=11,t.preventDefault();return}if(e==="Insert"&&t.shiftKey){this.insertRow();return}if(e==="Delete"&&t.shiftKey){this.deleteRow();return}if(e==="Delete"){this.deleteCell();return}if(e==="Enter"){t.preventDefault();let o=this.prog.rows[this.cur.r]?.cells[this.cur.c];if(this.mode==="monitor"){o&&o.d&&$i(this,o.d);return}this.openInput(o&&Ns(o)?o.t==="OUT"?"OUT":"SET":"LD",o&&o.t!=="H"?hl(o):"");return}!n&&!t.altKey&&e.length===1&&/[a-zA-Z0-9=<>+\-]/.test(e)&&this.mode==="write"&&(t.preventDefault(),this.openInput(this.cur.c===11?"OUT":"LD",e))}scrollToCursor(){let t=pn+this.cur.r*Ve,e=this.wrap;t<e.scrollTop?e.scrollTop=t-10:t+Ve>e.scrollTop+e.clientHeight&&(e.scrollTop=t+Ve-e.clientHeight+10);let n=sn+this.cur.c*this.CW;n<e.scrollLeft?e.scrollLeft=n-10:n+this.CW>e.scrollLeft+e.clientWidth&&(e.scrollLeft=n+this.CW-e.clientWidth+10)}async newProject(){if(await yn("\u65B0\u898F\u4F5C\u6210","\u7DE8\u96C6\u4E2D\u306E\u30D7\u30ED\u30B0\u30E9\u30E0\u3092\u6D88\u53BB\u3057\u3066\u65B0\u898F\u4F5C\u6210\u3057\u307E\u3059\u304B\uFF1F")!==0)return;this.snapshot();let e=Os(16);e.comments={...Gn},this.loadProgram(e,{keepUndo:!0})}exportFile(){let t=new Blob([JSON.stringify({format:"plctrain-ladder",version:1,program:this.prog},null,1)],{type:"application/json"}),e=_("a",{href:URL.createObjectURL(t),download:"ladder_"+new Date().toISOString().slice(0,10)+".json"});document.body.appendChild(e),e.click(),e.remove()}importFile(){let t=_("input",{type:"file",accept:".json"});t.onchange=async()=>{try{let e=JSON.parse(await t.files[0].text());if(!e.program||!e.program.rows)throw new Error("\u5F62\u5F0F\u304C\u9055\u3044\u307E\u3059");this.snapshot(),this.loadProgram(e.program,{keepUndo:!0}),Nt("\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F","ok")}catch(e){Nt("\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F: "+e.message,"err")}},t.click()}loop(t){if(this.destroyed)return;let e=Math.min(100,t-this.last);this.last=t,this.acc+=e;let n=this.online,s=10;for(;this.acc>=s;){this.acc-=s;let r=this.wiring.inputs();this.lastInputs=r;for(let a in r)n.plc.setBit(a,r[a]);n.running()&&n.plc.scan(s);let o=this.wiring.actuators(a=>n.running()?!!n.plc.getBit(a):!1);if(this.machine.step(s,o),n.running())for(let a of["Y20","Y21","Y22","Y23","Y24","Y25"])n.plc.getBit(a)&&this.emit("on:"+a)}this.draw(),this.machineView.draw(),this.plcView.update(),this.updateStatus(),this.raf=requestAnimationFrame(this.loop)}updateStatus(){let t=this.online,e={write:"\u66F8\u8FBC\u30E2\u30FC\u30C9",read:"\u8AAD\u51FA\u30E2\u30FC\u30C9",monitor:"\u30E2\u30CB\u30BF\u4E2D"}[this.mode],n=t.conn.tested?t.conn.iface==="USB"?"\u63A5\u7D9A\u5148: USB":`\u63A5\u7D9A\u5148: Ethernet ${t.conn.plcIp}`:"\u63A5\u7D9A\u5148: \u672A\u8A2D\u5B9A",s=t.plcProgram?t.running()?"PLC: RUN":"PLC: STOP":"PLC: \u30D7\u30ED\u30B0\u30E9\u30E0\u306A\u3057",r=`<span class="st-mode m-${this.mode}">${e}</span><span>${n}</span><span>${s}</span><span>${this.hasDirty()?'<b class="warn">\u672A\u5909\u63DB\u3042\u308A</b>':"\u5909\u63DB\u6E08"}</span><span>${ai(this.prog)} \u30B9\u30C6\u30C3\u30D7</span><span>\u30B9\u30AD\u30E3\u30F3\u30BF\u30A4\u30E0 ${t.running()?(t.plc.scanTimeMs+9.5).toFixed(1)+"ms":"-"}</span><span>\u30AB\u30FC\u30BD\u30EB ${this.cur.r+1}\u884C ${this.cur.c+1}\u5217</span>`;r!==this._st&&(this.status.innerHTML=r,this._st=r);let o=`MAIN [PRG] ${e}${this.hasDirty()?" *":""}`;o!==this.tabTitle.textContent&&(this.tabTitle.textContent=o)}draw(){let t=this.wrap.clientWidth-sn-14;this.CW=Math.max(48,Math.min(Sh,Math.floor(t/12)));let e=this.prog.rows,n=e.length+1,s=sn+12*this.CW+12,r=pn+n*Ve+20,o=window.devicePixelRatio||1;(this.canvas.width!==s*o||this.canvas.height!==r*o)&&(this.canvas.width=s*o,this.canvas.height=r*o,this.canvas.style.width=s+"px",this.canvas.style.height=r+"px");let a=this.canvas.getContext("2d");a.setTransform(o,0,0,o,0,0),a.fillStyle="#fff",a.fillRect(0,0,s,r);let l=this.mode==="monitor",c=this.online.plc,h="#1e5bff",u=this.prog.comments||{},d=kr(this.prog),f=new Map(this.errors.map(w=>[w.r*12+w.c,w])),p=w=>sn+w*this.CW,v=w=>pn+w*Ve+26;for(let w=0;w<e.length;w++){let x=pn+w*Ve;e[w].dirty&&(a.fillStyle="#d9d9d9",a.fillRect(sn,x,12*this.CW,Ve)),this.marks.has(w)&&(a.fillStyle="rgba(200,60,220,.18)",a.fillRect(sn,x,12*this.CW,Ve)),d.has(w)&&(a.fillStyle="#555",a.font="12px monospace",a.textAlign="right",a.fillText(String(d.get(w)),sn-8,v(w)+4))}a.strokeStyle="#000",a.lineWidth=2,a.beginPath(),a.moveTo(sn,pn),a.lineTo(sn,pn+n*Ve),a.stroke(),a.beginPath(),a.moveTo(p(12),pn),a.lineTo(p(12),pn+e.length*Ve),a.stroke(),a.lineWidth=1.5;let g=(w,x,b,N="#000")=>{a.fillStyle=N,a.font='12px "Consolas", monospace',a.textAlign="center",a.fillText(w,x,b)},m=(w,x,b)=>{if(!this.showComments||!w)return;let N=u[w];if(!N)return;a.fillStyle="#0a7a3a",a.font="10px sans-serif",a.textAlign="center";let C=Math.max(5,Math.floor(this.CW/10.5));a.fillText(N.slice(0,C),x,b),N.length>C&&a.fillText(N.slice(C,C*2),x,b+11)},M=w=>{let x=re(w);return x?String(c.getWord(x)):""};for(let w=0;w<e.length;w++){let x=e[w],b=v(w);for(let N=0;N<12;N++){let C=x.cells[N],O=p(N);if(x.v[N]&&N>0&&(a.strokeStyle="#000",a.beginPath(),a.moveTo(O,b),a.lineTo(O,v(w+1)),a.stroke()),!C)continue;a.strokeStyle="#000";let F=(G,W)=>{a.beginPath(),a.moveTo(G,b),a.lineTo(W,b),a.stroke()},k=O+this.CW/2;switch(C.t){case"H":F(O,O+this.CW);break;case"NO":case"NC":case"P":case"F":{let G=O+this.CW*.38,W=O+this.CW*.62,H=l&&(C.t==="NC"?!c.getBit(C.d):!!c.getBit(C.d));if(H&&(a.fillStyle=h,a.fillRect(G,b-9,W-G,18)),F(O,G),F(W,O+this.CW),a.lineWidth=2,a.beginPath(),a.moveTo(G,b-10),a.lineTo(G,b+10),a.moveTo(W,b-10),a.lineTo(W,b+10),a.stroke(),a.lineWidth=1.5,C.t==="NC"&&(a.beginPath(),a.moveTo(G-2,b+10),a.lineTo(W+2,b-10),a.stroke()),C.t==="P"||C.t==="F"){a.strokeStyle=H?"#fff":"#000",a.beginPath();let tt=C.t==="P";a.moveTo(k,b+7),a.lineTo(k,b-7),tt?(a.moveTo(k-4,b-3),a.lineTo(k,b-7),a.lineTo(k+4,b-3)):(a.moveTo(k-4,b+3),a.lineTo(k,b+7),a.lineTo(k+4,b+3)),a.stroke(),a.strokeStyle="#000"}g(C.d,k,b-14),l&&/^[TC]\d/.test(C.d)?g(M(C.d),k,b+22,"#a40"):m(C.d,k,b+22);break}case"CMP":{let G=l&&c.evalContact(C,!0,-1);a.fillStyle=G?h:"#fff",a.fillRect(O+3,b-9,this.CW-6,18),a.strokeRect(O+3,b-9,this.CW-6,18),a.fillStyle=G?"#fff":"#000",a.font="11px monospace",a.textAlign="center",a.fillText(`${C.op} ${C.a} ${C.b}`,k,b+4),l?g(`${M(C.a)} : ${re(C.b)?M(C.b):C.b}`,k,b+22,"#a40"):m(C.a,k,b+22);break}case"OUT":{let G=l&&!!c.getBit(C.d)||l&&/^[TC]/.test(C.d)&&this.coilOn(C.d);F(O,k-12),F(k+12,O+this.CW),G&&(a.fillStyle=h,a.beginPath(),a.ellipse(k,b,11,10,0,0,7),a.fill()),a.lineWidth=2,a.beginPath(),a.arc(k+6,b,12,Math.PI*.75,Math.PI*1.25),a.stroke(),a.beginPath(),a.arc(k-6,b,12,-Math.PI*.25,Math.PI*.25),a.stroke(),a.lineWidth=1.5,g(C.d+(C.k?" "+C.k:""),k,b-14),l&&C.k?g(M(C.d),k,b+22,"#a40"):m(C.d,k,b+22);break}default:{let G=C.t==="FN"?`${C.name} ${C.ops.join(" ")}`:`${C.t} ${C.d}`;a.font="12px monospace";let W=Math.max(this.CW-10,a.measureText(G).width+18),H=O+this.CW-2,tt=H-W;a.fillStyle=x.dirty?"#d9d9d9":"#fff",a.fillRect(tt-2,b-12,W+4,24),F(tt-2,tt+1),l&&C.t==="SET"&&c.getBit(C.d)&&(a.fillStyle="rgba(30,91,255,.18)",a.fillRect(tt,b-10,W,20)),a.lineWidth=2,a.beginPath(),a.moveTo(tt+5,b-10),a.lineTo(tt,b-10),a.lineTo(tt,b+10),a.lineTo(tt+5,b+10),a.moveTo(H-5,b-10),a.lineTo(H,b-10),a.lineTo(H,b+10),a.lineTo(H-5,b+10),a.stroke(),a.lineWidth=1.5,a.fillStyle="#000",a.textAlign="center",a.fillText(G,(tt+H)/2,b+4),l&&C.t==="FN"?g(C.ops.filter(j=>re(j)).map(j=>`${j}=${M(j)}`).join(" "),(tt+H)/2,b+22,"#a40"):l&&C.t!=="FN"&&C.d?g(`${C.d}=${c.getBit(C.d)?"ON":"OFF"}`,(tt+H)/2,b+22,"#a40"):m(C.d||C.ops&&C.ops[C.ops.length-1],(tt+H)/2,b+22)}}let L=f.get(w*12+N);L&&(a.strokeStyle=L.warn?"#e90":"#e11",a.lineWidth=2.5,a.strokeRect(O+2,pn+w*Ve+2,this.CW-4,Ve-4),a.lineWidth=1.5)}}let E=v(e.length);a.strokeStyle="#000",a.beginPath(),a.moveTo(sn,E),a.lineTo(p(12)-70,E),a.stroke(),a.lineWidth=2,a.strokeRect(p(12)-70,E-10,66,20),a.lineWidth=1.5,a.fillStyle="#000",a.textAlign="center",a.font="bold 12px monospace",a.fillText("END",p(12)-37,E+4),a.font="12px monospace",a.textAlign="right",a.fillStyle="#555",a.fillText(String(d.get("END")),sn-8,E+4);let{r:T,c:R}=this.cur;a.strokeStyle=this.mode==="monitor"?"#f60":"#0040ff",a.lineWidth=2.5,a.strokeRect(p(R)+1,pn+T*Ve+1,this.CW-2,Ve-2),a.lineWidth=1.5}coilOn(t){let e=re(t);return e?e.type==="T"?!!this.online.plc.mem.TC[e.n]:e.type==="C"?!!this.online.plc.mem.CC[e.n]:!1:!1}isConvertedOk(){return!this.hasDirty()&&Us(this.prog).filter(t=>!t.warn).length===0&&Vn(this.prog.rows).length>0}};var ks=(i={})=>({...Gn,...i}),Mh=()=>Di([te(["X0","X1","X2","OUT M0"],[1]),te(["M0"]),te(["M0","OUT Y22"])],ks({M0:"\u904B\u8EE2\u4E2D"})),bn=()=>Di([te(["X0","X1","X2","/X6","OUT M0"],[1]),te(["M0"]),te(["M0","OUT Y22"]),te(["M0","^X3","SET M10"]),te(["M10","X4","SET M11"]),te(["M10","/M11","OUT Y21"]),te(["M10","M11","X5","RST M10"],[11]),mh("RST M11"),te(["M0","/M10","X5","OUT Y20"]),te(["M0","/X7","OUT Y24"]),te(["X6","SM412","OUT Y23"],[1]),te(["X7"])],ks({M0:"\u904B\u8EE2\u4E2D",M10:"\u62BC\u51FA\u3057\u5DE5\u7A0B\u4E2D",M11:"\u524D\u9032\u5B8C\u4E86",SM412:"1\u79D2\u30AF\u30ED\u30C3\u30AF"})),Th=()=>{let i=bn(),t=i.rows.filter(e=>e.cells.some(Boolean));return t.push(te(["X6","OUT Y25"])),Di(t,{...i.comments})},wh=()=>Di([te(["X0","X1","X2","OUT M0"],[1]),te(["M0"]),te(["M0","OUT T0 K30"]),te(["M0","/T0","OUT Y25"]),te(["T0","OUT Y20"]),te(["M0","OUT Y22"])],ks({M0:"\u904B\u8EE2\u4E2D",T0:"\u8D77\u52D5\u4E88\u544A3\u79D2"})),vl=()=>Di([te(["^XA","INCP D0"]),te(["[>= D0 K3]","OUT Y23"]),te(["X9","MOV K0 D0"]),te(["M20","OUT Y25"]),te(["SM400","MOV K123 D10"])],ks({D0:"\u6295\u5165\u6570",D10:"\u6A5F\u7A2E\u756A\u53F7",M20:"\u30C6\u30B9\u30C8\u30E2\u30FC\u30C9"})),Eh=()=>Di([te(["X0","/X1","X2","OUT M0"],[1]),te(["M0"]),te(["M0","OUT Y22"]),te(["M0","X5","OUT Y20"])],ks({M0:"\u904B\u8EE2\u4E2D"}));var Ah=i=>`${i}\uFF08${Gn[i]||""}\uFF09`;function Ch(i){let t=Us(i).filter(e=>!e.warn);return t.length?`\u5909\u63DB\u30A8\u30E9\u30FC\u304C\u3042\u308A\u307E\u3059\uFF1A${t[0].r+1}\u884C\u76EE ${t[0].msg}`:i.rows.some(e=>e.dirty)?"\u672A\u5909\u63DB\u306E\u56DE\u8DEF\u304C\u3042\u308A\u307E\u3059\uFF08F4\u3067\u5909\u63DB\u3057\u3066\u304F\u3060\u3055\u3044\uFF09":Vn(i.rows).length?null:"\u30D7\u30ED\u30B0\u30E9\u30E0\u304C\u7A7A\u3067\u3059"}function ci(i,t,e={X1:1,X2:1,X5:1,X8:1}){let n=Ch(i);if(n)return{ok:!1,log:[n],fail:n};let s=new kn;s.load(i);let r={...e},o=[],a=0,l=c=>{for(let h=0;h<c;h+=10){for(let u in r)s.setBit(u,r[u]);s.scan(10),a+=10}};l(30);for(let c of t){if(c.note&&o.push("\u25B6 "+c.note),c.set&&(Object.assign(r,c.set),o.push(`  ${(a/1e3).toFixed(1)}s ${Object.entries(c.set).map(([h,u])=>`${h}=${u?"ON":"OFF"}`).join(", ")}`),l(20)),c.press&&(r[c.press]=1,l(c.ms||100),r[c.press]=0,l(50),o.push(`  ${(a/1e3).toFixed(1)}s ${Ah(c.press)} \u3092\u62BC\u3057\u3066\u96E2\u3059`)),c.pulse){for(let h=0;h<(c.n||1);h++)r[c.pulse]=1,l(60),r[c.pulse]=0,l(60);o.push(`  ${c.pulse} \u3092 ${c.n||1} \u56DEON/OFF`)}if(c.wait&&l(c.wait),c.expect){for(let[h,u]of Object.entries(c.expect)){let d=s.getBit(h)?1:0;if(d!==(u?1:0)){let f=`\u2716 ${(a/1e3).toFixed(1)}s ${Ah(h)} \u306F ${u?"ON":"OFF"} \u306E\u306F\u305A\u304C ${d?"ON":"OFF"} \u3067\u3057\u305F`+(c.msg?`\uFF08${c.msg}\uFF09`:"");return o.push(f),{ok:!1,log:o,fail:f}}}o.push(`  \u2714 ${Object.entries(c.expect).map(([h,u])=>`${h}=${u?"ON":"OFF"}`).join(", ")}`+(c.msg?` \u2026 ${c.msg}`:""))}if(c.expectWord){for(let[h,u]of Object.entries(c.expectWord)){let d=s.getWord(h);if(d!==u){let f=`\u2716 ${h} \u306F ${u} \u306E\u306F\u305A\u304C ${d} \u3067\u3057\u305F`+(c.msg?`\uFF08${c.msg}\uFF09`:"");return o.push(f),{ok:!1,log:o,fail:f}}}o.push(`  \u2714 ${Object.entries(c.expectWord).map(([h,u])=>`${h}=${u}`).join(", ")}`)}}return{ok:!0,log:o}}function Rh(i,{ms:t=4e4,faults:e={},script:n=[],everyTick:s}={}){let r=Ch(i);if(r)return{ok:!1,fail:r,log:[r]};let o=new kn;o.load(i);let a=new li;a.autoSupply=!0,a.spawnInterval=3.5;let l=new qi(a);l.setFaults(e);let c=_h(o,l),h=[],u=0,d=null,f=[...n].sort((p,v)=>p.at-v.at);for(;u<t;){for(;f.length&&f[0].at<=u;){let p=f.shift();a.btn[p.btn]=p.v}if(c(10),u+=10,s&&!d){let p=s(o,a,u);p&&(d=`${(u/1e3).toFixed(1)}s ${p}`)}}return{plc:o,m:a,viol:d,log:h}}var Hn=()=>{let i=Os(16);return i.comments={...Gn},i},sf=i=>(i.rows.forEach(t=>{t.cells.some(Boolean)&&(t.dirty=!0)}),i);function xe(i,{connected:t=!0,prog:e=null,run:n=!0,faults:s={},editor:r=null}={}){let o=i.online;t&&(o.cable.usb=!0,o.conn={...o.conn,iface:"USB",tested:!0}),e&&o.setPlcProgram(e,!0),o.switchPos=n?"RUN":"STOP",i.wiring.setFaults(s),i.machine.reset(),i.loadProgram(r||e||Hn())}var le=i=>t=>t.events.has(i),rf=`<table class="tbl io-tbl"><tr><th>\u5165\u529B</th><th>\u5185\u5BB9</th><th>\u51FA\u529B</th><th>\u5185\u5BB9</th></tr>
<tr><td>X0</td><td>\u904B\u8EE2PB\uFF08a\u63A5\u70B9\uFF09</td><td>Y20</td><td>\u30B3\u30F3\u30D9\u30A2\u904B\u8EE2</td></tr>
<tr><td>X1</td><td>\u505C\u6B62PB\uFF08<b>b\u63A5\u70B9</b>\uFF09</td><td>Y21</td><td>\u30B7\u30EA\u30F3\u30C0\u524D\u9032SOL</td></tr>
<tr><td>X2</td><td>\u975E\u5E38\u505C\u6B62\uFF08<b>b\u63A5\u70B9</b>\uFF09</td><td>Y22</td><td>\u904B\u8EE2\u8868\u793A\u706F\uFF08\u7DD1\uFF09</td></tr>
<tr><td>X3</td><td>\u30EF\u30FC\u30AF\u5230\u7740\u30BB\u30F3\u30B5</td><td>Y23</td><td>\u7570\u5E38\u8868\u793A\u706F\uFF08\u8D64\uFF09</td></tr>
<tr><td>X4</td><td>\u30B7\u30EA\u30F3\u30C0\u524D\u9032\u7AEF</td><td>Y24</td><td>\u30DD\u30F3\u30D7\u904B\u8EE2</td></tr>
<tr><td>X5</td><td>\u30B7\u30EA\u30F3\u30C0\u5F8C\u9000\u7AEF</td><td>Y25</td><td>\u30D6\u30B6\u30FC</td></tr>
<tr><td>X6</td><td>\u30A4\u30F3\u30D0\u30FC\u30BF\u7570\u5E38</td><td></td><td></td></tr>
<tr><td>X7</td><td>\u30DD\u30F3\u30D7\u904E\u8CA0\u8377</td><td></td><td></td></tr>
<tr><td>X8</td><td>\u81EA\u52D5(ON)/\u624B\u52D5(OFF)</td><td></td><td></td></tr>
<tr><td>X9</td><td>\u30EA\u30BB\u30C3\u30C8PB</td><td></td><td></td></tr>
<tr><td>XA</td><td>\u30EF\u30FC\u30AF\u6295\u5165\u30BB\u30F3\u30B5</td><td></td><td></td></tr></table>`,of=`<table class="tbl keys"><tr><td><kbd>F5</kbd></td><td>a\u63A5\u70B9</td><td><kbd>Shift+F5</kbd></td><td>\u4E26\u5217a\u63A5\u70B9(OR)</td></tr>
<tr><td><kbd>F6</kbd></td><td>b\u63A5\u70B9</td><td><kbd>Shift+F6</kbd></td><td>\u4E26\u5217b\u63A5\u70B9</td></tr>
<tr><td><kbd>F7</kbd></td><td>\u30B3\u30A4\u30EB</td><td><kbd>F8</kbd></td><td>\u5FDC\u7528\u547D\u4EE4(SET/RST/MOV)</td></tr>
<tr><td><kbd>F9</kbd></td><td>\u6A2A\u7DDA</td><td><kbd>Shift+F9</kbd></td><td>\u7E26\u7DDA\uFF08\u30AB\u30FC\u30BD\u30EB\u5DE6\u5074\uFF09</td></tr>
<tr><td><kbd>F4</kbd></td><td>\u5909\u63DB</td><td><kbd>F3</kbd></td><td>\u30E2\u30CB\u30BF\u958B\u59CB</td></tr>
<tr><td><kbd>F2</kbd></td><td>\u66F8\u8FBC\u30E2\u30FC\u30C9</td><td><kbd>Delete</kbd></td><td>\u524A\u9664</td></tr></table>
<p class="note">\u6587\u5B57\u3092\u6253\u3061\u59CB\u3081\u308B\u3068\u300C\u56DE\u8DEF\u5165\u529B\u300D\u304C\u958B\u304D\u307E\u3059\uFF08\u4F8B\uFF1A<code>ld x0</code> <code>out y20</code> <code>out t0 k30</code>\uFF09\u3002</p>`,Zi=[{id:"2-1",ch:2,title:"PLC\u306E\u69CB\u6210\u3068\u30B9\u30AD\u30E3\u30F3\u52D5\u4F5C",intro:`<p>PLC\uFF08\u30D7\u30ED\u30B0\u30E9\u30DE\u30D6\u30EB\u30ED\u30B8\u30C3\u30AF\u30B3\u30F3\u30C8\u30ED\u30FC\u30E9\uFF09\u306F\u3001<b>\u5165\u529B\uFF08\u30B9\u30A4\u30C3\u30C1\u30FB\u30BB\u30F3\u30B5\uFF09</b>\u306E\u72B6\u614B\u3092\u8AAD\u307F\u3001<b>\u30D7\u30ED\u30B0\u30E9\u30E0\uFF08\u30E9\u30C0\u30FC\uFF09</b>\u3067\u5224\u65AD\u3057\u3066\u3001<b>\u51FA\u529B\uFF08\u30E9\u30F3\u30D7\u30FB\u30EA\u30EC\u30FC\u30FB\u96FB\u78C1\u5F01\uFF09</b>\u3092\u52D5\u304B\u3059\u300C\u88C5\u7F6E\u306E\u982D\u8133\u300D\u3067\u3059\u3002</p>
<div class="figure scan"><div>\u2460\u5165\u529B\u53D6\u8FBC<br><small>X \u3092\u8AAD\u3080</small></div><span>\u2192</span><div>\u2461\u6F14\u7B97<br><small>\u30E9\u30C0\u30FC\u3092\u4E0A\u304B\u3089\u4E0B\u3078</small></div><span>\u2192</span><div>\u2462\u51FA\u529B<br><small>Y \u3092\u66F8\u304D\u51FA\u3059</small></div><span>\u21BA</span></div>
<p>\u3053\u306E\u2460\u301C\u2462\u3092<b>\u6570ms\u301C\u6570\u5341ms</b>\u3054\u3068\u306B\u5EF6\u3005\u3068\u7E70\u308A\u8FD4\u3057\u307E\u3059\uFF08<b>\u30B9\u30AD\u30E3\u30F3</b>\uFF09\u30021\u56DE\u306B\u304B\u304B\u308B\u6642\u9593\u3092<b>\u30B9\u30AD\u30E3\u30F3\u30BF\u30A4\u30E0</b>\u3068\u3044\u3044\u307E\u3059\u3002</p>
<h4>PLC\u30B7\u30B9\u30C6\u30E0\u306E\u69CB\u6210</h4>
<ul><li><b>\u96FB\u6E90\u30E6\u30CB\u30C3\u30C8</b>\uFF1AAC100\u301C240V\u3092PLC\u5185\u90E8\u7528\u306E\u96FB\u6E90\u306B\u5909\u63DB</li>
<li><b>CPU\u30E6\u30CB\u30C3\u30C8</b>\uFF1A\u30D7\u30ED\u30B0\u30E9\u30E0\u3092\u8A18\u61B6\u30FB\u5B9F\u884C\u3002RUN/STOP\u30B9\u30A4\u30C3\u30C1\u3001USB\u30FBEthernet\u30DD\u30FC\u30C8\u304C\u3042\u308B</li>
<li><b>\u5165\u529B\u30E6\u30CB\u30C3\u30C8</b>\uFF1ADC24V\u306E\u4FE1\u53F7\u3092X\u3068\u3057\u3066\u53D6\u308A\u8FBC\u3080\uFF08LED\u3067ON/OFF\u304C\u898B\u3048\u308B\uFF09</li>
<li><b>\u51FA\u529B\u30E6\u30CB\u30C3\u30C8</b>\uFF1AY\u306B\u5FDC\u3058\u3066\u63A5\u70B9\u3092\u9589\u3058\u3001\u30EA\u30EC\u30FC\u3084\u30E9\u30F3\u30D7\u306B\u96FB\u6C17\u3092\u6D41\u3059</li>
<li><b>\u30D1\u30BD\u30B3\u30F3\uFF08\u30A8\u30F3\u30B8\u30CB\u30A2\u30EA\u30F3\u30B0\u30C4\u30FC\u30EB\uFF09</b>\uFF1A\u30E9\u30C0\u30FC\u3092\u4F5C\u6210\u3057\u3001\u30B1\u30FC\u30D6\u30EB\u7D4C\u7531\u3067PLC\u306B<b>\u66F8\u8FBC</b>\u3080\u3002\u52D5\u4F5C\u4E2D\u306E\u69D8\u5B50\u3092<b>\u30E2\u30CB\u30BF</b>\u3059\u308B</li></ul>
<p>\u53F3\u5074\u306E\u300CPLC\u672C\u4F53\u300D\u300C\u6A21\u64EC\u88C5\u7F6E\u300D\u306F\u3001\u4EE5\u964D\u306E\u30EC\u30C3\u30B9\u30F3\u3067\u5B9F\u969B\u306B\u64CD\u4F5C\u3057\u307E\u3059\u3002\u307E\u305A\u306F\u4E0B\u306E\u30AF\u30A4\u30BA\u306B\u7B54\u3048\u307E\u3057\u3087\u3046\u3002</p>`,setup:i=>xe(i,{connected:!1,run:!1}),quiz:[{q:"PLC\u306E1\u30B9\u30AD\u30E3\u30F3\u306E\u6B63\u3057\u3044\u9806\u5E8F\u306F\uFF1F",opts:["\u51FA\u529B \u2192 \u6F14\u7B97 \u2192 \u5165\u529B\u53D6\u8FBC","\u5165\u529B\u53D6\u8FBC \u2192 \u6F14\u7B97 \u2192 \u51FA\u529B","\u6F14\u7B97 \u2192 \u5165\u529B\u53D6\u8FBC \u2192 \u51FA\u529B"],a:1,exp:"\u5165\u529B\u3092\u307E\u3068\u3081\u3066\u8AAD\u307F\uFF08\u5165\u529B\u30EA\u30D5\u30EC\u30C3\u30B7\u30E5\uFF09\u3001\u30E9\u30C0\u30FC\u3092\u4E0A\u304B\u3089\u9806\u306B\u5B9F\u884C\u3057\u3001\u6700\u5F8C\u306B\u51FA\u529B\u3092\u307E\u3068\u3081\u3066\u66F8\u304D\u51FA\u3057\u307E\u3059\u3002"},{q:"\u30E9\u30C0\u30FC\u3092\u4F5C\u6210\u3057\u3066PLC\u306B\u66F8\u304D\u8FBC\u3080\u306E\u306B\u4F7F\u3046\u306E\u306F\uFF1F",opts:["\u30BF\u30C3\u30C1\u30D1\u30CD\u30EB","\u30D1\u30BD\u30B3\u30F3\u306E\u30A8\u30F3\u30B8\u30CB\u30A2\u30EA\u30F3\u30B0\u30C4\u30FC\u30EB","\u30C6\u30B9\u30BF\u30FC"],a:1,exp:"\u4E09\u83F1\u306A\u3089GX Works2/3\u306A\u3069\u3002\u672C\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FC\u306F\u305D\u306E\u64CD\u4F5C\u611F\u3092\u6A21\u64EC\u3057\u3066\u3044\u307E\u3059\u3002"},{q:"\u30BB\u30F3\u30B5\u306EON/OFF\u3092\u3001PLC\u672C\u4F53\u3067\u76EE\u3067\u898B\u3066\u78BA\u8A8D\u3067\u304D\u308B\u5834\u6240\u306F\uFF1F",opts:["CPU\u306ERUN LED","\u5165\u529B\u30E6\u30CB\u30C3\u30C8\u306ELED","\u96FB\u6E90\u30E6\u30CB\u30C3\u30C8\u306ELED"],a:1,exp:"\u5165\u529B\u30E6\u30CB\u30C3\u30C8\u306ELED\u306F\u300CPLC\u304C\u5165\u529B\u3092\u53D7\u3051\u53D6\u3063\u3066\u3044\u308B\u304B\u300D\u3092\u793A\u3057\u307E\u3059\u3002\u30C8\u30E9\u30D6\u30EB\u8ABF\u67FB\u306E\u7B2C\u4E00\u6B69\u3067\u3059\u3002"}]},{id:"2-2",ch:2,title:"USB\u3067\u63A5\u7D9A\u3059\u308B\uFF08\u63A5\u7D9A\u5148\u6307\u5B9A\uFF09",intro:`<p>\u30D1\u30BD\u30B3\u30F3\u3068PLC\u3092\u3064\u306A\u3050\u306B\u306F\u3001<b>\u2460\u30B1\u30FC\u30D6\u30EB\u3092\u633F\u3059</b> \u2192 <b>\u2461\u63A5\u7D9A\u5148\u6307\u5B9A\u3067I/F\u3092\u9078\u3076</b> \u2192 <b>\u2462\u901A\u4FE1\u30C6\u30B9\u30C8</b> \u306E\u9806\u3067\u884C\u3044\u307E\u3059\u3002</p>
<ol><li>\u53F3\u306E\u300CPLC\u672C\u4F53\u300D\u306ECPU\u306B\u3042\u308B <b>USB</b> \u30DD\u30FC\u30C8\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u30B1\u30FC\u30D6\u30EB\u3092\u63A5\u7D9A</li>
<li>\u30E1\u30CB\u30E5\u30FC <b>\u30AA\u30F3\u30E9\u30A4\u30F3 \u2192 \u63A5\u7D9A\u5148\u6307\u5B9A</b>\uFF08\u30C4\u30FC\u30EB\u30D0\u30FC\u306E\u2699\uFF09\u3092\u958B\u304F</li>
<li>\u30D1\u30BD\u30B3\u30F3\u5074I/F\u3092 <b>\u30B7\u30EA\u30A2\u30EB/USB</b> \u306B\u3057\u3066 <b>\u901A\u4FE1\u30C6\u30B9\u30C8</b></li>
<li>\u6210\u529F\u3057\u305F\u3089 <b>OK</b></li></ol>
<p class="note">\u{1F4A1} \u73FE\u5834\u3067\u306F\u300C\u30C9\u30E9\u30A4\u30D0\u304C\u5165\u3063\u3066\u3044\u306A\u3044\u300D\u300C\u30B1\u30FC\u30D6\u30EB\u304C\u5145\u96FB\u5C02\u7528\u300D\u3067\u63A5\u7D9A\u3067\u304D\u306A\u3044\u3053\u3068\u304C\u3088\u304F\u3042\u308A\u307E\u3059\u3002</p>`,setup:i=>{xe(i,{connected:!1,run:!1}),i.online.cable.usb=!1,i.online.conn.tested=!1},tasks:[{t:"PLC\u306EUSB\u30DD\u30FC\u30C8\u306B\u30B1\u30FC\u30D6\u30EB\u3092\u63A5\u7D9A\u3059\u308B",check:i=>i.online.cable.usb},{t:"\u63A5\u7D9A\u5148\u6307\u5B9A\u3067 USB \u306E\u901A\u4FE1\u30C6\u30B9\u30C8\u306B\u6210\u529F\u3059\u308B",check:le("connTest:USB")}]},{id:"2-3",ch:2,title:"Ethernet\uFF08LAN\uFF09\u3067\u63A5\u7D9A\u3059\u308B",intro:`<p>Ethernet\u63A5\u7D9A\u306F\u3001\u96E2\u308C\u305F\u5834\u6240\u304B\u3089\u3067\u3082\u3064\u306A\u304C\u308B\u4FBF\u5229\u306A\u65B9\u6CD5\u3067\u3059\u304C\u3001<b>IP\u30A2\u30C9\u30EC\u30B9\u306E\u8A2D\u5B9A</b>\u304C\u5FC5\u8981\u3067\u3059\u3002</p>
<ul><li><b>PLC\u5074IP\u30A2\u30C9\u30EC\u30B9</b>\uFF1ACPU\u30E6\u30CB\u30C3\u30C8\u306E\u30E9\u30D9\u30EB\uFF08\u53F3\u306E\u56F3\uFF09\u3084\u3001\u30D1\u30E9\u30E1\u30FC\u30BF\u3067\u78BA\u8A8D\u3057\u307E\u3059</li>
<li><b>\u30D1\u30BD\u30B3\u30F3\u5074IP\u30A2\u30C9\u30EC\u30B9</b>\uFF1APLC\u3068<b>\u524D3\u3064\u306E\u6570\u5B57\u304C\u540C\u3058</b>\uFF08\u540C\u3058\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\uFF09\u3067\u3001<b>\u6700\u5F8C\u306E\u6570\u5B57\u304C\u91CD\u8907\u3057\u306A\u3044</b>\u3088\u3046\u306B\u3057\u307E\u3059</li></ul>
<p>\u4F8B\uFF1APLC \u304C <code>192.168.3.39</code> \u306A\u3089\u3001PC \u306F <code>192.168.3.10</code> \u306A\u3069\u3002\uFF08\u30B5\u30D6\u30CD\u30C3\u30C8\u30DE\u30B9\u30AF 255.255.255.0 \u306E\u5834\u5408\uFF09</p>
<ol><li>CPU\u306E <b>LAN</b> \u30DD\u30FC\u30C8\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u30B1\u30FC\u30D6\u30EB\u63A5\u7D9A</li>
<li>\u63A5\u7D9A\u5148\u6307\u5B9A\u3067 <b>Ethernet\u30DC\u30FC\u30C9</b> \u3092\u9078\u3073\u3001PLC\u5074\u30FBPC\u5074\u306EIP\u3092\u8A2D\u5B9A\u3057\u3066\u901A\u4FE1\u30C6\u30B9\u30C8</li></ol>
<p class="note">\u26A0 \u5DE5\u5834\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u306B\u52DD\u624B\u306BPC\u3092\u3064\u306A\u3050\u3068\u3001IP\u91CD\u8907\u3067\u4ED6\u306E\u8A2D\u5099\u3092\u6B62\u3081\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u5FC5\u305A\u7BA1\u7406\u8005\u306B\u78BA\u8A8D\u3057\u307E\u3057\u3087\u3046\u3002</p>`,setup:i=>{xe(i,{connected:!1,run:!1}),i.online.cable.usb=!1,i.online.cable.eth=!1,i.online.conn={iface:"USB",pcIp:"192.168.1.10",plcIp:"192.168.3.250",tested:!1}},tasks:[{t:"LAN\u30B1\u30FC\u30D6\u30EB\u3092\u63A5\u7D9A\u3059\u308B",check:i=>i.online.cable.eth},{t:"Ethernet \u306E\u901A\u4FE1\u30C6\u30B9\u30C8\u306B\u6210\u529F\u3059\u308B",check:le("connTest:ETH")}],quiz:[{q:"PLC\u306EIP\u304C 192.168.3.39 \u306E\u3068\u304D\u3001\u30D1\u30BD\u30B3\u30F3\u306B\u8A2D\u5B9A\u3057\u3066\u3088\u3044IP\u306F\uFF1F",opts:["192.168.1.39","192.168.3.39","192.168.3.20"],a:2,exp:"\u524D3\u3064\uFF08192.168.3\uFF09\u304C\u540C\u3058\u3067\u3001\u6700\u5F8C\u304C\u91CD\u8907\u3057\u306A\u3044 192.168.3.20 \u304C\u6B63\u89E3\u3067\u3059\u3002"}]},{id:"2-4",ch:2,title:"\u5909\u63DB \u2192 PLC\u66F8\u8FBC \u2192 RUN",intro:`<p>\u30A8\u30C7\u30A3\u30BF\u306B\u300C\u904B\u8EE2\u706F\u3092\u70B9\u3051\u308B\u300D\u30E9\u30C0\u30FC\u304C\u5165\u529B\u3055\u308C\u3066\u3044\u307E\u3059\uFF08\u7070\u8272\u306E\u80CC\u666F\uFF1D<b>\u672A\u5909\u63DB</b>\uFF09\u3002</p>
<ol><li><kbd>F4</kbd>\uFF08\u5909\u63DB\uFF09\u3067\u56DE\u8DEF\u3092\u30C1\u30A7\u30C3\u30AF\u30FB\u78BA\u5B9A\u3057\u307E\u3059\u3002\u7070\u8272\u304C\u6D88\u3048\u308C\u3070OK</li>
<li><b>\u30AA\u30F3\u30E9\u30A4\u30F3 \u2192 PLC\u66F8\u8FBC</b>\uFF08\u30C4\u30FC\u30EB\u30D0\u30FC \u2913PLC\uFF09\u3067PLC\u306B\u66F8\u304D\u8FBC\u307F\u307E\u3059</li>
<li>PLC\u672C\u4F53\u306E\u30B9\u30A4\u30C3\u30C1\u3092 <b>RUN</b> \u306B\u3057\u307E\u3059\uFF08\u30AF\u30EA\u30C3\u30AF\u3067\u5207\u66FF\uFF09\u3002RUN LED\u304C\u70B9\u706F</li>
<li>\u6A21\u64EC\u88C5\u7F6E\u306E <b>\u904B\u8EE2</b> \u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u3001\u904B\u8EE2\u8868\u793A\u706F\uFF08\u7DD1\uFF09\u304C\u70B9\u304F\u3053\u3068\u3092\u78BA\u8A8D</li></ol>
<p class="note">\u{1F4A1} RUN\u306E\u307E\u307E\u66F8\u8FBC\u3082\u3046\u3068\u3059\u308B\u3068\u300C\u30EA\u30E2\u30FC\u30C8STOP\u3057\u307E\u3059\u304B\uFF1F\u300D\u3068\u805E\u304B\u308C\u307E\u3059\u3002\u5B9F\u6A5F\u3067\u306F<b>\u8A2D\u5099\u304C\u6B62\u307E\u3063\u3066\u5B89\u5168\u304B</b>\u3092\u5FC5\u305A\u78BA\u8A8D\u3057\u307E\u3059\u3002</p>
<h4>\u3053\u306E\u30E9\u30C0\u30FC\u306E\u8AAD\u307F\u65B9</h4>
<p><code>X0\uFF08\u904B\u8EE2\uFF09</code>\u3092\u62BC\u3059\u3068 <code>M0</code> \u304CON\u3002M0\u81EA\u8EAB\u306E\u63A5\u70B9\u304C\u4E26\u5217\u306B\u5165\u3063\u3066\u3044\u308B\u306E\u3067\u3001\u30DC\u30BF\u30F3\u3092\u96E2\u3057\u3066\u3082ON\u3092\u4FDD\u3061\u307E\u3059\uFF08<b>\u81EA\u5DF1\u4FDD\u6301</b>\uFF09\u3002<code>X1\uFF08\u505C\u6B62\uFF09</code>\u3092\u62BC\u3059\u3068X1\u304COFF\u306B\u306A\u308A\u3001\u89E3\u9664\u3055\u308C\u307E\u3059\u3002</p>`,setup:i=>{xe(i,{connected:!0,run:!1,editor:sf(Mh())}),i.online.plcProgram=null},tasks:[{t:"F4\u3067\u5909\u63DB\u3059\u308B",check:le("convert")},{t:"PLC\u66F8\u8FBC\u3092\u5B9F\u884C\u3059\u308B",check:le("write")},{t:"PLC\u3092RUN\u306B\u3059\u308B",check:i=>i.online.running()},{t:"\u904B\u8EE2PB\u3092\u62BC\u3057\u3066\u904B\u8EE2\u8868\u793A\u706F\uFF08Y22\uFF09\u3092\u70B9\u706F\u3055\u305B\u308B",check:le("on:Y22")}]},{id:"2-5",ch:2,title:"\u7167\u5408\u3068PLC\u8AAD\u51FA\uFF08\u73FE\u5834\u306E\u6700\u65B0\u306F\u3069\u308C\uFF1F\uFF09",intro:`<p>\u3042\u306A\u305F\u306EPC\u5185\u306E\u30D7\u30ED\u30B0\u30E9\u30E0\u306F<b>\u534A\u5E74\u524D\u306E\u3082\u306E</b>\u3067\u3059\u3002\u305D\u306E\u9593\u306B\u3001\u4FDD\u5168\u62C5\u5F53\u8005\u304C\u73FE\u5834\u3067\u30D7\u30ED\u30B0\u30E9\u30E0\u3092\u5909\u66F4\u3057\u305F\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u3002</p>
<p><b>\u53E4\u3044\u30D7\u30ED\u30B0\u30E9\u30E0\u3092\u66F8\u304D\u8FBC\u3080\u3068\u3001\u73FE\u5834\u306E\u6539\u9020\u304C\u6D88\u3048\u3066\u8A2D\u5099\u30C8\u30E9\u30D6\u30EB\u306E\u539F\u56E0\u306B\u306A\u308A\u307E\u3059\u3002</b>\u3053\u308C\u306F\u672C\u5F53\u306B\u3088\u304F\u3042\u308B\u4E8B\u6545\u3067\u3059\u3002</p>
<ol><li><b>\u30AA\u30F3\u30E9\u30A4\u30F3 \u2192 PLC\u3068\u306E\u7167\u5408</b> \u3067\u3001PC\u3068PLC\u306E\u9055\u3044\u3092\u78BA\u8A8D\uFF08\u7D2B\u306E\u884C\u304C\u4E0D\u4E00\u81F4\uFF09</li>
<li><b>\u30AA\u30F3\u30E9\u30A4\u30F3 \u2192 PLC\u8AAD\u51FA</b> \u3067\u3001PLC\u5185\u306E\u6700\u65B0\u30D7\u30ED\u30B0\u30E9\u30E0\u3092PC\u306B\u53D6\u308A\u8FBC\u3080</li>
<li><kbd>F3</kbd> \u3067\u30E2\u30CB\u30BF\u3092\u958B\u59CB\u3059\u308B\uFF08\u4E00\u81F4\u3057\u3066\u3044\u306A\u3044\u3068\u30E2\u30CB\u30BF\u3067\u304D\u307E\u305B\u3093\uFF09</li></ol>
<p class="note">\u{1F4A1} \u9244\u5247\uFF1A\u300C\u89E6\u308B\u524D\u306B\u3001\u307E\u305A\u8AAD\u51FA\u3057\u3066\u4FDD\u5B58\uFF08\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\uFF09\u300D\u3002\u65E5\u4ED8\u5165\u308A\u306E\u30D5\u30A1\u30A4\u30EB\u540D\u3067\u6B8B\u3057\u307E\u3057\u3087\u3046\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,prog:Th(),editor:bn()}),tasks:[{t:"\u7167\u5408\u3057\u3066\u4E0D\u4E00\u81F4\u3092\u78BA\u8A8D\u3059\u308B",check:le("verifyMismatch")},{t:"PLC\u8AAD\u51FA\u3067\u6700\u65B0\u3092\u53D6\u308A\u8FBC\u3080",check:le("read")},{t:"\u30E2\u30CB\u30BF\u3092\u958B\u59CB\u3059\u308B\uFF08F3\uFF09",check:le("monitor")}],quiz:[{q:"\u65E2\u8A2D\u8A2D\u5099\u306E\u30D7\u30ED\u30B0\u30E9\u30E0\u3092\u4FEE\u6B63\u3059\u308B\u3068\u304D\u3001\u6700\u521D\u306B\u3084\u308B\u3079\u304D\u3053\u3068\u306F\uFF1F",opts:["\u624B\u5143\u306E\u30D5\u30A1\u30A4\u30EB\u3092\u4FEE\u6B63\u3057\u3066\u3059\u3050\u66F8\u8FBC","PLC\u8AAD\u51FA\u3057\u3066\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u53D6\u308B","PLC\u3092\u30EA\u30BB\u30C3\u30C8\u3059\u308B"],a:1,exp:"\u73FE\u5834\u306EPLC\u304C\u300C\u6B63\u300D\u3067\u3059\u3002\u5FC5\u305A\u8AAD\u51FA\u2192\u4FDD\u5B58\u3057\u3066\u304B\u3089\u4F5C\u696D\u3057\u307E\u3059\u3002"}]},{id:"3-1",ch:3,title:"\u56DE\u8DEF\u30E2\u30CB\u30BF\u306E\u898B\u65B9",intro:`<p>PLC\u306B\u306F\u88C5\u7F6E\u306E\u81EA\u52D5\u904B\u8EE2\u30D7\u30ED\u30B0\u30E9\u30E0\u304C\u66F8\u304D\u8FBC\u307E\u308C\u3001RUN\u3057\u3066\u3044\u307E\u3059\u3002<kbd>F3</kbd> \u3067\u30E2\u30CB\u30BF\u3092\u958B\u59CB\u3057\u307E\u3057\u3087\u3046\u3002</p>
<ul><li><b style="color:#1e5bff">\u9752\u304F\u5857\u3089\u308C\u305F\u63A5\u70B9</b>\uFF1D<b>\u5C0E\u901A\u3057\u3066\u3044\u308B</b>\uFF08\u96FB\u6C17\u304C\u6D41\u308C\u308B\u72B6\u614B\uFF09</li>
<li><b style="color:#1e5bff">\u9752\u3044\u30B3\u30A4\u30EB</b>\uFF1DON\u3057\u3066\u3044\u308B</li>
<li>a\u63A5\u70B9\uFF1A\u30C7\u30D0\u30A4\u30B9\u304CON\u3067\u9752\u3000\uFF0F\u3000<b>b\u63A5\u70B9\uFF1A\u30C7\u30D0\u30A4\u30B9\u304COFF\u3067\u9752</b></li></ul>
<p>\u505C\u6B62PB <code>X1</code> \u306F<b>b\u63A5\u70B9\u914D\u7DDA</b>\uFF08\u62BC\u3057\u3066\u3044\u306A\u3044\u3068\u304D\u306B\u96FB\u6C17\u304C\u6D41\u308C\u308B\uFF09\u306A\u306E\u3067\u3001\u4F55\u3082\u3057\u306A\u304F\u3066\u3082X1\u306FON\u3067\u3059\u3002\u3060\u304B\u3089\u30E9\u30C0\u30FC\u3067\u306F<b>a\u63A5\u70B9</b>\u3067\u66F8\u304D\u307E\u3059\u3002\u975E\u5E38\u505C\u6B62X2\u3082\u540C\u3058\u3067\u3059\u3002</p>
<p>\u904B\u8EE2\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u3001M0 \u2192 Y22 \u2192 Y20 \u3068\u9752\u304F\u306A\u3063\u3066\u3044\u304F\u69D8\u5B50\u3001\u30EF\u30FC\u30AF\u304C\u6765\u308B\u3068X3 \u2192 M10 \u2192 Y21 \u3068\u52D5\u3044\u3066\u3044\u304F\u69D8\u5B50\u3092\u89B3\u5BDF\u3057\u307E\u3057\u3087\u3046\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,prog:bn()}),tasks:[{t:"\u30E2\u30CB\u30BF\u3092\u958B\u59CB\u3059\u308B\uFF08F3\uFF09",check:le("monitor")},{t:"\u904B\u8EE2PB\u3092\u62BC\u3057\u3066\u904B\u8EE2\u72B6\u614B\u306B\u3059\u308B\uFF08Y22 ON\uFF09",check:le("on:Y22")},{t:"\u30B7\u30EA\u30F3\u30C0\u304C\u524D\u9032\u3059\u308B\u3068\u3053\u308D\u3092\u898B\u308B\uFF08Y21 ON\uFF09",check:le("on:Y21")}],quiz:[{q:"\u30E2\u30CB\u30BF\u3067\u3001\u505C\u6B62PB X1 \u306E a\u63A5\u70B9\u304C\u300C\u4F55\u3082\u3057\u3066\u3044\u306A\u3044\u306E\u306B\u9752\u3044\u300D\u7406\u7531\u306F\uFF1F",opts:["\u6545\u969C\u3057\u3066\u3044\u308B","\u505C\u6B62PB\u304Cb\u63A5\u70B9\u914D\u7DDA\u3067\u3001\u62BC\u3057\u3066\u3044\u306A\u3044\u3068\u304DX1\u304CON\u3060\u304B\u3089","\u30E2\u30CB\u30BF\u306E\u8868\u793A\u30DF\u30B9"],a:1,exp:"\u5B89\u5168\u306E\u305F\u3081\u3001\u505C\u6B62\u30FB\u975E\u5E38\u505C\u6B62\u306F\u300C\u65AD\u7DDA\u3057\u305F\u3089\u6B62\u307E\u308B\u300Db\u63A5\u70B9\u914D\u7DDA\u306B\u3057\u307E\u3059\u3002"},{q:"b\u63A5\u70B9\uFF08\u2524/\u251C\uFF09\u304C\u9752\u304F\u8868\u793A\u3055\u308C\u308B\u306E\u306F\u3069\u3093\u306A\u3068\u304D\uFF1F",opts:["\u305D\u306E\u30C7\u30D0\u30A4\u30B9\u304CON\u306E\u3068\u304D","\u305D\u306E\u30C7\u30D0\u30A4\u30B9\u304COFF\u306E\u3068\u304D","\u5E38\u306B\u9752"],a:1,exp:"b\u63A5\u70B9\u306F\u300COFF\u306E\u3068\u304D\u5C0E\u901A\u300D\u3002\u30E2\u30CB\u30BF\u306F\u5C0E\u901A\u72B6\u614B\u3092\u9752\u3067\u8868\u793A\u3057\u307E\u3059\u3002"}]},{id:"3-2",ch:3,title:"\u30BF\u30A4\u30DE\u306E\u73FE\u5728\u5024\u3092\u8AAD\u3080",intro:`<p>\u300C\u904B\u8EE2PB\u3092\u62BC\u3059\u3068\u3001<b>3\u79D2\u9593\u30D6\u30B6\u30FC\u3067\u8D77\u52D5\u4E88\u544A</b>\u3057\u3066\u304B\u3089\u30B3\u30F3\u30D9\u30A2\u304C\u52D5\u304F\u300D\u30D7\u30ED\u30B0\u30E9\u30E0\u3067\u3059\u3002</p>
<p><code>OUT T0 K30</code> \u306F100ms\uFF080.1\u79D2\uFF09\u30BF\u30A4\u30DE\u3067\u3001<b>K30 = 30 \xD7 0.1\u79D2 = 3\u79D2</b>\u3002\u30B3\u30A4\u30EB\u304CON\u3057\u3066\u3044\u308B\u9593\u30AB\u30A6\u30F3\u30C8\u30A2\u30C3\u30D7\u3057\u3001\u8A2D\u5B9A\u5024\u306B\u9054\u3059\u308B\u3068T0\u306E\u63A5\u70B9\u304CON\u3057\u307E\u3059\u3002\u30B3\u30A4\u30EB\u304COFF\u306B\u306A\u308B\u30680\u306B\u623B\u308A\u307E\u3059\u3002</p>
<p>\u30E2\u30CB\u30BF\u4E2D\u3001\u30BF\u30A4\u30DE\u306E\u30B3\u30A4\u30EB\u306E\u4E0B\u306B<b>\u73FE\u5728\u5024</b>\uFF08\u30AA\u30EC\u30F3\u30B8\u306E\u6570\u5B57\uFF09\u304C\u8868\u793A\u3055\u308C\u307E\u3059\u3002</p>
<p class="note">\u{1F4A1} \u8A2D\u5099\u304C\u300C\u5F85\u3061\u300D\u3067\u6B62\u307E\u3063\u3066\u3044\u308B\u3068\u304D\u3001\u30BF\u30A4\u30DE\u306E\u73FE\u5728\u5024\u304C\u5897\u3048\u3066\u3044\u308B\u304B\uFF0F\u6B62\u307E\u3063\u3066\u3044\u308B\u304B\u3067\u3001\u3069\u3053\u3067\u5F85\u3063\u3066\u3044\u308B\u304B\u5206\u304B\u308A\u307E\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,prog:wh()}),tasks:[{t:"\u30E2\u30CB\u30BF\u3092\u958B\u59CB\u3059\u308B",check:le("monitor")},{t:"\u904B\u8EE2PB\u3092\u62BC\u3057\u3066\u30D6\u30B6\u30FC\uFF08Y25\uFF09\u2192\u30B3\u30F3\u30D9\u30A2\uFF08Y20\uFF09\u306E\u9806\u306B\u52D5\u304F\u306E\u3092\u78BA\u8A8D",check:i=>i.events.has("on:Y25")&&i.events.has("on:Y20")}],quiz:[{q:"OUT T0 K50 \uFF08100ms\u30BF\u30A4\u30DE\uFF09\u306F\u4F55\u79D2\uFF1F",opts:["0.5\u79D2","5\u79D2","50\u79D2"],a:1,exp:"50 \xD7 0.1\u79D2 = 5\u79D2\u3067\u3059\u3002"},{q:"\u30BF\u30A4\u30DE\u306E\u30B3\u30A4\u30EB\u304C\u9014\u4E2D\u3067OFF\u306B\u306A\u308B\u3068\u73FE\u5728\u5024\u306F\uFF1F",opts:["\u305D\u306E\u307E\u307E\u4FDD\u6301","0\u306B\u623B\u308B","\u8A2D\u5B9A\u5024\u306B\u306A\u308B"],a:1,exp:"\u901A\u5E38\u306E\u30BF\u30A4\u30DE\u306FOFF\u30670\u30AF\u30EA\u30A2\u3002\u4FDD\u6301\u3057\u305F\u3044\u3068\u304D\u306F\u7A4D\u7B97\u30BF\u30A4\u30DE\uFF08ST\uFF09\u3092\u4F7F\u3044\u307E\u3059\u3002"}]},{id:"3-3",ch:3,title:"\u30C7\u30D0\u30A4\u30B9\u4E00\u62EC\u30E2\u30CB\u30BF",intro:`<p>\u30E9\u30C0\u30FC\u753B\u9762\u3067\u306F\u898B\u3048\u306A\u3044\u30C7\u30D0\u30A4\u30B9\u306E\u5024\u3082\u3001<b>\u30C7\u30D0\u30C3\u30B0 \u2192 \u30C7\u30D0\u30A4\u30B9\u4E00\u62EC\u30E2\u30CB\u30BF</b>\uFF08\u30C4\u30FC\u30EB\u30D0\u30FC \u25A6\uFF09\u3067\u307E\u3068\u3081\u3066\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002</p>
<ul><li>\u5148\u982D\u30C7\u30D0\u30A4\u30B9\u306B <code>X0</code> \u3068\u5165\u308C\u308B\u3068\u3001X0\u301C\u306E\u5165\u529B\u304C\u4E00\u89A7\uFF081=ON\uFF09</li>
<li><code>D0</code> \u3068\u5165\u308C\u308B\u3068\u3001\u30C7\u30FC\u30BF\u30EC\u30B8\u30B9\u30BF\uFF08\u6570\u5024\uFF09\u306E\u4E00\u89A7</li></ul>
<p>\u3053\u306E\u30D7\u30ED\u30B0\u30E9\u30E0\u306F\u3001\u6295\u5165\u30BB\u30F3\u30B5\uFF08XA\uFF09\u304C\u30EF\u30FC\u30AF\u3092\u691C\u51FA\u3059\u308B\u305F\u3073\u306B <code>D0</code> \u3092+1\u3057\u307E\u3059\u3002D0\u304C3\u4EE5\u4E0A\u3067\u7570\u5E38\u706F\uFF08Y23\uFF09\u304C\u70B9\u304D\u3001\u30EA\u30BB\u30C3\u30C8PB\uFF08X9\uFF09\u30670\u306B\u623B\u308A\u307E\u3059\u3002\u307E\u305F <code>D10</code> \u306B\u306F\u6A5F\u7A2E\u756A\u53F7123\u304C\u5165\u3063\u3066\u3044\u307E\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,prog:vl()}),tasks:[{t:"\u30C7\u30D0\u30A4\u30B9\u4E00\u62EC\u30E2\u30CB\u30BF\u3092\u958B\u304F",check:le("devmon")},{t:"\u30EF\u30FC\u30AF\u30923\u500B\u4EE5\u4E0A\u6295\u5165\u3057\u3066Y23\u3092\u70B9\u706F\u3055\u305B\u308B",check:le("on:Y23")}],quizInput:[{q:"\u30C7\u30D0\u30A4\u30B9\u4E00\u62EC\u30E2\u30CB\u30BF\u3067 D10 \u306E\u5024\u3092\u8ABF\u3079\u3066\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044",a:"123",exp:"D10 \u306B\u306F MOV K123 D10 \u3067 123 \u304C\u5165\u3063\u3066\u3044\u307E\u3059\u3002"}]},{id:"3-4",ch:3,title:"\u73FE\u5728\u5024\u5909\u66F4\uFF08\u3068\u3001\u305D\u306E\u5371\u967A\uFF09",intro:`<p><b>\u73FE\u5728\u5024\u5909\u66F4</b>\u3092\u4F7F\u3046\u3068\u3001PLC\u5185\u306E\u30C7\u30D0\u30A4\u30B9\u3092\u5F37\u5236\u7684\u306BON/OFF\u3057\u305F\u308A\u3001\u6570\u5024\u3092\u66F8\u304D\u63DB\u3048\u305F\u308A\u3067\u304D\u307E\u3059\u3002\u30C7\u30D0\u30C3\u30B0\u306B\u4FBF\u5229\u3067\u3059\u304C\u3001<b>\u5B9F\u6A5F\u3067\u306F\u8A2D\u5099\u304C\u7A81\u7136\u52D5\u304F</b>\u306E\u3067\u6700\u3082\u6CE8\u610F\u304C\u5FC5\u8981\u306A\u64CD\u4F5C\u3067\u3059\u3002</p>
<ol><li>\u30E2\u30CB\u30BF\u4E2D\u306B\u3001\u30E9\u30C0\u30FC\u4E0A\u306E <code>M20</code> \u3092 <b>Shift\uFF0B\u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF</b>\uFF08\u307E\u305F\u306F \u30C7\u30D0\u30C3\u30B0\u2192\u73FE\u5728\u5024\u5909\u66F4\uFF09\u3067 ON \u306B\u3059\u308B \u2192 \u30D6\u30B6\u30FC\uFF08Y25\uFF09\u304C\u9CF4\u308B</li>
<li>\u6B21\u306B <code>X3</code>\uFF08\u30BB\u30F3\u30B5\u5165\u529B\uFF09\u3092\u73FE\u5728\u5024\u5909\u66F4\u3067ON\u3057\u3066\u307F\u308B \u2192 \u3059\u3050OFF\u306B\u623B\u308B\u306E\u3092\u78BA\u8A8D</li></ol>
<p>X\uFF08\u5165\u529B\uFF09\u306F\u6BCE\u30B9\u30AD\u30E3\u30F3\u3001\u5165\u529B\u30E6\u30CB\u30C3\u30C8\u306E\u5B9F\u969B\u306E\u72B6\u614B\u3067\u4E0A\u66F8\u304D\u3055\u308C\u308B\u305F\u3081\u3001\u73FE\u5728\u5024\u5909\u66F4\u306F\u52B9\u304D\u307E\u305B\u3093\u3002\u5165\u529B\u3092\u5909\u3048\u305F\u3044\u3068\u304D\u306F<b>\u5B9F\u969B\u306E\u30BB\u30F3\u30B5\u30FB\u30B9\u30A4\u30C3\u30C1\u3092\u64CD\u4F5C</b>\u3057\u307E\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,prog:vl()}),tasks:[{t:"\u30E2\u30CB\u30BF\u3092\u958B\u59CB\u3059\u308B",check:le("monitor")},{t:"M20 \u3092\u73FE\u5728\u5024\u5909\u66F4\u3067ON\u306B\u3059\u308B\uFF08\u30D6\u30B6\u30FC\u304C\u9CF4\u308B\uFF09",check:i=>i.events.has("curChange:M20")&&i.events.has("on:Y25")},{t:"X3 \u3092\u73FE\u5728\u5024\u5909\u66F4\u3057\u3066\u307F\u308B",check:le("curChange:X3")}],quiz:[{q:"\u5B9F\u6A5F\u3067\u73FE\u5728\u5024\u5909\u66F4\u3092\u3059\u308B\u524D\u306B\u5FC5\u305A\u3059\u308B\u3053\u3068\u306F\uFF1F",opts:["PLC\u3092\u30EA\u30BB\u30C3\u30C8\u3059\u308B","\u8A2D\u5099\u306E\u5468\u56F2\u306B\u4EBA\u304C\u3044\u306A\u3044\u304B\u30FB\u52D5\u3044\u3066\u3082\u5B89\u5168\u304B\u78BA\u8A8D\u3059\u308B","\u30B3\u30E1\u30F3\u30C8\u3092\u66F8\u304F"],a:1,exp:"\u73FE\u5728\u5024\u5909\u66F4\u3067\u30B7\u30EA\u30F3\u30C0\u3084\u30E2\u30FC\u30BF\u304C\u7A81\u7136\u52D5\u304D\u3001\u631F\u307E\u308C\u4E8B\u6545\u306B\u306A\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u58F0\u639B\u3051\u30FB\u5B89\u5168\u78BA\u8A8D\u3092\u5FB9\u5E95\u3002"}]},{id:"4-1",ch:4,title:"a\u63A5\u70B9\u30FBb\u63A5\u70B9\u3068\u30B3\u30A4\u30EB",intro:`<p>\u3044\u3088\u3044\u3088\u30E9\u30C0\u30FC\u3092\u66F8\u304D\u307E\u3059\u3002\u4E0B\u306E\u4ED5\u69D8\u3092\u4F5C\u3063\u3066\u304F\u3060\u3055\u3044\u3002</p>
<div class="spec"><b>\u4ED5\u69D8</b><ol><li>\u904B\u8EE2PB\uFF08X0\uFF09\u3092<b>\u62BC\u3057\u3066\u3044\u308B\u9593\u3060\u3051</b>\u3001\u904B\u8EE2\u8868\u793A\u706F\uFF08Y22\uFF09\u304C\u70B9\u304F</li>
<li>\u505C\u6B62PB\uFF08X1\uFF09\u3092<b>\u62BC\u3057\u3066\u3044\u308B\u9593\u3060\u3051</b>\u3001\u7570\u5E38\u8868\u793A\u706F\uFF08Y23\uFF09\u304C\u70B9\u304F</li></ol></div>
<p>\u30D2\u30F3\u30C8\uFF1A\u505C\u6B62PB\u306Fb\u63A5\u70B9\u914D\u7DDA\u306A\u306E\u3067\u3001<b>\u62BC\u3059\u3068X1\u304COFF</b>\u306B\u306A\u308A\u307E\u3059\u3002\u300CX1\u304COFF\u306E\u3068\u304DON\u300D\u306F\u30E9\u30C0\u30FC\u3067\u306F <b>b\u63A5\u70B9</b>\uFF08<kbd>F6</kbd>\uFF09\u3067\u3059\u3002</p>
${of}
<p>\u66F8\u3051\u305F\u3089 <kbd>F4</kbd>\u3067\u5909\u63DB \u2192 \u4E0B\u306E<b>\u300C\u81EA\u52D5\u5224\u5B9A\u300D</b>\u3002PLC\u306B\u66F8\u304D\u8FBC\u3093\u3067\u6A21\u64EC\u88C5\u7F6E\u3067\u8A66\u3059\u306E\u3082\u304A\u3059\u3059\u3081\u3067\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,editor:Hn()}),spec:[{note:"\u521D\u671F\u72B6\u614B",expect:{Y22:0,Y23:0}},{set:{X0:1},expect:{Y22:1},msg:"\u904B\u8EE2PB\u3092\u62BC\u3057\u3066\u3044\u308B"},{set:{X0:0},expect:{Y22:0},msg:"\u96E2\u3057\u305F\u3089\u6D88\u3048\u308B"},{set:{X1:0},expect:{Y23:1},msg:"\u505C\u6B62PB\u3092\u62BC\u3057\u3066\u3044\u308B\uFF08X1=OFF\uFF09"},{set:{X1:1},expect:{Y23:0},msg:"\u96E2\u3057\u305F\u3089\u6D88\u3048\u308B"}],answer:`<pre>X0 \u2500\u2500\u2524 \u251C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500( Y22 )
X1 \u2500\u2500\u2524/\u251C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500( Y23 )</pre>`},{id:"4-2",ch:4,title:"\u81EA\u5DF1\u4FDD\u6301\u56DE\u8DEF",intro:`<p>\u62BC\u3057\u30DC\u30BF\u30F3\u306F\u62BC\u3057\u3066\u3044\u308B\u9593\u3057\u304BON\u3057\u307E\u305B\u3093\u3002\u300C\u62BC\u3057\u305F\u3089<b>ON\u3057\u7D9A\u3051\u308B</b>\u300D\u306B\u306F<b>\u81EA\u5DF1\u4FDD\u6301\u56DE\u8DEF</b>\u3092\u4F7F\u3044\u307E\u3059\u3002</p>
<pre class="ladder-ex">   X0      X1     X2
\u2500\u2500\u2524 \u251C\u2500\u2500\u252C\u2500\u2500\u2524 \u251C\u2500\u2500\u2500\u2500\u2524 \u251C\u2500\u2500\u2500( M0 )
   M0  \u2502
\u2500\u2500\u2524 \u251C\u2500\u2500\u2518</pre>
<div class="spec"><b>\u4ED5\u69D8</b><ol><li>\u904B\u8EE2PB\uFF08X0\uFF09\u3092\u62BC\u3059\u3068\u3001\u904B\u8EE2\u8868\u793A\u706F\uFF08Y22\uFF09\u304C\u70B9\u706F\u3057\u7D9A\u3051\u308B</li>
<li>\u505C\u6B62PB\uFF08X1\uFF09\u307E\u305F\u306F\u975E\u5E38\u505C\u6B62\uFF08X2\uFF09\u3067\u6D88\u706F\u3059\u308B</li></ol></div>
<p>\u4E26\u5217\u63A5\u70B9\u306E\u5165\u308C\u65B9\uFF1AX0 \u306E\u4E0B\u306E\u884C\u306B\u30AB\u30FC\u30BD\u30EB\u3092\u7F6E\u304D <kbd>Shift+F5</kbd> \u3067 M0 \u3092\u5165\u529B\u3059\u308B\u3068\u3001\u53F3\u5074\u306B\u7E26\u7DDA\u304C\u81EA\u52D5\u3067\u5F15\u304B\u308C\u307E\u3059\u3002</p>
<p class="note">\u{1F4A1} \u505C\u6B62\u6761\u4EF6\uFF08X1, X2\uFF09\u3092\u81EA\u5DF1\u4FDD\u6301\u306E<b>\u5916\u5074</b>\uFF08\u4E26\u5217\u90E8\u5206\u3088\u308A\u53F3\uFF09\u306B\u7F6E\u304F\u306E\u304C\u30DD\u30A4\u30F3\u30C8\u3002\u505C\u6B62\u512A\u5148\u306B\u306A\u308A\u307E\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,editor:Hn()}),spec:[{expect:{Y22:0}},{press:"X0",expect:{Y22:1},msg:"\u30DC\u30BF\u30F3\u3092\u96E2\u3057\u3066\u3082\u70B9\u706F\u3057\u7D9A\u3051\u308B"},{wait:500,expect:{Y22:1}},{set:{X1:0},expect:{Y22:0},msg:"\u505C\u6B62PB\u3067\u6D88\u706F"},{set:{X1:1},wait:200,expect:{Y22:0},msg:"\u505C\u6B62PB\u3092\u96E2\u3057\u3066\u3082\u6D88\u706F\u306E\u307E\u307E"},{press:"X0",expect:{Y22:1}},{set:{X2:0},expect:{Y22:0},msg:"\u975E\u5E38\u505C\u6B62\u3067\u6D88\u706F"}],answer:`<pre>X0   X1   X2
\u2524 \u251C\u252C\u2524 \u251C\u2500\u2500\u2524 \u251C\u2500\u2500( Y22 )
Y22\u2502
\u2524 \u251C\u2518</pre>\uFF08M0\u3092\u7D4C\u7531\u3057\u3066\u3082OK\uFF09`},{id:"4-3",ch:4,title:"\u30A4\u30F3\u30BF\u30FC\u30ED\u30C3\u30AF",intro:`<p><b>\u30A4\u30F3\u30BF\u30FC\u30ED\u30C3\u30AF</b>\u3068\u306F\u300C\u3053\u306E\u6761\u4EF6\u304C\u305D\u308D\u308F\u306A\u3044\u3068\u52D5\u304B\u3055\u306A\u3044\u300D\u3068\u3044\u3046\u5B89\u5168\u30FB\u6A5F\u68B0\u4FDD\u8B77\u306E\u4ED5\u7D44\u307F\u3067\u3059\u3002</p>
<div class="spec"><b>\u4ED5\u69D8</b><ol><li>\u904B\u8EE2PB\uFF08X0\uFF09\u3067\u904B\u8EE2\u72B6\u614B\uFF08M0\uFF09\u3092\u81EA\u5DF1\u4FDD\u6301\u3002\u505C\u6B62PB\uFF08X1\uFF09\u30FB\u975E\u5E38\u505C\u6B62\uFF08X2\uFF09\u3067\u89E3\u9664\u3002\u904B\u8EE2\u8868\u793A\u706FY22 = M0</li>
<li>\u30B3\u30F3\u30D9\u30A2\uFF08Y20\uFF09\u306F\u3001<b>\u904B\u8EE2\u4E2D \u304B\u3064 \u30B7\u30EA\u30F3\u30C0\u304C\u5F8C\u9000\u7AEF\uFF08X5\uFF09\u306B\u3042\u308B\u3068\u304D\u3060\u3051</b>\u52D5\u304F</li>
<li>\u624B\u52D5\u30E2\u30FC\u30C9\uFF08<b>X8\u304COFF</b>\uFF09\u306E\u3068\u304D\u3001\u30EA\u30BB\u30C3\u30C8PB\uFF08X9\uFF09\u3092\u62BC\u3057\u3066\u3044\u308B\u9593\u30B7\u30EA\u30F3\u30C0\u524D\u9032\uFF08Y21\uFF09\u3002\u305F\u3060\u3057<b>\u30B3\u30F3\u30D9\u30A2\u904B\u8EE2\u4E2D\uFF08Y20 ON\uFF09\u306F\u524D\u9032\u7981\u6B62</b></li></ol></div>
<p class="note">\u{1F4A1} \u30B7\u30EA\u30F3\u30C0\u304C\u51FA\u305F\u307E\u307E\u30B3\u30F3\u30D9\u30A2\u3092\u6D41\u3059\u3068\u30EF\u30FC\u30AF\u304C\u885D\u7A81\u3057\u307E\u3059\u3002\u3053\u3046\u3057\u305F\u300C\u6A5F\u68B0\u3069\u3046\u3057\u306E\u5E72\u6E09\u300D\u3092\u9632\u3050\u306E\u304C\u30A4\u30F3\u30BF\u30FC\u30ED\u30C3\u30AF\u3067\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,editor:Hn()}),spec:[{press:"X0",expect:{Y22:1,Y20:1},msg:"\u904B\u8EE2\u4E2D\u30FB\u5F8C\u9000\u7AEF\u3042\u308A\u2192\u30B3\u30F3\u30D9\u30A2\u904B\u8EE2"},{set:{X5:0},expect:{Y20:0},msg:"\u5F8C\u9000\u7AEF\u304COFF\u2192\u30B3\u30F3\u30D9\u30A2\u505C\u6B62"},{set:{X5:1},expect:{Y20:1}},{set:{X8:0,X9:1},expect:{Y21:0},msg:"\u30B3\u30F3\u30D9\u30A2\u904B\u8EE2\u4E2D\u306F\u624B\u52D5\u524D\u9032\u7981\u6B62"},{set:{X9:0,X1:0},expect:{Y20:0,Y22:0},msg:"\u505C\u6B62"},{set:{X1:1,X9:1},expect:{Y21:1},msg:"\u624B\u52D5\u30FB\u30B3\u30F3\u30D9\u30A2\u505C\u6B62\u4E2D\u2192\u524D\u9032"},{set:{X9:0},expect:{Y21:0}},{set:{X8:1,X9:1},expect:{Y21:0},msg:"\u81EA\u52D5\u30E2\u30FC\u30C9\u3067\u306F\u624B\u52D5\u524D\u9032\u3057\u306A\u3044"}],answer:`<pre>X0   X1  X2
\u2524 \u251C\u252C\u2524 \u251C\u2524 \u251C\u2500\u2500( M0 )
M0 \u2502
\u2524 \u251C\u2518
M0 \u2500\u2500\u2500\u2500\u2500\u2500( Y22 )
M0  X5 \u2500\u2500( Y20 )
X8  X9  Y20
\u2524/\u251C\u2524 \u251C\u2524/\u251C\u2500( Y21 )</pre>`},{id:"4-4",ch:4,title:"\u30BF\u30A4\u30DE\uFF08\u8D77\u52D5\u4E88\u544A\uFF09",intro:`<div class="spec"><b>\u4ED5\u69D8</b><ol><li>\u904B\u8EE2PB\uFF08X0\uFF09\u3067\u904B\u8EE2\u72B6\u614B\u3092\u81EA\u5DF1\u4FDD\u6301\uFF08\u505C\u6B62X1\u30FB\u975E\u5E38\u505C\u6B62X2\u3067\u89E3\u9664\uFF09</li>
<li>\u904B\u8EE2\u958B\u59CB\u304B\u3089<b>3\u79D2\u9593</b>\u30D6\u30B6\u30FC\uFF08Y25\uFF09\u3092\u9CF4\u3089\u3059\uFF08\u8D77\u52D5\u4E88\u544A\uFF09</li>
<li>3\u79D2\u5F8C\u306B\u30D6\u30B6\u30FC\u3092\u6B62\u3081\u3001\u30B3\u30F3\u30D9\u30A2\uFF08Y20\uFF09\u3092\u904B\u8EE2\u3059\u308B</li></ol></div>
<p>\u30BF\u30A4\u30DE\u306E\u5165\u529B\uFF1A<kbd>F7</kbd> \u3067 <code>T0 K30</code> \u3068\u5165\u529B\uFF08100ms\xD730=3\u79D2\uFF09\u3002T0\u306E\u63A5\u70B9\u306F <kbd>F5</kbd>/<kbd>F6</kbd> \u3067 <code>T0</code>\u3002</p>
<p class="note">\u{1F4A1} \u8D77\u52D5\u4E88\u544A\u306F\u3001\u8A2D\u5099\u304C\u6025\u306B\u52D5\u3044\u3066\u4EBA\u304C\u5DFB\u304D\u8FBC\u307E\u308C\u306A\u3044\u305F\u3081\u306E\u5B9F\u969B\u306B\u3088\u304F\u4F7F\u3046\u5B89\u5168\u56DE\u8DEF\u3067\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,editor:Hn()}),spec:[{press:"X0",expect:{Y25:1,Y20:0},msg:"\u8D77\u52D5\u4E88\u544A\u4E2D"},{wait:2600,expect:{Y25:1,Y20:0},msg:"\u7D042.8\u79D2\uFF1A\u307E\u3060\u4E88\u544A\u4E2D"},{wait:400,expect:{Y25:0,Y20:1},msg:"3\u79D2\u7D4C\u904E\uFF1A\u30B3\u30F3\u30D9\u30A2\u904B\u8EE2"},{set:{X1:0},expect:{Y20:0,Y25:0},msg:"\u505C\u6B62"},{set:{X1:1},wait:3500,expect:{Y20:0},msg:"\u505C\u6B62\u5F8C\u306F\u52D5\u304B\u306A\u3044"}],answer:`<pre>X0  X1  X2
\u2524 \u251C\u252C\u2524 \u251C\u2524 \u251C\u2500\u2500( M0 )
M0\u2502
\u2524 \u251C\u2518
M0 \u2500\u2500\u2500\u2500\u2500( T0 K30 )
M0  T0
\u2524 \u251C\u2524/\u251C\u2500\u2500( Y25 )
T0 \u2500\u2500\u2500\u2500\u2500( Y20 )</pre>`},{id:"4-5",ch:4,title:"\u30AB\u30A6\u30F3\u30BF",intro:`<div class="spec"><b>\u4ED5\u69D8</b><ol><li>\u30EF\u30FC\u30AF\u6295\u5165\u30BB\u30F3\u30B5\uFF08XA\uFF09\u304CON\u3059\u308B\u305F\u3073\u306B\u6570\u3048\u308B</li>
<li><b>5\u500B</b>\u6570\u3048\u305F\u3089\u7570\u5E38\u8868\u793A\u706F\uFF08Y23\uFF09\u3092\u70B9\u706F\uFF08\u30ED\u30C3\u30C8\u5B8C\u4E86\u306E\u5408\u56F3\uFF09</li>
<li>\u30EA\u30BB\u30C3\u30C8PB\uFF08X9\uFF09\u3067\u30AB\u30A6\u30F3\u30C8\u30920\u306B\u623B\u3057\u3001Y23\u3092\u6D88\u706F</li></ol></div>
<p>\u30AB\u30A6\u30F3\u30BF\uFF1A<kbd>F7</kbd> \u3067 <code>C0 K5</code>\u3002\u5165\u529B\u304COFF\u2192ON\u306B\u306A\u3063\u305F\u77AC\u9593\u306B+1\u3055\u308C\u307E\u3059\u3002\u30EA\u30BB\u30C3\u30C8\u306F <kbd>F8</kbd> \u3067 <code>RST C0</code>\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,editor:Hn()}),spec:[{pulse:"XA",n:4,expect:{Y23:0},msg:"4\u500B\u3067\u306F\u307E\u3060"},{pulse:"XA",n:1,expect:{Y23:1},msg:"5\u500B\u3067ON"},{press:"X9",expect:{Y23:0},msg:"\u30EA\u30BB\u30C3\u30C8\u3067\u6D88\u706F"},{pulse:"XA",n:4,expect:{Y23:0},msg:"\u6700\u521D\u304B\u3089\u6570\u3048\u76F4\u3057"},{pulse:"XA",n:1,expect:{Y23:1}}],answer:`<pre>XA \u2500\u2500\u2500\u2500\u2500( C0 K5 )
C0 \u2500\u2500\u2500\u2500\u2500( Y23 )
X9 \u2500\u2500\u2500\u2500\u2500[RST C0]</pre>`},{id:"4-6",ch:4,title:"SET/RST \u3068\u30C7\u30FC\u30BF\uFF08MOV\u30FB\u6BD4\u8F03\uFF09",intro:`<p>\u81EA\u5DF1\u4FDD\u6301\u306E\u4EE3\u308F\u308A\u306B <b>SET / RST</b> \u547D\u4EE4\u3067\u3082ON\u3092\u4FDD\u6301\u3067\u304D\u307E\u3059\u3002\u307E\u305F D\uFF08\u30C7\u30FC\u30BF\u30EC\u30B8\u30B9\u30BF\uFF09\u3067\u6570\u5024\u3092\u6271\u3048\u307E\u3059\u3002</p>
<div class="spec"><b>\u4ED5\u69D8</b><ol><li>\u904B\u8EE2PB\uFF08X0\uFF09\u3067 <code>SET Y22</code>\u3001\u505C\u6B62PB\uFF08X1\u304COFF\uFF09\u3067 <code>RST Y22</code></li>
<li>\u6295\u5165\u30BB\u30F3\u30B5\uFF08XA\uFF09\u306E<b>\u7ACB\u4E0A\u308A</b>\u3067 <code>D0</code> \u3092+1\uFF08<code>INCP D0</code>\uFF09</li>
<li><code>D0 \u304C 3 \u4EE5\u4E0A</code>\u3067 Y23 \u70B9\u706F\uFF08\u6BD4\u8F03\u63A5\u70B9 <code>LD&gt;= D0 K3</code>\uFF09</li>
<li>\u30EA\u30BB\u30C3\u30C8PB\uFF08X9\uFF09\u3067 <code>MOV K0 D0</code></li></ol></div>
<p class="note">\u{1F4A1} SET/RST\u306F\u4FBF\u5229\u3067\u3059\u304C\u3001\u4F7F\u3044\u3059\u304E\u308B\u3068\u300C\u3069\u3053\u3067ON\u3057\u3066\u3069\u3053\u3067OFF\u3059\u308B\u304B\u300D\u8FFD\u3044\u306B\u304F\u304F\u306A\u308A\u307E\u3059\u3002\u30C1\u30FC\u30E0\u306E\u30EB\u30FC\u30EB\u306B\u5F93\u3044\u307E\u3057\u3087\u3046\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,editor:Hn()}),spec:[{press:"X0",expect:{Y22:1},msg:"SET"},{set:{X1:0},expect:{Y22:0},msg:"RST"},{set:{X1:1}},{pulse:"XA",n:2,expect:{Y23:0},expectWord:{D0:2}},{pulse:"XA",n:1,expect:{Y23:1},expectWord:{D0:3}},{press:"X9",expect:{Y23:0},expectWord:{D0:0}}],answer:`<pre>X0 \u2500\u2500\u2500\u2500\u2500\u2500[SET Y22]
X1 \u2524/\u251C\u2500\u2500\u2500[RST Y22]
XA \u2524\u2191\u251C\u2500\u2500\u2500[INCP D0]
[>= D0 K3]\u2500\u2500( Y23 )
X9 \u2500\u2500\u2500\u2500\u2500\u2500[MOV K0 D0]</pre>`},{id:"5-1",ch:5,title:"\u30C8\u30E9\u30D6\u30EB\u2460\u300C\u904B\u8EE2\u30DC\u30BF\u30F3\u304C\u52B9\u304B\u306A\u3044\u300D",intro:`<p><b>\u73FE\u8C61\uFF1A</b>\u30AA\u30DA\u30EC\u30FC\u30BF\u304B\u3089\u300C\u904B\u8EE2\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u3082\u52D5\u304B\u306A\u3044\u300D\u3068\u9023\u7D61\u304C\u3042\u308A\u307E\u3057\u305F\u3002\u30D7\u30ED\u30B0\u30E9\u30E0\u306F\u6628\u65E5\u307E\u3067\u6B63\u5E38\u306B\u52D5\u3044\u3066\u3044\u305F\u3082\u306E\u3067\u3059\u3002</p>
<h4>\u8ABF\u67FB\u306E\u57FA\u672C\u624B\u9806</h4><ol><li>\u73FE\u8C61\u3092\u81EA\u5206\u306E\u76EE\u3067\u78BA\u8A8D\u3059\u308B\uFF08\u904B\u8EE2PB\u3092\u62BC\u3057\u3066\u307F\u308B\uFF09</li>
<li>\u52D5\u304B\u306A\u3044\u51FA\u529B\uFF08\u3053\u3053\u3067\u306FM0\u2192Y22\uFF09\u3092\u63A2\u3057\u3001<b>ON\u3059\u308B\u6761\u4EF6\u306E\u63A5\u70B9\u3092\u5DE6\u304B\u3089\u9806\u306B\u30E2\u30CB\u30BF\u3067\u78BA\u8A8D</b></li>
<li>\u9752\u304F\u306A\u3089\u306A\u3044\u63A5\u70B9\uFF1D\u6761\u4EF6\u304C\u6210\u7ACB\u3057\u3066\u3044\u306A\u3044\u7B87\u6240\u3002\u305D\u306E\u30C7\u30D0\u30A4\u30B9\u306E<b>\u5B9F\u7269\uFF08\u30B9\u30A4\u30C3\u30C1\u30FB\u914D\u7DDA\uFF09</b>\u3092\u78BA\u8A8D</li></ol>
<p class="note">\u{1F4A1}\u300C\u30D7\u30ED\u30B0\u30E9\u30E0\u304C\u6628\u65E5\u307E\u3067\u52D5\u3044\u3066\u3044\u305F\u300D\u306A\u3089\u3001\u307E\u305A\u7591\u3046\u306E\u306F<b>\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2\uFF08\u30BB\u30F3\u30B5\u30FB\u30B9\u30A4\u30C3\u30C1\u30FB\u914D\u7DDA\uFF09</b>\u3067\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,prog:bn(),faults:{stopWireBreak:!0}}),tasks:[{t:"\u30E2\u30CB\u30BF\u3092\u958B\u59CB\u3057\u3066\u539F\u56E0\u3092\u8ABF\u3079\u308B",check:le("monitor")}],quiz:[{q:"\u539F\u56E0\u3068\u3057\u3066\u6700\u3082\u53EF\u80FD\u6027\u304C\u9AD8\u3044\u306E\u306F\uFF1F",opts:["\u904B\u8EE2PB\uFF08X0\uFF09\u306E\u6545\u969C","\u505C\u6B62PB\uFF08X1\uFF09\u56DE\u8DEF\u306E\u65AD\u7DDA\u30FB\u63A5\u89E6\u4E0D\u826F","\u51FA\u529B\u30E6\u30CB\u30C3\u30C8\u306E\u6545\u969C","\u30D7\u30ED\u30B0\u30E9\u30E0\u306E\u30D0\u30B0"],a:1,exp:"\u30E2\u30CB\u30BF\u3067\u3001X0\u306F\u62BC\u3059\u3068\u9752\u304F\u306A\u308B\u306E\u306B\u3001\u3075\u3060\u3093\u9752\u3044\u306F\u305A\u306EX1\u304C\u9752\u304F\u306A\u3044\uFF1DX1\u304COFF\u306E\u307E\u307E\u3002\u505C\u6B62PB\u306Fb\u63A5\u70B9\u914D\u7DDA\u306A\u306E\u3067\u3001\u65AD\u7DDA\u3059\u308B\u3068\u300C\u5E38\u306B\u505C\u6B62\u300D\u72B6\u614B\u306B\u306A\u308A\u307E\u3059\uFF08\u5B89\u5168\u5074\u306B\u6B62\u307E\u308B\u8A2D\u8A08\uFF09\u3002"}]},{id:"5-2",ch:5,title:"\u30C8\u30E9\u30D6\u30EB\u2461\u300C\u30EF\u30FC\u30AF\u304C\u6D41\u308C\u3066\u843D\u3061\u308B\u300D",intro:`<p><b>\u73FE\u8C61\uFF1A</b>\u30B3\u30F3\u30D9\u30A2\u306F\u52D5\u3044\u3066\u3044\u308B\u304C\u3001\u30EF\u30FC\u30AF\u304C\u62BC\u3057\u51FA\u3055\u308C\u305A\u306B\u7AEF\u304B\u3089\u6D41\u51FA\u3057\u3066\u3057\u307E\u3046\u3002</p>
<p>\u904B\u8EE2\u3057\u3066\u3001\u30EF\u30FC\u30AF\u304C\u30BB\u30F3\u30B5\u4F4D\u7F6E\u3092\u901A\u308B\u3068\u304D\u306E <b>X3</b> \u3092\u30E2\u30CB\u30BF\u3067\u898B\u3066\u307F\u307E\u3057\u3087\u3046\u3002\u6A21\u64EC\u88C5\u7F6E\u306E\u30BB\u30F3\u30B5\u306E<b>\u52D5\u4F5C\u8868\u793A\u706F\uFF08\u6A59\uFF09</b>\u3082\u78BA\u8A8D\u3057\u307E\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,prog:bn(),faults:{ph1Dirty:!0}}),tasks:[{t:"\u30E2\u30CB\u30BF\u3092\u958B\u59CB\u3059\u308B",check:le("monitor")},{t:"\u904B\u8EE2\u72B6\u614B\u306B\u3059\u308B",check:le("on:Y22")}],quiz:[{q:"\u539F\u56E0\u3068\u3057\u3066\u6700\u3082\u53EF\u80FD\u6027\u304C\u9AD8\u3044\u306E\u306F\uFF1F",opts:["\u30B7\u30EA\u30F3\u30C0\u306E\u30A8\u30A2\u5727\u4E0D\u8DB3","\u5230\u7740\u30BB\u30F3\u30B5PH1\uFF08X3\uFF09\u304C\u30EF\u30FC\u30AF\u3092\u691C\u51FA\u3057\u3066\u3044\u306A\u3044","\u30B3\u30F3\u30D9\u30A2\u306E\u901F\u5EA6\u304C\u901F\u3059\u304E\u308B","\u30BF\u30A4\u30DE\u306E\u8A2D\u5B9A\u30DF\u30B9"],a:1,exp:"\u30EF\u30FC\u30AF\u304C\u901A\u904E\u3057\u3066\u3082X3\u304C\u9752\u304F\u306A\u3089\u305A\u3001\u30BB\u30F3\u30B5\u306E\u8868\u793A\u706F\u3082\u70B9\u304B\u306A\u3044 \u2192 \u30BB\u30F3\u30B5\u5074\u306E\u554F\u984C\uFF08\u30EC\u30F3\u30BA\u6C5A\u308C\u30FB\u5149\u8EF8\u30BA\u30EC\u30FB\u611F\u5EA6\uFF09\u3002\u6E05\u6383\u30FB\u8ABF\u6574\u3067\u76F4\u308B\u3053\u3068\u304C\u591A\u3044\u3067\u3059\u3002"}]},{id:"5-3",ch:5,title:"\u30C8\u30E9\u30D6\u30EB\u2462\u300C1\u500B\u62BC\u3057\u305F\u3089\u6B62\u307E\u3063\u305F\u307E\u307E\u300D",intro:`<p><b>\u73FE\u8C61\uFF1A</b>\u30EF\u30FC\u30AF\u30921\u500B\u62BC\u3057\u51FA\u3057\u305F\u3042\u3068\u3001\u30B7\u30EA\u30F3\u30C0\u306F\u623B\u3063\u305F\u306E\u306B\u30B3\u30F3\u30D9\u30A2\u304C\u518D\u8D77\u52D5\u3057\u306A\u3044\u3002</p>
<p>\u30B3\u30F3\u30D9\u30A2\uFF08Y20\uFF09\u306E\u6761\u4EF6\u3068\u3001\u62BC\u51FA\u3057\u5DE5\u7A0B\uFF08M10, M11\uFF09\u306E\u72B6\u614B\u3092\u30E2\u30CB\u30BF\u3067\u78BA\u8A8D\u3057\u307E\u3057\u3087\u3046\u3002\u3069\u306E\u63A5\u70B9\u304C\u300C\u5F85\u3061\u300D\u306B\u306A\u3063\u3066\u3044\u308B\u3067\u3057\u3087\u3046\u304B\uFF1F</p>`,setup:i=>xe(i,{connected:!0,run:!0,prog:bn(),faults:{sw5Shift:!0}}),tasks:[{t:"\u30E2\u30CB\u30BF\u3092\u958B\u59CB\u3059\u308B",check:le("monitor")},{t:"\u30B7\u30EA\u30F3\u30C0\u524D\u9032\u307E\u3067\u52D5\u304B\u3059",check:le("on:Y21")}],quiz:[{q:"\u539F\u56E0\u3068\u3057\u3066\u6700\u3082\u53EF\u80FD\u6027\u304C\u9AD8\u3044\u306E\u306F\uFF1F",opts:["\u5230\u7740\u30BB\u30F3\u30B5\u306E\u6545\u969C","\u5F8C\u9000\u7AEF\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1\uFF08X5\uFF09\u306E\u4F4D\u7F6E\u30BA\u30EC","\u96FB\u78C1\u5F01\u306E\u6545\u969C","\u30A4\u30F3\u30D0\u30FC\u30BF\u7570\u5E38"],a:1,exp:"\u30B7\u30EA\u30F3\u30C0\u306F\u623B\u3063\u3066\u3044\u308B\u306E\u306BX5\u304CON\u3057\u306A\u3044\u305F\u3081\u3001M10\u304C\u30EA\u30BB\u30C3\u30C8\u3055\u308C\u305A\u3001\u30B3\u30F3\u30D9\u30A2\u306E\u6761\u4EF6\uFF08X5\uFF09\u3082\u6210\u7ACB\u3057\u307E\u305B\u3093\u3002\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1\u306F\u30CD\u30B8\u304C\u7DE9\u3093\u3067\u4F4D\u7F6E\u304C\u30BA\u30EC\u3084\u3059\u3044\u90E8\u54C1\u3067\u3059\u3002"}]},{id:"5-4",ch:5,title:"\u30C8\u30E9\u30D6\u30EB\u2463\u300C\u51FA\u529B\u306F\u51FA\u3066\u3044\u308B\u306E\u306B\u52D5\u304B\u306A\u3044\u300D",intro:`<p><b>\u73FE\u8C61\uFF1A</b>\u904B\u8EE2\u8868\u793A\u706F\u306F\u70B9\u304F\u304C\u3001\u30B3\u30F3\u30D9\u30A2\u304C\u52D5\u304B\u306A\u3044\u3002</p>
<p>\u30E2\u30CB\u30BF\u3067Y20\u306E\u30B3\u30A4\u30EB\u3092\u898B\u3066\u3001\u51FA\u529B\u30E6\u30CB\u30C3\u30C8\u306ELED\uFF08Y20\uFF09\u3082\u78BA\u8A8D\u3057\u307E\u3057\u3087\u3046\u3002</p>
<p class="note">\u{1F4A1} \u300CPLC\u306E\u51FA\u529B\u304CON\u3057\u3066\u3044\u308B\u306E\u306B\u52D5\u304B\u306A\u3044\u300D\u2192 \u539F\u56E0\u306F<b>\u51FA\u529B\u3088\u308A\u5148\uFF08\u30CF\u30FC\u30C9\u5074\uFF09</b>\uFF1A\u51FA\u529B\u30E6\u30CB\u30C3\u30C8\u30FB\u30D2\u30E5\u30FC\u30BA\u30FB\u4E2D\u7D99\u30EA\u30EC\u30FC\u30FB\u30A4\u30F3\u30D0\u30FC\u30BF\u30FB\u30E2\u30FC\u30BF\u30FB\u6A5F\u68B0\u3002\u7B2C1\u7AE0\u306E\u77E5\u8B58\u3067\u3001\u5236\u5FA1\u76E4\u306E\u4E2D\u3092\u8ABF\u3079\u308B\u3053\u3068\u306B\u306A\u308A\u307E\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,prog:bn(),faults:{cr1Fail:!0}}),tasks:[{t:"\u30E2\u30CB\u30BF\u3092\u958B\u59CB\u3059\u308B",check:le("monitor")},{t:"\u904B\u8EE2\u72B6\u614B\u306B\u3059\u308B",check:le("on:Y22")}],quiz:[{q:"\u6B21\u306B\u8ABF\u3079\u308B\u3079\u304D\u3068\u3053\u308D\u306F\uFF1F",opts:["\u30E9\u30C0\u30FC\u30D7\u30ED\u30B0\u30E9\u30E0","Y20\u306E\u5148\u306E\u4E2D\u7D99\u30EA\u30EC\u30FCCR1\u30FB\u30A4\u30F3\u30D0\u30FC\u30BF\u307E\u308F\u308A","\u904B\u8EE2\u62BC\u30DC\u30BF\u30F3","\u5230\u7740\u30BB\u30F3\u30B5"],a:1,exp:"Y20\u304CON\u3057\u3066\u3044\u308B\u306E\u3067\u30D7\u30ED\u30B0\u30E9\u30E0\u306F\u6B63\u3057\u304F\u52D5\u3044\u3066\u3044\u307E\u3059\u3002\u51FA\u529B\u306E\u5148\uFF1D\u4E2D\u7D99\u30EA\u30EC\u30FC\u306ELED\u30FB\u30B3\u30A4\u30EB\u96FB\u5727\u3001\u30A4\u30F3\u30D0\u30FC\u30BF\u306E\u904B\u8EE2\u6307\u4EE4\uFF08STF\uFF09\u3092\u78BA\u8A8D\u3057\u307E\u3059\uFF08\u7B2C1\u7AE0\u30C8\u30E9\u30D6\u30EB\u6F14\u7FD2\u3067\u7DF4\u7FD2\u3067\u304D\u307E\u3059\uFF09\u3002"}]},{id:"5-5",ch:5,title:"\u30C8\u30E9\u30D6\u30EB\u2464 \u30D7\u30ED\u30B0\u30E9\u30E0\u306E\u30D0\u30B0\u3092\u76F4\u3059",intro:`<p><b>\u73FE\u8C61\uFF1A</b>\u65B0\u3057\u304F\u4F5C\u3063\u305F\u30D7\u30ED\u30B0\u30E9\u30E0\u3067\u300C\u904B\u8EE2\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u3082\u904B\u8EE2\u3067\u304D\u306A\u3044\u300D\u3002\u30CF\u30FC\u30C9\u306F\u6B63\u5E38\u3067\u3059\u3002</p>
<p>\u30E2\u30CB\u30BF\u3067\u539F\u56E0\u3092\u898B\u3064\u3051\u3001\u30D7\u30ED\u30B0\u30E9\u30E0\u3092\u4FEE\u6B63\u3057\u3066PLC\u306B\u66F8\u304D\u8FBC\u307F\u3001\u52D5\u4F5C\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>
<div class="spec"><b>\u6B63\u3057\u3044\u4ED5\u69D8</b>\uFF1A\u904B\u8EE2PB\uFF08X0\uFF09\u3067\u81EA\u5DF1\u4FDD\u6301\u3001\u505C\u6B62PB\uFF08X1\uFF09\u30FB\u975E\u5E38\u505C\u6B62\uFF08X2\uFF09\u3067\u505C\u6B62\u3002\u904B\u8EE2\u706FY22\u3002\u904B\u8EE2\u4E2D\u304B\u3064\u5F8C\u9000\u7AEF\uFF08X5\uFF09\u3067\u30B3\u30F3\u30D9\u30A2Y20\u3002</div>
<p class="note">\u{1F4A1} \u4FEE\u6B63\u5F8C\u306F <kbd>F4</kbd>\u5909\u63DB \u2192 PLC\u66F8\u8FBC\uFF08\u307E\u305F\u306FRUN\u4E2D\u66F8\u8FBC <kbd>Shift+Alt+F4</kbd>\uFF09\u2192 \u52D5\u4F5C\u78BA\u8A8D\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,prog:Eh()}),tasks:[{t:"\u30E2\u30CB\u30BF\u3067\u539F\u56E0\u3092\u78BA\u8A8D\u3059\u308B",check:le("monitor")},{t:"\u4FEE\u6B63\u7248\u3092PLC\u306B\u66F8\u304D\u8FBC\u3080",check:le("write")},{t:"\u904B\u8EE2\u706F\u3092\u70B9\u706F\u3055\u305B\u308B\uFF08\u5B9F\u6A5F\u78BA\u8A8D\uFF09",check:i=>i.events.has("write")&&i.online.running()&&i.online.plc.getBit("Y22")}],spec:[{press:"X0",expect:{Y22:1,Y20:1}},{set:{X1:0},expect:{Y22:0,Y20:0}},{set:{X1:1},wait:200,expect:{Y22:0}}]},{id:"5-6",ch:5,title:"\u30C7\u30D0\u30A4\u30B9\u691C\u7D22\u3067\u539F\u56E0\u3092\u8FFD\u3046",intro:`<p>\u5927\u304D\u306A\u30D7\u30ED\u30B0\u30E9\u30E0\u3067\u306F\u3001\u76EE\u3067\u63A2\u3059\u306E\u306F\u5927\u5909\u3067\u3059\u3002<b>\u691C\u7D22 \u2192 \u30C7\u30D0\u30A4\u30B9\u691C\u7D22\uFF08Ctrl+F\uFF09</b>\u3084<b>\u30AF\u30ED\u30B9\u30EA\u30D5\u30A1\u30EC\u30F3\u30B9</b>\u3067\u3001\u30C7\u30D0\u30A4\u30B9\u306E\u4F7F\u7528\u7B87\u6240\u306B\u98DB\u3079\u307E\u3059\u3002</p>
<p><b>\u554F\u984C\uFF1A</b>\u30B7\u30EA\u30F3\u30C0\u524D\u9032\uFF08Y21\uFF09\u304CON\u3059\u308B\u305F\u3081\u306E\u6761\u4EF6\u3092\u8ABF\u3079\u307E\u3057\u3087\u3046\u3002\u307E\u305A Y21 \u3092\u691C\u7D22\u3057\u3001\u305D\u306E\u30B3\u30A4\u30EB\u306E\u5DE6\u5074\u306E\u63A5\u70B9\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002\u6B21\u306B\u3001\u305D\u306E\u63A5\u70B9\uFF08M10\u306A\u3069\uFF09\u304C\u3069\u3053\u3067ON\u3059\u308B\u304B\u3092\u3055\u3089\u306B\u691C\u7D22\u2026\u3068<b>\u3055\u304B\u306E\u307C\u308B</b>\u306E\u304C\u539F\u56E0\u8FFD\u8DE1\u306E\u57FA\u672C\u3067\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,prog:bn()}),tasks:[{t:"Y21 \u3092\u691C\u7D22\u3059\u308B",check:le("search:Y21")},{t:"M10 \u3092\u691C\u7D22\u3059\u308B\uFF08\u3055\u304B\u306E\u307C\u308A\uFF09",check:le("search:M10")}],quiz:[{q:"M10\uFF08\u62BC\u51FA\u3057\u5DE5\u7A0B\u4E2D\uFF09\u304CSET\u3055\u308C\u308B\u6761\u4EF6\u306F\uFF1F",opts:["\u904B\u8EE2\u4E2D(M0) \u304B\u3064 \u5230\u7740\u30BB\u30F3\u30B5X3\u306E\u7ACB\u4E0A\u308A","\u524D\u9032\u7AEFX4\u304CON","\u30EA\u30BB\u30C3\u30C8PB X9"],a:0,exp:"M0 \u3068 X3\u306E\u7ACB\u4E0A\u308A\uFF08\u2524\u2191\u251C\uFF09\u3067SET M10\u3002\u524D\u9032\u5B8C\u4E86(M11)\u3068\u5F8C\u9000\u7AEFX5\u3067RST\u3055\u308C\u307E\u3059\u3002"}]},{id:"6-1",ch:6,title:"\u5B9F\u8DF5\uFF1A\u81EA\u52D5\u904B\u8EE2\u30B5\u30A4\u30AF\u30EB\u3092\u4F5C\u308B",intro:`<p>\u3053\u308C\u307E\u3067\u306E\u7DCF\u307E\u3068\u3081\u3067\u3059\u3002\u6A21\u64EC\u88C5\u7F6E\u3092\u81EA\u52D5\u904B\u8EE2\u3059\u308B\u30D7\u30ED\u30B0\u30E9\u30E0\u3092\u30BC\u30ED\u304B\u3089\u4F5C\u308A\u307E\u3057\u3087\u3046\u3002</p>
<div class="spec"><b>\u4ED5\u69D8</b><ol>
<li>\u904B\u8EE2PB\uFF08X0\uFF09\u3067\u904B\u8EE2\u958B\u59CB\u3001\u505C\u6B62PB\uFF08X1\uFF09\u30FB\u975E\u5E38\u505C\u6B62\uFF08X2\uFF09\u3067\u505C\u6B62\u3002\u904B\u8EE2\u4E2D\u306F\u904B\u8EE2\u706FY22\u70B9\u706F</li>
<li>\u904B\u8EE2\u4E2D\u306F\u30B3\u30F3\u30D9\u30A2\uFF08Y20\uFF09\u3092\u56DE\u3059\u3002\u305F\u3060\u3057<b>\u30B7\u30EA\u30F3\u30C0\u5F8C\u9000\u7AEF\uFF08X5\uFF09\u304CON\u306E\u3068\u304D\u3060\u3051</b></li>
<li>\u30EF\u30FC\u30AF\u304C\u5230\u7740\uFF08X3\uFF09\u3057\u305F\u3089\u30B3\u30F3\u30D9\u30A2\u3092\u6B62\u3081\u3001\u30B7\u30EA\u30F3\u30C0\u524D\u9032\uFF08Y21\uFF09</li>
<li>\u524D\u9032\u7AEF\uFF08X4\uFF09\u3067\u5F8C\u9000\u306B\u5207\u308A\u66FF\u3048\u3001\u5F8C\u9000\u7AEF\uFF08X5\uFF09\u306B\u623B\u3063\u305F\u3089\u30B3\u30F3\u30D9\u30A2\u518D\u958B</li>
<li>\u30EF\u30FC\u30AF\u3092\u6D41\u51FA\u3055\u305B\u305A\u306B\u3001\u3059\u3079\u3066\u826F\u54C1\u30B7\u30E5\u30FC\u30C8\u3078\u62BC\u3057\u51FA\u3059</li></ol></div>
<p><b>\u8A2D\u8A08\u306E\u30B3\u30C4</b>\uFF1A\u5DE5\u7A0B\u3092\u300C\u5F85\u6A5F \u2192 \u62BC\u51FA\u3057\u524D\u9032 \u2192 \u5F8C\u9000\u300D\u306E\u3088\u3046\u306B\u5206\u3051\u3001\u5185\u90E8\u30EA\u30EC\u30FCM\u3067\u72B6\u614B\u3092\u8868\u3059\u3068\u5206\u304B\u308A\u3084\u3059\u304F\u306A\u308A\u307E\u3059\u3002</p>
${rf}
<p>\u81EA\u52D5\u5224\u5B9A\u3067\u306F\u3001\u88C5\u7F6E\u3054\u306840\u79D2\u9593\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u3057\u3066\u3001\u62BC\u51FA\u3057\u6570\u30FB\u6D41\u51FA\u6570\u30FB\u30A4\u30F3\u30BF\u30FC\u30ED\u30C3\u30AF\u9055\u53CD\u3092\u30C1\u30A7\u30C3\u30AF\u3057\u307E\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,editor:Hn()}),machineTest:i=>{let t=!1,e=Rh(i,{ms:4e4,script:[{at:500,btn:"start",v:!0},{at:700,btn:"start",v:!1}],everyTick:r=>(r.getBit("Y20")&&r.getBit("Y21")&&(t=!0),t?"\u30B3\u30F3\u30D9\u30A2\u904B\u8EE2\u4E2D\u306B\u30B7\u30EA\u30F3\u30C0\u304C\u524D\u9032\u3057\u307E\u3057\u305F\uFF08\u30A4\u30F3\u30BF\u30FC\u30ED\u30C3\u30AF\u9055\u53CD\uFF09":null)});if(e.fail)return{ok:!1,log:[e.fail]};let n=[`\u62BC\u51FA\u3057\uFF08\u826F\u54C1\uFF09: ${e.m.count.ok} \u500B`,`\u6D41\u51FA: ${e.m.count.over} \u500B`];if(e.viol)return{ok:!1,log:[...n,"\u2716 "+e.viol]};if(!e.plc.getBit("Y22"))return{ok:!1,log:[...n,"\u2716 \u904B\u8EE2\u706FY22\u304C\u70B9\u3044\u3066\u3044\u307E\u305B\u3093"]};if(e.m.count.over>0)return{ok:!1,log:[...n,"\u2716 \u30EF\u30FC\u30AF\u304C\u6D41\u51FA\u3057\u307E\u3057\u305F"]};if(e.m.count.ok<6)return{ok:!1,log:[...n,"\u2716 \u62BC\u51FA\u3057\u6570\u304C\u5C11\u306A\u3059\u304E\u307E\u3059\uFF0840\u79D2\u30676\u500B\u4EE5\u4E0A\uFF09"]};let s=ci(i,[{press:"X0",expect:{Y22:1}},{set:{X1:0},expect:{Y22:0,Y20:0},msg:"\u505C\u6B62PB"}]);return s.ok?{ok:!0,log:[...n,"\u2714 \u6D41\u51FA\u306A\u3057\u30FB\u30A4\u30F3\u30BF\u30FC\u30ED\u30C3\u30AF\u9055\u53CD\u306A\u3057\u30FB\u505C\u6B62OK"]}:{ok:!1,log:[...n,s.fail]}},answer:"\u89E3\u7B54\u4F8B\u306F\u7B2C5\u7AE0\u3067\u4F7F\u3063\u305F\u30D7\u30ED\u30B0\u30E9\u30E0\uFF08M0\u904B\u8EE2\u4E2D\uFF0FM10\u62BC\u51FA\u3057\u5DE5\u7A0B\u4E2D\uFF0FM11\u524D\u9032\u5B8C\u4E86\uFF09\u3067\u3059\u3002\u7B2C3\u7AE03-1\u306E\u30EC\u30C3\u30B9\u30F3\u3067\u30E2\u30CB\u30BF\u3057\u306A\u304C\u3089\u8AAD\u3093\u3067\u307F\u307E\u3057\u3087\u3046\u3002"},{id:"6-2",ch:6,title:"\u5B9F\u8DF5\uFF1A\u7570\u5E38\u51E6\u7406\u3092\u52A0\u3048\u308B",intro:`<p>\u5B9F\u969B\u306E\u8A2D\u5099\u3067\u306F\u3001\u6B63\u5E38\u52D5\u4F5C\u3088\u308A<b>\u7570\u5E38\u51E6\u7406</b>\u306E\u56DE\u8DEF\u306E\u65B9\u304C\u591A\u304F\u306A\u308B\u3053\u3068\u3082\u3042\u308A\u307E\u3059\u3002</p>
<div class="spec"><b>\u4ED5\u69D8</b>\uFF086-1\u306E\u56DE\u8DEF\u306B\u8FFD\u52A0\u3001\u307E\u305F\u306F\u5358\u72EC\u3067\u3082\u53EF\uFF09<ol>
<li>\u904B\u8EE2PB\uFF08X0\uFF09\u3067\u904B\u8EE2\uFF08Y22\u70B9\u706F\uFF09\u3001\u505C\u6B62PB\uFF08X1\uFF09\u30FB\u975E\u5E38\u505C\u6B62\uFF08X2\uFF09\u3067\u505C\u6B62\u3002\u904B\u8EE2\u4E2D\u304B\u3064\u5F8C\u9000\u7AEF\uFF08X5\uFF09\u3067\u30B3\u30F3\u30D9\u30A2Y20</li>
<li>\u30A4\u30F3\u30D0\u30FC\u30BF\u7570\u5E38\uFF08X6\uFF09\u304C\u5165\u3063\u305F\u3089\u904B\u8EE2\u3092\u6B62\u3081\u308B\uFF08Y20\u30FBY22 OFF\uFF09</li>
<li>\u7570\u5E38\u4E2D\u306F\u7570\u5E38\u8868\u793A\u706F\uFF08Y23\uFF09\u3092<b>1\u79D2\u5468\u671F\u3067\u70B9\u6EC5</b>\uFF08\u7279\u6B8A\u30EA\u30EC\u30FC <code>SM412</code>\uFF1D1\u79D2\u30AF\u30ED\u30C3\u30AF\uFF09</li>
<li>\u7570\u5E38\u767A\u751F\u3067\u30D6\u30B6\u30FC\uFF08Y25\uFF09ON\u3002<b>\u30EA\u30BB\u30C3\u30C8PB\uFF08X9\uFF09\u3067\u30D6\u30B6\u30FC\u505C\u6B62</b></li>
<li>\u7570\u5E38\u304C\u89E3\u9664\uFF08X6 OFF\uFF09\u3055\u308C\u308B\u307E\u3067\u306F\u904B\u8EE2PB\u3092\u62BC\u3057\u3066\u3082\u904B\u8EE2\u3057\u306A\u3044</li></ol></div>
<p class="note">\u{1F4A1} \u30D6\u30B6\u30FC\u306F\u300C\u7570\u5E38\u304C\u8D77\u304D\u305F\u77AC\u9593\uFF08X6\u306E\u7ACB\u4E0A\u308A\uFF09\u306BSET\u3001X9\u3067RST\u300D\u306B\u3059\u308B\u3068\u3001\u7570\u5E38\u304C\u7D9A\u3044\u3066\u3044\u3066\u3082\u6B62\u3081\u3089\u308C\u307E\u3059\u3002</p>`,setup:i=>xe(i,{connected:!0,run:!0,editor:Hn()}),spec:[{press:"X0",expect:{Y22:1,Y20:1}},{set:{X6:1},expect:{Y20:0,Y22:0,Y25:1},msg:"\u7570\u5E38\u3067\u505C\u6B62\u30FB\u30D6\u30B6\u30FC"},{wait:600,note:"\u70B9\u6EC5\u306E\u78BA\u8A8D\uFF080.5\u79D2\u305A\u3064ON/OFF\uFF09"},{custom:"blink"},{press:"X9",expect:{Y25:0},msg:"\u30EA\u30BB\u30C3\u30C8\u3067\u30D6\u30B6\u30FC\u505C\u6B62"},{press:"X0",expect:{Y22:0},msg:"\u7570\u5E38\u4E2D\u306F\u904B\u8EE2\u3057\u306A\u3044"},{set:{X6:0},wait:1100,expect:{Y23:0},msg:"\u7570\u5E38\u89E3\u9664\u3067\u6D88\u706F"},{press:"X0",expect:{Y22:1,Y20:1},msg:"\u518D\u904B\u8EE2"}]}];function Ph(i,t){if(i.id==="6-2"){let e=i.spec,n=e.findIndex(h=>h.custom==="blink"),s=e.slice(0,n),r=e.slice(n+1),o=ci(t,s);if(!o.ok)return o;let a=[];for(let h=0;h<=1200;h+=100){let u=ci(t,[...s,{wait:h}]);if(!u.ok)return u;a.push(af(t,[...s,{wait:h}],"Y23"))}let l=a.filter(Boolean).length;if(l===0||l===a.length)return{ok:!1,log:[...o.log,`\u2716 \u7570\u5E38\u8868\u793A\u706FY23\u304C\u70B9\u6EC5\u3057\u3066\u3044\u307E\u305B\u3093\uFF081.2\u79D2\u9593\u305A\u3063\u3068${l?"ON":"OFF"}\uFF09`],fail:"Y23\u304C\u70B9\u6EC5\u3057\u3066\u3044\u306A\u3044"};let c=ci(t,[...s,...r]);return{...c,log:[...o.log,"  \u2714 Y23\u304C\u70B9\u6EC5\u3057\u3066\u3044\u308B",...c.log.slice(o.log.length)]}}return ci(t,i.spec)}function af(i,t,e){let n=0;return ci(i,[...t,{expect:{}}]),n=ci(i,[...t,{expect:{[e]:1}}]).ok?1:0,n}function zs(i,t){let e=_("div",{class:"quiz"}),n=i.map(()=>!1);return i.forEach((s,r)=>{let o=_("div",{class:"quiz-exp hidden"}),a=_("div",{class:"quiz-opts"});s.opts.forEach((l,c)=>{let h=_("button",{class:"quiz-opt"},l);h.onclick=()=>{n[r]||(c===s.a?(h.classList.add("correct"),n[r]=!0,o.innerHTML="\u2B55 \u6B63\u89E3\uFF01 "+(s.exp||""),o.className="quiz-exp ok",n.every(Boolean)&&t&&t()):(h.classList.add("wrong"),o.innerHTML="\u274C \u3082\u3046\u4E00\u5EA6\u8003\u3048\u3066\u307F\u307E\u3057\u3087\u3046"+(s.hint?"\uFF1A"+s.hint:""),o.className="quiz-exp ng"))},a.appendChild(h)}),e.appendChild(_("div",{class:"quiz-q"},_("div",{class:"q"},`Q${r+1}. ${s.q}`),a,o))}),e.isDone=()=>n.every(Boolean),e}function lf(i,t){let e=_("div",{class:"quiz"}),n=i.map(()=>!1);return i.forEach((s,r)=>{let o=_("input",{class:"dev-in"}),a=_("div",{class:"quiz-exp hidden"});o.addEventListener("keydown",c=>c.stopPropagation());let l=_("button",{class:"btn small",onclick:()=>{o.value.trim()===s.a?(n[r]=!0,a.className="quiz-exp ok",a.innerHTML="\u2B55 \u6B63\u89E3\uFF01 "+(s.exp||""),n.every(Boolean)&&t()):(a.className="quiz-exp ng",a.textContent="\u274C \u9055\u3044\u307E\u3059\u3002\u3082\u3046\u4E00\u5EA6\u78BA\u8A8D\u3057\u307E\u3057\u3087\u3046")}},"\u56DE\u7B54");e.appendChild(_("div",{class:"quiz-q"},_("div",{class:"q"},s.q),_("div",{class:"form-row"},o,l),a))}),e.isDone=()=>n.every(Boolean),e}function Yr(i,t,e,{runTest:n,next:s,chapterTitle:r}={}){i.innerHTML="",i.classList.remove("hidden");let o={quiz:!t.quiz,quizInput:!t.quizInput,test:!(t.spec||t.machineTest),tasks:!t.tasks},a=_("div",{class:"ls-head"},_("div",{class:"ls-ch"},r||""),_("div",{class:"ls-title"},`${t.id}  ${t.title}`),en.done(t.id)?_("span",{class:"badge ok"},"\u4FEE\u4E86"):null),l=_("div",{class:"ls-body"});l.appendChild(_("div",{class:"ls-intro",html:t.intro||""}));let c=[];if(t.tasks){let f=_("ul",{class:"tasks"});c=t.tasks.map(p=>{let v=_("li",{},_("span",{class:"tick"},"\u2610"),_("span",{},p.t));return f.appendChild(v),v}),l.appendChild(_("h4",{},"\u2705 \u3084\u308B\u3053\u3068")),l.appendChild(f)}let h=_("div",{class:"ls-done hidden"}),u=()=>{if(!(o.quiz&&o.quizInput&&o.test&&o.tasks)||!h.classList.contains("hidden"))return;let f=en.mark(t.id);h.classList.remove("hidden"),h.innerHTML="",h.append(_("div",{},"\u{1F389} \u30EC\u30C3\u30B9\u30F3\u5B8C\u4E86\uFF01"),s?_("button",{class:"btn primary",onclick:s},"\u6B21\u306E\u30EC\u30C3\u30B9\u30F3\u3078 \u25B6"):null),f&&Nt(`\u30EC\u30C3\u30B9\u30F3 ${t.id} \u4FEE\u4E86\uFF01`,"ok")};if(t.quiz&&(l.appendChild(_("h4",{},"\u2753 \u78BA\u8A8D\u30AF\u30A4\u30BA")),l.appendChild(zs(t.quiz,()=>{o.quiz=!0,u()}))),t.quizInput&&(l.appendChild(_("h4",{},"\u2753 \u78BA\u8A8D\u554F\u984C")),l.appendChild(lf(t.quizInput,()=>{o.quizInput=!0,u()}))),n){let f=_("pre",{class:"test-log hidden"}),p=_("button",{class:"btn primary",onclick:()=>{let v=n();f.classList.remove("hidden"),f.className="test-log "+(v.ok?"ok":"ng"),f.textContent=(v.ok?`\u25CE \u5408\u683C\uFF01\u4ED5\u69D8\u3069\u304A\u308A\u52D5\u4F5C\u3057\u307E\u3057\u305F

`:`\xD7 \u4E0D\u5408\u683C

`)+v.log.join(`
`),v.ok&&(o.test=!0,u())}},"\u25B6 \u81EA\u52D5\u5224\u5B9A");if(l.appendChild(_("h4",{},"\u{1F9EA} \u81EA\u52D5\u5224\u5B9A")),l.appendChild(_("p",{class:"note"},"\u30A8\u30C7\u30A3\u30BF\u306E\u30D7\u30ED\u30B0\u30E9\u30E0\uFF08\u5909\u63DB\u6E08\u307F\uFF09\u3092\u3001\u4ED5\u69D8\u3069\u304A\u308A\u306E\u5165\u529B\u30D1\u30BF\u30FC\u30F3\u3067\u8A66\u9A13\u3057\u307E\u3059\u3002")),l.appendChild(p),l.appendChild(f),t.answer){let v=_("div",{class:"answer hidden",html:t.answer});l.appendChild(_("button",{class:"link",onclick:()=>v.classList.toggle("hidden")},"\u89E3\u7B54\u4F8B\u3092\u898B\u308B \u25BC")),l.appendChild(v)}}l.appendChild(h),i.append(a,l);let d=setInterval(()=>{if(!document.body.contains(i)){clearInterval(d);return}if(!t.tasks)return;let f=!0;t.tasks.forEach((p,v)=>{let g=!1;try{g=!!p.check(e)}catch{g=!1}g&&(p._done=!0),g=g||p._done,c[v].classList.toggle("ok",g),c[v].firstChild.textContent=g?"\u2611":"\u2610",g||(f=!1)}),f&&!o.tasks&&(o.tasks=!0,u())},300);return t.tasks&&t.tasks.forEach(f=>{f._done=!1}),u(),{stop:()=>clearInterval(d)}}var Lh={R0:"R",S0:"S",T0:"T",R1:"R",S1:"S",T1:"T",L11:"R",L21:"S",IR:"R",IS:"S",IT:"T",U:"U",V:"V",W:"W",MCA1:"R",MCA2:"S",THR95:"R",THR96:"R",PE:"E"},qr=class{constructor(){this.plc=new kn,this.plc.load(bn()),this.m=new li,this.m.autoSupply=!0,this.reset()}reset(t={}){this.faults={...t},this.elb=!0,this.cp1=!0,this.cp2=!0,this.cp3=!0,this.plcSwitch=t.plcStop?"STOP":"RUN",this.invAlarm=!1,this.invCode="",this.thrTrip=!1,this.valveOpen=!t.airLow,this.invRunT=0,this.pumpRunT=0,this.m.reset(),this.plc.clearDevices(!1),this.x1flick=!0,this.log=[],this.t=0,t.sensorShort&&(this.cp2=!1)}calc(){let t=this.faults,e=this.m,n={};n.ac=this.elb,n.ctrl=n.ac&&this.cp1,n.dc=n.ctrl?24:0,n.p2=n.dc&&this.cp2?24:0,n.comO=n.p2&&!t.f1Blown?24:0,n.plcPower=n.ctrl,n.plcRun=n.plcPower&&this.plcSwitch==="RUN",n.invPower=n.ac&&this.cp3;let s=e.sensors(),r={X0:e.btn.start,X1:!e.btn.stop&&(!t.x1Loose||this.x1flick),X2:!e.btn.estop,X3:s.ph1&&!t.ph1Cable,X4:s.fwd,X5:s.back&&!t.sw5Shift,X6:this.invAlarm,X7:this.thrTrip,X8:e.btn.auto,X9:e.btn.reset,XA:s.ph2};n.closed=r,n.sensorLed={ph1:n.p2&&!t.ph1Cable,ph2:!!n.p2,ph1Det:n.p2&&!t.ph1Cable&&s.ph1,ph2Det:n.p2&&s.ph2,sw4:n.p2&&s.fwd,sw5:n.p2&&s.back&&!t.sw5Shift},n.X={};for(let o in r)n.X[o]=!!(n.p2&&r[o]);n.Yint={};for(let o of["Y20","Y21","Y22","Y23","Y24","Y25"])n.Yint[o]=n.plcRun&&!!this.plc.getBit(o);n.Yv={};for(let o in n.Yint)n.Yv[o]=n.Yint[o]&&n.comO?24:0;return n.cr1Led=n.Yv.Y20>0,n.cr1=n.cr1Led&&!t.cr1Open,n.cr2=n.Yv.Y24>0,n.sol=n.Yv.Y21>0,n.lampRun=n.Yv.Y22>0,n.lampAlarm=n.Yv.Y23>0,n.buzzer=n.Yv.Y25>0,n.mc=n.ctrl&&n.cr2&&!this.thrTrip,n.invRun=n.invPower&&n.cr1&&!this.invAlarm,n.air=this.valveOpen?.5:.05,n}step(t){this.t+=t;let e=this.faults;e.x1Loose&&this.x1flick&&Math.random()<t/5e3&&(this.x1flick=!1),e.x1Loose&&!this.x1flick&&Math.random()<t/150&&(this.x1flick=!0);let n=this.calc();for(let s in n.X)this.plc.setBit(s,n.X[s]);n.plcRun&&this.plc.scan(t),n=this.calc(),n.invRun&&e.invOC&&(this.invRunT+=t,this.invRunT>1500&&(this.invAlarm=!0,this.invCode="E.OC1",this.invRunT=0)),n.mc&&e.thrOver&&(this.pumpRunT+=t,this.pumpRunT>2500&&(this.thrTrip=!0,this.pumpRunT=0)),e.sensorShort&&this.cp2&&(this.cp2=!1,this.onEvent&&this.onEvent("cp2retrip")),n=this.calc(),this.state=n,this.m.step(t,{conveyor:n.invRun&&!e.invOC,sol:n.sol,air:this.valveOpen?1:0,pump:n.mc,lampRun:n.lampRun,lampAlarm:n.lampAlarm,buzzer:n.buzzer}),e.invOC&&n.invRun&&(this.m.convRunning=!1)}resetInverter(){return this.invAlarm?(this.invAlarm=!1,this.invCode="",this.faults.invOC?"\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3057\u305F\u3002\u2026\u539F\u56E0\uFF08\u6A5F\u68B0\u306E\u62D8\u675F\uFF09\u304C\u6B8B\u3063\u3066\u3044\u308B\u3068\u3001\u904B\u8EE2\u3059\u308B\u3068\u518D\u3073\u30C8\u30EA\u30C3\u30D7\u3057\u307E\u3059":"\u30A4\u30F3\u30D0\u30FC\u30BF\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3057\u305F"):"\u30A4\u30F3\u30D0\u30FC\u30BF\u306F\u7570\u5E38\u3067\u306F\u3042\u308A\u307E\u305B\u3093"}resetThr(){return this.thrTrip?(this.thrTrip=!1,this.faults.thrOver?"\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3057\u305F\u3002\u2026\u904E\u8CA0\u8377\u306E\u539F\u56E0\u304C\u6B8B\u3063\u3066\u3044\u308B\u3068\u518D\u3073\u30C8\u30EA\u30C3\u30D7\u3057\u307E\u3059":"\u30B5\u30FC\u30DE\u30EB\u30EA\u30EC\u30FC\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3057\u305F"):"\u30B5\u30FC\u30DE\u30EB\u30EA\u30EC\u30FC\u306F\u30C8\u30EA\u30C3\u30D7\u3057\u3066\u3044\u307E\u305B\u3093"}nodeOf(t){return Ki[t]?Ki[t].node:null}node(t){let e=this.state||this.calc(),n=s=>({sys:"AC",ph:Lh[t],live:s});switch(t){case"R0":case"S0":case"T0":return n(!0);case"R1":case"S1":case"T1":return n(e.ac);case"L11":case"L21":return n(e.ctrl);case"IR":case"IS":case"IT":return n(e.invPower);case"U":case"V":case"W":return{sys:"AC",ph:Lh[t],live:e.invRun,inv:!0};case"THR95":return n(e.ctrl&&e.cr2);case"THR96":return n(e.ctrl&&e.cr2&&!this.thrTrip);case"MCA1":return n(e.ctrl&&e.cr2&&!this.thrTrip);case"MCA2":return n(e.ctrl);case"PE":return{sys:"AC",ph:"E",live:!0};case"P":return{sys:"DC",v:e.dc};case"N":return{sys:"DC",v:0,ok:e.dc>0};case"P2":return{sys:"DC",v:e.p2};case"COMO":return{sys:"DC",v:e.comO};case"STF":return{sys:"DCI",v:e.invPower&&!e.cr1?24:0};case"SD":return{sys:"DCI",v:0}}return/^X[0-9A]$/.test(t)?e.p2?{sys:"DC",v:e.closed[t]?.6:23.2}:{sys:"DC",v:0}:/^Y2[0-5]$/.test(t)?{sys:"DC",v:e.Yv[t]}:{sys:"NONE"}}measure(t,e,n){let s=this.nodeOf(t),r=this.nodeOf(e);if(!s||!r)return{text:"----"};let o=this.state||this.calc(),a=(h,u=.01)=>h*(1+(Math.random()-.5)*u);if(n==="OHM"){if(o.ac)return{text:"\u901A\u96FB\u4E2D",warn:"\u26A0 \u901A\u96FB\u4E2D\u306B\u62B5\u6297\uFF08\u03A9\uFF09\u30EC\u30F3\u30B8\u3067\u6E2C\u3063\u3066\u306F\u3044\u3051\u307E\u305B\u3093\uFF01\u30C6\u30B9\u30BF\u30FC\u306E\u6545\u969C\u30FB\u611F\u96FB\u306E\u539F\u56E0\u306B\u306A\u308A\u307E\u3059\u3002ELB\u3092OFF\u306B\u3057\u3066\u304B\u3089\u6E2C\u5B9A\u3057\u307E\u3059\u3002"};let h=this.resistance(s,r);return{text:h===null?"O.L":h<10?h.toFixed(1)+" \u03A9":Math.round(h)+" \u03A9"}}let l=this.node(s),c=this.node(r);if(l.sys==="AC"&&c.sys==="AC"){let h=0;return l.live&&c.live&&l.ph!==c.ph&&(l.ph==="E"||c.ph==="E"?(h=(l.ph==="E"?c.ph:l.ph)==="S"?0:202,(l.inv||c.inv)&&(h=0)):l.inv||c.inv?h=l.inv&&c.inv?195:0:h=202),n==="ACV"?{text:h?a(h).toFixed(0)+" V~":"0.0 V~"}:{text:"0.0 V",warn:h?"DC\u30EC\u30F3\u30B8\u3067\u306F\u4EA4\u6D41\u306F\u6E2C\u308C\u307E\u305B\u3093\uFF080V\u306B\u898B\u3048\u308B\uFF09\u3002ACV\u30EC\u30F3\u30B8\u306B\u5207\u308A\u66FF\u3048\u307E\u3057\u3087\u3046\u3002":null}}if(l.sys==="DC"&&c.sys==="DC"||l.sys==="DCI"&&c.sys==="DCI"){let h=l.v-c.v;return n==="DCV"?{text:(Math.abs(h)<.05?"0.00":a(h,.004).toFixed(2))+" V"}:{text:"0.0 V~",warn:Math.abs(h)>1?"AC\u30EC\u30F3\u30B8\u3067\u306F\u76F4\u6D41\u306F\u6B63\u3057\u304F\u6E2C\u308C\u307E\u305B\u3093\u3002DCV\u30EC\u30F3\u30B8\u306B\u5207\u308A\u66FF\u3048\u307E\u3057\u3087\u3046\u3002":null}}return{text:n==="DCV"?"0.00 V":"0.0 V~",warn:"\u7CFB\u7D71\u304C\u9055\u3046\uFF08\u4EA4\u6D41\u3068\u76F4\u6D41\u306A\u3069\uFF092\u70B9\u3092\u6E2C\u3063\u3066\u3044\u307E\u3059\u3002\u540C\u3058\u56DE\u8DEF\u306E\uFF0B\u3068\uFF0D\uFF08\u76F8\u3068\u76F8\uFF09\u3092\u6E2C\u308A\u307E\u3057\u3087\u3046\u3002"}}resistance(t,e){if(t===e)return .1;let n=this.faults,s=[t,e].sort().join("|"),r={"N|Y20":n.cr1Open?null:640,"N|Y24":640,"N|Y21":470,"N|Y22":1200,"N|Y23":1200,"N|Y25":900,"COMO|P2":n.f1Blown?null:.2,"P|P2":this.cp2?.1:null,"THR95|THR96":this.thrTrip?null:.1,"MCA1|MCA2":180,"U|V":4.2,"V|W":4.2,"U|W":4.2,"R1|R0":this.elb?.1:null,"S0|S1":this.elb?.1:null,"T0|T1":this.elb?.1:null};return s in r?r[s]:n.sensorShort&&s==="N|P2"?.3:null}},Ki={ELB_R0:{node:"R0",label:"ELB \u4E00\u6B21\u5074 R"},ELB_S0:{node:"S0",label:"ELB \u4E00\u6B21\u5074 S"},ELB_T0:{node:"T0",label:"ELB \u4E00\u6B21\u5074 T"},ELB_R1:{node:"R1",label:"ELB \u4E8C\u6B21\u5074 R"},ELB_S1:{node:"S1",label:"ELB \u4E8C\u6B21\u5074 S"},ELB_T1:{node:"T1",label:"ELB \u4E8C\u6B21\u5074 T"},CP1_1:{node:"L11",label:"CP1 \u4E8C\u6B21\u5074 L11"},CP1_2:{node:"L21",label:"CP1 \u4E8C\u6B21\u5074 L21"},CP3_R:{node:"IR",label:"CP3 \u4E8C\u6B21\u5074 R"},CP3_S:{node:"IS",label:"CP3 \u4E8C\u6B21\u5074 S"},CP3_T:{node:"IT",label:"CP3 \u4E8C\u6B21\u5074 T"},PS_L:{node:"L11",label:"24V\u96FB\u6E90 \u5165\u529B L"},PS_N:{node:"L21",label:"24V\u96FB\u6E90 \u5165\u529B N"},PS_P:{node:"P",label:"24V\u96FB\u6E90 \u51FA\u529B +V"},PS_M:{node:"N",label:"24V\u96FB\u6E90 \u51FA\u529B \u2212V(0V)"},CP2_1:{node:"P",label:"CP2 \u4E00\u6B21\u5074(+24V)"},CP2_2:{node:"P2",label:"CP2 \u4E8C\u6B21\u5074(+24V I/O)"},F1_1:{node:"P2",label:"\u30D2\u30E5\u30FC\u30BAF1 \u5165"},F1_2:{node:"COMO",label:"\u30D2\u30E5\u30FC\u30BAF1 \u51FA"},IN_COM:{node:"P2",label:"\u5165\u529B\u30E6\u30CB\u30C3\u30C8 COM"},IN_X0:{node:"X0",label:"\u5165\u529B X0"},IN_X1:{node:"X1",label:"\u5165\u529B X1"},IN_X2:{node:"X2",label:"\u5165\u529B X2"},IN_X3:{node:"X3",label:"\u5165\u529B X3"},IN_X4:{node:"X4",label:"\u5165\u529B X4"},IN_X5:{node:"X5",label:"\u5165\u529B X5"},IN_X6:{node:"X6",label:"\u5165\u529B X6"},IN_X7:{node:"X7",label:"\u5165\u529B X7"},OUT_COM:{node:"COMO",label:"\u51FA\u529B\u30E6\u30CB\u30C3\u30C8 COM"},OUT_Y20:{node:"Y20",label:"\u51FA\u529B Y20"},OUT_Y21:{node:"Y21",label:"\u51FA\u529B Y21"},OUT_Y22:{node:"Y22",label:"\u51FA\u529B Y22"},OUT_Y23:{node:"Y23",label:"\u51FA\u529B Y23"},OUT_Y24:{node:"Y24",label:"\u51FA\u529B Y24"},OUT_Y25:{node:"Y25",label:"\u51FA\u529B Y25"},CR1_A1:{node:"Y20",label:"CR1 \u30B3\u30A4\u30EB A1(+)"},CR1_A2:{node:"N",label:"CR1 \u30B3\u30A4\u30EB A2(\u2212)"},CR2_A1:{node:"Y24",label:"CR2 \u30B3\u30A4\u30EB A1(+)"},CR2_A2:{node:"N",label:"CR2 \u30B3\u30A4\u30EB A2(\u2212)"},MC_A1:{node:"MCA1",label:"MC1 \u30B3\u30A4\u30EB A1"},MC_A2:{node:"MCA2",label:"MC1 \u30B3\u30A4\u30EB A2"},THR_95:{node:"THR95",label:"THR 95"},THR_96:{node:"THR96",label:"THR 96"},INV_R:{node:"IR",label:"INV \u96FB\u6E90 R/L1"},INV_S:{node:"IS",label:"INV \u96FB\u6E90 S/L2"},INV_T:{node:"IT",label:"INV \u96FB\u6E90 T/L3"},INV_U:{node:"U",label:"INV \u51FA\u529B U"},INV_V:{node:"V",label:"INV \u51FA\u529B V"},INV_W:{node:"W",label:"INV \u51FA\u529B W"},INV_STF:{node:"STF",label:"INV \u5236\u5FA1\u7AEF\u5B50 STF"},INV_SD:{node:"SD",label:"INV \u5236\u5FA1\u7AEF\u5B50 SD"},TB_1:{node:"P2",label:"TB1-1 +24V"},TB_2:{node:"N",label:"TB1-2 0V"},TB_3:{node:"X0",label:"TB1-3 X0 \u904B\u8EE2PB"},TB_4:{node:"X1",label:"TB1-4 X1 \u505C\u6B62PB"},TB_5:{node:"X2",label:"TB1-5 X2 \u975E\u5E38\u505C\u6B62"},TB_6:{node:"P2",label:"TB1-6 PH1 \u8336(+24V)"},TB_7:{node:"N",label:"TB1-7 PH1 \u9752(0V)"},TB_8:{node:"X3",label:"TB1-8 PH1 \u9ED2(X3)"},TB_9:{node:"X5",label:"TB1-9 SW2 (X5)"},TB_10:{node:"Y21",label:"TB1-10 SOL1 +"},TB_11:{node:"N",label:"TB1-11 SOL1 \u2212"},PE:{node:"PE",label:"\u63A5\u5730\u7AEF\u5B50\uFF08PE\uFF09"}},Ih=[{id:"1-4",title:"\u88C5\u7F6E\u304C\u5168\u304F\u52D5\u304B\u306A\u3044\uFF08\u30BB\u30F3\u30B5\u3082\u5149\u3089\u306A\u3044\uFF09",faults:{sensorShort:!0},report:"\u671D\u3001\u30AA\u30DA\u30EC\u30FC\u30BF\u304C\u904B\u8EE2\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u3082\u88C5\u7F6E\u304C\u52D5\u304B\u306A\u3044\u3002\u3088\u304F\u898B\u308B\u3068\u30BB\u30F3\u30B5\u306E\u30E9\u30F3\u30D7\u3082\u5168\u90E8\u6D88\u3048\u3066\u3044\u308B\u3002\u524D\u65E5\u306E\u5915\u65B9\u3001\u30BB\u30F3\u30B5\u5468\u308A\u306E\u914D\u7DDA\u3092\u76F4\u3057\u305F\u3089\u3057\u3044\u3002",hints:["PLC\u306E\u5165\u529B\u30E6\u30CB\u30C3\u30C8\u306ELED\u306F\u3069\u3046\u306A\u3063\u3066\u3044\u308B\uFF1F","24V\u96FB\u6E90\u306E\u51FA\u529B\uFF08+V\u301C\u2212V\uFF09\u3092\u6E2C\u3063\u3066\u307F\u3088\u3046","CP2\uFF08DC24V\u7528\u30B5\u30FC\u30AD\u30C3\u30C8\u30D7\u30ED\u30C6\u30AF\u30BF\uFF09\u306E\u30EC\u30D0\u30FC\u306E\u4F4D\u7F6E\u306F\uFF1F"],q:"\u539F\u56E0\u3068\u3057\u3066\u6B63\u3057\u3044\u3082\u306E\u306F\uFF1F",opts:["PLC\u306ECPU\u6545\u969C","24V I/O\u56DE\u8DEF\u306E\u77ED\u7D61\u3067CP2\u304C\u30C8\u30EA\u30C3\u30D7\u3057\u305F","ELB\uFF08\u6F0F\u96FB\u906E\u65AD\u5668\uFF09\u304C\u30C8\u30EA\u30C3\u30D7\u3057\u305F","\u30A4\u30F3\u30D0\u30FC\u30BF\u306E\u6545\u969C"],a:1,exp:"24V\u96FB\u6E90\u306E\u51FA\u529B\u306F24V\u3042\u308B\u304C\u3001CP2\u306E\u4E8C\u6B21\u5074\u304C0V\u3002CP2\u304C\u30C8\u30EA\u30C3\u30D7\u3057\u3066\u30BB\u30F3\u30B5\u30FB\u5165\u529B\u56DE\u8DEF\u306B\u96FB\u6C17\u304C\u6765\u3066\u3044\u306A\u3044\u3002<b>\u539F\u56E0\uFF08\u77ED\u7D61\uFF1D\u914D\u7DDA\u306E\u88AB\u8986\u7834\u308C\u30FB\u565B\u307F\u8FBC\u307F\uFF09\u3092\u63A2\u3057\u3066\u76F4\u3055\u305A\u306B\u30EA\u30BB\u30C3\u30C8\u3059\u308B\u3068\u3001\u3059\u3050\u518D\u30C8\u30EA\u30C3\u30D7\u3057\u307E\u3059</b>\u3002\u524D\u65E5\u306B\u89E6\u3063\u305F\u7B87\u6240\u304B\u3089\u78BA\u8A8D\u3059\u308B\u306E\u304C\u8FD1\u9053\u3067\u3059\u3002",fix:i=>(i.faults.sensorShort=!1,"\u77ED\u7D61\u7B87\u6240\uFF08\u30BB\u30F3\u30B5\u30B1\u30FC\u30D6\u30EB\u306E\u565B\u307F\u8FBC\u307F\uFF09\u3092\u4FEE\u7406\u3057\u307E\u3057\u305F\u3002CP2\u306E\u30EC\u30D0\u30FC\u3092ON\u306B\u623B\u3057\u3066\u304F\u3060\u3055\u3044\uFF08CP2\u3092\u30AF\u30EA\u30C3\u30AF\u2192\u30EA\u30BB\u30C3\u30C8\uFF09\u3002")},{id:"1-5",title:"\u904B\u8EE2\u706F\u306F\u70B9\u304F\u306E\u306B\u30B3\u30F3\u30D9\u30A2\u304C\u52D5\u304B\u306A\u3044",faults:{cr1Open:!0},report:"\u904B\u8EE2\u30DC\u30BF\u30F3\u3092\u62BC\u3059\u3068\u904B\u8EE2\u8868\u793A\u706F\u306F\u70B9\u304F\u3002\u3067\u3082\u30B3\u30F3\u30D9\u30A2\u304C\u307E\u3063\u305F\u304F\u52D5\u304B\u306A\u3044\u3002\u30A4\u30F3\u30D0\u30FC\u30BF\u306E\u8868\u793A\u306F\u300C0.00\u300D\u306E\u307E\u307E\u3002",hints:["PLC\u306E\u51FA\u529B Y20 \u306ELED\u306F\u70B9\u3044\u3066\u3044\u308B\uFF1F","\u4E2D\u7D99\u30EA\u30EC\u30FCCR1\u306ELED\u306F\uFF1F \u52D5\u4F5C\u8868\u793A\uFF08\u6A5F\u68B0\u5F0F\u306E\u7A93\uFF09\u306F\uFF1F","CR1\u306E\u30B3\u30A4\u30EB\u7AEF\u5B50 A1-A2 \u306E\u96FB\u5727\u3092\u6E2C\u308D\u3046\u3002\u96FB\u6E90OFF\u3067\u30B3\u30A4\u30EB\u62B5\u6297\u3082"],q:"\u539F\u56E0\u3068\u3057\u3066\u6B63\u3057\u3044\u3082\u306E\u306F\uFF1F",opts:["PLC\u306E\u30D7\u30ED\u30B0\u30E9\u30E0\u4E0D\u826F","\u4E2D\u7D99\u30EA\u30EC\u30FCCR1\u306E\u4E0D\u826F\uFF08\u30B3\u30A4\u30EB\u65AD\u7DDA\uFF09","\u30B3\u30F3\u30D9\u30A2\u30E2\u30FC\u30BF\u306E\u713C\u640D","\u904B\u8EE2\u62BC\u30DC\u30BF\u30F3\u306E\u6545\u969C"],a:1,exp:"Y20\u306E\u51FA\u529BLED\u3082CR1\u306ELED\u3082\u70B9\u304D\u3001\u30B3\u30A4\u30EB\u306B24V\u304C\u6765\u3066\u3044\u308B\u306E\u306B\u63A5\u70B9\u304C\u52D5\u304B\u306A\u3044 \u2192 \u30EA\u30EC\u30FC\u672C\u4F53\u306E\u4E0D\u826F\u3002LED\u306F\u30B3\u30A4\u30EB\u3068\u4E26\u5217\u306A\u306E\u3067\u300CLED\u304C\u70B9\u3044\u3066\u3044\u308B\uFF1D\u30EA\u30EC\u30FC\u304C\u52D5\u3044\u3066\u3044\u308B\u300D\u3068\u306F\u9650\u308A\u307E\u305B\u3093\u3002\u96FB\u6E90OFF\u3067\u30B3\u30A4\u30EB\u62B5\u6297\u3092\u6E2C\u308B\u3068O.L\uFF08\u65AD\u7DDA\uFF09\u3002\u540C\u578B\u306E\u30EA\u30EC\u30FC\u3068\u5DEE\u3057\u66FF\u3048\u307E\u3059\uFF08\u30BD\u30B1\u30C3\u30C8\u5F0F\u306A\u306E\u3067\u4EA4\u63DB\u306F\u7C21\u5358\uFF09\u3002",fix:i=>(i.faults.cr1Open=!1,"\u4E2D\u7D99\u30EA\u30EC\u30FCCR1\u3092\u65B0\u54C1\u306B\u4EA4\u63DB\u3057\u307E\u3057\u305F\u3002")},{id:"1-6",title:"\u30B3\u30F3\u30D9\u30A2\u306F\u52D5\u304F\u304C\u30B7\u30EA\u30F3\u30C0\u304C\u51FA\u306A\u3044",faults:{airLow:!0},report:"\u30EF\u30FC\u30AF\u304C\u30BB\u30F3\u30B5\u4F4D\u7F6E\u3067\u6B62\u307E\u308A\u3001\u305D\u306E\u307E\u307E\u88C5\u7F6E\u304C\u6B62\u307E\u3063\u3066\u3044\u308B\u3002\u30B7\u30EA\u30F3\u30C0\u304C\u524D\u9032\u3057\u306A\u3044\u3002\u96FB\u78C1\u5F01\u306E\u30E9\u30F3\u30D7\u306F\u70B9\u3044\u3066\u3044\u308B\u3088\u3046\u3060\u3002",hints:["\u51FA\u529BY21\u306ELED\u3068\u3001\u96FB\u78C1\u5F01SOL1\u306E\u30E9\u30F3\u30D7\u3092\u78BA\u8A8D","FRL\uFF08\u30A8\u30A2\u30D5\u30A3\u30EB\u30BF\u30FB\u30EC\u30AE\u30E5\u30EC\u30FC\u30BF\uFF09\u306E\u5727\u529B\u8A08\u306F\u4F55MPa\uFF1F","\u96FB\u6C17\u304C\u6765\u3066\u3044\u308B\u306E\u306B\u52D5\u304B\u306A\u3044 \u2192 \u7A7A\u6C17\u5074\u3092\u7591\u3046"],q:"\u539F\u56E0\u3068\u3057\u3066\u6B63\u3057\u3044\u3082\u306E\u306F\uFF1F",opts:["\u96FB\u78C1\u5F01\u3078\u306E\u914D\u7DDA\u306E\u65AD\u7DDA","\u30A8\u30A2\u5727\u306E\u4F4E\u4E0B\uFF08\u4F9B\u7D66\u30D0\u30EB\u30D6\u304C\u9589\u3058\u3066\u3044\u308B\uFF09","\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1\u306E\u4F4D\u7F6E\u30BA\u30EC","PLC\u51FA\u529B\u30E6\u30CB\u30C3\u30C8\u306E\u6545\u969C"],a:1,exp:"\u96FB\u78C1\u5F01\u306E\u30E9\u30F3\u30D7\u304C\u70B9\u3044\u3066\u3044\u308B\uFF1D\u96FB\u6C17\u306F\u6765\u3066\u3044\u308B\u3002\u5727\u529B\u8A08\u304C0.05MPa\u7A0B\u5EA6\u3057\u304B\u306A\u304F\u3001\u30A8\u30A2\u304C\u6765\u3066\u3044\u306A\u3044\u3002\u5143\u306E\u30DC\u30FC\u30EB\u30D0\u30EB\u30D6\u304C\u9589\u3058\u3066\u3044\u305F\u3002\u901A\u5E38\u306F0.4\u301C0.5MPa\u7A0B\u5EA6\u3002\u300C\u96FB\u6C17\u300D\u3068\u300C\u7A7A\u6C17\u300D\u3092\u5207\u308A\u5206\u3051\u308B\u306E\u304C\u30DD\u30A4\u30F3\u30C8\u3002",fix:i=>(i.valveOpen=!0,i.faults.airLow=!1,"FRL\u306E\u4F9B\u7D66\u30D0\u30EB\u30D6\u3092\u958B\u3051\u307E\u3057\u305F\uFF08\u5727\u529B 0.5MPa\uFF09\u3002")},{id:"1-7",title:"\u7A81\u7136\u30B3\u30F3\u30D9\u30A2\u304C\u6B62\u307E\u308A\u3001\u7570\u5E38\u706F\u304C\u70B9\u6EC5",faults:{invOC:!0},report:"\u904B\u8EE2\u4E2D\u3001\u30B3\u30F3\u30D9\u30A2\u304C\u6025\u505C\u6B62\u3057\u3001\u8D64\u3044\u7570\u5E38\u8868\u793A\u706F\u304C\u70B9\u6EC5\u3057\u3066\u3044\u308B\u3002\u30A4\u30F3\u30D0\u30FC\u30BF\u306E\u8868\u793A\u90E8\u306B\u4F55\u304B\u6587\u5B57\u304C\u51FA\u3066\u3044\u308B\u3002",hints:["\u904B\u8EE2\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u3057\u3070\u3089\u304F\u5F85\u3063\u3066\u307F\u3088\u3046","\u30A4\u30F3\u30D0\u30FC\u30BF\u306E\u8868\u793A\u90E8\uFF08\u30A2\u30E9\u30FC\u30E0\u30B3\u30FC\u30C9\uFF09\u3092\u898B\u308B","PLC\u5165\u529BX6\uFF08\u30A4\u30F3\u30D0\u30FC\u30BF\u7570\u5E38\uFF09\u306F\uFF1F"],q:"\u30A4\u30F3\u30D0\u30FC\u30BF\u306E\u300CE.OC1\u300D\u30A2\u30E9\u30FC\u30E0\u306E\u610F\u5473\u3068\u3001\u6700\u521D\u306B\u3084\u308B\u3053\u3068\u306F\uFF1F",opts:["\u96FB\u6E90\u96FB\u5727\u4F4E\u4E0B \u2192 \u96FB\u6E90\u3092\u5165\u308C\u76F4\u3059","\u52A0\u901F\u4E2D\u306E\u904E\u96FB\u6D41 \u2192 \u6A5F\u68B0\u306E\u62D8\u675F\u30FB\u565B\u307F\u8FBC\u307F\u304C\u306A\u3044\u304B\u78BA\u8A8D","\u901A\u4FE1\u7570\u5E38 \u2192 \u30B1\u30FC\u30D6\u30EB\u3092\u4EA4\u63DB","\u30D1\u30E9\u30E1\u30FC\u30BF\u7570\u5E38 \u2192 \u30A4\u30F3\u30D0\u30FC\u30BF\u3092\u4EA4\u63DB"],a:1,exp:"E.OC1\u306F\u52A0\u901F\u4E2D\u306E\u904E\u96FB\u6D41\u3002\u30E2\u30FC\u30BF\u306B\u7121\u7406\u306A\u8CA0\u8377\u304C\u304B\u304B\u3063\u305F\uFF08\u30EF\u30FC\u30AF\u306E\u565B\u307F\u8FBC\u307F\u3001\u30D9\u30EB\u30C8\u306E\u5F35\u308A\u904E\u304E\u3001\u30D9\u30A2\u30EA\u30F3\u30B0\u4E0D\u826F\u306A\u3069\uFF09\u3002<b>\u30EA\u30BB\u30C3\u30C8\u3060\u3051\u7E70\u308A\u8FD4\u3059\u3068\u30A4\u30F3\u30D0\u30FC\u30BF\u3084\u30E2\u30FC\u30BF\u3092\u58CA\u3057\u307E\u3059</b>\u3002\u307E\u305A\u96FB\u6E90\u3092\u5207\u3063\u3066\u6A5F\u68B0\u5074\u3092\u624B\u3067\u56DE\u305B\u308B\u304B\u78BA\u8A8D\u3002\u30A2\u30E9\u30FC\u30E0\u30B3\u30FC\u30C9\u306F\u30E1\u30FC\u30AB\u30FC\u306E\u53D6\u6271\u8AAC\u660E\u66F8\u3067\u5FC5\u305A\u78BA\u8A8D\u3057\u307E\u3059\u3002",fix:i=>(i.faults.invOC=!1,"\u30B3\u30F3\u30D9\u30A2\u306B\u565B\u307F\u8FBC\u3093\u3060\u7570\u7269\u3092\u9664\u53BB\u3057\u307E\u3057\u305F\u3002\u30A4\u30F3\u30D0\u30FC\u30BF\u306E STOP/RESET \u30AD\u30FC\u3067\u30EA\u30BB\u30C3\u30C8\u3057\u3001\u904B\u8EE2\u3057\u3066\u304F\u3060\u3055\u3044\u3002")},{id:"1-8",title:"\u30DD\u30F3\u30D7\u304C\u6B62\u307E\u308A\u3001\u7570\u5E38\u706F\u304C\u70B9\u6EC5",faults:{thrOver:!0},report:"\u904B\u8EE2\u958B\u59CB\u304B\u3089\u5C11\u3057\u3059\u308B\u3068\u3001\u30AF\u30FC\u30E9\u30F3\u30C8\u30DD\u30F3\u30D7\u304C\u6B62\u307E\u3063\u3066\u7570\u5E38\u8868\u793A\u706F\u304C\u70B9\u6EC5\u3059\u308B\u3002",hints:["\u904B\u8EE2\u3057\u3066\u3057\u3070\u3089\u304F\u5F85\u3064","\u96FB\u78C1\u63A5\u89E6\u5668MC1\u3068\u30B5\u30FC\u30DE\u30EB\u30EA\u30EC\u30FCTHR\u306E\u72B6\u614B\u306F\uFF1F\uFF08\u30C8\u30EA\u30C3\u30D7\u8868\u793A\uFF09","PLC\u5165\u529BX7\u306F\uFF1F"],q:"\u539F\u56E0\u3068\u3057\u3066\u6B63\u3057\u3044\u3082\u306E\u306F\uFF1F",opts:["MC1\u306E\u30B3\u30A4\u30EB\u65AD\u7DDA","\u30DD\u30F3\u30D7\u30E2\u30FC\u30BF\u306E\u904E\u8CA0\u8377\u3067\u30B5\u30FC\u30DE\u30EB\u30EA\u30EC\u30FC\u304C\u30C8\u30EA\u30C3\u30D7","PLC\u306E\u51FA\u529B\u30E6\u30CB\u30C3\u30C8\u6545\u969C","24V\u96FB\u6E90\u306E\u6545\u969C"],a:1,exp:"\u30B5\u30FC\u30DE\u30EB\u30EA\u30EC\u30FC\uFF08THR\uFF09\u306F\u30E2\u30FC\u30BF\u306B\u6D41\u308C\u308B\u96FB\u6D41\u3092\u76E3\u8996\u3057\u3001\u904E\u8CA0\u8377\u304C\u7D9A\u304F\u3068\u30C8\u30EA\u30C3\u30D7\u3057\u3066MC\u306E\u30B3\u30A4\u30EB\u56DE\u8DEF\u3092\u5207\u308A\u307E\u3059\u3002\u30C8\u30EA\u30C3\u30D7\u8868\u793A\u304C\u51FA\u3066\u3044\u308B\u3002\u30D5\u30A3\u30EB\u30BF\u8A70\u307E\u308A\u30FB\u7570\u7269\u30FB\u8EF8\u53D7\u3051\u4E0D\u826F\u306A\u3069\u306E\u539F\u56E0\u3092\u53D6\u308A\u9664\u3044\u3066\u304B\u3089\u3001\u30EA\u30BB\u30C3\u30C8\u30DC\u30BF\u30F3\u3067\u5FA9\u5E30\u3002<b>\u8A2D\u5B9A\u5024\u3092\u52DD\u624B\u306B\u4E0A\u3052\u3066\u306F\u3044\u3051\u307E\u305B\u3093</b>\uFF08\u30E2\u30FC\u30BF\u713C\u640D\u306E\u539F\u56E0\uFF09\u3002",fix:i=>(i.faults.thrOver=!1,"\u30DD\u30F3\u30D7\u306E\u30B9\u30C8\u30EC\u30FC\u30CA\u306E\u8A70\u307E\u308A\u3092\u6E05\u6383\u3057\u307E\u3057\u305F\u3002THR\u306E\u30EA\u30BB\u30C3\u30C8\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u5FA9\u5E30\u3057\u3066\u304F\u3060\u3055\u3044\u3002")},{id:"1-9",title:"1\u500B\u62BC\u3057\u51FA\u3057\u305F\u3089\u6B62\u307E\u3063\u305F\u307E\u307E",faults:{sw5Shift:!0},report:"\u904B\u8EE2\u3059\u308B\u3068\u3001\u30EF\u30FC\u30AF\u30921\u500B\u62BC\u3057\u51FA\u3057\u305F\u3042\u3068\u30B7\u30EA\u30F3\u30C0\u304C\u623B\u3063\u305F\u3068\u3053\u308D\u3067\u6B62\u307E\u3063\u3066\u3057\u307E\u3046\u3002\u30A8\u30E9\u30FC\u8868\u793A\u306F\u7121\u3044\u3002",hints:["\u30B7\u30EA\u30F3\u30C0\u306E\u5F8C\u9000\u7AEF\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1\uFF08SW2\uFF09\u306ELED\u306F\uFF1F","PLC\u5165\u529BX5\u306ELED\u306F\uFF1F","\u5165\u529B\u7AEF\u5B50 X5 \u3068COM\u306E\u96FB\u5727"],q:"\u539F\u56E0\u3068\u3057\u3066\u6B63\u3057\u3044\u3082\u306E\u306F\uFF1F",opts:["\u30B7\u30EA\u30F3\u30C0\u306E\u30D1\u30C3\u30AD\u30F3\u6469\u8017","\u5F8C\u9000\u7AEF\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1\uFF08SW2\uFF09\u306E\u4F4D\u7F6E\u30BA\u30EC","\u96FB\u78C1\u5F01\u306E\u30B3\u30A4\u30EB\u713C\u640D","\u30B3\u30F3\u30D9\u30A2\u30E2\u30FC\u30BF\u306E\u904E\u8CA0\u8377"],a:1,exp:"\u30B7\u30EA\u30F3\u30C0\u306F\u623B\u3063\u3066\u3044\u308B\u306E\u306BSW2\u306ELED\u3082X5\u3082\u70B9\u304B\u306A\u3044 \u2192 \u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1\u304C\u30D4\u30B9\u30C8\u30F3\u4F4D\u7F6E\u304B\u3089\u30BA\u30EC\u3066\u3044\u308B\uFF08\u56FA\u5B9A\u30CD\u30B8\u306E\u7DE9\u307F\uFF09\u3002\u6B63\u3057\u3044\u4F4D\u7F6E\u306B\u5408\u308F\u305B\u3001LED\u304C\u70B9\u304F\u7BC4\u56F2\u306E\u4E2D\u592E\u3067\u56FA\u5B9A\u3057\u307E\u3059\u3002",fix:i=>(i.faults.sw5Shift=!1,"\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1SW2\u306E\u4F4D\u7F6E\u3092\u5408\u308F\u305B\u3066\u56FA\u5B9A\u3057\u307E\u3057\u305F\u3002")},{id:"1-10",title:"\u51FA\u529B\u30E9\u30F3\u30D7\u306F\u70B9\u304F\u306E\u306B\u4F55\u3082\u52D5\u304B\u306A\u3044",faults:{f1Blown:!0},report:"\u904B\u8EE2\u30DC\u30BF\u30F3\u3092\u62BC\u3059\u3068\u3001PLC\u306E\u51FA\u529BLED\u306F\u3044\u304F\u3064\u304B\u70B9\u304F\u306E\u306B\u3001\u904B\u8EE2\u706F\u3082\u30B3\u30F3\u30D9\u30A2\u3082\u4F55\u3082\u52D5\u304B\u306A\u3044\u3002",hints:["\u51FA\u529B\u30E6\u30CB\u30C3\u30C8\u306ELED\uFF08Y20,Y22\uFF09\u306F\uFF1F","\u51FA\u529B\u7AEF\u5B50 Y22 \u3068 0V \u306E\u96FB\u5727\u306F\uFF1F","\u51FA\u529B\u30E6\u30CB\u30C3\u30C8\u306ECOM\u306E\u96FB\u5727\u3001\u30D2\u30E5\u30FC\u30BAF1\u306E\u524D\u5F8C"],q:"\u539F\u56E0\u3068\u3057\u3066\u6B63\u3057\u3044\u3082\u306E\u306F\uFF1F",opts:["PLC\u306E\u30D7\u30ED\u30B0\u30E9\u30E0\u4E0D\u826F","\u51FA\u529BCOM\u56DE\u8DEF\u306E\u30D2\u30E5\u30FC\u30BAF1\u304C\u6EB6\u65AD","\u5168\u3066\u306E\u8CA0\u8377\u304C\u540C\u6642\u306B\u6545\u969C","\u904B\u8EE2PB\u306E\u6545\u969C"],a:1,exp:"\u51FA\u529BLED\u306FPLC\u5185\u90E8\u306E\u4FE1\u53F7\u306A\u306E\u3067\u70B9\u304F\u304C\u3001\u51FA\u529BCOM\u306B\u96FB\u5727\u304C\u6765\u3066\u3044\u306A\u3044\u305F\u3081\u8CA0\u8377\u306B\u96FB\u6C17\u304C\u6D41\u308C\u306A\u3044\u3002F1\u306E\u4E00\u6B21\u507424V\u30FB\u4E8C\u6B21\u50740V \u2192 \u6EB6\u65AD\u3002<b>\u6EB6\u65AD\u306E\u539F\u56E0\uFF08\u8CA0\u8377\u306E\u77ED\u7D61\u306A\u3069\uFF09\u3092\u8ABF\u3079\u3066\u304B\u3089</b>\u540C\u3058\u5B9A\u683C\u306E\u30D2\u30E5\u30FC\u30BA\u306B\u4EA4\u63DB\u3057\u307E\u3059\u3002",fix:i=>(i.faults.f1Blown=!1,"\u77ED\u7D61\u3057\u305F\u914D\u7DDA\u3092\u4FEE\u7406\u3057\u3001\u30D2\u30E5\u30FC\u30BAF1\u3092\u540C\u5B9A\u683C\u54C1\u306B\u4EA4\u63DB\u3057\u307E\u3057\u305F\u3002")},{id:"1-11",title:"\u3068\u304D\u3069\u304D\u52DD\u624B\u306B\u6B62\u307E\u308B",faults:{x1Loose:!0},report:"\u904B\u8EE2\u4E2D\u3001\u3068\u304D\u3069\u304D\u4F55\u3082\u89E6\u3063\u3066\u3044\u306A\u3044\u306E\u306B\u88C5\u7F6E\u304C\u6B62\u307E\u308B\u3002\u6B62\u307E\u308B\u30BF\u30A4\u30DF\u30F3\u30B0\u306F\u30D0\u30E9\u30D0\u30E9\u3002",hints:["\u904B\u8EE2\u3057\u3066\u3001PLC\u5165\u529BX1\uFF08\u505C\u6B62PB\uFF09\u306ELED\u3092\u3088\u304F\u898B\u308B","\u7AEF\u5B50\u53F0 TB1-4\uFF08X1\uFF09\u30680V\u306E\u96FB\u5727\u3092\u4F55\u5EA6\u304B\u6E2C\u3063\u3066\u307F\u3088\u3046","\u300C\u3068\u304D\u3069\u304D\u300D\u306F\u63A5\u89E6\u4E0D\u826F\u3092\u7591\u3046"],q:"\u539F\u56E0\u3068\u3057\u3066\u6B63\u3057\u3044\u3082\u306E\u306F\uFF1F",opts:["\u30D7\u30ED\u30B0\u30E9\u30E0\u306E\u30D0\u30B0","\u505C\u6B62PB\u56DE\u8DEF\uFF08X1\uFF09\u306E\u7AEF\u5B50\u30CD\u30B8\u306E\u7DE9\u307F\uFF08\u63A5\u89E6\u4E0D\u826F\uFF09","\u30A4\u30F3\u30D0\u30FC\u30BF\u306E\u6545\u969C","\u30BB\u30F3\u30B5\u306E\u6C5A\u308C"],a:1,exp:"X1\u306ELED\u304C\u4E00\u77AC\u6D88\u3048\u308B\uFF1D\u505C\u6B62PB\u306Eb\u63A5\u70B9\u56DE\u8DEF\u304C\u77AC\u9593\u7684\u306B\u5207\u308C\u3066\u3044\u308B\u3002b\u63A5\u70B9\u56DE\u8DEF\u306F\u5207\u308C\u308B\u3068\u300C\u505C\u6B62\u300D\u306B\u306A\u308B\u5B89\u5168\u5074\u8A2D\u8A08\u3002\u7AEF\u5B50\u53F0\u306E\u30CD\u30B8\u7DE9\u307F\u3084\u3001\u632F\u52D5\u3059\u308B\u90E8\u5206\u306E\u30B1\u30FC\u30D6\u30EB\u65AD\u7DDA\u3092\u7591\u3044\u3001\u5897\u3057\u7DE0\u3081\u30FB\u914D\u7DDA\u78BA\u8A8D\u3092\u884C\u3044\u307E\u3059\u3002",fix:i=>(i.faults.x1Loose=!1,i.x1flick=!0,"\u7AEF\u5B50\u53F0TB1-4\u306E\u30CD\u30B8\u3092\u5897\u3057\u7DE0\u3081\u3057\u307E\u3057\u305F\u3002")},{id:"1-12",title:"\u671D\u304B\u3089\u4F55\u3092\u3057\u3066\u3082\u52D5\u304B\u306A\u3044\uFF08PLC\u306ERUN\u30E9\u30F3\u30D7\u6D88\u706F\uFF09",faults:{plcStop:!0},report:"\u6628\u65E5\u3001\u4FDD\u5168\u62C5\u5F53\u304C\u30D7\u30ED\u30B0\u30E9\u30E0\u3092\u4FEE\u6B63\u3057\u305F\u3002\u4ECA\u671D\u96FB\u6E90\u3092\u5165\u308C\u305F\u3089\u3001\u4F55\u3092\u3057\u3066\u3082\u52D5\u304B\u306A\u3044\u3002",hints:["CPU\u30E6\u30CB\u30C3\u30C8\u306ELED\uFF08RUN\uFF09\u3092\u898B\u3088\u3046","CPU\u306ERUN/STOP\u30B9\u30A4\u30C3\u30C1\u306E\u4F4D\u7F6E\u306F\uFF1F"],q:"\u539F\u56E0\u3068\u3057\u3066\u6B63\u3057\u3044\u3082\u306E\u306F\uFF1F",opts:["\u30D7\u30ED\u30B0\u30E9\u30E0\u304C\u6D88\u3048\u305F","CPU\u306E\u30B9\u30A4\u30C3\u30C1\u304CSTOP\u306E\u307E\u307E\u306B\u306A\u3063\u3066\u3044\u308B","\u5165\u529B\u30E6\u30CB\u30C3\u30C8\u306E\u6545\u969C","\u96FB\u6E90\u30E6\u30CB\u30C3\u30C8\u306E\u6545\u969C"],a:1,exp:"\u4F5C\u696D\u5F8C\u306BSTOP\u306E\u307E\u307E\u623B\u3057\u5FD8\u308C\u308B\u306E\u306F\u3088\u304F\u3042\u308B\u8A71\u3002RUN\u306B\u3059\u308C\u3070\u52D5\u304D\u307E\u3059\u3002\u4F5C\u696D\u5F8C\u306E\u300C\u5143\u306B\u623B\u3059\u300D\u30C1\u30A7\u30C3\u30AF\u30EA\u30B9\u30C8\u3092\u4F5C\u308A\u307E\u3057\u3087\u3046\u3002",fix:i=>(i.faults.plcStop=!1,"CPU\u306E\u30B9\u30A4\u30C3\u30C1\u3092RUN\u306B\u3057\u3066\u304F\u3060\u3055\u3044\uFF08CPU\u3092\u30AF\u30EA\u30C3\u30AF\u2192RUN\uFF09\u3002")},{id:"1-13",title:"\u30EF\u30FC\u30AF\u304C\u6D41\u308C\u843D\u3061\u308B\uFF08\u30BB\u30F3\u30B5\u304C\u5149\u3089\u306A\u3044\uFF09",faults:{ph1Cable:!0},report:"\u30B3\u30F3\u30D9\u30A2\u306F\u52D5\u304F\u304C\u3001\u30EF\u30FC\u30AF\u304C\u62BC\u3057\u51FA\u3055\u308C\u305A\u306B\u6D41\u51FA\u3059\u308B\u3002\u5230\u7740\u30BB\u30F3\u30B5PH1\u306E\u30E9\u30F3\u30D7\u304C\u6D88\u3048\u3066\u3044\u308B\u3002",hints:["\u30BB\u30F3\u30B5PH1\u306E\u96FB\u6E90\u8868\u793A\u706F\u306F\uFF1F","\u7AEF\u5B50\u53F0TB1-6\uFF08\u8336\uFF09\u3068TB1-7\uFF08\u9752\uFF09\u306E\u96FB\u5727\u306F\uFF1F \u2192 24V\u3042\u308C\u3070\u76E4\u5185\u306F\u6B63\u5E38","\u76E4\u5185\u304C\u6B63\u5E38\u306A\u3089\u3001\u7AEF\u5B50\u53F0\u304B\u3089\u30BB\u30F3\u30B5\u307E\u3067\u306E\u30B1\u30FC\u30D6\u30EB"],q:"\u539F\u56E0\u3068\u3057\u3066\u6B63\u3057\u3044\u3082\u306E\u306F\uFF1F",opts:["24V\u96FB\u6E90\u306E\u6545\u969C","\u30BB\u30F3\u30B5\u30B1\u30FC\u30D6\u30EB\uFF08\u7AEF\u5B50\u53F0\u301C\u30BB\u30F3\u30B5\u9593\uFF09\u306E\u65AD\u7DDA","PLC\u5165\u529B\u30E6\u30CB\u30C3\u30C8\u306E\u6545\u969C","\u30A4\u30F3\u30D0\u30FC\u30BF\u306E\u6545\u969C"],a:1,exp:"\u7AEF\u5B50\u53F0\u3067\u306F24V\u304C\u51FA\u3066\u3044\u308B\u306E\u306B\u3001\u30BB\u30F3\u30B5\u306E\u96FB\u6E90\u30E9\u30F3\u30D7\u304C\u6D88\u3048\u3066\u3044\u308B \u2192 \u7AEF\u5B50\u53F0\u304B\u3089\u30BB\u30F3\u30B5\u307E\u3067\u306E\u30B1\u30FC\u30D6\u30EB\u304C\u65AD\u7DDA\uFF08\u53EF\u52D5\u90E8\u3067\u306E\u5C48\u66F2\u75B2\u52B4\u30FB\u8E0F\u307E\u308C\u3066\u640D\u50B7\u306A\u3069\uFF09\u3002<b>\u300C\u3069\u3053\u307E\u3067\u96FB\u6C17\u304C\u6765\u3066\u3044\u308B\u304B\u300D\u3092\u7AEF\u5B50\u53F0\u3067\u533A\u5207\u3063\u3066\u8ABF\u3079\u308B</b>\u306E\u304C\u57FA\u672C\u3067\u3059\u3002",fix:i=>(i.faults.ph1Cable=!1,"\u30BB\u30F3\u30B5\u30B1\u30FC\u30D6\u30EB\u3092\u4EA4\u63DB\u3057\u307E\u3057\u305F\u3002")}];var Mi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ti={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},du=0,jl=1,fu=2;var Sr=1,pu=2,ws=3,wi=0,Ke=1,Nn=2,zi=0,Es=1,Ql=2,tc=3,ec=4,mu=5;var Vi=100,gu=101,_u=102,xu=103,vu=104,yu=200,bu=201,Su=202,Mu=203,nc=204,ic=205,Tu=206,wu=207,Eu=208,Au=209,Cu=210,Ru=211,Pu=212,Lu=213,Iu=214,yo=0,bo=1,So=2,us=3,Mo=4,To=5,wo=6,Eo=7,sc=0,Du=1,Nu=2,On=0,rc=1,oc=2,ac=3,lc=4,cc=5,hc=6,uc=7;var dc=300,Gi=301,As=302,aa=303,la=304,ds=1e3,In=1001,Ao=1002,De=1003,Ou=1004;var Mr=1005;var $e=1006,ca=1007;var ei=1008;var Qe=1009,fc=1010,pc=1011,Cs=1012,ha=1013,An=1014,Cn=1015,Rn=1016,ua=1017,da=1018,Hi=1020,mc=35902,gc=35899,_c=1021,xc=1022,Pn=1023,Kn=1026,ni=1027,vc=1028,fa=1029,Ei=1030,pa=1031;var ma=1033,Tr=33776,wr=33777,Er=33778,Ar=33779,ga=35840,_a=35841,xa=35842,va=35843,ya=36196,ba=37492,Sa=37496,Ma=37488,Ta=37489,Cr=37490,wa=37491,Ea=37808,Aa=37809,Ca=37810,Ra=37811,Pa=37812,La=37813,Ia=37814,Da=37815,Na=37816,Oa=37817,Ua=37818,Fa=37819,Ba=37820,ka=37821,za=36492,Va=36494,Ga=36495,Ha=36283,Xa=36284,Rr=36285,Wa=36286;var Js=2300,Co=2301,xo=2302,Xl=2303,Wl=2400,Yl=2401,ql=2402;var Uu=3200;var Ya=0,Fu=1,ii="",Oe="srgb",js="srgb-linear",Qs="linear",ie="srgb";var vo=7680;var Bu=519,ku=512,zu=513,Vu=514,yc=515,Gu=516,Hu=517,bc=518,Sc=519,Xu=35044;var Mc="300 es",gn=2e3,fs=2001;function cf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function hf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){let i=tr("canvas");return i.style.display="block",i}var Dh={},ps=null;function Tc(...i){let t="THREE."+i.shift();ps?ps("log",t,...i):console.log(t,...i)}function Yu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=Yu(i);let t="THREE."+i.shift();if(ps)ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=Yu(i);let t="THREE."+i.shift();if(ps)ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ys(...i){let t=i.join(" ");t in Dh||(Dh[t]=!0,It(...i))}function qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $u={[yo]:yo,[So]:wo,[Mo]:Mo,[us]:To,[bo]:bo,[wo]:So,[Eo]:Eo,[To]:us},wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,qs=Math.PI/180,ms=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function wc(i,t){return(i%t+t)%t}function uf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function df(i,t,e){return i!==t?(e-i)/(t-i):0}function $s(i,t,e){return(1-e)*i+e*t}function ff(i,t,e,n){return $s(i,t,1-Math.exp(-e*n))}function pf(i,t=1){return t-Math.abs(wc(i,t*2)-t)}function mf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function gf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _f(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xf(i,t){return i+Math.random()*(t-i)}function vf(i){return i*(.5-Math.random())}function yf(i){i!==void 0&&(Nh=i);let t=Nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bf(i){return i*qs}function Sf(i){return i*ms}function Mf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Tf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ec(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:It("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zu(i,t){if(t.constructor===Float32Array)return i;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ku(i,t){if(t.constructor===Float32Array)return i;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Cc={DEG2RAD:qs,RAD2DEG:ms,generateUUID:Rs,clamp:Wt,euclideanModulo:wc,mapLinear:uf,inverseLerp:df,lerp:$s,damp:ff,pingpong:pf,smoothstep:mf,smootherstep:gf,randInt:_f,randFloat:xf,randFloatSpread:vf,seededRandom:yf,degToRad:bf,radToDeg:Sf,isPowerOfTwo:Mf,ceilPowerOfTwo:Tf,floorPowerOfTwo:Ec,setQuaternionFromProperEuler:wf,normalize:Ku,denormalize:Zu},Nc=class Nc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nc.prototype.isVector2=!0;var yt=Nc,ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){let M=Math.acos(g),E=Math.sin(M);m=Math.sin(m*M)/E,a=Math.sin(a*M)/E,l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+v*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+v*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oc=class Oc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oc.prototype.isVector3=!0;var D=Oc,yl=new D,Oh=new ln,Uc=class Uc{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],g=s[3],m=s[6],M=s[1],E=s[4],T=s[7],R=s[2],w=s[5],x=s[8];return r[0]=o*v+a*M+l*R,r[3]=o*g+a*E+l*w,r[6]=o*m+a*T+l*x,r[1]=c*v+h*M+u*R,r[4]=c*g+h*E+u*w,r[7]=c*m+h*T+u*x,r[2]=d*v+f*M+p*R,r[5]=d*g+f*E+p*w,r[8]=d*m+f*T+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(t,e)),this}rotate(t){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-t)),this}translate(t,e){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uc.prototype.isMatrix3=!0;var Bt=Uc,bl=new Bt,Uh=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){let i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ie&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ie&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?Qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:t,whitePoint:n,transfer:Qs,toXYZ:Uh,fromXYZ:Fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:Uh,fromXYZ:Fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var Zt=Ef();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ji,Ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ji===void 0&&(Ji=tr("canvas")),Ji.width=t.width,Ji.height=t.height;let s=Ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Af=0,gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sl(s[o].image)):r.push(Sl(s[o]))}else r=Sl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Cf=0,Ml=new D,Ze=class i extends wn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,s=In,r=$e,o=ei,a=Pn,l=Qe,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Rs(),this.name="",this.source=new gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ds:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ds:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=dc;Ze.DEFAULT_ANISOTROPY=1;var Fc=class Fc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,T=(f+1)/2,R=(m+1)/2,w=(h+d)/4,x=(u+v)/4,b=(p+g)/4;return E>T&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=x/n):T>R?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=w/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fc.prototype.isVector4=!0;var ge=Fc,Po=class extends wn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},er=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oa=class oa{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,v,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rf,t,Pf)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),hi.crossVectors(n,rn),hi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),hi.crossVectors(n,rn)),hi.normalize(),$r.crossVectors(rn,hi),s[0]=hi.x,s[4]=$r.x,s[8]=rn.x,s[1]=hi.y,s[5]=$r.y,s[9]=rn.y,s[2]=hi.z,s[6]=$r.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],M=n[3],E=n[7],T=n[11],R=n[15],w=s[0],x=s[4],b=s[8],N=s[12],C=s[1],O=s[5],F=s[9],k=s[13],L=s[2],G=s[6],W=s[10],H=s[14],tt=s[3],Y=s[7],j=s[11],et=s[15];return r[0]=o*w+a*C+l*L+c*tt,r[4]=o*x+a*O+l*G+c*Y,r[8]=o*b+a*F+l*W+c*j,r[12]=o*N+a*k+l*H+c*et,r[1]=h*w+u*C+d*L+f*tt,r[5]=h*x+u*O+d*G+f*Y,r[9]=h*b+u*F+d*W+f*j,r[13]=h*N+u*k+d*H+f*et,r[2]=p*w+v*C+g*L+m*tt,r[6]=p*x+v*O+g*G+m*Y,r[10]=p*b+v*F+g*W+m*j,r[14]=p*N+v*k+g*H+m*et,r[3]=M*w+E*C+T*L+R*tt,r[7]=M*x+E*O+T*G+R*Y,r[11]=M*b+E*F+T*W+R*j,r[15]=M*N+E*k+T*H+R*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],M=l*f-c*d,E=a*f-c*u,T=a*d-l*u,R=o*f-c*h,w=o*d-l*h,x=o*u-a*h;return e*(v*M-g*E+m*T)-n*(p*M-g*R+m*w)+s*(p*E-v*R+m*x)-r*(p*T-v*w+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],M=e*a-n*o,E=e*l-s*o,T=e*c-r*o,R=n*l-s*a,w=n*c-r*a,x=s*c-r*l,b=h*v-u*p,N=h*g-d*p,C=h*m-f*p,O=u*g-d*v,F=u*m-f*v,k=d*m-f*g,L=M*k-E*F+T*O+R*C-w*N+x*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return t[0]=(a*k-l*F+c*O)*G,t[1]=(s*F-n*k-r*O)*G,t[2]=(v*x-g*w+m*R)*G,t[3]=(d*w-u*x-f*R)*G,t[4]=(l*C-o*k-c*N)*G,t[5]=(e*k-s*C+r*N)*G,t[6]=(g*T-p*x-m*E)*G,t[7]=(h*x-d*T+f*E)*G,t[8]=(o*F-a*C+c*b)*G,t[9]=(n*C-e*F-r*b)*G,t[10]=(p*w-v*T+m*M)*G,t[11]=(u*T-h*w-f*M)*G,t[12]=(a*N-o*O-l*b)*G,t[13]=(e*O-n*N+s*b)*G,t[14]=(v*E-p*R-g*M)*G,t[15]=(h*R-u*E+d*M)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,v=o*h,g=o*u,m=a*u,M=l*c,E=l*h,T=l*u,R=n.x,w=n.y,x=n.z;return s[0]=(1-(v+m))*R,s[1]=(f+T)*R,s[2]=(p-E)*R,s[3]=0,s[4]=(f-T)*w,s[5]=(1-(d+m))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(p+E)*x,s[9]=(g-M)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ji.set(s[0],s[1],s[2]).length(),a=ji.set(s[4],s[5],s[6]).length(),l=ji.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Sn.copy(this);let c=1/o,h=1/a,u=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=gn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===gn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===fs)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===gn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===fs)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};oa.prototype.isMatrix4=!0;var ce=oa,ji=new D,Sn=new ce,Rf=new D(0,0,0),Pf=new D(1,1,1),hi=new D,$r=new D,rn=new D,Bh=new ce,kh=new ln,Jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kh.setFromEuler(this),this.setFromQuaternion(kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lf=0,zh=new D,Qi=new ln,Xn=new ce,Zr=new D,Vs=new D,If=new D,Df=new ln,Vh=new D(1,0,0),Gh=new D(0,1,0),Hh=new D(0,0,1),Xh={type:"added"},Nf={type:"removed"},ts={type:"childadded",child:null},Tl={type:"childremoved",child:null},Ue=class i extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Jn,n=new ln,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Bt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return zh.copy(t).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zr.copy(t):Zr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Vs,Zr,this.up):Xn.lookAt(Zr,Vs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xh),ts.child=t,this.dispatchEvent(ts),ts.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nf),Tl.child=t,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xh),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,If),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ue.DEFAULT_UP=new D(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var we=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function wl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=wc(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wl(o,r,t+1/3),this.g=wl(o,r,t),this.b=wl(o,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Zt.workingToColorSpace(He.copy(this),t),Math.round(Wt(He.r*255,0,255))*65536+Math.round(Wt(He.g*255,0,255))*256+Math.round(Wt(He.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Oe){Zt.workingToColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Kr);let n=$s(ui.h,Kr.h,e),s=$s(ui.s,Kr.s,e),r=$s(ui.l,Kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Vt;Vt.NAMES=Ju;var nr=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mn=new D,Wn=new D,El=new D,Yn=new D,es=new D,ns=new D,Wh=new D,Al=new D,Cl=new D,Rl=new D,Pl=new ge,Ll=new ge,Il=new ge,mi=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Wn.subVectors(n,e),El.subVectors(t,e);let o=Mn.dot(Mn),a=Mn.dot(Wn),l=Mn.dot(El),c=Wn.dot(Wn),h=Wn.dot(El),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pl.setScalar(0),Ll.setScalar(0),Il.setScalar(0),Pl.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,n),Il.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pl,r.x),o.addScaledVector(Ll,r.y),o.addScaledVector(Il,r.z),o}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Wn.subVectors(t,e),Mn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Mn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;es.subVectors(s,n),ns.subVectors(r,n),Al.subVectors(t,n);let l=es.dot(Al),c=ns.dot(Al);if(l<=0&&c<=0)return e.copy(n);Cl.subVectors(t,s);let h=es.dot(Cl),u=ns.dot(Cl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(es,o);Rl.subVectors(t,r);let f=es.dot(Rl),p=ns.dot(Rl);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ns,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Wh.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Wh,a);let m=1/(g+v+d);return o=v*m,a=d*m,e.copy(n).addScaledVector(es,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},En=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),jr.subVectors(this.max,Gs),is.subVectors(t.a,Gs),ss.subVectors(t.b,Gs),rs.subVectors(t.c,Gs),di.subVectors(ss,is),fi.subVectors(rs,ss),Ni.subVectors(is,rs);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ni.z,Ni.y,di.z,0,-di.x,fi.z,0,-fi.x,Ni.z,0,-Ni.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ni.y,Ni.x,0];return!Dl(e,is,ss,rs,jr)||(e=[1,0,0,0,1,0,0,0,1],!Dl(e,is,ss,rs,jr))?!1:(Qr.crossVectors(di,fi),e=[Qr.x,Qr.y,Qr.z],Dl(e,is,ss,rs,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qn=[new D,new D,new D,new D,new D,new D,new D,new D],Tn=new D,Jr=new En,is=new D,ss=new D,rs=new D,di=new D,fi=new D,Ni=new D,Gs=new D,jr=new D,Qr=new D,Oi=new D;function Dl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Me=new D,to=new yt,Uf=0,_n=class extends wn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xu,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ku(t,this.array)}};var ir=class extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sr=class extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ff=new En,Hs=new D,Nl=new D,Bi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(Nl)),this.expandByPoint(Hs.copy(t.center).sub(Nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bf=0,mn=new ce,Ol=new Ue,os=new D,on=new En,Xs=new En,Ie=new D,je=class i extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cf(t)?sr:ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(on.min,Xs.min),on.expandByPoint(Ie),Ie.addVectors(on.max,Xs.max),on.expandByPoint(Ie)):(on.expandByPoint(Xs.min),on.expandByPoint(Xs.max))}on.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(t,c),Ie.add(os)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new D,l[N]=new D;let h=new D,u=new D,d=new D,f=new yt,p=new yt,v=new yt,g=new D,m=new D;function M(N,C,O){c[N]=c[C]=c[O]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,O),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,O),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(F),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(F),a[N].add(g),a[C].add(g),a[O].add(g),l[N].add(m),l[C].add(m),l[O].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,C=E.length;N<C;++N){let O=E[N],F=O.start,k=O.count;for(let L=F,G=F+k;L<G;L+=3)M(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let T=new D,R=new D,w=new D,x=new D;function b(N){w.fromBufferAttribute(s,N),x.copy(w);let C=a[N];T.copy(C),T.sub(w.multiplyScalar(w.dot(C))).normalize(),R.crossVectors(x,C);let F=R.dot(l[N])<0?-1:1;o.setXYZW(N,T.x,T.y,T.z,F)}for(let N=0,C=n.count;N<C;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new _n(d,h,u)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ul=new D,kf=new D,zf=new Bt,an=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ul.subVectors(n,e).cross(kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ul),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zf.getNormalMatrix(t),s=this.coplanarPoint(Ul).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vf=0,jn=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=Es,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new an().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $n=new D,Fl=new D,eo=new D,no=new D,gi=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fl.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),no.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(eo),a=no.dot(this.direction),l=-no.dot(eo),c=no.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fl).addScaledVector(eo,d),f}intersectSphere(t,e){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,g=e.z-o.z,m=n.x-o.x,M=n.y-o.y,E=n.z-o.z,T=Math.abs(l),R=Math.abs(c),w=Math.abs(h),x,b,N,C,O,F,k,L,G,W,H,tt;if(T>=R&&T>=w?(N=l,F=u,G=p,tt=m,l>=0?(x=c,b=h,C=d,O=f,k=v,L=g,W=M,H=E):(x=h,b=c,C=f,O=d,k=g,L=v,W=E,H=M)):R>=w?(N=c,F=d,G=v,tt=M,c>=0?(x=h,b=l,C=f,O=u,k=g,L=p,W=E,H=m):(x=l,b=h,C=u,O=f,k=p,L=g,W=m,H=E)):(N=h,F=f,G=g,tt=E,h>=0?(x=l,b=c,C=u,O=d,k=p,L=v,W=m,H=M):(x=c,b=l,C=d,O=u,k=v,L=p,W=M,H=m)),N===0)return null;let Y=x/N,j=b/N,et=1/N,vt=C-Y*F,Ot=O-j*F,Z=k-Y*G,ft=L-j*G,bt=W-Y*tt,Rt=H-j*tt,mt=bt*ft-Rt*Z,Ft=vt*Rt-Ot*bt,fe=Z*Ot-ft*vt;if(s){if(mt<0||Ft<0||fe<0)return null}else if((mt<0||Ft<0||fe<0)&&(mt>0||Ft>0||fe>0))return null;let Lt=mt+Ft+fe;if(Lt===0)return null;let Jt=et*(mt*F+Ft*G+fe*tt);return(Lt>0?Jt<0:Jt>0)?null:this.at(Jt/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Io=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yh=new ce,Ui=new gi,io=new Bi,qh=new D,so=new D,ro=new D,oo=new D,Bl=new D,ao=new D,$h=new D,lo=new D,Ee=class extends Ue{constructor(t=new je,e=new Io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Bl.fromBufferAttribute(u,t),o?ao.addScaledVector(Bl,h):ao.addScaledVector(Bl.sub(e),h))}e.add(ao)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!(io.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(io,qh)===null||Ui.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Yh.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),E=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let T=M,R=E;T<R;T+=3){let w=a.getX(T),x=a.getX(T+1),b=a.getX(T+2);s=co(this,m,t,n,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let M=a.getX(g),E=a.getX(g+1),T=a.getX(g+2);s=co(this,o,t,n,c,h,u,M,E,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let T=M,R=E;T<R;T+=3){let w=T,x=T+1,b=T+2;s=co(this,m,t,n,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let M=g,E=g+1,T=g+2;s=co(this,o,t,n,c,h,u,M,E,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Gf(i,t,e,n,s,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===wi,a),l===null)return null;lo.copy(a),lo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lo);return c<e.near||c>e.far?null:{distance:c,point:lo.clone(),object:i}}function co(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,so),i.getVertexPosition(l,ro),i.getVertexPosition(c,oo);let h=Gf(i,t,e,n,so,ro,oo,$h);if(h){let u=new D;mi.getBarycoord($h,so,ro,oo,u),s&&(h.uv=mi.getInterpolatedAttribute(s,a,l,c,u,new yt)),r&&(h.uv1=mi.getInterpolatedAttribute(r,a,l,c,u,new yt)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};mi.getNormal(so,ro,oo,d.normal),h.face=d,h.barycoord=u}return h}var Do=class extends Ze{constructor(t=null,e=1,n=1,s,r,o,a,l,c=De,h=De,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fi=new Bi,Hf=new yt(.5,.5),ho=new D,_i=class{constructor(t=new an,e=new an,n=new an,s=new an,r=new an,o=new an){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],M=r[12],E=r[13],T=r[14],R=r[15];if(s[0].setComponents(c-o,f-h,m-p,R-M).normalize(),s[1].setComponents(c+o,f+h,m+p,R+M).normalize(),s[2].setComponents(c+a,f+u,m+v,R+E).normalize(),s[3].setComponents(c-a,f-u,m-v,R-E).normalize(),n)s[4].setComponents(l,d,g,T).normalize(),s[5].setComponents(c-l,f-d,m-g,R-T).normalize();else if(s[4].setComponents(c-l,f-d,m-g,R-T).normalize(),e===gn)s[5].setComponents(c+l,f+d,m+g,R+T).normalize();else if(e===fs)s[5].setComponents(l,d,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){Fi.center.set(0,0,0);let e=Hf.distanceTo(t.center);return Fi.radius=.7071067811865476+e,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ho.x=s.normal.x>0?t.max.x:t.min.x,ho.y=s.normal.y>0?t.max.y:t.min.y,ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zh=new ce,No=class i{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(Zh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _i),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var vs=class extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oo=new D,Uo=new D,Kh=new ce,Ws=new gi,uo=new Bi,kl=new D,Jh=new D,Fo=class extends Ue{constructor(t=new je,e=new vs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Oo.fromBufferAttribute(e,s-1),Uo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Oo.distanceTo(Uo);t.setAttribute("lineDistance",new de(n,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,t.ray.intersectsSphere(uo)===!1)return;Kh.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(Kh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let m=h.getX(v),M=h.getX(v+1),E=fo(this,t,Ws,l,m,M,v);E&&e.push(E)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(f),m=fo(this,t,Ws,l,v,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let m=fo(this,t,Ws,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=fo(this,t,Ws,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Oo.fromBufferAttribute(a,s),Uo.fromBufferAttribute(a,r),e.distanceSqToSegment(Oo,Uo,kl,Jh)>n)return;kl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(kl);if(!(c<t.near||c>t.far))return{distance:c,point:Jh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var jh=new D,Qh=new D,rr=class extends Fo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)jh.fromBufferAttribute(e,s),Qh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jh.distanceTo(Qh);t.setAttribute("lineDistance",new de(n,1))}else It("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var or=class extends Ze{constructor(t=[],e=Gi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ys=class extends Ze{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Ze{constructor(t,e,n=An,s,r,o,a=De,l=De,c,h=Kn,u=1){if(h!==Kn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ar=class extends Qn{constructor(t,e=An,n=Gi,s,r,o=De,a=De,l,c=Kn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},lr=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xi=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function p(v,g,m,M,E,T,R,w,x,b,N){let C=T/x,O=R/b,F=T/2,k=R/2,L=w/2,G=x+1,W=b+1,H=0,tt=0,Y=new D;for(let j=0;j<W;j++){let et=j*O-k;for(let vt=0;vt<G;vt++){let Ot=vt*C-F;Y[v]=Ot*M,Y[g]=et*E,Y[m]=L,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[g]=0,Y[m]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(vt/x),u.push(1-j/b),H+=1}}for(let j=0;j<b;j++)for(let et=0;et<x;et++){let vt=d+et+G*j,Ot=d+et+G*(j+1),Z=d+(et+1)+G*(j+1),ft=d+(et+1)+G*j;l.push(vt,Ot,ft),l.push(Ot,Z,ft),tt+=6}a.addGroup(f,tt,N),f+=tt,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cr=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],g=n/2,m=0;M(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function M(){let T=new D,R=new D,w=0,x=(e-t)/n;for(let b=0;b<=r;b++){let N=[],C=b/r,O=C*(e-t)+t;for(let F=0;F<=s;F++){let k=F/s,L=k*l+a,G=Math.sin(L),W=Math.cos(L);R.x=O*G,R.y=-C*n+g,R.z=O*W,u.push(R.x,R.y,R.z),T.set(G,x,W).normalize(),d.push(T.x,T.y,T.z),f.push(k,1-C),N.push(p++)}v.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let C=v[N][b],O=v[N+1][b],F=v[N+1][b+1],k=v[N][b+1];(t>0||N!==0)&&(h.push(C,O,k),w+=3),(e>0||N!==r-1)&&(h.push(O,F,k),w+=3)}c.addGroup(m,w,0),m+=w}function E(T){let R=p,w=new yt,x=new D,b=0,N=T===!0?t:e,C=T===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),p++;let O=p;for(let F=0;F<=s;F++){let L=F/s*l+a,G=Math.cos(L),W=Math.sin(L);x.x=N*W,x.y=g*C,x.z=N*G,u.push(x.x,x.y,x.z),d.push(0,C,0),w.x=G*.5+.5,w.y=W*.5*C+.5,f.push(w.x,w.y),p++}for(let F=0;F<s;F++){let k=R+F,L=O+F;T===!0?h.push(L,L+1,k):h.push(L+1,L,k),b+=3}c.addGroup(m,b,T===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){It("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new yt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new ce;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Wt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Wt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bo=class extends hr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var tu=new D,eu=new D,zl=new Rc,Vl=new Rc,Gl=new Rc,ki=class extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(eu.subVectors(s[0],s[1]).add(s[0]),c=eu);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=tu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),zl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,g),Vl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,g),Gl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Vl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Gl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(zl.calc(l),Vl.calc(l),Gl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Xf(i,t){let e=1-i;return e*e*t}function Wf(i,t){return 2*(1-i)*i*t}function Yf(i,t){return i*i*t}function Zs(i,t,e,n){return Xf(i,t)+Wf(i,e)+Yf(i,n)}function qf(i,t){let e=1-i;return e*e*e*t}function $f(i,t){let e=1-i;return 3*e*e*i*t}function Zf(i,t){return 3*(1-i)*i*i*t}function Kf(i,t){return i*i*i*t}function Ks(i,t,e,n,s){return qf(i,t)+$f(i,e)+Zf(i,n)+Kf(i,s)}var ko=class extends xn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(t,s.x,r.x,o.x,a.x),Ks(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends xn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(t,s.x,r.x,o.x,a.x),Ks(t,s.y,r.y,o.y,a.y),Ks(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends xn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends xn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends xn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zs(t,s.x,r.x,o.x),Zs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends xn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zs(t,s.x,r.x,o.x),Zs(t,s.y,r.y,o.y),Zs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(nu(a,l.x,c.x,h.x,u.x),nu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Jf=Object.freeze({__proto__:null,ArcCurve:Bo,CatmullRomCurve3:ki,CubicBezierCurve:ko,CubicBezierCurve3:zo,EllipseCurve:hr,LineCurve:Vo,LineCurve3:Go,QuadraticBezierCurve:Ho,QuadraticBezierCurve3:ur,SplineCurve:Xo});var ti=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let M=m*d-o;for(let E=0;E<c;E++){let T=E*u-r;p.push(T,-M,0),v.push(0,0,1),g.push(E/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let E=M+c*m,T=M+c*(m+1),R=M+1+c*(m+1),w=M+1+c*m;f.push(E,T,w),f.push(T,R,w)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var dr=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let M=[],E=m/n,T=o+E*a,R=t*Math.cos(T),w=Math.sqrt(t*t-R*R),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let N=b/e,C=s+N*r;u.x=-w*Math.cos(C),u.y=R,u.z=w*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(N+x,1-E),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let E=h[m][M+1],T=h[m][M],R=h[m+1][M],w=h[m+1][M+1];(m!==0||o>0)&&f.push(E,T,w),(m!==n-1||l<Math.PI)&&f.push(T,R,w)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bs=class i extends je{constructor(t=new ur(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new yt,h=new D,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function v(){for(let E=0;E<e;E++)g(E);g(r===!1?e:0),M(),m()}function g(E){h=t.getPointAt(E/e,h);let T=o.normals[E],R=o.binormals[E];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,b=Math.sin(x),N=-Math.cos(x);l.x=N*T.x+b*R.x,l.y=N*T.y+b*R.y,l.z=N*T.z+b*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=e;E++)for(let T=1;T<=s;T++){let R=(s+1)*(E-1)+(T-1),w=(s+1)*E+(T-1),x=(s+1)*E+T,b=(s+1)*(E-1)+T;p.push(R,w,b),p.push(w,x,b)}}function M(){for(let E=0;E<=e;E++)for(let T=0;T<=s;T++)c.x=E/e,c.y=T/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Jf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Xi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(iu(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(iu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=Xi(i[e]);for(let s in n)t[s]=n[s]}return t}function iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var ju={clone:Xi,merge:Xe},Qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qf,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wo=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vi=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Yo=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function as(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yl:r=t,a=2*e-n;break;case ql:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yl:o=t,l=2*n-e;break;case ql:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,M=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,E=(-1-f)*g+(1.5+f)*v+.5*p,T=f*g-f*v;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+M*o[c+R]+E*o[l+R]+T*o[u+R];return r}},Zo=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ko=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jo=class extends yi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[c+p],g=o[l+p],m=f*d+p*2,M=u[m],E=u[m+1],T=t*d+p*2,R=h[T],w=h[T+1],x=np(n,e,M,R,s);r[p]=Qu(x,v,E,w,g)}return r}};function Qu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ep(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function np(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Qu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ep(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=as(e,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:as(t.times,Array),values:as(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),po(t.settings)&&(n.settings={inTangents:as(t.settings.inTangents,Array),outTangents:as(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Js:e=this.InterpolantFactoryMethodDiscrete;break;case Co:e=this.InterpolantFactoryMethodLinear;break;case xo:e=this.InterpolantFactoryMethodSmooth;break;case Xl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return Xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;po(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;po(this.settings)&&(ru(this.settings.inTangents,t),ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ut("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&hf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Co;var bi=class extends hn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Js;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="color";var Qo=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="number";var ta=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},fr=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ta(this.times,this.values,this.getValueSize(),t)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends hn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Js;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};ea.prototype.ValueTypeName="vector";var na=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},td=new na,ia=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},mr=class extends pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hl=new ce,ou=new D,au=new D,sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(ou),au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(au),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===fs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mo=new D,go=new ln,Ln=new D,gr=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mo,go,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,Ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(mo,go,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,Ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pi=new D,lu=new yt,cu=new yt,qe=class extends gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,lu,cu),e.subVectors(cu,lu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _r=class extends gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$l=class extends sa{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new $l}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ls=-90,cs=1,Ms=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(ls,cs,t,e);s.layers=this.layers,this.add(s);let r=new qe(ls,cs,t,e);r.layers=this.layers,this.add(r);let o=new qe(ls,cs,t,e);o.layers=this.layers,this.add(o);let a=new qe(ls,cs,t,e);a.layers=this.layers,this.add(a);let l=new qe(ls,cs,t,e);l.layers=this.layers,this.add(l);let c=new qe(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ra=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lc="\\[\\]\\.:\\/",ip=new RegExp("["+Lc+"]","g"),Ic="[^"+Lc+"]",sp="[^"+Lc.replace("\\.","")+"]",rp=/((?:WC+[\/:])*)/.source.replace("WC",Ic),op=/(WCOD+)?/.source.replace("WCOD",sp),ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),cp=new RegExp("^"+rp+op+ap+lp+"$"),hp=["material","materials","bones","map"],Zl=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ip,"")}static parseTrackName(t){let e=cp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Zl;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);var hu=new ce,xr=class{constructor(t,e,n=0,s=1/0){this.ray=new gi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ut("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hu),this}intersectObject(t,e=!0,n=[]){return Kl(t,this,n,e),n.sort(uu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kl(t[s],this,n,e);return n.sort(uu),n}};function uu(i,t){return i.distance-t.distance}function Kl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Kl(r[o],t,e,!0)}}var Ts=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Wt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Bc=class Bc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Bc.prototype.isMatrix2=!0;var Jl=Bc;var vr=class extends rr{constructor(t=10,e=10,n=4473924,s=8947848){n=new Vt(n),s=new Vt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=e;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let v=d===r?n:s;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}let h=new je;h.setAttribute("position",new de(l,3)),h.setAttribute("color",new de(c,3));let u=new vs({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var _o=new En,yr=class extends rr{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new je;r.setIndex(new _n(n,1)),r.setAttribute("position",new _n(s,3)),super(r,new vs({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&_o.setFromObject(this.object),_o.isEmpty())return;let t=_o.min,e=_o.max,n=this.geometry.attributes.position,s=n.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var br=class extends wn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Dc(i,t,e,n){let s=up(n);switch(e){case _c:return i*t;case vc:return i*t/s.components*s.byteLength;case fa:return i*t/s.components*s.byteLength;case Ei:return i*t*2/s.components*s.byteLength;case pa:return i*t*2/s.components*s.byteLength;case xc:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case ma:return i*t*4/s.components*s.byteLength;case Tr:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Er:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:case va:return Math.max(i,16)*Math.max(t,8)/4;case ga:case xa:return Math.max(i,8)*Math.max(t,8)/2;case ya:case ba:case Ma:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case Cr:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case za:case Va:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ha:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rr:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function up(i){switch(i){case Qe:case fc:return{byteLength:1,components:1};case Cs:case pc:case Rn:return{byteLength:2,components:1};case ua:case da:return{byteLength:2,components:4};case An:case ha:case Cn:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,rm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,um=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Um=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,y0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,b0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,S0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,E0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,C0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,I0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,N0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,O0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,B0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,G0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,H0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,W0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:_p,alphatest_fragment:xp,alphatest_pars_fragment:vp,aomap_fragment:yp,aomap_pars_fragment:bp,batching_pars_vertex:Sp,batching_vertex:Mp,begin_vertex:Tp,beginnormal_vertex:wp,bsdfs:Ep,iridescence_fragment:Ap,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Ip,color_fragment:Dp,color_pars_fragment:Np,color_pars_vertex:Op,color_vertex:Up,common:Fp,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:zp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Gp,colorspace_fragment:Hp,colorspace_pars_fragment:Xp,envmap_fragment:Wp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:qp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:rm,envmap_vertex:Zp,fog_vertex:Kp,fog_pars_vertex:Jp,fog_fragment:jp,fog_pars_fragment:Qp,gradientmap_pars_fragment:tm,lightmap_pars_fragment:em,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:om,lights_toon_pars_fragment:am,lights_phong_fragment:lm,lights_phong_pars_fragment:cm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:dm,lights_fragment_maps:fm,lights_fragment_end:pm,lightprobes_pars_fragment:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:vm,map_fragment:ym,map_pars_fragment:bm,map_particle_fragment:Sm,map_particle_pars_fragment:Mm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Em,morphcolor_vertex:Am,morphnormal_vertex:Cm,morphtarget_pars_vertex:Rm,morphtarget_vertex:Pm,normal_fragment_begin:Lm,normal_fragment_maps:Im,normal_pars_fragment:Dm,normal_pars_vertex:Nm,normal_vertex:Om,normalmap_pars_fragment:Um,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:km,iridescence_pars_fragment:zm,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Hm,project_vertex:Xm,dithering_fragment:Wm,dithering_pars_fragment:Ym,roughnessmap_fragment:qm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Km,shadowmap_vertex:Jm,shadowmask_pars_fragment:jm,skinbase_vertex:Qm,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:d0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:_0,cube_frag:x0,depth_vert:v0,depth_frag:y0,distance_vert:b0,distance_frag:S0,equirect_vert:M0,equirect_frag:T0,linedashed_vert:w0,linedashed_frag:E0,meshbasic_vert:A0,meshbasic_frag:C0,meshlambert_vert:R0,meshlambert_frag:P0,meshmatcap_vert:L0,meshmatcap_frag:I0,meshnormal_vert:D0,meshnormal_frag:N0,meshphong_vert:O0,meshphong_frag:U0,meshphysical_vert:F0,meshphysical_frag:B0,meshtoon_vert:k0,meshtoon_frag:z0,points_vert:V0,points_frag:G0,shadow_vert:H0,shadow_frag:X0,sprite_vert:W0,sprite_frag:Y0},_t={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Fn={basic:{uniforms:Xe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Xe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Xe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Xe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Xe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Xe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Xe([_t.points,_t.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Xe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Xe([_t.common,_t.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Xe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Xe([_t.sprite,_t.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:Xe([_t.common,_t.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:Xe([_t.lights,_t.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Fn.physical={uniforms:Xe([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var qa={r:0,b:0,g:0},q0=new ce,Md=new Bt;Md.set(-1,0,0,0,1,0,0,0,1);function $0(i,t,e,n,s,r){let o=new Vt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let T=M.backgroundBlurriness>0;E=t.get(E,T)}return E}function p(M){let E=!1,T=f(M);T===null?g(o,a):T&&T.isColor&&(g(T,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,E){let T=f(E);T&&T.isCubeTexture?(c===void 0&&(c=new Ee(new xi(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Xi(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(E.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Md),c.material.toneMapped=Zt.getTransfer(T.colorSpace)!==ie,(h!==T||u!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ee(new ti(2,2),new Dn({name:"BackgroundMaterial",uniforms:Xi(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(T.colorSpace)!==ie,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,E){M.getRGB(qa,Pc(i)),e.buffers.color.setClear(qa.r,qa.g,qa.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,E=1){o.set(M),a=E,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,g(o,a)},render:p,addToRenderList:v,dispose:m}}function Z0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(O,F,k,L,G){let W=!1,H=u(O,L,k,F);r!==H&&(r=H,c(r.object)),W=f(O,L,k,G),W&&p(O,L,k,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,T(O,F,k,L),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,F,k,L){let G=L.wireframe===!0,W=n[F.id];W===void 0&&(W={},n[F.id]=W);let H=O.isInstancedMesh===!0?O.id:0,tt=W[H];tt===void 0&&(tt={},W[H]=tt);let Y=tt[k.id];Y===void 0&&(Y={},tt[k.id]=Y);let j=Y[G];return j===void 0&&(j=d(l()),Y[G]=j),j}function d(O){let F=[],k=[],L=[];for(let G=0;G<e;G++)F[G]=0,k[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:L,object:O,attributes:{},index:null}}function f(O,F,k,L){let G=r.attributes,W=F.attributes,H=0,tt=k.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let et=G[Y],vt=W[Y];if(vt===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(vt=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(vt=O.instanceColor)),et===void 0||et.attribute!==vt||vt&&et.data!==vt.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function p(O,F,k,L){let G={},W=F.attributes,H=0,tt=k.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let et=W[Y];et===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(et=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(et=O.instanceColor));let vt={};vt.attribute=et,et&&et.data&&(vt.data=et.data),G[Y]=vt,H++}r.attributes=G,r.attributesNum=H,r.index=L}function v(){let O=r.newAttributes;for(let F=0,k=O.length;F<k;F++)O[F]=0}function g(O){m(O,0)}function m(O,F){let k=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;k[O]=1,L[O]===0&&(i.enableVertexAttribArray(O),L[O]=1),G[O]!==F&&(i.vertexAttribDivisor(O,F),G[O]=F)}function M(){let O=r.newAttributes,F=r.enabledAttributes;for(let k=0,L=F.length;k<L;k++)F[k]!==O[k]&&(i.disableVertexAttribArray(k),F[k]=0)}function E(O,F,k,L,G,W,H){H===!0?i.vertexAttribIPointer(O,F,k,G,W):i.vertexAttribPointer(O,F,k,L,G,W)}function T(O,F,k,L){v();let G=L.attributes,W=k.getAttributes(),H=F.defaultAttributeValues;for(let tt in W){let Y=W[tt];if(Y.location>=0){let j=G[tt];if(j===void 0&&(tt==="instanceMatrix"&&O.instanceMatrix&&(j=O.instanceMatrix),tt==="instanceColor"&&O.instanceColor&&(j=O.instanceColor)),j!==void 0){let et=j.normalized,vt=j.itemSize,Ot=t.get(j);if(Ot===void 0)continue;let Z=Ot.buffer,ft=Ot.type,bt=Ot.bytesPerElement,Rt=ft===i.INT||ft===i.UNSIGNED_INT||j.gpuType===ha;if(j.isInterleavedBufferAttribute){let mt=j.data,Ft=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,fe=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Lt=0;Lt<Y.locationSize;Lt++)m(Y.location+Lt,mt.meshPerAttribute);O.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Lt=0;Lt<Y.locationSize;Lt++)g(Y.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Lt=0;Lt<Y.locationSize;Lt++)E(Y.location+Lt,vt/Y.locationSize,ft,et,Ft*bt,(fe+vt/Y.locationSize*Lt)*bt,Rt)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<Y.locationSize;mt++)m(Y.location+mt,j.meshPerAttribute);O.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<Y.locationSize;mt++)g(Y.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let mt=0;mt<Y.locationSize;mt++)E(Y.location+mt,vt/Y.locationSize,ft,et,vt*bt,vt/Y.locationSize*mt*bt,Rt)}}else if(H!==void 0){let et=H[tt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(Y.location,et);break;case 3:i.vertexAttrib3fv(Y.location,et);break;case 4:i.vertexAttrib4fv(Y.location,et);break;default:i.vertexAttrib1fv(Y.location,et)}}}}M()}function R(){N();for(let O in n){let F=n[O];for(let k in F){let L=F[k];for(let G in L){let W=L[G];for(let H in W)h(W[H].object),delete W[H];delete L[G]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let F=n[O.id];for(let k in F){let L=F[k];for(let G in L){let W=L[G];for(let H in W)h(W[H].object),delete W[H];delete L[G]}}delete n[O.id]}function x(O){for(let F in n){let k=n[F];for(let L in k){let G=k[L];if(G[O.id]===void 0)continue;let W=G[O.id];for(let H in W)h(W[H].object),delete W[H];delete G[O.id]}}}function b(O){for(let F in n){let k=n[F],L=O.isInstancedMesh===!0?O.id:0,G=k[L];if(G!==void 0){for(let W in G){let H=G[W];for(let tt in H)h(H[tt].object),delete H[tt];delete G[W]}delete k[L],Object.keys(k).length===0&&delete n[F]}}}function N(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function K0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function J0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Pn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Qe&&x!==Cn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:T,maxSamples:R,samples:w}}function j0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new an,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,E=M*4,T=m.clippingState||null;l.value=T,T=h(p,d,E,f);for(let R=0;R!==E;++R)T[R]=e[R];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,T=f;E!==v;++E,T+=4)o.copy(u[E]).applyMatrix4(M,a),o.normal.toArray(g,T),g[T+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Ir=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xi(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:zi});r.uniforms.tEquirect.value=e;let o=new Ee(s,r),a=e.minFilter;return e.minFilter===ei&&(e.minFilter=$e),new Ms(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ed=256,Q0=3,tg=20,Td=256,wd=16,eg=3,ng=new D,ig=new Vt,Za=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new Ee(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ng}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(ig));let g=new Ms(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ed,Ec(t))}_fromTexture(t,e){t.mapping===Gi||t.mapping===As?this._setSize(t.image.length===0?ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nd(t,!1,!1),n=Math.log2(t)-Q0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Gi||t.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=id()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sg(),this._integrationMaterial=rg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-eg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Td*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=og());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function nd(i,t,e){return new Ir(i,{minFilter:ei,generateMipmaps:t,type:Rn,colorSpace:js,depthBuffer:e})}function Dr(i,t,e){return new Dn({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:Ke,blending:zi,depthTest:!1,depthWrite:!1})}function sg(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rg(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function og(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function id(){return Dr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function sd(){return Dr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ag(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===aa||f===la)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Ir(p.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===aa||f===la,v=f===Gi||f===As;if(p||v){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Za(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let M=d.image;return p&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Za(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===aa?d.mapping=Gi:f===la&&(d.mapping=As),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function lg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ys("WebGLRenderer: "+n+" extension not supported."),s}}}function cg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function u(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=v!==null?v.array.length:g.array.length/3-1,E=g.count>=65535?sr:ir,T=new E(Math.ceil(M/3)*6,1),R=T.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,N=0;b<M;b+=3){let C=x[b+0],O=x[b+1],F=x[b+2];R[N++]=C,R[N++]=O,R[N++]=O,R[N++]=F,R[N++]=F,R[N++]=C}}else{m=g.version;for(let x=0,b=0;x<M;x+=3){let N=x+0,C=x+1,O=x+2;R[b++]=N,R[b++]=C,R[b++]=C,R[b++]=O,R[b++]=O,R[b++]=N}}T.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,T)}function d(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function hg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ug(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dg(i,t,e){let n=new WeakMap,s=new ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let N=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let T=a.attributes.position.count*E,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let w=new Float32Array(T*R*4*u),x=new er(w,T,R,u);x.type=Cn,x.needsUpdate=!0;let b=E*4;for(let C=0;C<u;C++){let O=g[C],F=m[C],k=M[C],L=T*R*4*C;for(let G=0;G<O.count;G++){let W=G*b;f===!0&&(s.fromBufferAttribute(O,G),w[L+W+0]=s.x,w[L+W+1]=s.y,w[L+W+2]=s.z,w[L+W+3]=0),p===!0&&(s.fromBufferAttribute(F,G),w[L+W+4]=s.x,w[L+W+5]=s.y,w[L+W+6]=s.z,w[L+W+7]=0),v===!0&&(s.fromBufferAttribute(k,G),w[L+W+8]=s.x,w[L+W+9]=s.y,w[L+W+10]=s.z,w[L+W+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new yt(T,R)},n.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function fg(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var pg={[rc]:"LINEAR_TONE_MAPPING",[oc]:"REINHARD_TONE_MAPPING",[ac]:"CINEON_TONE_MAPPING",[lc]:"ACES_FILMIC_TONE_MAPPING",[hc]:"AGX_TONE_MAPPING",[uc]:"NEUTRAL_TONE_MAPPING",[cc]:"CUSTOM_TONE_MAPPING"};function mg(i,t,e,n,s,r){let o=new cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new je;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let u=new Wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ee(h,u),f=new _r(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,M=null,E=[],T=!1;this.setSize=function(R,w){o.setSize(R,w),a!==null&&a.setSize(R,w),l!==null&&l.setSize(R,w);for(let x=0;x<E.length;x++){let b=E[x];b.setSize&&b.setSize(R,w)}},this.setEffects=function(R){E=R,T=E.length>0&&E[0].isRenderPass===!0;let w=o.width,x=o.height;E.length>0&&a===null&&(a=new cn(w,x,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(w,x,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(N=>N.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Qn(w,x),r===!0&&(c.format=ni,c.type=Hi)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let N=0;N<E.length;N++){let C=E[N];C.setSize&&C.setSize(w,x),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(R,w){if(g||R.toneMapping===On&&E.length===0)return!1;if(M=w,w!==null){let x=w.width,b=w.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return T===!1&&R.setRenderTarget(o),m=R.toneMapping,R.toneMapping=On,!0},this.hasRenderPass=function(){return T},this.end=function(R,w){R.toneMapping=m,g=!0;let x=o,b=a;for(let N=0;N<E.length;N++){let C=E[N];C.enabled!==!1&&(C.render(R,b,x,w),C.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(p!==R.outputColorSpace||v!==R.toneMapping){p=R.outputColorSpace,v=R.toneMapping,u.defines={},Zt.getTransfer(p)===ie&&(u.defines.SRGB_TRANSFER="");let N=pg[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(M),R.render(d,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ed=new Ze,Ad=new Qn(1,1),Cd=new ar(1),Rd=new er,Pd=new Lo,Ld=new or,rd=[],od=[],ad=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Ls(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ja(i,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),Ce(e,n)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),Ce(e,n)}}function Sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),Ce(e,n)}}function Mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function ja(i){return i.version===0&&(i.compareFunction=Sc,i.needsUpdate=!0),i}function Lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ja(Ad):r=Ed,e.setTexture2D(t||r,s)}function Ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pd,s)}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ja(Cd):r=Ld,e.setTextureCube(t||r,s)}function Ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rd,s)}function Og(i){switch(i){case 5126:return gg;case 35664:return _g;case 35665:return xg;case 35666:return vg;case 35674:return yg;case 35675:return bg;case 35676:return Sg;case 5124:case 35670:return Mg;case 35667:case 35671:return Tg;case 35668:case 35672:return wg;case 35669:case 35673:return Eg;case 5125:return Ag;case 36294:return Cg;case 36295:return Rg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Ug(i,t){i.uniform1fv(this.addr,t)}function Fg(i,t){let e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function Bg(i,t){let e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function kg(i,t){let e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function zg(i,t){let e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vg(i,t){let e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gg(i,t){let e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hg(i,t){i.uniform1iv(this.addr,t)}function Xg(i,t){i.uniform2iv(this.addr,t)}function Wg(i,t){i.uniform3iv(this.addr,t)}function Yg(i,t){i.uniform4iv(this.addr,t)}function qg(i,t){i.uniform1uiv(this.addr,t)}function $g(i,t){i.uniform2uiv(this.addr,t)}function Zg(i,t){i.uniform3uiv(this.addr,t)}function Kg(i,t){i.uniform4uiv(this.addr,t)}function Jg(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ja(Ad):o=Ed;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function jg(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pd,r[o])}function Qg(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ja(Cd):o=Ld;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function t_(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rd,r[o])}function e_(i){switch(i){case 5126:return Ug;case 35664:return Fg;case 35665:return Bg;case 35666:return kg;case 35674:return zg;case 35675:return Vg;case 35676:return Gg;case 5124:case 35670:return Hg;case 35667:case 35671:return Xg;case 35668:case 35672:return Wg;case 35669:case 35673:return Yg;case 5125:return qg;case 36294:return $g;case 36295:return Zg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return t_}}var Vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Og(e.type)}},Gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e_(e.type)}},Hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},kc=/(\w+)(\])?(\[|\.)?/g;function hd(i,t){i.seq.push(t),i.map[t.id]=t}function n_(i,t,e){let n=i.name,s=n.length;for(kc.lastIndex=0;;){let r=kc.exec(n),o=kc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hd(e,c===void 0?new Vc(a,i,t):new Gc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Hc(a),hd(e,u)),e=u}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);n_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ud(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var i_=37297,s_=0;function r_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var dd=new Bt;function o_(i){Zt._getMatrix(dd,Zt.workingColorSpace,i);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Qs:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+r_(i.getShaderSource(t),a)}else return r}function a_(i,t){let e=o_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l_={[rc]:"Linear",[oc]:"Reinhard",[ac]:"Cineon",[lc]:"ACESFilmic",[hc]:"AgX",[uc]:"Neutral",[cc]:"Custom"};function c_(i,t){let e=l_[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $a=new D;function h_(){Zt.getLuminanceCoefficients($a);let i=$a.x.toFixed(4),t=$a.y.toFixed(4),e=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function d_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Lr(i){return i!==""}function pd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(p_,m_)}function m_(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xc(e)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(g_,__)}function __(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var x_={[Sr]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function v_(i){return x_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y_={[As]:"ENVMAP_MODE_REFRACTION"};function b_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":y_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S_={[sc]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Nu]:"ENVMAP_BLENDING_ADD"};function M_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":S_[i.combine]||"ENVMAP_BLENDING_NONE"}function T_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=v_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=b_(e),u=M_(e),d=u_(e),f=d_(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Lr).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Lr).join(`
`),g.length>0&&(g+=`
`)):(v=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),g=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Yt.tonemapping_pars_fragment:"",e.toneMapping!==On?c_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,a_("linearToOutputTexel",e.outputColorSpace),h_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),o=Xc(o),o=pd(o,e),o=md(o,e),a=Xc(a),a=pd(a,e),a=md(a,e),o=gd(o),a=gd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+v+o,E=m+g+a,T=ud(s,s.VERTEX_SHADER,M),R=ud(s,s.FRAGMENT_SHADER,E);s.attachShader(p,T),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(T)||"",k=s.getShaderInfoLog(R)||"",L=O.trim(),G=F.trim(),W=k.trim(),H=!0,tt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,R);else{let Y=fd(s,T,"vertex"),j=fd(s,R,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+Y+`
`+j)}else L!==""?It("WebGLProgram: Program Info Log:",L):(G===""||W==="")&&(tt=!1);tt&&(C.diagnostics={runnable:H,programLog:L,vertexShader:{log:G,prefix:v},fragmentShader:{log:W,prefix:g}})}s.deleteShader(T),s.deleteShader(R),x=new Ps(s,p),b=f_(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,i_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=R,this}var w_=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yc(t),e.set(t,n)),n}},Yc=class{constructor(t){this.id=w_++,this.code=t,this.usedTimes=0}};function E_(i){return i===Ei||i===Cr||i===Rr}function A_(i,t,e,n,s,r){let o=new _s,a=new Wc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,N,C,O,F){let k=C.fog,L=O.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||G,W),tt=d[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&It("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,et=j!==void 0?j.length:0,vt=0;L.morphAttributes.position!==void 0&&(vt=1),L.morphAttributes.normal!==void 0&&(vt=2),L.morphAttributes.color!==void 0&&(vt=3);let Ot,Z,ft,bt;if(tt){let gt=Fn[tt];Ot=gt.vertexShader,Z=gt.fragmentShader}else{Ot=x.vertexShader,Z=x.fragmentShader;let gt=a.getVertexShaderStage(x),se=a.getFragmentShaderStage(x);a.update(x,gt,se),ft=gt.id,bt=se.id}let Rt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ft=O.isInstancedMesh===!0,fe=O.isBatchedMesh===!0,Lt=!!x.map,Jt=!!x.matcap,ne=!!H,it=ne&&H.isPMREMTexture===!0,St=!!x.aoMap,At=!!x.lightMap,Gt=!!x.bumpMap&&x.wireframe===!1,Kt=!!x.normalMap,ve=!!x.displacementMap,ye=!!x.emissiveMap,We=!!x.metalnessMap,un=!!x.roughnessMap,dn=x.anisotropy>0,U=x.clearcoat>0,fn=x.diffuseRoughness>0,pe=x.dispersion>0,me=x.retroreflectivity>0,pt=x.iridescence>0,Te=x.sheen>0,Dt=x.transmission>0,kt=dn&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,z=U&&!!x.clearcoatRoughnessMap,nt=fn&&!!x.diffuseRoughnessMap,Q=pt&&!!x.iridescenceMap,ot=pt&&!!x.iridescenceThicknessMap,ut=Te&&!!x.sheenColorMap,$=Te&&!!x.sheenRoughnessMap,K=!!x.specularMap,lt=!!x.specularColorMap,P=!!x.specularIntensityMap,J=Dt&&!!x.transmissionMap,q=Dt&&!!x.thicknessMap,ct=!!x.gradientMap,rt=!!x.alphaMap,at=x.alphaTest>0,Ct=!!x.alphaHash,Xt=!!x.extensions,st=On;x.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Pt=it?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ht={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:Ot,fragmentShader:Z,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:fe,batchingColor:fe&&O._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&O.instanceColor!==null,instancingMorph:Ft&&O.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Lt,matcap:Jt,envMap:ne,envMapMode:ne&&H.mapping,envMapPMREM:it,envMapMaxLod:it?Pt.length-1:null,envMapSize:it?Pt[0].width:null,aoMap:St,lightMap:At,bumpMap:Gt,normalMap:Kt,displacementMap:ve,emissiveMap:ye,normalMapObjectSpace:Kt&&x.normalMapType===Fu,normalMapTangentSpace:Kt&&x.normalMapType===Ya,packedNormalMap:Kt&&x.normalMapType===Ya&&E_(x.normalMap.format),metalnessMap:We,roughnessMap:un,anisotropy:dn,anisotropyMap:kt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:fn,diffuseRoughnessMap:nt,dispersion:pe,retroreflection:me,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:Te,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:K,specularColorMap:lt,specularIntensityMap:P,transmission:Dt,transmissionMap:J,thicknessMap:q,gradientMap:ct,opaque:x.transparent===!1&&x.blending===Es&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:at,alphaHash:Ct,combine:x.combine,mapUv:Lt&&f(x.map.channel),aoMapUv:St&&f(x.aoMap.channel),lightMapUv:At&&f(x.lightMap.channel),bumpMapUv:Gt&&f(x.bumpMap.channel),normalMapUv:Kt&&f(x.normalMap.channel),displacementMapUv:ve&&f(x.displacementMap.channel),emissiveMapUv:ye&&f(x.emissiveMap.channel),metalnessMapUv:We&&f(x.metalnessMap.channel),roughnessMapUv:un&&f(x.roughnessMap.channel),anisotropyMapUv:kt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:lt&&f(x.specularColorMap.channel),specularIntensityMapUv:P&&f(x.specularIntensityMap.channel),transmissionMapUv:J&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:rt&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Kt||dn),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!L.attributes.uv&&(Lt||rt),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Kt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:vt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Lt&&x.map.isVideoTexture===!0&&Zt.getTransfer(x.map.colorSpace)===ie,decodeVideoTextureEmissive:ye&&x.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(x.emissiveMap.colorSpace)===ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nn,flipSided:x.side===Ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&x.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)b.push(N),b.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let b=d[x.type],N;if(b){let C=Fn[b];N=ju.clone(C.uniforms)}else N=x.uniforms;return N}function E(x,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new T_(i,b,x,s),c.push(N),h.set(b,N)),N}function T(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:R,programs:c,dispose:w}}function C_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function R_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function xd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,g,m){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},i[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=o(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=g,M.group=m),t++,M}function l(d,f,p,v,g,m,M){M.reversedDepth===!0&&(g=-g);let E=a(d,f,p,v,g,m);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(d,f,p,v,g,m){let M=a(d,f,p,v,g,m);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||R_),n.length>1&&n.sort(f||xd),s.length>1&&s.sort(f||xd)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function P_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vd,i.set(n,[o])):s>=r.length?(o=new vd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function L_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Vt};break;case"SpotLight":e={position:new D,direction:new D,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function I_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var D_=0;function N_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function O_(i){let t=new L_,e=I_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ce,o=new ce;function a(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,M=0,E=0,T=0,R=0,w=0,x=0,b=0,N=0,C=0;c.sort(N_);for(let F=0,k=c.length;F<k;F++){let L=c[F],G=L.color,W=L.intensity,H=L.distance,tt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ei?tt=L.shadow.map.texture:tt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*W,u+=G.g*W,d+=G.b*W;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],W);C++}else if(L.isSunLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,et=e.get(L);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=et,n.sunShadowMap[p]=tt;let vt=j.getViewportCount();for(let Ot=0;Ot<vt;Ot++)n.sunShadowMatrix[v+Ot]=j.getMatrix(Ot),n.sunShadowCascade[v+Ot]=j._cascadeData[Ot];v+=vt,p++}n.sun[f]=Y,f++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,et=e.get(L);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=tt,n.directionalShadowMatrix[g]=L.shadow.matrix,R++}n.directional[g]=Y,g++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(G).multiplyScalar(W),Y.distance=H,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[M]=Y;let j=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,j.updateMatrices(L),L.castShadow&&N++),n.spotLightMatrix[M]=j.matrix,L.castShadow){let et=e.get(L);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.spotShadow[M]=et,n.spotShadowMap[M]=tt,x++}M++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(G).multiplyScalar(W),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=Y,E++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let j=L.shadow,et=e.get(L);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=tt,n.pointShadowMatrix[m]=L.shadow.matrix,w++}n.point[m]=Y,m++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(W),Y.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[T]=Y,T++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let O=n.hash;(O.sunLength!==f||O.directionalLength!==g||O.pointLength!==m||O.spotLength!==M||O.rectAreaLength!==E||O.hemiLength!==T||O.numSunShadows!==p||O.numDirectionalShadows!==R||O.numPointShadows!==w||O.numSpotShadows!==x||O.numSpotMaps!==b||O.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=E,n.point.length=m,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=C,O.sunLength=f,O.directionalLength=g,O.pointLength=m,O.spotLength=M,O.rectAreaLength=E,O.hemiLength=T,O.numSunShadows=p,O.numDirectionalShadows=R,O.numPointShadows=w,O.numSpotShadows=x,O.numSpotMaps=b,O.numLightProbes=C,n.version=D_++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let T=c[M];if(T.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(m),u++}else if(T.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(T.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function yd(i){let t=new O_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function U_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yd(i),t.set(s,[a])):r>=o.length?(a=new yd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var F_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,k_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],z_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],bd=new ce,Pr=new D,zc=new D;function V_(i,t,e){let n=new _i,s=new yt,r=new yt,o=new ge,a=new Yo,l=new qo,c={},h=e.maxTextureSize,u={[wi]:Ke,[Ke]:wi,[Nn]:Nn},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:F_,fragmentShader:B_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ee(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let m=this.type;this.render=function(w,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===pu&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let N=i.getRenderTarget(),C=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),F=i.state;F.setBlending(zi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==this.type;k&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=w.length;L<G;L++){let W=w[L],H=W.shadow;if(H===void 0){It("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let tt=H.getFrameExtents();s.multiply(tt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,H.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||k===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ws){if(W.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new cn(s.x,s.y,{format:Ei,type:Rn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Qn(s.x,s.y,Cn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Kn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=De,H.map.depthTexture.magFilter=De}else W.isPointLight?(H.map=new Ir(s.x),H.map.depthTexture=new ar(s.x,An)):(H.map=new cn(s.x,s.y),H.map.depthTexture=new Qn(s.x,s.y,An)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Kn,this.type===Sr?(H.map.depthTexture.compareFunction=Y?bc:yc,H.map.depthTexture.minFilter=$e,H.map.depthTexture.magFilter=$e):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=De,H.map.depthTexture.magFilter=De);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,b);let et=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let vt=0;vt<j;vt++){let Ot=H.getCamera(vt);if(W.isPointLight){let Z=H.camera,ft=H.matrix,bt=W.distance||Z.far;bt!==Z.far&&(Z.far=bt,Z.updateProjectionMatrix()),Pr.setFromMatrixPosition(W.matrixWorld),Z.position.copy(Pr),zc.copy(Z.position),zc.add(k_[vt]),Z.up.copy(z_[vt]),Z.lookAt(zc),Z.updateMatrixWorld(),ft.makeTranslation(-Pr.x,-Pr.y,-Pr.z),bd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(bd,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(H.map),i.clear());let Z=H.getViewport(vt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(o)}n=H.getFrustum(vt),T(x,b,Ot,W,et,this.type)}H.isPointLightShadow!==!0&&this.type===ws&&M(H,b),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(N,C,O)};function M(w,x){let b=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new cn(s.x,s.y,{format:Ei,type:Rn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,f,v,null)}function E(w,x,b,N){let C=null,O=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)C=O;else if(C=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=C.uuid,k=x.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let G=L[k];G===void 0&&(G=C.clone(),L[k]=G,x.addEventListener("dispose",R)),C=G}if(C.visible=x.visible,C.wireframe=x.wireframe,N===ws?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=b}return C}function T(w,x,b,N,C,O){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===ws)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let L=t.update(w),G=w.material;if(Array.isArray(G)){let W=L.groups;for(let H=0,tt=W.length;H<tt;H++){let Y=W[H],j=G[Y.materialIndex];if(j&&j.visible){let et=E(w,j,N,O);w.onBeforeShadow(i,w,x,b,L,et,Y),i.renderBufferDirect(b,null,L,et,w,Y),w.onAfterShadow(i,w,x,b,L,et,Y)}}}else if(G.visible){let W=E(w,G,N,O);w.onBeforeShadow(i,w,x,b,L,W,null),i.renderBufferDirect(b,null,L,W,w,null),w.onAfterShadow(i,w,x,b,L,W,null)}}let k=w.children;for(let L=0,G=k.length;L<G;L++)T(k[L],x,b,N,C,O)}function R(w){w.target.removeEventListener("dispose",R);for(let b in c){let N=c[b],C=w.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function G_(i,t){function e(){let P=!1,J=new ge,q=null,ct=new ge(0,0,0,0);return{setMask:function(rt){q!==rt&&!P&&(i.colorMask(rt,rt,rt,rt),q=rt)},setLocked:function(rt){P=rt},setClear:function(rt,at,Ct,Xt,st){st===!0&&(rt*=Xt,at*=Xt,Ct*=Xt),J.set(rt,at,Ct,Xt),ct.equals(J)===!1&&(i.clearColor(rt,at,Ct,Xt),ct.copy(J))},reset:function(){P=!1,q=null,ct.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,q=null,ct=null,rt=null;return{setReversed:function(at){if(J!==at){let Ct=t.get("EXT_clip_control");at?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),J=at;let Xt=rt;rt=null,this.setClear(Xt)}},getReversed:function(){return J},setTest:function(at){at?mt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(at){q!==at&&!P&&(i.depthMask(at),q=at)},setFunc:function(at){if(J&&(at=$u[at]),ct!==at){switch(at){case yo:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case To:i.depthFunc(i.GEQUAL);break;case wo:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=at}},setLocked:function(at){P=at},setClear:function(at){rt!==at&&(rt=at,J&&(at=1-at),i.clearDepth(at))},reset:function(){P=!1,q=null,ct=null,rt=null,J=!1}}}function s(){let P=!1,J=null,q=null,ct=null,rt=null,at=null,Ct=null,Xt=null,st=null;return{setTest:function(Pt){P||(Pt?mt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Pt){J!==Pt&&!P&&(i.stencilMask(Pt),J=Pt)},setFunc:function(Pt,Ht,gt){(q!==Pt||ct!==Ht||rt!==gt)&&(i.stencilFunc(Pt,Ht,gt),q=Pt,ct=Ht,rt=gt)},setOp:function(Pt,Ht,gt){(at!==Pt||Ct!==Ht||Xt!==gt)&&(i.stencilOp(Pt,Ht,gt),at=Pt,Ct=Ht,Xt=gt)},setLocked:function(Pt){P=Pt},setClear:function(Pt){st!==Pt&&(i.clearStencil(Pt),st=Pt)},reset:function(){P=!1,J=null,q=null,ct=null,rt=null,at=null,Ct=null,Xt=null,st=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,M=null,E=null,T=null,R=null,w=null,x=null,b=new Vt(0,0,0),N=0,C=!1,O=null,F=null,k=null,L=null,G=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=tt>=1):Y.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=tt>=2);let j=null,et={},vt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Z=new ge().fromArray(vt),ft=new ge().fromArray(Ot);function bt(P,J,q,ct){let rt=new Uint8Array(4),at=i.createTexture();i.bindTexture(P,at),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<q;Ct++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(J+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return at}let Rt={};Rt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(us),Gt(!1),Kt(jl),mt(i.CULL_FACE),St(zi);function mt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ft(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function fe(P,J){return d[P]!==J?(i.bindFramebuffer(P,J),d[P]=J,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=J),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Lt(P,J){let q=p,ct=!1;if(P){q=f.get(J),q===void 0&&(q=[],f.set(J,q));let rt=P.textures;if(q.length!==rt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Ct=rt.length;at<Ct;at++)q[at]=i.COLOR_ATTACHMENT0+at;q.length=rt.length,ct=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ct=!0);ct&&i.drawBuffers(q)}function Jt(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let ne={[Vi]:i.FUNC_ADD,[gu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};ne[xu]=i.MIN,ne[vu]=i.MAX;let it={[yu]:i.ZERO,[bu]:i.ONE,[Su]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[Cu]:i.SRC_ALPHA_SATURATE,[Eu]:i.DST_COLOR,[Tu]:i.DST_ALPHA,[Mu]:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,[Au]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Pu]:i.ONE_MINUS_CONSTANT_COLOR,[Lu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function St(P,J,q,ct,rt,at,Ct,Xt,st,Pt){if(P===zi){g===!0&&(Ft(i.BLEND),g=!1);return}if(g===!1&&(mt(i.BLEND),g=!0),P!==mu){if(P!==m||Pt!==C){if((M!==Vi||R!==Vi)&&(i.blendEquation(i.FUNC_ADD),M=Vi,R=Vi),Pt)switch(P){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ql:i.blendFunc(i.ONE,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",P);break}else switch(P){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ql:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",P);break}E=null,T=null,w=null,x=null,b.set(0,0,0),N=0,m=P,C=Pt}return}rt=rt||J,at=at||q,Ct=Ct||ct,(J!==M||rt!==R)&&(i.blendEquationSeparate(ne[J],ne[rt]),M=J,R=rt),(q!==E||ct!==T||at!==w||Ct!==x)&&(i.blendFuncSeparate(it[q],it[ct],it[at],it[Ct]),E=q,T=ct,w=at,x=Ct),(Xt.equals(b)===!1||st!==N)&&(i.blendColor(Xt.r,Xt.g,Xt.b,st),b.copy(Xt),N=st),m=P,C=!1}function At(P,J){P.side===Nn?Ft(i.CULL_FACE):mt(i.CULL_FACE);let q=P.side===Ke;J&&(q=!q),Gt(q),P.blending===Es&&P.transparent===!1?St(zi):St(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ct=P.stencilWrite;a.setTest(ct),ct&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ye(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(P){O!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),O=P)}function Kt(P){P!==du?(mt(i.CULL_FACE),P!==F&&(P===jl?i.cullFace(i.BACK):P===fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),F=P}function ve(P){P!==k&&(H&&i.lineWidth(P),k=P)}function ye(P,J,q){P?(mt(i.POLYGON_OFFSET_FILL),(L!==J||G!==q)&&(L=J,G=q,o.getReversed()&&(J=-J,q=-q),i.polygonOffset(J,q))):Ft(i.POLYGON_OFFSET_FILL)}function We(P){P?mt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function un(P){P===void 0&&(P=i.TEXTURE0+W-1),j!==P&&(i.activeTexture(P),j=P)}function dn(P,J,q){q===void 0&&(j===null?q=i.TEXTURE0+W-1:q=j);let ct=et[q];ct===void 0&&(ct={type:void 0,texture:void 0},et[q]=ct),(ct.type!==P||ct.texture!==J)&&(j!==q&&(i.activeTexture(q),j=q),i.bindTexture(P,J||Rt[P]),ct.type=P,ct.texture=J)}function U(){let P=et[j];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function fn(){try{i.compressedTexImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function me(){try{i.texSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function pt(){try{i.texSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function kt(){try{i.texStorage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function A(){try{i.texStorage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function y(){try{i.texImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function z(){try{i.texImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function nt(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function Q(P,J){u[P]!==J&&(i.pixelStorei(P,J),u[P]=J)}function ot(P){Z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function ut(P){ft.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ft.copy(P))}function $(P,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let ct=q.get(P);ct===void 0&&(ct=i.getUniformBlockIndex(J,P.name),i.uniformBlockBinding(J,ct,ct),q.set(P,ct))}function K(P,J,q){let rt=c.get(J).get(P);l[rt]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,rt,q),l[rt]=q)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,et={},d={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,M=null,E=null,T=null,R=null,w=null,x=null,b=new Vt(0,0,0),N=0,C=!1,O=null,F=null,k=null,L=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ft,bindFramebuffer:fe,drawBuffers:Lt,useProgram:Jt,setBlending:St,setMaterial:At,setFlipSided:Gt,setCullFace:Kt,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:We,activeTexture:un,bindTexture:dn,unbindTexture:U,compressedTexImage2D:fn,compressedTexImage3D:pe,texImage2D:y,texImage3D:z,pixelStorei:Q,getParameter:nt,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:kt,texStorage3D:A,texSubImage2D:me,texSubImage3D:pt,compressedTexSubImage2D:Te,compressedTexSubImage3D:Dt,scissor:ot,viewport:ut,reset:lt}}function H_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return g?new OffscreenCanvas(A,y):tr("canvas")}function M(A,y,z){let nt=1,Q=kt(A);if((Q.width>z||Q.height>z)&&(nt=z/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(nt*Q.width),ut=Math.floor(nt*Q.height);d===void 0&&(d=m(ot,ut));let $=y?m(ot,ut):d;return $.width=ot,$.height=ut,$.getContext("2d").drawImage(A,0,0,ot,ut),It("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+ut+")."),$}else return"data"in A&&It("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.generateMipmaps}function T(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,y,z,nt,Q,ot=!1){if(A!==null){if(i[A]!==void 0)return i[A];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8),z===i.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),z===i.SHORT&&ut&&($=ut.R16_SNORM_EXT)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),y===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8),z===i.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),z===i.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),y===i.RGB&&(z===i.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),z===i.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),y===i.RGBA){let K=ot?Qs:Zt.getTransfer(Q);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=K===ie?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),z===i.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(A,y){let z;return A?y===null||y===An||y===Hi?z=i.DEPTH24_STENCIL8:y===Cn?z=i.DEPTH32F_STENCIL8:y===Cs&&(z=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===An||y===Hi?z=i.DEPTH_COMPONENT24:y===Cn?z=i.DEPTH_COMPONENT32F:y===Cs&&(z=i.DEPTH_COMPONENT16),z}function b(A,y){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==De&&A.minFilter!==$e?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function N(A){let y=new WeakRef(A);n.get(A).__ref=y,p.add(y),v.register(A,y,y)}function C(A){let y=n.get(A).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function O(A){k(A.target)}function F(A){L(A.target)}function k(A){A.removeEventListener("dispose",O),C(A),W(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function L(A){A.removeEventListener("dispose",F),C(A),tt(A)}function G(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?L(y):k(y))}p.clear(),u.clear()}function W(A){let y=n.get(A);if(y.__webglInit===void 0)return;let z=A.source,nt=f.get(z);if(nt){let Q=nt[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(A),Object.keys(nt).length===0&&f.delete(z)}n.remove(A)}function H(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let z=A.source,nt=f.get(z);delete nt[y.__cacheKey],o.memory.textures--}function tt(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&k(z),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let ot=0;ot<y.__webglFramebuffer[Q].length;ot++)i.deleteFramebuffer(y.__webglFramebuffer[Q][ot]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let nt=A.textures;for(let Q=0,ot=nt.length;Q<ot;Q++){let ut=n.get(nt[Q]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(nt[Q])}n.remove(A)}let Y=0;function j(){Y=0}function et(){return Y}function vt(A){Y=A}function Ot(){let A=Y;return A>=s.maxTextures&&It("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function Z(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ft(A,y){let z=n.get(A);if(A.isVideoTexture&&Te(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let nt=A.image;if(nt===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{At(z,A,y);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function bt(A,y){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){At(z,A,y);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function Rt(A,y){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){At(z,A,y);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function mt(A,y){let z=n.get(A);if(A.version>0&&z.__version!==A.version){Gt(z,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}let Ft={[ds]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},fe={[De]:i.NEAREST,[Ou]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[ca]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Lt={[ku]:i.NEVER,[Sc]:i.ALWAYS,[zu]:i.LESS,[yc]:i.LEQUAL,[Vu]:i.EQUAL,[bc]:i.GEQUAL,[Gu]:i.GREATER,[Hu]:i.NOTEQUAL};function Jt(A,y){if(y.type===Cn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===$e||y.magFilter===ca||y.magFilter===Mr||y.magFilter===ei||y.minFilter===$e||y.minFilter===ca||y.minFilter===Mr||y.minFilter===ei)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ft[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ft[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ft[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,fe[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,fe[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Lt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===De||y.minFilter!==Mr&&y.minFilter!==ei||y.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ne(A,y){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",O),N(y));let nt=y.source,Q=f.get(nt);Q===void 0&&(Q={},f.set(nt,Q));let ot=Z(y);if(ot!==A.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[ot].usedTimes++;let ut=Q[A.__cacheKey];ut!==void 0&&(Q[A.__cacheKey].usedTimes--,ut.usedTimes===0&&H(y)),A.__cacheKey=ot,A.__webglTexture=Q[ot].texture}return z}function it(A,y,z){return Math.floor(Math.floor(A/z)/y)}function St(A,y,z,nt){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,z,nt,y.data);else{ot.sort((P,J)=>P.start-J.start);let ut=0;for(let P=1;P<ot.length;P++){let J=ot[ut],q=ot[P],ct=J.start+J.count,rt=it(q.start,y.width,4),at=it(J.start,y.width,4);q.start<=ct+1&&rt===at&&it(q.start+q.count-1,y.width,4)===rt?J.count=Math.max(J.count,q.start+q.count-J.start):(++ut,ot[ut]=q)}ot.length=ut+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let P=0,J=ot.length;P<J;P++){let q=ot[P],ct=Math.floor(q.start/4),rt=Math.ceil(q.count/4),at=ct%y.width,Ct=Math.floor(ct/y.width),Xt=rt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,at,Ct,Xt,st,z,nt,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function At(A,y,z){let nt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(nt=i.TEXTURE_3D);let Q=ne(A,y),ot=y.source;e.bindTexture(nt,A.__webglTexture,i.TEXTURE0+z);let ut=n.get(ot);if(ot.version!==ut.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let st=Zt.getPrimaries(Zt.workingColorSpace),Pt=y.colorSpace===ii?null:Zt.getPrimaries(y.colorSpace),Ht=y.colorSpace===ii||st===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let K=M(y.image,!1,s.maxTextureSize);K=Dt(y,K);let lt=r.convert(y.format,y.colorSpace),P=r.convert(y.type),J=w(y.internalFormat,lt,P,y.normalized,y.colorSpace,y.isVideoTexture);Jt(nt,y);let q,ct=y.mipmaps,rt=y.isVideoTexture!==!0,at=ut.__version===void 0||Q===!0,Ct=ot.dataReady,Xt=b(y,K);if(y.isDepthTexture)J=x(y.format===ni,y.type),at&&(rt?e.texStorage2D(i.TEXTURE_2D,1,J,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,J,K.width,K.height,0,lt,P,null));else if(y.isDataTexture)if(ct.length>0){rt&&at&&e.texStorage2D(i.TEXTURE_2D,Xt,J,ct[0].width,ct[0].height);for(let st=0,Pt=ct.length;st<Pt;st++)q=ct[st],rt?Ct&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,lt,P,q.data):e.texImage2D(i.TEXTURE_2D,st,J,q.width,q.height,0,lt,P,q.data);y.generateMipmaps=!1}else rt?(at&&e.texStorage2D(i.TEXTURE_2D,Xt,J,K.width,K.height),Ct&&St(y,K,lt,P)):e.texImage2D(i.TEXTURE_2D,0,J,K.width,K.height,0,lt,P,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){rt&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,J,ct[0].width,ct[0].height,K.depth);for(let st=0,Pt=ct.length;st<Pt;st++)if(q=ct[st],y.format!==Pn)if(lt!==null)if(rt){if(Ct)if(y.layerUpdates.size>0){let Ht=Dc(q.width,q.height,y.format,y.type);for(let gt of y.layerUpdates){let se=q.data.subarray(gt*Ht/q.data.BYTES_PER_ELEMENT,(gt+1)*Ht/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,gt,q.width,q.height,1,lt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,lt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,J,q.width,q.height,K.depth,0,q.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,lt,P,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,J,q.width,q.height,K.depth,0,lt,P,q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{rt&&at&&e.texStorage2D(i.TEXTURE_2D,Xt,J,ct[0].width,ct[0].height);for(let st=0,Pt=ct.length;st<Pt;st++)q=ct[st],y.format!==Pn?lt!==null?rt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,lt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,st,J,q.width,q.height,0,q.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Ct&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,lt,P,q.data):e.texImage2D(i.TEXTURE_2D,st,J,q.width,q.height,0,lt,P,q.data)}else if(y.isDataArrayTexture)if(rt){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,J,K.width,K.height,K.depth),Ct)if(y.layerUpdates.size>0){let st=Dc(K.width,K.height,y.format,y.type);for(let Pt of y.layerUpdates){let Ht=K.data.subarray(Pt*st/K.data.BYTES_PER_ELEMENT,(Pt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,K.width,K.height,1,lt,P,Ht)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,P,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,K.width,K.height,K.depth,0,lt,P,K.data);else if(y.isData3DTexture)rt?(at&&e.texStorage3D(i.TEXTURE_3D,Xt,J,K.width,K.height,K.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,P,K.data)):e.texImage3D(i.TEXTURE_3D,0,J,K.width,K.height,K.depth,0,lt,P,K.data);else if(y.isFramebufferTexture){if(at)if(rt)e.texStorage2D(i.TEXTURE_2D,Xt,J,K.width,K.height);else{let st=K.width,Pt=K.height;for(let Ht=0;Ht<Xt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,J,st,Pt,0,lt,P,null),st>>=1,Pt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),K.parentNode!==st){st.appendChild(K),u.add(y),st.onpaint=Pt=>{let Ht=Pt.changedElements;for(let gt of u)Ht.includes(gt.image)&&(gt.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Ht=i.RGBA,gt=i.RGBA,se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ht,gt,se,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(rt&&at){let st=kt(ct[0]);e.texStorage2D(i.TEXTURE_2D,Xt,J,st.width,st.height)}for(let st=0,Pt=ct.length;st<Pt;st++)q=ct[st],rt?Ct&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,lt,P,q):e.texImage2D(i.TEXTURE_2D,st,J,lt,P,q);y.generateMipmaps=!1}else if(rt){if(at){let st=kt(K);e.texStorage2D(i.TEXTURE_2D,Xt,J,st.width,st.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,P,K)}else e.texImage2D(i.TEXTURE_2D,0,J,lt,P,K);E(y)&&y.mipmapsAutoUpdate===!0&&T(nt),ut.__version=ot.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Gt(A,y,z){if(y.image.length!==6)return;let nt=ne(A,y),Q=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let ot=n.get(Q);if(Q.version!==ot.__version||nt===!0){e.activeTexture(i.TEXTURE0+z);let ut=Zt.getPrimaries(Zt.workingColorSpace),$=y.colorSpace===ii?null:Zt.getPrimaries(y.colorSpace),K=y.colorSpace===ii||ut===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let lt=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,J=[];for(let gt=0;gt<6;gt++)!lt&&!P?J[gt]=M(y.image[gt],!0,s.maxCubemapSize):J[gt]=P?y.image[gt].image:y.image[gt],J[gt]=Dt(y,J[gt]);let q=J[0],ct=r.convert(y.format,y.colorSpace),rt=r.convert(y.type),at=w(y.internalFormat,ct,rt,y.normalized,y.colorSpace),Ct=y.isVideoTexture!==!0,Xt=ot.__version===void 0||nt===!0,st=Q.dataReady,Pt=b(y,q);Jt(i.TEXTURE_CUBE_MAP,y);let Ht;if(y.isDepthTexture){if(at=x(y.format===ni,y.type),Xt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,at,q.width,q.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,at,q.width,q.height,0,ct,rt,null)}else if(lt){Ct&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,at,q.width,q.height);for(let gt=0;gt<6;gt++){Ht=J[gt].mipmaps;for(let se=0;se<Ht.length;se++){let Pe=Ht[se];y.format!==Pn?ct!==null?Ct?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se,0,0,Pe.width,Pe.height,ct,Pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se,at,Pe.width,Pe.height,0,Pe.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se,0,0,Pe.width,Pe.height,ct,rt,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se,at,Pe.width,Pe.height,0,ct,rt,Pe.data)}}}else{if(Ht=y.mipmaps,Ct&&Xt){Ht.length>0&&Pt++;let gt=kt(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,at,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(P){Ct?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,J[gt].width,J[gt].height,ct,rt,J[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,at,J[gt].width,J[gt].height,0,ct,rt,J[gt].data);for(let se=0;se<Ht.length;se++){let ri=Ht[se].image[gt].image;Ct?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se+1,0,0,ri.width,ri.height,ct,rt,ri.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se+1,at,ri.width,ri.height,0,ct,rt,ri.data)}}else{Ct?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ct,rt,J[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,at,ct,rt,J[gt]);for(let se=0;se<Ht.length;se++){let Pe=Ht[se];Ct?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se+1,0,0,ct,rt,Pe.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se+1,at,ct,rt,Pe.image[gt])}}}E(y)&&y.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ot.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Kt(A,y,z,nt,Q,ot){let ut=r.convert(z.format,z.colorSpace),$=r.convert(z.type),K=w(z.internalFormat,ut,$,z.normalized,z.colorSpace),lt=n.get(y),P=n.get(z);if(P.__renderTarget=y,!lt.__hasExternalTextures){let J=Math.max(1,y.width>>ot),q=Math.max(1,y.height>>ot);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,K,J,q,y.depth,0,ut,$,null):e.texImage2D(Q,ot,K,J,q,0,ut,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),pt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Q,P.__webglTexture,0,me(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Q,P.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(A,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let nt=y.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ot=x(y.stencilBuffer,Q),ut=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(y),ot,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(y),ot,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ot,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,A)}else{let nt=y.textures;for(let Q=0;Q<nt.length;Q++){let ot=nt[Q],ut=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),K=w(ot.internalFormat,ut,$,ot.normalized,ot.colorSpace);pt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(y),K,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(y),K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(A,y,z){let nt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(y.depthTexture);Q.__renderTarget=y;let ot=nt?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||ot.width!==y.width||ot.height!==y.height)&&(ot.width=y.width,ot.height=y.height,y.depthTexture.needsUpdate=!0),nt?mt(y.depthTexture,0):ft(y.depthTexture,0);let ut=Q.__webglTexture,$=me(y),K=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,lt=y.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Kn)pt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,ut,0);else if(y.depthTexture.format===ni)pt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(A){let y=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),nt){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=nt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let nt=0;nt<6;nt++)ye(y.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?ye(y.__webglFramebuffer[0],A,0):ye(y.__webglFramebuffer,A,0);else if(z){y.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[nt]),y.__webglDepthbuffer[nt]===void 0)y.__webglDepthbuffer[nt]=i.createRenderbuffer(),ve(y.__webglDepthbuffer[nt],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ve(y.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function un(A,y,z){let nt=n.get(A);y!==void 0&&Kt(nt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&We(A)}function dn(A){let y=A.texture,z=n.get(A),nt=n.get(y);A.addEventListener("dispose",F),N(A);let Q=A.textures,ot=A.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=y.version,o.memory.textures++),ot){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let K=0;K<y.mipmaps.length;K++)z.__webglFramebuffer[$][K]=i.createFramebuffer()}else z.__webglFramebuffer[$]=i.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)z.__webglFramebuffer[$]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ut)for(let $=0,K=Q.length;$<K;$++){let lt=n.get(Q[$]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&pt(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let K=Q[$];z.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let lt=r.convert(K.format,K.colorSpace),P=r.convert(K.type),J=w(K.internalFormat,lt,P,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=me(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,J,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,z.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)Kt(z.__webglFramebuffer[$][K],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Kt(z.__webglFramebuffer[$],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(y)?T(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,K=Q.length;$<K;$++){let lt=Q[$],P=n.get(lt),J=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,P.__webglTexture),Jt(J,lt),Kt(z.__webglFramebuffer,A,lt,i.COLOR_ATTACHMENT0+$,J,0),E(lt)&&T(J)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,nt.__webglTexture),Jt($,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)Kt(z.__webglFramebuffer[K],A,y,i.COLOR_ATTACHMENT0,$,K);else Kt(z.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,$,0);E(y)?T($):y.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&We(A)}function U(A){let y=A.textures;for(let z=0,nt=y.length;z<nt;z++){let Q=y[z];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ot=R(A),ut=n.get(Q).__webglTexture;e.bindTexture(ot,ut),T(ot),e.unbindTexture()}}}let fn=[];function pe(A){if(A.samples>0){if(pt(A)===!1){let y=A.textures,z=A.width,nt=A.height,Q=i.COLOR_BUFFER_BIT,ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(A),$=y.length>1;if($)for(let lt=0;lt<y.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<y.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let P=n.get(y[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,z,nt,0,0,z,nt,Q,i.NEAREST),l===!0&&(fn.length=0,fn.push(i.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&fn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let lt=0;lt<y.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let P=n.get(y[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function me(A){return Math.min(s.maxSamples,A.samples)}function pt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Te(A){let y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Dt(A,y){let z=A.colorSpace,nt=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==js&&z!==ii&&(Zt.getTransfer(z)===ie?(nt!==Pn||Q!==Qe)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",z)),y}function kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=j,this.getTextureUnits=et,this.setTextureUnits=vt,this.setTexture2D=ft,this.setTexture2DArray=bt,this.setTexture3D=Rt,this.setTextureCube=mt,this.rebindTextures=un,this.setupRenderTarget=dn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=pt,this.dispose=G}function X_(i,t){function e(n,s=ii){let r,o=Zt.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fc)return i.BYTE;if(n===pc)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===ha)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===_c)return i.ALPHA;if(n===xc)return i.RGB;if(n===Pn)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===vc)return i.RED;if(n===fa)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===pa)return i.RG_INTEGER;if(n===ma)return i.RGBA_INTEGER;if(n===Tr||n===wr||n===Er||n===Ar)if(o===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===_a||n===xa||n===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ya||n===ba||n===Sa||n===Ma||n===Ta||n===Cr||n===wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ya||n===ba)return o===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ma)return r.COMPRESSED_R11_EAC;if(n===Ta)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Cr)return r.COMPRESSED_RG11_EAC;if(n===wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ea||n===Aa||n===Ca||n===Ra||n===Pa||n===La||n===Ia||n===Da||n===Na||n===Oa||n===Ua||n===Fa||n===Ba||n===ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ea)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Aa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ca)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ra)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===La)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ia)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Da)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Na)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ba)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ka)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===za||n===Va||n===Ga)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===za)return o===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ha||n===Xa||n===Rr||n===Wa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var W_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:W_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends wn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new qc,m={},M=e.getContextAttributes(),E=null,T=null,R=[],w=[],x=new yt,b=null,N=null,C=new qe;C.viewport=new ge;let O=new qe;O.viewport=new ge;let F=[C,O],k=new ra,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=R[Z];return ft===void 0&&(ft=new xs,R[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=R[Z];return ft===void 0&&(ft=new xs,R[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=R[Z];return ft===void 0&&(ft=new xs,R[Z]=ft),ft.getHandSpace()};function W(Z){let ft=w.indexOf(Z.inputSource);if(ft===-1)return;let bt=R[ft];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||o),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",tt);for(let Z=0;Z<R.length;Z++){let ft=w[Z];ft!==null&&(w[Z]=null,R[Z].disconnect(ft))}L=null,G=null,g.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(E),f=null,d=null,u=null,s=null,T=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),N!==null){let Z=N.camera;Z.fov=N.fov,Z.zoom=N.zoom,Z.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Rt=null,mt=null;M.depth&&(mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=M.stencil?ni:Kn,Rt=M.stencil?Hi:An);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new cn(d.textureWidth,d.textureHeight,{format:Pn,type:Qe,depthTexture:new Qn(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new cn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(Z){for(let ft=0;ft<Z.removed.length;ft++){let bt=Z.removed[ft],Rt=w.indexOf(bt);Rt>=0&&(w[Rt]=null,R[Rt].disconnect(bt))}for(let ft=0;ft<Z.added.length;ft++){let bt=Z.added[ft],Rt=w.indexOf(bt);if(Rt===-1){for(let Ft=0;Ft<R.length;Ft++)if(Ft>=w.length){w.push(bt),Rt=Ft;break}else if(w[Ft]===null){w[Ft]=bt,Rt=Ft;break}if(Rt===-1)break}let mt=R[Rt];mt&&mt.connect(bt)}}function Y(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,bt=Z.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),k.near=O.near=C.near=ft,k.far=O.far=C.far=bt,(L!==k.near||G!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,G=k.far),k.layers.mask=Z.layers.mask|6,C.layers.mask=k.layers.mask&-5,O.layers.mask=k.layers.mask&-3;let Rt=Z.parent,mt=k.cameras;Y(k,Rt);for(let Ft=0;Ft<mt.length;Ft++)Y(mt[Ft],Rt);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&Z.isPerspectiveCamera&&(N={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,k,Rt)};function j(Z,ft,bt){bt===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ms*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(Z){return m[Z]};let et=null;function vt(Z,ft){if(h=ft.getViewerPose(c||o),p=ft,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let Rt=!1;bt.length!==k.cameras.length&&(k.cameras.length=0,Rt=!0);for(let Lt=0;Lt<bt.length;Lt++){let Jt=bt[Lt],ne=null;if(f!==null)ne=f.getViewport(Jt);else{let St=u.getViewSubImage(d,Jt);ne=St.viewport,Lt===0&&(t.setRenderTargetTextures(T,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(T))}let it=F[Lt];it===void 0&&(it=new qe,it.layers.enable(Lt),it.viewport=new ge,F[Lt]=it),it.matrix.fromArray(Jt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Jt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ne.x,ne.y,ne.width,ne.height),Lt===0&&(k.matrix.copy(it.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Rt===!0&&k.cameras.push(it)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Lt=u.getDepthInformation(bt[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Lt=0;Lt<bt.length;Lt++){let Jt=bt[Lt].camera;if(Jt){let ne=m[Jt];ne||(ne=new lr,m[Jt]=ne);let it=u.getCameraImage(Jt);ne.sourceTexture=it}}}}for(let bt=0;bt<R.length;bt++){let Rt=w[bt],mt=R[bt];Rt!==null&&mt!==void 0&&mt.update(Rt,ft,c||o)}et&&et(Z,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Ot=new Sd;Ot.setAnimationLoop(vt),this.setAnimationLoop=function(Z){et=Z},this.dispose=function(){}}},q_=new ce,Id=new Bt;Id.set(-1,0,0,0,1,0,0,0,1);function $_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Pc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,E,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ke&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ke&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),E=M.envMap,T=M.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Id),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z_(i,t,e,n){let s={},r={};function o(M,E){let T=E.program;n.uniformBlockBinding(M,T,s[M.id])}function a(M,E){let T=s[M.id];T===void 0&&(p(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",g));let R=E.program;n.updateUBOMapping(M,R);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let E=i.createBuffer(),T=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,T,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],T=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,x=T.length;w<x;w++){let b=T[w];if(Array.isArray(b))for(let N=0,C=b.length;N<C;N++)h(b[N],w,N,R);else h(b,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,T,R){if(d(M,E,T,R)===!0){let w=M.__offset,x=M.value;if(Array.isArray(x)){let b=0;for(let N=0;N<x.length;N++){let C=x[N],O=v(C,!0);u(C,M.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function u(M,E,T){typeof M=="number"||typeof M=="boolean"?E[T]=M:M.isMatrix3?(E[T]=M.elements[0],E[T+1]=M.elements[1],E[T+2]=M.elements[2],E[T+3]=0,E[T+4]=M.elements[3],E[T+5]=M.elements[4],E[T+6]=M.elements[5],E[T+7]=0,E[T+8]=M.elements[6],E[T+9]=M.elements[7],E[T+10]=M.elements[8],E[T+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-T),T):M.toArray(E,T)}function d(M,E,T,R){let w=M.value,x=E+"_"+T;if(Array.isArray(w)){R[x]===void 0&&(R[x]=[]);let b=R[x],N=!1;for(let C=0;C<w.length;C++)f(w[C],b,C)===!0&&(N=!0);return N}return f(w,R,x)}function f(M,E,T){if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:ArrayBuffer.isView(M)?E[T]=M.slice():E[T]=M.clone(),!0;{let R=E[T];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return E[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function p(M){let E=M.uniforms,T=0,R=16;for(let x=0,b=E.length;x<b;x++){let N=Array.isArray(E[x])?E[x]:[E[x]];for(let C=0,O=N.length;C<O;C++){let F=N[C],k=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(E[x])||Array.isArray(F.value),G=T;for(let H=0,tt=k.length;H<tt;H++){let Y=k[H],j=v(Y,L),et=T%R,vt=et%j.boundary,Ot=et+vt;T+=vt,Ot!==0&&R-Ot<j.storage&&(T+=R-Ot),H===0&&(G=T),T+=j.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((T-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let w=T%R;return w>0&&(T+=R-w),M.__size=T,M.__cache={},this}function v(M,E){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):It("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(M){let E=M.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var K_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Un=null;function J_(){return Un===null&&(Un=new Do(K_,16,16,Ei,Rn),Un.name="DFG_LUT",Un.minFilter=$e,Un.magFilter=$e,Un.wrapS=In,Un.wrapT=In,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}var Ka=class{constructor(t={}){let{canvas:e=Wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qe}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=f,g=new Set([ma,pa,fa]),m=new Set([Qe,An,Cs,Hi,ua,da]),M=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},R=null,w=null,x=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,F=null,k=null,L=null,G=null;this._outputColorSpace=Oe;let W=0,H=0,tt=null,Y=-1,j=null,et=new ge,vt=new ge,Ot=null,Z=new Vt(0),ft=0,bt=e.width,Rt=e.height,mt=1,Ft=null,fe=null,Lt=new ge(0,0,bt,Rt),Jt=new ge(0,0,bt,Rt),ne=!1,it=new _i,St=new No,At=!1,Gt=!1,Kt=new ce,ve=new D,ye=new ge,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},un=!1;function dn(){return tt===null?mt:1}let U=n;function fn(S,I){return e.getContext(S,I)}let pe,me,pt,Te,Dt,kt,A,y,z,nt,Q,ot,ut,$,K,lt,P,J,q,ct,rt,at,Ct;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",gt,!1),U===null){let I="webgl2";if(U=fn(I,S),U===null)throw fn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(S){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ut("WebGLRenderer: "+S.message),S}function Xt(){pe=new lg(U),pe.init(),rt=new X_(U,pe),me=new J0(U,pe,t,rt),pt=new G_(U,pe),me.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),k=U.createFramebuffer(),L=U.createFramebuffer(),G=U.createFramebuffer(),Te=new ug(U),Dt=new C_,kt=new H_(U,pe,pt,Dt,me,rt,Te),A=new ag(C),y=new fp(U),at=new Z0(U,y),z=new cg(U,y,Te,at),nt=new fg(U,z,y,at,Te),J=new dg(U,me,kt),K=new j0(Dt),Q=new A_(C,A,pe,me,at,K),ot=new $_(C,Dt),ut=new P_,$=new U_(pe),P=new $0(C,A,pt,nt,p,l),lt=new V_(C,nt,me),Ct=new Z_(U,Te,me,pt),q=new K0(U,pe,Te),ct=new hg(U,pe,Te),Te.programs=Q.programs,C.capabilities=me,C.extensions=pe,C.properties=Dt,C.renderLists=ut,C.shadowMap=lt,C.state=pt,C.info=Te}v!==Qe&&(N=new mg(v,e.width,e.height,a,s,r));let st=new $c(C,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=pe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=pe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(S){S!==void 0&&(mt=S,this.setSize(bt,Rt,!1))},this.getSize=function(S){return S.set(bt,Rt)},this.setSize=function(S,I,X=!0){if(st.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=S,Rt=I,e.width=Math.floor(S*mt),e.height=Math.floor(I*mt),X===!0&&(e.style.width=S+"px",e.style.height=I+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(bt*mt,Rt*mt).floor()},this.setDrawingBufferSize=function(S,I,X){bt=S,Rt=I,mt=X,e.width=Math.floor(S*X),e.height=Math.floor(I*X),this.setViewport(0,0,S,I)},this.setEffects=function(S){if(v===Qe){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let I=0;I<S.length;I++)if(S[I].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(et)},this.getViewport=function(S){return S.copy(Lt)},this.setViewport=function(S,I,X,B){S.isVector4?Lt.set(S.x,S.y,S.z,S.w):Lt.set(S,I,X,B),pt.viewport(et.copy(Lt).multiplyScalar(dn()).round())},this.getScissor=function(S){return S.copy(Jt)},this.setScissor=function(S,I,X,B){S.isVector4?Jt.set(S.x,S.y,S.z,S.w):Jt.set(S,I,X,B),pt.scissor(vt.copy(Jt).multiplyScalar(dn()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(S){pt.setScissorTest(ne=S)},this.setOpaqueSort=function(S){Ft=S},this.setTransparentSort=function(S){fe=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,X=!0){let B=0;if(S){let V=!1;if(tt!==null){let dt=tt.texture.format;V=g.has(dt)}if(V){let dt=tt.texture.type,Mt=m.has(dt),ht=P.getClearColor(),xt=P.getClearAlpha(),Et=ht.r,zt=ht.g,qt=ht.b;Mt?(M[0]=Et,M[1]=zt,M[2]=qt,M[3]=xt,U.clearBufferuiv(U.COLOR,0,M)):(E[0]=Et,E[1]=zt,E[2]=qt,E[3]=xt,U.clearBufferiv(U.COLOR,0,E))}else B|=U.COLOR_BUFFER_BIT}I&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),P.dispose(),ut.dispose(),$.dispose(),kt.dispose(),Dt.dispose(),A.dispose(),nt.dispose(),z.dispose(),at.dispose(),Ct.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",Qc),st.removeEventListener("sessionend",th),Ci.stop()};function Pt(S){S.preventDefault(),Tc("WebGLRenderer: Context Lost."),O=!0}function Ht(){Tc("WebGLRenderer: Context Restored."),O=!1;let S=Te.autoReset,I=lt.enabled,X=lt.autoUpdate,B=lt.needsUpdate,V=lt.type;Xt(),Te.autoReset=S,lt.enabled=I,lt.autoUpdate=X,lt.needsUpdate=B,lt.type=V}function gt(S){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function se(S){let I=S.target;I.removeEventListener("dispose",se),Pe(I)}function Pe(S){ri(S),Dt.remove(S)}function ri(S){let I=Dt.get(S).programs;I!==void 0&&(I.forEach(function(X){Q.releaseProgram(X)}),S.isShaderMaterial&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,X,B,V,dt){I===null&&(I=We);let Mt=V.isMesh&&V.matrixWorld.determinantAffine()<0,ht=Yd(S,I,X,B,V);pt.setMaterial(B,Mt);let xt=X.index,Et=1;if(B.wireframe===!0){if(xt=z.getWireframeAttribute(X),xt===void 0)return;Et=2}let zt=X.drawRange,qt=X.attributes.position,Tt=zt.start*Et,$t=(zt.start+zt.count)*Et;dt!==null&&(Tt=Math.max(Tt,dt.start*Et),$t=Math.min($t,(dt.start+dt.count)*Et)),xt!==null?(Tt=Math.max(Tt,0),$t=Math.min($t,xt.count)):qt!=null&&(Tt=Math.max(Tt,0),$t=Math.min($t,qt.count));let be=$t-Tt;if(be<0||be===1/0)return;at.setup(V,B,ht,X,xt);let he,ae=q;if(xt!==null&&(he=y.get(xt),ae=ct,ae.setIndex(he)),V.isMesh)B.wireframe===!0?(pt.setLineWidth(B.wireframeLinewidth*dn()),ae.setMode(U.LINES)):ae.setMode(U.TRIANGLES);else if(V.isLine){let Fe=B.linewidth;Fe===void 0&&(Fe=1),pt.setLineWidth(Fe*dn()),V.isLineSegments?ae.setMode(U.LINES):V.isLineLoop?ae.setMode(U.LINE_LOOP):ae.setMode(U.LINE_STRIP)}else V.isPoints?ae.setMode(U.POINTS):V.isSprite&&ae.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))ae.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Fe=V._multiDrawStarts,wt=V._multiDrawCounts,Ye=V._multiDrawCount,Qt=xt?y.get(xt).bytesPerElement:1,Ri=Dt.get(B).currentProgram.getUniforms();for(let Be=0;Be<Ye;Be++)Ri.setValue(U,"_gl_DrawID",Be),ae.render(Fe[Be]/Qt,wt[Be])}else if(V.isInstancedMesh)ae.renderInstances(Tt,be,V.count);else if(X.isInstancedBufferGeometry){let Fe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,wt=Math.min(X.instanceCount,Fe);ae.renderInstances(Tt,be,wt)}else ae.render(Tt,be)};function jc(S,I,X,B){F!==null&&S.isNodeMaterial&&F.setObject(B,S),At===!0&&K.setState(S,X,!1),S.transparent===!0&&S.side===Nn&&S.forceSinglePass===!1?(S.side=Ke,S.needsUpdate=!0,Ds(S,I,B),S.side=wi,S.needsUpdate=!0,Ds(S,I,B),S.side=Nn):Ds(S,I,B)}this.compile=function(S,I,X=null){X===null&&(X=S),F!==null&&F.renderStart(S,I,X),w=$.get(X),w.init(I),b.push(w),X.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),S!==X&&S.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Gt=this.localClippingEnabled,At=K.init(this.clippingPlanes,Gt),At===!0&&K.setGlobalState(this.clippingPlanes,I),F!==null&&lt.render(w.state.shadowsArray,X,I);let B=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let dt=V.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){let ht=dt[Mt];jc(ht,X,I,V),B.add(ht)}else jc(dt,X,I,V),B.add(dt)}),w=b.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(S,I,X=null){let B=this.compile(S,I,X);return new Promise(V=>{function dt(){if(B.forEach(function(Mt){let xt=Dt.get(Mt).currentProgram;(xt===void 0||xt.isReady())&&B.delete(Mt)}),B.size===0){V(S);return}setTimeout(dt,10)}pe.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let sl=null;function Xd(S){sl&&sl(S)}function Qc(){Ci.stop()}function th(){Ci.start()}let Ci=new Sd;Ci.setAnimationLoop(Xd),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(S){sl=S,st.setAnimationLoop(S),S===null?Ci.stop():Ci.start()},st.addEventListener("sessionstart",Qc),st.addEventListener("sessionend",th),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;F!==null&&F.renderStart(S,I);let X=st.enabled===!0&&st.isPresenting===!0,B=N!==null&&(tt===null||X)&&N.begin(C,tt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(I),I=st.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,I,tt),w=$.get(S,b.length),w.init(I),w.state.textureUnits=kt.getTextureUnits(),b.push(w),Kt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?St.setFromArrayCamera(I):it.setFromProjectionMatrix(Kt,gn,I.reversedDepth),Gt=this.localClippingEnabled,At=K.init(this.clippingPlanes,Gt),R=ut.get(S,x.length),R.init(),x.push(R),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Mt=C.xr.getDepthSensingMesh();Mt!==null&&rl(Mt,I,-1/0,C.sortObjects)}rl(S,I,0,C.sortObjects),R.finish(),F!==null&&F.updateLights(w.state.lightsArray),C.sortObjects===!0&&R.sort(Ft,fe),un=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,un&&P.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),At===!0&&K.beginShadows();let V=w.state.shadowsArray;if(lt.render(V,S,I),At===!0&&K.endShadows(),(B&&N.hasRenderPass())===!1){let Mt=R.opaque,ht=R.transmissive;if(w.setupLights(),I.isArrayCamera){let xt=I.cameras;if(ht.length>0)for(let Et=0,zt=xt.length;Et<zt;Et++){let qt=xt[Et];nh(Mt,ht,S,qt)}un&&P.render(S);for(let Et=0,zt=xt.length;Et<zt;Et++){let qt=xt[Et];eh(R,S,qt,qt.viewport)}}else ht.length>0&&nh(Mt,ht,S,I),un&&P.render(S),eh(R,S,I)}tt!==null&&H===0&&(kt.updateMultisampleRenderTarget(tt),kt.updateRenderTargetMipmap(tt)),B&&N.end(C),S.isScene===!0&&S.onAfterRender(C,S,I),at.resetDefaultState(),Y=-1,j=null,b.pop(),b.length>0?(w=b[b.length-1],kt.setTextureUnits(w.state.textureUnits),At===!0&&K.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,F!==null&&F.renderEnd()};function rl(S,I,X,B){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let Mt=I.isArrayCamera?St:it;if(!S.frustumCulled||S.intersectsFrustum(Mt)){B&&ye.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Kt);let ht=nt.update(S),xt=S.material;xt.visible&&R.push(S,ht,xt,X,ye.z,null,I)}}else if(S.isMesh||S.isLine||S.isPoints){let Mt=I.isArrayCamera?St:it;if(!S.frustumCulled||S.intersectsFrustum(Mt)){let ht=nt.update(S),xt=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ye.copy(S.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),ye.copy(ht.boundingSphere.center)),ye.applyMatrix4(S.matrixWorld).applyMatrix4(Kt)),Array.isArray(xt)){let Et=ht.groups;for(let zt=0,qt=Et.length;zt<qt;zt++){let Tt=Et[zt],$t=xt[Tt.materialIndex];$t&&$t.visible&&R.push(S,ht,$t,X,ye.z,Tt,I)}}else xt.visible&&R.push(S,ht,xt,X,ye.z,null,I)}}}let dt=S.children;for(let Mt=0,ht=dt.length;Mt<ht;Mt++)rl(dt[Mt],I,X,B)}function eh(S,I,X,B){let{opaque:V,transmissive:dt,transparent:Mt}=S;w.setupLightsView(X),At===!0&&K.setGlobalState(C.clippingPlanes,X),B&&pt.viewport(et.copy(B)),V.length>0&&Or(V,I,X),dt.length>0&&Or(dt,I,X),Mt.length>0&&Or(Mt,I,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function nh(S,I,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Tt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new cn(1,1,{generateMipmaps:!0,type:Tt?Rn:Qe,minFilter:ei,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let dt=w.state.transmissionRenderTarget[B.id],Mt=B.viewport||et;dt.setSize(Mt.z*C.transmissionResolutionScale,Mt.w*C.transmissionResolutionScale);let ht=C.getRenderTarget(),xt=C.getActiveCubeFace(),Et=C.getActiveMipmapLevel();C.setRenderTarget(dt),C.getClearColor(Z),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),un&&P.render(X);let zt=C.toneMapping;C.toneMapping=On;let qt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),At===!0&&K.setGlobalState(C.clippingPlanes,B),Or(S,X,B),kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let $t=0,be=I.length;$t<be;$t++){let he=I[$t],{object:ae,geometry:Fe,material:wt,group:Ye}=he;if(wt.side===Nn&&ae.layers.test(B.layers)){let Qt=wt.side;wt.side=Ke,wt.needsUpdate=!0,ih(ae,X,B,Fe,wt,Ye),wt.side=Qt,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt))}C.setRenderTarget(ht,xt,Et),C.setClearColor(Z,ft),qt!==void 0&&(B.viewport=qt),C.toneMapping=zt}function Or(S,I,X){let B=I.isScene===!0?I.overrideMaterial:null;for(let V=0,dt=S.length;V<dt;V++){let Mt=S[V],{object:ht,geometry:xt,group:Et}=Mt,zt=Mt.material;zt.allowOverride===!0&&B!==null&&(zt=B),ht.layers.test(X.layers)&&ih(ht,I,X,xt,zt,Et)}}function ih(S,I,X,B,V,dt){F!==null&&V.isNodeMaterial&&F.setObject(S,V),S.onBeforeRender(C,I,X,B,V,dt),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(C,I,X,B,S,dt),V.transparent===!0&&V.side===Nn&&V.forceSinglePass===!1?(V.side=Ke,V.needsUpdate=!0,C.renderBufferDirect(X,I,B,V,S,dt),V.side=wi,V.needsUpdate=!0,C.renderBufferDirect(X,I,B,V,S,dt),V.side=Nn):C.renderBufferDirect(X,I,B,V,S,dt),S.onAfterRender(C,I,X,B,V,dt)}function sh(S){let I=0;for(let X of S)X.texture!==null&&I++;return I}function Ds(S,I,X){I.isScene!==!0&&(I=We);let B=Dt.get(S),V=w.state.lights,dt=w.state.shadowsArray,Mt=V.state.version,ht=Q.getParameters(S,V.state,dt,I,X,w.state.lightProbeGridArray),xt=Q.getProgramCacheKey(ht),Et=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let zt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=A.get(S.envMap||B.environment,zt),B.envMapRotation=B.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Et===void 0&&(S.addEventListener("dispose",se),Et=new Map,B.programs=Et,B.programVariants=new Map);let qt=Et.get(xt);if(qt!==void 0){if(B.currentProgram===qt&&B.lightsStateVersion===Mt)return oh(S,ht),qt}else ht.uniforms=Q.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,X,ht),S.onBeforeCompile(ht,C),qt=Q.acquireProgram(ht,xt),Et.set(xt,qt),B.uniforms=ht.uniforms;let Tt=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Tt.clippingPlanes=K.uniform),oh(S,ht),B.needsLights=$d(S),B.lightsStateVersion=Mt,B.needsLights&&(Tt.ambientLightColor.value=V.state.ambient,Tt.lightProbe.value=V.state.probe,Tt.sunLights.value=V.state.sun,Tt.sunLightShadows.value=V.state.sunShadow,Tt.directionalLights.value=V.state.directional,Tt.directionalLightShadows.value=V.state.directionalShadow,Tt.spotLights.value=V.state.spot,Tt.spotLightShadows.value=V.state.spotShadow,Tt.rectAreaLights.value=V.state.rectArea,Tt.ltc_1.value=V.state.rectAreaLTC1,Tt.ltc_2.value=V.state.rectAreaLTC2,Tt.pointLights.value=V.state.point,Tt.pointLightShadows.value=V.state.pointShadow,Tt.hemisphereLights.value=V.state.hemi,Tt.sunShadowMatrix.value=V.state.sunShadowMatrix,Tt.sunShadowCascade.value=V.state.sunShadowCascade,Tt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Tt.spotLightMatrix.value=V.state.spotLightMatrix,Tt.spotLightMap.value=V.state.spotLightMap,Tt.pointShadowMatrix.value=V.state.pointShadowMatrix),B.numLightProbeGrids=sh(w.state.lightProbeGridArray),B.currentProgram=qt,B.uniformsList=null,qt}function Wd(S,I,X,B,V){let dt=Dt.get(S),Mt=dt.currentProgram.id+","+B+","+V,ht=dt.programVariants.get(Mt);return ht===void 0?(ht=Ds(S,I,X),dt.programVariants.set(Mt,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=B,dt.toneMapping=V),ht}function rh(S){if(S.uniformsList===null){let I=S.currentProgram.getUniforms();S.uniformsList=Ps.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function oh(S,I){let X=Dt.get(S);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function Yd(S,I,X,B,V){I.isScene!==!0&&(I=We),kt.resetTextureUnits();let dt=I.fog,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,ht=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Zt.workingColorSpace,xt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Et=A.get(B.envMap||Mt,xt),zt=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qt=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Tt=!!X.morphAttributes.position,$t=!!X.morphAttributes.normal,be=!!X.morphAttributes.color,he=On;B.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(he=C.toneMapping);let ae=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Fe=ae!==void 0?ae.length:0,wt=Dt.get(B),Ye=w.state.lights;if(At===!0&&(Gt===!0||S!==j)){let _e=S===j&&B.id===Y;K.setState(B,S,_e)}let Qt=!1,Ri=!1;B.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Ye.state.version||V.isBatchedMesh&&wt.batching===!1||!V.isBatchedMesh&&wt.batching===!0||V.isBatchedMesh&&wt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&wt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&wt.instancing===!1||!V.isInstancedMesh&&wt.instancing===!0||V.isSkinnedMesh&&wt.skinning===!1||!V.isSkinnedMesh&&wt.skinning===!0||V.isInstancedMesh&&wt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&wt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&wt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&wt.instancingMorph===!1&&V.morphTexture!==null||wt.envMap!==Et||B.fog===!0&&wt.fog!==dt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==K.numPlanes||wt.numIntersection!==K.numIntersection)||wt.vertexAlphas!==zt||wt.vertexTangents!==qt||wt.morphTargets!==Tt||wt.morphNormals!==$t||wt.morphColors!==be||wt.morphTargetsCount!==Fe||wt.numLightProbeGrids!==sh(w.state.lightProbeGridArray)?Qt=!0:(wt.outputColorSpace!==ht||wt.toneMapping!==he)&&(Ri=!0):(Qt=!0,wt.__version=B.version);let Be=wt.currentProgram;(Qt===!0||Ri===!0)&&(Be=Ri===!0?Wd(B,I,V,ht,he):Ds(B,I,V),F&&B.isNodeMaterial&&F.onUpdateProgram(B,Be,wt));let Ur=!1,oi=!1,Pi=!1,jt=Be.getUniforms(),Ne=wt.uniforms;if(pt.useProgram(Be.program)&&(Ur=!0,oi=!0,Pi=!0),B.id!==Y&&(Y=B.id,oi=!0),Ur||j!==S){pt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),jt.setValue(U,"projectionMatrix",S.projectionMatrix),jt.setValue(U,"viewMatrix",S.matrixWorldInverse);let Le=jt.map.cameraPosition;Le!==void 0&&Le.setValue(U,ve.setFromMatrixPosition(S.matrixWorld)),me.logarithmicDepthBuffer&&jt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&jt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,oi=!0,Pi=!0)}if(wt.needsLights&&(Ye.state.sunShadowMap.length>0&&jt.setValue(U,"sunShadowMap",Ye.state.sunShadowMap,kt),Ye.state.directionalShadowMap.length>0&&jt.setValue(U,"directionalShadowMap",Ye.state.directionalShadowMap,kt),Ye.state.spotShadowMap.length>0&&jt.setValue(U,"spotShadowMap",Ye.state.spotShadowMap,kt),Ye.state.pointShadowMap.length>0&&jt.setValue(U,"pointShadowMap",Ye.state.pointShadowMap,kt)),V.isSkinnedMesh){jt.setOptional(U,V,"bindMatrix"),jt.setOptional(U,V,"bindMatrixInverse");let _e=V.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),jt.setValue(U,"boneTexture",_e.boneTexture,kt))}V.isBatchedMesh&&(jt.setOptional(U,V,"batchingTexture"),jt.setValue(U,"batchingTexture",V._matricesTexture,kt),jt.setOptional(U,V,"batchingIdTexture"),jt.setValue(U,"batchingIdTexture",V._indirectTexture,kt),jt.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&jt.setValue(U,"batchingColorTexture",V._colorsTexture,kt));let vn=X.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&J.update(V,X,Be),(oi||wt.receiveShadow!==V.receiveShadow)&&(wt.receiveShadow=V.receiveShadow,jt.setValue(U,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(Ne.envMapIntensity.value=I.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=J_()),oi){if(jt.setValue(U,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&qd(Ne,Pi),dt&&B.fog===!0&&ot.refreshFogUniforms(Ne,dt),ot.refreshMaterialUniforms(Ne,B,mt,Rt,w.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.numLightProbeGrids>0){let _e=T,Le=0;for(let Bn of w.state.lightProbeGridArray)Bn.texture!==null&&(_e.textures[Le]=Bn.texture,_e.min[Le]=Bn.boundingBox.min,_e.max[Le]=Bn.boundingBox.max,_e.resolution[Le]=Bn.resolution,Le++);for(let Bn in _e)_e[Bn].length=Le;Ne.probesSH.value=_e.textures,Ne.probesMin.value=_e.min,Ne.probesMax.value=_e.max,Ne.probesResolution.value=_e.resolution}Ps.upload(U,rh(wt),Ne,kt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ps.upload(U,rh(wt),Ne,kt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&jt.setValue(U,"center",V.center),jt.setValue(U,"modelViewMatrix",V.modelViewMatrix),jt.setValue(U,"normalMatrix",V.normalMatrix),jt.setValue(U,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){let _e=B.uniformsGroups;for(let Le=0,Bn=_e.length;Le<Bn;Le++){let lh=_e[Le];Ct.update(lh,Be),Ct.bind(lh,Be)}}return Be}function qd(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.sunLights.needsUpdate=I,S.sunLightShadows.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function $d(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(S,I,X){let B=Dt.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Dt.get(S.texture).__webglTexture=I,Dt.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){let X=Dt.get(S);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,X=0){tt=S,W=I,H=X;let B=null,V=!1,dt=!1;if(S){let ht=Dt.get(S);if(ht.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(U.FRAMEBUFFER,ht.__webglFramebuffer),et.copy(S.viewport),vt.copy(S.scissor),Ot=S.scissorTest,pt.viewport(et),pt.scissor(vt),pt.setScissorTest(Ot),Y=-1;return}else if(ht.__webglFramebuffer===void 0)kt.setupRenderTarget(S);else if(ht.__hasExternalTextures)kt.rebindTextures(S,Dt.get(S.texture).__webglTexture,Dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let zt=S.depthTexture;if(ht.__boundDepthTexture!==zt){if(zt!==null&&Dt.has(zt)&&(S.width!==zt.image.width||S.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(S)}}let xt=S.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(dt=!0);let Et=Dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Et[I])?B=Et[I][X]:B=Et[I],V=!0):S.samples>0&&kt.useMultisampledRTT(S)===!1?B=Dt.get(S).__webglMultisampledFramebuffer:Array.isArray(Et)?B=Et[X]:B=Et,et.copy(S.viewport),vt.copy(S.scissor),Ot=S.scissorTest}else et.copy(Lt).multiplyScalar(mt).floor(),vt.copy(Jt).multiplyScalar(mt).floor(),Ot=ne;if(X!==0&&(B=k),pt.bindFramebuffer(U.FRAMEBUFFER,B)&&pt.drawBuffers(S,B),pt.viewport(et),pt.scissor(vt),pt.setScissorTest(Ot),V){let ht=Dt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,ht.__webglTexture,X)}else if(dt){let ht=I;for(let xt=0;xt<S.textures.length;xt++){let Et=Dt.get(S.textures[xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xt,Et.__webglTexture,X,ht)}}else if(S!==null&&X!==0){let ht=Dt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,X)}Y=-1};function ah(S){let I=Dt.get(S);return(I.__readFormat!==S.format||I.__readType!==S.type)&&(I.__readFormat=S.format,I.__readType=S.type,I.__formatReadable=me.textureFormatReadable(S.format),I.__typeReadable=me.textureTypeReadable(S.type)),I}this.readRenderTargetPixels=function(S,I,X,B,V,dt,Mt,ht=0){if(!(S&&S.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt],Array.isArray(xt)&&(xt=xt[0])),xt){pt.bindFramebuffer(U.FRAMEBUFFER,xt);try{let Et=S.textures[ht],zt=Et.format,qt=Et.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let Tt=ah(Et);if(Tt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-B&&X>=0&&X<=S.height-V&&U.readPixels(I,X,B,V,rt.convert(zt),rt.convert(qt),dt)}finally{let Et=tt!==null?Dt.get(tt).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,I,X,B,V,dt,Mt,ht=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt],Array.isArray(xt)&&(xt=xt[0])),xt)if(I>=0&&I<=S.width-B&&X>=0&&X<=S.height-V){pt.bindFramebuffer(U.FRAMEBUFFER,xt);let Et=S.textures[ht],zt=Et.format,qt=Et.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let Tt=ah(Et);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),U.readPixels(I,X,B,V,rt.convert(zt),rt.convert(qt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let be=tt!==null?Dt.get(tt).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,be);let he=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qu(U,he,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer($t),U.deleteSync(he),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,X=0){let B=Math.pow(2,-X),V=Math.floor(S.image.width*B),dt=Math.floor(S.image.height*B),Mt=I!==null?I.x:0,ht=I!==null?I.y:0;kt.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Mt,ht,V,dt),pt.unbindTexture()},this.copyTextureToTexture=function(S,I,X=null,B=null,V=0,dt=0){let Mt,ht,xt,Et,zt,qt,Tt,$t,be,he=S.isCompressedTexture?S.mipmaps[dt]:S.image;if(X!==null)Mt=X.max.x-X.min.x,ht=X.max.y-X.min.y,xt=X.isBox3?X.max.z-X.min.z:1,Et=X.min.x,zt=X.min.y,qt=X.isBox3?X.min.z:0;else{let jt=Math.pow(2,-V);Mt=Math.floor(he.width*jt),ht=Math.floor(he.height*jt),S.isDataArrayTexture?xt=he.depth:S.isData3DTexture?xt=Math.floor(he.depth*jt):xt=1,Et=0,zt=0,qt=0}B!==null?(Tt=B.x,$t=B.y,be=B.z):(Tt=0,$t=0,be=0);let ae=rt.convert(I.format),Fe=rt.convert(I.type),wt;I.isData3DTexture?(kt.setTexture3D(I,0),wt=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(kt.setTexture2DArray(I,0),wt=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(I,0),wt=U.TEXTURE_2D),pt.activeTexture(U.TEXTURE0),pt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),pt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),pt.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);let Ye=pt.getParameter(U.UNPACK_ROW_LENGTH),Qt=pt.getParameter(U.UNPACK_IMAGE_HEIGHT),Ri=pt.getParameter(U.UNPACK_SKIP_PIXELS),Be=pt.getParameter(U.UNPACK_SKIP_ROWS),Ur=pt.getParameter(U.UNPACK_SKIP_IMAGES);pt.pixelStorei(U.UNPACK_ROW_LENGTH,he.width),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,he.height),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Et),pt.pixelStorei(U.UNPACK_SKIP_ROWS,zt),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,qt);let oi=S.isDataArrayTexture||S.isData3DTexture,Pi=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){let jt=Dt.get(S),Ne=Dt.get(I),vn=Dt.get(jt.__renderTarget),_e=Dt.get(Ne.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,vn.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Le=0;Le<xt;Le++)oi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(S).__webglTexture,V,qt+Le),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(I).__webglTexture,dt,be+Le)),U.blitFramebuffer(Et,zt,Et+Mt,zt+ht,Tt,$t,Tt+Mt,$t+ht,U.DEPTH_BUFFER_BIT,U.NEAREST);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Dt.has(S)){let jt=Dt.get(S),Ne=Dt.get(I);pt.bindFramebuffer(U.READ_FRAMEBUFFER,L),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let vn=0;vn<xt;vn++)oi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,jt.__webglTexture,V,qt+vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,jt.__webglTexture,V),Pi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.__webglTexture,dt,be+vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ne.__webglTexture,dt),V!==0?U.blitFramebuffer(Et,zt,Et+Mt,zt+ht,Tt,$t,Tt+Mt,$t+ht,U.COLOR_BUFFER_BIT,U.NEAREST):Pi?U.copyTexSubImage3D(wt,dt,Tt,$t,be+vn,Et,zt,Mt,ht):U.copyTexSubImage2D(wt,dt,Tt,$t,Et,zt,Mt,ht);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Pi?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(wt,dt,Tt,$t,be,Mt,ht,xt,ae,Fe,he.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(wt,dt,Tt,$t,be,Mt,ht,xt,ae,he.data):U.texSubImage3D(wt,dt,Tt,$t,be,Mt,ht,xt,ae,Fe,he):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,dt,Tt,$t,Mt,ht,ae,Fe,he.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,dt,Tt,$t,he.width,he.height,ae,he.data):U.texSubImage2D(U.TEXTURE_2D,dt,Tt,$t,Mt,ht,ae,Fe,he);pt.pixelStorei(U.UNPACK_ROW_LENGTH,Ye),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qt),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ri),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Be),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,Ur),dt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(wt),pt.unbindTexture()},this.initRenderTarget=function(S){Dt.get(S).__webglFramebuffer===void 0&&kt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?kt.setTextureCube(S,0):S.isData3DTexture?kt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?kt.setTexture2DArray(S,0):kt.setTexture2D(S,0),pt.unbindTexture()},this.resetState=function(){W=0,H=0,tt=null,pt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Dd={type:"change"},Kc={type:"start"},Od={type:"end"},Qa=new gi,Nd=new an,Q_=Math.cos(70*Cc.DEG2RAD),Re=new D,tn=2*Math.PI,ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zc=1e-6,tl=class extends br{constructor(t,e=null){super(t,e),this.state=ee.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Mi.ROTATE,MIDDLE:Mi.DOLLY,RIGHT:Mi.PAN},this.touches={ONE:Ti.ROTATE,TWO:Ti.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new ln,this._lastTargetPosition=new D,this._quat=new ln().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ts,this._sphericalDelta=new Ts,this._scale=1,this._panOffset=new D,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new D,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ex.bind(this),this._onPointerDown=tx.bind(this),this._onPointerUp=nx.bind(this),this._onContextMenu=cx.bind(this),this._onMouseWheel=rx.bind(this),this._onKeyDown=ox.bind(this),this._onTouchStart=ax.bind(this),this._onTouchMove=lx.bind(this),this._onMouseDown=ix.bind(this),this._onMouseMove=sx.bind(this),this._interceptControlDown=hx.bind(this),this._interceptControlUp=ux.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ee.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Dd),this.update(),this.state=ee.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Re.copy(e).sub(this.target),Re.applyQuaternion(this._quat),this._spherical.setFromVector3(Re),this.autoRotate&&this.state===ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=tn:n>Math.PI&&(n-=tn),s<-Math.PI?s+=tn:s>Math.PI&&(s-=tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Re.setFromSpherical(this._spherical),Re.applyQuaternion(this._quatInverse),e.copy(this.target).add(Re),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Re.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Re.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Qa.origin.copy(this.object.position),Qa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qa.direction))<Q_?this.object.lookAt(this.target):(Nd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qa.intersectPlane(Nd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Zc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zc||this._lastTargetPosition.distanceToSquared(this.target)>Zc?(this.dispatchEvent(Dd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?tn/60*this.autoRotateSpeed*t:tn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Re.setFromMatrixColumn(e,0),Re.multiplyScalar(-t),this._panOffset.add(Re)}_panUp(t,e){this.screenSpacePanning===!0?Re.setFromMatrixColumn(e,1):(Re.setFromMatrixColumn(e,0),Re.crossVectors(this.object.up,Re)),Re.multiplyScalar(t),this._panOffset.add(Re)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Re.copy(s).sub(this.target);let r=Re.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function tx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ex(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function nx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Od),this.state=ee.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ix(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Mi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ee.DOLLY;break;case Mi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ee.ROTATE}break;case Mi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ee.PAN}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(Kc)}function sx(i){switch(this.state){case ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function rx(i){this.enabled===!1||this.enableZoom===!1||this.state!==ee.NONE||(i.preventDefault(),this.dispatchEvent(Kc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Od))}function ox(i){this.enabled!==!1&&this._handleKeyDown(i)}function ax(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ti.ROTATE:if(this.enableRotate===!1){this.state=ee.NONE;break}this._handleTouchStartRotate(i),this.state=ee.TOUCH_ROTATE;break;case Ti.PAN:if(this.enablePan===!1){this.state=ee.NONE;break}this._handleTouchStartPan(i),this.state=ee.TOUCH_PAN;break;default:this.state=ee.NONE}break;case 2:switch(this.touches.TWO){case Ti.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ee.TOUCH_DOLLY_PAN;break;case Ti.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ee.TOUCH_DOLLY_ROTATE;break;default:this.state=ee.NONE}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(Kc)}function lx(i){switch(this._trackPointer(i),this.state){case ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ee.NONE}}function cx(i){this.enabled!==!1&&i.preventDefault()}function hx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ux(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ud=2400,Wi=-.14,el=class{constructor(t,e,n={}){this.hw=e,this.cb=n,this.container=t,this.renderer=new Ka({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.outputColorSpace=Oe,t.appendChild(this.renderer.domElement),this.scene=new nr,this.scene.background=new Vt("#dfe6ec"),this.camera=new qe(40,1,.02,50),this.controls=new tl(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.minDistance=.15,this.controls.maxDistance=6,this.controls.maxPolarAngle=Math.PI*.52,this.pickables=[],this.faces=[],this.tps=[],this.mats={},this.testerMode=!1,this.workMeshes=new Map;let s=new mr("#ffffff","#8a8f94",1.6);this.scene.add(s);let r=new Ss("#ffffff",1.6);r.position.set(1.5,3,2.5),this.scene.add(r);let o=new Ss("#ffffff",.6);o.position.set(-2,1.5,1.5),this.scene.add(o),this.build(),this.setView("all",!0),this.ray=new xr,this.mouse=new yt;let a=this.renderer.domElement,l=null;a.addEventListener("pointerdown",c=>{l=[c.clientX,c.clientY]}),a.addEventListener("pointerup",c=>{if(!l)return;let h=Math.hypot(c.clientX-l[0],c.clientY-l[1]);l=null,h<5&&this.pick(c)}),a.addEventListener("pointermove",c=>this.hover(c)),this.tip=document.createElement("div"),this.tip.className="tp-tip hidden",t.appendChild(this.tip),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.resize()}dispose(){this.ro.disconnect(),this.renderer.dispose(),this.renderer.domElement.remove()}resize(){let t=this.container.clientWidth,e=this.container.clientHeight;!t||!e||(this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}mat(t,e={}){let n=t+JSON.stringify(e);return this.mats[n]||(this.mats[n]=new vi({color:t,roughness:.6,metalness:.05,...e})),this.mats[n]}box(t,e,n,s,r,o,a,l=this.scene,c){let h=new Ee(new xi(t,e,n),this.mat(s,c));return h.position.set(r,o,a),l.add(h),h}cyl(t,e,n,s,r,o,a=this.scene,l="y",c){let h=new Ee(new cr(t,t,e,24),this.mat(n,c));return h.position.set(s,r,o),l==="x"&&(h.rotation.z=Math.PI/2),l==="z"&&(h.rotation.x=Math.PI/2),a.add(h),h}onPlate(t,e,n,s,r,o,a){let l=new we;return l.position.set(r,o,Wi+s/2),this.scene.add(l),this.box(e,n,s,a,0,0,0,l),l.userData={comp:t,w:e,h:n,d:s},t&&this.pickables.push(l),l}face(t,e,n,s,r,o,a,l,c=0){let h=Math.min(1024,Math.round(e*Ud)),u=Math.min(1024,Math.round(n*Ud)),d=document.createElement("canvas");d.width=h,d.height=u;let f=new ys(d);f.colorSpace=Oe,f.anisotropy=4;let p=new Ee(new ti(e,n),new vi({map:f,roughness:.7}));p.position.set(s,r,o),p.rotation.y=c,t.add(p);let v={canvas:d,tex:f,draw:a,key:l||(()=>"static"),last:null,w:h,h:u};return this.faces.push(v),p}tp(t,e,n,s,r){let o=new Ee(new dr(.0055,12,8),new vi({color:"#d9b43c",metalness:.6,roughness:.3,emissive:"#000"}));return o.position.set(n,s,r),o.userData.tp=t,o.visible=!1,e.add(o),this.tps.push(o),o}label(t,e,n,s,r,o,a,l={}){return this.face(t,n,s,r,o,a,(c,h,u)=>{c.fillStyle=l.bg||"#ffffff",c.fillRect(0,0,h,u),c.fillStyle=l.color||"#111",c.font=`bold ${Math.round(u*.6)}px sans-serif`,c.textAlign="center",c.textBaseline="middle",c.fillText(e,h/2,u/2)})}build(){let t=this.scene,e=new Ee(new ti(12,12),this.mat("#c9ced2"));e.rotation.x=-Math.PI/2,t.add(e);let n=new vr(12,24,"#b5bbc0","#b5bbc0");n.position.y=.001,t.add(n),this.buildCabinet(),this.buildPanelParts(),this.buildField(),this.buildOpBox(),this.buildCables()}buildCabinet(){let t="#d6d8d2",e=new we;this.scene.add(e),this.box(.92,.3,.38,"#5d6166",0,.15,0,e),this.box(.92,1.45,.02,t,0,1.025,-.17,e),this.box(.02,1.45,.36,t,-.45,1.025,0,e),this.box(.02,1.45,.36,t,.45,1.025,0,e),this.box(.92,.02,.36,t,0,1.75,0,e),this.box(.92,.02,.36,t,0,.3,0,e),this.box(.84,1.36,.012,"#ece8dc",0,1.03,Wi-.006,e);let n=new we;n.position.set(-.46,1.025,.18),n.rotation.y=-1.95,this.scene.add(n),this.box(.92,1.45,.025,t,.46,0,0,n),this.box(.25,.32,.03,"#b9a77a",.46,.2,-.025,n),this.label(n,"\u56F3\u9762",.1,.04,.46,.25,-.041,{bg:"#b9a77a"}).rotation.y=Math.PI,this.box(.03,.12,.03,"#333",.86,0,.025,n),this.label(this.scene,"\u5236\u5FA1\u76E4  CP-01\uFF08\u30C8\u30EC\u30FC\u30CB\u30F3\u30B0\u7528\uFF09",.4,.035,0,1.79,.172,{bg:"#f4f4f0"});let s=(r,o,a,l)=>this.onPlate("duct",r,o,.07,a,l,"#a9aeb3");s(.8,.055,0,1.445),s(.8,.055,0,1.155),s(.8,.055,0,.78),s(.05,.6,-.39,.6+.48),s(.05,.6,.39,.6+.48)}buildPanelParts(){let t=this.hw;{let s=this.onPlate("elb",.1,.13,.075,-.29,1.565,"#3b3e43"),r=.0385;this.face(s,.096,.1,0,0,r,(o,a,l)=>{o.fillStyle="#3b3e43",o.fillRect(0,0,a,l),o.fillStyle="#eee",o.font=`bold ${l*.09}px sans-serif`,o.textAlign="center",o.fillText("ELB 3P 30A",a/2,l*.12),o.fillText("30mA",a/2,l*.22),o.fillStyle="#222",o.fillRect(a*.35,l*.3,a*.3,l*.55);let c=t.elb?.32:.68;o.fillStyle="#f2f2f2",o.fillRect(a*.37,l*c,a*.26,l*.18),o.fillStyle=t.elb?"#d22":"#2a2",o.font=`bold ${l*.08}px sans-serif`,o.fillText(t.elb?"ON":"OFF",a*.82,l*.6),o.fillStyle="#e8c900",o.beginPath(),o.arc(a*.16,l*.6,a*.06,0,7),o.fill(),o.fillStyle="#eee",o.font=`${l*.06}px sans-serif`,o.fillText("TEST",a*.16,l*.72)},()=>"e"+t.elb),["R0","S0","T0"].forEach((o,a)=>this.tp("ELB_"+o,s,-.03+a*.03,.058,r+.004)),["R1","S1","T1"].forEach((o,a)=>this.tp("ELB_"+o,s,-.03+a*.03,-.058,r+.004))}let e=(s,r,o,a,l,c)=>{let h=this.onPlate(s,o,.095,.07,r,1.565,"#f0f0ee");return this.face(h,o*.96,.07,0,0,.0355,(u,d,f)=>{u.fillStyle="#f0f0ee",u.fillRect(0,0,d,f),u.fillStyle="#333",u.font=`bold ${Math.min(d*.28,f*.11)}px sans-serif`,u.textAlign="center",u.fillText(l,d/2,f*.12);let p=c();for(let v=0;v<a;v++){let g=(v+.5)*d/a;u.fillStyle="#555",u.fillRect(g-d/a*.25,f*.25,d/a*.5,f*.55),u.fillStyle=p?"#2f2f2f":"#c33",u.fillRect(g-d/a*.3,p?f*.25:f*.6,d/a*.6,f*.2)}u.fillStyle=p?"#333":"#c00",u.font=`bold ${Math.min(d*.25,f*.1)}px sans-serif`,u.fillText(p?"ON":s==="cp2"&&t.faults.sensorShort!==void 0&&!p?"TRIP":"OFF",d/2,f*.95)},()=>s+c()),h};{let s=e("cp1",-.19,.036,2,"CP1",()=>t.cp1);this.tp("CP1_1",s,-.009,-.052,.04),this.tp("CP1_2",s,.009,-.052,.04)}{let s=e("cp2",-.152,.02,1,"CP2",()=>t.cp2);this.tp("CP2_1",s,0,.052,.04),this.tp("CP2_2",s,0,-.052,.04)}{let s=e("cp3",-.1,.054,3,"CP3",()=>t.cp3);["R","S","T"].forEach((r,o)=>this.tp("CP3_"+r,s,-.018+o*.018,-.052,.04))}{let s=this.onPlate("nf",.07,.06,.045,.02,1.565,"#c0c4c8");this.label(s,"NOISE FILTER",.06,.014,0,0,.0231,{bg:"#c0c4c8"})}{let s=this.onPlate("ps",.1,.12,.1,.2,1.565,"#b9bec3");this.face(s,.096,.115,0,0,.0505,(a,l,c)=>{a.fillStyle="#b9bec3",a.fillRect(0,0,l,c);for(let u=0;u<8;u++)a.fillStyle="#9aa0a6",a.fillRect(l*.08,c*(.08+u*.05),l*.84,c*.02);a.fillStyle="#222",a.font=`bold ${c*.08}px sans-serif`,a.textAlign="center",a.fillText("POWER SUPPLY",l/2,c*.55),a.fillText("DC24V 5A",l/2,c*.64);let h=t.state?t.state.dc>0:!0;a.fillStyle=h?"#3f3":"#232",a.beginPath(),a.arc(l*.85,c*.72,l*.035,0,7),a.fill(),a.fillStyle="#222",a.font=`${c*.05}px sans-serif`,a.fillText("DC ON",l*.85,c*.79),a.fillStyle="#e9e9e9",a.fillRect(l*.04,c*.84,l*.92,c*.14),a.fillStyle="#333",a.font=`bold ${c*.05}px sans-serif`,["L","N","\u23DA","+V","+V","\u2212V","\u2212V"].forEach((u,d)=>a.fillText(u,l*(.1+d*.13),c*.875))},()=>"ps"+(t.state?t.state.dc:0));let r=-.048,o=.054;this.tp("PS_L",s,-.038,r,o),this.tp("PS_N",s,-.025,r,o),this.tp("PS_P",s,.014,r,o),this.tp("PS_M",s,.04,r,o)}{this.box(.25,.125,.012,"#4a4f55",-.255,1.29,Wi+.006);let s=(h,u,d,f,p)=>{let v=this.onPlate(h,d,.11,.095,u,1.29,"#3f4247");return this.face(v,d*.96,.106,0,0,.0478,f,p),v};s("plcpsu",-.352,.046,(h,u,d)=>{h.fillStyle="#3f4247",h.fillRect(0,0,u,d),h.fillStyle="#ddd",h.font=`bold ${u*.16}px sans-serif`,h.textAlign="center",h.fillText("POWER",u/2,d*.1);let f=t.state?t.state.plcPower:!0;h.fillStyle=f?"#3f3":"#232",h.fillRect(u*.4,d*.14,u*.2,d*.03),h.fillStyle="#888",h.fillRect(u*.15,d*.6,u*.7,d*.3),h.fillStyle="#ddd",h.font=`${u*.12}px sans-serif`,h.fillText("AC100-240V",u/2,d*.55)},()=>"p"+(t.state&&t.state.plcPower)),s("cpu",-.302,.05,(h,u,d)=>{let f=t.state||{};h.fillStyle="#3f4247",h.fillRect(0,0,u,d),h.fillStyle="#ddd",h.font=`bold ${u*.16}px sans-serif`,h.textAlign="left";let p=(v,g,m,M)=>{h.fillStyle=g?m:"#2a2a2a",h.fillRect(u*.12,d*v,u*.18,d*.025),h.fillStyle="#ddd",h.font=`${u*.13}px sans-serif`,h.fillText(M,u*.36,d*(v+.025))};h.fillText("CPU",u*.12,d*.08),p(.12,f.plcPower,"#3f3","READY"),p(.18,f.plcRun,"#3f3","RUN"),p(.24,!1,"#f33","ERROR"),h.fillStyle="#222",h.fillRect(u*.12,d*.34,u*.36,d*.12),h.fillStyle="#ccc",h.fillRect(u*.15,t.plcSwitch==="RUN"?d*.35:d*.4,u*.3,d*.05),h.fillStyle="#ddd",h.font=`${u*.12}px sans-serif`,h.textAlign="left",h.fillText("RUN",u*.54,d*.38),h.fillText("STOP",u*.54,d*.45),h.fillStyle="#111",h.fillRect(u*.3,d*.55,u*.4,d*.06),h.fillRect(u*.25,d*.68,u*.5,d*.1),h.fillStyle="#ddd",h.fillText("USB",u*.3,d*.65),h.fillText("LAN",u*.3,d*.83)},()=>"c"+JSON.stringify([t.state&&t.state.plcRun,t.state&&t.state.plcPower,t.plcSwitch]));let r=(h,u,d)=>(f,p,v)=>{f.fillStyle="#3f4247",f.fillRect(0,0,p,v),f.fillStyle="#ddd",f.font=`bold ${p*.14}px sans-serif`,f.textAlign="center",f.fillText(h,p/2,v*.08);for(let g=0;g<16;g++){let m=g%4,M=Math.floor(g/4),E=p*(.16+m*.23),T=v*(.13+M*.055),R=d(g);f.fillStyle=R?"#ff8c1a":"#2b2b2b",f.fillRect(E-p*.07,T,p*.14,v*.03),f.fillStyle="#ccc",f.font=`${p*.09}px sans-serif`,f.fillText(g.toString(16).toUpperCase(),E,T+v*.05)}f.fillStyle="#dcdcdc",f.fillRect(p*.08,v*.4,p*.84,v*.58),f.fillStyle="#222",f.font=`${p*.1}px sans-serif`,f.textAlign="left",u.forEach((g,m)=>f.fillText(g,p*.12,v*(.45+m*.058)))},o=["X0","X1","X2","X3","X4","X5","X6","X7","X8","X9","XA"],a=s("plcin",-.25,.048,r("IN X",["COM","X0","X1","X2","X3","X4","X5","X6","X7"],h=>t.state&&t.state.X[o[h]]),()=>"i"+(t.state?o.map(h=>t.state.X[h]?1:0).join(""):""));["IN_COM","IN_X0","IN_X1","IN_X2","IN_X3","IN_X4","IN_X5","IN_X6","IN_X7"].forEach((h,u)=>this.tp(h,a,.012,.053-.106*(.445+u*.058),.0505));let l=["Y20","Y21","Y22","Y23","Y24","Y25"],c=s("plcout",-.2,.048,r("OUT Y",["COM","Y20","Y21","Y22","Y23","Y24","Y25"],h=>t.state&&h<6&&t.state.Yint[l[h]]),()=>"o"+(t.state?l.map(h=>t.state.Yint[h]?1:0).join(""):""));["OUT_COM","OUT_Y20","OUT_Y21","OUT_Y22","OUT_Y23","OUT_Y24","OUT_Y25"].forEach((h,u)=>this.tp(h,c,.012,.053-.106*(.445+u*.058),.0505))}{let s=this.onPlate("f1",.02,.065,.06,-.135,1.29,"#2d2f33");this.label(s,"F1",.016,.012,0,.012,.0305,{bg:"#2d2f33",color:"#fff"}),this.tp("F1_1",s,0,.027,.032),this.tp("F1_2",s,0,-.027,.032)}let n=(s,r,o,a,l,c)=>{let h=this.onPlate(s,.03,.075,.03,r,1.29,"#222"),u=this.box(.024,.04,.035,"#c9d6e3",0,.006,.032,h,{transparent:!0,opacity:.85});return u.userData.noPick=!0,this.face(h,.022,.036,0,.006,.0502,(d,f,p)=>{d.fillStyle="#c9d6e3",d.fillRect(0,0,f,p),d.fillStyle="#334",d.font=`bold ${f*.2}px sans-serif`,d.textAlign="center",d.fillText(s.toUpperCase(),f/2,p*.18),d.fillStyle=l()?"#ff3b2f":"#5a2020",d.beginPath(),d.arc(f*.5,p*.35,f*.1,0,7),d.fill(),d.fillStyle="#fff",d.fillRect(f*.25,p*.55,f*.5,p*.3),d.fillStyle="#e07b00",d.fillRect(f*.3,c()?p*.7:p*.58,f*.4,p*.1),d.fillStyle="#334",d.font=`${f*.13}px sans-serif`,d.fillText("\u52D5\u4F5C\u8868\u793A",f/2,p*.97)},()=>s+l()+c()),this.tp(o,h,-.008,.033,.017),this.tp(a,h,-.008,-.033,.017),h};n("cr1",-.095,"CR1_A1","CR1_A2",()=>t.state&&t.state.cr1Led,()=>t.state&&t.state.cr1),n("cr2",-.06,"CR2_A1","CR2_A2",()=>t.state&&t.state.cr2,()=>t.state&&t.state.cr2);{let s=this.onPlate("mc",.05,.072,.085,.02,1.31,"#e8e8e4");this.face(s,.046,.068,0,0,.0428,(o,a,l)=>{o.fillStyle="#e8e8e4",o.fillRect(0,0,a,l),o.fillStyle="#333",o.font=`bold ${a*.15}px sans-serif`,o.textAlign="center",o.fillText("MC1",a/2,l*.16);let c=t.state&&t.state.mc;o.fillStyle="#999",o.fillRect(a*.3,l*.35,a*.4,l*.35),o.fillStyle=c?"#444":"#fafafa",o.fillRect(a*.34,c?l*.5:l*.38,a*.32,l*.15),o.fillStyle="#333",o.font=`${a*.1}px sans-serif`,o.fillText("A1      A2",a/2,l*.92)},()=>"mc"+(t.state&&t.state.mc)),this.tp("MC_A1",s,-.016,.031,.045),this.tp("MC_A2",s,.016,.031,.045);let r=this.onPlate("thr",.05,.04,.07,.02,1.25,"#d9d9d4");this.face(r,.046,.036,0,0,.0355,(o,a,l)=>{o.fillStyle="#d9d9d4",o.fillRect(0,0,a,l),o.fillStyle="#333",o.font=`bold ${a*.13}px sans-serif`,o.textAlign="center",o.fillText("THR",a*.25,l*.22),o.fillStyle="#1d5fd1",o.beginPath(),o.arc(a*.75,l*.5,a*.1,0,7),o.fill(),o.fillStyle="#333",o.font=`${a*.09}px sans-serif`,o.fillText("RESET",a*.75,l*.8),o.fillStyle=t.thrTrip?"#ff7a00":"#777",o.fillRect(a*.12,l*.45,a*.3,l*.2),o.fillStyle="#333",o.fillText(t.thrTrip?"TRIP":"",a*.27,l*.85)},()=>"thr"+t.thrTrip),this.tp("THR_95",r,-.016,-.018,.036),this.tp("THR_96",r,-.004,-.018,.036)}{let s=this.onPlate("tb2",.16,.05,.045,.23,1.29,"#d8d8d0");this.face(s,.156,.046,0,0,.0231,(r,o,a)=>{r.fillStyle="#d8d8d0",r.fillRect(0,0,o,a),r.strokeStyle="#888",r.font=`bold ${a*.22}px sans-serif`,r.textAlign="center",r.fillStyle="#333",["U1","V1","W1","U2","V2","W2"].forEach((l,c)=>{let h=o*(c+.5)/6;r.strokeRect(h-o/13,a*.1,o/6.5,a*.8),r.fillText(l,h,a*.8),r.fillStyle="#999",r.beginPath(),r.arc(h,a*.38,a*.14,0,7),r.fill(),r.fillStyle="#333"})}),this.label(this.scene,"TB2\uFF08\u52D5\u529B\uFF09",.06,.012,.23,1.327,Wi+.046,{bg:"#ece8dc"})}{let s=this.onPlate("inv",.15,.24,.13,-.24,.96,"#e8e9ea");this.face(s,.146,.236,0,0,.0652,(l,c,h)=>{l.fillStyle="#e8e9ea",l.fillRect(0,0,c,h),l.fillStyle="#3a4048",l.fillRect(c*.1,h*.06,c*.8,h*.38),l.fillStyle="#ccc",l.font=`bold ${h*.04}px sans-serif`,l.textAlign="center",l.fillText("INVERTER  2.2kW  3\u03C6200V",c/2,h*.1),l.fillStyle="#111",l.fillRect(c*.18,h*.13,c*.64,h*.11);let u=t.state||{},d=t.invAlarm?t.invCode:u.invPower?u.invRun?"60.00":"0.00":"";l.fillStyle=t.invAlarm?"#ff3b30":"#4cff6a",l.font=`bold ${h*.085}px monospace`,l.fillText(d,c/2,h*.215);let f=(p,v,g,m)=>{l.fillStyle=v?g:"#333",l.beginPath(),l.arc(c*p,h*.29,c*.025,0,7),l.fill(),l.fillStyle="#ccc",l.font=`${h*.03}px sans-serif`,l.fillText(m,c*p,h*.33)};f(.25,u.invRun,"#4cff6a","RUN"),f(.5,u.invPower,"#4cff6a","Hz"),f(.75,t.invAlarm,"#ff3b30","ALM"),l.fillStyle="#20262c",l.fillRect(c*.2,h*.36,c*.22,h*.06),l.fillRect(c*.58,h*.36,c*.22,h*.06),l.fillStyle="#ddd",l.font=`${h*.025}px sans-serif`,l.fillText("RUN",c*.31,h*.4),l.fillText("STOP/RESET",c*.69,h*.4),l.fillStyle=u.invPower?"#ff5a3c":"#552",l.beginPath(),l.arc(c*.88,h*.5,c*.02,0,7),l.fill(),l.fillStyle="#333",l.font=`${h*.025}px sans-serif`,l.fillText("CHARGE",c*.88,h*.54),l.fillStyle="#d3d5d8",l.fillRect(c*.05,h*.62,c*.9,h*.35),l.fillStyle="#333",l.font=`bold ${h*.03}px sans-serif`,["R/L1","S/L2","T/L3","U","V","W"].forEach((p,v)=>l.fillText(p,c*(.12+v*.13),h*.71)),["STF","SD","A","C"].forEach((p,v)=>l.fillText(p,c*(.2+v*.15),h*.89))},()=>"inv"+JSON.stringify([t.invAlarm,t.invCode,t.state&&t.state.invRun,t.state&&t.state.invPower]));let r=.236*(.5-.66),o=.236*(.5-.84),a=.067;["INV_R","INV_S","INV_T","INV_U","INV_V","INV_W"].forEach((l,c)=>this.tp(l,s,.146*(.12+c*.13-.5),r,a)),this.tp("INV_STF",s,.146*(.2-.5),o,a),this.tp("INV_SD",s,.146*(.35-.5),o,a)}{let s=["+24V","0V","X0","X1","X2","\u8336","\u9752","\u9ED2X3","X5","SOL+","SOL\u2212"],r=s.length,o=.03,a=this.onPlate("tb1",r*o+.01,.07,.045,.13,.97,"#cfcfc6");this.face(a,r*o+.006,.066,0,0,.0231,(l,c,h)=>{l.fillStyle="#cfcfc6",l.fillRect(0,0,c,h),s.forEach((u,d)=>{let f=c*(d+.5)/r;l.fillStyle="#efefe8",l.fillRect(f-c/r*.42,h*.05,c/r*.84,h*.9),l.fillStyle="#999",l.beginPath(),l.arc(f,h*.28,c/r*.25,0,7),l.fill(),l.fillStyle="#222",l.font=`bold ${h*.16}px sans-serif`,l.textAlign="center",l.fillText(String(d+1),f,h*.62),l.font=`${h*.12}px sans-serif`,l.fillText(u,f,h*.85)})});for(let l=0;l<r;l++)this.tp("TB_"+(l+1),a,(r*o+.006)*((l+.5)/r-.5),.066*(.5-.28),.0255);this.label(this.scene,"TB1\uFF08\u5236\u5FA1\u4FE1\u53F7\uFF09",.07,.012,.13,1.017,Wi+.046,{bg:"#ece8dc"})}{let s=this.onPlate("pe",.14,.022,.02,.22,.5,"#c98b4a");this.label(s,"\u23DA PE",.03,.014,-.05,0,.0105,{bg:"#c98b4a"}),this.tp("PE",s,.02,0,.012);for(let r=0;r<4;r++)this.cyl(.003,.4,"#2f8a3c",.17+r*.03,.31,Wi+.015)}for(let s=0;s<3;s++)this.cyl(.006,.18,"#222",-.32+s*.03,1.72,Wi+.04)}buildField(){let t=this.scene,e=l=>1.1+l*1.2;this.MX=e,this.box(1.5,.04,.9,"#7d8790",1.7,.76,0);for(let[l,c]of[[1,-.4],[2.4,-.4],[1,.4],[2.4,.4]])this.box(.05,.74,.05,"#5c656e",l,.37,c);let n=new we;t.add(n),n.userData={comp:"conv"},this.pickables.push(n),this.box(1.24,.06,.02,"#9aa3ab",1.7,.86,.13,n),this.box(1.24,.06,.02,"#9aa3ab",1.7,.86,-.13,n);for(let l of[1.15,2.25])this.box(.04,.08,.3,"#6b747c",l,.82,0,n);let s=document.createElement("canvas");s.width=256,s.height=64;let r=s.getContext("2d");r.fillStyle="#2f3338",r.fillRect(0,0,256,64),r.fillStyle="#3f454c";for(let l=0;l<256;l+=32)r.fillRect(l,0,10,64);this.beltTex=new ys(s),this.beltTex.wrapS=ds,this.beltTex.repeat.set(8,1),this.beltTex.colorSpace=Oe;let o=new Ee(new ti(1.2,.24),new vi({map:this.beltTex,roughness:.9}));o.rotation.x=-Math.PI/2,o.position.set(1.7,.885,0),n.add(o),this.rollers=[this.cyl(.03,.24,"#8a939c",1.1,.86,0,n,"z"),this.cyl(.03,.24,"#8a939c",2.3,.86,0,n,"z")];{let l=new we;t.add(l),l.userData={comp:"motor"},this.pickables.push(l),this.cyl(.055,.16,"#2f6db3",1.1,.86,-.26,l,"z"),this.box(.1,.1,.08,"#2a5a94",1.1,.86,-.16,l),this.motorFan=this.cyl(.04,.01,"#ddd",1.1,.86,-.345,l,"z"),this.label(l,"M1",.05,.025,1.1,.92,-.26,{bg:"#2f6db3",color:"#fff"}).rotation.y=-Math.PI/2}{let l=e(oe.pusherX),c=this.box(.16,.01,.32,"#c9b77c",l,.84,-.33);c.rotation.x=-.25,this.box(.01,.06,.32,"#b8a66a",l-.08,.86,-.33),this.box(.01,.06,.32,"#b8a66a",l+.08,.86,-.33),this.box(.2,.08,.15,"#3a6f3f",l,.82,-.56),this.label(t,"\u826F\u54C1\u7BB1",.1,.03,l,.83,-.484,{bg:"#3a6f3f",color:"#fff"})}this.box(.12,.08,.3,"#8b3a3a",2.4,.82,0);let a=(l,c,h,u)=>{let d=new we;t.add(d),d.userData={comp:l},this.pickables.push(d);let f=e(c);this.box(.025,.1,.02,"#333",f,.93,-.15,d),this.box(.025,.1,.02,"#333",f,.93,.15,d),this.box(.03,.035,.03,"#f1c232",f,.995,-.15,d),this.box(.03,.035,.03,"#f1c232",f,.995,.15,d);let p=this.box(.008,.006,.008,"#222",f-.007,1.015,.15,d,{emissive:"#000"}),v=this.box(.008,.006,.008,"#222",f+.007,1.015,.15,d,{emissive:"#000"});p.material=p.material.clone(),v.material=v.material.clone();let g=this.cyl(.002,.28,"#ff2020",f,.94,0,d,"z",{emissive:"#ff2020",transparent:!0,opacity:.5});g.material=g.material.clone(),this.sensorParts=this.sensorParts||[],this.sensorParts.push({pw:p,dt:v,beam:g,getPow:h,getDet:u}),this.label(d,l.toUpperCase(),.04,.015,f,1.04,.15,{bg:"#fff"})};a("ph1",oe.ph1X,()=>this.hw.state&&this.hw.state.sensorLed.ph1,()=>this.hw.state&&this.hw.state.sensorLed.ph1Det),a("ph2",oe.ph2X,()=>this.hw.state&&this.hw.state.sensorLed.ph2,()=>this.hw.state&&this.hw.state.sensorLed.ph2Det);{let l=e(oe.pusherX),c=new we;t.add(c),c.userData={comp:"cyl"},this.pickables.push(c),this.cyl(.025,.2,"#c0c7ce",l,.92,.3,c,"z",{metalness:.5,roughness:.3}),this.box(.06,.06,.02,"#8a939c",l,.92,.2,c),this.box(.06,.06,.02,"#8a939c",l,.92,.4,c),this.rod=this.cyl(.008,1,"#e8ecef",l,.92,.1,c,"z",{metalness:.7,roughness:.2}),this.pusher=this.box(.12,.06,.012,"#555",l,.915,.13,c);let h=f=>{let p=this.box(.012,.012,.03,"#222",l+.028,.935,f,c),v=this.box(.006,.006,.006,"#300",l+.028,.944,f-.012,c,{emissive:"#000"});return v.material=v.material.clone(),[p,v]};this.sw1=h(.22),this.sw2=h(.38),this.label(c,"SW1",.025,.01,l+.045,.95,.22,{bg:"#fff"}).rotation.y=Math.PI/2,this.label(c,"SW2",.025,.01,l+.045,.95,.38,{bg:"#fff"}).rotation.y=Math.PI/2;let u=new we;t.add(u),u.userData={comp:"sol"},this.pickables.push(u),this.box(.08,.04,.035,"#3d6fb6",l+.2,.8,.33,u),this.box(.025,.035,.03,"#222",l+.25,.81,.33,u),this.solLed=this.box(.008,.008,.004,"#300",l+.25,.81,.347,u,{emissive:"#000"}),this.solLed.material=this.solLed.material.clone(),this.label(u,"SOL1",.04,.012,l+.19,.8,.3485,{bg:"#3d6fb6",color:"#fff"});let d=(f,p)=>{let v=new ki(f.map(m=>new D(...m))),g=new Ee(new bs(v,30,.004,6),this.mat(p));t.add(g)};d([[l+.18,.82,.31],[l+.1,.9,.25],[l,.95,.22]],"#1e88e5"),d([[l+.21,.82,.31],[l+.12,.93,.38],[l,.95,.39]],"#e53935"),d([[l+.2,.79,.35],[1.6,.8,.4],[1.35,.85,.36]],"#1e88e5")}{let l=new we;t.add(l),l.userData={comp:"frl"},this.pickables.push(l),this.box(.05,.05,.05,"#555",1.3,.93,.36,l),this.cyl(.02,.07,"#cfd8dc",1.3,.87,.36,l,"y",{transparent:!0,opacity:.7}),this.box(.05,.05,.05,"#555",1.36,.93,.36,l),this.cyl(.018,.04,"#333",1.36,.975,.36,l),this.face(l,.045,.045,1.33,1,.39,(c,h,u)=>{c.fillStyle="#fff",c.beginPath(),c.arc(h/2,u/2,h*.48,0,7),c.fill(),c.strokeStyle="#333",c.lineWidth=h*.03,c.stroke(),c.fillStyle="#333",c.font=`bold ${h*.12}px sans-serif`,c.textAlign="center",c.fillText("MPa",h/2,u*.78);for(let p=0;p<=10;p++){let v=Math.PI*.75+p*Math.PI*1.5/10;c.beginPath(),c.moveTo(h/2+Math.cos(v)*h*.4,u/2+Math.sin(v)*u*.4),c.lineTo(h/2+Math.cos(v)*h*.46,u/2+Math.sin(v)*u*.46),c.stroke()}c.font=`${h*.1}px sans-serif`,c.fillText("0",h*.25,u*.8),c.fillText("0.5",h/2,u*.2),c.fillText("1.0",h*.76,u*.8);let d=this.hw.state?this.hw.state.air:.5,f=Math.PI*.75+d/1*Math.PI*1.5;c.strokeStyle="#d00",c.lineWidth=h*.04,c.beginPath(),c.moveTo(h/2,u/2),c.lineTo(h/2+Math.cos(f)*h*.38,u/2+Math.sin(f)*u*.38),c.stroke()},()=>"g"+(this.hw.state?this.hw.state.air:"")),this.cyl(.01,.06,"#888",1.23,.93,.36,l,"x"),this.valveLever=this.box(.05,.008,.012,"#f57c00",1.22,.95,.36,l),this.label(l,"FRL",.03,.012,1.33,.885,.39,{bg:"#fff"})}{let l=new we;t.add(l),l.userData={comp:"pump"},this.pickables.push(l),this.box(.3,.04,.2,"#555",2.65,.02,.5,l),this.pumpMotor=this.cyl(.07,.2,"#2f6db3",2.6,.12,.5,l,"x"),this.pumpMotor.material=this.pumpMotor.material.clone(),this.cyl(.06,.08,"#8a939c",2.75,.12,.5,l,"x"),this.label(l,"P1 \u30DD\u30F3\u30D7",.08,.025,2.6,.2,.572,{bg:"#fff"})}}buildOpBox(){let t=this.scene,e=new we;t.add(e),e.userData={comp:"opbox"},this.pickables.push(e),this.box(.04,1,.04,"#5c656e",.72,.5,.35,e),this.box(.16,.3,.09,"#d6d8d2",.72,1.15,.35,e);let n=.35+.046;this.face(e,.155,.295,.72,1.15,n,(r,o,a)=>{r.fillStyle="#d6d8d2",r.fillRect(0,0,o,a),r.fillStyle="#222",r.font=`bold ${o*.07}px sans-serif`,r.textAlign="center",[["\u904B\u8EE2",.3,.42],["\u505C\u6B62",.7,.42],["\uFF98\uFF7E\uFF6F\uFF84",.3,.68],["\u81EA\u52D5/\u624B\u52D5",.7,.68],["\u904B\u8EE2",.3,.13],["\u7570\u5E38",.7,.13],["\u975E\u5E38\u505C\u6B62",.5,.97]].forEach(([c,h,u])=>r.fillText(c,o*h,a*u))});let s=(r,o,a)=>this.cyl(.016,.02,a,r,o,n+.01,e,"z");s(.72-.035,1.15+.025,"#2e9e44"),s(.72+.035,1.15+.025,"#d32f2f"),s(.72-.035,1.15-.05,"#1e63c6"),this.box(.03,.012,.02,"#222",.72+.035,1.15-.05,n+.01,e),this.cyl(.026,.025,"#d50000",.72,1.15-.11,n+.015,e,"z"),this.cyl(.03,.006,"#ffd600",.72,1.15-.11,n+.002,e,"z"),this.lampRun=this.cyl(.014,.015,"#1b5e20",.72-.035,1.15+.1,n+.008,e,"z",{emissive:"#000"}),this.lampRun.material=this.lampRun.material.clone(),this.lampAlarm=this.cyl(.014,.015,"#7f0000",.72+.035,1.15+.1,n+.008,e,"z",{emissive:"#000"}),this.lampAlarm.material=this.lampAlarm.material.clone()}buildCables(){let t=this.scene,e=(n,s,r)=>{let o=new ki(n.map(l=>new D(...l))),a=new Ee(new bs(o,40,s,8),this.mat(r));t.add(a)};e([[.2,.3,.05],[.3,.02,.15],[.9,.02,.2],[1,.3,.2],[1.05,.78,.2]],.012,"#555"),e([[.15,.3,0],[.4,.03,.25],[.72,.03,.35],[.72,.4,.38]],.01,"#666"),e([[.25,.3,-.05],[.6,.02,.6],[2.3,.02,.6],[2.5,.1,.5]],.012,"#555")}update(){let t=this.hw,e=t.state,n=t.m;if(!e)return;for(let l of this.faces){let c=l.key();if(c!==l.last){l.last=c;let h=l.canvas.getContext("2d");h.clearRect(0,0,l.w,l.h),l.draw(h,l.w,l.h),l.tex.needsUpdate=!0}}this.beltTex.offset.x=-n.belt*8,n.convRunning&&(this.rollers.forEach(l=>{l.rotation.y+=.15}),this.motorFan.rotation.y+=.6);let s=new Set;for(let l of n.works){s.add(l.id);let c=this.workMeshes.get(l.id);c||(c=this.box(.084,.084,.084,"#e8a33c",0,0,0),this.workMeshes.set(l.id,c));let h=.885+.042,u=Math.min(0,.088-l.y/.75*.6),d=this.MX(Math.min(l.x,1.02));(l.state==="ok"||l.y>.5)&&(h-=Math.max(0,l.y-.5)*.25),l.state==="fall"&&(d=this.MX(1.02)+.06,h=.86-(.6-l.t)*.2),c.position.set(d,h,u)}for(let[l,c]of this.workMeshes)s.has(l)||(this.scene.remove(c),this.workMeshes.delete(l));let r=.13-n.cyl*.6;this.pusher.position.z=r;let o=.2-r+.006;this.rod.scale.y=o,this.rod.position.z=r+o/2;let a=(l,c,h)=>{l.material.emissive.set(c?h:"#000000"),l.material.emissiveIntensity=c?2:0};a(this.sw1[1],e.sensorLed.sw4,"#ff2020"),a(this.sw2[1],e.sensorLed.sw5,"#ff2020"),this.sw2[0].position.x=this.MX(oe.pusherX)+.028,this.sw2[0].position.z=t.faults.sw5Shift?.33:.38,this.sw2[1].position.z=this.sw2[0].position.z-.012,a(this.solLed,e.sol,"#ff3b30");for(let l of this.sensorParts)a(l.pw,l.getPow(),"#25d025"),a(l.dt,l.getDet(),"#ff9800"),l.beam.visible=!!l.getPow();a(this.lampRun,e.lampRun,"#38ff4a"),a(this.lampAlarm,e.lampAlarm,"#ff2a2a"),a(this.pumpMotor,!1,"#000"),e.mc&&(this.pumpMotor.rotation.x+=.4),this.valveLever.rotation.y=t.valveOpen?0:Math.PI/2;for(let l of this.tps){l.visible=this.testerMode;let c=this.cb.probeState?this.cb.probeState(l.userData.tp):null;l.material.emissive.set(c==="red"?"#ff0000":c==="black"?"#3050ff":"#000000"),l.scale.setScalar(c?1.6:1)}}render(){if(this.tween){let t=this.tween,e=Math.min(1,(performance.now()-t.t0)/t.ms),n=e*(2-e);this.camera.position.lerpVectors(t.p0,t.p1,n),this.controls.target.lerpVectors(t.t0v,t.t1,n),e>=1&&(this.tween=null)}this.controls.update(),this.renderer.render(this.scene,this.camera)}setView(t,e=!1){let n={all:[[1.15,1.75,2.9],[1.1,.9,0]],panel:[[.02,1.08,1.75],[0,1.04,-.1]],plc:[[-.2,1.3,.48],[-.2,1.25,-.1]],lower:[[-.02,1,.65],[0,.98,-.1]],field:[[1.75,1.55,1.45],[1.75,.85,0]]}[t];if(!n)return;let s=new D(...n[0]),r=new D(...n[1]);if(e){this.camera.position.copy(s),this.controls.target.copy(r),this.controls.update();return}this.tween={p0:this.camera.position.clone(),p1:s,t0v:this.controls.target.clone(),t1:r,t0:performance.now(),ms:700}}focusComp(t){let e=this.pickables.find(l=>l.userData.comp===t);if(!e)return;let n=new En().setFromObject(e),s=n.getCenter(new D),r=n.getSize(new D).length(),o=Math.max(.25,r*2.2),a=s.clone().add(new D(.05,.04,o));this.tween={p0:this.camera.position.clone(),p1:a,t0v:this.controls.target.clone(),t1:s,t0:performance.now(),ms:700}}highlight(t){this.helper&&(this.scene.remove(this.helper),this.helper=null);let e=this.pickables.find(n=>n.userData.comp===t);e&&(this.helper=new yr(e,"#ffcc00"),this.scene.add(this.helper))}intersect(t,e){let n=this.renderer.domElement.getBoundingClientRect();return this.mouse.set((t.clientX-n.left)/n.width*2-1,-((t.clientY-n.top)/n.height)*2+1),this.ray.setFromCamera(this.mouse,this.camera),this.ray.intersectObjects(e,!0)}pick(t){if(this.testerMode){let n=this.intersect(t,this.tps.filter(s=>s.visible))[0];if(n){this.cb.onTestPoint&&this.cb.onTestPoint(n.object.userData.tp);return}}let e=this.intersect(t,this.pickables);for(let n of e){let s=n.object;for(;s&&!(s.userData&&s.userData.comp);)s=s.parent;if(s){this.highlight(s.userData.comp),this.cb.onPick&&this.cb.onPick(s.userData.comp);return}}}hover(t){if(!this.testerMode){this.tip.classList.add("hidden");return}let e=this.intersect(t,this.tps.filter(n=>n.visible))[0];if(e){let n=this.container.getBoundingClientRect();this.tip.textContent=Ki[e.object.userData.tp]?.label||e.object.userData.tp,this.tip.style.left=t.clientX-n.left+12+"px",this.tip.style.top=t.clientY-n.top+12+"px",this.tip.classList.remove("hidden"),this.renderer.domElement.style.cursor="crosshair"}else this.tip.classList.add("hidden"),this.renderer.domElement.style.cursor=""}};var Fd={elb:{name:"ELB \u6F0F\u96FB\u906E\u65AD\u5668\uFF08\u4E3B\u5E79\u30D6\u30EC\u30FC\u30AB\uFF09",cat:"\u96FB\u6E90",role:"\u5DE5\u5834\u306E\u4E09\u76F8AC200V\u3092\u53D7\u3051\u3066\u3001\u76E4\u5168\u4F53\u306B\u96FB\u6C17\u3092\u9001\u308B\u5165\u53E3\u306E\u30B9\u30A4\u30C3\u30C1\u3002\u904E\u96FB\u6D41\uFF08\u77ED\u7D61\u30FB\u904E\u8CA0\u8377\uFF09\u3068<b>\u6F0F\u96FB</b>\u3092\u691C\u51FA\u3059\u308B\u3068\u81EA\u52D5\u3067\u5207\u308C\u3066\uFF08\u30C8\u30EA\u30C3\u30D7\u3057\u3066\uFF09\u4EBA\u3068\u8A2D\u5099\u3092\u5B88\u308A\u307E\u3059\u3002",points:["\u30EC\u30D0\u30FC\u306E\u4F4D\u7F6E\uFF1AON\uFF08\u4E0A\uFF09\uFF0FOFF\uFF08\u4E0B\uFF09\uFF0F\u30C8\u30EA\u30C3\u30D7\uFF08\u4E2D\u9593\uFF09","\u4E00\u6B21\u5074\uFF08\u4E0A\uFF09\u306F<b>ELB\u3092\u5207\u3063\u3066\u3082\u5E38\u306B\u96FB\u6C17\u304C\u6765\u3066\u3044\u308B</b>\u3002\u611F\u96FB\u6CE8\u610F","\u30C6\u30B9\u30C8\u30DC\u30BF\u30F3\u3067\u6F0F\u96FB\u691C\u51FA\u306E\u52D5\u4F5C\u78BA\u8A8D\u304C\u3067\u304D\u308B"],troubles:["\u6F0F\u96FB\u30C8\u30EA\u30C3\u30D7\uFF1A\u30E2\u30FC\u30BF\u30FB\u30D2\u30FC\u30BF\u30FC\u306E\u7D76\u7E01\u52A3\u5316\u3001\u6C34\u30FB\u6CB9\u306E\u6D78\u5165","\u6295\u5165\u3057\u3066\u3082\u3059\u3050\u5207\u308C\u308B \u2192 \u77ED\u7D61\u3002\u7D76\u5BFE\u306B\u7E70\u308A\u8FD4\u3057\u6295\u5165\u3057\u306A\u3044"],tip:"\u4FDD\u5168\u4F5C\u696D\u524D\u306F ELB \u3092 OFF \u306B\u3057\u3066<b>\u65BD\u9320\u30FB\u8868\u793A\uFF08\u30ED\u30C3\u30AF\u30A2\u30A6\u30C8\u30FB\u30BF\u30B0\u30A2\u30A6\u30C8\uFF09</b>\u3002\u4ED6\u4EBA\u304C\u5165\u308C\u3089\u308C\u306A\u3044\u3088\u3046\u306B\u3057\u307E\u3059\u3002"},cp1:{name:"CP1 \u30B5\u30FC\u30AD\u30C3\u30C8\u30D7\u30ED\u30C6\u30AF\u30BF\uFF08\u5236\u5FA1\u96FB\u6E90\u7528\uFF09",cat:"\u96FB\u6E90",role:"\u5236\u5FA1\u56DE\u8DEF\uFF0824V\u96FB\u6E90\u30FBPLC\u96FB\u6E90\u30FB\u96FB\u78C1\u63A5\u89E6\u5668\u30B3\u30A4\u30EB\uFF09\u7528\u306EAC200V\u3092\u4FDD\u8B77\u3059\u308B\u5C0F\u578B\u30D6\u30EC\u30FC\u30AB\u3002",points:["\u56DE\u8DEF\u3054\u3068\u306B\u5206\u3051\u3066\u4FDD\u8B77\u3059\u308B\u3053\u3068\u3067\u30011\u304B\u6240\u306E\u6545\u969C\u3067\u5168\u4F53\u304C\u6B62\u307E\u3089\u306A\u3044\u3088\u3046\u306B\u3059\u308B","\u30C8\u30EA\u30C3\u30D7\u3059\u308B\u3068\u30EC\u30D0\u30FC\u304C\u4E0B\u304C\u308B"],troubles:["\u30C8\u30EA\u30C3\u30D7\uFF1A\u96FB\u6E90\u30E6\u30CB\u30C3\u30C8\u306E\u6545\u969C\u3001\u30B3\u30A4\u30EB\u306E\u77ED\u7D61"]},cp2:{name:"CP2 \u30B5\u30FC\u30AD\u30C3\u30C8\u30D7\u30ED\u30C6\u30AF\u30BF\uFF08DC24V I/O\u7528\uFF09",cat:"\u96FB\u6E90",role:"24V\u96FB\u6E90\u306E\u51FA\u529B\u304B\u3089\u3001\u30BB\u30F3\u30B5\u30FB\u30B9\u30A4\u30C3\u30C1\u30FBPLC\u5165\u51FA\u529B\u3078\u884C\u304F<b>DC24V\u56DE\u8DEF</b>\u3092\u4FDD\u8B77\u3057\u307E\u3059\u3002",points:["\u30BB\u30F3\u30B5\u30B1\u30FC\u30D6\u30EB\u306E\u77ED\u7D61\uFF08\u88AB\u8986\u7834\u308C\u30FB\u565B\u307F\u8FBC\u307F\uFF09\u3067\u4E00\u756A\u30C8\u30EA\u30C3\u30D7\u3057\u3084\u3059\u3044","\u30C8\u30EA\u30C3\u30D7\u3059\u308B\u3068\u5168\u30BB\u30F3\u30B5\u30FB\u5165\u529B\u304C\u6D88\u3048\u308B \u2192 \u300C\u4F55\u3092\u3057\u3066\u3082\u52D5\u304B\u306A\u3044\u300D\u75C7\u72B6\u306B"],troubles:["\u30C8\u30EA\u30C3\u30D7 \u2192 \u539F\u56E0\u306E\u77ED\u7D61\u7B87\u6240\u3092\u63A2\u3057\u3066\u304B\u3089\u30EA\u30BB\u30C3\u30C8\uFF08\u305D\u306E\u307E\u307E\u5165\u308C\u308B\u3068\u518D\u30C8\u30EA\u30C3\u30D7\uFF09"],tip:"\u4E8C\u6B21\u5074\u3092\u6E2C\u3063\u30660V\u306A\u3089\u3001\u3053\u306ECP\u304C\u5207\u308C\u3066\u3044\u307E\u3059\u3002"},cp3:{name:"CP3 \u30B5\u30FC\u30AD\u30C3\u30C8\u30D7\u30ED\u30C6\u30AF\u30BF\uFF08\u30A4\u30F3\u30D0\u30FC\u30BF\u7528\uFF09",cat:"\u52D5\u529B",role:"\u30A4\u30F3\u30D0\u30FC\u30BF\u306E\u96FB\u6E90\uFF08\u4E09\u76F8AC200V\uFF09\u3092\u4FDD\u8B77\u3057\u307E\u3059\u3002",points:["\u30E2\u30FC\u30BF\u56DE\u8DEF\u306F\u5927\u304D\u306A\u96FB\u6D41\u304C\u6D41\u308C\u308B\u306E\u3067\u3001\u592A\u3044\u96FB\u7DDA\u30FB\u5927\u304D\u3044\u5B9A\u683C"],troubles:["\u30A4\u30F3\u30D0\u30FC\u30BF\u5185\u90E8\u306E\u77ED\u7D61\u3067\u30C8\u30EA\u30C3\u30D7"]},nf:{name:"\u30CE\u30A4\u30BA\u30D5\u30A3\u30EB\u30BF",cat:"\u96FB\u6E90",role:"\u30A4\u30F3\u30D0\u30FC\u30BF\u306A\u3069\u304C\u51FA\u3059\u96FB\u6C17\u7684\u30CE\u30A4\u30BA\u304C\u96FB\u6E90\u30E9\u30A4\u30F3\u306B\u4E57\u3063\u3066\u3001PLC\u3084\u30BB\u30F3\u30B5\u3092\u8AA4\u52D5\u4F5C\u3055\u305B\u306A\u3044\u3088\u3046\u306B\u3057\u307E\u3059\u3002",points:["\u30A2\u30FC\u30B9\uFF08\u63A5\u5730\uFF09\u3092\u3057\u3063\u304B\u308A\u53D6\u3089\u306A\u3044\u3068\u52B9\u679C\u304C\u306A\u3044"],troubles:["\u30CE\u30A4\u30BA\u306B\u3088\u308B\u8AA4\u52D5\u4F5C\uFF1A\u300C\u305F\u307E\u306B\u52DD\u624B\u306B\u6B62\u307E\u308B\u300D\u300C\u30AB\u30A6\u30F3\u30C8\u304C\u72C2\u3046\u300D\u306E\u539F\u56E0\u306B\u306A\u308B\u3053\u3068\u3082"]},ps:{name:"DC24V \u30B9\u30A4\u30C3\u30C1\u30F3\u30B0\u96FB\u6E90",cat:"\u96FB\u6E90",role:"AC200V\uFF08100\u301C240V\u5BFE\u5FDC\uFF09\u3092<b>DC24V</b>\u306B\u5909\u63DB\u3057\u307E\u3059\u3002\u30BB\u30F3\u30B5\u3001\u30B9\u30A4\u30C3\u30C1\u3001PLC\u5165\u51FA\u529B\u3001\u30EA\u30EC\u30FC\u3001\u96FB\u78C1\u5F01\u306A\u3069\u5236\u5FA1\u6A5F\u5668\u306E\u5927\u534A\u306FDC24V\u3067\u52D5\u304D\u307E\u3059\u3002",points:["\u300CDC ON\u300DLED\u3067\u51FA\u529B\u78BA\u8A8D","\u51FA\u529B\u7AEF\u5B50\uFF1A+V \u3068 \u2212V\uFF08=0V\uFF09\u3002\u30C6\u30B9\u30BF\u30FC\u306EDCV\u306724V\u524D\u5F8C\u3042\u308C\u3070\u6B63\u5E38","\u5BB9\u91CF\uFF08A\uFF09\u306B\u4F59\u88D5\u304C\u3042\u308B\u304B\uFF1A\u8CA0\u8377\u3092\u5897\u3084\u3057\u3059\u304E\u308B\u3068\u96FB\u5727\u4F4E\u4E0B"],troubles:["\u5BFF\u547D\uFF1A\u5185\u90E8\u306E\u30B3\u30F3\u30C7\u30F3\u30B5\u52A3\u5316\u3067\u96FB\u5727\u304C\u4E0B\u304C\u308B\uFF087\u301C10\u5E74\u304C\u76EE\u5B89\uFF09","\u904E\u8CA0\u8377\u30FB\u77ED\u7D61\u3067\u51FA\u529B\u505C\u6B62\uFF08\u4FDD\u8B77\u52D5\u4F5C\uFF09"],tip:"\u96FB\u6E90\u96FB\u5727\u304C22V\u4EE5\u4E0B\u306B\u306A\u308B\u3068\u30BB\u30F3\u30B5\u3084PLC\u304C\u4E0D\u5B89\u5B9A\u306B\u306A\u308A\u307E\u3059\u3002"},plcpsu:{name:"PLC \u96FB\u6E90\u30E6\u30CB\u30C3\u30C8",cat:"PLC",role:"PLC\u306E\u5404\u30E6\u30CB\u30C3\u30C8\u304C\u52D5\u304F\u305F\u3081\u306E\u5185\u90E8\u96FB\u6E90\u3092\u4F5C\u308A\u307E\u3059\u3002",points:["POWER LED\u306E\u70B9\u706F\u3092\u78BA\u8A8D"],troubles:["\u96FB\u6E90\u30E6\u30CB\u30C3\u30C8\u6545\u969C \u2192 PLC\u5168\u4F53\u304C\u505C\u6B62\uFF08POWER LED\u6D88\u706F\uFF09"]},cpu:{name:"PLC CPU\u30E6\u30CB\u30C3\u30C8",cat:"PLC",role:"\u30E9\u30C0\u30FC\u30D7\u30ED\u30B0\u30E9\u30E0\u3092\u8A18\u61B6\u30FB\u5B9F\u884C\u3059\u308B\u300C\u982D\u8133\u300D\u3002\u5165\u529B\u3092\u8AAD\u307F\u3001\u6F14\u7B97\u3057\u3066\u3001\u51FA\u529B\u3092\u6C7A\u3081\u307E\u3059\u3002",points:["RUN LED\uFF1A\u70B9\u706F\uFF1D\u30D7\u30ED\u30B0\u30E9\u30E0\u5B9F\u884C\u4E2D","ERROR LED\uFF1A\u70B9\u706F\u30FB\u70B9\u6EC5\uFF1D\u7570\u5E38\u3042\u308A\uFF08\u30A8\u30F3\u30B8\u30CB\u30A2\u30EA\u30F3\u30B0\u30C4\u30FC\u30EB\u3067\u8A3A\u65AD\uFF09","RUN/STOP\u30B9\u30A4\u30C3\u30C1\uFF1A\u4FDD\u5168\u6642\u306BSTOP\u3001\u7D42\u308F\u3063\u305F\u3089RUN\u306B\u623B\u3059","USB/Ethernet\u30DD\u30FC\u30C8\uFF1A\u30D1\u30BD\u30B3\u30F3\u3068\u63A5\u7D9A"],troubles:["STOP\u306E\u307E\u307E\u623B\u3057\u5FD8\u308C","\u30D0\u30C3\u30C6\u30EA\u5207\u308C\uFF08\u6A5F\u7A2E\u306B\u3088\u308B\uFF09\u3067\u30D7\u30ED\u30B0\u30E9\u30E0\u30FB\u30C7\u30FC\u30BF\u6D88\u5931","\u30D1\u30E9\u30E1\u30FC\u30BF\u30FB\u30D7\u30ED\u30B0\u30E9\u30E0\u7570\u5E38\u3067ERROR"],actions:["run","stop"]},plcin:{name:"PLC \u5165\u529B\u30E6\u30CB\u30C3\u30C8\uFF08DC24V\uFF0F\u30D7\u30E9\u30B9\u30B3\u30E2\u30F3\uFF09",cat:"PLC",role:"\u30B9\u30A4\u30C3\u30C1\u3084\u30BB\u30F3\u30B5\u306E\u4FE1\u53F7\u3092PLC\u306B\u53D6\u308A\u8FBC\u307F\u307E\u3059\u3002X0, X1 \u2026 \u306ELED\u3067\u5165\u529B\u306E\u72B6\u614B\u304C\u898B\u3048\u307E\u3059\u3002",points:["<b>LED\u304C\u70B9\u706F\uFF1DPLC\u304C\u5165\u529B\u3092\u53D7\u3051\u53D6\u3063\u3066\u3044\u308B</b>","\u3053\u306E\u30E6\u30CB\u30C3\u30C8\u306F<b>\u30D7\u30E9\u30B9\u30B3\u30E2\u30F3\uFF08\u30B7\u30F3\u30AF\u5165\u529B\uFF09</b>\uFF1ACOM\u306B+24V\u3001\u30B9\u30A4\u30C3\u30C1\u30FBNPN\u30BB\u30F3\u30B5\u3067\u5165\u529B\u7AEF\u5B50\u30920V\u306B\u843D\u3068\u3059\u3068ON","\u30C6\u30B9\u30BF\u30FC\uFF1ACOM\u301CX\u7AEF\u5B50\u9593\u3067\u7D0424V\uFF1D\u5165\u529BON"],troubles:["\u30BB\u30F3\u30B5\u306F\u5149\u3063\u3066\u3044\u308B\u306E\u306BLED\u304C\u70B9\u304B\u306A\u3044 \u2192 \u914D\u7DDA\u30FB\u7AEF\u5B50\u306E\u4E0D\u826F","LED\u306F\u70B9\u304F\u306E\u306B\u30E9\u30C0\u30FC\u306EX\u304C\u5909\u308F\u3089\u306A\u3044 \u2192 \u307E\u308C\u306B\u30E6\u30CB\u30C3\u30C8\u6545\u969C"]},plcout:{name:"PLC \u51FA\u529B\u30E6\u30CB\u30C3\u30C8\uFF08\u30EA\u30EC\u30FC\u51FA\u529B\uFF09",cat:"PLC",role:"\u30E9\u30C0\u30FC\u306EY\uFF08\u51FA\u529B\uFF09\u306B\u5FDC\u3058\u3066\u5185\u90E8\u306E\u30EA\u30EC\u30FC\u63A5\u70B9\u3092\u9589\u3058\u3001\u30E9\u30F3\u30D7\u30FB\u4E2D\u7D99\u30EA\u30EC\u30FC\u30FB\u96FB\u78C1\u5F01\u306B\u96FB\u6C17\u3092\u6D41\u3057\u307E\u3059\u3002",points:["LED\u70B9\u706F\uFF1D\u30D7\u30ED\u30B0\u30E9\u30E0\u4E0A\u3067\u51FA\u529BON\uFF08<b>\u5B9F\u969B\u306B\u96FB\u6C17\u304C\u51FA\u3066\u3044\u308B\u3068\u306F\u9650\u3089\u306A\u3044</b>\uFF09","COM\u7AEF\u5B50\u306B+24V\uFF08\u30D2\u30E5\u30FC\u30BAF1\u7D4C\u7531\uFF09\u3092\u4F9B\u7D66\u3001ON\u3057\u305F\u7AEF\u5B50\u304B\u3089+24V\u304C\u51FA\u308B","\u30C6\u30B9\u30BF\u30FC\uFF1AY\u7AEF\u5B50\u301C0V\u9593\u306724V\uFF1D\u51FA\u529B\u304C\u51FA\u3066\u3044\u308B"],troubles:["COM\u306E\u30D2\u30E5\u30FC\u30BA\u6EB6\u65AD\uFF1ALED\u306F\u70B9\u304F\u306E\u306B\u4F55\u3082\u52D5\u304B\u306A\u3044","\u30EA\u30EC\u30FC\u63A5\u70B9\u306E\u6EB6\u7740\uFF08\u51FA\u529B\u304COFF\u306B\u306A\u3089\u306A\u3044\uFF09\u30FB\u5BFF\u547D"]},f1:{name:"F1 \u30D2\u30E5\u30FC\u30BA\uFF08\u51FA\u529BCOM\u7528\uFF09",cat:"\u96FB\u6E90",role:"\u51FA\u529B\u56DE\u8DEF\u306E\u77ED\u7D61\u6642\u306B\u6EB6\u65AD\u3057\u3066\u3001\u914D\u7DDA\u3084PLC\u3092\u5B88\u308A\u307E\u3059\u3002",points:["\u30D2\u30E5\u30FC\u30BA\u306E\u524D\u5F8C\u306E\u96FB\u5727\u3092\u6E2C\u308B\u3068\u6EB6\u65AD\u304C\u5206\u304B\u308B\uFF08\u524D24V\u30FB\u5F8C0V \u2192 \u6EB6\u65AD\uFF09","\u96FB\u6E90OFF\u3067\u62B5\u6297\u3092\u6E2C\u308B\u3068\u3001\u6EB6\u65AD\u306A\u3089O.L"],troubles:["\u6EB6\u65AD \u2192 \u539F\u56E0\uFF08\u8CA0\u8377\u306E\u77ED\u7D61\uFF09\u3092\u76F4\u3057\u3066\u304B\u3089\u3001<b>\u540C\u3058\u5B9A\u683C</b>\u306E\u30D2\u30E5\u30FC\u30BA\u306B\u4EA4\u63DB"]},cr1:{name:"CR1 \u4E2D\u7D99\u30EA\u30EC\u30FC\uFF08\u30B3\u30F3\u30D9\u30A2\u904B\u8EE2\u6307\u4EE4\uFF09",cat:"\u5236\u5FA1\u6A5F\u5668",role:"PLC\u51FA\u529BY20\u3067\u52D5\u304D\u3001\u305D\u306E\u63A5\u70B9\u3067\u30A4\u30F3\u30D0\u30FC\u30BF\u306E\u904B\u8EE2\u6307\u4EE4\uFF08STF\uFF09\u3092\u5165\u308C\u307E\u3059\u3002PLC\u306E\u51FA\u529B\u3092\u5B88\u308B\u30FB\u96FB\u5727\u306E\u9055\u3046\u56DE\u8DEF\u3092\u3064\u306A\u3050\u305F\u3081\u306B\u4F7F\u3044\u307E\u3059\u3002",points:["\u30B3\u30A4\u30EB\u7AEF\u5B50\uFF1AA1(+)\u30FBA2(\u2212)\u3001LED\u4ED8\u304D","<b>LED\u306F\u30B3\u30A4\u30EB\u3068\u4E26\u5217</b> \u2192 \u30B3\u30A4\u30EB\u304C\u65AD\u7DDA\u3057\u3066\u3082LED\u306F\u70B9\u304F\uFF01","\u52D5\u4F5C\u8868\u793A\uFF08\u6A5F\u68B0\u5F0F\u306E\u7A93\uFF09\u3084\u300C\u30AB\u30C1\u30C3\u300D\u3068\u3044\u3046\u97F3\u3067\u52D5\u4F5C\u78BA\u8A8D","\u30BD\u30B1\u30C3\u30C8\u5F0F\u3067\u5DEE\u3057\u66FF\u3048\u4EA4\u63DB\u304C\u5BB9\u6613"],troubles:["\u30B3\u30A4\u30EB\u65AD\u7DDA\u3001\u63A5\u70B9\u306E\u6469\u8017\u30FB\u6EB6\u7740\uFF08\u6570\u5341\u4E07\u301C\u6570\u767E\u4E07\u56DE\u3067\u5BFF\u547D\uFF09"]},cr2:{name:"CR2 \u4E2D\u7D99\u30EA\u30EC\u30FC\uFF08\u30DD\u30F3\u30D7\u904B\u8EE2\u6307\u4EE4\uFF09",cat:"\u5236\u5FA1\u6A5F\u5668",role:"PLC\u51FA\u529BY24\u3067\u52D5\u304D\u3001AC200V\u306E\u96FB\u78C1\u63A5\u89E6\u5668MC1\u306E\u30B3\u30A4\u30EB\u56DE\u8DEF\u3092\u5165\u308A\u5207\u308A\u3057\u307E\u3059\u3002DC24V\u3068AC200V\u306E\u56DE\u8DEF\u3092\u5206\u3051\u308B\u5F79\u5272\u3002",points:["DC24V\u306E\u30B3\u30A4\u30EB\u3067\u3001AC200V\u306E\u63A5\u70B9\u3092\u958B\u9589\u3067\u304D\u308B"],troubles:["\u63A5\u70B9\u306E\u8352\u308C\u306B\u3088\u308B\u63A5\u89E6\u4E0D\u826F"]},mc:{name:"MC1 \u96FB\u78C1\u63A5\u89E6\u5668\uFF08\u30DD\u30F3\u30D7\u30E2\u30FC\u30BF\u7528\uFF09",cat:"\u52D5\u529B",role:"\u30B3\u30A4\u30EB\u306B\u96FB\u6C17\u3092\u6D41\u3059\u3068\u5927\u304D\u306A\u63A5\u70B9\u304C\u9589\u3058\u3001\u30E2\u30FC\u30BF\u306B\u4E09\u76F8200V\u3092\u4F9B\u7D66\u3057\u307E\u3059\u3002\u5927\u96FB\u6D41\u306E\u958B\u9589\u7528\u3002",points:["\u30B3\u30A4\u30EB\uFF1AA1-A2\uFF08\u3053\u3053\u3067\u306FAC200V\uFF09","\u52D5\u4F5C\u3059\u308B\u3068\u4E2D\u592E\u306E\u53EF\u52D5\u90E8\u304C\u5F15\u304D\u8FBC\u307E\u308C\u308B\uFF08\u62BC\u3059\u3068\u624B\u52D5\u3067\u52D5\u304F\u304C<b>\u5371\u967A\u30FB\u7981\u6B62</b>\uFF09"],troubles:["\u4E3B\u63A5\u70B9\u306E\u8352\u308C\u30FB\u6EB6\u7740\u3001\u30B3\u30A4\u30EB\u713C\u640D\u3001\u7570\u7269\u306B\u3088\u308B\u3046\u306A\u308A\u97F3"]},thr:{name:"THR \u30B5\u30FC\u30DE\u30EB\u30EA\u30EC\u30FC\uFF08\u904E\u8CA0\u8377\u4FDD\u8B77\uFF09",cat:"\u52D5\u529B",role:"\u30E2\u30FC\u30BF\u306E\u96FB\u6D41\u3092\u76E3\u8996\u3057\u3001\u904E\u8CA0\u8377\u304C\u7D9A\u304F\u3068\u30C8\u30EA\u30C3\u30D7\u300295-96\u63A5\u70B9\u3067MC\u306E\u30B3\u30A4\u30EB\u56DE\u8DEF\u3092\u5207\u308A\u300197-98\u63A5\u70B9\u3067\u7570\u5E38\u3092PLC\uFF08X7\uFF09\u306B\u4F1D\u3048\u307E\u3059\u3002",points:["\u8A2D\u5B9A\u96FB\u6D41\u306F\u30E2\u30FC\u30BF\u306E\u5B9A\u683C\u96FB\u6D41\u306B\u5408\u308F\u305B\u308B","\u30C8\u30EA\u30C3\u30D7\u8868\u793A\u304C\u51FA\u308B\u3002\u30EA\u30BB\u30C3\u30C8\u30DC\u30BF\u30F3\u3067\u5FA9\u5E30\uFF08\u624B\u52D5\u5FA9\u5E30\u304C\u57FA\u672C\uFF09"],troubles:["\u30C8\u30EA\u30C3\u30D7 \u2192 \u8CA0\u8377\u306E\u8A70\u307E\u308A\u30FB\u8EF8\u53D7\u4E0D\u826F\u30FB\u6B20\u76F8\u3092\u8ABF\u67FB\u3002<b>\u8A2D\u5B9A\u5024\u3092\u4E0A\u3052\u3066\u3054\u307E\u304B\u3059\u306E\u306F\u53B3\u7981</b>"],actions:["thrReset"]},inv:{name:"\u30A4\u30F3\u30D0\u30FC\u30BF\uFF08\u30B3\u30F3\u30D9\u30A2\u30E2\u30FC\u30BF\u7528\uFF09",cat:"\u52D5\u529B",role:"\u30E2\u30FC\u30BF\u306E\u5468\u6CE2\u6570\uFF08\uFF1D\u56DE\u8EE2\u901F\u5EA6\uFF09\u3092\u5909\u3048\u3066\u904B\u8EE2\u3057\u307E\u3059\u3002STF\u7AEF\u5B50\u3067PLC\u304B\u3089\u6B63\u8EE2\u6307\u4EE4\u3092\u53D7\u3051\u307E\u3059\u3002",points:["\u8868\u793A\u90E8\uFF1A\u904B\u8EE2\u5468\u6CE2\u6570\uFF08\u4F8B 60.00Hz\uFF09\u3001\u7570\u5E38\u6642\u306F\u30A2\u30E9\u30FC\u30E0\u30B3\u30FC\u30C9\uFF08\u4F8B E.OC1\uFF09","\u4E3B\u56DE\u8DEF\uFF1AR/S/T\uFF08\u96FB\u6E90\uFF09\u2192 U/V/W\uFF08\u30E2\u30FC\u30BF\uFF09","\u5236\u5FA1\u7AEF\u5B50\uFF1ASTF\uFF08\u6B63\u8EE2\uFF09\u30FBSD\uFF08\u5171\u901A\uFF09\u3001A-C\uFF08\u7570\u5E38\u51FA\u529B \u2192 PLC X6\uFF09","<b>\u96FB\u6E90\u3092\u5207\u3063\u3066\u3082\u5185\u90E8\u30B3\u30F3\u30C7\u30F3\u30B5\u306B\u96FB\u8377\u304C\u6B8B\u308B</b>\uFF08\u5145\u96FB\u30E9\u30F3\u30D7\u6D88\u706F\u3092\u78BA\u8A8D\u3057\u3066\u304B\u3089\u89E6\u308B\uFF09"],troubles:["E.OC\uFF08\u904E\u96FB\u6D41\uFF09\uFF1A\u8CA0\u8377\u306E\u62D8\u675F\u30FB\u6025\u52A0\u901F","E.OV\uFF08\u904E\u96FB\u5727\uFF09\uFF1A\u6025\u6E1B\u901F\u30FB\u56DE\u751F","E.THM\uFF08\u30E2\u30FC\u30BF\u904E\u8CA0\u8377\uFF09","\u51B7\u5374\u30D5\u30A1\u30F3\u306E\u5BFF\u547D\u30FB\u30DB\u30B3\u30EA\u8A70\u307E\u308A\u3067\u904E\u71B1"],actions:["invReset"]},tb1:{name:"TB1 \u7AEF\u5B50\u53F0\uFF08\u5236\u5FA1\u4FE1\u53F7\uFF09",cat:"\u5236\u5FA1\u6A5F\u5668",role:"\u76E4\u5185\u306E\u914D\u7DDA\u3068\u3001\u76E4\u5916\u306E\u6A5F\u5668\uFF08\u30B9\u30A4\u30C3\u30C1\u30FB\u30BB\u30F3\u30B5\u30FB\u96FB\u78C1\u5F01\uFF09\u306E\u30B1\u30FC\u30D6\u30EB\u3092\u3064\u306A\u3050\u4E2D\u7D99\u70B9\u3002",points:["<b>\u8ABF\u67FB\u306E\u533A\u5207\u308A\u70B9</b>\uFF1A\u7AEF\u5B50\u53F0\u3067\u96FB\u5727\u304C\u6B63\u5E38\u306A\u3089\u76E4\u5185OK \u2192 \u5916\u306E\u914D\u7DDA\u30FB\u6A5F\u5668\u3092\u7591\u3046","\u7AEF\u5B50\u756A\u53F7\u3068\u914D\u7DDA\u306E\u7DDA\u756A\u306F\u56F3\u9762\uFF08\u5C55\u958B\u63A5\u7D9A\u56F3\uFF09\u3068\u4E00\u81F4\u3055\u305B\u308B","\u8336\uFF1D+24V\u3001\u9752\uFF1D0V\u3001\u9ED2\uFF1D\u4FE1\u53F7\uFF08\u30BB\u30F3\u30B5\u306E\u4E00\u822C\u7684\u306A\u8272\uFF09"],troubles:["\u30CD\u30B8\u306E\u7DE9\u307F\uFF08\u632F\u52D5\u30FB\u71B1\uFF09\u2192 \u63A5\u89E6\u4E0D\u826F\u30FB\u767A\u71B1\u30FB\u300C\u3068\u304D\u3069\u304D\u6B62\u307E\u308B\u300D","\u5897\u3057\u7DE0\u3081\u306F\u5B9A\u671F\u70B9\u691C\u9805\u76EE"]},tb2:{name:"TB2 \u7AEF\u5B50\u53F0\uFF08\u30E2\u30FC\u30BF\u52D5\u529B\uFF09",cat:"\u52D5\u529B",role:"\u30A4\u30F3\u30D0\u30FC\u30BF\u30FBMC\u304B\u3089\u30E2\u30FC\u30BF\u3078\u306E\u52D5\u529B\u7DDA\u3092\u3064\u306A\u304E\u307E\u3059\u3002",points:["U/V/W \u306E\u9806\u756A\u3092\u5165\u308C\u66FF\u3048\u308B\u3068\u30E2\u30FC\u30BF\u306E\u56DE\u8EE2\u65B9\u5411\u304C\u9006\u306B\u306A\u308B"],troubles:["\u30CD\u30B8\u7DE9\u307F\u306B\u3088\u308B\u767A\u71B1\u30FB\u713C\u640D\uFF08\u30B5\u30FC\u30E2\u30E9\u30D9\u30EB\u3067\u78BA\u8A8D\uFF09"]},duct:{name:"\u914D\u7DDA\u30C0\u30AF\u30C8",cat:"\u305D\u306E\u4ED6",role:"\u76E4\u5185\u306E\u96FB\u7DDA\u3092\u307E\u3068\u3081\u3066\u53CE\u7D0D\u3057\u307E\u3059\u3002",points:["\u52D5\u529B\u7DDA\uFF08200V\uFF09\u3068\u4FE1\u53F7\u7DDA\uFF0824V\uFF09\u306F<b>\u3067\u304D\u308B\u3060\u3051\u96E2\u3059</b>\uFF08\u30CE\u30A4\u30BA\u5BFE\u7B56\uFF09","\u30C0\u30AF\u30C8\u306E\u8A70\u3081\u8FBC\u307F\u3059\u304E\u306F\u653E\u71B1\u30FB\u6539\u9020\u306E\u59A8\u3052"],troubles:["\u6539\u9020\u306E\u7E70\u308A\u8FD4\u3057\u3067\u914D\u7DDA\u304C\u56F3\u9762\u3068\u5408\u308F\u306A\u304F\u306A\u308B"]},pe:{name:"\u63A5\u5730\uFF08\u30A2\u30FC\u30B9\uFF09\u7AEF\u5B50",cat:"\u96FB\u6E90",role:"\u6A5F\u5668\u306E\u91D1\u5C5E\u5916\u7BB1\u3092\u5927\u5730\u306B\u3064\u306A\u304E\u3001\u6F0F\u96FB\u6642\u306E\u611F\u96FB\u3092\u9632\u304E\u307E\u3059\u3002\u30CE\u30A4\u30BA\u5BFE\u7B56\u306B\u3082\u91CD\u8981\u3067\u3059\u3002",points:["\u7DD1\uFF08\u7DD1/\u9EC4\uFF09\u306E\u96FB\u7DDA","\u65E5\u672C\u306E\u4E09\u76F8200V\u306F\u591A\u304F\u304C<b>S\u76F8\u63A5\u5730</b>\uFF1AR-\u30A2\u30FC\u30B9\u9593 200V\u3001S-\u30A2\u30FC\u30B9\u9593 0V"],troubles:["\u63A5\u5730\u4E0D\u826F \u2192 \u611F\u96FB\u306E\u5371\u967A\u3001\u30CE\u30A4\u30BA\u306B\u3088\u308B\u8AA4\u52D5\u4F5C"]},opbox:{name:"\u64CD\u4F5C\u30DC\u30C3\u30AF\u30B9",cat:"\u30D5\u30A3\u30FC\u30EB\u30C9",role:"\u30AA\u30DA\u30EC\u30FC\u30BF\u304C\u88C5\u7F6E\u3092\u64CD\u4F5C\u3059\u308B\u30B9\u30A4\u30C3\u30C1\u30FB\u8868\u793A\u706F\u3002",points:["\u904B\u8EE2PB\uFF08\u7DD1\u30FBa\u63A5\u70B9\uFF09\u3001\u505C\u6B62PB\uFF08\u8D64\u30FB<b>b\u63A5\u70B9</b>\uFF09","\u975E\u5E38\u505C\u6B62\uFF08\u8D64\u3044\u30AD\u30CE\u30B3\u578B\u30FB<b>b\u63A5\u70B9</b>\u3001\u62BC\u3059\u3068\u30ED\u30C3\u30AF\uFF09","\u30BB\u30EC\u30AF\u30BF\uFF08\u81EA\u52D5/\u624B\u52D5\uFF09\u3001\u30EA\u30BB\u30C3\u30C8PB\u3001\u8868\u793A\u706F"],troubles:["\u63A5\u70B9\u306E\u6469\u8017\u30FB\u6CB9\u306E\u6D78\u5165\u3067\u63A5\u89E6\u4E0D\u826F","\u8868\u793A\u706F\u306ELED\u5207\u308C"],tip:"\u505C\u6B62\u30FB\u975E\u5E38\u505C\u6B62\u304Cb\u63A5\u70B9\u306A\u306E\u306F\u3001\u65AD\u7DDA\u3057\u305F\u3089\u300C\u6B62\u307E\u308B\u300D\u3088\u3046\u306B\uFF1D\u30D5\u30A7\u30FC\u30EB\u30BB\u30FC\u30D5\u3002"},ph1:{name:"PH1 \u5149\u96FB\u30BB\u30F3\u30B5\uFF08\u30EF\u30FC\u30AF\u5230\u7740\uFF09",cat:"\u30D5\u30A3\u30FC\u30EB\u30C9",role:"\u5149\u3092\u906E\u3063\u305F\u3053\u3068\u3067\u30EF\u30FC\u30AF\u3092\u691C\u51FA\u3057\u307E\u3059\uFF08\u900F\u904E\u5F62\uFF09\u3002\u51FA\u529B\u306FX3\u3078\u3002",points:["\u96FB\u6E90\u8868\u793A\u706F\uFF08\u7DD1\uFF09\u3068\u52D5\u4F5C\u8868\u793A\u706F\uFF08\u6A59\uFF09","3\u7DDA\u5F0F\uFF1A\u8336(+24V)\u30FB\u9752(0V)\u30FB\u9ED2(\u51FA\u529B)\u3002<b>NPN\u51FA\u529B</b>\uFF1DON\u3067\u9ED2\u7DDA\u304C0V\u306B\u306A\u308B\uFF08\u30D7\u30E9\u30B9\u30B3\u30E2\u30F3\u5165\u529B\u306B\u63A5\u7D9A\uFF09"],troubles:["\u30EC\u30F3\u30BA\u306E\u6C5A\u308C\u30FB\u5149\u8EF8\u30BA\u30EC","\u30B1\u30FC\u30D6\u30EB\u65AD\u7DDA\uFF08\u53EF\u52D5\u90E8\u30FB\u8E0F\u307F\u3064\u3051\uFF09","\u5916\u4E71\u5149"]},ph2:{name:"PH2 \u5149\u96FB\u30BB\u30F3\u30B5\uFF08\u30EF\u30FC\u30AF\u6295\u5165\uFF09",cat:"\u30D5\u30A3\u30FC\u30EB\u30C9",role:"\u30B3\u30F3\u30D9\u30A2\u5165\u53E3\u3067\u30EF\u30FC\u30AF\u3092\u691C\u51FA\uFF08XA\uFF09\u3002",points:["\u691C\u51FA\u3057\u3066\u3082\u52D5\u4F5C\u8868\u793A\u706F\u304C\u70B9\u304B\u306A\u3044 \u2192 \u30BB\u30F3\u30B5\u5074\u3001\u70B9\u304F\u306E\u306BPLC\u306ELED\u304C\u70B9\u304B\u306A\u3044 \u2192 \u914D\u7DDA\u5074"],troubles:["\u6C5A\u308C\u30FB\u5149\u8EF8\u30BA\u30EC"]},cyl:{name:"\u30A8\u30A2\u30B7\u30EA\u30F3\u30C0\uFF0B\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1",cat:"\u30D5\u30A3\u30FC\u30EB\u30C9",role:"\u5727\u7E2E\u7A7A\u6C17\u3067\u30ED\u30C3\u30C9\u3092\u51FA\u3057\u5165\u308C\u3057\u3001\u30EF\u30FC\u30AF\u3092\u62BC\u3057\u51FA\u3057\u307E\u3059\u3002\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1\uFF08SW1\u524D\u9032\u7AEF=X4\u3001SW2\u5F8C\u9000\u7AEF=X5\uFF09\u306F\u30D4\u30B9\u30C8\u30F3\u306E\u78C1\u77F3\u3092\u691C\u51FA\u3057\u307E\u3059\u3002",points:["\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1\u306FLED\u3067\u691C\u51FA\u78BA\u8A8D\u3002LED\u304C\u70B9\u304F\u7BC4\u56F2\u306E\u4E2D\u592E\u3067\u56FA\u5B9A","\u30B9\u30D4\u30FC\u30C9\u30B3\u30F3\u30C8\u30ED\u30FC\u30E9\u3067\u901F\u5EA6\u8ABF\u6574"],troubles:["\u30AA\u30FC\u30C8\u30B9\u30A4\u30C3\u30C1\u306E\u4F4D\u7F6E\u30BA\u30EC\uFF08\u30CD\u30B8\u7DE9\u307F\uFF09","\u30D1\u30C3\u30AD\u30F3\u6469\u8017\u306B\u3088\u308B\u30A8\u30A2\u6F0F\u308C\u30FB\u52D5\u4F5C\u4E0D\u826F"]},sol:{name:"SOL1 \u96FB\u78C1\u5F01\uFF085\u30DD\u30FC\u30C8\u30FB\u30B7\u30F3\u30B0\u30EB\u30BD\u30EC\u30CE\u30A4\u30C9\uFF09",cat:"\u30D5\u30A3\u30FC\u30EB\u30C9",role:"PLC\u51FA\u529BY21\u3067\u30B3\u30A4\u30EB\u306B\u96FB\u6C17\u304C\u6D41\u308C\u308B\u3068\u7A7A\u6C17\u306E\u6D41\u308C\u3092\u5207\u66FF\u3048\u3001\u30B7\u30EA\u30F3\u30C0\u3092\u524D\u9032\u3055\u305B\u307E\u3059\u3002OFF\u3067\u3070\u306D\u623B\u308A\u2192\u5F8C\u9000\u3002",points:["\u30B3\u30CD\u30AF\u30BF\u306E\u30E9\u30F3\u30D7\uFF1D\u30B3\u30A4\u30EB\u306B\u96FB\u5727\u304C\u6765\u3066\u3044\u308B","\u624B\u52D5\u30DC\u30BF\u30F3\uFF08\u30DE\u30CB\u30E5\u30A2\u30EB\u30AA\u30FC\u30D0\u30FC\u30E9\u30A4\u30C9\uFF09\u3067\u52D5\u4F5C\u78BA\u8A8D\u3067\u304D\u308B\uFF08<b>\u5468\u56F2\u306E\u5B89\u5168\u78BA\u8A8D\u5FC5\u9808</b>\uFF09"],troubles:["\u30B3\u30A4\u30EB\u713C\u640D","\u30B4\u30DF\u565B\u307F\u30FB\u6F64\u6ED1\u4E0D\u826F\u3067\u5207\u66FF\u3089\u306A\u3044","\u30A8\u30A2\u5727\u4E0D\u8DB3"]},frl:{name:"FRL\uFF08\u30A8\u30A2\u30D5\u30A3\u30EB\u30BF\u30FB\u30EC\u30AE\u30E5\u30EC\u30FC\u30BF\uFF09",cat:"\u30D5\u30A3\u30FC\u30EB\u30C9",role:"\u5DE5\u5834\u30A8\u30A2\u306E\u30B4\u30DF\u30FB\u6C34\u5206\u3092\u53D6\u308A\u9664\u304D\u3001\u5727\u529B\u3092\u4E00\u5B9A\u306B\u8ABF\u6574\u3057\u307E\u3059\u3002",points:["\u5727\u529B\u8A08\u3067\u4F9B\u7D66\u5727\u3092\u78BA\u8A8D\uFF08\u4E00\u822C\u306B0.4\u301C0.6MPa\uFF09","\u30C9\u30EC\u30F3\uFF08\u6E9C\u307E\u3063\u305F\u6C34\uFF09\u306E\u6392\u51FA","\u5143\u306E\u30DC\u30FC\u30EB\u30D0\u30EB\u30D6\uFF1A\u30EC\u30D0\u30FC\u304C\u914D\u7BA1\u3068\u5E73\u884C\uFF1D\u958B"],troubles:["\u5727\u529B\u4F4E\u4E0B \u2192 \u30B7\u30EA\u30F3\u30C0\u304C\u52D5\u304B\u306A\u3044\u30FB\u529B\u304C\u51FA\u306A\u3044","\u30C9\u30EC\u30F3\u6E9C\u307E\u308A \u2192 \u6A5F\u5668\u306E\u6545\u969C"],actions:["valve"]},motor:{name:"\u30B3\u30F3\u30D9\u30A2\u30E2\u30FC\u30BF\uFF08\u4E09\u76F8\u8A98\u5C0E\u30E2\u30FC\u30BF\uFF0B\u6E1B\u901F\u6A5F\uFF09",cat:"\u30D5\u30A3\u30FC\u30EB\u30C9",role:"\u30A4\u30F3\u30D0\u30FC\u30BF\u3067\u901F\u5EA6\u5236\u5FA1\u3055\u308C\u3001\u30D9\u30EB\u30C8\u3092\u99C6\u52D5\u3057\u307E\u3059\u3002",points:["\u7570\u97F3\u30FB\u632F\u52D5\u30FB\u6E29\u5EA6\uFF08\u89E6\u308C\u306A\u3044\u307B\u3069\u71B1\u3044\uFF1F\uFF09","\u96FB\u6E90OFF\u3067\u5DFB\u7DDA\u62B5\u6297\u3092\u6E2C\u5B9A\uFF1A3\u76F8\u306E\u30D0\u30E9\u30F3\u30B9"],troubles:["\u8EF8\u53D7\u306E\u52A3\u5316\u3001\u904E\u8CA0\u8377\u306B\u3088\u308B\u713C\u640D\u3001\u6E1B\u901F\u6A5F\u306E\u6CB9\u6F0F\u308C"]},conv:{name:"\u30D9\u30EB\u30C8\u30B3\u30F3\u30D9\u30A2",cat:"\u30D5\u30A3\u30FC\u30EB\u30C9",role:"\u30EF\u30FC\u30AF\u3092\u642C\u9001\u3057\u307E\u3059\u3002",points:["\u30D9\u30EB\u30C8\u306E\u86C7\u884C\u30FB\u5F35\u308A\u5177\u5408"],troubles:["\u7570\u7269\u306E\u565B\u307F\u8FBC\u307F\u3067\u30E2\u30FC\u30BF\u904E\u8CA0\u8377\uFF08\u30A4\u30F3\u30D0\u30FC\u30BFE.OC\uFF09"]},pump:{name:"\u30AF\u30FC\u30E9\u30F3\u30C8\u30DD\u30F3\u30D7",cat:"\u30D5\u30A3\u30FC\u30EB\u30C9",role:"MC1\u3067\u76F4\u5165\u308C\u8D77\u52D5\u3055\u308C\u308B\u4E09\u76F8\u30E2\u30FC\u30BF\u306E\u30DD\u30F3\u30D7\u3002",points:["\u56DE\u8EE2\u65B9\u5411\uFF08\u9006\u3060\u3068\u5410\u51FA\u3057\u306A\u3044\uFF09"],troubles:["\u30B9\u30C8\u30EC\u30FC\u30CA\u8A70\u307E\u308A\u3067\u904E\u8CA0\u8377 \u2192 \u30B5\u30FC\u30DE\u30EB\u30C8\u30EA\u30C3\u30D7"]}},Bd={elb:"ELB",cp1:"CP1",cp2:"CP2",cp3:"CP3",nf:"\u30CE\u30A4\u30BA\u30D5\u30A3\u30EB\u30BF",ps:"24V\u96FB\u6E90",plcpsu:"PLC\u96FB\u6E90",cpu:"CPU",plcin:"\u5165\u529B\u30E6\u30CB\u30C3\u30C8",plcout:"\u51FA\u529B\u30E6\u30CB\u30C3\u30C8",f1:"\u30D2\u30E5\u30FC\u30BAF1",cr1:"\u30EA\u30EC\u30FCCR1",cr2:"\u30EA\u30EC\u30FCCR2",mc:"\u96FB\u78C1\u63A5\u89E6\u5668MC1",thr:"\u30B5\u30FC\u30DE\u30EBTHR",inv:"\u30A4\u30F3\u30D0\u30FC\u30BF",tb1:"\u7AEF\u5B50\u53F0TB1",tb2:"\u7AEF\u5B50\u53F0TB2",duct:"\u30C0\u30AF\u30C8",pe:"\u63A5\u5730",opbox:"\u64CD\u4F5C\u30DC\u30C3\u30AF\u30B9",ph1:"\u30BB\u30F3\u30B5PH1",ph2:"\u30BB\u30F3\u30B5PH2",cyl:"\u30B7\u30EA\u30F3\u30C0",sol:"\u96FB\u78C1\u5F01SOL1",frl:"FRL",motor:"\u30E2\u30FC\u30BF",conv:"\u30B3\u30F3\u30D9\u30A2",pump:"\u30DD\u30F3\u30D7"},Jc=["elb","cp1","cp2","cp3","nf","ps","plcpsu","cpu","plcin","plcout","f1","cr1","cr2","mc","thr","inv","tb1","tb2","duct","pe","opbox","ph1","ph2","cyl","sol","frl","motor","conv","pump"];var si=[{id:"1-1",title:"\u5236\u5FA1\u76E4\u30C4\u30A2\u30FC\uFF1A\u6A5F\u5668\u306E\u540D\u524D\u3068\u5F79\u5272",intro:`<p>\u5236\u5FA1\u76E4\u306E\u4E2D\u306B\u306F\u3001\u96FB\u6C17\u3092\u300C\u53D7\u3051\u308B\u30FB\u5206\u3051\u308B\u30FB\u5B88\u308B\u30FB\u5909\u3048\u308B\u30FB\u5236\u5FA1\u3059\u308B\u30FB\u52D5\u304B\u3059\u300D\u6A5F\u5668\u304C\u4E26\u3093\u3067\u3044\u307E\u3059\u30023D\u753B\u9762\u306E\u6A5F\u5668\u3092<b>\u30AF\u30EA\u30C3\u30AF</b>\u3059\u308B\u3068\u89E3\u8AAC\u304C\u8868\u793A\u3055\u308C\u307E\u3059\u3002</p>
<div class="figure flow"><div>\u53D7\u96FB<br><small>ELB</small></div><span>\u2192</span><div>\u5206\u5C90\u30FB\u4FDD\u8B77<br><small>CP\u30FB\u30D2\u30E5\u30FC\u30BA</small></div><span>\u2192</span><div>\u5909\u63DB<br><small>24V\u96FB\u6E90</small></div><span>\u2192</span><div>\u5236\u5FA1<br><small>PLC\u30FB\u30EA\u30EC\u30FC</small></div><span>\u2192</span><div>\u99C6\u52D5<br><small>MC\u30FB\u30A4\u30F3\u30D0\u30FC\u30BF</small></div><span>\u2192</span><div>\u73FE\u5834\u6A5F\u5668<br><small>\u30E2\u30FC\u30BF\u30FB\u96FB\u78C1\u5F01\u30FB\u30BB\u30F3\u30B5</small></div></div>
<p>\u30DE\u30A6\u30B9\u64CD\u4F5C\uFF1A<b>\u5DE6\u30C9\u30E9\u30C3\u30B0</b>\uFF1D\u56DE\u8EE2\u3001<b>\u53F3\u30C9\u30E9\u30C3\u30B0</b>\uFF1D\u5E73\u884C\u79FB\u52D5\u3001<b>\u30DB\u30A4\u30FC\u30EB</b>\uFF1D\u62E1\u5927\u7E2E\u5C0F\u3002\u4E0A\u306E\u30DC\u30BF\u30F3\u3067\u8996\u70B9\u3092\u5207\u308A\u66FF\u3048\u3089\u308C\u307E\u3059\u3002</p>
<p>\u96FB\u6C17\u306E\u6D41\u308C\u306E\u9806\u306B\u898B\u3066\u3044\u304F\u3068\u7406\u89E3\u3057\u3084\u3059\u3044\u3067\u3059\u3002\u5DE6\u4E0B\u306E\u4E00\u89A7\u304B\u3089\u9078\u3076\u3053\u3068\u3082\u3067\u304D\u307E\u3059\u3002</p>`,tasks:[{t:"\u96FB\u6E90\u7CFB\uFF08ELB\u30FBCP\u30FB24V\u96FB\u6E90\uFF09\u30923\u3064\u4EE5\u4E0A\u898B\u308B",check:i=>["elb","cp1","cp2","cp3","ps"].filter(t=>i.visited.has(t)).length>=3},{t:"PLC\uFF08CPU\u30FB\u5165\u529B\u30FB\u51FA\u529B\u30E6\u30CB\u30C3\u30C8\uFF09\u3092\u898B\u308B",check:i=>["cpu","plcin","plcout"].every(t=>i.visited.has(t))},{t:"\u30EA\u30EC\u30FC\u30FB\u96FB\u78C1\u63A5\u89E6\u5668\u30FB\u30B5\u30FC\u30DE\u30EB\u30FB\u30A4\u30F3\u30D0\u30FC\u30BF\u3092\u898B\u308B",check:i=>["cr1","mc","thr","inv"].every(t=>i.visited.has(t))},{t:"\u73FE\u5834\u6A5F\u5668\uFF08\u30BB\u30F3\u30B5\u30FB\u30B7\u30EA\u30F3\u30C0\u30FB\u96FB\u78C1\u5F01\u30FBFRL\uFF09\u3092\u898B\u308B",check:i=>["ph1","cyl","sol","frl"].every(t=>i.visited.has(t))},{t:"\u64CD\u4F5C\u30DC\u30C3\u30AF\u30B9\u3067\u904B\u8EE2\u3057\u3066\u3001\u88C5\u7F6E\u3092\u52D5\u304B\u3057\u3066\u307F\u308B",check:i=>i.hw.state&&i.hw.state.Yint.Y20}]},{id:"1-2",title:"\u96FB\u6C17\u306E\u57FA\u790E\uFF1AAC/DC\u30FB\u30B3\u30E2\u30F3\u30FBa\u63A5\u70B9/b\u63A5\u70B9",intro:`<h4>\u4EA4\u6D41\uFF08AC\uFF09\u3068\u76F4\u6D41\uFF08DC\uFF09</h4>
<ul><li><b>\u4E09\u76F8AC200V</b>\uFF1A\u30E2\u30FC\u30BF\u30FB\u30A4\u30F3\u30D0\u30FC\u30BF\u306A\u3069\u300C\u529B\u300D\u3092\u4F7F\u3046<b>\u52D5\u529B\u56DE\u8DEF</b>\u3002R\u30FBS\u30FBT \u306E3\u672C\u3002\u89E6\u308C\u308B\u3068\u547D\u306B\u95A2\u308F\u308B</li>
<li><b>DC24V</b>\uFF1A\u30BB\u30F3\u30B5\u30FB\u30B9\u30A4\u30C3\u30C1\u30FBPLC\u5165\u51FA\u529B\u30FB\u30EA\u30EC\u30FC\u30FB\u96FB\u78C1\u5F01\u306A\u3069<b>\u5236\u5FA1\u56DE\u8DEF</b>\u3002+24V \u3068 0V\uFF08\u2212\uFF09</li></ul>
<h4>a\u63A5\u70B9\u30FBb\u63A5\u70B9</h4>
<table class="tbl"><tr><th></th><th>\u3075\u3060\u3093\uFF08\u62BC\u3057\u3066\u3044\u306A\u3044\uFF09</th><th>\u62BC\u3057\u305F\u3068\u304D</th><th>\u7528\u9014</th></tr>
<tr><td><b>a\u63A5\u70B9</b>\uFF08NO\uFF09</td><td>\u958B\uFF08\u96FB\u6C17\u304C\u6D41\u308C\u306A\u3044\uFF09</td><td>\u9589</td><td>\u904B\u8EE2PB\u30FB\u30BB\u30F3\u30B5</td></tr>
<tr><td><b>b\u63A5\u70B9</b>\uFF08NC\uFF09</td><td>\u9589\uFF08\u96FB\u6C17\u304C\u6D41\u308C\u308B\uFF09</td><td>\u958B</td><td>\u505C\u6B62PB\u30FB\u975E\u5E38\u505C\u6B62</td></tr></table>
<p>\u505C\u6B62\u30FB\u975E\u5E38\u505C\u6B62\u306Bb\u63A5\u70B9\u3092\u4F7F\u3046\u306E\u306F\u3001<b>\u65AD\u7DDA\u3057\u305F\u3089\u6B62\u307E\u308B\uFF1D\u5B89\u5168\u5074\uFF08\u30D5\u30A7\u30FC\u30EB\u30BB\u30FC\u30D5\uFF09</b>\u306B\u3059\u308B\u305F\u3081\u3067\u3059\u3002</p>
<h4>\u30B3\u30E2\u30F3\uFF08COM\uFF09\u3068\u30D7\u30E9\u30B9\u30B3\u30E2\u30F3</h4>
<p>\u5165\u529B\u30E6\u30CB\u30C3\u30C8\u306E\u8907\u6570\u306E\u5165\u529B\u306F\u3001\u5171\u901A\u306E\u7DDA\u300CCOM\u300D\u3092\u4F7F\u3044\u307E\u3059\u3002\u3053\u306E\u76E4\u306E\u5165\u529B\u306F<b>\u30D7\u30E9\u30B9\u30B3\u30E2\u30F3\uFF08\u30B7\u30F3\u30AF\u5165\u529B\uFF09</b>\uFF1ACOM\u306B+24V\u3092\u3064\u306A\u304E\u3001\u30B9\u30A4\u30C3\u30C1\u3084NPN\u30BB\u30F3\u30B5\u3067\u5165\u529B\u7AEF\u5B50\u30920V\u306B\u3064\u306A\u3050\u3068\u5165\u529BON\u3002<br>\u2192 \u30C6\u30B9\u30BF\u30FC\u3067\u306F <b>COM\u301CX\u7AEF\u5B50\u9593\u304C\u7D0424V\u3067\u5165\u529BON</b>\u3001X\u7AEF\u5B50\u301C0V\u9593\u306F0V\u4ED8\u8FD1\u306B\u306A\u308A\u307E\u3059\u3002</p>
<p class="note">\u{1F4A1} PNP\u30BB\u30F3\u30B5\uFF0F\u30DE\u30A4\u30CA\u30B9\u30B3\u30E2\u30F3\uFF08\u30BD\u30FC\u30B9\u5165\u529B\uFF09\u306E\u76E4\u3082\u3042\u308A\u307E\u3059\u3002<b>\u30BB\u30F3\u30B5\u3092\u4EA4\u63DB\u3059\u308B\u3068\u304D\u306FNPN/PNP\u3092\u5FC5\u305A\u5408\u308F\u305B\u308B</b>\uFF08\u9055\u3046\u3068\u52D5\u304D\u307E\u305B\u3093\uFF09\u3002</p>
<h4>\u30EA\u30EC\u30FC\u306E\u5F79\u5272</h4>
<p>\u5C0F\u3055\u306A\u96FB\u6C17\uFF08DC24V\u30FBPLC\u51FA\u529B\uFF09\u3067\u3001\u5225\u306E\u56DE\u8DEF\uFF08\u5927\u304D\u306A\u96FB\u6D41\u30FBAC200V\uFF09\u306E\u63A5\u70B9\u3092\u5165\u308A\u5207\u308A\u3059\u308B\u90E8\u54C1\u3002PLC\u51FA\u529B\u306E\u4FDD\u8B77\u3001\u96FB\u5727\u306E\u9055\u3046\u56DE\u8DEF\u306E\u6A4B\u6E21\u3057\u306B\u4F7F\u3044\u307E\u3059\u3002</p>
<h4>\u5B89\u5168\u306E\u57FA\u672C</h4>
<ul><li>\u76E4\u5185\u4F5C\u696D\u306F\u539F\u5247<b>\u96FB\u6E90OFF\u30FB\u65BD\u9320\u30FB\u8868\u793A</b>\uFF08\u30ED\u30C3\u30AF\u30A2\u30A6\u30C8\u30FB\u30BF\u30B0\u30A2\u30A6\u30C8\uFF09</li><li>\u901A\u96FB\u4E2D\u306E\u6E2C\u5B9A\u306F<b>\u30C6\u30B9\u30BF\u30FC\u306E\u96FB\u5727\u30EC\u30F3\u30B8</b>\u3067\u3001\u7247\u624B\u4F5C\u696D\u30FB\u7D76\u7E01\u624B\u888B\u3002\u62B5\u6297\uFF08\u03A9\uFF09\u30EC\u30F3\u30B8\u306F<b>\u5FC5\u305A\u96FB\u6E90OFF</b></li>
<li>\u30A4\u30F3\u30D0\u30FC\u30BF\u306F\u96FB\u6E90\u3092\u5207\u3063\u3066\u3082\u5185\u90E8\u306B\u96FB\u6C17\u304C\u6B8B\u308B\uFF08\u5145\u96FB\u30E9\u30F3\u30D7\u6D88\u706F\u3092\u78BA\u8A8D\uFF09</li></ul>`,quiz:[{q:"\u975E\u5E38\u505C\u6B62\u30DC\u30BF\u30F3\u306B\u4F7F\u3046\u63A5\u70B9\u306F\uFF1F",opts:["a\u63A5\u70B9","b\u63A5\u70B9","\u3069\u3061\u3089\u3067\u3082\u3088\u3044"],a:1,exp:"\u65AD\u7DDA\u3084\u63A5\u89E6\u4E0D\u826F\u304C\u8D77\u304D\u305F\u3068\u304D\u300C\u6B62\u307E\u308B\u300D\u5074\u306B\u50CD\u304F\u3088\u3046\u3001b\u63A5\u70B9\u3092\u4F7F\u3044\u307E\u3059\u3002"},{q:"\u30BB\u30F3\u30B5\u30FBPLC\u5165\u51FA\u529B\u30FB\u96FB\u78C1\u5F01\u306E\u96FB\u6E90\u3068\u3057\u3066\u4E00\u822C\u7684\u306A\u306E\u306F\uFF1F",opts:["AC200V","DC24V","AC100V"],a:1},{q:"\u30D7\u30E9\u30B9\u30B3\u30E2\u30F3\u306E\u5165\u529B\u30E6\u30CB\u30C3\u30C8\u3067\u3001\u5165\u529BX3\u304CON\u306E\u3068\u304D\u96FB\u5727\u304C\u7D0424V\u306B\u306A\u308B\u306E\u306F\uFF1F",opts:["X3\u7AEF\u5B50\u30680V\u306E\u9593","COM\u7AEF\u5B50\u3068X3\u7AEF\u5B50\u306E\u9593","COM\u7AEF\u5B50\u30680V\u306E\u9593\u306E\u307F"],a:1,exp:"\u30B9\u30A4\u30C3\u30C1\uFF08\u30BB\u30F3\u30B5\uFF09\u304CON\u3059\u308B\u3068\u3001X3\u7AEF\u5B50\u304C0V\u5074\u306B\u5F15\u304B\u308C\u308B\u306E\u3067\u3001COM(+24V)\u301CX3\u9593\u306B24V\u304C\u304B\u304B\u308A\u307E\u3059\u3002"},{q:"\u62B5\u6297\uFF08\u03A9\uFF09\u30EC\u30F3\u30B8\u3067\u306E\u6E2C\u5B9A\u306F\uFF1F",opts:["\u901A\u96FB\u3057\u305F\u307E\u307E\u6E2C\u3063\u3066\u3088\u3044","\u5FC5\u305A\u96FB\u6E90\u3092\u5207\u3063\u3066\u304B\u3089","AC\u306E\u3068\u304D\u3060\u3051\u96FB\u6E90\u3092\u5207\u308B"],a:1}]},{id:"1-3",title:"\u30C6\u30B9\u30BF\u30FC\uFF08\u30DE\u30EB\u30C1\u30E1\u30FC\u30BF\uFF09\u306E\u4F7F\u3044\u65B9",intro:`<p>\u53F3\u4E0B\u306E<b>\u30C6\u30B9\u30BF\u30FC</b>\u3092\u4F7F\u3063\u3066\u6E2C\u5B9A\u3057\u3066\u307F\u307E\u3057\u3087\u3046\u3002\u4E0A\u306E\u300C\u{1F527}\u30C6\u30B9\u30BF\u30FC\u300D\u30DC\u30BF\u30F3\u3092\u62BC\u3059\u3068\u3001\u6E2C\u5B9A\u3067\u304D\u308B\u7AEF\u5B50\uFF08\u91D1\u8272\u306E\u70B9\uFF09\u304C\u8868\u793A\u3055\u308C\u307E\u3059\u3002</p>
<ol><li>\u30EC\u30F3\u30B8\u3092\u9078\u3076\uFF08<b>DCV</b>\uFF1D\u76F4\u6D41\u96FB\u5727\u3001<b>ACV</b>\uFF1D\u4EA4\u6D41\u96FB\u5727\u3001<b>\u03A9</b>\uFF1D\u62B5\u6297\uFF09</li>
<li>\u7AEF\u5B50\u3092\u30AF\u30EA\u30C3\u30AF \u2192 1\u56DE\u76EE\u304C<b>\u8D64\u30D7\u30ED\u30FC\u30D6\uFF08\uFF0B\uFF09</b>\u30012\u56DE\u76EE\u304C<b>\u9ED2\u30D7\u30ED\u30FC\u30D6\uFF08\u2212/COM\uFF09</b></li>
<li>\u8868\u793A\u3092\u8AAD\u3080</li></ol>
<p>\u8996\u70B9\u30DC\u30BF\u30F3\u300C\u76E4\u5168\u4F53\u300D\u300CPLC\u300D\u300C\u76E4\u4E0B\u90E8\u300D\u3092\u4F7F\u3046\u3068\u7AEF\u5B50\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3084\u3059\u304F\u306A\u308A\u307E\u3059\u3002\u7AEF\u5B50\u306B\u30DE\u30A6\u30B9\u3092\u4E57\u305B\u308B\u3068\u540D\u524D\u304C\u51FA\u307E\u3059\u3002</p>
<p class="note">\u{1F4A1} \u76F4\u6D41\u306F\u8D64\u30FB\u9ED2\u3092\u9006\u306B\u3059\u308B\u3068\u30DE\u30A4\u30CA\u30B9\u8868\u793A\u306B\u306A\u308A\u307E\u3059\u3002\u4EA4\u6D41\u306F\u5411\u304D\u95A2\u4FC2\u306A\u3057\u3002</p>`,tasks:[{t:"24V\u96FB\u6E90\u306E\u51FA\u529B\uFF08+V \u3068 \u2212V\uFF09\u3092 DCV \u3067\u6E2C\u308B \u2192 \u7D0424V",check:i=>i.measured.has("PS_P|PS_M")},{t:"ELB\u306E\u4E8C\u6B21\u5074 R-S \u9593\u3092 ACV \u3067\u6E2C\u308B \u2192 \u7D04200V",check:i=>i.measured.has("ELB_R1|ELB_S1")||i.measured.has("ELB_S1|ELB_R1")},{t:"ELB\u3092OFF\u306B\u3057\u3066\u3001\u4E2D\u7D99\u30EA\u30EC\u30FCCR1\u306E\u30B3\u30A4\u30EB\uFF08A1-A2\uFF09\u306E\u62B5\u6297\u3092 \u03A9 \u3067\u6E2C\u308B",check:i=>i.measured.has("CR1_A1|CR1_A2")||i.measured.has("CR1_A2|CR1_A1")},{t:"ELB\u3092ON\u306B\u623B\u3059",check:i=>i.measured.size>=3&&i.hw.elb}]}];for(let i of Ih)si.push({id:i.id,title:"\u30C8\u30E9\u30D6\u30EB\u6F14\u7FD2\uFF1A"+i.title,scenario:i,intro:`<div class="report"><b>\u{1F4DE} \u73FE\u5834\u304B\u3089\u306E\u9023\u7D61</b><br>${i.report}</div>
<p>3D\u753B\u9762\u3067\u6A5F\u5668\u306E\u72B6\u614B\uFF08LED\u30FB\u8868\u793A\u30FB\u30EC\u30D0\u30FC\uFF09\u3092\u898B\u3066\u3001\u30C6\u30B9\u30BF\u30FC\u3067\u6E2C\u5B9A\u3057\u3001\u539F\u56E0\u3092\u7A81\u304D\u6B62\u3081\u307E\u3057\u3087\u3046\u3002</p>
<details><summary>\u30D2\u30F3\u30C8\u3092\u898B\u308B</summary><ol>${i.hints.map(t=>`<li>${t}</li>`).join("")}</ol></details>`,quiz:[{q:i.q,opts:i.opts,a:i.a,exp:i.exp}]});function kd(i,t,e){let n=new qr,s={hw:n,visited:new Set,measured:new Set},r=_("div",{class:"ch1-root"});i.appendChild(r);let o=_("div",{class:"ch1-left"}),a=_("div",{class:"ed-lesson ch1-lesson"}),l=_("div",{class:"ch1-list"});o.append(a,l);let c=_("div",{class:"ch1-center"}),h=_("div",{class:"ch1-view"});c.appendChild(h),r.append(o,c);let u=_("div",{class:"ch1-toolbar"}),d=(it,St)=>_("button",{class:"btn small",onclick:()=>vt.setView(St)},it),f=_("button",{class:"btn small"},"\u{1F527} \u30C6\u30B9\u30BF\u30FC"),p=_("button",{class:"btn small"},""),v=()=>{p.textContent=n.elb?"\u26A1 ELB\uFF1AON\uFF08\u96FB\u6E90\u6295\u5165\u4E2D\uFF09":"\u26D4 ELB\uFF1AOFF\uFF08\u96FB\u6E90\u906E\u65AD\uFF09",p.classList.toggle("danger",!n.elb)};p.onclick=()=>{n.elb=!n.elb,v(),Nt(n.elb?"ELB\u3092\u6295\u5165\u3057\u307E\u3057\u305F":"ELB\u3092\u5207\u308A\u307E\u3057\u305F\u3002\u76E4\u5185\u306E\u96FB\u6E90\u304C\u906E\u65AD\u3055\u308C\u307E\u3059\uFF08\u4E00\u6B21\u5074\u306B\u306F\u96FB\u6C17\u304C\u6765\u3066\u3044\u307E\u3059\uFF01\uFF09",n.elb?"info":"warn")},v(),u.append(d("\u5168\u4F53","all"),d("\u76E4\u5168\u4F53","panel"),d("PLC","plc"),d("\u76E4\u4E0B\u90E8","lower"),d("\u88C5\u7F6E","field"),_("span",{class:"tb-sep"}),f,p),c.appendChild(u);let g=_("div",{class:"ch1-info hidden"});c.appendChild(g);let m={red:null,black:null},M="DCV",E=_("div",{class:"meter-disp"},"----"),T=_("div",{class:"meter-probe"}),R=_("div",{class:"meter-warn"}),w=["DCV","ACV","OHM"].map(it=>{let St=_("button",{class:"meter-mode"},it==="OHM"?"\u03A9":it);return St.onclick=()=>{M=it,w.forEach(At=>At.classList.toggle("on",At===St)),N()},St});w[0].classList.add("on");let x=_("div",{class:"meter hidden"},_("div",{class:"meter-head"},"\u30C7\u30B8\u30BF\u30EB\u30C6\u30B9\u30BF\u30FC",_("button",{class:"win-x",onclick:()=>b(!1)},"\xD7")),E,_("div",{class:"meter-modes"},...w),T,R,_("button",{class:"btn tiny",onclick:()=>{m={red:null,black:null},N()}},"\u30D7\u30ED\u30FC\u30D6\u3092\u5916\u3059"));c.appendChild(x);let b=it=>{vt.testerMode=it,x.classList.toggle("hidden",!it),f.classList.toggle("on",it),it&&!m.red&&(T.innerHTML='\u7AEF\u5B50\uFF08\u91D1\u8272\u306E\u70B9\uFF09\u3092\u30AF\u30EA\u30C3\u30AF\uFF1A1\u56DE\u76EE\uFF1D<b style="color:#d00">\u8D64</b>\u30012\u56DE\u76EE\uFF1D<b>\u9ED2</b>')};f.onclick=()=>b(!vt.testerMode);let N=()=>{let it=Gt=>Gt?Ki[Gt].label:"\u2014";if(T.innerHTML=`<span class="pr red">\u8D64</span> ${it(m.red)}<br><span class="pr blk">\u9ED2</span> ${it(m.black)}`,R.textContent="",!m.red||!m.black){E.textContent="----";return}let St=n.measure(m.red,m.black,M);E.textContent=St.text,St.warn&&(R.textContent=St.warn);let At=m.red+"|"+m.black;(At==="PS_P|PS_M"&&M==="DCV"||/ELB_[RS]1\|ELB_[RS]1/.test(At)&&M==="ACV"||/CR1_A[12]\|CR1_A[12]/.test(At)&&M==="OHM"&&!n.elb)&&s.measured.add(At)},C="red",O=it=>{C==="red"?(m.red=it,m.black=null,C="black"):(m.black=it,C="red"),N()},F=n.m,k=(it,St,At)=>{let Gt=_("button",{class:"pb "+St},_("span",{},it)),Kt=()=>{F.btn[At]=!1,Gt.classList.remove("pressed")};return Gt.addEventListener("pointerdown",ve=>{ve.preventDefault(),F.btn[At]=!0,Gt.classList.add("pressed")}),Gt.addEventListener("pointerup",Kt),Gt.addEventListener("pointerleave",Kt),Gt},L=_("div",{class:"lamp green"}),G=_("div",{class:"lamp red"}),W=_("button",{class:"estop"},`\u975E\u5E38
\u505C\u6B62`);W.onclick=()=>{F.btn.estop=!F.btn.estop,W.classList.toggle("pressed",F.btn.estop)};let H=_("button",{class:"btn tiny"},"\u30EF\u30FC\u30AF\u6295\u5165");H.onclick=()=>F.addWork();let tt=_("div",{class:"ch1-leds"}),Y=_("div",{class:"ch1-op"},_("div",{class:"panel-title"},"\u64CD\u4F5C\u30DC\u30C3\u30AF\u30B9"),_("div",{class:"op-panel"},_("div",{class:"op-group"},_("label",{},"\u904B\u8EE2"),k("\u904B\u8EE2","green","start")),_("div",{class:"op-group"},_("label",{},"\u505C\u6B62"),k("\u505C\u6B62","red","stop")),_("div",{class:"op-group"},_("label",{},"\u30EA\u30BB\u30C3\u30C8"),k("\uFF98\uFF7E\uFF6F\uFF84","blue","reset")),_("div",{class:"op-group"},_("label",{},"\u975E\u5E38\u505C\u6B62"),W),_("div",{class:"op-group"},_("label",{},"\u904B\u8EE2\u706F"),L),_("div",{class:"op-group"},_("label",{},"\u7570\u5E38\u706F"),G)),_("div",{class:"op-row"},H),_("div",{class:"panel-title"},"PLC \u5165\u51FA\u529BLED\uFF08\u62E1\u5927\u8868\u793A\uFF09"),tt);c.appendChild(Y);let j={},et=it=>_("div",{class:"led-line"},...it.map(St=>{let At=_("span",{class:"io-led"},St);return j[St]=At,At}));tt.append(et(["X0","X1","X2","X3","X4","X5","X6","X7","X8","X9","XA"]),et(["Y20","Y21","Y22","Y23","Y24","Y25"]));let vt=new el(h,n,{onPick:it=>Ot(it),onTestPoint:O,probeState:it=>m.red===it?"red":m.black===it?"black":null});n.onEvent=it=>{it==="cp2retrip"&&Nt("\u26A1 CP2\u3092\u6295\u5165\u3057\u305F\u304C\u3001<b>\u3059\u3050\u306B\u30C8\u30EA\u30C3\u30D7</b>\u3057\u307E\u3057\u305F\uFF01\u77ED\u7D61\u306E\u539F\u56E0\u304C\u6B8B\u3063\u3066\u3044\u307E\u3059\u3002","err",5e3)};function Ot(it){let St=Fd[it];if(!St)return;s.visited.add(it),g.classList.remove("hidden"),g.innerHTML="";let At=_("div",{class:"btn-row left"}),Gt=(ve,ye)=>At.appendChild(_("button",{class:"btn small",onclick:()=>{let We=ye();We&&Nt(We,"info",5e3),Ot(it)}},ve));it==="elb"&&Gt(n.elb?"OFF\u306B\u3059\u308B":"ON\u306B\u3059\u308B",()=>{n.elb=!n.elb,v()}),(it==="cp1"||it==="cp2"||it==="cp3")&&Gt(n[it]?"OFF\u306B\u3059\u308B":"ON\u306B\u3059\u308B\uFF08\u30EA\u30BB\u30C3\u30C8\uFF09",()=>(n[it]=!n[it],it==="cp2"&&n[it]&&n.faults.sensorShort?(n.cp2=!1,"\u26A1 \u6295\u5165\u3057\u305F\u77AC\u9593\u306B\u30C8\u30EA\u30C3\u30D7\u3057\u307E\u3057\u305F\uFF01\uFF08\u77ED\u7D61\u304C\u6B8B\u3063\u3066\u3044\u308B\uFF09"):null)),it==="cpu"&&(Gt("RUN\u306B\u3059\u308B",()=>(n.plcSwitch="RUN","CPU\u3092RUN\u306B\u3057\u307E\u3057\u305F")),Gt("STOP\u306B\u3059\u308B",()=>(n.plcSwitch="STOP","CPU\u3092STOP\u306B\u3057\u307E\u3057\u305F\uFF08\u51FA\u529B\u306F\u3059\u3079\u3066OFF\uFF09"))),it==="thr"&&Gt("\u30EA\u30BB\u30C3\u30C8\u30DC\u30BF\u30F3\u3092\u62BC\u3059",()=>n.resetThr()),it==="inv"&&Gt("STOP/RESET\u30AD\u30FC\u3092\u62BC\u3059",()=>n.resetInverter()),it==="frl"&&Gt(n.valveOpen?"\u4F9B\u7D66\u30D0\u30EB\u30D6\u3092\u9589\u3058\u308B":"\u4F9B\u7D66\u30D0\u30EB\u30D6\u3092\u958B\u3051\u308B",()=>(n.valveOpen=!n.valveOpen,n.valveOpen?"\u30D0\u30EB\u30D6\u3092\u958B\u3051\u307E\u3057\u305F":"\u30D0\u30EB\u30D6\u3092\u9589\u3058\u307E\u3057\u305F"));let Kt=Z(it);g.append(_("div",{class:"info-head"},_("span",{class:"cat"},St.cat),_("b",{},St.name),_("button",{class:"win-x",onclick:()=>g.classList.add("hidden")},"\xD7")),Kt?_("div",{class:"info-state"},"\u73FE\u5728\u306E\u72B6\u614B\uFF1A"+Kt):null,_("div",{class:"info-role",html:St.role}),_("div",{class:"info-sec"},"\u{1F440} \u898B\u308B\u30DD\u30A4\u30F3\u30C8"),_("ul",{},...St.points.map(ve=>_("li",{html:ve}))),_("div",{class:"info-sec"},"\u26A0 \u3088\u304F\u3042\u308B\u30C8\u30E9\u30D6\u30EB"),_("ul",{},...St.troubles.map(ve=>_("li",{html:ve}))),St.tip?_("div",{class:"note",html:"\u{1F4A1} "+St.tip}):null,At.children.length?At:null,_("button",{class:"link",onclick:()=>vt.focusComp(it)},"\u{1F50D} \u3053\u306E\u6A5F\u5668\u306B\u30BA\u30FC\u30E0"))}function Z(it){let St=n.state;if(!St)return"";switch(it){case"elb":return n.elb?"ON":"OFF";case"cp1":case"cp2":case"cp3":return n[it]?"ON":"OFF / \u30C8\u30EA\u30C3\u30D7";case"cpu":return St.plcRun?"RUN\uFF08\u5B9F\u884C\u4E2D\uFF09":St.plcPower?"STOP":"\u96FB\u6E90\u306A\u3057";case"thr":return n.thrTrip?"\u30C8\u30EA\u30C3\u30D7\u4E2D":"\u6B63\u5E38";case"inv":return n.invAlarm?`\u30A2\u30E9\u30FC\u30E0 ${n.invCode}`:St.invRun?"\u904B\u8EE2\u4E2D 60Hz":St.invPower?"\u505C\u6B62\u4E2D":"\u96FB\u6E90\u306A\u3057";case"frl":return`\u5727\u529B ${St.air} MPa\uFF08\u30D0\u30EB\u30D6${n.valveOpen?"\u958B":"\u9589"}\uFF09`;case"cr1":return`LED ${St.cr1Led?"\u70B9\u706F":"\u6D88\u706F"} / \u63A5\u70B9 ${St.cr1?"\u9589":"\u958B"}`;case"ps":return St.dc?"DC ON\uFF0824V\u51FA\u529B\u4E2D\uFF09":"\u51FA\u529B\u306A\u3057";default:return""}}let ft=null,bt=null,Rt=it=>{let St=si.find(Kt=>Kt.id===it)||si[0];n.reset(St.scenario?St.scenario.faults:{}),v(),s.visited.clear(),s.measured.clear(),m={red:null,black:null},N(),g.classList.add("hidden"),W.classList.remove("pressed"),ft&&ft.stop();let At=si.indexOf(St),Gt=si[At+1]?()=>e("#/ch1/"+si[At+1].id):()=>e("#/lesson/2-1");if(ft=Yr(a,St,s,{next:Gt,chapterTitle:"\u7B2C1\u7AE0 \u5236\u5FA1\u76E4\u306E\u4E2D\u8EAB\u3068\u30C8\u30E9\u30D6\u30EB"}),St.scenario){bt=_("button",{class:"btn",onclick:()=>{let ve=St.scenario.fix(n);Nt("\u{1F527} "+ve,"ok",7e3),bt.disabled=!0}},"\u{1F527} \u4FEE\u7406\u3059\u308B\uFF08\u539F\u56E0\u3092\u53D6\u308A\u9664\u304F\uFF09");let Kt=_("div",{class:"fix-box"},_("p",{class:"note"},"\u539F\u56E0\u304C\u5206\u304B\u3063\u305F\u3089\u3001\u4FEE\u7406\u3057\u3066\u5FA9\u65E7\u3055\u305B\u307E\u3057\u3087\u3046\uFF08\u30AF\u30A4\u30BA\u6B63\u89E3\u5F8C\u306B\u63A8\u5968\uFF09\u3002"),bt,_("button",{class:"btn small",onclick:()=>Rt(St.id)},"\u21BA \u6700\u521D\u304B\u3089\u3084\u308A\u76F4\u3059"));a.querySelector(".ls-body").appendChild(Kt),(St.id==="1-7"||St.id==="1-8")&&Nt("\u904B\u8EE2\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u3001\u3057\u3070\u3089\u304F\u69D8\u5B50\u3092\u898B\u3066\u307F\u307E\u3057\u3087\u3046","info")}mt(St.id),it==="1-3"&&b(!0)};function mt(it){l.innerHTML="",l.appendChild(_("div",{class:"list-title"},"\u7B2C1\u7AE0 \u30EC\u30C3\u30B9\u30F3"));for(let At of si)l.appendChild(_("a",{class:"list-item"+(At.id===it?" cur":"")+(en.done(At.id)?" done":""),href:"#/ch1/"+At.id},(en.done(At.id)?"\u2714 ":"")+At.id+" "+At.title));l.appendChild(_("div",{class:"list-title"},"\u6A5F\u5668\u4E00\u89A7\uFF08\u30AF\u30EA\u30C3\u30AF\u3067\u89E3\u8AAC\uFF09"));let St=_("div",{class:"comp-chips"});for(let At of Jc)St.appendChild(_("button",{class:"chip"+(s.visited.has(At)?" seen":""),onclick:()=>{Ot(At),vt.highlight(At),vt.focusComp(At)}},Bd[At]));l.appendChild(St)}Rt(t||"1-1");let Ft=performance.now(),fe=0,Lt,Jt=0,ne=it=>{let St=Math.min(100,it-Ft);for(Ft=it,fe+=St;fe>=10;)n.step(10),fe-=10;n.state||(n.state=n.calc()),vt.update(),vt.render();let At=n.state;L.classList.toggle("on",At.lampRun),G.classList.toggle("on",At.lampAlarm);for(let Gt in j)j[Gt].classList.toggle("on",Gt[0]==="X"?!!At.X[Gt]:!!At.Yint[Gt]);Jt++,m.red&&m.black&&Jt%15===0&&N(),Jt%30===0&&l.querySelectorAll(".chip").forEach((Gt,Kt)=>Gt.classList.toggle("seen",s.visited.has(Jc[Kt]))),Lt=requestAnimationFrame(ne)};return Lt=requestAnimationFrame(ne),{destroy(){cancelAnimationFrame(Lt),ft&&ft.stop(),vt.dispose(),r.remove()},loadLesson:Rt}}var Vd={rate:6e4,expense:15e3,designBase:1,designPerIo:.02,ioPer:.25/32,perStep:.4,perAct:.15,perAlarm:.05,perAxis:1.5,perHmi:.4,perComm:1.5,safety:[0,1,3],debugRatio:.25,docBase:1,docPerHmi:.1,mgmtRatio:.1,stepsPerDay:400},zd=[{id:"A",title:"\u30B1\u30FC\u30B9A\uFF1A\u5C0F\u898F\u6A21\u306E\u642C\u9001\u88C5\u7F6E\uFF08\u65B0\u898F\uFF09",spec:{io:48,steps:8,act:6,alarm:20,axis:0,hmi:5,comm:0,safety:0,reuse:0,analysis:0,siteDays:3,sitePeople:1},quote:[["\u30BD\u30D5\u30C8\u8A2D\u8A08\u30FB\u88FD\u4F5C \u4E00\u5F0F",12e5],["\u73FE\u5730\u7ACB\u4E0A\u3052\uFF083\u65E5\xD71\u540D\uFF09",3e5],["\u65C5\u8CBB",45e3]],answer:2,exp:"\u76EE\u5B89\u8A08\u7B97\u3067\u306F\u7D0417\u4EBA\u65E5\uFF08\u7D04105\u4E07\u5186\uFF0B\u7D4C\u8CBB\uFF09\u3002\u898B\u7A4D\u306F\u7D041.4\u500D\u3002\u300C\u4E00\u5F0F\u300D\u3067\u5185\u8A33\u304C\u306A\u3044\u306E\u3067\u3001<b>\u5DE5\u6570\u306E\u5185\u8A33\uFF08\u8A2D\u8A08\u30FB\u88FD\u4F5C\u30FB\u30C7\u30D0\u30C3\u30B0\u30FBHMI\uFF09\u3068\u524D\u63D0\u6761\u4EF6</b>\u3092\u78BA\u8A8D\u3057\u307E\u3057\u3087\u3046\u3002\u30E1\u30FC\u30AB\u30FC\u6A19\u6E96\u30E6\u30CB\u30C3\u30C8\u306E\u6D41\u7528\u304C\u3042\u308B\u306A\u3089\u3001\u3080\u3057\u308D\u5B89\u304F\u306A\u308B\u306F\u305A\u3067\u3059\u3002\u305F\u3060\u3057\u77ED\u7D0D\u671F\u30FB\u7279\u6B8A\u4ED5\u69D8\u306A\u3069\u306E\u7406\u7531\u304C\u3042\u308C\u3070\u59A5\u5F53\u306A\u3053\u3068\u3082\u3042\u308A\u307E\u3059\u3002"},{id:"B",title:"\u30B1\u30FC\u30B9B\uFF1A\u4E2D\u898F\u6A21\u306E\u7D44\u7ACB\u6A5F\uFF08\u30B5\u30FC\u30DC4\u8EF8\u30FB\u30ED\u30DC\u30C3\u30C8\u30FBMES\u901A\u4FE1\uFF09",spec:{io:256,steps:40,act:30,alarm:120,axis:4,hmi:25,comm:2,safety:2,reuse:0,analysis:0,siteDays:10,sitePeople:2},quote:[["\u30BD\u30D5\u30C8\u8A2D\u8A08\u30FB\u88FD\u4F5C \u4E00\u5F0F",3e6],["\u73FE\u5730\u7ACB\u4E0A\u3052\uFF0810\u65E5\xD72\u540D\uFF09",8e5]],answer:0,exp:"\u76EE\u5B89\u8A08\u7B97\u3067\u306F\u7D04100\u4EBA\u65E5\uFF08600\u4E07\u5186\uFF0B\u7D4C\u8CBB\uFF09\u3002\u898B\u7A4D\u306F\u7D046\u5272\u3002\u5B89\u3044\u306E\u306F\u4E00\u898B\u3046\u308C\u3057\u3044\u3067\u3059\u304C\u3001<b>\u7BC4\u56F2\u306E\u629C\u3051\uFF08HMI\u4F5C\u753B\u30FBMES\u901A\u4FE1\u30FB\u5B89\u5168\u56DE\u8DEF\u304C\u542B\u307E\u308C\u3066\u3044\u306A\u3044\uFF1F\uFF09</b>\u3084\u3001\u7ACB\u4E0A\u3052\u65E5\u6570\u304C\u8DB3\u308A\u305A\u306B<b>\u5F8C\u304B\u3089\u8FFD\u52A0\u8ACB\u6C42\u30FB\u54C1\u8CEA\u4E0D\u8DB3</b>\u306B\u306A\u308B\u5371\u967A\u304C\u3042\u308A\u307E\u3059\u3002\u898B\u7A4D\u7BC4\u56F2\u3068\u300C\u542B\u307E\u308C\u306A\u3044\u3082\u306E\u300D\u3092\u5FC5\u305A\u78BA\u8A8D\u3002"},{id:"C",title:"\u30B1\u30FC\u30B9C\uFF1A\u65E2\u8A2D\u8A2D\u5099\u306E\u6539\u9020\uFF08\u30BB\u30F3\u30B52\u70B9\u8FFD\u52A0\u30FB\u5DE5\u7A0B1\u3064\u8FFD\u52A0\uFF09",spec:{io:4,steps:1,act:0,alarm:2,axis:0,hmi:1,comm:0,safety:0,reuse:0,analysis:3,siteDays:2,sitePeople:2},quote:[["\u65E2\u8A2D\u30D7\u30ED\u30B0\u30E9\u30E0\u8ABF\u67FB",2e5],["\u6539\u9020\u8A2D\u8A08\u30FB\u88FD\u4F5C",3e5],["\u73FE\u5730\u4F5C\u696D\uFF08\u4F11\u65E52\u65E5\xD72\u540D\uFF09",24e4],["\u7BA1\u7406\u8CBB",6e4]],answer:1,exp:"\u8FFD\u52A0I/O\u306F\u308F\u305A\u304B4\u70B9\u3067\u3082\u3001<b>\u65E2\u8A2D\u30D7\u30ED\u30B0\u30E9\u30E0\u306E\u89E3\u6790\uFF08\u30B3\u30E1\u30F3\u30C8\u30FB\u56F3\u9762\u304C\u7121\u3044\u3068\u3055\u3089\u306B\u5897\u3048\u308B\uFF09</b>\u3068<b>\u4F11\u65E5\u306E\u73FE\u5730\u4F5C\u696D</b>\u304C\u8CBB\u7528\u306E\u5927\u534A\u3067\u3059\u3002\u76EE\u5B89\u3067\u7D0411\u4EBA\u65E5\uFF08\u7D0470\u4E07\u5186\uFF09\uFF0B\u7D4C\u8CBB\u3068\u306A\u308A\u300180\u4E07\u5186\u306F\u59A5\u5F53\u306A\u7BC4\u56F2\u3002\u6539\u9020\u306F\u300C\u898F\u6A21\u306E\u5272\u306B\u9AD8\u304F\u898B\u3048\u308B\u300D\u306E\u304C\u666E\u901A\u3067\u3059\u3002"}];function dx(i,t=Vd){let e=t.designBase+t.designPerIo*i.io,n={"I/O\u5272\u4ED8\u30FBI/O\u8868":i.io*t.ioPer,\u81EA\u52D5\u904B\u8EE2\u30B7\u30FC\u30B1\u30F3\u30B9:i.steps*t.perStep,"\u624B\u52D5\u30FB\u539F\u70B9\u5FA9\u5E30\u56DE\u8DEF":i.act*t.perAct,"\u7570\u5E38\u51E6\u7406\u30FB\u30A2\u30E9\u30FC\u30E0":i.alarm*t.perAlarm,"\u4F4D\u7F6E\u6C7A\u3081\u30FB\u30B5\u30FC\u30DC":i.axis*t.perAxis,"HMI\uFF08\u30BF\u30C3\u30C1\u30D1\u30CD\u30EB\uFF09\u4F5C\u753B":i.hmi*t.perHmi,"\u901A\u4FE1\uFF08\u4E0A\u4F4D\u30FB\u30ED\u30DC\u30C3\u30C8\u7B49\uFF09":i.comm*t.perComm,\u5B89\u5168\u56DE\u8DEF:t.safety[i.safety]||0},s=1-i.reuse/100*.6,r=0;for(let v in n)n[v]*=s,r+=n[v];let o=r*t.debugRatio,a=t.docBase+t.docPerHmi*i.hmi,l=i.analysis,c=i.siteDays*i.sitePeople,h=e+r+o+a+l+c,u=h*t.mgmtRatio,d=h+u,f=[["\u4ED5\u69D8\u6253\u5408\u305B\u30FB\u57FA\u672C\u8A2D\u8A08",e],...Object.entries(n).filter(([,v])=>v>0),["\u673A\u4E0A\u30C7\u30D0\u30C3\u30B0\uFF08\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\uFF09",o],["\u65E2\u8A2D\u30D7\u30ED\u30B0\u30E9\u30E0\u89E3\u6790",l],["\u66F8\u985E\uFF08I/O\u8868\u30FB\u53D6\u8AAC\u30FB\u30B3\u30E1\u30F3\u30C8\u6574\u5099\uFF09",a],["\u73FE\u5730\u7ACB\u4E0A\u3052\u30FB\u8A66\u904B\u8EE2",c],["\u7BA1\u7406\u8CBB",u]].filter(([,v])=>v>0),p=Math.round(i.io*12+i.steps*25+i.alarm*8+i.axis*150+i.act*10);return{rows:f,total:d,cost:d*t.rate,expense:c*t.expense,steps:p,offDesk:e+r+o+a+l}}var Is=i=>Math.round(i/1e4).toLocaleString()+" \u4E07\u5186";function Gd(i,t){let e=_("div",{class:"est-root"});i.appendChild(e);let n=_("div",{class:"est-nav"},...[["7-1","\u898F\u6A21\u306E\u898B\u65B9"],["7-2","\u898B\u7A4D\u306E\u5185\u8A33\u3068\u76F8\u5834\u89B3"],["7-3","\u8A08\u7B97\u30C4\u30FC\u30EB"],["7-4","\u59A5\u5F53\u6027\u30C1\u30A7\u30C3\u30AF\u6F14\u7FD2"]].map(([o,a])=>_("a",{href:"#/estimate/"+o,class:"est-tab"+(o===(t||"7-1")?" cur":"")+(en.done(o)?" done":"")},`${en.done(o)?"\u2714 ":""}${o} ${a}`)));e.appendChild(n);let s=_("div",{class:"est-body"});e.appendChild(s);let r=t||"7-1";return r==="7-1"&&fx(s),r==="7-2"&&px(s),r==="7-3"&&mx(s),r==="7-4"&&gx(s),{destroy(){e.remove()}}}function nl(i,t){return _("div",{class:"ls-done"},_("button",{class:"btn primary",onclick:()=>{en.mark(i),Nt(`\u30EC\u30C3\u30B9\u30F3 ${i} \u4FEE\u4E86\uFF01`,"ok"),location.hash=t}},"\u7406\u89E3\u3057\u305F \u2192 \u6B21\u3078"))}function fx(i){let t=null;try{let e=JSON.parse(localStorage.getItem("plctrain.lesson.6-1")||"null");e&&(t=e.rows.reduce((n,s)=>n+s.cells.filter(r=>r&&r.t!=="H").length,0))}catch{}i.append(_("div",{class:"doc",html:`
<h2>7-1 \u30D7\u30ED\u30B0\u30E9\u30E0\u306E\u300C\u898F\u6A21\u300D\u306F\u3069\u3046\u6E2C\u308B\uFF1F</h2>
<p>\u898B\u7A4D\u306E\u59A5\u5F53\u6027\u3092\u5224\u65AD\u3059\u308B\u306B\u306F\u3001\u307E\u305A<b>\u3069\u308C\u304F\u3089\u3044\u306E\u91CF\u306E\u4ED5\u4E8B\u304B</b>\u3092\u81EA\u5206\u3067\u898B\u7A4D\u3082\u308C\u308B\u3053\u3068\u304C\u5927\u5207\u3067\u3059\u3002PLC\u30BD\u30D5\u30C8\u306E\u898F\u6A21\u3092\u8868\u3059\u4EE3\u8868\u7684\u306A\u6307\u6A19\u306F\u6B21\u306E\u3068\u304A\u308A\u3067\u3059\u3002</p>
<table class="tbl">
<tr><th>\u6307\u6A19</th><th>\u610F\u5473</th><th>\u898B\u65B9\u306E\u30DD\u30A4\u30F3\u30C8</th></tr>
<tr><td><b>I/O\u70B9\u6570</b></td><td>\u5165\u529B\uFF0B\u51FA\u529B\u306E\u6570\uFF08\u30BB\u30F3\u30B5\u30FB\u30B9\u30A4\u30C3\u30C1\u30FB\u30D0\u30EB\u30D6\u30FB\u30E9\u30F3\u30D7\u2026\uFF09</td><td>\u6700\u3082\u65E9\u3044\u6BB5\u968E\u3067\u5206\u304B\u308B\u3002<b>I/O\u8868</b>\u304B\u3089\u6570\u3048\u308B\u3002\u898F\u6A21\u611F\u306E\u7B2C\u4E00\u6307\u6A19</td></tr>
<tr><td><b>\u5DE5\u7A0B\u6570</b></td><td>\u81EA\u52D5\u904B\u8EE2\u306E\u52D5\u4F5C\u30B9\u30C6\u30C3\u30D7\u306E\u6570\uFF08\u4F8B\uFF1A\u642C\u5165\u2192\u30AF\u30E9\u30F3\u30D7\u2192\u52A0\u5DE5\u2192\u30A2\u30F3\u30AF\u30E9\u30F3\u30D7\u2192\u642C\u51FA\uFF09</td><td>\u30BF\u30A4\u30E0\u30C1\u30E3\u30FC\u30C8\u30FB\u30D5\u30ED\u30FC\u30C1\u30E3\u30FC\u30C8\u3067\u6570\u3048\u308B\u3002<b>\u30BD\u30D5\u30C8\u5DE5\u6570\u306B\u6700\u3082\u52B9\u304F</b></td></tr>
<tr><td><b>\u30A2\u30AF\u30C1\u30E5\u30A8\u30FC\u30BF\u6570</b></td><td>\u30B7\u30EA\u30F3\u30C0\u30FB\u30E2\u30FC\u30BF\u306A\u3069\u52D5\u304F\u3082\u306E\u306E\u6570</td><td>1\u3064\u3054\u3068\u306B\u624B\u52D5\u64CD\u4F5C\u30FB\u539F\u70B9\u5FA9\u5E30\u30FB\u7570\u5E38\u691C\u51FA\u304C\u5FC5\u8981</td></tr>
<tr><td><b>\u30A2\u30E9\u30FC\u30E0\u6570</b></td><td>\u7570\u5E38\u306E\u7A2E\u985E\uFF08\u30BF\u30A4\u30E0\u30A2\u30A6\u30C8\u30FB\u30BB\u30F3\u30B5\u7570\u5E38\u30FB\u904E\u8CA0\u8377\u2026\uFF09</td><td>\u54C1\u8CEA\u306E\u9AD8\u3044\u30BD\u30D5\u30C8\u307B\u3069\u591A\u3044\u3002<b>\u6B63\u5E38\u52D5\u4F5C\u3088\u308A\u7570\u5E38\u51E6\u7406\u306E\u65B9\u304C\u56DE\u8DEF\u304C\u591A\u3044</b>\u3053\u3068\u3082</td></tr>
<tr><td><b>\u8EF8\u6570\u30FB\u901A\u4FE1\u30FBHMI\u753B\u9762\u6570</b></td><td>\u30B5\u30FC\u30DC\u30FB\u30ED\u30DC\u30C3\u30C8\u30FB\u4E0A\u4F4D\u901A\u4FE1\u30FB\u30BF\u30C3\u30C1\u30D1\u30CD\u30EB</td><td>1\u3064\u3042\u305F\u308A\u306E\u5DE5\u6570\u304C\u5927\u304D\u3044\u201C\u91CD\u3044\u201D\u8981\u7D20</td></tr>
<tr><td><b>\u30B9\u30C6\u30C3\u30D7\u6570</b></td><td>\u30D7\u30ED\u30B0\u30E9\u30E0\u306E\u547D\u4EE4\u306E\u91CF\uFF08\u3053\u306E\u30A8\u30C7\u30A3\u30BF\u306E\u30B9\u30C6\u30FC\u30BF\u30B9\u30D0\u30FC\u306B\u8868\u793A\uFF09</td><td>\u51FA\u6765\u4E0A\u304C\u3063\u305F\u5F8C\u306E\u5B9F\u7E3E\u5024\u3002\u5C0F\u898F\u6A21\u88C5\u7F6E\u3067\u6570\u5343\u3001\u5927\u898F\u6A21\u30E9\u30A4\u30F3\u3067\u6570\u4E07\u301C\u6570\u5341\u4E07</td></tr>
</table>
<p>\u53C2\u8003\uFF1A\u7B2C6\u7AE0\u306E\u81EA\u52D5\u904B\u8EE2\u30D7\u30ED\u30B0\u30E9\u30E0\uFF08I/O 17\u70B9\u30FB\u5DE5\u7A0B3\u3064\uFF09\u306F\u7D04<b>60\u30B9\u30C6\u30C3\u30D7</b>\u3002${t!==null?`\u3042\u306A\u305F\u304C6-1\u3067\u4F5C\u3063\u305F\u30D7\u30ED\u30B0\u30E9\u30E0\u306F\u547D\u4EE4 <b>${t}</b> \u500B\u3067\u3057\u305F\u3002`:""} \u5B9F\u969B\u306E\u8A2D\u5099\u3067\u306F\u3001\u624B\u52D5\u64CD\u4F5C\u30FB\u539F\u70B9\u5FA9\u5E30\u30FB\u30A2\u30E9\u30FC\u30E0\u30FB\u30BF\u30C3\u30C1\u30D1\u30CD\u30EB\u9023\u643A\u306A\u3069\u3067<b>10\u301C50\u500D</b>\u306B\u81A8\u3089\u307F\u307E\u3059\u3002</p>
<div class="note">\u{1F4A1} <b>\u300CI/O\u70B9\u6570 \xD7 \u5358\u4FA1\u300D\u3060\u3051\u3067\u898B\u7A4D\u3082\u308B</b>\u30E1\u30FC\u30AB\u30FC\u3082\u3042\u308A\u307E\u3059\u304C\u3001\u540C\u3058I/O\u70B9\u6570\u3067\u3082\u5DE5\u7A0B\u3084\u30B5\u30FC\u30DC\u306E\u6570\u3067\u5DE5\u6570\u306F\u5927\u304D\u304F\u5909\u308F\u308A\u307E\u3059\u3002<b>\u5DE5\u7A0B\u6570\u30FB\u8EF8\u6570\u30FB\u901A\u4FE1\u30FBHMI</b>\u3082\u5FC5\u305A\u78BA\u8A8D\u3057\u307E\u3057\u3087\u3046\u3002</div>`})),i.appendChild(_("h3",{},"\u78BA\u8A8D\u30AF\u30A4\u30BA")),i.appendChild(zs([{q:"\u30BD\u30D5\u30C8\u5DE5\u6570\u306B\u6700\u3082\u5927\u304D\u304F\u5F71\u97FF\u3059\u308B\u306E\u306F\uFF1F",opts:["I/O\u70B9\u6570\u3060\u3051","\u5DE5\u7A0B\u6570\u30FB\u8EF8\u6570\u30FB\u901A\u4FE1\u306A\u3069\u306E\u300C\u52D5\u4F5C\u306E\u8907\u96D1\u3055\u300D","\u5236\u5FA1\u76E4\u306E\u5927\u304D\u3055"],a:1},{q:"\u898B\u7A4D\u3082\u308A\u306E\u521D\u671F\u6BB5\u968E\u3067\u4E00\u756A\u65E9\u304F\u5206\u304B\u308B\u898F\u6A21\u306E\u6307\u6A19\u306F\uFF1F",opts:["\u30B9\u30C6\u30C3\u30D7\u6570","I/O\u70B9\u6570","\u30A2\u30E9\u30FC\u30E0\u6570"],a:1,exp:"I/O\u8868\u306F\u6A5F\u68B0\u8A2D\u8A08\u3068\u540C\u6642\u306B\u4F5C\u3089\u308C\u308B\u306E\u3067\u3001\u6700\u521D\u306B\u5206\u304B\u308A\u307E\u3059\u3002"}],()=>i.appendChild(nl("7-1","#/estimate/7-2"))))}function px(i){i.append(_("div",{class:"doc",html:`
<h2>7-2 \u898B\u7A4D\u306E\u5185\u8A33\u3068\u76F8\u5834\u89B3</h2>
<p>PLC\u30BD\u30D5\u30C8\u306E\u898B\u7A4D\u306F\u3001\u307B\u3068\u3093\u3069\u304C<b>\u4EBA\u4EF6\u8CBB\uFF08\u5DE5\u6570 \xD7 \u5358\u4FA1\uFF09</b>\u3067\u3059\u3002\u5DE5\u6570\u306F\u300C\u4EBA\u65E5\uFF081\u4EBA\u304C1\u65E5\u50CD\u304F\u91CF\uFF09\u300D\u3067\u6570\u3048\u307E\u3059\u3002</p>
<h3>\u4E00\u822C\u7684\u306A\u5185\u8A33</h3>
<table class="tbl">
<tr><th>\u9805\u76EE</th><th>\u5185\u5BB9</th><th>\u5168\u4F53\u306B\u5360\u3081\u308B\u5272\u5408\uFF08\u76EE\u5B89\uFF09</th></tr>
<tr><td>\u4ED5\u69D8\u6253\u5408\u305B\u30FB\u8A2D\u8A08</td><td>\u52D5\u4F5C\u4ED5\u69D8\u306E\u78BA\u8A8D\u3001I/O\u5272\u4ED8\u3001\u30BF\u30A4\u30E0\u30C1\u30E3\u30FC\u30C8\u3001\u69CB\u9020\u8A2D\u8A08</td><td>10\u301C20%</td></tr>
<tr><td>\u88FD\u4F5C\uFF08\u30E9\u30C0\u30FC\u30FBHMI\uFF09</td><td>\u30D7\u30ED\u30B0\u30E9\u30E0\u4F5C\u6210\u3001\u30BF\u30C3\u30C1\u30D1\u30CD\u30EB\u4F5C\u753B\u3001\u901A\u4FE1\u8A2D\u5B9A</td><td>30\u301C45%</td></tr>
<tr><td>\u673A\u4E0A\u30C7\u30D0\u30C3\u30B0</td><td>\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u3067\u306E\u52D5\u4F5C\u78BA\u8A8D</td><td>5\u301C15%</td></tr>
<tr><td>\u73FE\u5730\u7ACB\u4E0A\u3052\u30FB\u8A66\u904B\u8EE2</td><td>\u5B9F\u6A5F\u3067\u306E\u8ABF\u6574\u3001\u30BF\u30AF\u30C8\u8ABF\u6574\u3001\u7ACB\u4F1A\u3044</td><td>20\u301C40%\uFF08<b>\u6700\u3082\u30D6\u30EC\u308B</b>\uFF09</td></tr>
<tr><td>\u66F8\u985E</td><td>I/O\u8868\u3001\u53D6\u6271\u8AAC\u660E\u66F8\u3001\u30B3\u30E1\u30F3\u30C8\u6574\u5099\u3001\u5B8C\u6210\u56F3</td><td>5\u301C10%</td></tr>
<tr><td>\u7BA1\u7406\u8CBB\u30FB\u7D4C\u8CBB</td><td>\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u7BA1\u7406\u3001\u65C5\u8CBB\u30FB\u5BBF\u6CCA</td><td>\u5225\u9014\u301C10%</td></tr></table>
<h3>\u5358\u4FA1\u306E\u76F8\u5834\u89B3\uFF08\u76EE\u5B89\uFF09</h3>
<ul><li>FA\u30BD\u30D5\u30C8\u6280\u8853\u8005\u306E\u5358\u4FA1\uFF1A<b>5\u301C8\u4E07\u5186/\u4EBA\u65E5</b>\u7A0B\u5EA6\uFF08\u5730\u57DF\u30FB\u4F1A\u793E\u898F\u6A21\u30FB\u6280\u8853\u30EC\u30D9\u30EB\u3067\u5DEE\u3002\u4F11\u65E5\u30FB\u591C\u9593\u306F\u5272\u5897\uFF09</li>
<li>1\u4EBA\u6708 \u2252 20\u4EBA\u65E5 \u2252 100\u301C160\u4E07\u5186</li>
<li>\u73FE\u5730\u4F5C\u696D\u306F\u65C5\u8CBB\u30FB\u5BBF\u6CCA\u304C\u5225\u9014\u3002\u9060\u65B9\u30FB\u6D77\u5916\u306F\u5927\u304D\u304F\u4E0A\u304C\u308B</li></ul>
<p class="note">\u26A0 \u6570\u5B57\u306F\u3042\u304F\u307E\u3067\u5B66\u7FD2\u7528\u306E\u76EE\u5B89\u3067\u3059\u3002<b>\u81EA\u793E\u306E\u904E\u53BB\u306E\u767A\u6CE8\u5B9F\u7E3E</b>\uFF08I/O\u70B9\u6570\u30FB\u5DE5\u7A0B\u6570\u30FB\u91D1\u984D\uFF09\u3092\u8868\u306B\u3057\u3066\u304A\u304F\u3068\u3001\u6700\u3082\u4FE1\u983C\u3067\u304D\u308B\u300C\u7269\u5DEE\u3057\u300D\u306B\u306A\u308A\u307E\u3059\u3002</p>
<h3>\u898B\u7A4D\u66F8\u306E\u30C1\u30A7\u30C3\u30AF\u30EA\u30B9\u30C8</h3>
<ol>
<li><b>\u5185\u8A33</b>\u304C\u3042\u308B\u304B\uFF08\u300C\u4E00\u5F0F\u300D\u3060\u3051\u306B\u306A\u3063\u3066\u3044\u306A\u3044\u304B\uFF09</li>
<li><b>\u524D\u63D0\u6761\u4EF6</b>\uFF1A\u4ED5\u69D8\u51CD\u7D50\u306E\u6642\u671F\u3001\u4ED5\u69D8\u5909\u66F4\u6642\u306E\u6271\u3044\uFF08\u8FFD\u52A0\u8CBB\u7528\u306E\u6761\u4EF6\uFF09</li>
<li><b>\u7BC4\u56F2</b>\uFF1AHMI\u30FB\u901A\u4FE1\u30FB\u5B89\u5168\u56DE\u8DEF\u30FB\u30ED\u30DC\u30C3\u30C8\u5074\u30D7\u30ED\u30B0\u30E9\u30E0\u306F\u542B\u307E\u308C\u308B\u304B\u3002<b>\u300C\u542B\u307E\u308C\u306A\u3044\u3082\u306E\u300D</b>\u306E\u8A18\u8F09</li>
<li><b>\u7ACB\u4E0A\u3052\u65E5\u6570\u306E\u6839\u62E0</b>\u3068\u3001\u5EF6\u9577\u3057\u305F\u5834\u5408\u306E\u5358\u4FA1</li>
<li><b>\u7D0D\u54C1\u7269</b>\uFF1A\u30D7\u30ED\u30B0\u30E9\u30E0\uFF08\u30BD\u30FC\u30B9\uFF09\u3001\u30B3\u30E1\u30F3\u30C8\u3001I/O\u8868\u3001\u53D6\u8AAC\u3002<b>\u30D7\u30ED\u30C6\u30AF\u30C8\uFF08\u30D1\u30B9\u30EF\u30FC\u30C9\uFF09\u3092\u304B\u3051\u306A\u3044\u3053\u3068</b>\u3001\u8457\u4F5C\u6A29\u30FB\u6539\u9020\u306E\u53EF\u5426</li>
<li><b>\u4FDD\u8A3C</b>\uFF1A\u4E0D\u5177\u5408\u5BFE\u5FDC\u306E\u671F\u9593\u30FB\u7BC4\u56F2</li>
<li>\u652F\u7D66\u54C1\uFF08PLC\u672C\u4F53\u30FB\u30BF\u30C3\u30C1\u30D1\u30CD\u30EB\u30FB\u30BD\u30D5\u30C8\u30E9\u30A4\u30BB\u30F3\u30B9\uFF09\u306F\u8AB0\u304C\u7528\u610F\u3059\u308B\u304B</li></ol>
<div class="note">\u{1F4A1} \u5B89\u3059\u304E\u308B\u898B\u7A4D\u306F<b>\u7BC4\u56F2\u306E\u629C\u3051</b>\u3084<b>\u7ACB\u4E0A\u3052\u4E0D\u8DB3</b>\u306E\u30B5\u30A4\u30F3\u3002\u5F8C\u304B\u3089\u300C\u8FFD\u52A0\u8CBB\u7528\u300D\u300C\u54C1\u8CEA\u4E0D\u8DB3\uFF08\u30B3\u30E1\u30F3\u30C8\u7121\u3057\u30FB\u7570\u5E38\u51E6\u7406\u304C\u7518\u3044\uFF09\u300D\u3068\u3057\u3066\u8DF3\u306D\u8FD4\u3063\u3066\u304D\u307E\u3059\u3002</div>`})),i.appendChild(_("h3",{},"\u78BA\u8A8D\u30AF\u30A4\u30BA")),i.appendChild(zs([{q:"\u898B\u7A4D\u306E\u4E2D\u3067\u3001\u6700\u3082\u91D1\u984D\u304C\u30D6\u30EC\u3084\u3059\u3044\u9805\u76EE\u306F\uFF1F",opts:["\u66F8\u985E\u4F5C\u6210","\u73FE\u5730\u7ACB\u4E0A\u3052\u30FB\u8A66\u904B\u8EE2","\u7BA1\u7406\u8CBB"],a:1,exp:"\u6A5F\u68B0\u5074\u306E\u5B8C\u6210\u5EA6\u30FB\u8ABF\u6574\u306E\u96E3\u3057\u3055\u30FB\u4ED5\u69D8\u5909\u66F4\u3067\u5927\u304D\u304F\u5909\u308F\u308A\u307E\u3059\u3002\u65E5\u6570\u306E\u6839\u62E0\u3068\u5EF6\u9577\u6642\u306E\u6271\u3044\u3092\u78BA\u8A8D\u3057\u307E\u3057\u3087\u3046\u3002"},{q:"\u7D0D\u54C1\u7269\u3067\u7279\u306B\u78BA\u8A8D\u3059\u3079\u304D\u3053\u3068\u306F\uFF1F",opts:["\u30D7\u30ED\u30B0\u30E9\u30E0\u306B\u30D7\u30ED\u30C6\u30AF\u30C8\u304C\u304B\u304B\u3063\u3066\u3044\u306A\u3044\u304B\u3001\u30B3\u30E1\u30F3\u30C8\u304C\u4ED8\u3044\u3066\u3044\u308B\u304B","\u7D19\u306E\u8272","PLC\u306E\u8272"],a:0,exp:"\u30D7\u30ED\u30C6\u30AF\u30C8\u304C\u304B\u304B\u3063\u3066\u3044\u308B\u3068\u3001\u81EA\u793E\u3067\u4FDD\u5168\u30FB\u6539\u9020\u304C\u3067\u304D\u306A\u304F\u306A\u308A\u307E\u3059\u3002"},{q:"\u5358\u4FA16\u4E07\u5186/\u4EBA\u65E5\u306740\u4EBA\u65E5\u306E\u898B\u7A4D\u3002\u4EBA\u4EF6\u8CBB\u306F\u3044\u304F\u3089\uFF1F",opts:["24\u4E07\u5186","240\u4E07\u5186","2400\u4E07\u5186"],a:1}],()=>i.appendChild(nl("7-2","#/estimate/7-3"))))}function Hd(i,t,e={...Vd}){let n={...t},s=_("div",{class:"est-out"}),r=(h,u,d,f=1e3,p)=>{let v=_("input",{type:"number",value:n[h],min:0,max:f,class:"num-in"});return v.oninput=()=>{n[h]=Math.max(0,+v.value||0),c()},_("div",{class:"est-field"},_("label",{},u),v,_("span",{class:"unit"},d),p?_("span",{class:"note"},p):null)},o=_("select",{},_("option",{value:0},"\u306A\u3057\uFF08\u975E\u5E38\u505C\u6B62\u306E\u307F\uFF09"),_("option",{value:1},"\u5B89\u5168\u30EA\u30EC\u30FC\u30FB\u30C9\u30A2SW\u7A0B\u5EA6"),_("option",{value:2},"\u5B89\u5168PLC\u30FB\u30E9\u30A4\u30C8\u30AB\u30FC\u30C6\u30F3\u7B49"));o.value=n.safety,o.onchange=()=>{n.safety=+o.value,c()};let a=_("input",{type:"number",value:e.rate,step:5e3,class:"num-in"});a.oninput=()=>{e.rate=+a.value||0,c()};let l=_("div",{class:"est-form"},_("h3",{},"\u88C5\u7F6E\u306E\u4ED5\u69D8"),r("io","I/O\u70B9\u6570","\u70B9",4096,"\u5165\u529B\uFF0B\u51FA\u529B"),r("steps","\u81EA\u52D5\u904B\u8EE2\u306E\u5DE5\u7A0B\u6570","\u5DE5\u7A0B"),r("act","\u30A2\u30AF\u30C1\u30E5\u30A8\u30FC\u30BF\u6570","\u500B",500,"\u30B7\u30EA\u30F3\u30C0\u30FB\u30E2\u30FC\u30BF\u7B49"),r("alarm","\u30A2\u30E9\u30FC\u30E0\u6570","\u7A2E\u985E"),r("axis","\u30B5\u30FC\u30DC\u30FB\u4F4D\u7F6E\u6C7A\u3081\u8EF8\u6570","\u8EF8"),r("hmi","\u30BF\u30C3\u30C1\u30D1\u30CD\u30EB\u753B\u9762\u6570","\u753B\u9762"),r("comm","\u901A\u4FE1\uFF08\u4E0A\u4F4D\u30FB\u30ED\u30DC\u30C3\u30C8\u7B49\uFF09","\u7CFB\u7D71"),_("div",{class:"est-field"},_("label",{},"\u5B89\u5168\u56DE\u8DEF"),o),r("reuse","\u65E2\u5B58\u30D7\u30ED\u30B0\u30E9\u30E0\u306E\u6D41\u7528\u7387","%",100),r("analysis","\u65E2\u8A2D\u30D7\u30ED\u30B0\u30E9\u30E0\u89E3\u6790","\u4EBA\u65E5",100,"\u6539\u9020\u6848\u4EF6\u306E\u307F"),r("siteDays","\u73FE\u5730\u7ACB\u4E0A\u3052\u65E5\u6570","\u65E5"),r("sitePeople","\u73FE\u5730\u7ACB\u4E0A\u3052\u4EBA\u6570","\u4EBA"),_("h3",{},"\u5358\u4FA1"),_("div",{class:"est-field"},_("label",{},"\u6280\u8853\u8005\u5358\u4FA1"),a,_("span",{class:"unit"},"\u5186/\u4EBA\u65E5"))),c=()=>{let h=dx(n,e),u=Math.max(...h.rows.map(d=>d[1]));s.innerHTML="",s.append(_("h3",{},"\u76EE\u5B89\u306E\u5DE5\u6570\u3068\u91D1\u984D"),_("table",{class:"tbl est-tbl"},_("tr",{},_("th",{},"\u9805\u76EE"),_("th",{},"\u4EBA\u65E5"),_("th",{},"")),...h.rows.map(([d,f])=>_("tr",{},_("td",{},d),_("td",{class:"num"},f.toFixed(1)),_("td",{},_("div",{class:"bar",style:{width:f/u*160+"px"}})))),_("tr",{class:"sum"},_("td",{},"\u5408\u8A08"),_("td",{class:"num"},h.total.toFixed(1)),_("td",{},""))),_("div",{class:"est-big"},"\u4EBA\u4EF6\u8CBB \u76EE\u5B89\uFF1A",_("b",{},Is(h.cost)),`\u3000\uFF0B \u73FE\u5730\u7D4C\u8CBB ${Is(h.expense)}`),_("div",{class:"est-range"},`\u5E45\u3092\u6301\u305F\u305B\u308B\u3068\uFF1A${Is(h.cost*.8)} \u301C ${Is(h.cost*1.3)}\uFF08\xB1\u306E\u8981\u56E0\uFF1A\u4ED5\u69D8\u306E\u78BA\u5B9A\u5EA6\u3001\u6A5F\u68B0\u306E\u5B8C\u6210\u5EA6\u3001\u30E1\u30FC\u30AB\u30FC\u306E\u6A19\u6E96\u5316\u5EA6\uFF09`),_("div",{class:"note"},`\u53C2\u8003\uFF1A\u60F3\u5B9A\u30D7\u30ED\u30B0\u30E9\u30E0\u898F\u6A21 \u7D04 ${h.steps.toLocaleString()} \u30B9\u30C6\u30C3\u30D7\uFF08\u673A\u4E0A\u4F5C\u696D ${h.offDesk.toFixed(1)}\u4EBA\u65E5 \u2192 ${Math.round(h.steps/Math.max(.1,h.offDesk))} \u30B9\u30C6\u30C3\u30D7/\u4EBA\u65E5\uFF09`))};return c(),i.appendChild(_("div",{class:"est-grid"},l,s)),{s:n,k:e,render:c}}function mx(i){i.append(_("div",{class:"doc",html:`<h2>7-3 \u898B\u7A4D\u3082\u308A\u8A08\u7B97\u30C4\u30FC\u30EB</h2>
<p>\u88C5\u7F6E\u306E\u4ED5\u69D8\u3092\u5165\u308C\u308B\u3068\u3001\u5DE5\u6570\u3068\u91D1\u984D\u306E<b>\u76EE\u5B89</b>\u3092\u8A08\u7B97\u3057\u307E\u3059\u3002\u30E1\u30FC\u30AB\u30FC\u306E\u898B\u7A4D\u3068\u4E26\u3079\u3066\u3001<b>\u3069\u306E\u9805\u76EE\u304C\u5927\u304D\u304F\u9055\u3046\u304B</b>\u3092\u898B\u308B\u306E\u304C\u4F7F\u3044\u65B9\u306E\u30B3\u30C4\u3067\u3059\u3002</p>
<p class="note">\u26A0 \u4FC2\u6570\u306F\u5B66\u7FD2\u7528\u306E\u76EE\u5B89\u3067\u3059\u3002\u4E0B\u306E\u300C\u4FC2\u6570\u306E\u8A73\u7D30\u300D\u3067\u3001\u81EA\u793E\u306E\u5B9F\u7E3E\u306B\u5408\u308F\u305B\u3066\u8ABF\u6574\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>`}));let t=Hd(i,{io:64,steps:12,act:8,alarm:30,axis:0,hmi:6,comm:1,safety:1,reuse:0,analysis:0,siteDays:4,sitePeople:1}),e=_("details",{class:"coef"},_("summary",{},"\u4FC2\u6570\u306E\u8A73\u7D30\uFF08\u793E\u5185\u5B9F\u7E3E\u306B\u5408\u308F\u305B\u3066\u8ABF\u6574\uFF09")),n=_("table",{class:"tbl"}),s={designPerIo:"\u8A2D\u8A08\uFF1AI/O 1\u70B9\u3042\u305F\u308A",perStep:"\u5DE5\u7A0B1\u3064\u3042\u305F\u308A",perAct:"\u30A2\u30AF\u30C1\u30E5\u30A8\u30FC\u30BF1\u3064\u3042\u305F\u308A",perAlarm:"\u30A2\u30E9\u30FC\u30E01\u3064\u3042\u305F\u308A",perAxis:"\u30B5\u30FC\u30DC1\u8EF8\u3042\u305F\u308A",perHmi:"HMI 1\u753B\u9762\u3042\u305F\u308A",perComm:"\u901A\u4FE11\u7CFB\u7D71\u3042\u305F\u308A",debugRatio:"\u30C7\u30D0\u30C3\u30B0\u6BD4\u7387\uFF08\u88FD\u4F5C\u306E\u4F55\u500D\uFF09",mgmtRatio:"\u7BA1\u7406\u8CBB\u6BD4\u7387",expense:"\u73FE\u5730\u7D4C\u8CBB\uFF08\u5186/\u4EBA\u65E5\uFF09"};for(let[r,o]of Object.entries(s)){let a=_("input",{type:"number",value:t.k[r],step:.05,class:"num-in"});a.oninput=()=>{t.k[r]=+a.value||0,t.render()},n.appendChild(_("tr",{},_("td",{},o),_("td",{},a),_("td",{},r.includes("Ratio")?"":r==="expense"?"\u5186":"\u4EBA\u65E5")))}e.appendChild(n),i.appendChild(e),i.appendChild(nl("7-3","#/estimate/7-4"))}function gx(i){i.append(_("div",{class:"doc",html:`<h2>7-4 \u6F14\u7FD2\uFF1A\u3053\u306E\u898B\u7A4D\u306F\u59A5\u5F53\uFF1F</h2>
<p>3\u3064\u306E\u30E1\u30FC\u30AB\u30FC\u898B\u7A4D\u306B\u3064\u3044\u3066\u3001\u300C\u5B89\u3059\u304E\u308B\uFF0F\u59A5\u5F53\u306A\u7BC4\u56F2\uFF0F\u9AD8\u3059\u304E\u308B\uFF08\u8981\u78BA\u8A8D\uFF09\u300D\u3092\u5224\u65AD\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u8A08\u7B97\u30C4\u30FC\u30EB\u306B\u4ED5\u69D8\u3092\u8AAD\u307F\u8FBC\u3093\u3067\u6BD4\u8F03\u3067\u304D\u307E\u3059\u3002</p>`}));let t=zd.map(()=>!1);for(let[e,n]of zd.entries()){let s=n.quote.reduce((a,[,l])=>a+l,0),r=_("div",{class:"case"},_("h3",{},n.title),_("div",{class:"case-grid"},_("table",{class:"tbl"},_("tr",{},_("th",{colspan:2},"\u4ED5\u69D8")),...[["I/O\u70B9\u6570",n.spec.io+"\u70B9"],["\u5DE5\u7A0B\u6570",n.spec.steps],["\u30A2\u30AF\u30C1\u30E5\u30A8\u30FC\u30BF",n.spec.act],["\u30A2\u30E9\u30FC\u30E0",n.spec.alarm],["\u30B5\u30FC\u30DC\u8EF8",n.spec.axis],["HMI\u753B\u9762",n.spec.hmi],["\u901A\u4FE1",n.spec.comm+"\u7CFB\u7D71"],["\u5B89\u5168\u56DE\u8DEF",["\u306A\u3057","\u5B89\u5168\u30EA\u30EC\u30FC","\u5B89\u5168PLC"][n.spec.safety]],["\u65E2\u8A2D\u89E3\u6790",n.spec.analysis?n.spec.analysis+"\u4EBA\u65E5\u76F8\u5F53":"\u2014"],["\u73FE\u5730",`${n.spec.siteDays}\u65E5\xD7${n.spec.sitePeople}\u540D`]].map(([a,l])=>_("tr",{},_("td",{},a),_("td",{},String(l))))),_("table",{class:"tbl"},_("tr",{},_("th",{colspan:2},"\u30E1\u30FC\u30AB\u30FC\u898B\u7A4D")),...n.quote.map(([a,l])=>_("tr",{},_("td",{},a),_("td",{class:"num"},Is(l)))),_("tr",{class:"sum"},_("td",{},"\u5408\u8A08"),_("td",{class:"num"},Is(s)))))),o=_("div",{});r.appendChild(_("button",{class:"btn small",onclick:()=>{o.innerHTML="",Hd(o,n.spec)}},"\u{1F9EE} \u8A08\u7B97\u30C4\u30FC\u30EB\u3067\u6BD4\u8F03\u3059\u308B")),r.appendChild(o),r.appendChild(zs([{q:"\u3053\u306E\u898B\u7A4D\u306E\u5224\u65AD\u306F\uFF1F",opts:["\u5B89\u3059\u304E\u308B\uFF08\u7BC4\u56F2\u306E\u629C\u3051\u30FB\u5F8C\u304B\u3089\u306E\u8FFD\u52A0\u306B\u6CE8\u610F\uFF09","\u59A5\u5F53\u306A\u7BC4\u56F2","\u9AD8\u3059\u304E\u308B\uFF08\u5185\u8A33\u3068\u524D\u63D0\u3092\u78BA\u8A8D\uFF09"],a:n.answer,exp:n.exp}],()=>{t[e]=!0,t.every(Boolean)&&i.appendChild(nl("7-4","#/"))})),i.appendChild(r)}}var Nr=[{ch:1,title:"\u5236\u5FA1\u76E4\u306E\u4E2D\u8EAB\u3068\u30C8\u30E9\u30D6\u30EB",sub:"\u96FB\u6E90\u30FBPLC\u30FB\u30EA\u30EC\u30FC\u30FB\u30A4\u30F3\u30D0\u30FC\u30BF\u30FB\u30BB\u30F3\u30B5\u20263D\u306E\u5236\u5FA1\u76E4\u3068\u88C5\u7F6E\u3067\u3001\u6A5F\u5668\u306E\u5F79\u5272\u3068\u30C6\u30B9\u30BF\u30FC\u306E\u4F7F\u3044\u65B9\u3001\u3088\u304F\u3042\u308B\u6545\u969C\u3092\u5B66\u3076",icon:"\u{1F5C4}\uFE0F",lessons:si.map(i=>[i.id,i.title]),link:i=>"#/ch1/"+i},{ch:2,title:"PLC\u3068\u306E\u63A5\u7D9A\u3068\u30D7\u30ED\u30B0\u30E9\u30E0\u66F8\u8FBC",sub:"USB/Ethernet\u63A5\u7D9A\u3001\u5909\u63DB\u3001PLC\u66F8\u8FBC\u3001RUN/STOP\u3001\u7167\u5408\u3068\u8AAD\u51FA",icon:"\u{1F50C}"},{ch:3,title:"\u30E2\u30CB\u30BF\u306E\u898B\u65B9",sub:"\u56DE\u8DEF\u30E2\u30CB\u30BF\u3001\u30BF\u30A4\u30DE\u306E\u73FE\u5728\u5024\u3001\u30C7\u30D0\u30A4\u30B9\u4E00\u62EC\u30E2\u30CB\u30BF\u3001\u73FE\u5728\u5024\u5909\u66F4",icon:"\u{1F441}\uFE0F"},{ch:4,title:"\u57FA\u672C\u30E9\u30C0\u30FC\u306E\u7D44\u307F\u65B9",sub:"a/b\u63A5\u70B9\u3001\u81EA\u5DF1\u4FDD\u6301\u3001\u30A4\u30F3\u30BF\u30FC\u30ED\u30C3\u30AF\u3001\u30BF\u30A4\u30DE\u3001\u30AB\u30A6\u30F3\u30BF\u3001SET/RST\u30FB\u30C7\u30FC\u30BF",icon:"\u{1FA9C}"},{ch:5,title:"\u30C7\u30D0\u30C3\u30B0\u3068\u8A2D\u5099\u30C8\u30E9\u30D6\u30EB\u5BFE\u5FDC",sub:"\u30E2\u30CB\u30BF\u3067\u539F\u56E0\u3092\u8FFD\u3046\u3001\u30CF\u30FC\u30C9\u3068\u30BD\u30D5\u30C8\u306E\u5207\u308A\u5206\u3051\u3001\u30D0\u30B0\u4FEE\u6B63\u3001\u30C7\u30D0\u30A4\u30B9\u691C\u7D22",icon:"\u{1F50D}"},{ch:6,title:"\u5B9F\u8DF5\u8AB2\u984C",sub:"\u6A21\u64EC\u88C5\u7F6E\u306E\u81EA\u52D5\u904B\u8EE2\u30B5\u30A4\u30AF\u30EB\u3068\u7570\u5E38\u51E6\u7406\u3092\u30BC\u30ED\u304B\u3089\u4F5C\u308B",icon:"\u{1F3ED}"},{ch:7,title:"\u30BD\u30D5\u30C8\u8CBB\u7528\u306E\u898B\u7A4D\u3082\u308A",sub:"\u898F\u6A21\u306E\u898B\u65B9\u3001\u898B\u7A4D\u306E\u5185\u8A33\u3068\u76F8\u5834\u89B3\u3001\u8A08\u7B97\u30C4\u30FC\u30EB\u3001\u30E1\u30FC\u30AB\u30FC\u898B\u7A4D\u306E\u59A5\u5F53\u6027\u30C1\u30A7\u30C3\u30AF",icon:"\u{1F4B4}",lessons:[["7-1","\u898F\u6A21\u306E\u898B\u65B9"],["7-2","\u898B\u7A4D\u306E\u5185\u8A33\u3068\u76F8\u5834\u89B3"],["7-3","\u898B\u7A4D\u3082\u308A\u8A08\u7B97\u30C4\u30FC\u30EB"],["7-4","\u6F14\u7FD2\uFF1A\u3053\u306E\u898B\u7A4D\u306F\u59A5\u5F53\uFF1F"]],link:i=>"#/estimate/"+i}];for(let i of Nr)i.lessons||(i.lessons=Zi.filter(t=>t.ch===i.ch).map(t=>[t.id,t.title]),i.link=t=>"#/lesson/"+t);var Yi=document.getElementById("app"),Ai=null;function _x(){return _("header",{class:"top"},_("a",{href:"#/",class:"brand"},_("span",{class:"logo"},"\u2699")," PLC\u30C8\u30EC\u30FC\u30CB\u30F3\u30B0\u30FB\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FC"),_("nav",{},_("a",{href:"#/"},"\u30AB\u30EA\u30AD\u30E5\u30E9\u30E0"),_("a",{href:"#/ch1/1-1"},"3D\u5236\u5FA1\u76E4"),_("a",{href:"#/editor"},"\u30E9\u30C0\u30FC\u30A8\u30C7\u30A3\u30BF\uFF08\u81EA\u7531\u6F14\u7FD2\uFF09"),_("a",{href:"#/estimate/7-3"},"\u898B\u7A4D\u30C4\u30FC\u30EB")))}function xx(){let i=en.get(),t=Nr.flatMap(o=>o.lessons.map(([a])=>a)),e=t.filter(o=>i[o]).length,n=t.find(o=>!i[o]),s=n&&Nr.find(o=>o.lessons.some(([a])=>a===n));return _("div",{class:"home"},_("section",{class:"hero"},_("div",{},_("h1",{},"PLC\u3092\u300C\u73FE\u5834\u3067\u4F7F\u3048\u308B\u300D\u3088\u3046\u306B\u306A\u308B"),_("p",{},"\u5236\u5FA1\u76E4\u306E\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2\u304B\u3089\u3001PLC\u3068\u306E\u63A5\u7D9A\u30FB\u66F8\u8FBC\u30FB\u30E2\u30CB\u30BF\u3001\u30E9\u30C0\u30FC\u306E\u7D44\u307F\u65B9\u3001\u30C8\u30E9\u30D6\u30EB\u5BFE\u5FDC\u3001\u305D\u3057\u3066\u30BD\u30D5\u30C8\u8CBB\u7528\u306E\u898B\u7A4D\u3082\u308A\u307E\u3067\u3002\u751F\u7523\u6280\u8853\u8005\u306E\u305F\u3081\u306E\u6BB5\u968E\u7684\u306A\u30C8\u30EC\u30FC\u30CB\u30F3\u30B0\u3067\u3059\u3002"),_("div",{class:"hero-btns"},n?_("a",{class:"btn primary big",href:s.link(n)},e?`\u7D9A\u304D\u304B\u3089\uFF08${n}\uFF09`:"\u7B2C1\u7AE0\u304B\u3089\u306F\u3058\u3081\u308B"):_("span",{class:"badge ok"},"\u5168\u30EC\u30C3\u30B9\u30F3\u4FEE\u4E86\uFF01"),_("a",{class:"btn big",href:"#/editor"},"\u30E9\u30C0\u30FC\u30A8\u30C7\u30A3\u30BF\u3092\u958B\u304F"))),_("div",{class:"progress-ring"},_("div",{class:"pr-num"},`${e}/${t.length}`),_("div",{},"\u30EC\u30C3\u30B9\u30F3\u4FEE\u4E86"),_("div",{class:"pr-bar"},_("div",{style:{width:e/t.length*100+"%"}})))),_("section",{class:"chapters"},...Nr.map(o=>{let a=o.lessons.filter(([l])=>i[l]).length;return _("div",{class:"ch-card"+(a===o.lessons.length?" complete":"")},_("div",{class:"ch-head"},_("span",{class:"ch-icon"},o.icon),_("div",{},_("div",{class:"ch-no"},`\u7B2C${o.ch}\u7AE0`),_("div",{class:"ch-title"},o.title)),_("span",{class:"ch-count"},`${a}/${o.lessons.length}`)),_("p",{class:"ch-sub"},o.sub),_("ul",{class:"ch-lessons"},...o.lessons.map(([l,c])=>_("li",{class:i[l]?"done":""},_("a",{href:o.link(l)},_("span",{class:"lid"},l),c)))))})),_("section",{class:"howto"},_("h2",{},"\u3053\u306E\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FC\u306B\u3064\u3044\u3066"),_("ul",{},_("li",{},"\u5B66\u7FD2\u306E\u9032\u307F\u5177\u5408\u306F\u3053\u306EPC\uFF08\u30D6\u30E9\u30A6\u30B6\uFF09\u306B\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002"),_("li",{},"\u30E9\u30C0\u30FC\u30A8\u30C7\u30A3\u30BF\u306FGX Works\u306B\u8FD1\u3044\u30AD\u30FC\u64CD\u4F5C\uFF08F5 a\u63A5\u70B9 / F6 b\u63A5\u70B9 / F7 \u30B3\u30A4\u30EB / F4 \u5909\u63DB / F3 \u30E2\u30CB\u30BF\uFF09\u3067\u64CD\u4F5C\u3067\u304D\u307E\u3059\u3002\u30C7\u30D0\u30A4\u30B9\u8868\u8A18\u306F\u4E09\u83F1\u7CFB\uFF08X/Y\u306F16\u9032\uFF09\u3067\u3059\u3002"),_("li",{},"\u6A21\u64EC\u88C5\u7F6E\u30FB\u5236\u5FA1\u76E4\u306F\u30C8\u30EC\u30FC\u30CB\u30F3\u30B0\u7528\u306E\u67B6\u7A7A\u306E\u8A2D\u5099\u3067\u3059\u3002\u5B9F\u969B\u306E\u6A5F\u5668\u306E\u4ED5\u69D8\u30FB\u624B\u9806\u306F\u3001\u5404\u30E1\u30FC\u30AB\u30FC\u306E\u53D6\u6271\u8AAC\u660E\u66F8\u3068\u793E\u5185\u30EB\u30FC\u30EB\u306B\u5F93\u3063\u3066\u304F\u3060\u3055\u3044\u3002"),_("li",{},_("a",{href:"#",onclick:async o=>{o.preventDefault(),await yn("\u9032\u6357\u30EA\u30BB\u30C3\u30C8","\u5B66\u7FD2\u306E\u9032\u6357\u3092\u3059\u3079\u3066\u6D88\u53BB\u3057\u307E\u3059\u304B\uFF1F")===0&&(en.clear(),il())}},"\u5B66\u7FD2\u9032\u6357\u3092\u30EA\u30BB\u30C3\u30C8")))))}function vx(i){let t=Zi.find(h=>h.id===i);if(!t)return null;let e=_("div",{class:"page-editor"});Yi.appendChild(e);let n=new Bs(e,{saveKey:"lesson."+i});if(t.setup&&t.setup(n),t.spec||t.machineTest){try{let u=JSON.parse(localStorage.getItem("plctrain.lesson."+i+".work")||"null");u&&t.id!=="5-5"&&n.loadProgram(u)}catch{}let h=setInterval(()=>{if(n.destroyed)return clearInterval(h);try{localStorage.setItem("plctrain.lesson."+i+".work",JSON.stringify(n.prog)),localStorage.setItem("plctrain.lesson."+i,JSON.stringify(n.prog))}catch{}},2e3)}n.events.clear();let s=Zi.indexOf(t),r=Zi[s+1],o=Nr.find(h=>h.ch===t.ch),a=t.spec||t.machineTest?()=>t.machineTest?t.machineTest(n.prog):Ph(t,n.prog):null,l=Yr(n.lessonPane,t,n,{runTest:a,chapterTitle:`\u7B2C${t.ch}\u7AE0 ${o.title}`,next:()=>{location.hash=r?"#/lesson/"+r.id:"#/estimate/7-1"}}),c=_("div",{class:"ls-nav"},s>0?_("a",{href:"#/lesson/"+Zi[s-1].id},"\u25C0 \u524D"):_("a",{href:"#/ch1/1-13"},"\u25C0 \u7B2C1\u7AE0"),_("a",{href:"#/"},"\u30AB\u30EA\u30AD\u30E5\u30E9\u30E0"),_("a",{href:"#",onclick:h=>{h.preventDefault();try{localStorage.removeItem("plctrain.lesson."+i+".work")}catch{}il()}},"\u21BA \u3084\u308A\u76F4\u3059"),r?_("a",{href:"#/lesson/"+r.id},"\u6B21 \u25B6"):_("a",{href:"#/estimate/7-1"},"\u7B2C7\u7AE0 \u25B6"));return n.lessonPane.prepend(c),{destroy(){l.stop(),n.destroy(),e.remove()}}}function yx(){let i=_("div",{class:"page-editor"});Yi.appendChild(i);let t=new Bs(i,{saveKey:"editor.free"}),e=t.online;return e.cable.usb=!0,e.conn.tested=!0,e.switchPos="RUN",t.lessonPane.classList.remove("hidden"),t.lessonPane.append(_("div",{class:"ls-head"},_("div",{class:"ls-title"},"\u81EA\u7531\u6F14\u7FD2\u30E2\u30FC\u30C9")),_("div",{class:"ls-body",html:`<p>\u81EA\u7531\u306B\u30E9\u30C0\u30FC\u3092\u4F5C\u3063\u3066\u3001\u6A21\u64EC\u88C5\u7F6E\u3092\u52D5\u304B\u3057\u3066\u307F\u307E\u3057\u3087\u3046\u3002</p>
<ol><li>\u30E9\u30C0\u30FC\u3092\u5165\u529B\uFF08F5/F6/F7\u2026\uFF09</li><li><kbd>F4</kbd> \u5909\u63DB</li><li>\u30AA\u30F3\u30E9\u30A4\u30F3 \u2192 PLC\u66F8\u8FBC</li><li><kbd>F3</kbd> \u30E2\u30CB\u30BF</li></ol>
<p>\u53F3\u306E\u300C\u8B1B\u5E2B\u30E2\u30FC\u30C9\u300D\u304B\u3089\u6545\u969C\u3092\u4ED5\u8FBC\u3093\u3067\u3001\u30C8\u30E9\u30D6\u30EB\u5BFE\u5FDC\u306E\u7DF4\u7FD2\u3082\u3067\u304D\u307E\u3059\u3002</p>
<h4>\u5165\u51FA\u529B\u5272\u4ED8</h4>
<table class="tbl io-tbl"><tr><td>X0</td><td>\u904B\u8EE2PB</td><td>Y20</td><td>\u30B3\u30F3\u30D9\u30A2</td></tr><tr><td>X1</td><td>\u505C\u6B62PB(b)</td><td>Y21</td><td>\u30B7\u30EA\u30F3\u30C0\u524D\u9032</td></tr>
<tr><td>X2</td><td>\u975E\u5E38\u505C\u6B62(b)</td><td>Y22</td><td>\u904B\u8EE2\u706F</td></tr><tr><td>X3</td><td>\u5230\u7740\u30BB\u30F3\u30B5</td><td>Y23</td><td>\u7570\u5E38\u706F</td></tr><tr><td>X4</td><td>\u524D\u9032\u7AEF</td><td>Y24</td><td>\u30DD\u30F3\u30D7</td></tr>
<tr><td>X5</td><td>\u5F8C\u9000\u7AEF</td><td>Y25</td><td>\u30D6\u30B6\u30FC</td></tr><tr><td>X6</td><td>INV\u7570\u5E38</td><td></td><td></td></tr><tr><td>X7</td><td>\u30DD\u30F3\u30D7\u904E\u8CA0\u8377</td><td></td><td></td></tr>
<tr><td>X8</td><td>\u81EA\u52D5/\u624B\u52D5</td><td></td><td></td></tr><tr><td>X9</td><td>\u30EA\u30BB\u30C3\u30C8PB</td><td></td><td></td></tr><tr><td>XA</td><td>\u6295\u5165\u30BB\u30F3\u30B5</td><td></td><td></td></tr></table>
<p class="note">\u63A5\u7D9A\u5148\u306FUSB\u3067\u8A2D\u5B9A\u6E08\u307F\u3001PLC\u306FRUN\u72B6\u614B\u304B\u3089\u59CB\u307E\u308A\u307E\u3059\u3002</p>`})),{destroy(){t.destroy(),i.remove()}}}function il(){Ai&&(Ai.destroy(),Ai=null),document.querySelectorAll(".win, .modal-bg, .in-box").forEach(e=>e.remove()),Yi.innerHTML="";let t=(location.hash||"#/").slice(2).split("/");if(document.body.className="",Yi.appendChild(_x()),t[0]==="ch1"){document.body.className="full";let e=_("div",{class:"page-full"});Yi.appendChild(e),Ai=kd(e,t[1],n=>{location.hash=n})}else if(t[0]==="lesson")document.body.className="full",Ai=vx(t[1]),Ai||(location.hash="#/");else if(t[0]==="editor")document.body.className="full",Ai=yx();else if(t[0]==="estimate"){let e=_("div",{class:"page-doc"});Yi.appendChild(e),Ai=Gd(e,t[1])}else Yi.appendChild(xx());window.scrollTo(0,0)}window.addEventListener("hashchange",il);il();window.addEventListener("error",i=>Nt("\u30A8\u30E9\u30FC: "+i.message,"err"));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
