const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index.esm-4R66HZq0.js","./index.esm-BVYQobgB.js","./index.esm-DkDGyOip.js","./index.esm-BFLE-8S7.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();const Et=8,J={title:"SCHOOL METRICS",subtitle:"철저한 내신관리 시스템",footer:"for 해연중 학생들",creator:"2210 박민호"},ln="modulepreload",cn=function(e,t){return new URL(e,t).href},bt={},E=function(t,n,r){let a=Promise.resolve();if(n&&n.length>0){let i=function(b){return Promise.all(b.map(m=>Promise.resolve(m).then(l=>({status:"fulfilled",value:l}),l=>({status:"rejected",reason:l}))))};const o=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),f=(u==null?void 0:u.nonce)||(u==null?void 0:u.getAttribute("nonce"));a=i(n.map(b=>{if(b=cn(b,r),b in bt)return;bt[b]=!0;const m=b.endsWith(".css"),l=m?'[rel="stylesheet"]':"";if(!!r)for(let y=o.length-1;y>=0;y--){const C=o[y];if(C.href===b&&(!m||C.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${b}"]${l}`))return;const c=document.createElement("link");if(c.rel=m?"stylesheet":ln,m||(c.as="script"),c.crossOrigin="",c.href=b,f&&c.setAttribute("nonce",f),document.head.appendChild(c),m)return new Promise((y,C)=>{c.addEventListener("load",y),c.addEventListener("error",()=>C(new Error(`Unable to preload CSS for ${b}`)))})}))}function s(i){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=i,window.dispatchEvent(o),!o.defaultPrevented)throw i}return a.then(i=>{for(const o of i||[])o.status==="rejected"&&s(o.reason);return t().catch(s)})},we={apiKey:"AIzaSyB7YJBfYa9zGnUvLD4DFgR5KLiNKuluHJM",authDomain:"school-metrics-fdee3.firebaseapp.com",projectId:"school-metrics-fdee3",storageBucket:"school-metrics-fdee3.firebasestorage.app",messagingSenderId:"378255554733",appId:"1:378255554733:web:01b06dca5b5307860eae24",measurementId:"G-0BL416S3QD"},ke="alyssabell729@gmail.com",un=[ke,"20251413@haeyeon.ms.kr"];function x(){return!!(we.apiKey&&we.projectId&&we.appId)}function Le(e){return String(e||"").trim().toLowerCase()===ke.toLowerCase()}function et(e){const t=String(e||"").trim().toLowerCase();return un.some(n=>n.toLowerCase()===t)}let ge=null,_e=null,he=null,Ie=null;async function At(){return x()?ge||(Ie||(Ie=(async()=>{const{initializeApp:e,getApps:t}=await E(async()=>{const{initializeApp:n,getApps:r}=await import("./index.esm-4R66HZq0.js");return{initializeApp:n,getApps:r}},__vite__mapDeps([0,1]),import.meta.url);return ge=t().length?t()[0]:e(we),ge})().catch(e=>(console.warn("[firebase] app init failed",e),Ie=null,ge=null,null))),Ie):null}async function T(){if(!x())return null;if(await le(),_e)return _e;const e=await At();if(!e)return null;const{getFirestore:t}=await E(async()=>{const{getFirestore:n}=await import("./index.esm-DkDGyOip.js");return{getFirestore:n}},__vite__mapDeps([2,1]),import.meta.url);return _e=t(e),_e}async function le(){if(!x())return null;if(he)return he;const e=await At();if(!e)return null;const{getAuth:t,setPersistence:n,browserLocalPersistence:r}=await E(async()=>{const{getAuth:a,setPersistence:s,browserLocalPersistence:i}=await import("./index.esm-BFLE-8S7.js");return{getAuth:a,setPersistence:s,browserLocalPersistence:i}},__vite__mapDeps([3,1]),import.meta.url);he=t(e);try{await n(he,r)}catch(a){console.warn("[firebase] auth persistence",a)}return he}function Te(e){const t=(e==null?void 0:e.code)||"";return{"auth/email-already-in-use":"???? ???? ??????? ????????.","auth/invalid-email":"???????????????? ??????.","auth/weak-password":"???????6???????????????","auth/user-not-found":"????? ???? ??????? ??? ??????????.","auth/wrong-password":"?????? ????????.","auth/invalid-credential":"???????? ?????? ?????? ??????.","auth/too-many-requests":"???? ??? ?????. ??? ????? ????????","auth/network-request-failed":"?????? ???????? ?????????????","auth/operation-not-allowed":"Firebase??? ?????????? ????? ?? ?????","auth/missing-email":"?????? ????????","auth/requires-recent-login":"??????? ?????????? ????????????????"}[t]||(e==null?void 0:e.message)||"??????????????."}async function dn(e,t){const n=await le();if(!n)throw new Error("Firebase? ??????? ????????");const{createUserWithEmailAndPassword:r,sendEmailVerification:a}=await E(async()=>{const{createUserWithEmailAndPassword:s,sendEmailVerification:i}=await import("./index.esm-BFLE-8S7.js");return{createUserWithEmailAndPassword:s,sendEmailVerification:i}},__vite__mapDeps([3,1]),import.meta.url);try{const s=await r(n,e,t);try{await a(s.user)}catch(i){console.warn("[firebase] verification mail",i)}return s.user}catch(s){throw s.friendlyMessage=Te(s),s}}async function fn(e,t){const n=await le();if(!n)throw new Error("Firebase? ??????? ????????");const{signInWithEmailAndPassword:r}=await E(async()=>{const{signInWithEmailAndPassword:a}=await import("./index.esm-BFLE-8S7.js");return{signInWithEmailAndPassword:a}},__vite__mapDeps([3,1]),import.meta.url);try{return(await r(n,e,t)).user}catch(a){throw a.friendlyMessage=Te(a),a}}async function ae(){const e=await le();if(!e)return;const{signOut:t}=await E(async()=>{const{signOut:n}=await import("./index.esm-BFLE-8S7.js");return{signOut:n}},__vite__mapDeps([3,1]),import.meta.url);await t(e)}async function mn(e){const t=await le();if(!(t!=null&&t.currentUser)){const i=new Error("????? ????????");throw i.friendlyMessage="????? ????????",i}const{EmailAuthProvider:n,reauthenticateWithCredential:r,deleteUser:a}=await E(async()=>{const{EmailAuthProvider:i,reauthenticateWithCredential:o,deleteUser:u}=await import("./index.esm-BFLE-8S7.js");return{EmailAuthProvider:i,reauthenticateWithCredential:o,deleteUser:u}},__vite__mapDeps([3,1]),import.meta.url),s=t.currentUser;try{const i=n.credential(s.email,e);await r(s,i),await a(s)}catch(i){throw i.friendlyMessage=Te(i),i}}async function pn(e,t){const n=await le();if(!(n!=null&&n.currentUser)){const o=new Error("????? ????????");throw o.friendlyMessage="????? ????????",o}const{EmailAuthProvider:r,reauthenticateWithCredential:a,updatePassword:s}=await E(async()=>{const{EmailAuthProvider:o,reauthenticateWithCredential:u,updatePassword:f}=await import("./index.esm-BFLE-8S7.js");return{EmailAuthProvider:o,reauthenticateWithCredential:u,updatePassword:f}},__vite__mapDeps([3,1]),import.meta.url),i=n.currentUser;try{const o=r.credential(i.email,e);await a(i,o),await s(i,t)}catch(o){throw o.friendlyMessage=Te(o),o}}async function De(){const e=await le();if(!e)return null;if(e.currentUser)return e.currentUser;const{onAuthStateChanged:t}=await E(async()=>{const{onAuthStateChanged:n}=await import("./index.esm-BFLE-8S7.js");return{onAuthStateChanged:n}},__vite__mapDeps([3,1]),import.meta.url);return new Promise(n=>{const r=t(e,a=>{r(),n(a||null)})})}async function bn(){const e=await De();return e?(await e.reload(),e):null}async function gn(){const e=await De();if(!e)throw new Error("????? ??????? ??????.");const{sendEmailVerification:t}=await E(async()=>{const{sendEmailVerification:n}=await import("./index.esm-BFLE-8S7.js");return{sendEmailVerification:n}},__vite__mapDeps([3,1]),import.meta.url);await t(e)}async function hn(e){const t=await De();if(!t)return;const{updateProfile:n}=await E(async()=>{const{updateProfile:r}=await import("./index.esm-BFLE-8S7.js");return{updateProfile:r}},__vite__mapDeps([3,1]),import.meta.url);await n(t,e)}async function _t(e,t){if(!e)return!1;const n=await T();if(!n)return!1;const{doc:r,setDoc:a,serverTimestamp:s}=await E(async()=>{const{doc:o,setDoc:u,serverTimestamp:f}=await import("./index.esm-DkDGyOip.js");return{doc:o,setDoc:u,serverTimestamp:f}},__vite__mapDeps([2,1]),import.meta.url),i={...t};return Object.keys(i).forEach(o=>{i[o]===void 0&&delete i[o]}),await a(r(n,"userProfiles",e),{...i,updatedAt:s()},{merge:!0}),!0}async function wn(e){if(!e)return null;const t=await T();if(!t)return null;const{doc:n,getDoc:r}=await E(async()=>{const{doc:i,getDoc:o}=await import("./index.esm-DkDGyOip.js");return{doc:i,getDoc:o}},__vite__mapDeps([2,1]),import.meta.url),a=await r(n(t,"userProfiles",e));if(!a.exists())return null;const s=a.data();return delete s.updatedAt,s}async function yn(){const e=await T();if(!e)return[];const{collection:t,getDocs:n}=await E(async()=>{const{collection:a,getDocs:s}=await import("./index.esm-DkDGyOip.js");return{collection:a,getDocs:s}},__vite__mapDeps([2,1]),import.meta.url);return(await n(t(e,"userProfiles"))).docs.map(a=>({id:a.id,uid:a.id,...a.data()}))}async function It(e){if(!e)return!1;const t=await T();if(!t)return!1;const{doc:n,deleteDoc:r}=await E(async()=>{const{doc:a,deleteDoc:s}=await import("./index.esm-DkDGyOip.js");return{doc:a,deleteDoc:s}},__vite__mapDeps([2,1]),import.meta.url);return await r(n(t,"userProfiles",e)),!0}async function kn(e){const t=String(e||"").trim().toLowerCase();if(!t)return!1;const n=await T();if(!n)return!1;const{doc:r,setDoc:a,serverTimestamp:s}=await E(async()=>{const{doc:i,setDoc:o,serverTimestamp:u}=await import("./index.esm-DkDGyOip.js");return{doc:i,setDoc:o,serverTimestamp:u}},__vite__mapDeps([2,1]),import.meta.url);return await a(r(n,"blockedAccounts",t),{account:t,blockedAt:s()}),!0}async function vn(e){const t=String(e||"").trim().toLowerCase();if(!t)return!1;const n=await T();if(!n)return!1;const{doc:r,deleteDoc:a}=await E(async()=>{const{doc:s,deleteDoc:i}=await import("./index.esm-DkDGyOip.js");return{doc:s,deleteDoc:i}},__vite__mapDeps([2,1]),import.meta.url);return await a(r(n,"blockedAccounts",t)),!0}async function Sn(){const e=await T();if(!e)return[];const{collection:t,getDocs:n}=await E(async()=>{const{collection:a,getDocs:s}=await import("./index.esm-DkDGyOip.js");return{collection:a,getDocs:s}},__vite__mapDeps([2,1]),import.meta.url);return(await n(t(e,"blockedAccounts"))).docs.map(a=>{const s=a.data()||{};return{id:a.id,account:String(s.account||a.id||"").toLowerCase()}}).filter(a=>a.account).sort((a,s)=>a.account.localeCompare(s.account))}async function Nt(e){const t=String(e||"").trim().toLowerCase();if(!t)return!1;const n=await T();if(!n)return!1;const{doc:r,getDoc:a}=await E(async()=>{const{doc:s,getDoc:i}=await import("./index.esm-DkDGyOip.js");return{doc:s,getDoc:i}},__vite__mapDeps([2,1]),import.meta.url);try{return(await a(r(n,"blockedAccounts",t))).exists()}catch(s){return console.warn("[firebase] blocked check",s),!1}}function qe(e){return String(e||"").trim().toLowerCase()}async function Ln(e){const t=qe(e);if(!t)return null;const n=await T();if(!n)return null;const{doc:r,getDoc:a}=await E(async()=>{const{doc:s,getDoc:i}=await import("./index.esm-DkDGyOip.js");return{doc:s,getDoc:i}},__vite__mapDeps([2,1]),import.meta.url);try{const s=await a(r(n,"activeSessions",t));return s.exists()?s.data():null}catch(s){return console.warn("[firebase] get active session",s),null}}async function ze(e,t,n=null){const r=qe(e);if(!r||!t)return{ok:!1,error:"??? ???? ??????."};const a=await T();if(!a)return{ok:!1,error:"Firebase? ??????? ????????"};const{doc:s,setDoc:i,serverTimestamp:o}=await E(async()=>{const{doc:u,setDoc:f,serverTimestamp:b}=await import("./index.esm-DkDGyOip.js");return{doc:u,setDoc:f,serverTimestamp:b}},__vite__mapDeps([2,1]),import.meta.url);return await i(s(a,"activeSessions",r),{account:r,deviceId:t,uid:n||null,updatedAt:o()}),{ok:!0}}async function $n(e,t){var o;const n=qe(e);if(!n||!t)return!1;const r=await T();if(!r)return!1;const{doc:a,getDoc:s,deleteDoc:i}=await E(async()=>{const{doc:u,getDoc:f,deleteDoc:b}=await import("./index.esm-DkDGyOip.js");return{doc:u,getDoc:f,deleteDoc:b}},__vite__mapDeps([2,1]),import.meta.url);try{const u=a(r,"activeSessions",n),f=await s(u);return f.exists()?((o=f.data())==null?void 0:o.deviceId)!==t?!1:(await i(u),!0):!0}catch(u){return console.warn("[firebase] release session",u),!1}}async function En(e,t){const n=qe(e);if(!n)return()=>{};const r=await T();if(!r)return()=>{};const{doc:a,onSnapshot:s}=await E(async()=>{const{doc:i,onSnapshot:o}=await import("./index.esm-DkDGyOip.js");return{doc:i,onSnapshot:o}},__vite__mapDeps([2,1]),import.meta.url);return s(a(r,"activeSessions",n),i=>{t(i.exists()?i.data():null)},i=>console.warn("[firebase] watch session",i))}async function An(e){const t=await T();if(!t)return null;const{collection:n,addDoc:r,serverTimestamp:a}=await E(async()=>{const{collection:o,addDoc:u,serverTimestamp:f}=await import("./index.esm-DkDGyOip.js");return{collection:o,addDoc:u,serverTimestamp:f}},__vite__mapDeps([2,1]),import.meta.url),s={...e};return Object.keys(s).forEach(o=>{s[o]===void 0&&delete s[o]}),(await r(n(t,"activityLogs"),{...s,createdAt:a()})).id}async function _n(e=200){const t=await T();if(!t)return[];const{collection:n,query:r,orderBy:a,limit:s,getDocs:i}=await E(async()=>{const{collection:f,query:b,orderBy:m,limit:l,getDocs:h}=await import("./index.esm-DkDGyOip.js");return{collection:f,query:b,orderBy:m,limit:l,getDocs:h}},__vite__mapDeps([2,1]),import.meta.url),o=r(n(t,"activityLogs"),a("at","desc"),s(e));return(await i(o)).docs.map(f=>({id:f.id,...f.data()}))}async function ue(e){const t=await T();if(!t)return 0;const{collection:n,getCountFromServer:r}=await E(async()=>{const{collection:s,getCountFromServer:i}=await import("./index.esm-DkDGyOip.js");return{collection:s,getCountFromServer:i}},__vite__mapDeps([2,1]),import.meta.url),a=await r(n(t,e));return Number(a.data().count)||0}async function In(){const[e,t,n,r,a,s]=await Promise.all([ue("activityLogs"),ue("userProfiles"),ue("blockedAccounts"),ue("adminSettings"),ue("deviceBindings"),ue("activeSessions")]),i=e+t+n+r+a+s,o=e*900+t*450+n*150+r*800+a*200+s*200;return{activityLogs:e,userProfiles:t,blockedAccounts:n,adminSettings:r,deviceBindings:a,activeSessions:s,totalDocs:i,estimateBytes:o}}async function Nn(){const e=await T();if(!e)return 0;const{collection:t,getDocs:n,deleteDoc:r,query:a,limit:s}=await E(async()=>{const{collection:o,getDocs:u,deleteDoc:f,query:b,limit:m}=await import("./index.esm-DkDGyOip.js");return{collection:o,getDocs:u,deleteDoc:f,query:b,limit:m}},__vite__mapDeps([2,1]),import.meta.url);let i=0;for(;;){const o=await n(a(t(e,"activityLogs"),s(100)));if(o.empty||(await Promise.all(o.docs.map(u=>r(u.ref))),i+=o.size,o.size<100))break}return i}async function Mn(e){const t=await T();if(!t)return!1;const{doc:n,setDoc:r,serverTimestamp:a}=await E(async()=>{const{doc:i,setDoc:o,serverTimestamp:u}=await import("./index.esm-DkDGyOip.js");return{doc:i,setDoc:o,serverTimestamp:u}},__vite__mapDeps([2,1]),import.meta.url),s={...e};return Object.keys(s).forEach(i=>{s[i]===void 0&&delete s[i]}),await r(n(t,"adminSettings","global"),{...s,updatedAt:a()}),!0}async function Cn(){const e=await T();if(!e)return null;const{doc:t,getDoc:n}=await E(async()=>{const{doc:s,getDoc:i}=await import("./index.esm-DkDGyOip.js");return{doc:s,getDoc:i}},__vite__mapDeps([2,1]),import.meta.url),r=await n(t(e,"adminSettings","global"));if(!r.exists())return null;const a=r.data();return delete a.updatedAt,a}const gt="schoolMetricsDeviceId";function ce(){let e=localStorage.getItem(gt);return e||(e=`dev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,localStorage.setItem(gt,e)),e}const $e="schoolMetricsUserAccount",xn=new Set(["2024","2025","2026"]),Pn=/^(\d{4})(\d{4})@haeyeon\.ms\.kr$/i,ht=6,Tn=1440*60*1e3,Dn=120*1e3;let ye=null,Me=null,de="",Ce=null;function Mt(e){return String(e||"").trim().toLowerCase().replace(/\uFF20/g,"@").replace(/[\u200B-\u200D\uFEFF]/g,"").replace(/\s+/g,"")}function qn(e){const n=Mt(e).match(Pn);if(!n)return{ok:!1,error:"해연중 계정(예: 20261111@haeyeon.ms.kr) 형식으로 입력하세요."};const r=n[1],a=n[2],s=xe(a);return s.ok?xn.has(r)?{ok:!0,account:`${r}${s.studentId}@haeyeon.ms.kr`,year:r,studentId:s.studentId,grade:s.grade,classNo:s.classNo,number:s.number,isAdminAccount:!1}:{ok:!1,error:"년도는 2024, 2025, 2026만 가능합니다."}:s}function Oe(e){const t=Mt(e);return Le(t)||t===ke.toLowerCase()?{ok:!0,account:ke.toLowerCase(),year:"admin",studentId:"admin",grade:0,classNo:0,number:0,isAdminAccount:!0}:t.includes("@")&&!t.endsWith("@haeyeon.ms.kr")?{ok:!1,error:"해연중 학교 계정(@haeyeon.ms.kr)만 사용할 수 있습니다."}:qn(t)}function xe(e){const t=String(e||"").trim();if(!/^\d{4}$/.test(t))return{ok:!1,error:"학번은 숫자 4자리여야 합니다. (예: 1111)"};const n=t[0],r=t[1],a=Number(t.slice(2));return["1","2","3"].includes(n)?"12345678".includes(r)?!Number.isInteger(a)||a<1||a>35?{ok:!1,error:"번호는 01~35만 가능합니다."}:{ok:!0,studentId:t,grade:Number(n),classNo:Number(r),number:a}:{ok:!1,error:"학번 둘째 자리(반)는 1~8만 가능합니다."}:{ok:!1,error:"학번 첫 자리(학년)는 1·2·3만 가능합니다."}}function Ct(e){const t=String(e||"").trim().replace(/\s+/g," ");return t.length<2?{ok:!1,error:"이름은 2글자 이상 입력하세요."}:t.length>20?{ok:!1,error:"이름은 20글자 이하로 입력하세요."}:{ok:!0,displayName:t}}function ve(e){return String(e||"").length<ht?{ok:!1,error:`비밀번호는 ${ht}자 이상이어야 합니다.`}:{ok:!0}}function tt(e){return localStorage.setItem($e,JSON.stringify(e)),e}function xt(e,t={}){return{account:e.account,year:e.year,studentId:e.studentId,grade:e.grade,classNo:e.classNo,number:e.number,displayName:t.displayName||"",loggedInAt:new Date().toISOString(),viaPassword:!0,...t}}function D(){try{const e=localStorage.getItem($e);if(!e)return null;const t=JSON.parse(e);return t!=null&&t.account&&Oe(t.account).ok?t:null}catch{return null}}function Je(){return!!D()}function pe(){var e;return((e=D())==null?void 0:e.account)||null}function On(){var e;return((e=D())==null?void 0:e.displayName)||""}function Rn(){var e;return((e=D())==null?void 0:e.studentId)||""}function nt(e=D()){if(!e)return"";const t=[];return e.year&&e.year!=="admin"&&t.push(String(e.year)),e.studentId&&e.studentId!=="admin"&&t.push(e.studentId),e.displayName&&t.push(e.displayName),t.join(" · ")||e.account||""}function Un(){var e;return((e=D())==null?void 0:e.year)||""}function be(){if(typeof ye=="function")try{ye()}catch{}ye=null,Me&&(clearInterval(Me),Me=null),de="",Ce=null}function Bn(e){const t=e==null?void 0:e.updatedAt;if(!t)return 0;if(typeof t.toMillis=="function")return t.toMillis();if(typeof t.seconds=="number")return t.seconds*1e3;const n=Date.parse(String(t));return Number.isFinite(n)?n:0}function jn(e,t){if(!(e!=null&&e.deviceId)||e.deviceId===t)return!1;const n=Bn(e);return!(n>0&&Date.now()-n>Tn)}async function Fn(e,t=null){const n=String(e||"").trim().toLowerCase();if(!n||!x()||de===n&&ye)return;be(),de=n,Ce=t||null;const r=ce();ye=await En(n,a=>{(!a||a.deviceId!==r)&&ze(n,r,Ce).catch(()=>{})}),Me=setInterval(()=>{de&&ze(de,r,Ce).catch(()=>{})},Dn)}async function Pt(e,t){const n=ce(),r=await Ln(e);return jn(r,n)?{ok:!1,error:"다른 기기에서 이미 로그인되어 있습니다. 그 기기에서 로그아웃한 뒤 다시 시도하세요."}:(await ze(e,n,t),await Fn(e,t),{ok:!0})}async function Hn(){const e=D(),t=(e==null?void 0:e.account)||de,n=ce();if(be(),t)try{await $n(t,n)}catch(r){console.warn("[auth] release session",r)}localStorage.removeItem($e);try{await ae()}catch{}}async function Vn(e,t,n){if(!x())return{ok:!1,error:"Firebase 설정이 없습니다."};const r=D();if(!(r!=null&&r.account))return{ok:!1,error:"로그인이 필요합니다."};if(!ve(e).ok)return{ok:!1,error:"현재 비밀번호를 확인해 주세요."};const s=ve(t);if(!s.ok)return s;if(String(t)!==String(n||""))return{ok:!1,error:"새 비밀번호 확인이 일치하지 않습니다."};if(String(e)===String(t))return{ok:!1,error:"현재 비밀번호와 다른 비밀번호를 입력하세요."};try{await pn(e,t);try{const{logActivity:i}=await E(async()=>{const{logActivity:o}=await Promise.resolve().then(()=>Ft);return{logActivity:o}},void 0,import.meta.url);await i({type:"password_change",message:"비밀번호 변경",account:r.account,displayName:r.displayName||"",studentId:r.studentId||"",year:r.year||""})}catch(i){console.warn("[auth] password log",i)}return{ok:!0}}catch(i){return{ok:!1,error:i.friendlyMessage||i.message||"비밀번호 변경 실패"}}}async function Wn(e){if(!x())return{ok:!1,error:"Firebase 설정이 없습니다."};const t=D();if(!(t!=null&&t.account))return{ok:!1,error:"로그인이 필요합니다."};if(t.isAdminAccount||Le(t.account))return{ok:!1,error:"이 계정은 탈퇴할 수 없습니다."};const n=ve(e);if(!n.ok)return n;try{try{const{logActivity:r}=await E(async()=>{const{logActivity:a}=await Promise.resolve().then(()=>Ft);return{logActivity:a}},void 0,import.meta.url);await r({type:"user_withdraw",message:`계정 탈퇴: ${t.displayName||""} ${t.account}`.trim(),account:t.account,displayName:t.displayName||"",studentId:t.studentId||"",year:t.year||""})}catch(r){console.warn("[auth] withdraw log",r)}if(t.uid)try{await It(t.uid)}catch(r){console.warn("[auth] delete profile",r)}return await mn(e),localStorage.removeItem($e),{ok:!0}}catch(r){return{ok:!1,error:r.friendlyMessage||r.message||"계정 탈퇴에 실패했습니다."}}}async function Tt(e,t){if(e){try{await hn({displayName:t.displayName||""})}catch(n){console.warn("[auth] updateProfile",n)}try{await _t(e,{displayName:t.displayName||"",studentId:t.studentId||"",year:t.year||"",account:t.account||"",grade:t.grade,classNo:t.classNo,number:t.number,uniqueSubjectCount:t.uniqueSubjectCount??0,gameUnlockCount:t.gameUnlockCount??0})}catch(n){console.warn("[auth] cloud profile",n)}}}async function at(e,{requireVerified:t=!0,skipCloudProfile:n=!1}={}){const r=e==null?void 0:e.email;if(!r)return await ae().catch(()=>{}),{ok:!1,error:"계정 이메일을 가져오지 못했습니다."};const a=Oe(r);if(!a.ok)return await ae().catch(()=>{}),a;if(t&&!e.emailVerified&&!a.isAdminAccount)return{ok:!1,needVerify:!0,error:"학교 메일함에서 인증 메일의 링크를 눌러주세요. (스팸함도 확인)",account:a.account};let s=String(e.displayName||"").trim(),i=a.studentId,o=a.grade,u=a.classNo,f=a.number;if(!n)try{const l=await wn(e.uid);if(l!=null&&l.displayName&&(s=String(l.displayName).trim()),l!=null&&l.studentId){const h=xe(l.studentId);h.ok&&(i=h.studentId,o=h.grade,u=h.classNo,f=h.number)}}catch(l){console.warn("[auth] load profile",l)}const b=D();if((b==null?void 0:b.account)===a.account&&(!s&&b.displayName&&(s=b.displayName),b.studentId)){const l=xe(b.studentId);l.ok&&i===a.studentId&&b.studentId!==a.studentId&&(i=l.studentId,o=l.grade,u=l.classNo,f=l.number)}return{ok:!0,user:tt(xt({...a,studentId:i,grade:o,classNo:u,number:f},{uid:e.uid||null,emailVerified:!!e.emailVerified,displayName:s,isAdminAccount:!!a.isAdminAccount}))}}async function Gn(e,t,n){if(!x())return{ok:!1,error:"Firebase 설정이 없습니다."};const r=Ct(n);if(!r.ok)return r;const a=Oe(e);if(!a.ok)return a;const s=ve(t);if(!s.ok)return s;try{if(await Nt(a.account))return{ok:!1,error:"관리자에 의해 삭제·차단된 계정입니다. 다시 가입할 수 없습니다."};const i=await dn(a.account,t);return await Tt(i.uid,{displayName:r.displayName,studentId:a.studentId,year:a.year,account:a.account,grade:a.grade,classNo:a.classNo,number:a.number,uniqueSubjectCount:0,gameUnlockCount:0}),tt(xt(a,{uid:i.uid,displayName:r.displayName,emailVerified:!1})),{ok:!1,needVerify:!0,registered:!0,account:a.account,displayName:r.displayName,error:"가입되었습니다. 학교 메일함의 인증 링크를 누른 뒤 로그인하세요. (스팸함도 확인)",uid:i==null?void 0:i.uid}}catch(i){const o=String(i.friendlyMessage||i.message||"");return/insufficient permissions|permission-denied/i.test(o)?{ok:!1,error:"서버 권한 설정이 아직 반영되지 않았습니다. 관리자에게 Firebase Rules 게시를 요청하세요."}:{ok:!1,error:i.friendlyMessage||i.message||"회원가입 실패"}}}async function Kn(e,t){if(!x())return{ok:!1,error:"Firebase 설정이 없습니다."};const n=Oe(e);if(!n.ok)return n;const r=ve(t);if(!r.ok)return r;try{const a=await fn(n.account,t);if(await a.reload(),await Nt(n.account))return await ae().catch(()=>{}),{ok:!1,error:"관리자에 의해 삭제·차단된 계정입니다."};const s=await at(a,{requireVerified:!n.isAdminAccount});if(!s.ok)return s;try{const i=await Pt(n.account,a.uid);if(!i.ok)return be(),ie(),await ae().catch(()=>{}),i}catch(i){return console.warn("[auth] acquire session",i),be(),ie(),await ae().catch(()=>{}),{ok:!1,error:"다른 기기 접속을 확인하지 못했습니다. Firebase Rules에 activeSessions를 게시했는지 확인하세요."}}return s}catch(a){return{ok:!1,error:a.friendlyMessage||a.message||"로그인 실패"}}}async function zn({displayName:e,studentId:t}){const n=D();if(!n)return{ok:!1,error:"로그인이 필요합니다."};const r=Ct(e);if(!r.ok)return r;const a=xe(t);if(!a.ok)return a;const s=tt({...n,displayName:r.displayName,studentId:a.studentId,grade:a.grade,classNo:a.classNo,number:a.number});return await Tt(n.uid,{displayName:s.displayName,studentId:s.studentId,year:s.year,account:s.account,grade:s.grade,classNo:s.classNo,number:s.number}),{ok:!0,user:s}}async function Jn(){try{const e=await bn();if(!e)return{ok:!1,error:"먼저 로그인(비밀번호)을 다시 시도하세요."};const t=await at(e,{requireVerified:!0});return t.ok,t}catch(e){return{ok:!1,error:e.message||"인증 상태 확인 실패"}}}async function Yn(){try{return await gn(),{ok:!0,message:"인증 메일을 다시 보냈습니다. 메일함·스팸함을 확인하세요."}}catch(e){return{ok:!1,error:e.message||"인증 메일 재전송 실패"}}}async function Xn(){if(!x())return ie(),null;try{const e=await De();if(!e)return ie(),null;const t=await at(e,{requireVerified:!Le(e.email),skipCloudProfile:!0});return t.ok?(await Pt(t.user.account,e.uid)).ok?t.user:(be(),ie(),await ae().catch(()=>{}),null):(ie(),await ae().catch(()=>{}),null)}catch(e){return console.warn("[auth] restore",e),be(),ie(),null}}function ie(){localStorage.removeItem($e)}const rt="schoolMetricsAdminSettings",Pe="schoolMetricsActivityLog",Qn=500,fe={restUnlockUses:Et,freeGames:!0,standardScale:[{letter:"A",min:90},{letter:"B",min:80},{letter:"C",min:70},{letter:"D",min:60},{letter:"E",min:0}],artsScale:[{letter:"A",min:80},{letter:"B",min:60},{letter:"C",min:0}]};function st(e,t){try{const n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function it(e,t){localStorage.setItem(e,JSON.stringify(t))}function H(){return Le(pe())}function Zn(){}function Y(){const e=st(rt,{});return{...fe,...e,standardScale:e.standardScale||fe.standardScale,artsScale:e.artsScale||fe.artsScale}}function Dt(e){const t={...Y(),...e};return it(rt,t),K({type:"admin_settings",message:"관리자 설정 변경",detail:e}),x()&&Mn(t).catch(n=>console.warn("[firebase] settings save",n)),t}async function ot(){if(!x())return Y();try{const e=await Cn();if(e&&typeof e=="object"){const t={...fe,...e,standardScale:e.standardScale||fe.standardScale,artsScale:e.artsScale||fe.artsScale};return it(rt,t),t}}catch(e){console.warn("[firebase] settings load",e)}return Y()}function re(){return Number(Y().restUnlockUses)||Et}function Ee(){return H()&&Y().freeGames!==!1}async function K(e){const t=D(),n={id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,at:new Date().toISOString(),deviceId:ce(),...e,account:e.account||pe()||"guest",displayName:e.displayName||On()||"",studentId:e.studentId||Rn()||"",year:e.year||Un()||(t==null?void 0:t.year)||""},r=st(Pe,[]);if(r.unshift(n),it(Pe,r.slice(0,Qn)),x())try{await An(n)}catch(a){console.warn("[firebase] log",a)}return n}function Re(){return st(Pe,[])}async function lt(){const e=Re();if(!x())return{source:"local",logs:e};try{const t=await _n(300),n=new Map;for(const a of[...t,...e]){const s=a.id||`${a.at}-${a.deviceId}-${a.type}-${a.message}`;n.has(s)||n.set(s,a)}return{source:"firebase",logs:[...n.values()].sort((a,s)=>String(s.at).localeCompare(String(a.at)))}}catch(t){return console.warn("[firebase] fetch logs",t),{source:"local-fallback",logs:e,error:String(t.message||t)}}}async function qt(){if(!x())return{source:"none",users:[],error:"Firebase 미설정"};try{return{source:"firebase",users:(await yn()).filter(n=>n.account&&!String(n.account).includes("@gmail.com")&&!n.deleted).map(n=>({uid:n.uid||n.id||"",account:n.account||"",displayName:n.displayName||"",studentId:n.studentId||"",year:n.year||"",uniqueSubjectCount:Number(n.uniqueSubjectCount)||0,gameUnlockCount:Number(n.gameUnlockCount)||0})).sort((n,r)=>{const a=String(n.year).localeCompare(String(r.year));return a!==0?a:String(n.studentId).localeCompare(String(r.studentId))})}}catch(e){return console.warn("[firebase] fetch users",e),{source:"error",users:[],error:String(e.message||e)}}}async function Ot({uid:e,account:t,displayName:n,block:r=!1}){if(!x())return{ok:!1,error:"Firebase 미설정"};if(!e||!t)return{ok:!1,error:"삭제할 사용자 정보가 없습니다."};try{return r&&await kn(t),await It(e),K({type:"admin_delete_user",message:`계정 삭제${r?"+차단":""}: ${n||""} ${t}`.trim(),detail:{uid:e,account:t,displayName:n,blocked:!!r}}),{ok:!0}}catch(a){return{ok:!1,error:a.message||"삭제 실패"}}}async function Ye(){if(!x())return{source:"none",accounts:[],error:"Firebase 미설정"};try{return{source:"firebase",accounts:await Sn()}}catch(e){return{source:"error",accounts:[],error:e.message||"불러오기 실패"}}}async function Xe(e){if(!x())return{ok:!1,error:"Firebase 미설정"};const t=String(e||"").trim().toLowerCase();if(!t)return{ok:!1,error:"계정이 없습니다."};try{return await vn(t),K({type:"admin_unblock_user",message:`차단 해제: ${t}`,detail:{account:t}}),{ok:!0}}catch(n){return{ok:!1,error:n.message||"차단 해제 실패"}}}async function Rt({cloud:e=!0}={}){if(localStorage.removeItem(Pe),e&&x())try{await Nn()}catch(t){console.warn("[firebase] clear",t)}K({type:"admin_clear_logs",message:"활동 로그 초기화"})}function Ut(e=Re()){return JSON.stringify({exportedAt:new Date().toISOString(),deviceId:ce(),firebase:x(),settings:Y(),logs:e},null,2)}async function Bt(){if(!x())return{ok:!1,error:"Firebase 미설정"};try{return{ok:!0,...await In()}}catch(e){return{ok:!1,error:e.message||"사용량 조회 실패"}}}function jt(){const e=pe();return{configured:x(),projectId:we.projectId||"",adminEmail:ke,isCloudAdmin:Le(e),account:e||""}}const Ft=Object.freeze(Object.defineProperty({__proto__:null,adminLogout:Zn,clearActivityLogs:Rt,deleteRegisteredUser:Ot,exportActivityLogsText:Ut,getActivityLogs:Re,getAdminSettings:Y,getBlockedAccounts:Ye,getCloudUsageStats:Bt,getDeviceId:ce,getEffectiveUnlockUses:re,getFirebaseStatus:jt,getMergedActivityLogs:lt,getRegisteredUsers:qt,isAdminFreeGames:Ee,isAdminSession:H,logActivity:K,saveAdminSettings:Dt,syncAdminSettingsFromCloud:ot,unblockAccount:Xe},Symbol.toStringTag,{value:"Module"})),Ue="schoolMetricsUniqueSubjects",ct="schoolMetricsGameUnlockCount";function Ht(){try{const e=localStorage.getItem(Ue),t=e?JSON.parse(e):[];return Array.isArray(t)?t:[]}catch{return[]}}function ea(e){localStorage.setItem(Ue,JSON.stringify(e))}function Vt(){const e=Number(localStorage.getItem(ct)||0);return Number.isFinite(e)&&e>0?Math.floor(e):0}function ta(e){localStorage.setItem(ct,String(Math.max(0,Math.floor(e))))}function Be(){var t;const e=D();!(e!=null&&e.uid)||!x()||e.isAdminAccount||(t=e.account)!=null&&t.includes("@gmail.com")||_t(e.uid,{displayName:e.displayName||"",studentId:e.studentId||"",year:e.year||"",account:e.account||"",grade:e.grade,classNo:e.classNo,number:e.number,uniqueSubjectCount:je(),gameUnlockCount:Vt()}).catch(n=>console.warn("[storage] profile sync",n))}function na(e){const t=re(),n=Ht(),r=!n.includes(e);r&&(n.push(e),ea(n));const a=n.length,s=r&&a>=t;return s&&ta(Vt()+1),Be(),{isNew:r,uniqueCount:a,justUnlocked:s}}function je(){return Ht().length}function Ae(){return Ee()?!0:je()>=re()}function aa(){return Math.max(0,re()-je())}function ra(){Ee()||(localStorage.removeItem(Ue),Be())}function sa(){localStorage.removeItem(Ue),localStorage.removeItem(ct)}function Wt(){const e=re(),t=je(),n=aa();return Ee()?"관리자 모드: 미니게임 자유 이용":Ae()?`서로 다른 과목 ${t}개 달성! 휴식 미니게임 이용 가능`:`서로 다른 과목 ${n}개 더 계산하면 해금 (${t}/${e})`}const Ve=["희망은 좋은 것이다. 어쩌면 가장 좋은 것일지도. — 《쇼생크 탈출》","해야 한다, 아니면 안 된다. 그 중간은 없다. — 《스타워즈》","과거는 과거일 뿐이야. 배울 수만 있다면. — 《라이온 킹》","가장 어두운 시간은 해가 뜨기 직전이다. — 《어벤져스: 엔드게임》","세상에서 중요한 건 내가 누구냐가 아니라, 내가 뭘 하느냐다. — 《배트맨: 다크나이트》","우리에게 주어진 시간을 어떻게 쓸지만 결정하면 된다. — 《반지의 제왕》","아주 작은 존재도 미래를 바꿀 수 있다. — 《반지의 제왕》","자유는 아무 대가 없이 오지 않는다. — 《브레이브하트》","지금 이 순간을 잡아라. — 《데드 포엇 소사이어티》","무엇이든 할 수 있다. — 《쿵푸 판다》","그냥 계속 헤엄쳐. — 《니모를 찾아서》","모든 걸 시도해 봐. — 《주토피아》","두려움을 없애는 방법은 그것과 마주하는 것이다. — 《인사이드 아웃》","뜻이 있는 곳에 길이 있다. — 《아바타》","비가 그친 뒤에는 반드시 맑은 하늘이 온다. — 《날씨의 아이》","나는 이 세계를 이해할 수 없어. 그래도 계속한다. — 《록키》","시련이 없었다면 챔피언도 없다. — 《록키》","인생은 수레바퀴와 같아. 항상 앞으로 나아가야 한다. — 《니모를 찾아서》","이겨야 한다. 어떻게든. — 《친구》","꿈은 거짓말이 아니다. 반드시 이루어질 내일이다. — 《드림하이》","포기하면 그 순간 게임 끝이야, 인생도 마찬가지다. — 《슬램덩크》","죽을 때 후회 없는 인생을 살아라. — 《원피스》","약한 것은 죄가 아니다. 약한 채로 있으면 안 될 뿐. — 《귀멸의 칼날》","막을 때까지 싸워라. — 《진격의 거인》","노력은 배신하지 않는다. — 《하이큐!!》","패배는 패배하지 않는 것보다 낫다. — 《하이큐!!》","시선을 돌리지 마. 앞만 봐. — 《센과 치히로의 행방불명》","살아있는 한 힘을 내라. — 《하울의 움직이는 성》","바람이 분다. 견뎌야 한다. — 《바람의 나라》","상대는 나 자신이다. — 《초속 5센티미터》","포기하지 말 것. 내일이 있으니. — 《드래곤볼》","사람은 누구나 다시 태어날 수 있다. — 《바람의 나라》","아는 것이 힘이다. — 프랜시스 베이컨","천 리 길도 한 걸음부터. — 노자","배우고 또 배우면 어찌 기쁘지 아니하랴. — 공자","백번 듣는 것보다 한 번 보는 것이 낫다. — 공자","세 사람이 길을 가면 반드시 나의 스승이 있다. — 공자","하늘은 큰 뜻을 품은 자에게 먼저 고생을 시킨다. — 맹자","독서는 마음의 양식이다. — 키케로","하늘은 스스로 돕는 자를 돕는다. — 소포클레스","그대가 갈망하는 것을 따르라. — 랄프 왔도 에머슨","겁쟁이는 죽기 전에 여러 번 죽는다. 용감한 자는 한 번만 죽는다. — 셰익스피어","열정 없이는 위대한 것은 이루어지지 않는다. — 게오르크 빌헬름 프리드리히 헤겔","나는 나의 운명을 사랑한다. — 프리드리히 니체","오늘 할 일을 내일로 미루지 마라. — 벤자민 프랭클린","천재는 1%의 영감과 99%의 땀이다. — 토마스 에디슨","실패는 성공의 어머니이다. — 토마스 에디슨","시간은 금이다. — 벤자민 프랭클린","어리석은 자는 경험에서 아무것도 배우지 않는다. — 벤자민 프랭클린","실용적인 것이 가장 시적인 것이다. — 벤자민 프랭클린","깊은 생각 없는 독서는 낮잠과 같다. — 프랜시스 베이컨","인생은 속도가 아니라 방향이다. — 에이브러햄 링컨","성공은 최종적인 것이 아니며, 실패는 치명적인 것이 아니다. — 윈스턴 처칠","가장 위대한 영광은 넘어지지 않는 것이 아니라, 넘어질 때마다 일어서는 것이다. — 넬슨 만델라","용기는 두려움의 부재가 아니라, 두려움에도 행동하는 것이다. — 넬슨 만델라","네가 할 수 있다고 믿든 못 한다고 믿든, 네 말이 맞다. — 헨리 포드","성공의 비결은 시작하는 것이다. — 마크 트웨인","행운은 준비된 자에게 찾아온다. — 루이 파스퇴르","한계란 대부분 마음속에 있는 환상일 뿐이다. — 무하마드 알리","나는 세계 챔피언이다. 내가 그렇다고 말하기 전부터. — 무하마드 알리","항상 갈망하고, 우직하게 나아가라. — 스티브 잡스","당신의 시간은 제한되어 있다. 다른 사람의 인생을 살며 낭비하지 마라. — 스티브 잡스","오늘 나는 죽었다면 무엇을 후회하겠는가. — 스티브 잡스","죽고자 하면 살 것이요, 살고자 하면 죽을 것이니라. — 이순신","한 번도 실수한 적 없는 사람은 새로운 것을 시도한 적이 없는 사람이다. — 알버트 아인슈타인","네가 정말 소중히 여기는 것에 시간을 써라. — 《어린 왕자》","꽃을 단 한 송이라도 내가 직접 가꾸면, 내 세계에 엇비슷한 시간이 흐른다. — 《어린 왕자》","세상에서 가장 강한 사람은 스스로를 이기는 사람이다. — 무라카미 하루키","빛을 보고자 한다면 어둠을 견뎌야 한다. — 무라카미 하루키","사람은 마음먹은 것은 다 이룬다. — 《바보》","고통 없이는 얻는 것도 없다. — 라틴 격언","로마는 하루아침에 이루어지지 않았다. — 속담","연습이 완벽을 만든다. — 속담","배움에는 왕도가 없다. — 유클리드","작은 일에 충실하라. 그곳에 네 힘이 있다. — 루드야드 키플링","가장 큰 위험은 위험을 감수하지 않는 것이다. — 마크 주커버그","인생은 짧고, 예술은 길다. — 히포크라테스","삶을 살아가는 가장 좋은 복수는 성공하는 것이다. — 프랭크 시나트라","피할 수 없으면 즐겨라. — 로버트 엘리엇","포기하지 않는 한, 늦었다고 생각할 때가 가장 빠른 때다. — 속담","꾸준함은 재능을 이긴다. — 속담","반복은 지루하지만, 반복 없는 실력은 환상이다. — 속담","오늘의 노력이 내일의 실력이 된다. — 속담","지금이 가장 빠른 시작이다. — 속담","목표 없는 공부는 방향 잃은 배와 같다. — 속담","모르는 것을 아는 것이 배움의 시작이다. — 속담","실력은 하루아침에 생기지 않는다. — 속담","쉬는 것도 실력이다. 번아웃을 조심하자. — 속담","비교하지 말고, 어제의 나와 겨루자. — 속담","이해가 안 되면 다시 보면 된다. 반복이 답이다. — 속담","시험은 결과일 뿐, 과정이 실력이다. — 속담","1%씩 매일 오르면 37배가 된다. — 속담","모르는 건 부끄러운 게 아니다. 묻지 않는 게 문제다. — 속담","오답 노트 한 장이 교과서 열 페이지보다 강하다. — 속담","할 수 있다고 믿는 순간, 절반은 온 것이다. — 속담","오늘 공부한 만큼, 내일은 덜 불안하다. — 속담"],wt="schoolMetricsQuoteIndex";function ia(){let e=Number(localStorage.getItem(wt)||0);const t=Ve[e%Ve.length];return localStorage.setItem(wt,String((e+1)%Ve.length)),t}const oa={1:{label:"1학년",note:"1학년은 2학기부터 내신 성적이 반영됩니다.",subjects:{국어:{semesters:{2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"한 학기 한 권 읽기",weight:25,kind:"perf"},{label:"나만의 노트(나노)",weight:15,kind:"perf"}]}}},수학:{semesters:{2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"기본도형 탐구 프로젝트",weight:20,kind:"perf"},{label:"평면·입체 도형 탐구",weight:20,kind:"perf"}]}}},사회:{semesters:{2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"사회화 자서전 만들기",weight:20,kind:"perf"},{label:"모의 선거",weight:20,kind:"perf"}]}}},과학:{semesters:{2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"실험 보고서 작성",weight:20,kind:"perf"},{label:"달의 위상 변화 관찰",weight:20,kind:"perf"}]}}},영어:{semesters:{2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"영어 듣기",weight:10,kind:"perf"},{label:"희망 직업 소개",weight:20,kind:"perf"},{label:"영어독서",weight:10,kind:"perf"}]}}},음악:{semesters:{2:{label:"2학기",items:[{label:"우쿨렐레 연주",weight:50,kind:"perf"},{label:"작곡가 탐구 활동",weight:50,kind:"perf"}]}}},미술:{semesters:{2:{label:"2학기",items:[{label:"스텐실",weight:50,kind:"perf"},{label:"문자도",weight:50,kind:"perf"}]}}},체육:{semesters:{2:{label:"2학기",items:[{label:"경기형 스포츠(축구)",weight:50,kind:"perf"},{label:"기록 도전형(달리기)",weight:50,kind:"perf"}]}}},정보:{semesters:{2:{label:"2학기",items:[{label:"AI 활용",weight:50,kind:"perf"},{label:"디지털 문화 표현",weight:50,kind:"perf"}]}}},"진로와 직업":{semesters:{2:{label:"2학기",items:[{label:"창업 프로젝트",weight:50,kind:"perf"},{label:"진로 디자인",weight:50,kind:"perf"}]}}},기술가정:{semesters:{2:{label:"2학기",items:[{label:"과학·미래기술 보고서",weight:35,kind:"perf"},{label:"에너지 신문 제작",weight:35,kind:"perf"},{label:"자기주도 노트 작성",weight:30,kind:"perf"}]}}}}},2:{label:"2학년",subjects:{국어:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"한 학기 한 권 읽기",weight:25,kind:"perf"},{label:"발표와 듣기",weight:15,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"한 학기 한 권 읽기",weight:25,kind:"perf"},{label:"복합양식 자료를 활용한 글 작성",weight:15,kind:"perf"}]}}},수학:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"일차방정식·일차부등식",weight:20,kind:"perf"},{label:"연립일차방정식·일차함수",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"삼각형·사각형의 성질",weight:20,kind:"perf"},{label:"도형의 닮음·피타고라스",weight:20,kind:"perf"}]}}},역사:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"고대 문명 지도 만들기",weight:20,kind:"perf"},{label:"고대사 신문 만들기",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"서양 고대 문화유산 소개",weight:20,kind:"perf"},{label:"유럽 여행 소개 글쓰기",weight:20,kind:"perf"}]}}},과학:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"밀도 측정",weight:10,kind:"perf"},{label:"지권 층상구조 모형 제작",weight:10,kind:"perf"},{label:"주기율표 탐구",weight:10,kind:"perf"},{label:"광합성 탐구",weight:10,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"소리의 성질 탐구",weight:10,kind:"perf"},{label:"인체 프로젝트",weight:20,kind:"perf"},{label:"전류,전압,저항 사이의 관계 탐구",weight:10,kind:"perf"}]}}},영어:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"영어 듣기",weight:10,kind:"perf"},{label:"영어독서",weight:10,kind:"perf"},{label:"발명품 소개",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"영어 듣기",weight:10,kind:"perf"},{label:"지역 축제 홍보",weight:20,kind:"perf"},{label:"영어독서",weight:10,kind:"perf"}]}}},음악:{semesters:{1:{label:"1학기",items:[{label:"우쿨렐레 연주",weight:50,kind:"perf"},{label:"텅드럼 연주",weight:50,kind:"perf"}]},2:{label:"2학기",items:[{label:"펜비트 연주",weight:50,kind:"perf"},{label:"리코더 연주",weight:50,kind:"perf"}]}}},미술:{semesters:{1:{label:"1학기",items:[{label:"세밀화",weight:50,kind:"perf"},{label:"음식 모형 만들기",weight:50,kind:"perf"}]},2:{label:"2학기",items:[{label:"점묘화",weight:50,kind:"perf"},{label:"서양미술사 보고서",weight:50,kind:"perf"}]}}},체육:{semesters:{1:{label:"1학기",items:[{label:"경기형 스포츠(킨볼)",weight:60,kind:"perf"},{label:"도전형(제자리멀리뛰기)",weight:40,kind:"perf"}]},2:{label:"2학기",items:[{label:"경기형 스포츠(배드민턴)",weight:60,kind:"perf"},{label:"건강관리(줄넘기)",weight:40,kind:"perf"}]}}},도덕:{semesters:{1:{label:"1학기",items:[{label:"도덕적 인물 지폐 제작",weight:50,kind:"perf"},{label:"우정 네 컷 만들기",weight:50,kind:"perf"}]},2:{label:"2학기",items:[{label:"정보 카드 뉴스 제작",weight:50,kind:"perf"},{label:"인권 모니터링 제안서",weight:50,kind:"perf"}]}}},중국어:{semesters:{1:{label:"1학기",items:[{label:"1학기 기말고사",weight:40,kind:"exam"},{label:"한어병음 작성",weight:30,kind:"perf"},{label:"중국어 말하기",weight:30,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 기말고사",weight:40,kind:"exam"},{label:"하루 일과표 만들기",weight:30,kind:"perf"},{label:"중국어 말하기",weight:30,kind:"perf"}]}}},"금융과 미래":{semesters:{2:{label:"2학기",items:[{label:"투자 성향 검사",weight:50,kind:"perf"},{label:"투자 포트폴리오 구성",weight:50,kind:"perf"}]}}},기술가정:{semesters:{1:{label:"1학기",items:[{label:"효과적 의사소통 프로젝트",weight:35,kind:"perf"},{label:"제조 기술 프로젝트",weight:35,kind:"perf"},{label:"자기주도노트 작성",weight:30,kind:"perf"}]},2:{label:"2학기",items:[{label:"균형 잡힌 식단 계획",weight:35,kind:"perf"},{label:"친환경 의복 생활",weight:35,kind:"perf"},{label:"자기주도노트 작성",weight:30,kind:"perf"}]}}}}},3:{label:"3학년",note:"3학년 2학기에는 기말고사가 없습니다.",subjects:{국어:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"한 학기 한 권 읽기",weight:25,kind:"perf"},{label:"논설문 쓰기",weight:15,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"한 학기 한 권 읽기",weight:30,kind:"perf"},{label:"문장의 짜임 고려해서 자신감 있게 발표",weight:30,kind:"perf"}]}}},사회:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"국가 기관 탐구로 권력 분립 이해",weight:20,kind:"perf"},{label:"국민 경제 지표와 국제 거래 이해",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"인구·도시 문제 탐구",weight:30,kind:"perf"},{label:"농업 산업화·세계화",weight:30,kind:"perf"}]}}},역사:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"고려 정치 변천",weight:20,kind:"perf"},{label:"고려의 문화 및 조선 통치 체제 탐구",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"조선 왕 가상 인터뷰",weight:30,kind:"perf"},{label:"양 난의 이해 및 영정조 정책 탐구",weight:30,kind:"perf"}]}}},도덕:{semesters:{1:{label:"1학기",items:[{label:"1학기 기말고사",weight:40,kind:"exam"},{label:"폭력 예방 논술문 작성",weight:30,kind:"perf"},{label:"사회 정의 실현 논술문 작성",weight:30,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"환경 보호 제안서",weight:30,kind:"perf"},{label:"실패 이력서 소개",weight:30,kind:"perf"}]}}},수학:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"인수분해를 이용한 수의 성질 탐구",weight:20,kind:"perf"},{label:"이차함수 그래프",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"삼각비 개념 보고서",weight:30,kind:"perf"},{label:"원의 성질 문제해결",weight:30,kind:"perf"}]}}},과학:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"기상 현상 실험",weight:20,kind:"perf"},{label:"화학 반응의 규칙 탐구",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"세포분열 관찰 실험",weight:30,kind:"perf"},{label:"물체 운동 분석",weight:30,kind:"perf"}]}}},영어:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"영어 듣기",weight:15,kind:"perf"},{label:"급식 메뉴 프로젝트",weight:15,kind:"perf"},{label:"영어독서",weight:10,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"영어 듣기",weight:20,kind:"perf"},{label:"영어독서",weight:20,kind:"perf"},{label:"통계 자료 활용 프로젝트",weight:20,kind:"perf"}]}}},음악:{semesters:{1:{label:"1학기",items:[{label:"칼림바 연주",weight:50,kind:"perf"},{label:"전자드럼 연주",weight:50,kind:"perf"}]},2:{label:"2학기",items:[{label:"노래 부르기",weight:50,kind:"perf"},{label:"디자인사 연구보고서",weight:50,kind:"perf"}]}}},미술:{semesters:{1:{label:"1학기",items:[{label:"포트레이트 드로잉",weight:50,kind:"perf"},{label:"비주얼 리터러시",weight:50,kind:"perf"}]},2:{label:"2학기",items:[{label:"오마주",weight:50,kind:"perf"},{label:"디자인 조사 보고서",weight:50,kind:"perf"}]}}},체육:{semesters:{1:{label:"1학기",items:[{label:"전통 표현(티니클링)",weight:40,kind:"perf"},{label:"플로어볼",weight:60,kind:"perf"}]},2:{label:"2학기",items:[{label:"건강·체력 관리(타바타)",weight:40,kind:"perf"},{label:"배구",weight:60,kind:"perf"}]}}},기술가정:{semesters:{1:{label:"1학기",items:[{label:"생애 설계",weight:35,kind:"perf"},{label:"수송기술 제작",weight:35,kind:"perf"},{label:"자기주도 노트 작성",weight:30,kind:"perf"}]},2:{label:"2학기",items:[{label:"스마트폰 앱 만들기",weight:35,kind:"perf"},{label:"적정 기술 사례 조사",weight:35,kind:"perf"},{label:"자기주도 노트 작성",weight:30,kind:"perf"}]}}}}}};function Se(e){return oa[e]??null}function la(e){const t=Se(e);return t?Object.keys(t.subjects):[]}function ut(e,t){var n;return((n=Se(e))==null?void 0:n.subjects[t])??null}function Gt(e,t){const n=ut(e,t);return n?Object.keys(n.semesters).map(Number).sort((r,a)=>r-a):[]}function Qe(e,t,n){var a;const r=ut(e,t);return((a=r==null?void 0:r.semesters[n])==null?void 0:a.items)??[]}function yt(e,t,n){var a;const r=ut(e,t);return((a=r==null?void 0:r.semesters[n])==null?void 0:a.label)??`${n}학기`}function ca(e,t,n,r){return`${e}-${t}-${n}-${r}`}function dt(e,t,n){return Qe(e,t,n).map((a,s)=>({key:ca(e,t,n,s),subject:t,semester:n,label:a.label,weight:a.weight,kind:a.kind}))}function ft(e,t){let n=0,r=0;for(const a of e){const s=t[a.key];if(s===""||s===null||s===void 0)continue;const i=Number(s);Number.isNaN(i)||(n+=a.weight,r+=i*a.weight)}return n===0?null:r/n}function ua(e,t){const n={},r=[];for(const s of e){const i=t[s.key];if(i===""||i===null||i===void 0){r.push(s);continue}const o=Number(i);if(Number.isNaN(o)){r.push(s);continue}n[s.key]=o}const a={...n};for(const s of r)a[s.key]=100;return{average:ft(e,a),remainingCount:r.length}}const da=["음악","미술","체육"],fa=[{letter:"A",min:90},{letter:"B",min:80},{letter:"C",min:70},{letter:"D",min:60},{letter:"E",min:0}],ma=[{letter:"A",min:80},{letter:"B",min:60},{letter:"C",min:0}];function Kt(e){return e.map((t,n,r)=>{const a=r[n-1],s=t.min===0?`${t.letter} (${(a==null?void 0:a.min)??60}점 미만)`:`${t.letter} (${t.min}점 이상)`;return{letter:t.letter,min:Number(t.min)||0,label:s}})}function zt(){const e=Y().standardScale;return Kt(e!=null&&e.length?e:fa)}function Jt(){const e=Y().artsScale;return Kt(e!=null&&e.length?e:ma)}function mt(e){return da.includes(e)}function Fe(e){return e==null||Number.isNaN(e)?null:Math.round(e)}function pt(e){return mt(e)?Jt():zt()}function Ze(e,t){const n=Fe(e);if(n===null)return"-";const r=pt(t);for(const a of r)if(n>=a.min)return a.letter;return r[r.length-1].letter}function ne(e){return`${e}등급`}const kt=["조금만 더 올리면 된다. 할 수 있어!","상위 등급이 코앞이다. 끝까지 달려보자!","지금의 노력이 등급을 바꾼다. 포기하지 마!","아직 끝나지 않았어. 충분히 올릴 수 있어!","남은 항목이 기회다. 집중해서 마무리하자!","한 걸음만 더 가면 등급이 달라진다. 파이팅!","가능성은 아직 살아 있다. 믿고 가보자!","오늘의 한 문제가 등급을 바꿀 수도 있어!","목표 등급까지 거의 다 왔다. 조금만 더!","실력은 거짓말하지 않는다. 계속 밀어붙여!"];function pa(e){return e.projection.remainingCount>0&&e.letter!==e.projLetter}function ba(){const e=Math.floor(Math.random()*kt.length);return kt[e]}function Yt(e=null){const t=e?mt(e):!1,n=e?t?`${e}은(는) 예체능 과목 (A·B·C)`:`${e}은(는) 일반 과목 (A·B·C·D·E)`:"과목 유형에 따라 등급 기준이 다릅니다.",r=zt(),a=Jt();return`
    <div class="grade-criteria-wrap">
      <button type="button" class="grade-criteria-bar" data-toggle="criteria" aria-expanded="false">
        ▶ 등급 기준표 확인
      </button>
      <div class="grade-criteria-panel hidden" id="criteria-panel">
        <p class="criteria-note">${n}</p>
        <p class="criteria-note muted">총점은 소수점을 반올림한 뒤 등급을 산출합니다.</p>
        <table class="criteria-table">
          <thead>
            <tr><th colspan="2">일반 과목 (국·영·수·사·과 등)</th></tr>
          </thead>
          <tbody>
            ${r.map(s=>`<tr><td>${s.letter}</td><td>${s.label.replace(/^[A-E]\s*/,"")}</td></tr>`).join("")}
          </tbody>
        </table>
        <table class="criteria-table">
          <thead>
            <tr><th colspan="2">예체능 (음악·미술·체육)</th></tr>
          </thead>
          <tbody>
            ${a.map(s=>`<tr><td>${s.letter}</td><td>${s.label.replace(/^[A-E]\s*/,"")}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `}function Xt(e){const t=e.querySelector("[data-toggle='criteria']"),n=e.querySelector("#criteria-panel");!t||!n||t.addEventListener("click",()=>{const r=n.classList.toggle("hidden");t.setAttribute("aria-expanded",String(!r)),t.textContent=r?"▶ 등급 기준표 확인":"▼ 등급 기준표 닫기"})}function Qt(e,t,n,r){if(n===null)return null;const a=Fe(n),s=Ze(a,r),i=pt(r),o=i.findIndex(L=>L.letter===s);if(o<=0)return{targetLetter:s,needed:null,message:"이미 최고 등급입니다."};const u=i[o-1],f=u.min,b=e.filter(L=>{const v=t[L.key];return v===""||v===null||v===void 0||Number.isNaN(Number(v))});if(b.length===0)return{targetLetter:u.letter,needed:null,message:"모든 항목이 입력되었습니다."};let m=0,l=0,h=0;for(const L of e){const v=t[L.key];if(v===""||v===null||v===void 0||Number.isNaN(Number(v))){h+=L.weight;continue}m+=L.weight,l+=Number(v)*L.weight}if(h===0)return null;const c=m+h,y=(f*c-l)/h,C=Math.max(0,Math.min(100,y));return{targetLetter:u.letter,needed:Math.ceil(C*10)/10,remainingCount:b.length,message:null}}function ga(e,t,n,r){const s=pt(r).find(c=>c.letter===n);if(!s)return null;let i=0,o=0,u=0,f=0;for(const c of e){const y=t[c.key];if(y===""||y===null||y===void 0||Number.isNaN(Number(y))){u+=c.weight,f+=1;continue}o+=c.weight,i+=Number(y)*c.weight}if(u===0)return null;const b=o+u,l=((s.min-.5)*b-i)/u;return{minScore:Math.ceil(Math.max(0,Math.min(100,l))*10)/10,remainingCount:f}}function ha(e){const t=Fe(e);return{raw:e,rounded:t,display:`${t}점`}}function wa(e,t,n){const r=ft(e,t);if(r===null)return null;const{rounded:a}=ha(r),s=Ze(a,n),i=ua(e,t),o=Fe(i.average),u=Qt(e,t,r,n),f=ga(e,t,s,n);return{average:r,rounded:a,letter:s,projection:i,projRounded:o,projLetter:Ze(o,n),needed:u,confirmMin:f}}function ee(e="globe"){return`
    <svg class="${e}" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.35"/>
      <ellipse cx="60" cy="60" rx="48" ry="16" fill="none" stroke="currentColor" stroke-width="1"/>
      <ellipse cx="60" cy="60" rx="16" ry="48" fill="none" stroke="currentColor" stroke-width="1"/>
      <ellipse cx="60" cy="60" rx="34" ry="48" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.7"/>
      <line x1="12" y1="60" x2="108" y2="60" stroke="currentColor" stroke-width="0.8"/>
      <line x1="60" y1="12" x2="60" y2="108" stroke="currentColor" stroke-width="0.8"/>
    </svg>
  `}function ya(){return'<img class="title-bg" src="./title-bg.png" alt="" aria-hidden="true" />'}function ka(){return'<img class="go-bg" src="./go-bg.png" alt="" aria-hidden="true" />'}function Zt(e){return`grade-theme-${e}`}function R(e,t=""){return`<div class="phone-screen ${t}">${e}</div>`}function te(e){return`<p class="screen-footer">${e}</p>`}function z(e="main"){return`<button type="button" class="link-btn" data-action="${e}">메인화면으로</button>`}const en=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],Ne=8;function va(){return`
    <div class="nav-row">
      <button type="button" class="nav-btn" data-nav="back">뒤로</button>
      <button type="button" class="nav-btn nav-btn-main" data-nav="main">메인화면으로</button>
    </div>
  `}function Sa(e,t,n){var r,a;(r=e.querySelector('[data-nav="back"]'))==null||r.addEventListener("click",t),(a=e.querySelector('[data-nav="main"]'))==null||a.addEventListener("click",n)}function La(e,t){const n=Math.hypot(e,t);if(n>1)return{points:0,label:"보드 밖"};if(n<=.07)return{points:50,label:"더블 불 · 50"};if(n<=.14)return{points:25,label:"싱글 불 · 25"};let r=Math.atan2(e,-t);r<0&&(r+=Math.PI*2);const a=Math.floor((r+Math.PI/20)%(Math.PI*2)/(Math.PI/10)),s=en[a];return n>=.9?{points:s*2,label:`더블 ${s} · ${s*2}`}:n>=.52&&n<=.62?{points:s*3,label:`트리플 ${s} · ${s*3}`}:{points:s,label:`싱글 ${s} · ${s}`}}function We(e,t,n){const r=t/2,a=t/2,s=t*.42;e.clearRect(0,0,t,t),e.fillStyle="#1a1a1a",e.beginPath(),e.arc(r,a,s*1.08,0,Math.PI*2),e.fill();for(let i=0;i<20;i++){const o=-Math.PI/2-Math.PI/20+i*Math.PI/10,u=o+Math.PI/10,f=i%2===0;e.beginPath(),e.moveTo(r,a),e.arc(r,a,s*.9,o,u),e.closePath(),e.fillStyle=f?"#111":"#ece6d8",e.fill(),e.beginPath(),e.moveTo(r,a),e.arc(r,a,s*.52,o,u),e.closePath(),e.fillStyle=f?"#1c1c1c":"#f5f0e6",e.fill(),e.beginPath(),e.arc(r,a,s,o,u),e.arc(r,a,s*.9,u,o,!0),e.closePath(),e.fillStyle=i%2===0?"#c4122f":"#0a7a3c",e.fill(),e.beginPath(),e.arc(r,a,s*.62,o,u),e.arc(r,a,s*.52,u,o,!0),e.closePath(),e.fillStyle=i%2===0?"#c4122f":"#0a7a3c",e.fill()}e.strokeStyle="rgba(180,180,180,0.55)",e.lineWidth=1;for(let i=0;i<20;i++){const o=-Math.PI/2-Math.PI/20+i*Math.PI/10;e.beginPath(),e.moveTo(r,a),e.lineTo(r+Math.cos(o)*s,a+Math.sin(o)*s),e.stroke()}[.9,.62,.52,.14,.07].forEach(i=>{e.beginPath(),e.arc(r,a,s*i,0,Math.PI*2),e.stroke()}),e.beginPath(),e.arc(r,a,s*.14,0,Math.PI*2),e.fillStyle="#0a7a3c",e.fill(),e.beginPath(),e.arc(r,a,s*.07,0,Math.PI*2),e.fillStyle="#c4122f",e.fill(),e.fillStyle="#fff",e.font=`bold ${Math.max(10,t*.045)}px sans-serif`,e.textAlign="center",e.textBaseline="middle";for(let i=0;i<20;i++){const o=-Math.PI/2+i*Math.PI/10,u=r+Math.cos(o)*s*1.14,f=a+Math.sin(o)*s*1.14;e.fillText(String(en[i]),u,f)}for(const i of n)e.beginPath(),e.arc(r+i.nx*s,a+i.ny*s,4,0,Math.PI*2),e.fillStyle="#fff700",e.fill(),e.strokeStyle="#000",e.stroke()}function $a(e,{onBack:t,onMain:n}){let r=0,a=Ne,s="vertical",i=.5,o=.5,u=1,f=1,b=0,m=0;const l=[],h=1.35;e.innerHTML=`
    <div class="game-panel">
      <h2 class="game-title">다트 게임</h2>
      <p class="game-desc">바가 가운데 올 때 탭/스페이스로 멈추세요. (세로 → 가로)</p>
      <div class="dart-stats">
        <span id="dart-score">점수: 0</span>
        <span id="dart-throws">남은 횟수: ${Ne}</span>
      </div>
      <canvas id="dart-canvas" class="dart-canvas" width="300" height="300"></canvas>
      <div class="aim-bars" id="aim-bars">
        <div class="aim-bar aim-bar-v" aria-label="세로 조준">
          <div class="aim-track"><span class="aim-center"></span><span class="aim-dot" id="aim-v"></span></div>
          <span class="aim-label">세로</span>
        </div>
        <div class="aim-bar aim-bar-h" aria-label="가로 조준">
          <div class="aim-track"><span class="aim-center"></span><span class="aim-dot" id="aim-h"></span></div>
          <span class="aim-label">가로</span>
        </div>
      </div>
      <button type="button" class="btn-go" id="dart-stop">멈추기</button>
      <button type="button" class="btn-secondary hidden" id="dart-retry">다시하기</button>
      <p class="game-feedback" id="dart-feedback">세로 바를 가운데에 맞춰 멈추세요!</p>
      ${va()}
    </div>
  `;const c=e.querySelector("#dart-canvas"),y=c.getContext("2d"),C=e.querySelector("#dart-score"),L=e.querySelector("#dart-throws"),v=e.querySelector("#dart-feedback"),g=e.querySelector("#dart-stop"),N=e.querySelector("#dart-retry"),O=e.querySelector("#aim-v"),j=e.querySelector("#aim-h"),V=e.querySelector(".aim-bar-v"),F=e.querySelector(".aim-bar-h");function U(){const d=Math.min(300,e.clientWidth||300);c.width=d,c.height=d,We(y,d,l)}function W(){O.style.top=`${i*100}%`,j.style.left=`${o*100}%`,V.classList.toggle("active",s==="vertical"),F.classList.toggle("active",s==="horizontal")}function X(d){m||(m=d);const w=Math.min(.05,(d-m)/1e3);m=d,s==="vertical"?(i+=u*h*w,i>=1&&(i=1,u=-1),i<=0&&(i=0,u=1)):s==="horizontal"&&(o+=f*h*w,o>=1&&(o=1,f=-1),o<=0&&(o=0,f=1)),W(),b=requestAnimationFrame(X)}function Q(){const d=(i-.5)*2.05,w=(o-.5)*2.05,A=La(w,d);if(l.push({nx:w,ny:d}),r+=A.points,a-=1,C.textContent=`점수: ${r}`,L.textContent=`남은 횟수: ${a}`,We(y,c.width,l),v.textContent=A.label,a<=0){s="done",g.classList.add("hidden"),N.classList.remove("hidden"),v.textContent=`게임 종료! 최종 ${r}점`;return}s="vertical",i=Math.random(),o=Math.random(),v.textContent="세로 바를 가운데에 맞춰 멈추세요!"}function k(d){var w;if((w=d==null?void 0:d.preventDefault)==null||w.call(d),s==="vertical"){s="horizontal",v.textContent="가로 바를 가운데에 맞춰 멈추세요!";return}s==="horizontal"&&(s="result",Q())}function I(d){(d.code==="Space"||d.key===" ")&&(d.preventDefault(),k(d))}function $(){r=0,a=Ne,s="vertical",l.length=0,i=.2,o=.2,C.textContent="점수: 0",L.textContent=`남은 횟수: ${Ne}`,v.textContent="세로 바를 가운데에 맞춰 멈추세요!",g.classList.remove("hidden"),N.classList.add("hidden"),We(y,c.width,l)}return U(),W(),b=requestAnimationFrame(X),g.addEventListener("click",k),g.addEventListener("touchstart",k,{passive:!1}),N.addEventListener("click",$),window.addEventListener("keydown",I),window.addEventListener("resize",U),Sa(e,t,n),()=>{cancelAnimationFrame(b),window.removeEventListener("keydown",I),window.removeEventListener("resize",U)}}const se=12;function Ea(){return`
    <div class="nav-row">
      <button type="button" class="nav-btn" data-nav="back">뒤로</button>
      <button type="button" class="nav-btn nav-btn-main" data-nav="main">메인화면으로</button>
    </div>
  `}function Aa(e,t,n){var r,a;(r=e.querySelector('[data-nav="back"]'))==null||r.addEventListener("click",t),(a=e.querySelector('[data-nav="main"]'))==null||a.addEventListener("click",n)}function _a(e,{onBack:t,onMain:n}){let r=0,a=0,s=!1,i=!0,o=.08,u=.55,f=0,b=0,m=0,l=!1;e.innerHTML=`
    <div class="game-panel">
      <h2 class="game-title">크리켓 게임</h2>
      <p class="game-desc">공이 타격존(노란 선)에 올 때 탭/스페이스로 스윙!</p>
      <div class="cricket-stats">
        <span id="cricket-runs">득점: 0</span>
        <span id="cricket-balls">볼: 0 / ${se}</span>
      </div>
      <canvas id="cricket-canvas" class="game-canvas cricket-canvas" width="320" height="420"></canvas>
      <button type="button" class="btn-go" id="cricket-swing">SWING!</button>
      <button type="button" class="btn-secondary hidden" id="cricket-retry">다시하기</button>
      <p class="game-feedback" id="cricket-feedback">공이 다가옵니다…</p>
      ${Ea()}
    </div>
  `;const h=e.querySelector("#cricket-canvas"),c=h.getContext("2d"),y=e.querySelector("#cricket-runs"),C=e.querySelector("#cricket-balls"),L=e.querySelector("#cricket-feedback"),v=e.querySelector("#cricket-swing"),g=e.querySelector("#cricket-retry"),N=.72,O=.09;function j(){const k=Math.min(320,Math.max(260,e.clientWidth-16||300));h.width=k,h.height=Math.round(k*1.3)}function V(){const k=h.width,I=h.height;c.clearRect(0,0,k,I),c.fillStyle="#6ec8ff",c.fillRect(0,0,k,I*.22),c.fillStyle="#3d8c3a",c.fillRect(0,I*.18,k,I*.12);for(let P=0;P<18;P++)c.fillStyle=`hsl(${P*47%360} 70% 45%)`,c.beginPath(),c.arc(10+P*(k/17),I*.22,6,0,Math.PI*2),c.fill();c.fillStyle="#4caf50",c.fillRect(0,I*.28,k,I*.72);const $=k*.28,d=(k-$)/2,w=I*.3,A=I*.58;c.fillStyle="#c4a574",c.beginPath(),c.moveTo(d+$*.15,w),c.lineTo(d+$*.85,w),c.lineTo(d+$,w+A),c.lineTo(d,w+A),c.closePath(),c.fill();const _=w+A*N;if(c.strokeStyle="#fff41a",c.lineWidth=3,c.setLineDash([6,4]),c.beginPath(),c.moveTo(d-8,_),c.lineTo(d+$+8,_),c.stroke(),c.setLineDash([]),c.fillStyle="#8d6e63",c.beginPath(),c.ellipse(k/2,w+18,10,14,0,0,Math.PI*2),c.fill(),c.fillStyle="#66bb6a",c.beginPath(),c.ellipse(k/2,w+A-10,16,22,0,0,Math.PI*2),c.fill(),c.save(),c.translate(k/2+14,w+A-18),c.rotate(f>0?-.9:-.2),c.fillStyle="#f5f5f5",c.fillRect(-4,-28,8,36),c.restore(),!i&&!l){const P=w+A*o,q=k/2+Math.sin(o*6)*4,He=7+o*4;c.beginPath(),c.arc(q,P,He,0,Math.PI*2),c.fillStyle="#ef5350",c.fill(),c.strokeStyle="#fff",c.lineWidth=1.5,c.stroke()}f>0&&(c.fillStyle="rgba(255,244,26,0.15)",c.fillRect(0,_-20,k,40))}function F(){if(a>=se){l=!0,v.disabled=!0,v.classList.add("hidden"),g.classList.remove("hidden"),L.textContent=`경기 종료! 총 ${r}점`;return}i=!1,s=!1,o=.05,u=.48+Math.random()*.35,L.textContent="타이밍에 맞춰 스윙!"}function U(k){var w;if((w=k==null?void 0:k.preventDefault)==null||w.call(k),l||s||i)return;s=!0,f=.25,a+=1,C.textContent=`볼: ${a} / ${se}`;const I=Math.abs(o-N);let $=0,d="헛스윙!";I<=O*.25?($=6,d="식스! +6"):I<=O*.5?($=4,d="포! +4"):I<=O*.75?($=2,d="투런! +2"):I<=O&&($=1,d="싱글! +1"),r+=$,y.textContent=`득점: ${r}`,L.textContent=d,i=!0,setTimeout(()=>{l||F(),a>=se&&(l=!0,v.disabled=!0,v.classList.add("hidden"),g.classList.remove("hidden"),L.textContent=`경기 종료! 총 ${r}점`)},650)}function W(k){m||(m=k);const I=Math.min(.05,(k-m)/1e3);m=k,!i&&!l&&(o+=u*I,o>1.05&&(i=!0,s=!0,a+=1,C.textContent=`볼: ${a} / ${se}`,L.textContent="놓침!",setTimeout(()=>{s=!1,a>=se?(l=!0,v.disabled=!0,v.classList.add("hidden"),g.classList.remove("hidden"),L.textContent=`경기 종료! 총 ${r}점`):F()},500))),f>0&&(f-=I),V(),b=requestAnimationFrame(W)}function X(){r=0,a=0,l=!1,s=!1,f=0,y.textContent="득점: 0",C.textContent=`볼: 0 / ${se}`,v.disabled=!1,v.classList.remove("hidden"),g.classList.add("hidden"),F()}function Q(k){(k.code==="Space"||k.key===" ")&&(k.preventDefault(),U(k))}return j(),F(),b=requestAnimationFrame(W),v.addEventListener("click",U),v.addEventListener("touchstart",U,{passive:!1}),h.addEventListener("pointerdown",U),g.addEventListener("click",X),window.addEventListener("keydown",Q),window.addEventListener("resize",j),Aa(e,t,n),()=>{cancelAnimationFrame(b),window.removeEventListener("keydown",Q),window.removeEventListener("resize",j)}}function Ia(){return`
    <div class="nav-row">
      <button type="button" class="nav-btn" data-nav="back">뒤로</button>
      <button type="button" class="nav-btn nav-btn-main" data-nav="main">메인화면으로</button>
    </div>
  `}function Na(e,t,n){var r,a;(r=e.querySelector('[data-nav="back"]'))==null||r.addEventListener("click",t),(a=e.querySelector('[data-nav="main"]'))==null||a.addEventListener("click",n)}const Ma=["#42a5f5","#ef5350","#ffee58","#66bb6a"],Ca=4,Ge=7;function xa(e,{onBack:t,onMain:n}){let r=0,a=3,s=!1,i=0,o=0;const u={left:!1,right:!1};let f=320,b=420,m={x:0,y:0,w:70,h:12},l={x:0,y:0,r:6,vx:0,vy:0},h=[];e.innerHTML=`
    <div class="game-panel">
      <h2 class="game-title">벽돌깨기</h2>
      <p class="game-desc">드래그 또는 ← → / A D 로 패들을 움직이세요.</p>
      <div class="breakout-stats">
        <span id="bo-lives">생명: ●●●</span>
        <span id="bo-score">점수: 00000</span>
      </div>
      <canvas id="bo-canvas" class="game-canvas breakout-canvas" width="320" height="420"></canvas>
      <button type="button" class="btn-go" id="bo-start">시작 / 다시하기</button>
      <p class="game-feedback" id="bo-feedback">시작을 눌러 플레이!</p>
      ${Ia()}
    </div>
  `;const c=e.querySelector("#bo-canvas"),y=c.getContext("2d"),C=e.querySelector("#bo-lives"),L=e.querySelector("#bo-score"),v=e.querySelector("#bo-feedback"),g=e.querySelector("#bo-start");function N(){f=Math.min(320,Math.max(260,e.clientWidth-16||300)),b=Math.round(f*1.3),c.width=f,c.height=b,m.y=b-36,m.w=f*.22}function O(){h=[];const d=4,w=56,A=(f-d*(Ge+1))/Ge,_=16;for(let P=0;P<Ca;P++)for(let q=0;q<Ge;q++)h.push({x:d+q*(A+d),y:w+P*(_+d),w:A,h:_,color:Ma[P],alive:!0})}function j(){m.x=(f-m.w)/2,l.x=f/2,l.y=m.y-20;const d=-Math.PI/3+Math.random()*(Math.PI/3),w=Math.min(f,b)*1.05;l.vx=Math.sin(d)*w,l.vy=-Math.abs(Math.cos(d)*w)}function V(){C.textContent=`생명: ${"●".repeat(a)}${"○".repeat(3-a)}`,L.textContent=`점수: ${String(r).padStart(5,"0")}`}function F(){y.fillStyle="#1a1030",y.fillRect(0,0,f,b);for(const d of h)d.alive&&(y.fillStyle=d.color,U(y,d.x,d.y,d.w,d.h,4),y.fill());y.fillStyle="#fff",U(y,m.x,m.y,m.w,m.h,6),y.fill(),y.beginPath(),y.arc(l.x,l.y,l.r,0,Math.PI*2),y.fillStyle="#fff",y.fill()}function U(d,w,A,_,P,q){d.beginPath(),d.moveTo(w+q,A),d.arcTo(w+_,A,w+_,A+P,q),d.arcTo(w+_,A+P,w,A+P,q),d.arcTo(w,A+P,w,A,q),d.arcTo(w,A,w+_,A,q),d.closePath()}function W(d){o||(o=d);const w=Math.min(.033,(d-o)/1e3);if(o=d,s){const A=f*1.6*w;if(u.left&&(m.x-=A),u.right&&(m.x+=A),m.x=Math.max(0,Math.min(f-m.w,m.x)),l.x+=l.vx*w,l.y+=l.vy*w,l.x<l.r&&(l.x=l.r,l.vx*=-1),l.x>f-l.r&&(l.x=f-l.r,l.vx*=-1),l.y<l.r&&(l.y=l.r,l.vy*=-1),l.vy>0&&l.y+l.r>=m.y&&l.y-l.r<=m.y+m.h&&l.x>=m.x&&l.x<=m.x+m.w){l.y=m.y-l.r;const _=(l.x-(m.x+m.w/2))/(m.w/2),P=Math.hypot(l.vx,l.vy)*1.015,q=_*1.1;l.vx=Math.sin(q)*P,l.vy=-Math.abs(Math.cos(q)*P)}for(const _ of h)if(_.alive&&l.x+l.r>_.x&&l.x-l.r<_.x+_.w&&l.y+l.r>_.y&&l.y-l.r<_.y+_.h){_.alive=!1,r+=10,V();const P=l.x+l.r-_.x,q=_.x+_.w-(l.x-l.r),He=l.y+l.r-_.y,rn=_.y+_.h-(l.y-l.r),sn=Math.min(P,q),on=Math.min(He,rn);sn<on?l.vx*=-1:l.vy*=-1;break}h.every(_=>!_.alive)&&(s=!1,v.textContent=`클리어! 점수 ${r}`),l.y>b+20&&(a-=1,V(),a<=0?(s=!1,v.textContent=`게임 오버 · ${r}점`):(j(),v.textContent="생명 -1! 계속…"))}F(),i=requestAnimationFrame(W)}function X(){r=0,a=3,s=!0,O(),j(),V(),v.textContent="화이팅!"}function Q(d){const w=c.getBoundingClientRect(),A=(d-w.left)/w.width*f;m.x=Math.max(0,Math.min(f-m.w,A-m.w/2))}function k(d){var A;d.preventDefault();const w=((A=d.touches)==null?void 0:A[0])||d;Q(w.clientX)}function I(d){(d.key==="ArrowLeft"||d.key==="a"||d.key==="A")&&(u.left=!0),(d.key==="ArrowRight"||d.key==="d"||d.key==="D")&&(u.right=!0)}function $(d){(d.key==="ArrowLeft"||d.key==="a"||d.key==="A")&&(u.left=!1),(d.key==="ArrowRight"||d.key==="d"||d.key==="D")&&(u.right=!1)}return N(),O(),j(),V(),F(),i=requestAnimationFrame(W),g.addEventListener("click",X),c.addEventListener("pointerdown",k),c.addEventListener("pointermove",d=>{(d.buttons||d.pressure>0)&&k(d)}),c.addEventListener("touchstart",k,{passive:!1}),c.addEventListener("touchmove",k,{passive:!1}),window.addEventListener("keydown",I),window.addEventListener("keyup",$),window.addEventListener("resize",N),Na(e,t,n),()=>{cancelAnimationFrame(i),window.removeEventListener("keydown",I),window.removeEventListener("keyup",$),window.removeEventListener("resize",N)}}const p=document.getElementById("app");let G=null,oe=null,Z=null,me=null,vt=!1;const St=new Set(["rest","game-dart","game-cricket","game-breakout","admin","admin-users","admin-logs","admin-user-logs"]),Pa={login:qa,main:Oa,help:Ua,"change-password":Ba,"account-withdraw":ja,profile:Ra,grade:Qa,subject:Za,calculator:er,rest:tr,admin:Fa,"admin-users":Ha,"admin-logs":Va,"admin-user-logs":Wa,"game-dart":()=>Ke("dart"),"game-cricket":()=>Ke("cricket"),"game-breakout":()=>Ke("breakout")};Ta();function Ta(){const e=Je();S(e?"main":"login"),Xn().then(t=>{if(e&&!t){S("login");return}!e&&t&&S("main")}).catch(t=>console.warn("[init] restore",t)).finally(()=>{ot().catch(()=>{}),Je()&&Be()})}function S(e,t={}){me&&(me(),me=null),vt&&!St.has(e)&&ra(),e!=="login"&&!Je()&&(e="login",t={});const n=Pa[e];n&&(p.innerHTML="",n(t),vt=St.has(e),window.scrollTo(0,0))}function B(e){e.querySelectorAll("[data-action]").forEach(t=>{t.addEventListener("click",()=>Da(t.dataset.action))})}function Da(e){if(e==="main"){G=null,oe=null,Z=null,S("main");return}if(e==="grade"){oe=null,Z=null,S("grade");return}if(e==="help"&&S("help"),e==="change-password"&&S("change-password"),e==="account-withdraw"&&S("account-withdraw"),e==="profile"&&S("profile"),e==="logout"){if(!et(pe()))return;Hn().finally(()=>S("login"));return}if(e==="rest"&&S("rest"),e==="admin"){H()&&S("admin");return}if(e==="admin-users"){H()&&S("admin-users");return}if(e==="admin-logs"){H()&&S("admin-logs");return}if(e==="subject"&&S("subject",{grade:G}),e==="game-dart"&&S("game-dart"),e==="game-cricket"&&S("game-cricket"),e==="game-breakout"&&S("game-breakout"),e.startsWith("pick-grade-")){G=Number(e.replace("pick-grade-","")),oe=null,Z=null,S("subject",{grade:G});return}if(e.startsWith("pick-subject-")){const t=decodeURIComponent(e.replace("pick-subject-",""));oe=t;const n=Gt(G,t);Z=(n.length===1,n[0]),S("calculator",{grade:G,subject:t,semester:Z});return}e.startsWith("pick-semester-")&&(Z=Number(e.replace("pick-semester-","")),S("calculator",{grade:G,subject:oe,semester:Z}))}function qa(){let e="login";const t=()=>{var L,v;const n=e==="register";p.innerHTML=R(`
      <div class="stack-screen login-screen">
        ${ee("globe globe-large")}
        <h1 class="login-title">SCHOOL METRICS</h1>
        <p class="login-desc">${n?"처음이면 회원가입하세요":"해연중 계정으로 로그인하세요"}</p>
        <div class="login-form">
          <div class="login-tabs" role="tablist">
            <button type="button" class="login-tab ${n?"":"active"}" data-mode="login">로그인</button>
            <button type="button" class="login-tab ${n?"active":""}" data-mode="register">회원가입</button>
          </div>
          <label class="field">
            <span>학교 계정</span>
            <input type="text" id="login-email" placeholder="20261111@haeyeon.ms.kr" autocomplete="username" inputmode="email" />
          </label>
          ${n?`<label class="field">
            <span>이름</span>
            <input type="text" id="login-name" placeholder="홍길동" autocomplete="name" maxlength="20" />
          </label>`:""}
          <label class="field">
            <span>비밀번호</span>
            <input type="password" id="login-password" placeholder="6자 이상" autocomplete="${n?"new-password":"current-password"}" />
          </label>
          ${n?`<label class="field">
            <span>비밀번호 확인</span>
            <input type="password" id="login-password2" placeholder="한 번 더" autocomplete="new-password" />
          </label>`:""}
          <button type="button" class="btn-go" id="login-submit">${n?"가입하기":"로그인"}</button>
          <p class="muted login-hint">예: 20261111@haeyeon.ms.kr<br/>가입 후 학교 메일로 온 인증 링크를 눌러야 로그인됩니다.<br/>인증 메일이 스팸함에 있을 수 있으니 스팸함도 확인해 주세요.</p>
          <p class="warn hidden" id="login-error"></p>
          <p class="ok-msg hidden" id="login-ok"></p>
          <div class="login-verify-actions hidden" id="verify-actions">
            <button type="button" class="link-btn" id="verify-refresh">인증 완료했어요</button>
            <button type="button" class="link-btn" id="verify-resend">인증 메일 다시 받기</button>
          </div>
        </div>
        ${te(J.footer)}
      </div>
    `);const r=p.querySelector("#login-error"),a=p.querySelector("#login-ok"),s=p.querySelector("#verify-actions"),i=p.querySelector("#login-email"),o=p.querySelector("#login-name"),u=p.querySelector("#login-password"),f=p.querySelector("#login-password2"),b=p.querySelector("#login-submit"),m=g=>{a.classList.add("hidden"),r.textContent=g,r.classList.remove("hidden")},l=g=>{r.classList.add("hidden"),a.textContent=g,a.classList.remove("hidden")},h=(g,N)=>{b.disabled=g,g?(b.dataset.label=b.textContent,b.textContent=n?"가입 중…":"로그인 중…"):b.dataset.label&&(b.textContent=b.dataset.label)};p.querySelectorAll("[data-mode]").forEach(g=>{g.addEventListener("click",()=>{e=g.dataset.mode,t()})});const c=g=>{const N=nt(g);K({type:"user_login",message:`로그인: ${N}`,account:g.account,displayName:g.displayName||"",studentId:g.studentId||""}),H()&&K({type:"admin_login",message:"관리자 계정 로그인 — 관리자 모드 자동 활성화",account:g.account}),S("main"),ot(),Be()},y=g=>{l(g.error),s.classList.remove("hidden")},C=async()=>{r.classList.add("hidden"),a.classList.add("hidden"),s.classList.add("hidden"),h(!0);try{if(e==="register"){if(u.value!==((f==null?void 0:f.value)||"")){m("비밀번호 확인이 일치하지 않습니다.");return}const N=await Gn(i.value,u.value,(o==null?void 0:o.value)||"");if(N.needVerify){y(N);return}if(!N.ok){m(N.error);return}c(N.user);return}const g=await Kn(i.value,u.value);if(g.needVerify){y(g);return}if(!g.ok){m(g.error);return}c(g.user)}finally{h(!1)}};b.addEventListener("click",C),[i,o,u,f].filter(Boolean).forEach(g=>{g.addEventListener("keydown",N=>{N.key==="Enter"&&C()})}),(L=p.querySelector("#verify-refresh"))==null||L.addEventListener("click",async()=>{h(!0);const g=await Jn();if(h(!1),g.needVerify){y(g);return}if(!g.ok){m(g.error);return}c(g.user)}),(v=p.querySelector("#verify-resend"))==null||v.addEventListener("click",async()=>{const g=await Yn();if(!g.ok){m(g.error);return}l(g.message),s.classList.remove("hidden")})};t()}function Oa(){const e=ia(),t=nt()||pe()||"",n=et(pe());p.innerHTML=R(`
    <div class="main-screen">
      <button type="button" class="help-btn" data-action="help" aria-label="앱 정보">?</button>
      <div class="main-header">
        <div class="title-block">
          ${ya()}
          <h1 class="app-title">${J.title}</h1>
        </div>
        <p class="app-subtitle">${J.subtitle}</p>
        <p class="main-quote">"${e}"</p>
      </div>
      <div class="main-body">
        <p class="login-user muted">${M(t)}</p>
        <button type="button" class="link-btn" data-action="profile">내 정보 수정</button>
        ${n?'<button type="button" class="link-btn" data-action="logout">로그아웃</button>':""}
        <button type="button" class="go-btn" data-action="grade" aria-label="시작">
          ${ka()}
          <span class="go-text">GO</span>
        </button>
      </div>
      <p class="main-footer">${J.footer}</p>
    </div>
  `),B(p)}function Ra(){const e=D(),t=et(e==null?void 0:e.account);p.innerHTML=R(`
    <div class="stack-screen">
      ${ee()}
      <h2 class="screen-title">내 정보</h2>
      <div class="login-form profile-form">
        <p class="muted login-hint">로그인 계정: ${M((e==null?void 0:e.account)||"")}</p>
        <label class="field">
          <span>이름</span>
          <input type="text" id="profile-name" value="${M((e==null?void 0:e.displayName)||"")}" maxlength="20" />
        </label>
        <label class="field">
          <span>학번 (4자리)</span>
          <input type="text" id="profile-sid" value="${M((e==null?void 0:e.studentId)||"")}" inputmode="numeric" maxlength="4" placeholder="1111" />
        </label>
        <button type="button" class="btn-go" id="profile-save">저장</button>
        ${t?'<button type="button" class="link-btn" data-action="logout">로그아웃</button>':""}
        <p class="warn hidden" id="profile-error"></p>
        <p class="ok-msg hidden" id="profile-ok"></p>
      </div>
      ${z()}
    </div>
  `);const n=p.querySelector("#profile-error"),r=p.querySelector("#profile-ok"),a=p.querySelector("#profile-name"),s=p.querySelector("#profile-sid"),i=p.querySelector("#profile-save");i.addEventListener("click",async()=>{n.classList.add("hidden"),r.classList.add("hidden"),i.disabled=!0;const o=await zn({displayName:a.value,studentId:s.value});if(i.disabled=!1,!o.ok){n.textContent=o.error,n.classList.remove("hidden");return}r.textContent="저장되었습니다.",r.classList.remove("hidden"),K({type:"profile_update",message:`정보 수정: ${nt(o.user)}`,displayName:o.user.displayName,studentId:o.user.studentId})}),B(p)}function tn(){const e=D();return!!(e!=null&&e.account)&&!H()&&!(e!=null&&e.isAdminAccount)&&!String((e==null?void 0:e.account)||"").toLowerCase().includes("@gmail.com")}function Ua(){var r;const e=re(),t=!!((r=D())!=null&&r.account),n=tn();p.innerHTML=R(`
    <div class="stack-screen">
      ${ee()}
      <h2 class="screen-title">앱 정보</h2>
      <div class="info-card">
        <h3>이 앱의 목적</h3>
        <ol>
          <li>데이터 기반의 자기주도적 성적 관리</li>
          <li>미니게임을 통한 스트레스 완화</li>
        </ol>
        <h3>2026학년도 부산 해연중</h3>
        <ul>
          <li>학년 → 과목 → 학기별 점수 입력</li>
          <li>지필·수행 반영비율 자동 합산</li>
          <li>예상 등급·상위 등급 필요 점수 안내</li>
          <li>서로 다른 과목 ${e}개 계산 시 미니게임 1회 해금</li>
          <li>미니게임 이용 후에는 다시 잠금</li>
        </ul>
        <p class="muted">제작: ${J.creator}</p>
        ${H()?'<p class="success"><button type="button" class="link-btn" data-action="admin">관리자 패널 열기</button></p>':""}
      </div>
      ${t?`<div class="info-card account-tools-card">
        <h3>계정</h3>
        <div class="admin-actions">
          <button type="button" class="btn-withdraw" data-action="change-password">비밀번호 변경</button>
          ${n?'<button type="button" class="btn-withdraw" data-action="account-withdraw">계정 탈퇴</button>':""}
        </div>
      </div>`:""}
      ${z()}
      <p class="muted login-hint" style="text-align:center;margin-top:auto;padding:12px 8px 4px">${J.subtitle}</p>
    </div>
  `),B(p)}function Ba(){var t;if(!((t=D())!=null&&t.account)){S("help");return}p.innerHTML=R(`
    <div class="stack-screen">
      ${ee("globe globe-small")}
      <h2 class="screen-title">비밀번호 변경</h2>
      <div class="info-card withdraw-card">
        <label class="withdraw-field">
          <span>현재 비밀번호</span>
          <input type="password" id="pw-current" placeholder="현재 비밀번호" autocomplete="current-password" />
        </label>
        <label class="withdraw-field">
          <span>새 비밀번호</span>
          <input type="password" id="pw-new" placeholder="6자 이상" autocomplete="new-password" />
        </label>
        <label class="withdraw-field">
          <span>새 비밀번호 확인</span>
          <input type="password" id="pw-new2" placeholder="한 번 더" autocomplete="new-password" />
        </label>
        <button type="button" class="btn-withdraw" id="btn-change-pw">변경하기</button>
        <p class="warn hidden" id="pw-error"></p>
        <p class="ok-msg hidden" id="pw-ok"></p>
      </div>
      <div class="nav-row">
        <button type="button" class="link-btn" data-action="help">도움말로</button>
        ${z()}
      </div>
    </div>
  `),B(p);const e=p.querySelector("#btn-change-pw");e==null||e.addEventListener("click",async()=>{var o,u,f;const n=p.querySelector("#pw-error"),r=p.querySelector("#pw-ok"),a=b=>{r==null||r.classList.add("hidden"),n&&(n.textContent=b,n.classList.remove("hidden"))},s=b=>{n==null||n.classList.add("hidden"),r&&(r.textContent=b,r.classList.remove("hidden"))};e.disabled=!0;const i=await Vn(((o=p.querySelector("#pw-current"))==null?void 0:o.value)||"",((u=p.querySelector("#pw-new"))==null?void 0:u.value)||"",((f=p.querySelector("#pw-new2"))==null?void 0:f.value)||"");if(e.disabled=!1,!i.ok){a(i.error||"변경 실패");return}p.querySelector("#pw-current").value="",p.querySelector("#pw-new").value="",p.querySelector("#pw-new2").value="",s("비밀번호가 변경되었습니다.")})}function ja(){if(!tn()){S("help");return}p.innerHTML=R(`
    <div class="stack-screen">
      ${ee("globe globe-small")}
      <h2 class="screen-title">계정 탈퇴</h2>
      <div class="info-card withdraw-card">
        <label class="withdraw-field">
          <span>비밀번호 확인</span>
          <input type="password" id="withdraw-password" placeholder="현재 비밀번호" autocomplete="current-password" />
        </label>
        <button type="button" class="btn-withdraw" id="btn-withdraw">탈퇴하기</button>
        <p class="warn hidden" id="withdraw-error"></p>
      </div>
      <div class="nav-row">
        <button type="button" class="link-btn" data-action="help">도움말로</button>
        ${z()}
      </div>
    </div>
  `),B(p);const e=p.querySelector("#btn-withdraw");e==null||e.addEventListener("click",async()=>{var s;const t=p.querySelector("#withdraw-error"),n=((s=p.querySelector("#withdraw-password"))==null?void 0:s.value)||"",r=i=>{t&&(t.textContent=i,t.classList.remove("hidden"))};if(!window.confirm(`정말 탈퇴할까요?
탈퇴 후 같은 계정으로 다시 회원가입할 수 있습니다.`)||!window.confirm("마지막 확인: 계정 탈퇴를 진행합니다."))return;e.disabled=!0;const a=await Wn(n);if(!a.ok){r(a.error||"탈퇴 실패"),e.disabled=!1;return}sa(),window.alert("탈퇴되었습니다. 다시 회원가입해 주세요."),S("login")})}function Fa(){var u,f,b;if(!H()){S("help");return}const e=Y(),t=jt(),n=e.standardScale,r=e.artsScale,a=t.configured?`Firebase 연결됨 (${t.projectId})`:"Firebase 미설정 — src/firebase-config.js 에 키를 넣어주세요",s=t.isCloudAdmin?"클라우드 관리자 로그인됨 — 전체 기록 조회·설정 저장 가능":"클라우드 전체 기록/설정 수정은 관리자 로그인 후에만 가능합니다.";p.innerHTML=R(`
    <div class="stack-screen admin-screen">
      <h2 class="screen-title">관리자 모드</h2>
      <p class="screen-desc">기기 ID: ${ce()}</p>
      <p class="muted admin-note">${a}</p>
      <p class="muted admin-note">${s}</p>

      <div class="info-card admin-card">
        <h3>저장 공간 (Firestore)</h3>
        <p class="muted admin-note" id="adm-usage">불러오는 중…</p>
        <button type="button" class="btn-secondary" id="adm-usage-refresh">사용량 새로고침</button>
      </div>

      <div class="info-card admin-card">
        <h3>조회</h3>
        <div class="admin-actions">
          <button type="button" class="btn-go" data-action="admin-users">가입 회원명단</button>
          <button type="button" class="btn-go" data-action="admin-logs">전체 활동 기록</button>
        </div>
      </div>

      <div class="info-card admin-card">
        <h3>빠른 이동</h3>
        <div class="admin-actions">
          <button type="button" class="btn-go" data-action="rest">미니게임 허브</button>
          <button type="button" class="game-card" data-action="game-dart">다트</button>
          <button type="button" class="game-card" data-action="game-cricket">크리켓</button>
          <button type="button" class="game-card" data-action="game-breakout">벽돌깨기</button>
        </div>
        <p class="muted">관리자 모드에서는 미니게임을 자유롭게 이용할 수 있습니다.</p>
      </div>

      <div class="info-card admin-card">
        <h3>설정 · 형식</h3>
        <label class="admin-field">
          미니게임 해금에 필요한 과목 수
          <input type="number" id="adm-unlock" min="1" max="50" value="${e.restUnlockUses}" />
        </label>
        <label class="admin-check">
          <input type="checkbox" id="adm-free-games" ${e.freeGames!==!1?"checked":""} />
          관리자 세션에서 게임 자유 이용
        </label>
        <h4>일반 과목 등급 기준 (점 이상)</h4>
        <div class="admin-scale" id="adm-std">
          ${n.map((m,l)=>`
            <label>${m.letter}
              <input type="number" data-scale="std" data-i="${l}" data-letter="${m.letter}" min="0" max="100" value="${m.min}" />
            </label>
          `).join("")}
        </div>
        <h4>예체능 등급 기준 (점 이상)</h4>
        <div class="admin-scale" id="adm-arts">
          ${r.map((m,l)=>`
            <label>${m.letter}
              <input type="number" data-scale="arts" data-i="${l}" data-letter="${m.letter}" min="0" max="100" value="${m.min}" />
            </label>
          `).join("")}
        </div>
        <button type="button" class="btn-go" id="adm-save">설정 저장(클라우드 포함)</button>
      </div>

      <div class="info-card admin-card">
        <h3>게임 피드백</h3>
        <label class="admin-field">
          플레이 후 메모
          <textarea id="adm-feedback" rows="3" placeholder="버그, 난이도, 아이디어…"></textarea>
        </label>
        <button type="button" class="btn-secondary" id="adm-feedback-save">피드백 저장</button>
      </div>

      <div class="nav-row">
        <button type="button" class="link-btn" data-action="main">메인으로</button>
        ${z()}
      </div>
      ${te("ADMIN")}
    </div>
  `),B(p);function i(m){const l=Number(m)||0;return l<1024?`${l} B`:l<1024*1024?`${(l/1024).toFixed(1)} KB`:`${(l/(1024*1024)).toFixed(2)} MB`}async function o(){const m=p.querySelector("#adm-usage");if(!m)return;m.textContent="불러오는 중…";const l=await Bt();if(!l.ok){m.textContent=l.error||"사용량을 불러오지 못했습니다.";return}const h=1,c=(l.estimateBytes||0)/(1024*1024*1024),y=Math.min(100,c/h*100);m.innerHTML=`
      활동 기록 <strong>${l.activityLogs}</strong>건 ·
      회원 <strong>${l.userProfiles}</strong>명 ·
      차단 <strong>${l.blockedAccounts}</strong>건<br/>
      문서 합계 <strong>${l.totalDocs}</strong>개 ·
      예상 용량 <strong>${i(l.estimateBytes)}</strong>
      (무료 약 1GB 중 ~${y.toFixed(3)}%)<br/>
      <span class="muted">실제 Firebase 청구량과 다를 수 있는 추정치입니다.</span>
    `}o(),(u=p.querySelector("#adm-usage-refresh"))==null||u.addEventListener("click",()=>o()),(f=p.querySelector("#adm-save"))==null||f.addEventListener("click",async()=>{var y,C;const m=Number((y=p.querySelector("#adm-unlock"))==null?void 0:y.value),l=!!((C=p.querySelector("#adm-free-games"))!=null&&C.checked),h=[...p.querySelectorAll('[data-scale="std"]')].map(L=>({letter:L.dataset.letter,min:Number(L.value)||0})),c=[...p.querySelectorAll('[data-scale="arts"]')].map(L=>({letter:L.dataset.letter,min:Number(L.value)||0}));Dt({restUnlockUses:Number.isFinite(m)&&m>0?m:8,freeGames:l,standardScale:h,artsScale:c}),window.alert(x()?"설정을 저장했고 클라우드에도 올렸습니다.":"설정을 이 기기에 저장했습니다. (Firebase 미설정)"),S("admin")}),(b=p.querySelector("#adm-feedback-save"))==null||b.addEventListener("click",()=>{var l,h;const m=(h=(l=p.querySelector("#adm-feedback"))==null?void 0:l.value)==null?void 0:h.trim();if(!m){window.alert("내용을 입력하세요.");return}K({type:"game_feedback",message:m}),window.alert("피드백을 저장했습니다."),S("admin")})}function Ha(){var n;if(!H()){S("help");return}p.innerHTML=R(`
    <div class="stack-screen admin-screen">
      <h2 class="screen-title">가입 회원명단</h2>
      <p class="muted admin-note">회원별 활동 기록 · 삭제</p>
      <div class="admin-actions">
        <button type="button" class="btn-secondary" id="adm-refresh-users">새로고침</button>
      </div>
      <div class="admin-user-list" id="adm-users">
        <p class="muted">불러오는 중…</p>
      </div>
      <h3 class="section-heading">영구차단 계정</h3>
      <div class="admin-user-list" id="adm-blocked">
        <p class="muted">불러오는 중…</p>
      </div>
      <div class="nav-row">
        <button type="button" class="link-btn" data-action="admin">관리자 홈</button>
        ${z()}
      </div>
      ${te("ADMIN")}
    </div>
  `),B(p);async function e(){const r=p.querySelector("#adm-blocked");if(!r)return;r.innerHTML='<p class="muted">불러오는 중…</p>';const a=await Ye();if(a.error&&a.accounts.length===0){r.innerHTML=`<p class="warn">${M(a.error)}</p>`;return}if(a.accounts.length===0){r.innerHTML='<p class="muted">차단된 계정이 없습니다.</p>';return}r.innerHTML=a.accounts.map(s=>`
      <article class="admin-user-item admin-blocked-item">
        <span class="admin-blocked-email">${M(s.account)}</span>
        <button type="button" class="btn-secondary adm-unblock"
          data-account="${M(s.account)}">차단 해제</button>
      </article>`).join(""),r.querySelectorAll(".adm-unblock").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.account||"";if(!window.confirm(`${i}
차단을 해제할까요? 다시 가입·로그인할 수 있습니다.`))return;s.disabled=!0;const o=await Xe(i);if(!o.ok){window.alert(o.error||"차단 해제 실패"),s.disabled=!1;return}window.alert("차단 해제되었습니다."),e()})})}async function t(){const r=p.querySelector("#adm-users");r&&(r.innerHTML='<p class="muted">불러오는 중…</p>');const a=await qt();if(r){if(a.error&&a.users.length===0){r.innerHTML=`<p class="warn">${M(a.error)}</p>`;return}if(a.users.length===0)r.innerHTML='<p class="muted">아직 가입한 학생이 없습니다.</p>';else{const s=re();r.innerHTML=`
      <div class="admin-user-head">
        <span>이름</span><span>년도·학번</span><span>과목</span><span>해금</span><span>관리</span>
      </div>
      ${a.users.map(i=>`
        <article class="admin-user-item">
          <span>${M(i.displayName||"-")}</span>
          <span>${M(`${i.year||"-"} ${i.studentId||""}`.trim())}</span>
          <span>${i.uniqueSubjectCount}/${s}</span>
          <span>${i.gameUnlockCount}회</span>
          <span class="admin-user-actions">
            <button type="button" class="btn-secondary adm-user-logs"
              data-account="${M(i.account)}"
              data-name="${M(i.displayName||"")}"
              data-year="${M(i.year||"")}"
              data-sid="${M(i.studentId||"")}">기록</button>
            <button type="button" class="btn-secondary adm-del-user"
              data-uid="${M(i.uid)}"
              data-account="${M(i.account)}"
              data-name="${M(i.displayName||"")}">삭제</button>
          </span>
        </article>`).join("")}
    `,r.querySelectorAll(".adm-user-logs").forEach(i=>{i.addEventListener("click",()=>{S("admin-user-logs",{account:i.dataset.account||"",displayName:i.dataset.name||"",year:i.dataset.year||"",studentId:i.dataset.sid||""})})}),r.querySelectorAll(".adm-del-user").forEach(i=>{i.addEventListener("click",async()=>{const o=i.dataset.name||"",u=i.dataset.account||"";if(!window.confirm(`${o||u} 계정을 삭제할까요?`))return;const f=window.confirm(`영구차단도 같이 할까요?

확인 = 삭제 + 차단 (재가입·로그인 불가)
취소 = 삭제만 (차단 안 함)`);i.disabled=!0;const b=await Ot({uid:i.dataset.uid,account:u,displayName:o,block:f});if(!b.ok){window.alert(b.error||"삭제 실패"),i.disabled=!1;return}window.alert(f?"삭제 + 차단 완료":"삭제만 완료 (차단 안 함)"),t(),e()})})}await e()}}(async()=>{const r="schoolMetricsUnblock_20251413_haeyeon_v2";if(localStorage.getItem(r)){t();return}const a=["20251413@haeyeon.ms.kr"],s=await Ye(),i=new Set((s.accounts||[]).map(u=>u.account));let o=!1;for(const u of a){if(!i.has(u))continue;(await Xe(u)).ok&&(o=!0)}localStorage.setItem(r,"1"),o&&window.alert("20251413@haeyeon.ms.kr 차단을 해제했습니다."),t()})(),(n=p.querySelector("#adm-refresh-users"))==null||n.addEventListener("click",()=>t())}function Va(){var n,r,a;if(!H()){S("help");return}p.innerHTML=R(`
    <div class="stack-screen admin-screen">
      <h2 class="screen-title">전체 활동 기록</h2>
      <p class="muted admin-note"><span id="adm-log-count">불러오는 중…</span></p>
      <div class="admin-actions">
        <button type="button" class="btn-secondary" id="adm-refresh-logs">새로고침</button>
        <button type="button" class="btn-secondary" id="adm-export">내보내기</button>
        <button type="button" class="btn-secondary" id="adm-clear-logs">기록 비우기</button>
      </div>
      <div class="admin-log-list" id="adm-logs">
        <p class="muted">기록을 불러오는 중…</p>
      </div>
      <div class="nav-row">
        <button type="button" class="link-btn" data-action="admin">관리자 홈</button>
        ${z()}
      </div>
      ${te("ADMIN")}
    </div>
  `),B(p);let e=Re();async function t(){const s=p.querySelector("#adm-logs"),i=p.querySelector("#adm-log-count");s&&(s.innerHTML='<p class="muted">불러오는 중…</p>');const o=await lt();e=o.logs,i&&(i.textContent=`${e.length}건 · ${o.source}${o.error?" · 오류":""}`),s&&(s.innerHTML=nn(e.slice(0,120),{showWho:!0}))}t(),(n=p.querySelector("#adm-refresh-logs"))==null||n.addEventListener("click",()=>t()),(r=p.querySelector("#adm-export"))==null||r.addEventListener("click",async()=>{const s=Ut(e);try{await navigator.clipboard.writeText(s),window.alert("기록이 클립보드에 복사되었습니다.")}catch{window.prompt("아래 내용을 복사하세요",s)}}),(a=p.querySelector("#adm-clear-logs"))==null||a.addEventListener("click",async()=>{window.confirm("로컬+클라우드 활동 기록을 비울까요?")&&(await Rt({cloud:!0}),S("admin-logs"))})}function Wa({account:e,displayName:t,year:n,studentId:r}={}){var i;if(!H()){S("help");return}if(!e){S("admin-users");return}const a=[t,n,r].filter(Boolean).join(" · ")||e;p.innerHTML=R(`
    <div class="stack-screen admin-screen">
      <h2 class="screen-title">회원 활동 기록</h2>
      <p class="muted admin-note">${M(a)}</p>
      <p class="muted admin-note">${M(e)}</p>
      <p class="muted admin-note"><span id="adm-user-log-count">불러오는 중…</span></p>
      <div class="admin-actions">
        <button type="button" class="btn-secondary" id="adm-refresh-user-logs">새로고침</button>
      </div>
      <div class="admin-log-list" id="adm-user-logs">
        <p class="muted">기록을 불러오는 중…</p>
      </div>
      <div class="nav-row">
        <button type="button" class="link-btn" data-action="admin-users">회원명단으로</button>
        <button type="button" class="link-btn" data-action="admin">관리자 홈</button>
      </div>
      ${te("ADMIN")}
    </div>
  `),B(p);async function s(){const o=p.querySelector("#adm-user-logs"),u=p.querySelector("#adm-user-log-count");o&&(o.innerHTML='<p class="muted">불러오는 중…</p>');const f=await lt(),b=Ga(f.logs,e);u&&(u.textContent=`${b.length}건 · ${f.source}${f.error?" · 오류":""}`),o&&(o.innerHTML=nn(b.slice(0,200),{showWho:!1}))}s(),(i=p.querySelector("#adm-refresh-user-logs"))==null||i.addEventListener("click",()=>s())}function Ga(e,t){const n=String(t||"").trim().toLowerCase();return n?(e||[]).filter(r=>String(r.account||"").trim().toLowerCase()===n):[]}function nn(e,{showWho:t=!0}={}){return e.length?e.map(n=>{const a=[n.year,n.studentId,n.displayName].filter(o=>o&&o!=="admin").join(" · ")||n.account||n.deviceId||"",s=Xa(n);return`
      <article class="admin-log-item">
        <header>${t?`${M(a)} · ${M(Lt(n.type))} · ${$t(n.at)}`:`${M(Lt(n.type))} · ${$t(n.at)}`}</header>
        <p>${M(n.message||"")}</p>
        ${s?`<pre>${M(s)}</pre>`:""}
      </article>`}).join(""):'<p class="muted">아직 기록이 없습니다.</p>'}function Lt(e){return{calc:"성적 계산",user_login:"로그인",user_withdraw:"계정 탈퇴",password_change:"비밀번호 변경",admin_login:"관리자 로그인",admin_settings:"설정 변경",admin_clear_logs:"기록 초기화",admin_delete_user:"계정 삭제",admin_unblock_user:"차단 해제",game_open:"미니게임",game_feedback:"게임 피드백",profile_update:"정보 수정"}[e]||e||"기록"}function an(e,t){var a,s;const n=String(e||""),r=n.match(/^(\d+)-(.+)-(\d+)-(\d+)$/);if(r){const i=Number(r[1]),o=r[2],u=Number(r[3]),f=Number(r[4]),b=(a=Qe(i,o,u)[f])==null?void 0:a.label;if(b)return b}if(t!=null&&t.grade&&(t!=null&&t.subject)&&(t==null?void 0:t.semester)!=null){const i=n.match(/(\d+)$/);if(i){const o=(s=Qe(Number(t.grade),t.subject,Number(t.semester))[Number(i[1])])==null?void 0:s.label;if(o)return o}}return n}function Ka(e){if(!(e!=null&&e.grade)||!(e!=null&&e.subject)||(e==null?void 0:e.semester)==null)return null;const t=dt(Number(e.grade),e.subject,Number(e.semester));if(!t.length)return null;const n={};for(const r of t)n[r.key]="";if(Array.isArray(e.scoreLines))for(const r of e.scoreLines){if(r.key&&r.key in n){n[r.key]=r.score;continue}const a=t.find(s=>s.label===r.label);a&&(n[a.key]=r.score)}else if(e.scores&&typeof e.scores=="object")for(const[r,a]of Object.entries(e.scores))r in n&&(n[r]=a);else return null;return{items:t,scores:n}}function za(e){let t=e==null?void 0:e.needed;if((t==null?void 0:t.needed)==null||!(t!=null&&t.targetLetter)){const n=Ka(e);if(n){const r=ft(n.items,n.scores);t=Qt(n.items,n.scores,r,e.subject)}}return(t==null?void 0:t.needed)!=null&&(t!=null&&t.targetLetter)?`한 단계 상위 ${ne(t.targetLetter)} → 남은 항목 평균 ${t.needed}점 이상`:(t==null?void 0:t.message)==="이미 최고 등급입니다."?"한 단계 상위 등급 없음 (이미 최고 등급)":(t==null?void 0:t.message)==="모든 항목이 입력되었습니다."?"남은 항목 없음 (전부 입력됨)":e!=null&&e.neededLine?e.neededLine:""}function Ja(e,t){const n=e.label||an(e.key,t);return e.missing||e.score===null||e.score===void 0||e.score===""?`${n}: 미입력`:`${n}: ${e.score}점`}function Ya(e){if((e==null?void 0:e.grade)!=null&&(e!=null&&e.subject)&&(e==null?void 0:e.semester)!=null){const t=dt(Number(e.grade),e.subject,Number(e.semester));if(t.length){const n=new Map,r=new Map;if(Array.isArray(e.scoreLines))for(const a of e.scoreLines)a.key&&n.set(a.key,a),a.label&&r.set(a.label,a);if(e.scores&&typeof e.scores=="object")for(const[a,s]of Object.entries(e.scores))n.set(a,{key:a,score:s,missing:s===""||s==null});return t.map(a=>{const s=n.get(a.key)||r.get(a.label);if(!s||s.missing||s.score===""||s.score==null)return{key:a.key,label:a.label,weight:a.weight,score:null,missing:!0};const i=Number(s.score);return Number.isFinite(i)?{key:a.key,label:a.label,weight:a.weight,score:i,missing:!1}:{key:a.key,label:a.label,weight:a.weight,score:null,missing:!0}})}}return Array.isArray(e==null?void 0:e.scoreLines)&&e.scoreLines.length?e.scoreLines:e!=null&&e.scores&&typeof e.scores=="object"?Object.entries(e.scores).map(([t,n])=>({key:t,label:an(t,e),score:n===""||n==null?null:Number(n),missing:n===""||n==null||!Number.isFinite(Number(n))})):[]}function Xa(e){const t=e==null?void 0:e.detail;if(!t)return"";if(typeof t=="string")return t;const n=[],r=Ya(t);for(const s of r)n.push(Ja(s,t));t.rounded!=null&&n.push(`합계(반올림): ${t.rounded}점`),t.letter&&n.push(`현재 등급: ${ne(t.letter)}`);const a=za(t);return a&&n.push(a),n.join(`
`)}function M(e){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function $t(e){try{const t=new Date(e);return`${t.getMonth()+1}/${t.getDate()} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`}catch{return e}}function Qa(){const e=Ae(),t=Wt();p.innerHTML=R(`
    <div class="stack-screen grade-screen">
      ${ee()}
      <h2 class="screen-title">자신의 학년을 선택하세요</h2>
      <div class="grade-list">
        <button type="button" class="grade-btn grade-1" data-action="pick-grade-1">1학년</button>
        <button type="button" class="grade-btn grade-2" data-action="pick-grade-2">2학년</button>
        <button type="button" class="grade-btn grade-3" data-action="pick-grade-3">3학년</button>
      </div>
      ${e?'<button type="button" class="rest-btn" data-action="rest">휴식 · 미니게임</button>':`<p class="unlock-hint">${t}</p>`}
      ${z()}
      ${te(J.subtitle)}
    </div>
  `),B(p)}function Za({grade:e}){if(!e||!Se(e)){S("grade");return}G=e;const t=Se(e),n=la(e);p.innerHTML=R(`
    <div class="stack-screen ${Zt(e)}">
      ${ee()}
      <h2 class="screen-title">${t.label} 과목 선택</h2>
      ${t.note?`<p class="screen-note">${t.note}</p>`:""}
      ${Yt()}
      <div class="subject-list">
        ${n.map(r=>`<button type="button" class="subject-btn" data-action="pick-subject-${encodeURIComponent(r)}">${r}</button>`).join("")}
      </div>
      <div class="nav-row">
        <button type="button" class="link-btn" data-action="grade">학년 선택으로</button>
        ${z()}
      </div>
      ${te(J.subtitle)}
    </div>
  `),B(p),Xt(p)}function er({grade:e,subject:t,semester:n}){if(!e||!t||!n){S("subject",{grade:G});return}G=e,oe=t,Z=n;const r=Se(e),a=Gt(e,t),s=dt(e,t,n),i=yt(e,t,n),o={},u=a.length>1?`<div class="semester-tabs">
          ${a.map(l=>`<button type="button" class="semester-tab ${l===n?"active":""}" data-action="pick-semester-${l}">${yt(e,t,l)}</button>`).join("")}
        </div>`:`<p class="semester-only">${i}</p>`;p.innerHTML=R(`
    <div class="stack-screen calculator-screen ${Zt(e)}">
      ${ee("globe globe-small")}
      <h2 class="screen-title subject-title">${t}</h2>
      <p class="screen-desc">${r.label} · ${i}${mt(t)?" · 예체능(A·B·C)":" · 일반(A~E)"}</p>
      ${Yt(t)}
      ${u}
      <form id="calc-form" class="calc-form"></form>
      <button type="submit" form="calc-form" class="btn-calc">계산하기</button>
      <div id="calc-result" class="calc-result hidden"></div>
      <div class="nav-row">
        <button type="button" class="link-btn" data-action="subject">과목 선택으로</button>
        ${z()}
      </div>
      ${te(J.subtitle)}
    </div>
  `);const f=p.querySelector("#calc-form");let b="";for(const l of s){if(l.kind!==b){b=l.kind;const c=document.createElement("h3");c.className="section-heading",c.textContent=l.kind==="exam"?"지필고사":"수행평가",f.appendChild(c)}const h=document.createElement("label");h.className="score-row",h.innerHTML=`
      <span>${l.label} <em>${l.weight}%</em></span>
      <input type="number" min="0" max="100" step="0.1" inputmode="decimal"
        name="${l.key}" placeholder="점수" />
    `,f.appendChild(h)}const m=p.querySelector("#calc-result");f.addEventListener("submit",l=>{var j,V,F,U,W,X,Q,k,I;l.preventDefault();const h=new FormData(f);for(const $ of s)o[$.key]=h.get($.key);const c=wa(s,o,t);if(!c){m.classList.remove("hidden"),m.innerHTML='<p class="warn">최소 1개 이상 점수를 입력하세요.</p>';return}const y=na(t),C=s.map($=>{const d=o[$.key];if(d===""||d===null||d===void 0)return{key:$.key,label:$.label,weight:$.weight,score:null,missing:!0};const w=Number(d);return Number.isFinite(w)?{key:$.key,label:$.label,weight:$.weight,score:w,missing:!1}:{key:$.key,label:$.label,weight:$.weight,score:null,missing:!0}});let L="";((j=c.needed)==null?void 0:j.needed)!=null&&((V=c.needed)!=null&&V.targetLetter)?L=`한 단계 상위 ${ne(c.needed.targetLetter)} → 남은 항목 평균 ${c.needed.needed}점 이상`:((F=c.needed)==null?void 0:F.message)==="이미 최고 등급입니다."?L="한 단계 상위 등급 없음 (이미 최고 등급)":((U=c.needed)==null?void 0:U.message)==="모든 항목이 입력되었습니다."?L="남은 항목 없음 (전부 입력됨)":(W=c.needed)!=null&&W.message&&(L=c.needed.message),K({type:"calc",message:`${e}학년 ${t} (${i}) → ${c.rounded}점 · 현재 ${ne(c.letter)}`,detail:{grade:e,subject:t,semester:n,semLabel:i,scoreLines:C,rounded:c.rounded,letter:c.letter,average:c.average,needed:c.needed?{targetLetter:c.needed.targetLetter,needed:c.needed.needed,message:c.needed.message}:null,neededLine:L}});let v="";((X=c.needed)==null?void 0:X.needed)!=null?v=`<p>한 단계 상위 <strong>${ne(c.needed.targetLetter)}</strong> → 남은 항목 평균 <strong>${c.needed.needed}점</strong> 이상</p>`:((Q=c.needed)==null?void 0:Q.message)==="이미 최고 등급입니다."?v="<p>한 단계 상위 등급 없음 (이미 최고 등급)</p>":((k=c.needed)==null?void 0:k.message)==="모든 항목이 입력되었습니다."?v="<p>남은 항목 없음 (전부 입력됨)</p>":(I=c.needed)!=null&&I.message&&(v=`<p>${c.needed.message}</p>`);let g="";if(c.projection.remainingCount>0&&c.letter===c.projLetter){const $=ne(c.letter);let d="";c.confirmMin&&(c.confirmMin.minScore<=0?d=`<p>남은 항목이 <strong>0점</strong>이어도 ${$} 유지</p>`:d=`<p>남은 항목 각각 최소 <strong>${c.confirmMin.minScore}점</strong> 이상이면 ${$} 유지</p>`),g=`
        <p><strong>${$} 확정입니다.</strong></p>
        ${d}
      `}let N="";pa(c)&&(N=`<p class="cheer-msg">${ba()}</p>`);let O="";y.justUnlocked?O=`<p class="success">서로 다른 과목 ${re()}개 달성! 학년 선택에서 휴식 미니게임 이용</p>`:Ae()?O='<p class="success">휴식 미니게임 이용 가능 (학년 선택 화면)</p>':y.isNew?O=`<p class="muted">${Wt()}</p>`:O='<p class="muted">이미 계산한 과목입니다. 다른 과목을 계산하면 해금에 가까워져요.</p>',m.classList.remove("hidden"),m.innerHTML=`
      <h3>${t} 결과</h3>
      <p>총점(반올림) <strong>${c.rounded}점</strong> · 현재 <strong>${ne(c.letter)}</strong></p>
      ${v}
      <p class="muted">가중 평균 ${c.average.toFixed(1)}점</p>
      <p>남은 항목 100점 시 <strong>${c.projRounded}점</strong> · <strong>${ne(c.projLetter)}</strong></p>
      ${g}
      ${N}
      ${O}
    `}),B(p),Xt(p)}function tr(){if(!Ae()){S("grade");return}p.innerHTML=R(`
    <div class="stack-screen">
      ${ee()}
      <h2 class="screen-title">휴식 · 미니게임</h2>
      <div class="game-list">
        <button type="button" class="game-card" data-action="game-dart">다트 게임</button>
        <button type="button" class="game-card" data-action="game-cricket">크리켓 게임</button>
        <button type="button" class="game-card" data-action="game-breakout">벽돌깨기</button>
      </div>
      <div class="nav-row">
        <button type="button" class="link-btn" data-action="grade">학년 선택으로</button>
        ${z()}
      </div>
      ${te(J.subtitle)}
    </div>
  `),B(p)}function Ke(e){if(!Ae()){S("grade");return}K({type:"game_open",message:`미니게임 시작: ${e}${Ee()?" (관리자)":""}`,detail:{type:e}}),p.innerHTML=R('<div id="game-root"></div>',"game-screen");const t=p.querySelector("#game-root"),n={onBack:()=>S("rest"),onMain:()=>{G=null,oe=null,Z=null,S("main")}};e==="dart"?me=$a(t,n)??null:e==="cricket"?me=_a(t,n)??null:e==="breakout"&&(me=xa(t,n)??null)}
