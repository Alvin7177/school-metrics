(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const At=8,J={title:"SCHOOL METRICS",subtitle:"철저한 내신관리 시스템",footer:"for 해연중 학생들",creator:"2210 박민호"},ye={apiKey:"AIzaSyB7YJBfYa9zGnUvLD4DFgR5KLiNKuluHJM",authDomain:"school-metrics-fdee3.firebaseapp.com",projectId:"school-metrics-fdee3",storageBucket:"school-metrics-fdee3.firebasestorage.app",messagingSenderId:"378255554733",appId:"1:378255554733:web:01b06dca5b5307860eae24",measurementId:"G-0BL416S3QD"},ve="alyssabell729@gmail.com",dn=[ve,"20251413@haeyeon.ms.kr"];function C(){return!!(ye.apiKey&&ye.projectId&&ye.appId)}function Le(e){return String(e||"").trim().toLowerCase()===ve.toLowerCase()}function Ze(e){const t=String(e||"").trim().toLowerCase();return dn.some(n=>n.toLowerCase()===t)}const un="https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js",P="https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js",ee="https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";let he=null,Me=null,we=null,Ie=null;async function Et(){return C()?he||(Ie||(Ie=(async()=>{const{initializeApp:e,getApps:t}=await import(un);return he=t().length?t()[0]:e(ye),he})().catch(e=>(console.warn("[firebase] app init failed",e),Ie=null,he=null,null))),Ie):null}async function T(){if(!C())return null;if(await ce(),Me)return Me;const e=await Et();if(!e)return null;const{getFirestore:t}=await import(P);return Me=t(e),Me}async function ce(){if(!C())return null;if(we)return we;const e=await Et();if(!e)return null;const{getAuth:t,setPersistence:n,browserLocalPersistence:a}=await import(ee);we=t(e);try{await n(we,a)}catch(r){console.warn("[firebase] auth persistence",r)}return we}function De(e){const t=(e==null?void 0:e.code)||"";return{"auth/email-already-in-use":"이미 가입된 계정입니다. 로그인하세요.","auth/invalid-email":"이메일 형식이 올바르지 않습니다.","auth/weak-password":"비밀번호는 6자 이상이어야 합니다.","auth/user-not-found":"가입되지 않은 계정입니다. 먼저 회원가입하세요.","auth/wrong-password":"비밀번호가 틀렸습니다.","auth/invalid-credential":"이메일 또는 비밀번호가 올바르지 않습니다.","auth/too-many-requests":"시도가 너무 많습니다. 잠시 후 다시 시도하세요.","auth/network-request-failed":"네트워크 오류입니다. 연결을 확인하세요.","auth/operation-not-allowed":"Firebase에서 이메일/비밀번호 로그인을 켜야 합니다.","auth/missing-email":"이메일을 입력하세요.","auth/requires-recent-login":"보안을 위해 비밀번호를 다시 입력한 뒤 탈퇴해 주세요."}[t]||(e==null?void 0:e.message)||"인증에 실패했습니다."}async function fn(e,t){const n=await ce();if(!n)throw new Error("Firebase가 설정되지 않았습니다.");const{createUserWithEmailAndPassword:a,sendEmailVerification:r}=await import(ee);try{const s=await a(n,e,t);try{await r(s.user)}catch(i){console.warn("[firebase] verification mail",i)}return s.user}catch(s){throw s.friendlyMessage=De(s),s}}async function mn(e,t){const n=await ce();if(!n)throw new Error("Firebase가 설정되지 않았습니다.");const{signInWithEmailAndPassword:a}=await import(ee);try{return(await a(n,e,t)).user}catch(r){throw r.friendlyMessage=De(r),r}}async function re(){const e=await ce();if(!e)return;const{signOut:t}=await import(ee);await t(e)}async function bn(e){const t=await ce();if(!(t!=null&&t.currentUser)){const i=new Error("로그인이 필요합니다.");throw i.friendlyMessage="로그인이 필요합니다.",i}const{EmailAuthProvider:n,reauthenticateWithCredential:a,deleteUser:r}=await import(ee),s=t.currentUser;try{const i=n.credential(s.email,e);await a(s,i),await r(s)}catch(i){throw i.friendlyMessage=De(i),i}}async function pn(e,t){const n=await ce();if(!(n!=null&&n.currentUser)){const o=new Error("로그인이 필요합니다.");throw o.friendlyMessage="로그인이 필요합니다.",o}const{EmailAuthProvider:a,reauthenticateWithCredential:r,updatePassword:s}=await import(ee),i=n.currentUser;try{const o=a.credential(i.email,e);await r(i,o),await s(i,t)}catch(o){throw o.friendlyMessage=De(o),o}}async function _e(){const e=await ce();if(!e)return null;if(e.currentUser)return e.currentUser;const{onAuthStateChanged:t}=await import(ee);return new Promise(n=>{const a=t(e,r=>{a(),n(r||null)})})}async function gn(){const e=await _e();return e?(await e.reload(),e):null}async function hn(){const e=await _e();if(!e)throw new Error("로그인된 사용자가 없습니다.");const{sendEmailVerification:t}=await import(ee);await t(e)}async function wn(e){const t=await _e();if(!t)return;const{updateProfile:n}=await import(ee);await n(t,e)}async function Nt(e,t){if(!e)return!1;const n=await T();if(!n)return!1;const{doc:a,setDoc:r,serverTimestamp:s}=await import(P),i={...t};return Object.keys(i).forEach(o=>{i[o]===void 0&&delete i[o]}),await r(a(n,"userProfiles",e),{...i,updatedAt:s()},{merge:!0}),!0}async function yn(e){if(!e)return null;const t=await T();if(!t)return null;const{doc:n,getDoc:a}=await import(P),r=await a(n(t,"userProfiles",e));if(!r.exists())return null;const s=r.data();return delete s.updatedAt,s}async function kn(){const e=await T();if(!e)return[];const{collection:t,getDocs:n}=await import(P);return(await n(t(e,"userProfiles"))).docs.map(r=>({id:r.id,uid:r.id,...r.data()}))}async function Mt(e){if(!e)return!1;const t=await T();if(!t)return!1;const{doc:n,deleteDoc:a}=await import(P);return await a(n(t,"userProfiles",e)),!0}async function vn(e){const t=String(e||"").trim().toLowerCase();if(!t)return!1;const n=await T();if(!n)return!1;const{doc:a,setDoc:r,serverTimestamp:s}=await import(P);return await r(a(n,"blockedAccounts",t),{account:t,blockedAt:s()}),!0}async function Sn(e){const t=String(e||"").trim().toLowerCase();if(!t)return!1;const n=await T();if(!n)return!1;const{doc:a,deleteDoc:r}=await import(P);return await r(a(n,"blockedAccounts",t)),!0}async function $n(){const e=await T();if(!e)return[];const{collection:t,getDocs:n}=await import(P);return(await n(t(e,"blockedAccounts"))).docs.map(r=>{const s=r.data()||{};return{id:r.id,account:String(s.account||r.id||"").toLowerCase()}}).filter(r=>r.account).sort((r,s)=>r.account.localeCompare(s.account))}async function It(e){const t=String(e||"").trim().toLowerCase();if(!t)return!1;const n=await T();if(!n)return!1;const{doc:a,getDoc:r}=await import(P);try{return(await r(a(n,"blockedAccounts",t))).exists()}catch(s){return console.warn("[firebase] blocked check",s),!1}}function Ue(e){return String(e||"").trim().toLowerCase()}async function Ln(e){const t=Ue(e);if(!t)return null;const n=await T();if(!n)return null;const{doc:a,getDoc:r}=await import(P);try{const s=await r(a(n,"activeSessions",t));return s.exists()?s.data():null}catch(s){return console.warn("[firebase] get active session",s),null}}async function ze(e,t,n=null){const a=Ue(e);if(!a||!t)return{ok:!1,error:"세션 정보가 없습니다."};const r=await T();if(!r)return{ok:!1,error:"Firebase가 설정되지 않았습니다."};const{doc:s,setDoc:i,serverTimestamp:o}=await import(P);return await i(s(r,"activeSessions",a),{account:a,deviceId:t,uid:n||null,updatedAt:o()}),{ok:!0}}async function An(e,t){var o;const n=Ue(e);if(!n||!t)return!1;const a=await T();if(!a)return!1;const{doc:r,getDoc:s,deleteDoc:i}=await import(P);try{const b=r(a,"activeSessions",n),f=await s(b);return f.exists()?((o=f.data())==null?void 0:o.deviceId)!==t?!1:(await i(b),!0):!0}catch(b){return console.warn("[firebase] release session",b),!1}}async function En(e,t){const n=Ue(e);if(!n)return()=>{};const a=await T();if(!a)return()=>{};const{doc:r,onSnapshot:s}=await import(P);return s(r(a,"activeSessions",n),i=>{t(i.exists()?i.data():null)},i=>console.warn("[firebase] watch session",i))}async function Nn(e){const t=await T();if(!t)return null;const{collection:n,addDoc:a,serverTimestamp:r}=await import(P),s={...e};return Object.keys(s).forEach(o=>{s[o]===void 0&&delete s[o]}),(await a(n(t,"activityLogs"),{...s,createdAt:r()})).id}async function Mn(e=200){const t=await T();if(!t)return[];const{collection:n,query:a,orderBy:r,limit:s,getDocs:i}=await import(P),o=a(n(t,"activityLogs"),r("at","desc"),s(e));return(await i(o)).docs.map(f=>({id:f.id,...f.data()}))}async function ue(e){const t=await T();if(!t)return 0;const{collection:n,getCountFromServer:a}=await import(P),r=await a(n(t,e));return Number(r.data().count)||0}async function In(){const[e,t,n,a,r,s]=await Promise.all([ue("activityLogs"),ue("userProfiles"),ue("blockedAccounts"),ue("adminSettings"),ue("deviceBindings"),ue("activeSessions")]),i=e+t+n+a+r+s,o=e*900+t*450+n*150+a*800+r*200+s*200;return{activityLogs:e,userProfiles:t,blockedAccounts:n,adminSettings:a,deviceBindings:r,activeSessions:s,totalDocs:i,estimateBytes:o}}async function xn(){const e=await T();if(!e)return 0;const{collection:t,getDocs:n,deleteDoc:a,query:r,limit:s}=await import(P);let i=0;for(;;){const o=await n(r(t(e,"activityLogs"),s(100)));if(o.empty||(await Promise.all(o.docs.map(b=>a(b.ref))),i+=o.size,o.size<100))break}return i}async function Cn(e){const t=await T();if(!t)return!1;const{doc:n,setDoc:a,serverTimestamp:r}=await import(P),s={...e};return Object.keys(s).forEach(i=>{s[i]===void 0&&delete s[i]}),await a(n(t,"adminSettings","global"),{...s,updatedAt:r()}),!0}async function qn(){const e=await T();if(!e)return null;const{doc:t,getDoc:n}=await import(P),a=await n(t(e,"adminSettings","global"));if(!a.exists())return null;const r=a.data();return delete r.updatedAt,r}const Pn="modulepreload",Tn=function(e,t){return new URL(e,t).href},pt={},xt=function(t,n,a){let r=Promise.resolve();if(n&&n.length>0){let i=function(p){return Promise.all(p.map(d=>Promise.resolve(d).then(c=>({status:"fulfilled",value:c}),c=>({status:"rejected",reason:c}))))};const o=document.getElementsByTagName("link"),b=document.querySelector("meta[property=csp-nonce]"),f=(b==null?void 0:b.nonce)||(b==null?void 0:b.getAttribute("nonce"));r=i(n.map(p=>{if(p=Tn(p,a),p in pt)return;pt[p]=!0;const d=p.endsWith(".css"),c=d?'[rel="stylesheet"]':"";if(!!a)for(let w=o.length-1;w>=0;w--){const x=o[w];if(x.href===p&&(!d||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${c}`))return;const l=document.createElement("link");if(l.rel=d?"stylesheet":Pn,d||(l.as="script"),l.crossOrigin="",l.href=p,f&&l.setAttribute("nonce",f),document.head.appendChild(l),d)return new Promise((w,x)=>{l.addEventListener("load",w),l.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${p}`)))})}))}function s(i){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=i,window.dispatchEvent(o),!o.defaultPrevented)throw i}return r.then(i=>{for(const o of i||[])o.status==="rejected"&&s(o.reason);return t().catch(s)})},gt="schoolMetricsDeviceId";function de(){let e=localStorage.getItem(gt);return e||(e=`dev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,localStorage.setItem(gt,e)),e}const Ae="schoolMetricsUserAccount",Dn=new Set(["2024","2025","2026"]),_n=/^(\d{4})(\d{4})@haeyeon\.ms\.kr$/i,ht=6,Un=1440*60*1e3,jn=120*1e3;let ke=null,Ce=null,fe="",qe=null;function Ct(e){return String(e||"").trim().toLowerCase().replace(/\uFF20/g,"@").replace(/[\u200B-\u200D\uFEFF]/g,"").replace(/\s+/g,"")}function Bn(e){const n=Ct(e).match(_n);if(!n)return{ok:!1,error:"해연중 계정(예: 20261111@haeyeon.ms.kr) 형식으로 입력하세요."};const a=n[1],r=n[2],s=Pe(r);return s.ok?Dn.has(a)?{ok:!0,account:`${a}${s.studentId}@haeyeon.ms.kr`,year:a,studentId:s.studentId,grade:s.grade,classNo:s.classNo,number:s.number,isAdminAccount:!1}:{ok:!1,error:"년도는 2024, 2025, 2026만 가능합니다."}:s}function je(e){const t=Ct(e);return Le(t)||t===ve.toLowerCase()?{ok:!0,account:ve.toLowerCase(),year:"admin",studentId:"admin",grade:0,classNo:0,number:0,isAdminAccount:!0}:t.includes("@")&&!t.endsWith("@haeyeon.ms.kr")?{ok:!1,error:"해연중 학교 계정(@haeyeon.ms.kr)만 사용할 수 있습니다."}:Bn(t)}function Pe(e){const t=String(e||"").trim();if(!/^\d{4}$/.test(t))return{ok:!1,error:"학번은 숫자 4자리여야 합니다. (예: 1111)"};const n=t[0],a=t[1],r=Number(t.slice(2));return["1","2","3"].includes(n)?"12345678".includes(a)?!Number.isInteger(r)||r<1||r>35?{ok:!1,error:"번호는 01~35만 가능합니다."}:{ok:!0,studentId:t,grade:Number(n),classNo:Number(a),number:r}:{ok:!1,error:"학번 둘째 자리(반)는 1~8만 가능합니다."}:{ok:!1,error:"학번 첫 자리(학년)는 1·2·3만 가능합니다."}}function qt(e){const t=String(e||"").trim().replace(/\s+/g," ");return t.length<2?{ok:!1,error:"이름은 2글자 이상 입력하세요."}:t.length>20?{ok:!1,error:"이름은 20글자 이하로 입력하세요."}:{ok:!0,displayName:t}}function Se(e){return String(e||"").length<ht?{ok:!1,error:`비밀번호는 ${ht}자 이상이어야 합니다.`}:{ok:!0}}function et(e){return localStorage.setItem(Ae,JSON.stringify(e)),e}function Pt(e,t={}){return{account:e.account,year:e.year,studentId:e.studentId,grade:e.grade,classNo:e.classNo,number:e.number,displayName:t.displayName||"",loggedInAt:new Date().toISOString(),viaPassword:!0,...t}}function D(){try{const e=localStorage.getItem(Ae);if(!e)return null;const t=JSON.parse(e);return t!=null&&t.account&&je(t.account).ok?t:null}catch{return null}}function Tt(){return!!D()}function pe(){var e;return((e=D())==null?void 0:e.account)||null}function Fn(){var e;return((e=D())==null?void 0:e.displayName)||""}function Rn(){var e;return((e=D())==null?void 0:e.studentId)||""}function tt(e=D()){if(!e)return"";const t=[];return e.year&&e.year!=="admin"&&t.push(String(e.year)),e.studentId&&e.studentId!=="admin"&&t.push(e.studentId),e.displayName&&t.push(e.displayName),t.join(" · ")||e.account||""}function On(){var e;return((e=D())==null?void 0:e.year)||""}function ge(){if(typeof ke=="function")try{ke()}catch{}ke=null,Ce&&(clearInterval(Ce),Ce=null),fe="",qe=null}function Hn(e){const t=e==null?void 0:e.updatedAt;if(!t)return 0;if(typeof t.toMillis=="function")return t.toMillis();if(typeof t.seconds=="number")return t.seconds*1e3;const n=Date.parse(String(t));return Number.isFinite(n)?n:0}function Gn(e,t){if(!(e!=null&&e.deviceId)||e.deviceId===t)return!1;const n=Hn(e);return!(n>0&&Date.now()-n>Un)}async function Wn(e,t=null){const n=String(e||"").trim().toLowerCase();if(!n||!C()||fe===n&&ke)return;ge(),fe=n,qe=t||null;const a=de();ke=await En(n,r=>{(!r||r.deviceId!==a)&&ze(n,a,qe).catch(()=>{})}),Ce=setInterval(()=>{fe&&ze(fe,a,qe).catch(()=>{})},jn)}async function Dt(e,t){const n=de(),a=await Ln(e);return Gn(a,n)?{ok:!1,error:"다른 기기에서 이미 로그인되어 있습니다. 그 기기에서 로그아웃한 뒤 다시 시도하세요."}:(await ze(e,n,t),await Wn(e,t),{ok:!0})}async function Kn(){const e=D(),t=(e==null?void 0:e.account)||fe,n=de();if(ge(),t)try{await An(t,n)}catch(a){console.warn("[auth] release session",a)}localStorage.removeItem(Ae);try{await re()}catch{}}async function Vn(e,t,n){if(!C())return{ok:!1,error:"Firebase 설정이 없습니다."};const a=D();if(!(a!=null&&a.account))return{ok:!1,error:"로그인이 필요합니다."};if(!Se(e).ok)return{ok:!1,error:"현재 비밀번호를 확인해 주세요."};const s=Se(t);if(!s.ok)return s;if(String(t)!==String(n||""))return{ok:!1,error:"새 비밀번호 확인이 일치하지 않습니다."};if(String(e)===String(t))return{ok:!1,error:"현재 비밀번호와 다른 비밀번호를 입력하세요."};try{await pn(e,t);try{const{logActivity:i}=await xt(async()=>{const{logActivity:o}=await Promise.resolve().then(()=>Gt);return{logActivity:o}},[],import.meta.url);await i({type:"password_change",message:"비밀번호 변경",account:a.account,displayName:a.displayName||"",studentId:a.studentId||"",year:a.year||""})}catch(i){console.warn("[auth] password log",i)}return{ok:!0}}catch(i){return{ok:!1,error:i.friendlyMessage||i.message||"비밀번호 변경 실패"}}}async function zn(e){if(!C())return{ok:!1,error:"Firebase 설정이 없습니다."};const t=D();if(!(t!=null&&t.account))return{ok:!1,error:"로그인이 필요합니다."};if(t.isAdminAccount||Le(t.account))return{ok:!1,error:"이 계정은 탈퇴할 수 없습니다."};const n=Se(e);if(!n.ok)return n;try{try{const{logActivity:a}=await xt(async()=>{const{logActivity:r}=await Promise.resolve().then(()=>Gt);return{logActivity:r}},void 0,import.meta.url);await a({type:"user_withdraw",message:`계정 탈퇴: ${t.displayName||""} ${t.account}`.trim(),account:t.account,displayName:t.displayName||"",studentId:t.studentId||"",year:t.year||""})}catch(a){console.warn("[auth] withdraw log",a)}if(t.uid)try{await Mt(t.uid)}catch(a){console.warn("[auth] delete profile",a)}return await bn(e),localStorage.removeItem(Ae),{ok:!0}}catch(a){return{ok:!1,error:a.friendlyMessage||a.message||"계정 탈퇴에 실패했습니다."}}}async function _t(e,t){if(e){try{await wn({displayName:t.displayName||""})}catch(n){console.warn("[auth] updateProfile",n)}try{await Nt(e,{displayName:t.displayName||"",studentId:t.studentId||"",year:t.year||"",account:t.account||"",grade:t.grade,classNo:t.classNo,number:t.number,uniqueSubjectCount:t.uniqueSubjectCount??0,gameUnlockCount:t.gameUnlockCount??0})}catch(n){console.warn("[auth] cloud profile",n)}}}async function nt(e,{requireVerified:t=!0}={}){const n=e==null?void 0:e.email;if(!n)return await re().catch(()=>{}),{ok:!1,error:"계정 이메일을 가져오지 못했습니다."};const a=je(n);if(!a.ok)return await re().catch(()=>{}),a;if(t&&!e.emailVerified&&!a.isAdminAccount)return{ok:!1,needVerify:!0,error:"학교 메일함에서 인증 메일의 링크를 눌러주세요. (스팸함도 확인)",account:a.account};let r=String(e.displayName||"").trim(),s=a.studentId,i=a.grade,o=a.classNo,b=a.number;try{const d=await yn(e.uid);if(d!=null&&d.displayName&&(r=String(d.displayName).trim()),d!=null&&d.studentId){const c=Pe(d.studentId);c.ok&&(s=c.studentId,i=c.grade,o=c.classNo,b=c.number)}}catch(d){console.warn("[auth] load profile",d)}const f=D();if((f==null?void 0:f.account)===a.account&&(!r&&f.displayName&&(r=f.displayName),f.studentId)){const d=Pe(f.studentId);d.ok&&s===a.studentId&&f.studentId!==a.studentId&&(s=d.studentId,i=d.grade,o=d.classNo,b=d.number)}return{ok:!0,user:et(Pt({...a,studentId:s,grade:i,classNo:o,number:b},{uid:e.uid||null,emailVerified:!!e.emailVerified,displayName:r,isAdminAccount:!!a.isAdminAccount}))}}async function Jn(e,t,n){if(!C())return{ok:!1,error:"Firebase 설정이 없습니다."};const a=qt(n);if(!a.ok)return a;const r=je(e);if(!r.ok)return r;const s=Se(t);if(!s.ok)return s;try{if(await It(r.account))return{ok:!1,error:"관리자에 의해 삭제·차단된 계정입니다. 다시 가입할 수 없습니다."};const i=await fn(r.account,t);return await _t(i.uid,{displayName:a.displayName,studentId:r.studentId,year:r.year,account:r.account,grade:r.grade,classNo:r.classNo,number:r.number,uniqueSubjectCount:0,gameUnlockCount:0}),et(Pt(r,{uid:i.uid,displayName:a.displayName,emailVerified:!1})),{ok:!1,needVerify:!0,registered:!0,account:r.account,displayName:a.displayName,error:"가입되었습니다. 학교 메일함의 인증 링크를 누른 뒤 로그인하세요. (스팸함도 확인)",uid:i==null?void 0:i.uid}}catch(i){const o=String(i.friendlyMessage||i.message||"");return/insufficient permissions|permission-denied/i.test(o)?{ok:!1,error:"서버 권한 설정이 아직 반영되지 않았습니다. 관리자에게 Firebase Rules 게시를 요청하세요."}:{ok:!1,error:i.friendlyMessage||i.message||"회원가입 실패"}}}async function Yn(e,t){if(!C())return{ok:!1,error:"Firebase 설정이 없습니다."};const n=je(e);if(!n.ok)return n;const a=Se(t);if(!a.ok)return a;try{const r=await mn(n.account,t);if(await r.reload(),await It(n.account))return await re().catch(()=>{}),{ok:!1,error:"관리자에 의해 삭제·차단된 계정입니다."};const s=await nt(r,{requireVerified:!n.isAdminAccount});if(!s.ok)return s;try{const i=await Dt(n.account,r.uid);if(!i.ok)return ge(),oe(),await re().catch(()=>{}),i}catch(i){return console.warn("[auth] acquire session",i),ge(),oe(),await re().catch(()=>{}),{ok:!1,error:"다른 기기 접속을 확인하지 못했습니다. Firebase Rules에 activeSessions를 게시했는지 확인하세요."}}return s}catch(r){return{ok:!1,error:r.friendlyMessage||r.message||"로그인 실패"}}}async function Xn({displayName:e,studentId:t}){const n=D();if(!n)return{ok:!1,error:"로그인이 필요합니다."};const a=qt(e);if(!a.ok)return a;const r=Pe(t);if(!r.ok)return r;const s=et({...n,displayName:a.displayName,studentId:r.studentId,grade:r.grade,classNo:r.classNo,number:r.number});return await _t(n.uid,{displayName:s.displayName,studentId:s.studentId,year:s.year,account:s.account,grade:s.grade,classNo:s.classNo,number:s.number}),{ok:!0,user:s}}async function Qn(){try{const e=await gn();if(!e)return{ok:!1,error:"먼저 로그인(비밀번호)을 다시 시도하세요."};const t=await nt(e,{requireVerified:!0});return t.ok,t}catch(e){return{ok:!1,error:e.message||"인증 상태 확인 실패"}}}async function Zn(){try{return await hn(),{ok:!0,message:"인증 메일을 다시 보냈습니다. 메일함·스팸함을 확인하세요."}}catch(e){return{ok:!1,error:e.message||"인증 메일 재전송 실패"}}}async function ea(){if(!C())return oe(),null;try{const e=await _e();if(!e)return oe(),null;await e.reload();const t=await nt(e,{requireVerified:!Le(e.email)});return t.ok?(await Dt(t.user.account,e.uid)).ok?t.user:(ge(),oe(),await re().catch(()=>{}),null):(oe(),await re().catch(()=>{}),null)}catch(e){return console.warn("[auth] restore",e),ge(),oe(),null}}function oe(){localStorage.removeItem(Ae)}const at="schoolMetricsAdminSettings",Te="schoolMetricsActivityLog",ta=500,me={restUnlockUses:At,freeGames:!0,standardScale:[{letter:"A",min:90},{letter:"B",min:80},{letter:"C",min:70},{letter:"D",min:60},{letter:"E",min:0}],artsScale:[{letter:"A",min:80},{letter:"B",min:60},{letter:"C",min:0}]};function rt(e,t){try{const n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function st(e,t){localStorage.setItem(e,JSON.stringify(t))}function H(){return Le(pe())}function na(){}function Y(){const e=rt(at,{});return{...me,...e,standardScale:e.standardScale||me.standardScale,artsScale:e.artsScale||me.artsScale}}function Ut(e){const t={...Y(),...e};return st(at,t),V({type:"admin_settings",message:"관리자 설정 변경",detail:e}),C()&&Cn(t).catch(n=>console.warn("[firebase] settings save",n)),t}async function it(){if(!C())return Y();try{const e=await qn();if(e&&typeof e=="object"){const t={...me,...e,standardScale:e.standardScale||me.standardScale,artsScale:e.artsScale||me.artsScale};return st(at,t),t}}catch(e){console.warn("[firebase] settings load",e)}return Y()}function se(){return Number(Y().restUnlockUses)||At}function Ee(){return H()&&Y().freeGames!==!1}async function V(e){const t=D(),n={id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,at:new Date().toISOString(),deviceId:de(),...e,account:e.account||pe()||"guest",displayName:e.displayName||Fn()||"",studentId:e.studentId||Rn()||"",year:e.year||On()||(t==null?void 0:t.year)||""},a=rt(Te,[]);if(a.unshift(n),st(Te,a.slice(0,ta)),C())try{await Nn(n)}catch(r){console.warn("[firebase] log",r)}return n}function Be(){return rt(Te,[])}async function ot(){const e=Be();if(!C())return{source:"local",logs:e};try{const t=await Mn(300),n=new Map;for(const r of[...t,...e]){const s=r.id||`${r.at}-${r.deviceId}-${r.type}-${r.message}`;n.has(s)||n.set(s,r)}return{source:"firebase",logs:[...n.values()].sort((r,s)=>String(s.at).localeCompare(String(r.at)))}}catch(t){return console.warn("[firebase] fetch logs",t),{source:"local-fallback",logs:e,error:String(t.message||t)}}}async function jt(){if(!C())return{source:"none",users:[],error:"Firebase 미설정"};try{return{source:"firebase",users:(await kn()).filter(n=>n.account&&!String(n.account).includes("@gmail.com")&&!n.deleted).map(n=>({uid:n.uid||n.id||"",account:n.account||"",displayName:n.displayName||"",studentId:n.studentId||"",year:n.year||"",uniqueSubjectCount:Number(n.uniqueSubjectCount)||0,gameUnlockCount:Number(n.gameUnlockCount)||0})).sort((n,a)=>{const r=String(n.year).localeCompare(String(a.year));return r!==0?r:String(n.studentId).localeCompare(String(a.studentId))})}}catch(e){return console.warn("[firebase] fetch users",e),{source:"error",users:[],error:String(e.message||e)}}}async function Bt({uid:e,account:t,displayName:n,block:a=!1}){if(!C())return{ok:!1,error:"Firebase 미설정"};if(!e||!t)return{ok:!1,error:"삭제할 사용자 정보가 없습니다."};try{return a&&await vn(t),await Mt(e),V({type:"admin_delete_user",message:`계정 삭제${a?"+차단":""}: ${n||""} ${t}`.trim(),detail:{uid:e,account:t,displayName:n,blocked:!!a}}),{ok:!0}}catch(r){return{ok:!1,error:r.message||"삭제 실패"}}}async function Je(){if(!C())return{source:"none",accounts:[],error:"Firebase 미설정"};try{return{source:"firebase",accounts:await $n()}}catch(e){return{source:"error",accounts:[],error:e.message||"불러오기 실패"}}}async function Ye(e){if(!C())return{ok:!1,error:"Firebase 미설정"};const t=String(e||"").trim().toLowerCase();if(!t)return{ok:!1,error:"계정이 없습니다."};try{return await Sn(t),V({type:"admin_unblock_user",message:`차단 해제: ${t}`,detail:{account:t}}),{ok:!0}}catch(n){return{ok:!1,error:n.message||"차단 해제 실패"}}}async function Ft({cloud:e=!0}={}){if(localStorage.removeItem(Te),e&&C())try{await xn()}catch(t){console.warn("[firebase] clear",t)}V({type:"admin_clear_logs",message:"활동 로그 초기화"})}function Rt(e=Be()){return JSON.stringify({exportedAt:new Date().toISOString(),deviceId:de(),firebase:C(),settings:Y(),logs:e},null,2)}async function Ot(){if(!C())return{ok:!1,error:"Firebase 미설정"};try{return{ok:!0,...await In()}}catch(e){return{ok:!1,error:e.message||"사용량 조회 실패"}}}function Ht(){const e=pe();return{configured:C(),projectId:ye.projectId||"",adminEmail:ve,isCloudAdmin:Le(e),account:e||""}}const Gt=Object.freeze(Object.defineProperty({__proto__:null,adminLogout:na,clearActivityLogs:Ft,deleteRegisteredUser:Bt,exportActivityLogsText:Rt,getActivityLogs:Be,getAdminSettings:Y,getBlockedAccounts:Je,getCloudUsageStats:Ot,getDeviceId:de,getEffectiveUnlockUses:se,getFirebaseStatus:Ht,getMergedActivityLogs:ot,getRegisteredUsers:jt,isAdminFreeGames:Ee,isAdminSession:H,logActivity:V,saveAdminSettings:Ut,syncAdminSettingsFromCloud:it,unblockAccount:Ye},Symbol.toStringTag,{value:"Module"})),Fe="schoolMetricsUniqueSubjects",lt="schoolMetricsGameUnlockCount";function Wt(){try{const e=localStorage.getItem(Fe),t=e?JSON.parse(e):[];return Array.isArray(t)?t:[]}catch{return[]}}function aa(e){localStorage.setItem(Fe,JSON.stringify(e))}function Kt(){const e=Number(localStorage.getItem(lt)||0);return Number.isFinite(e)&&e>0?Math.floor(e):0}function ra(e){localStorage.setItem(lt,String(Math.max(0,Math.floor(e))))}function ct(){var t;const e=D();!(e!=null&&e.uid)||!C()||e.isAdminAccount||(t=e.account)!=null&&t.includes("@gmail.com")||Nt(e.uid,{displayName:e.displayName||"",studentId:e.studentId||"",year:e.year||"",account:e.account||"",grade:e.grade,classNo:e.classNo,number:e.number,uniqueSubjectCount:Re(),gameUnlockCount:Kt()}).catch(n=>console.warn("[storage] profile sync",n))}function sa(e){const t=se(),n=Wt(),a=!n.includes(e);a&&(n.push(e),aa(n));const r=n.length,s=a&&r>=t;return s&&ra(Kt()+1),ct(),{isNew:a,uniqueCount:r,justUnlocked:s}}function Re(){return Wt().length}function Ne(){return Ee()?!0:Re()>=se()}function ia(){return Math.max(0,se()-Re())}function oa(){Ee()||(localStorage.removeItem(Fe),ct())}function la(){localStorage.removeItem(Fe),localStorage.removeItem(lt)}function Vt(){const e=se(),t=Re(),n=ia();return Ee()?"관리자 모드: 미니게임 자유 이용":Ne()?`서로 다른 과목 ${t}개 달성! 휴식 미니게임 이용 가능`:`서로 다른 과목 ${n}개 더 계산하면 해금 (${t}/${e})`}const Ge=["희망은 좋은 것이다. 어쩌면 가장 좋은 것일지도. — 《쇼생크 탈출》","해야 한다, 아니면 안 된다. 그 중간은 없다. — 《스타워즈》","과거는 과거일 뿐이야. 배울 수만 있다면. — 《라이온 킹》","가장 어두운 시간은 해가 뜨기 직전이다. — 《어벤져스: 엔드게임》","세상에서 중요한 건 내가 누구냐가 아니라, 내가 뭘 하느냐다. — 《배트맨: 다크나이트》","우리에게 주어진 시간을 어떻게 쓸지만 결정하면 된다. — 《반지의 제왕》","아주 작은 존재도 미래를 바꿀 수 있다. — 《반지의 제왕》","자유는 아무 대가 없이 오지 않는다. — 《브레이브하트》","지금 이 순간을 잡아라. — 《데드 포엇 소사이어티》","무엇이든 할 수 있다. — 《쿵푸 판다》","그냥 계속 헤엄쳐. — 《니모를 찾아서》","모든 걸 시도해 봐. — 《주토피아》","두려움을 없애는 방법은 그것과 마주하는 것이다. — 《인사이드 아웃》","뜻이 있는 곳에 길이 있다. — 《아바타》","비가 그친 뒤에는 반드시 맑은 하늘이 온다. — 《날씨의 아이》","나는 이 세계를 이해할 수 없어. 그래도 계속한다. — 《록키》","시련이 없었다면 챔피언도 없다. — 《록키》","인생은 수레바퀴와 같아. 항상 앞으로 나아가야 한다. — 《니모를 찾아서》","이겨야 한다. 어떻게든. — 《친구》","꿈은 거짓말이 아니다. 반드시 이루어질 내일이다. — 《드림하이》","포기하면 그 순간 게임 끝이야, 인생도 마찬가지다. — 《슬램덩크》","죽을 때 후회 없는 인생을 살아라. — 《원피스》","약한 것은 죄가 아니다. 약한 채로 있으면 안 될 뿐. — 《귀멸의 칼날》","막을 때까지 싸워라. — 《진격의 거인》","노력은 배신하지 않는다. — 《하이큐!!》","패배는 패배하지 않는 것보다 낫다. — 《하이큐!!》","시선을 돌리지 마. 앞만 봐. — 《센과 치히로의 행방불명》","살아있는 한 힘을 내라. — 《하울의 움직이는 성》","바람이 분다. 견뎌야 한다. — 《바람의 나라》","상대는 나 자신이다. — 《초속 5센티미터》","포기하지 말 것. 내일이 있으니. — 《드래곤볼》","사람은 누구나 다시 태어날 수 있다. — 《바람의 나라》","아는 것이 힘이다. — 프랜시스 베이컨","천 리 길도 한 걸음부터. — 노자","배우고 또 배우면 어찌 기쁘지 아니하랴. — 공자","백번 듣는 것보다 한 번 보는 것이 낫다. — 공자","세 사람이 길을 가면 반드시 나의 스승이 있다. — 공자","하늘은 큰 뜻을 품은 자에게 먼저 고생을 시킨다. — 맹자","독서는 마음의 양식이다. — 키케로","하늘은 스스로 돕는 자를 돕는다. — 소포클레스","그대가 갈망하는 것을 따르라. — 랄프 왔도 에머슨","겁쟁이는 죽기 전에 여러 번 죽는다. 용감한 자는 한 번만 죽는다. — 셰익스피어","열정 없이는 위대한 것은 이루어지지 않는다. — 게오르크 빌헬름 프리드리히 헤겔","나는 나의 운명을 사랑한다. — 프리드리히 니체","오늘 할 일을 내일로 미루지 마라. — 벤자민 프랭클린","천재는 1%의 영감과 99%의 땀이다. — 토마스 에디슨","실패는 성공의 어머니이다. — 토마스 에디슨","시간은 금이다. — 벤자민 프랭클린","어리석은 자는 경험에서 아무것도 배우지 않는다. — 벤자민 프랭클린","실용적인 것이 가장 시적인 것이다. — 벤자민 프랭클린","깊은 생각 없는 독서는 낮잠과 같다. — 프랜시스 베이컨","인생은 속도가 아니라 방향이다. — 에이브러햄 링컨","성공은 최종적인 것이 아니며, 실패는 치명적인 것이 아니다. — 윈스턴 처칠","가장 위대한 영광은 넘어지지 않는 것이 아니라, 넘어질 때마다 일어서는 것이다. — 넬슨 만델라","용기는 두려움의 부재가 아니라, 두려움에도 행동하는 것이다. — 넬슨 만델라","네가 할 수 있다고 믿든 못 한다고 믿든, 네 말이 맞다. — 헨리 포드","성공의 비결은 시작하는 것이다. — 마크 트웨인","행운은 준비된 자에게 찾아온다. — 루이 파스퇴르","한계란 대부분 마음속에 있는 환상일 뿐이다. — 무하마드 알리","나는 세계 챔피언이다. 내가 그렇다고 말하기 전부터. — 무하마드 알리","항상 갈망하고, 우직하게 나아가라. — 스티브 잡스","당신의 시간은 제한되어 있다. 다른 사람의 인생을 살며 낭비하지 마라. — 스티브 잡스","오늘 나는 죽었다면 무엇을 후회하겠는가. — 스티브 잡스","죽고자 하면 살 것이요, 살고자 하면 죽을 것이니라. — 이순신","한 번도 실수한 적 없는 사람은 새로운 것을 시도한 적이 없는 사람이다. — 알버트 아인슈타인","네가 정말 소중히 여기는 것에 시간을 써라. — 《어린 왕자》","꽃을 단 한 송이라도 내가 직접 가꾸면, 내 세계에 엇비슷한 시간이 흐른다. — 《어린 왕자》","세상에서 가장 강한 사람은 스스로를 이기는 사람이다. — 무라카미 하루키","빛을 보고자 한다면 어둠을 견뎌야 한다. — 무라카미 하루키","사람은 마음먹은 것은 다 이룬다. — 《바보》","고통 없이는 얻는 것도 없다. — 라틴 격언","로마는 하루아침에 이루어지지 않았다. — 속담","연습이 완벽을 만든다. — 속담","배움에는 왕도가 없다. — 유클리드","작은 일에 충실하라. 그곳에 네 힘이 있다. — 루드야드 키플링","가장 큰 위험은 위험을 감수하지 않는 것이다. — 마크 주커버그","인생은 짧고, 예술은 길다. — 히포크라테스","삶을 살아가는 가장 좋은 복수는 성공하는 것이다. — 프랭크 시나트라","피할 수 없으면 즐겨라. — 로버트 엘리엇","포기하지 않는 한, 늦었다고 생각할 때가 가장 빠른 때다. — 속담","꾸준함은 재능을 이긴다. — 속담","반복은 지루하지만, 반복 없는 실력은 환상이다. — 속담","오늘의 노력이 내일의 실력이 된다. — 속담","지금이 가장 빠른 시작이다. — 속담","목표 없는 공부는 방향 잃은 배와 같다. — 속담","모르는 것을 아는 것이 배움의 시작이다. — 속담","실력은 하루아침에 생기지 않는다. — 속담","쉬는 것도 실력이다. 번아웃을 조심하자. — 속담","비교하지 말고, 어제의 나와 겨루자. — 속담","이해가 안 되면 다시 보면 된다. 반복이 답이다. — 속담","시험은 결과일 뿐, 과정이 실력이다. — 속담","1%씩 매일 오르면 37배가 된다. — 속담","모르는 건 부끄러운 게 아니다. 묻지 않는 게 문제다. — 속담","오답 노트 한 장이 교과서 열 페이지보다 강하다. — 속담","할 수 있다고 믿는 순간, 절반은 온 것이다. — 속담","오늘 공부한 만큼, 내일은 덜 불안하다. — 속담"],wt="schoolMetricsQuoteIndex";function ca(){let e=Number(localStorage.getItem(wt)||0);const t=Ge[e%Ge.length];return localStorage.setItem(wt,String((e+1)%Ge.length)),t}const da={1:{label:"1학년",note:"1학년은 2학기부터 내신 성적이 반영됩니다.",subjects:{국어:{semesters:{2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"한 학기 한 권 읽기",weight:25,kind:"perf"},{label:"나만의 노트(나노)",weight:15,kind:"perf"}]}}},수학:{semesters:{2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"기본도형 탐구 프로젝트",weight:20,kind:"perf"},{label:"평면·입체 도형 탐구",weight:20,kind:"perf"}]}}},사회:{semesters:{2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"사회화 자서전 만들기",weight:20,kind:"perf"},{label:"모의 선거",weight:20,kind:"perf"}]}}},과학:{semesters:{2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"실험 보고서 작성",weight:20,kind:"perf"},{label:"달의 위상 변화 관찰",weight:20,kind:"perf"}]}}},영어:{semesters:{2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"영어 듣기",weight:10,kind:"perf"},{label:"희망 직업 소개",weight:20,kind:"perf"},{label:"영어독서",weight:10,kind:"perf"}]}}},음악:{semesters:{2:{label:"2학기",items:[{label:"우쿨렐레 연주",weight:50,kind:"perf"},{label:"작곡가 탐구 활동",weight:50,kind:"perf"}]}}},미술:{semesters:{2:{label:"2학기",items:[{label:"스텐실",weight:50,kind:"perf"},{label:"문자도",weight:50,kind:"perf"}]}}},체육:{semesters:{2:{label:"2학기",items:[{label:"경기형 스포츠(축구)",weight:50,kind:"perf"},{label:"기록 도전형(달리기)",weight:50,kind:"perf"}]}}},정보:{semesters:{2:{label:"2학기",items:[{label:"AI 활용",weight:50,kind:"perf"},{label:"디지털 문화 표현",weight:50,kind:"perf"}]}}},"진로와 직업":{semesters:{2:{label:"2학기",items:[{label:"창업 프로젝트",weight:50,kind:"perf"},{label:"진로 디자인",weight:50,kind:"perf"}]}}},기술가정:{semesters:{2:{label:"2학기",items:[{label:"과학·미래기술 보고서",weight:35,kind:"perf"},{label:"에너지 신문 제작",weight:35,kind:"perf"},{label:"자기주도 노트 작성",weight:30,kind:"perf"}]}}}}},2:{label:"2학년",subjects:{국어:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"한 학기 한 권 읽기",weight:25,kind:"perf"},{label:"발표와 듣기",weight:15,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"한 학기 한 권 읽기",weight:25,kind:"perf"},{label:"복합양식 자료를 활용한 글 작성",weight:15,kind:"perf"}]}}},수학:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"일차방정식·일차부등식",weight:20,kind:"perf"},{label:"연립일차방정식·일차함수",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"삼각형·사각형의 성질",weight:20,kind:"perf"},{label:"도형의 닮음·피타고라스",weight:20,kind:"perf"}]}}},역사:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"고대 문명 지도 만들기",weight:20,kind:"perf"},{label:"고대사 신문 만들기",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"서양 고대 문화유산 소개",weight:20,kind:"perf"},{label:"유럽 여행 소개 글쓰기",weight:20,kind:"perf"}]}}},과학:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"밀도 측정",weight:10,kind:"perf"},{label:"지권 층상구조 모형 제작",weight:10,kind:"perf"},{label:"주기율표 탐구",weight:10,kind:"perf"},{label:"광합성 탐구",weight:10,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"소리의 성질 탐구",weight:10,kind:"perf"},{label:"인체 프로젝트",weight:20,kind:"perf"},{label:"전류,전압,저항 사이의 관계 탐구",weight:10,kind:"perf"}]}}},영어:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"영어 듣기",weight:10,kind:"perf"},{label:"영어독서",weight:10,kind:"perf"},{label:"발명품 소개",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:30,kind:"exam"},{label:"2학기 기말고사",weight:30,kind:"exam"},{label:"영어 듣기",weight:10,kind:"perf"},{label:"지역 축제 홍보",weight:20,kind:"perf"},{label:"영어독서",weight:10,kind:"perf"}]}}},음악:{semesters:{1:{label:"1학기",items:[{label:"우쿨렐레 연주",weight:50,kind:"perf"},{label:"텅드럼 연주",weight:50,kind:"perf"}]},2:{label:"2학기",items:[{label:"펜비트 연주",weight:50,kind:"perf"},{label:"리코더 연주",weight:50,kind:"perf"}]}}},미술:{semesters:{1:{label:"1학기",items:[{label:"세밀화",weight:50,kind:"perf"},{label:"음식 모형 만들기",weight:50,kind:"perf"}]},2:{label:"2학기",items:[{label:"점묘화",weight:50,kind:"perf"},{label:"서양미술사 보고서",weight:50,kind:"perf"}]}}},체육:{semesters:{1:{label:"1학기",items:[{label:"경기형 스포츠(킨볼)",weight:60,kind:"perf"},{label:"도전형(제자리멀리뛰기)",weight:40,kind:"perf"}]},2:{label:"2학기",items:[{label:"경기형 스포츠(배드민턴)",weight:60,kind:"perf"},{label:"건강관리(줄넘기)",weight:40,kind:"perf"}]}}},도덕:{semesters:{1:{label:"1학기",items:[{label:"도덕적 인물 지폐 제작",weight:50,kind:"perf"},{label:"우정 네 컷 만들기",weight:50,kind:"perf"}]},2:{label:"2학기",items:[{label:"정보 카드 뉴스 제작",weight:50,kind:"perf"},{label:"인권 모니터링 제안서",weight:50,kind:"perf"}]}}},중국어:{semesters:{1:{label:"1학기",items:[{label:"1학기 기말고사",weight:40,kind:"exam"},{label:"한어병음 작성",weight:30,kind:"perf"},{label:"중국어 말하기",weight:30,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 기말고사",weight:40,kind:"exam"},{label:"하루 일과표 만들기",weight:30,kind:"perf"},{label:"중국어 말하기",weight:30,kind:"perf"}]}}},"금융과 미래":{semesters:{2:{label:"2학기",items:[{label:"투자 성향 검사",weight:50,kind:"perf"},{label:"투자 포트폴리오 구성",weight:50,kind:"perf"}]}}},기술가정:{semesters:{1:{label:"1학기",items:[{label:"효과적 의사소통 프로젝트",weight:35,kind:"perf"},{label:"제조 기술 프로젝트",weight:35,kind:"perf"},{label:"자기주도노트 작성",weight:30,kind:"perf"}]},2:{label:"2학기",items:[{label:"균형 잡힌 식단 계획",weight:35,kind:"perf"},{label:"친환경 의복 생활",weight:35,kind:"perf"},{label:"자기주도노트 작성",weight:30,kind:"perf"}]}}}}},3:{label:"3학년",note:"3학년 2학기에는 기말고사가 없습니다.",subjects:{국어:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"한 학기 한 권 읽기",weight:25,kind:"perf"},{label:"논설문 쓰기",weight:15,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"한 학기 한 권 읽기",weight:30,kind:"perf"},{label:"문장의 짜임 고려해서 자신감 있게 발표",weight:30,kind:"perf"}]}}},사회:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"국가 기관 탐구로 권력 분립 이해",weight:20,kind:"perf"},{label:"국민 경제 지표와 국제 거래 이해",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"인구·도시 문제 탐구",weight:30,kind:"perf"},{label:"농업 산업화·세계화",weight:30,kind:"perf"}]}}},역사:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"고려 정치 변천",weight:20,kind:"perf"},{label:"고려의 문화 및 조선 통치 체제 탐구",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"조선 왕 가상 인터뷰",weight:30,kind:"perf"},{label:"양 난의 이해 및 영정조 정책 탐구",weight:30,kind:"perf"}]}}},도덕:{semesters:{1:{label:"1학기",items:[{label:"1학기 기말고사",weight:40,kind:"exam"},{label:"폭력 예방 논술문 작성",weight:30,kind:"perf"},{label:"사회 정의 실현 논술문 작성",weight:30,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"환경 보호 제안서",weight:30,kind:"perf"},{label:"실패 이력서 소개",weight:30,kind:"perf"}]}}},수학:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"인수분해를 이용한 수의 성질 탐구",weight:20,kind:"perf"},{label:"이차함수 그래프",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"삼각비 개념 보고서",weight:30,kind:"perf"},{label:"원의 성질 문제해결",weight:30,kind:"perf"}]}}},과학:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"기상 현상 실험",weight:20,kind:"perf"},{label:"화학 반응의 규칙 탐구",weight:20,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"세포분열 관찰 실험",weight:30,kind:"perf"},{label:"물체 운동 분석",weight:30,kind:"perf"}]}}},영어:{semesters:{1:{label:"1학기",items:[{label:"1학기 중간고사",weight:30,kind:"exam"},{label:"1학기 기말고사",weight:30,kind:"exam"},{label:"영어 듣기",weight:15,kind:"perf"},{label:"급식 메뉴 프로젝트",weight:15,kind:"perf"},{label:"영어독서",weight:10,kind:"perf"}]},2:{label:"2학기",items:[{label:"2학기 중간고사",weight:40,kind:"exam"},{label:"영어 듣기",weight:20,kind:"perf"},{label:"영어독서",weight:20,kind:"perf"},{label:"통계 자료 활용 프로젝트",weight:20,kind:"perf"}]}}},음악:{semesters:{1:{label:"1학기",items:[{label:"칼림바 연주",weight:50,kind:"perf"},{label:"전자드럼 연주",weight:50,kind:"perf"}]},2:{label:"2학기",items:[{label:"노래 부르기",weight:50,kind:"perf"},{label:"디자인사 연구보고서",weight:50,kind:"perf"}]}}},미술:{semesters:{1:{label:"1학기",items:[{label:"포트레이트 드로잉",weight:50,kind:"perf"},{label:"비주얼 리터러시",weight:50,kind:"perf"}]},2:{label:"2학기",items:[{label:"오마주",weight:50,kind:"perf"},{label:"디자인 조사 보고서",weight:50,kind:"perf"}]}}},체육:{semesters:{1:{label:"1학기",items:[{label:"전통 표현(티니클링)",weight:40,kind:"perf"},{label:"플로어볼",weight:60,kind:"perf"}]},2:{label:"2학기",items:[{label:"건강·체력 관리(타바타)",weight:40,kind:"perf"},{label:"배구",weight:60,kind:"perf"}]}}},기술가정:{semesters:{1:{label:"1학기",items:[{label:"생애 설계",weight:35,kind:"perf"},{label:"수송기술 제작",weight:35,kind:"perf"},{label:"자기주도 노트 작성",weight:30,kind:"perf"}]},2:{label:"2학기",items:[{label:"스마트폰 앱 만들기",weight:35,kind:"perf"},{label:"적정 기술 사례 조사",weight:35,kind:"perf"},{label:"자기주도 노트 작성",weight:30,kind:"perf"}]}}}}}};function $e(e){return da[e]??null}function ua(e){const t=$e(e);return t?Object.keys(t.subjects):[]}function dt(e,t){var n;return((n=$e(e))==null?void 0:n.subjects[t])??null}function zt(e,t){const n=dt(e,t);return n?Object.keys(n.semesters).map(Number).sort((a,r)=>a-r):[]}function Xe(e,t,n){var r;const a=dt(e,t);return((r=a==null?void 0:a.semesters[n])==null?void 0:r.items)??[]}function yt(e,t,n){var r;const a=dt(e,t);return((r=a==null?void 0:a.semesters[n])==null?void 0:r.label)??`${n}학기`}function fa(e,t,n,a){return`${e}-${t}-${n}-${a}`}function ut(e,t,n){return Xe(e,t,n).map((r,s)=>({key:fa(e,t,n,s),subject:t,semester:n,label:r.label,weight:r.weight,kind:r.kind}))}function ft(e,t){let n=0,a=0;for(const r of e){const s=t[r.key];if(s===""||s===null||s===void 0)continue;const i=Number(s);Number.isNaN(i)||(n+=r.weight,a+=i*r.weight)}return n===0?null:a/n}function ma(e,t){const n={},a=[];for(const s of e){const i=t[s.key];if(i===""||i===null||i===void 0){a.push(s);continue}const o=Number(i);if(Number.isNaN(o)){a.push(s);continue}n[s.key]=o}const r={...n};for(const s of a)r[s.key]=100;return{average:ft(e,r),remainingCount:a.length}}const ba=["음악","미술","체육"],pa=[{letter:"A",min:90},{letter:"B",min:80},{letter:"C",min:70},{letter:"D",min:60},{letter:"E",min:0}],ga=[{letter:"A",min:80},{letter:"B",min:60},{letter:"C",min:0}];function Jt(e){return e.map((t,n,a)=>{const r=a[n-1],s=t.min===0?`${t.letter} (${(r==null?void 0:r.min)??60}점 미만)`:`${t.letter} (${t.min}점 이상)`;return{letter:t.letter,min:Number(t.min)||0,label:s}})}function Yt(){const e=Y().standardScale;return Jt(e!=null&&e.length?e:pa)}function Xt(){const e=Y().artsScale;return Jt(e!=null&&e.length?e:ga)}function mt(e){return ba.includes(e)}function Oe(e){return e==null||Number.isNaN(e)?null:Math.round(e)}function bt(e){return mt(e)?Xt():Yt()}function Qe(e,t){const n=Oe(e);if(n===null)return"-";const a=bt(t);for(const r of a)if(n>=r.min)return r.letter;return a[a.length-1].letter}function ae(e){return`${e}등급`}const kt=["조금만 더 올리면 된다. 할 수 있어!","상위 등급이 코앞이다. 끝까지 달려보자!","지금의 노력이 등급을 바꾼다. 포기하지 마!","아직 끝나지 않았어. 충분히 올릴 수 있어!","남은 항목이 기회다. 집중해서 마무리하자!","한 걸음만 더 가면 등급이 달라진다. 파이팅!","가능성은 아직 살아 있다. 믿고 가보자!","오늘의 한 문제가 등급을 바꿀 수도 있어!","목표 등급까지 거의 다 왔다. 조금만 더!","실력은 거짓말하지 않는다. 계속 밀어붙여!"];function ha(e){return e.projection.remainingCount>0&&e.letter!==e.projLetter}function wa(){const e=Math.floor(Math.random()*kt.length);return kt[e]}function Qt(e=null){const t=e?mt(e):!1,n=e?t?`${e}은(는) 예체능 과목 (A·B·C)`:`${e}은(는) 일반 과목 (A·B·C·D·E)`:"과목 유형에 따라 등급 기준이 다릅니다.",a=Yt(),r=Xt();return`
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
            ${a.map(s=>`<tr><td>${s.letter}</td><td>${s.label.replace(/^[A-E]\s*/,"")}</td></tr>`).join("")}
          </tbody>
        </table>
        <table class="criteria-table">
          <thead>
            <tr><th colspan="2">예체능 (음악·미술·체육)</th></tr>
          </thead>
          <tbody>
            ${r.map(s=>`<tr><td>${s.letter}</td><td>${s.label.replace(/^[A-E]\s*/,"")}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `}function Zt(e){const t=e.querySelector("[data-toggle='criteria']"),n=e.querySelector("#criteria-panel");!t||!n||t.addEventListener("click",()=>{const a=n.classList.toggle("hidden");t.setAttribute("aria-expanded",String(!a)),t.textContent=a?"▶ 등급 기준표 확인":"▼ 등급 기준표 닫기"})}function en(e,t,n,a){if(n===null)return null;const r=Oe(n),s=Qe(r,a),i=bt(a),o=i.findIndex($=>$.letter===s);if(o<=0)return{targetLetter:s,needed:null,message:"이미 최고 등급입니다."};const b=i[o-1],f=b.min,p=e.filter($=>{const v=t[$.key];return v===""||v===null||v===void 0||Number.isNaN(Number(v))});if(p.length===0)return{targetLetter:b.letter,needed:null,message:"모든 항목이 입력되었습니다."};let d=0,c=0,k=0;for(const $ of e){const v=t[$.key];if(v===""||v===null||v===void 0||Number.isNaN(Number(v))){k+=$.weight;continue}d+=$.weight,c+=Number(v)*$.weight}if(k===0)return null;const l=d+k,w=(f*l-c)/k,x=Math.max(0,Math.min(100,w));return{targetLetter:b.letter,needed:Math.ceil(x*10)/10,remainingCount:p.length,message:null}}function ya(e,t,n,a){const s=bt(a).find(l=>l.letter===n);if(!s)return null;let i=0,o=0,b=0,f=0;for(const l of e){const w=t[l.key];if(w===""||w===null||w===void 0||Number.isNaN(Number(w))){b+=l.weight,f+=1;continue}o+=l.weight,i+=Number(w)*l.weight}if(b===0)return null;const p=o+b,c=((s.min-.5)*p-i)/b;return{minScore:Math.ceil(Math.max(0,Math.min(100,c))*10)/10,remainingCount:f}}function ka(e){const t=Oe(e);return{raw:e,rounded:t,display:`${t}점`}}function va(e,t,n){const a=ft(e,t);if(a===null)return null;const{rounded:r}=ka(a),s=Qe(r,n),i=ma(e,t),o=Oe(i.average),b=en(e,t,a,n),f=ya(e,t,s,n);return{average:a,rounded:r,letter:s,projection:i,projRounded:o,projLetter:Qe(o,n),needed:b,confirmMin:f}}function te(e="globe"){return`
    <svg class="${e}" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.35"/>
      <ellipse cx="60" cy="60" rx="48" ry="16" fill="none" stroke="currentColor" stroke-width="1"/>
      <ellipse cx="60" cy="60" rx="16" ry="48" fill="none" stroke="currentColor" stroke-width="1"/>
      <ellipse cx="60" cy="60" rx="34" ry="48" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.7"/>
      <line x1="12" y1="60" x2="108" y2="60" stroke="currentColor" stroke-width="0.8"/>
      <line x1="60" y1="12" x2="60" y2="108" stroke="currentColor" stroke-width="0.8"/>
    </svg>
  `}function Sa(){return'<img class="title-bg" src="./title-bg.png" alt="" aria-hidden="true" />'}function $a(){return'<img class="go-bg" src="./go-bg.png" alt="" aria-hidden="true" />'}function tn(e){return`grade-theme-${e}`}function j(e,t=""){return`<div class="phone-screen ${t}">${e}</div>`}function ne(e){return`<p class="screen-footer">${e}</p>`}function z(e="main"){return`<button type="button" class="link-btn" data-action="${e}">메인화면으로</button>`}const nn=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],xe=8;function La(){return`
    <div class="nav-row">
      <button type="button" class="nav-btn" data-nav="back">뒤로</button>
      <button type="button" class="nav-btn nav-btn-main" data-nav="main">메인화면으로</button>
    </div>
  `}function Aa(e,t,n){var a,r;(a=e.querySelector('[data-nav="back"]'))==null||a.addEventListener("click",t),(r=e.querySelector('[data-nav="main"]'))==null||r.addEventListener("click",n)}function Ea(e,t){const n=Math.hypot(e,t);if(n>1)return{points:0,label:"보드 밖"};if(n<=.07)return{points:50,label:"더블 불 · 50"};if(n<=.14)return{points:25,label:"싱글 불 · 25"};let a=Math.atan2(e,-t);a<0&&(a+=Math.PI*2);const r=Math.floor((a+Math.PI/20)%(Math.PI*2)/(Math.PI/10)),s=nn[r];return n>=.9?{points:s*2,label:`더블 ${s} · ${s*2}`}:n>=.52&&n<=.62?{points:s*3,label:`트리플 ${s} · ${s*3}`}:{points:s,label:`싱글 ${s} · ${s}`}}function We(e,t,n){const a=t/2,r=t/2,s=t*.42;e.clearRect(0,0,t,t),e.fillStyle="#1a1a1a",e.beginPath(),e.arc(a,r,s*1.08,0,Math.PI*2),e.fill();for(let i=0;i<20;i++){const o=-Math.PI/2-Math.PI/20+i*Math.PI/10,b=o+Math.PI/10,f=i%2===0;e.beginPath(),e.moveTo(a,r),e.arc(a,r,s*.9,o,b),e.closePath(),e.fillStyle=f?"#111":"#ece6d8",e.fill(),e.beginPath(),e.moveTo(a,r),e.arc(a,r,s*.52,o,b),e.closePath(),e.fillStyle=f?"#1c1c1c":"#f5f0e6",e.fill(),e.beginPath(),e.arc(a,r,s,o,b),e.arc(a,r,s*.9,b,o,!0),e.closePath(),e.fillStyle=i%2===0?"#c4122f":"#0a7a3c",e.fill(),e.beginPath(),e.arc(a,r,s*.62,o,b),e.arc(a,r,s*.52,b,o,!0),e.closePath(),e.fillStyle=i%2===0?"#c4122f":"#0a7a3c",e.fill()}e.strokeStyle="rgba(180,180,180,0.55)",e.lineWidth=1;for(let i=0;i<20;i++){const o=-Math.PI/2-Math.PI/20+i*Math.PI/10;e.beginPath(),e.moveTo(a,r),e.lineTo(a+Math.cos(o)*s,r+Math.sin(o)*s),e.stroke()}[.9,.62,.52,.14,.07].forEach(i=>{e.beginPath(),e.arc(a,r,s*i,0,Math.PI*2),e.stroke()}),e.beginPath(),e.arc(a,r,s*.14,0,Math.PI*2),e.fillStyle="#0a7a3c",e.fill(),e.beginPath(),e.arc(a,r,s*.07,0,Math.PI*2),e.fillStyle="#c4122f",e.fill(),e.fillStyle="#fff",e.font=`bold ${Math.max(10,t*.045)}px sans-serif`,e.textAlign="center",e.textBaseline="middle";for(let i=0;i<20;i++){const o=-Math.PI/2+i*Math.PI/10,b=a+Math.cos(o)*s*1.14,f=r+Math.sin(o)*s*1.14;e.fillText(String(nn[i]),b,f)}for(const i of n)e.beginPath(),e.arc(a+i.nx*s,r+i.ny*s,4,0,Math.PI*2),e.fillStyle="#fff700",e.fill(),e.strokeStyle="#000",e.stroke()}function Na(e,{onBack:t,onMain:n}){let a=0,r=xe,s="vertical",i=.5,o=.5,b=1,f=1,p=0,d=0;const c=[],k=1.35;e.innerHTML=`
    <div class="game-panel">
      <h2 class="game-title">다트 게임</h2>
      <p class="game-desc">바가 가운데 올 때 탭/스페이스로 멈추세요. (세로 → 가로)</p>
      <div class="dart-stats">
        <span id="dart-score">점수: 0</span>
        <span id="dart-throws">남은 횟수: ${xe}</span>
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
      ${La()}
    </div>
  `;const l=e.querySelector("#dart-canvas"),w=l.getContext("2d"),x=e.querySelector("#dart-score"),$=e.querySelector("#dart-throws"),v=e.querySelector("#dart-feedback"),g=e.querySelector("#dart-stop"),M=e.querySelector("#dart-retry"),U=e.querySelector("#aim-v"),R=e.querySelector("#aim-h"),G=e.querySelector(".aim-bar-v"),O=e.querySelector(".aim-bar-h");function B(){const u=Math.min(300,e.clientWidth||300);l.width=u,l.height=u,We(w,u,c)}function W(){U.style.top=`${i*100}%`,R.style.left=`${o*100}%`,G.classList.toggle("active",s==="vertical"),O.classList.toggle("active",s==="horizontal")}function X(u){d||(d=u);const h=Math.min(.05,(u-d)/1e3);d=u,s==="vertical"?(i+=b*k*h,i>=1&&(i=1,b=-1),i<=0&&(i=0,b=1)):s==="horizontal"&&(o+=f*k*h,o>=1&&(o=1,f=-1),o<=0&&(o=0,f=1)),W(),p=requestAnimationFrame(X)}function Q(){const u=(i-.5)*2.05,h=(o-.5)*2.05,A=Ea(h,u);if(c.push({nx:h,ny:u}),a+=A.points,r-=1,x.textContent=`점수: ${a}`,$.textContent=`남은 횟수: ${r}`,We(w,l.width,c),v.textContent=A.label,r<=0){s="done",g.classList.add("hidden"),M.classList.remove("hidden"),v.textContent=`게임 종료! 최종 ${a}점`;return}s="vertical",i=Math.random(),o=Math.random(),v.textContent="세로 바를 가운데에 맞춰 멈추세요!"}function y(u){var h;if((h=u==null?void 0:u.preventDefault)==null||h.call(u),s==="vertical"){s="horizontal",v.textContent="가로 바를 가운데에 맞춰 멈추세요!";return}s==="horizontal"&&(s="result",Q())}function N(u){(u.code==="Space"||u.key===" ")&&(u.preventDefault(),y(u))}function L(){a=0,r=xe,s="vertical",c.length=0,i=.2,o=.2,x.textContent="점수: 0",$.textContent=`남은 횟수: ${xe}`,v.textContent="세로 바를 가운데에 맞춰 멈추세요!",g.classList.remove("hidden"),M.classList.add("hidden"),We(w,l.width,c)}return B(),W(),p=requestAnimationFrame(X),g.addEventListener("click",y),g.addEventListener("touchstart",y,{passive:!1}),M.addEventListener("click",L),window.addEventListener("keydown",N),window.addEventListener("resize",B),Aa(e,t,n),()=>{cancelAnimationFrame(p),window.removeEventListener("keydown",N),window.removeEventListener("resize",B)}}const ie=12;function Ma(){return`
    <div class="nav-row">
      <button type="button" class="nav-btn" data-nav="back">뒤로</button>
      <button type="button" class="nav-btn nav-btn-main" data-nav="main">메인화면으로</button>
    </div>
  `}function Ia(e,t,n){var a,r;(a=e.querySelector('[data-nav="back"]'))==null||a.addEventListener("click",t),(r=e.querySelector('[data-nav="main"]'))==null||r.addEventListener("click",n)}function xa(e,{onBack:t,onMain:n}){let a=0,r=0,s=!1,i=!0,o=.08,b=.55,f=0,p=0,d=0,c=!1;e.innerHTML=`
    <div class="game-panel">
      <h2 class="game-title">크리켓 게임</h2>
      <p class="game-desc">공이 타격존(노란 선)에 올 때 탭/스페이스로 스윙!</p>
      <div class="cricket-stats">
        <span id="cricket-runs">득점: 0</span>
        <span id="cricket-balls">볼: 0 / ${ie}</span>
      </div>
      <canvas id="cricket-canvas" class="game-canvas cricket-canvas" width="320" height="420"></canvas>
      <button type="button" class="btn-go" id="cricket-swing">SWING!</button>
      <button type="button" class="btn-secondary hidden" id="cricket-retry">다시하기</button>
      <p class="game-feedback" id="cricket-feedback">공이 다가옵니다…</p>
      ${Ma()}
    </div>
  `;const k=e.querySelector("#cricket-canvas"),l=k.getContext("2d"),w=e.querySelector("#cricket-runs"),x=e.querySelector("#cricket-balls"),$=e.querySelector("#cricket-feedback"),v=e.querySelector("#cricket-swing"),g=e.querySelector("#cricket-retry"),M=.72,U=.09;function R(){const y=Math.min(320,Math.max(260,e.clientWidth-16||300));k.width=y,k.height=Math.round(y*1.3)}function G(){const y=k.width,N=k.height;l.clearRect(0,0,y,N),l.fillStyle="#6ec8ff",l.fillRect(0,0,y,N*.22),l.fillStyle="#3d8c3a",l.fillRect(0,N*.18,y,N*.12);for(let q=0;q<18;q++)l.fillStyle=`hsl(${q*47%360} 70% 45%)`,l.beginPath(),l.arc(10+q*(y/17),N*.22,6,0,Math.PI*2),l.fill();l.fillStyle="#4caf50",l.fillRect(0,N*.28,y,N*.72);const L=y*.28,u=(y-L)/2,h=N*.3,A=N*.58;l.fillStyle="#c4a574",l.beginPath(),l.moveTo(u+L*.15,h),l.lineTo(u+L*.85,h),l.lineTo(u+L,h+A),l.lineTo(u,h+A),l.closePath(),l.fill();const E=h+A*M;if(l.strokeStyle="#fff41a",l.lineWidth=3,l.setLineDash([6,4]),l.beginPath(),l.moveTo(u-8,E),l.lineTo(u+L+8,E),l.stroke(),l.setLineDash([]),l.fillStyle="#8d6e63",l.beginPath(),l.ellipse(y/2,h+18,10,14,0,0,Math.PI*2),l.fill(),l.fillStyle="#66bb6a",l.beginPath(),l.ellipse(y/2,h+A-10,16,22,0,0,Math.PI*2),l.fill(),l.save(),l.translate(y/2+14,h+A-18),l.rotate(f>0?-.9:-.2),l.fillStyle="#f5f5f5",l.fillRect(-4,-28,8,36),l.restore(),!i&&!c){const q=h+A*o,_=y/2+Math.sin(o*6)*4,He=7+o*4;l.beginPath(),l.arc(_,q,He,0,Math.PI*2),l.fillStyle="#ef5350",l.fill(),l.strokeStyle="#fff",l.lineWidth=1.5,l.stroke()}f>0&&(l.fillStyle="rgba(255,244,26,0.15)",l.fillRect(0,E-20,y,40))}function O(){if(r>=ie){c=!0,v.disabled=!0,v.classList.add("hidden"),g.classList.remove("hidden"),$.textContent=`경기 종료! 총 ${a}점`;return}i=!1,s=!1,o=.05,b=.48+Math.random()*.35,$.textContent="타이밍에 맞춰 스윙!"}function B(y){var h;if((h=y==null?void 0:y.preventDefault)==null||h.call(y),c||s||i)return;s=!0,f=.25,r+=1,x.textContent=`볼: ${r} / ${ie}`;const N=Math.abs(o-M);let L=0,u="헛스윙!";N<=U*.25?(L=6,u="식스! +6"):N<=U*.5?(L=4,u="포! +4"):N<=U*.75?(L=2,u="투런! +2"):N<=U&&(L=1,u="싱글! +1"),a+=L,w.textContent=`득점: ${a}`,$.textContent=u,i=!0,setTimeout(()=>{c||O(),r>=ie&&(c=!0,v.disabled=!0,v.classList.add("hidden"),g.classList.remove("hidden"),$.textContent=`경기 종료! 총 ${a}점`)},650)}function W(y){d||(d=y);const N=Math.min(.05,(y-d)/1e3);d=y,!i&&!c&&(o+=b*N,o>1.05&&(i=!0,s=!0,r+=1,x.textContent=`볼: ${r} / ${ie}`,$.textContent="놓침!",setTimeout(()=>{s=!1,r>=ie?(c=!0,v.disabled=!0,v.classList.add("hidden"),g.classList.remove("hidden"),$.textContent=`경기 종료! 총 ${a}점`):O()},500))),f>0&&(f-=N),G(),p=requestAnimationFrame(W)}function X(){a=0,r=0,c=!1,s=!1,f=0,w.textContent="득점: 0",x.textContent=`볼: 0 / ${ie}`,v.disabled=!1,v.classList.remove("hidden"),g.classList.add("hidden"),O()}function Q(y){(y.code==="Space"||y.key===" ")&&(y.preventDefault(),B(y))}return R(),O(),p=requestAnimationFrame(W),v.addEventListener("click",B),v.addEventListener("touchstart",B,{passive:!1}),k.addEventListener("pointerdown",B),g.addEventListener("click",X),window.addEventListener("keydown",Q),window.addEventListener("resize",R),Ia(e,t,n),()=>{cancelAnimationFrame(p),window.removeEventListener("keydown",Q),window.removeEventListener("resize",R)}}function Ca(){return`
    <div class="nav-row">
      <button type="button" class="nav-btn" data-nav="back">뒤로</button>
      <button type="button" class="nav-btn nav-btn-main" data-nav="main">메인화면으로</button>
    </div>
  `}function qa(e,t,n){var a,r;(a=e.querySelector('[data-nav="back"]'))==null||a.addEventListener("click",t),(r=e.querySelector('[data-nav="main"]'))==null||r.addEventListener("click",n)}const Pa=["#42a5f5","#ef5350","#ffee58","#66bb6a"],Ta=4,Ke=7;function Da(e,{onBack:t,onMain:n}){let a=0,r=3,s=!1,i=0,o=0;const b={left:!1,right:!1};let f=320,p=420,d={x:0,y:0,w:70,h:12},c={x:0,y:0,r:6,vx:0,vy:0},k=[];e.innerHTML=`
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
      ${Ca()}
    </div>
  `;const l=e.querySelector("#bo-canvas"),w=l.getContext("2d"),x=e.querySelector("#bo-lives"),$=e.querySelector("#bo-score"),v=e.querySelector("#bo-feedback"),g=e.querySelector("#bo-start");function M(){f=Math.min(320,Math.max(260,e.clientWidth-16||300)),p=Math.round(f*1.3),l.width=f,l.height=p,d.y=p-36,d.w=f*.22}function U(){k=[];const u=4,h=56,A=(f-u*(Ke+1))/Ke,E=16;for(let q=0;q<Ta;q++)for(let _=0;_<Ke;_++)k.push({x:u+_*(A+u),y:h+q*(E+u),w:A,h:E,color:Pa[q],alive:!0})}function R(){d.x=(f-d.w)/2,c.x=f/2,c.y=d.y-20;const u=-Math.PI/3+Math.random()*(Math.PI/3),h=Math.min(f,p)*1.05;c.vx=Math.sin(u)*h,c.vy=-Math.abs(Math.cos(u)*h)}function G(){x.textContent=`생명: ${"●".repeat(r)}${"○".repeat(3-r)}`,$.textContent=`점수: ${String(a).padStart(5,"0")}`}function O(){w.fillStyle="#1a1030",w.fillRect(0,0,f,p);for(const u of k)u.alive&&(w.fillStyle=u.color,B(w,u.x,u.y,u.w,u.h,4),w.fill());w.fillStyle="#fff",B(w,d.x,d.y,d.w,d.h,6),w.fill(),w.beginPath(),w.arc(c.x,c.y,c.r,0,Math.PI*2),w.fillStyle="#fff",w.fill()}function B(u,h,A,E,q,_){u.beginPath(),u.moveTo(h+_,A),u.arcTo(h+E,A,h+E,A+q,_),u.arcTo(h+E,A+q,h,A+q,_),u.arcTo(h,A+q,h,A,_),u.arcTo(h,A,h+E,A,_),u.closePath()}function W(u){o||(o=u);const h=Math.min(.033,(u-o)/1e3);if(o=u,s){const A=f*1.6*h;if(b.left&&(d.x-=A),b.right&&(d.x+=A),d.x=Math.max(0,Math.min(f-d.w,d.x)),c.x+=c.vx*h,c.y+=c.vy*h,c.x<c.r&&(c.x=c.r,c.vx*=-1),c.x>f-c.r&&(c.x=f-c.r,c.vx*=-1),c.y<c.r&&(c.y=c.r,c.vy*=-1),c.vy>0&&c.y+c.r>=d.y&&c.y-c.r<=d.y+d.h&&c.x>=d.x&&c.x<=d.x+d.w){c.y=d.y-c.r;const E=(c.x-(d.x+d.w/2))/(d.w/2),q=Math.hypot(c.vx,c.vy)*1.015,_=E*1.1;c.vx=Math.sin(_)*q,c.vy=-Math.abs(Math.cos(_)*q)}for(const E of k)if(E.alive&&c.x+c.r>E.x&&c.x-c.r<E.x+E.w&&c.y+c.r>E.y&&c.y-c.r<E.y+E.h){E.alive=!1,a+=10,G();const q=c.x+c.r-E.x,_=E.x+E.w-(c.x-c.r),He=c.y+c.r-E.y,on=E.y+E.h-(c.y-c.r),ln=Math.min(q,_),cn=Math.min(He,on);ln<cn?c.vx*=-1:c.vy*=-1;break}k.every(E=>!E.alive)&&(s=!1,v.textContent=`클리어! 점수 ${a}`),c.y>p+20&&(r-=1,G(),r<=0?(s=!1,v.textContent=`게임 오버 · ${a}점`):(R(),v.textContent="생명 -1! 계속…"))}O(),i=requestAnimationFrame(W)}function X(){a=0,r=3,s=!0,U(),R(),G(),v.textContent="화이팅!"}function Q(u){const h=l.getBoundingClientRect(),A=(u-h.left)/h.width*f;d.x=Math.max(0,Math.min(f-d.w,A-d.w/2))}function y(u){var A;u.preventDefault();const h=((A=u.touches)==null?void 0:A[0])||u;Q(h.clientX)}function N(u){(u.key==="ArrowLeft"||u.key==="a"||u.key==="A")&&(b.left=!0),(u.key==="ArrowRight"||u.key==="d"||u.key==="D")&&(b.right=!0)}function L(u){(u.key==="ArrowLeft"||u.key==="a"||u.key==="A")&&(b.left=!1),(u.key==="ArrowRight"||u.key==="d"||u.key==="D")&&(b.right=!1)}return M(),U(),R(),G(),O(),i=requestAnimationFrame(W),g.addEventListener("click",X),l.addEventListener("pointerdown",y),l.addEventListener("pointermove",u=>{(u.buttons||u.pressure>0)&&y(u)}),l.addEventListener("touchstart",y,{passive:!1}),l.addEventListener("touchmove",y,{passive:!1}),window.addEventListener("keydown",N),window.addEventListener("keyup",L),window.addEventListener("resize",M),qa(e,t,n),()=>{cancelAnimationFrame(i),window.removeEventListener("keydown",N),window.removeEventListener("keyup",L),window.removeEventListener("resize",M)}}const m=document.getElementById("app");let K=null,le=null,Z=null,be=null,vt=!1;const St=new Set(["rest","game-dart","game-cricket","game-breakout","admin","admin-users","admin-logs","admin-user-logs"]),_a={login:Ba,main:Fa,help:Oa,"change-password":Ha,"account-withdraw":Ga,profile:Ra,grade:tr,subject:nr,calculator:ar,rest:rr,admin:Wa,"admin-users":Ka,"admin-logs":Va,"admin-user-logs":za,"game-dart":()=>Ve("dart"),"game-cricket":()=>Ve("cricket"),"game-breakout":()=>Ve("breakout")};Ua();function Ua(){ea().then(()=>it()).finally(()=>{S(Tt()?"main":"login")})}function S(e,t={}){be&&(be(),be=null),vt&&!St.has(e)&&oa(),e!=="login"&&!Tt()&&(e="login",t={});const n=_a[e];n&&(m.innerHTML="",n(t),vt=St.has(e),window.scrollTo(0,0))}function F(e){e.querySelectorAll("[data-action]").forEach(t=>{t.addEventListener("click",()=>ja(t.dataset.action))})}function ja(e){if(e==="main"){K=null,le=null,Z=null,S("main");return}if(e==="grade"){le=null,Z=null,S("grade");return}if(e==="help"&&S("help"),e==="change-password"&&S("change-password"),e==="account-withdraw"&&S("account-withdraw"),e==="profile"&&S("profile"),e==="logout"){if(!Ze(pe()))return;Kn().finally(()=>S("login"));return}if(e==="rest"&&S("rest"),e==="admin"){H()&&S("admin");return}if(e==="admin-users"){H()&&S("admin-users");return}if(e==="admin-logs"){H()&&S("admin-logs");return}if(e==="subject"&&S("subject",{grade:K}),e==="game-dart"&&S("game-dart"),e==="game-cricket"&&S("game-cricket"),e==="game-breakout"&&S("game-breakout"),e.startsWith("pick-grade-")){K=Number(e.replace("pick-grade-","")),le=null,Z=null,S("subject",{grade:K});return}if(e.startsWith("pick-subject-")){const t=decodeURIComponent(e.replace("pick-subject-",""));le=t;const n=zt(K,t);Z=(n.length===1,n[0]),S("calculator",{grade:K,subject:t,semester:Z});return}e.startsWith("pick-semester-")&&(Z=Number(e.replace("pick-semester-","")),S("calculator",{grade:K,subject:le,semester:Z}))}function Ba(){let e="login";const t=()=>{var $,v;const n=e==="register";m.innerHTML=j(`
      <div class="stack-screen login-screen">
        ${te("globe globe-large")}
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
        ${ne(J.footer)}
      </div>
    `);const a=m.querySelector("#login-error"),r=m.querySelector("#login-ok"),s=m.querySelector("#verify-actions"),i=m.querySelector("#login-email"),o=m.querySelector("#login-name"),b=m.querySelector("#login-password"),f=m.querySelector("#login-password2"),p=m.querySelector("#login-submit"),d=g=>{r.classList.add("hidden"),a.textContent=g,a.classList.remove("hidden")},c=g=>{a.classList.add("hidden"),r.textContent=g,r.classList.remove("hidden")},k=(g,M)=>{p.disabled=g,g?(p.dataset.label=p.textContent,p.textContent=n?"가입 중…":"로그인 중…"):p.dataset.label&&(p.textContent=p.dataset.label)};m.querySelectorAll("[data-mode]").forEach(g=>{g.addEventListener("click",()=>{e=g.dataset.mode,t()})});const l=g=>{const M=tt(g);V({type:"user_login",message:`로그인: ${M}`,account:g.account,displayName:g.displayName||"",studentId:g.studentId||""}),H()&&V({type:"admin_login",message:"관리자 계정 로그인 — 관리자 모드 자동 활성화",account:g.account}),S("main"),it(),ct()},w=g=>{c(g.error),s.classList.remove("hidden")},x=async()=>{a.classList.add("hidden"),r.classList.add("hidden"),s.classList.add("hidden"),k(!0);try{if(e==="register"){if(b.value!==((f==null?void 0:f.value)||"")){d("비밀번호 확인이 일치하지 않습니다.");return}const M=await Jn(i.value,b.value,(o==null?void 0:o.value)||"");if(M.needVerify){w(M);return}if(!M.ok){d(M.error);return}l(M.user);return}const g=await Yn(i.value,b.value);if(g.needVerify){w(g);return}if(!g.ok){d(g.error);return}l(g.user)}finally{k(!1)}};p.addEventListener("click",x),[i,o,b,f].filter(Boolean).forEach(g=>{g.addEventListener("keydown",M=>{M.key==="Enter"&&x()})}),($=m.querySelector("#verify-refresh"))==null||$.addEventListener("click",async()=>{k(!0);const g=await Qn();if(k(!1),g.needVerify){w(g);return}if(!g.ok){d(g.error);return}l(g.user)}),(v=m.querySelector("#verify-resend"))==null||v.addEventListener("click",async()=>{const g=await Zn();if(!g.ok){d(g.error);return}c(g.message),s.classList.remove("hidden")})};t()}function Fa(){const e=ca(),t=tt()||pe()||"",n=Ze(pe());m.innerHTML=j(`
    <div class="main-screen">
      <button type="button" class="help-btn" data-action="help" aria-label="앱 정보">?</button>
      <div class="main-header">
        <div class="title-block">
          ${Sa()}
          <h1 class="app-title">${J.title}</h1>
        </div>
        <p class="app-subtitle">${J.subtitle}</p>
        <p class="main-quote">"${e}"</p>
      </div>
      <div class="main-body">
        <p class="login-user muted">${I(t)}</p>
        <button type="button" class="link-btn" data-action="profile">내 정보 수정</button>
        ${n?'<button type="button" class="link-btn" data-action="logout">로그아웃</button>':""}
        <button type="button" class="go-btn" data-action="grade" aria-label="시작">
          ${$a()}
          <span class="go-text">GO</span>
        </button>
      </div>
      <p class="main-footer">${J.footer}</p>
    </div>
  `),F(m)}function Ra(){const e=D(),t=Ze(e==null?void 0:e.account);m.innerHTML=j(`
    <div class="stack-screen">
      ${te()}
      <h2 class="screen-title">내 정보</h2>
      <div class="login-form profile-form">
        <p class="muted login-hint">로그인 계정: ${I((e==null?void 0:e.account)||"")}</p>
        <label class="field">
          <span>이름</span>
          <input type="text" id="profile-name" value="${I((e==null?void 0:e.displayName)||"")}" maxlength="20" />
        </label>
        <label class="field">
          <span>학번 (4자리)</span>
          <input type="text" id="profile-sid" value="${I((e==null?void 0:e.studentId)||"")}" inputmode="numeric" maxlength="4" placeholder="1111" />
        </label>
        <button type="button" class="btn-go" id="profile-save">저장</button>
        ${t?'<button type="button" class="link-btn" data-action="logout">로그아웃</button>':""}
        <p class="warn hidden" id="profile-error"></p>
        <p class="ok-msg hidden" id="profile-ok"></p>
      </div>
      ${z()}
    </div>
  `);const n=m.querySelector("#profile-error"),a=m.querySelector("#profile-ok"),r=m.querySelector("#profile-name"),s=m.querySelector("#profile-sid"),i=m.querySelector("#profile-save");i.addEventListener("click",async()=>{n.classList.add("hidden"),a.classList.add("hidden"),i.disabled=!0;const o=await Xn({displayName:r.value,studentId:s.value});if(i.disabled=!1,!o.ok){n.textContent=o.error,n.classList.remove("hidden");return}a.textContent="저장되었습니다.",a.classList.remove("hidden"),V({type:"profile_update",message:`정보 수정: ${tt(o.user)}`,displayName:o.user.displayName,studentId:o.user.studentId})}),F(m)}function an(){const e=D();return!!(e!=null&&e.account)&&!H()&&!(e!=null&&e.isAdminAccount)&&!String((e==null?void 0:e.account)||"").toLowerCase().includes("@gmail.com")}function Oa(){var a;const e=se(),t=!!((a=D())!=null&&a.account),n=an();m.innerHTML=j(`
    <div class="stack-screen">
      ${te()}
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
  `),F(m)}function Ha(){var t;if(!((t=D())!=null&&t.account)){S("help");return}m.innerHTML=j(`
    <div class="stack-screen">
      ${te("globe globe-small")}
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
  `),F(m);const e=m.querySelector("#btn-change-pw");e==null||e.addEventListener("click",async()=>{var o,b,f;const n=m.querySelector("#pw-error"),a=m.querySelector("#pw-ok"),r=p=>{a==null||a.classList.add("hidden"),n&&(n.textContent=p,n.classList.remove("hidden"))},s=p=>{n==null||n.classList.add("hidden"),a&&(a.textContent=p,a.classList.remove("hidden"))};e.disabled=!0;const i=await Vn(((o=m.querySelector("#pw-current"))==null?void 0:o.value)||"",((b=m.querySelector("#pw-new"))==null?void 0:b.value)||"",((f=m.querySelector("#pw-new2"))==null?void 0:f.value)||"");if(e.disabled=!1,!i.ok){r(i.error||"변경 실패");return}m.querySelector("#pw-current").value="",m.querySelector("#pw-new").value="",m.querySelector("#pw-new2").value="",s("비밀번호가 변경되었습니다.")})}function Ga(){if(!an()){S("help");return}m.innerHTML=j(`
    <div class="stack-screen">
      ${te("globe globe-small")}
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
  `),F(m);const e=m.querySelector("#btn-withdraw");e==null||e.addEventListener("click",async()=>{var s;const t=m.querySelector("#withdraw-error"),n=((s=m.querySelector("#withdraw-password"))==null?void 0:s.value)||"",a=i=>{t&&(t.textContent=i,t.classList.remove("hidden"))};if(!window.confirm(`정말 탈퇴할까요?
탈퇴 후 같은 계정으로 다시 회원가입할 수 있습니다.`)||!window.confirm("마지막 확인: 계정 탈퇴를 진행합니다."))return;e.disabled=!0;const r=await zn(n);if(!r.ok){a(r.error||"탈퇴 실패"),e.disabled=!1;return}la(),window.alert("탈퇴되었습니다. 다시 회원가입해 주세요."),S("login")})}function Wa(){var b,f,p;if(!H()){S("help");return}const e=Y(),t=Ht(),n=e.standardScale,a=e.artsScale,r=t.configured?`Firebase 연결됨 (${t.projectId})`:"Firebase 미설정 — src/firebase-config.js 에 키를 넣어주세요",s=t.isCloudAdmin?"클라우드 관리자 로그인됨 — 전체 기록 조회·설정 저장 가능":"클라우드 전체 기록/설정 수정은 관리자 로그인 후에만 가능합니다.";m.innerHTML=j(`
    <div class="stack-screen admin-screen">
      <h2 class="screen-title">관리자 모드</h2>
      <p class="screen-desc">기기 ID: ${de()}</p>
      <p class="muted admin-note">${r}</p>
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
          ${n.map((d,c)=>`
            <label>${d.letter}
              <input type="number" data-scale="std" data-i="${c}" data-letter="${d.letter}" min="0" max="100" value="${d.min}" />
            </label>
          `).join("")}
        </div>
        <h4>예체능 등급 기준 (점 이상)</h4>
        <div class="admin-scale" id="adm-arts">
          ${a.map((d,c)=>`
            <label>${d.letter}
              <input type="number" data-scale="arts" data-i="${c}" data-letter="${d.letter}" min="0" max="100" value="${d.min}" />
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
      ${ne("ADMIN")}
    </div>
  `),F(m);function i(d){const c=Number(d)||0;return c<1024?`${c} B`:c<1024*1024?`${(c/1024).toFixed(1)} KB`:`${(c/(1024*1024)).toFixed(2)} MB`}async function o(){const d=m.querySelector("#adm-usage");if(!d)return;d.textContent="불러오는 중…";const c=await Ot();if(!c.ok){d.textContent=c.error||"사용량을 불러오지 못했습니다.";return}const k=1,l=(c.estimateBytes||0)/(1024*1024*1024),w=Math.min(100,l/k*100);d.innerHTML=`
      활동 기록 <strong>${c.activityLogs}</strong>건 ·
      회원 <strong>${c.userProfiles}</strong>명 ·
      차단 <strong>${c.blockedAccounts}</strong>건<br/>
      문서 합계 <strong>${c.totalDocs}</strong>개 ·
      예상 용량 <strong>${i(c.estimateBytes)}</strong>
      (무료 약 1GB 중 ~${w.toFixed(3)}%)<br/>
      <span class="muted">실제 Firebase 청구량과 다를 수 있는 추정치입니다.</span>
    `}o(),(b=m.querySelector("#adm-usage-refresh"))==null||b.addEventListener("click",()=>o()),(f=m.querySelector("#adm-save"))==null||f.addEventListener("click",async()=>{var w,x;const d=Number((w=m.querySelector("#adm-unlock"))==null?void 0:w.value),c=!!((x=m.querySelector("#adm-free-games"))!=null&&x.checked),k=[...m.querySelectorAll('[data-scale="std"]')].map($=>({letter:$.dataset.letter,min:Number($.value)||0})),l=[...m.querySelectorAll('[data-scale="arts"]')].map($=>({letter:$.dataset.letter,min:Number($.value)||0}));Ut({restUnlockUses:Number.isFinite(d)&&d>0?d:8,freeGames:c,standardScale:k,artsScale:l}),window.alert(C()?"설정을 저장했고 클라우드에도 올렸습니다.":"설정을 이 기기에 저장했습니다. (Firebase 미설정)"),S("admin")}),(p=m.querySelector("#adm-feedback-save"))==null||p.addEventListener("click",()=>{var c,k;const d=(k=(c=m.querySelector("#adm-feedback"))==null?void 0:c.value)==null?void 0:k.trim();if(!d){window.alert("내용을 입력하세요.");return}V({type:"game_feedback",message:d}),window.alert("피드백을 저장했습니다."),S("admin")})}function Ka(){var n;if(!H()){S("help");return}m.innerHTML=j(`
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
      ${ne("ADMIN")}
    </div>
  `),F(m);async function e(){const a=m.querySelector("#adm-blocked");if(!a)return;a.innerHTML='<p class="muted">불러오는 중…</p>';const r=await Je();if(r.error&&r.accounts.length===0){a.innerHTML=`<p class="warn">${I(r.error)}</p>`;return}if(r.accounts.length===0){a.innerHTML='<p class="muted">차단된 계정이 없습니다.</p>';return}a.innerHTML=r.accounts.map(s=>`
      <article class="admin-user-item admin-blocked-item">
        <span class="admin-blocked-email">${I(s.account)}</span>
        <button type="button" class="btn-secondary adm-unblock"
          data-account="${I(s.account)}">차단 해제</button>
      </article>`).join(""),a.querySelectorAll(".adm-unblock").forEach(s=>{s.addEventListener("click",async()=>{const i=s.dataset.account||"";if(!window.confirm(`${i}
차단을 해제할까요? 다시 가입·로그인할 수 있습니다.`))return;s.disabled=!0;const o=await Ye(i);if(!o.ok){window.alert(o.error||"차단 해제 실패"),s.disabled=!1;return}window.alert("차단 해제되었습니다."),e()})})}async function t(){const a=m.querySelector("#adm-users");a&&(a.innerHTML='<p class="muted">불러오는 중…</p>');const r=await jt();if(a){if(r.error&&r.users.length===0){a.innerHTML=`<p class="warn">${I(r.error)}</p>`;return}if(r.users.length===0)a.innerHTML='<p class="muted">아직 가입한 학생이 없습니다.</p>';else{const s=se();a.innerHTML=`
      <div class="admin-user-head">
        <span>이름</span><span>년도·학번</span><span>과목</span><span>해금</span><span>관리</span>
      </div>
      ${r.users.map(i=>`
        <article class="admin-user-item">
          <span>${I(i.displayName||"-")}</span>
          <span>${I(`${i.year||"-"} ${i.studentId||""}`.trim())}</span>
          <span>${i.uniqueSubjectCount}/${s}</span>
          <span>${i.gameUnlockCount}회</span>
          <span class="admin-user-actions">
            <button type="button" class="btn-secondary adm-user-logs"
              data-account="${I(i.account)}"
              data-name="${I(i.displayName||"")}"
              data-year="${I(i.year||"")}"
              data-sid="${I(i.studentId||"")}">기록</button>
            <button type="button" class="btn-secondary adm-del-user"
              data-uid="${I(i.uid)}"
              data-account="${I(i.account)}"
              data-name="${I(i.displayName||"")}">삭제</button>
          </span>
        </article>`).join("")}
    `,a.querySelectorAll(".adm-user-logs").forEach(i=>{i.addEventListener("click",()=>{S("admin-user-logs",{account:i.dataset.account||"",displayName:i.dataset.name||"",year:i.dataset.year||"",studentId:i.dataset.sid||""})})}),a.querySelectorAll(".adm-del-user").forEach(i=>{i.addEventListener("click",async()=>{const o=i.dataset.name||"",b=i.dataset.account||"";if(!window.confirm(`${o||b} 계정을 삭제할까요?`))return;const f=window.confirm(`영구차단도 같이 할까요?

확인 = 삭제 + 차단 (재가입·로그인 불가)
취소 = 삭제만 (차단 안 함)`);i.disabled=!0;const p=await Bt({uid:i.dataset.uid,account:b,displayName:o,block:f});if(!p.ok){window.alert(p.error||"삭제 실패"),i.disabled=!1;return}window.alert(f?"삭제 + 차단 완료":"삭제만 완료 (차단 안 함)"),t(),e()})})}await e()}}(async()=>{const a="schoolMetricsUnblock_20251413_haeyeon_v2";if(localStorage.getItem(a)){t();return}const r=["20251413@haeyeon.ms.kr"],s=await Je(),i=new Set((s.accounts||[]).map(b=>b.account));let o=!1;for(const b of r){if(!i.has(b))continue;(await Ye(b)).ok&&(o=!0)}localStorage.setItem(a,"1"),o&&window.alert("20251413@haeyeon.ms.kr 차단을 해제했습니다."),t()})(),(n=m.querySelector("#adm-refresh-users"))==null||n.addEventListener("click",()=>t())}function Va(){var n,a,r;if(!H()){S("help");return}m.innerHTML=j(`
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
      ${ne("ADMIN")}
    </div>
  `),F(m);let e=Be();async function t(){const s=m.querySelector("#adm-logs"),i=m.querySelector("#adm-log-count");s&&(s.innerHTML='<p class="muted">불러오는 중…</p>');const o=await ot();e=o.logs,i&&(i.textContent=`${e.length}건 · ${o.source}${o.error?" · 오류":""}`),s&&(s.innerHTML=rn(e.slice(0,120),{showWho:!0}))}t(),(n=m.querySelector("#adm-refresh-logs"))==null||n.addEventListener("click",()=>t()),(a=m.querySelector("#adm-export"))==null||a.addEventListener("click",async()=>{const s=Rt(e);try{await navigator.clipboard.writeText(s),window.alert("기록이 클립보드에 복사되었습니다.")}catch{window.prompt("아래 내용을 복사하세요",s)}}),(r=m.querySelector("#adm-clear-logs"))==null||r.addEventListener("click",async()=>{window.confirm("로컬+클라우드 활동 기록을 비울까요?")&&(await Ft({cloud:!0}),S("admin-logs"))})}function za({account:e,displayName:t,year:n,studentId:a}={}){var i;if(!H()){S("help");return}if(!e){S("admin-users");return}const r=[t,n,a].filter(Boolean).join(" · ")||e;m.innerHTML=j(`
    <div class="stack-screen admin-screen">
      <h2 class="screen-title">회원 활동 기록</h2>
      <p class="muted admin-note">${I(r)}</p>
      <p class="muted admin-note">${I(e)}</p>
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
      ${ne("ADMIN")}
    </div>
  `),F(m);async function s(){const o=m.querySelector("#adm-user-logs"),b=m.querySelector("#adm-user-log-count");o&&(o.innerHTML='<p class="muted">불러오는 중…</p>');const f=await ot(),p=Ja(f.logs,e);b&&(b.textContent=`${p.length}건 · ${f.source}${f.error?" · 오류":""}`),o&&(o.innerHTML=rn(p.slice(0,200),{showWho:!1}))}s(),(i=m.querySelector("#adm-refresh-user-logs"))==null||i.addEventListener("click",()=>s())}function Ja(e,t){const n=String(t||"").trim().toLowerCase();return n?(e||[]).filter(a=>String(a.account||"").trim().toLowerCase()===n):[]}function rn(e,{showWho:t=!0}={}){return e.length?e.map(n=>{const r=[n.year,n.studentId,n.displayName].filter(o=>o&&o!=="admin").join(" · ")||n.account||n.deviceId||"",s=er(n);return`
      <article class="admin-log-item">
        <header>${t?`${I(r)} · ${I($t(n.type))} · ${Lt(n.at)}`:`${I($t(n.type))} · ${Lt(n.at)}`}</header>
        <p>${I(n.message||"")}</p>
        ${s?`<pre>${I(s)}</pre>`:""}
      </article>`}).join(""):'<p class="muted">아직 기록이 없습니다.</p>'}function $t(e){return{calc:"성적 계산",user_login:"로그인",user_withdraw:"계정 탈퇴",password_change:"비밀번호 변경",admin_login:"관리자 로그인",admin_settings:"설정 변경",admin_clear_logs:"기록 초기화",admin_delete_user:"계정 삭제",admin_unblock_user:"차단 해제",game_open:"미니게임",game_feedback:"게임 피드백",profile_update:"정보 수정"}[e]||e||"기록"}function sn(e,t){var r,s;const n=String(e||""),a=n.match(/^(\d+)-(.+)-(\d+)-(\d+)$/);if(a){const i=Number(a[1]),o=a[2],b=Number(a[3]),f=Number(a[4]),p=(r=Xe(i,o,b)[f])==null?void 0:r.label;if(p)return p}if(t!=null&&t.grade&&(t!=null&&t.subject)&&(t==null?void 0:t.semester)!=null){const i=n.match(/(\d+)$/);if(i){const o=(s=Xe(Number(t.grade),t.subject,Number(t.semester))[Number(i[1])])==null?void 0:s.label;if(o)return o}}return n}function Ya(e){if(!(e!=null&&e.grade)||!(e!=null&&e.subject)||(e==null?void 0:e.semester)==null)return null;const t=ut(Number(e.grade),e.subject,Number(e.semester));if(!t.length)return null;const n={};for(const a of t)n[a.key]="";if(Array.isArray(e.scoreLines))for(const a of e.scoreLines){if(a.key&&a.key in n){n[a.key]=a.score;continue}const r=t.find(s=>s.label===a.label);r&&(n[r.key]=a.score)}else if(e.scores&&typeof e.scores=="object")for(const[a,r]of Object.entries(e.scores))a in n&&(n[a]=r);else return null;return{items:t,scores:n}}function Xa(e){let t=e==null?void 0:e.needed;if((t==null?void 0:t.needed)==null||!(t!=null&&t.targetLetter)){const n=Ya(e);if(n){const a=ft(n.items,n.scores);t=en(n.items,n.scores,a,e.subject)}}return(t==null?void 0:t.needed)!=null&&(t!=null&&t.targetLetter)?`한 단계 상위 ${ae(t.targetLetter)} → 남은 항목 평균 ${t.needed}점 이상`:(t==null?void 0:t.message)==="이미 최고 등급입니다."?"한 단계 상위 등급 없음 (이미 최고 등급)":(t==null?void 0:t.message)==="모든 항목이 입력되었습니다."?"남은 항목 없음 (전부 입력됨)":e!=null&&e.neededLine?e.neededLine:""}function Qa(e,t){const n=e.label||sn(e.key,t);return e.missing||e.score===null||e.score===void 0||e.score===""?`${n}: 미입력`:`${n}: ${e.score}점`}function Za(e){if((e==null?void 0:e.grade)!=null&&(e!=null&&e.subject)&&(e==null?void 0:e.semester)!=null){const t=ut(Number(e.grade),e.subject,Number(e.semester));if(t.length){const n=new Map,a=new Map;if(Array.isArray(e.scoreLines))for(const r of e.scoreLines)r.key&&n.set(r.key,r),r.label&&a.set(r.label,r);if(e.scores&&typeof e.scores=="object")for(const[r,s]of Object.entries(e.scores))n.set(r,{key:r,score:s,missing:s===""||s==null});return t.map(r=>{const s=n.get(r.key)||a.get(r.label);if(!s||s.missing||s.score===""||s.score==null)return{key:r.key,label:r.label,weight:r.weight,score:null,missing:!0};const i=Number(s.score);return Number.isFinite(i)?{key:r.key,label:r.label,weight:r.weight,score:i,missing:!1}:{key:r.key,label:r.label,weight:r.weight,score:null,missing:!0}})}}return Array.isArray(e==null?void 0:e.scoreLines)&&e.scoreLines.length?e.scoreLines:e!=null&&e.scores&&typeof e.scores=="object"?Object.entries(e.scores).map(([t,n])=>({key:t,label:sn(t,e),score:n===""||n==null?null:Number(n),missing:n===""||n==null||!Number.isFinite(Number(n))})):[]}function er(e){const t=e==null?void 0:e.detail;if(!t)return"";if(typeof t=="string")return t;const n=[],a=Za(t);for(const s of a)n.push(Qa(s,t));t.rounded!=null&&n.push(`합계(반올림): ${t.rounded}점`),t.letter&&n.push(`현재 등급: ${ae(t.letter)}`);const r=Xa(t);return r&&n.push(r),n.join(`
`)}function I(e){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Lt(e){try{const t=new Date(e);return`${t.getMonth()+1}/${t.getDate()} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`}catch{return e}}function tr(){const e=Ne(),t=Vt();m.innerHTML=j(`
    <div class="stack-screen grade-screen">
      ${te()}
      <h2 class="screen-title">자신의 학년을 선택하세요</h2>
      <div class="grade-list">
        <button type="button" class="grade-btn grade-1" data-action="pick-grade-1">1학년</button>
        <button type="button" class="grade-btn grade-2" data-action="pick-grade-2">2학년</button>
        <button type="button" class="grade-btn grade-3" data-action="pick-grade-3">3학년</button>
      </div>
      ${e?'<button type="button" class="rest-btn" data-action="rest">휴식 · 미니게임</button>':`<p class="unlock-hint">${t}</p>`}
      ${z()}
      ${ne(J.subtitle)}
    </div>
  `),F(m)}function nr({grade:e}){if(!e||!$e(e)){S("grade");return}K=e;const t=$e(e),n=ua(e);m.innerHTML=j(`
    <div class="stack-screen ${tn(e)}">
      ${te()}
      <h2 class="screen-title">${t.label} 과목 선택</h2>
      ${t.note?`<p class="screen-note">${t.note}</p>`:""}
      ${Qt()}
      <div class="subject-list">
        ${n.map(a=>`<button type="button" class="subject-btn" data-action="pick-subject-${encodeURIComponent(a)}">${a}</button>`).join("")}
      </div>
      <div class="nav-row">
        <button type="button" class="link-btn" data-action="grade">학년 선택으로</button>
        ${z()}
      </div>
      ${ne(J.subtitle)}
    </div>
  `),F(m),Zt(m)}function ar({grade:e,subject:t,semester:n}){if(!e||!t||!n){S("subject",{grade:K});return}K=e,le=t,Z=n;const a=$e(e),r=zt(e,t),s=ut(e,t,n),i=yt(e,t,n),o={},b=r.length>1?`<div class="semester-tabs">
          ${r.map(c=>`<button type="button" class="semester-tab ${c===n?"active":""}" data-action="pick-semester-${c}">${yt(e,t,c)}</button>`).join("")}
        </div>`:`<p class="semester-only">${i}</p>`;m.innerHTML=j(`
    <div class="stack-screen calculator-screen ${tn(e)}">
      ${te("globe globe-small")}
      <h2 class="screen-title subject-title">${t}</h2>
      <p class="screen-desc">${a.label} · ${i}${mt(t)?" · 예체능(A·B·C)":" · 일반(A~E)"}</p>
      ${Qt(t)}
      ${b}
      <form id="calc-form" class="calc-form"></form>
      <button type="submit" form="calc-form" class="btn-calc">계산하기</button>
      <div id="calc-result" class="calc-result hidden"></div>
      <div class="nav-row">
        <button type="button" class="link-btn" data-action="subject">과목 선택으로</button>
        ${z()}
      </div>
      ${ne(J.subtitle)}
    </div>
  `);const f=m.querySelector("#calc-form");let p="";for(const c of s){if(c.kind!==p){p=c.kind;const l=document.createElement("h3");l.className="section-heading",l.textContent=c.kind==="exam"?"지필고사":"수행평가",f.appendChild(l)}const k=document.createElement("label");k.className="score-row",k.innerHTML=`
      <span>${c.label} <em>${c.weight}%</em></span>
      <input type="number" min="0" max="100" step="0.1" inputmode="decimal"
        name="${c.key}" placeholder="점수" />
    `,f.appendChild(k)}const d=m.querySelector("#calc-result");f.addEventListener("submit",c=>{var R,G,O,B,W,X,Q,y,N;c.preventDefault();const k=new FormData(f);for(const L of s)o[L.key]=k.get(L.key);const l=va(s,o,t);if(!l){d.classList.remove("hidden"),d.innerHTML='<p class="warn">최소 1개 이상 점수를 입력하세요.</p>';return}const w=sa(t),x=s.map(L=>{const u=o[L.key];if(u===""||u===null||u===void 0)return{key:L.key,label:L.label,weight:L.weight,score:null,missing:!0};const h=Number(u);return Number.isFinite(h)?{key:L.key,label:L.label,weight:L.weight,score:h,missing:!1}:{key:L.key,label:L.label,weight:L.weight,score:null,missing:!0}});let $="";((R=l.needed)==null?void 0:R.needed)!=null&&((G=l.needed)!=null&&G.targetLetter)?$=`한 단계 상위 ${ae(l.needed.targetLetter)} → 남은 항목 평균 ${l.needed.needed}점 이상`:((O=l.needed)==null?void 0:O.message)==="이미 최고 등급입니다."?$="한 단계 상위 등급 없음 (이미 최고 등급)":((B=l.needed)==null?void 0:B.message)==="모든 항목이 입력되었습니다."?$="남은 항목 없음 (전부 입력됨)":(W=l.needed)!=null&&W.message&&($=l.needed.message),V({type:"calc",message:`${e}학년 ${t} (${i}) → ${l.rounded}점 · 현재 ${ae(l.letter)}`,detail:{grade:e,subject:t,semester:n,semLabel:i,scoreLines:x,rounded:l.rounded,letter:l.letter,average:l.average,needed:l.needed?{targetLetter:l.needed.targetLetter,needed:l.needed.needed,message:l.needed.message}:null,neededLine:$}});let v="";((X=l.needed)==null?void 0:X.needed)!=null?v=`<p>한 단계 상위 <strong>${ae(l.needed.targetLetter)}</strong> → 남은 항목 평균 <strong>${l.needed.needed}점</strong> 이상</p>`:((Q=l.needed)==null?void 0:Q.message)==="이미 최고 등급입니다."?v="<p>한 단계 상위 등급 없음 (이미 최고 등급)</p>":((y=l.needed)==null?void 0:y.message)==="모든 항목이 입력되었습니다."?v="<p>남은 항목 없음 (전부 입력됨)</p>":(N=l.needed)!=null&&N.message&&(v=`<p>${l.needed.message}</p>`);let g="";if(l.projection.remainingCount>0&&l.letter===l.projLetter){const L=ae(l.letter);let u="";l.confirmMin&&(l.confirmMin.minScore<=0?u=`<p>남은 항목이 <strong>0점</strong>이어도 ${L} 유지</p>`:u=`<p>남은 항목 각각 최소 <strong>${l.confirmMin.minScore}점</strong> 이상이면 ${L} 유지</p>`),g=`
        <p><strong>${L} 확정입니다.</strong></p>
        ${u}
      `}let M="";ha(l)&&(M=`<p class="cheer-msg">${wa()}</p>`);let U="";w.justUnlocked?U=`<p class="success">서로 다른 과목 ${se()}개 달성! 학년 선택에서 휴식 미니게임 이용</p>`:Ne()?U='<p class="success">휴식 미니게임 이용 가능 (학년 선택 화면)</p>':w.isNew?U=`<p class="muted">${Vt()}</p>`:U='<p class="muted">이미 계산한 과목입니다. 다른 과목을 계산하면 해금에 가까워져요.</p>',d.classList.remove("hidden"),d.innerHTML=`
      <h3>${t} 결과</h3>
      <p>총점(반올림) <strong>${l.rounded}점</strong> · 현재 <strong>${ae(l.letter)}</strong></p>
      ${v}
      <p class="muted">가중 평균 ${l.average.toFixed(1)}점</p>
      <p>남은 항목 100점 시 <strong>${l.projRounded}점</strong> · <strong>${ae(l.projLetter)}</strong></p>
      ${g}
      ${M}
      ${U}
    `}),F(m),Zt(m)}function rr(){if(!Ne()){S("grade");return}m.innerHTML=j(`
    <div class="stack-screen">
      ${te()}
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
      ${ne(J.subtitle)}
    </div>
  `),F(m)}function Ve(e){if(!Ne()){S("grade");return}V({type:"game_open",message:`미니게임 시작: ${e}${Ee()?" (관리자)":""}`,detail:{type:e}}),m.innerHTML=j('<div id="game-root"></div>',"game-screen");const t=m.querySelector("#game-root"),n={onBack:()=>S("rest"),onMain:()=>{K=null,le=null,Z=null,S("main")}};e==="dart"?be=Na(t,n)??null:e==="cricket"?be=xa(t,n)??null:e==="breakout"&&(be=Da(t,n)??null)}
