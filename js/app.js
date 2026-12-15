(function(){
"use strict";const C=window.TermiteCore;
const $=id=>document.getElementById(id);
const T={
en:{tabs:["Guide","Species","Colony & Risk","My Log","Quiz"],guideH:"Termites at a glance",guideNote:"Facts are source-labelled. The species list is the Bangladesh tea-garden list (Ahmed, 2005) plus one urban species reported in Dhaka — it is not a complete national checklist. This app does not identify an infestation; for treatment, consult a licensed pest professional.",
spH:"Species in Bangladesh (tea + urban)",spEmpty:"No species matches. Try another search.",showing:n=>`Showing ${n} of ${C.SPECIES.length} species`,
colonyH:"Inside the colony",riskH:"Home risk checker",riskP:"Tick the signs you have actually seen at home. This is a guide to urgency, not a diagnosis.",
checkRisk:"Check risk",risk:(s,m,l)=>`Risk score ${s}/${m} — ${{none:"no signs ticked",low:"LOW: keep watching, fix damp and wood-soil contact",medium:"MEDIUM: inspect woodwork soon and consider a professional inspection",high:"HIGH: strong signs — get a licensed pest inspection promptly"}[l]}.`,
logH:"My sighting log",add:"Add",exp:"Export JSON",imp:"Import JSON",wipe:"Erase all",
placePh:"Place (e.g. Mirpur home, Sylhet tea garden)",needPlace:"Please enter a place first.",added:"Sighting added.",badCount:"Count must be a whole number of 1 or more.",
emptyLog:"No sightings yet. Add your first one above.",del:"Delete",imported:n=>`Imported ${n} sightings.`,importBad:"Import rejected: file is not a valid Termite BD export.",
wiped:"All sightings erased.",confirmWipe:"Erase all sightings? This cannot be undone.",
quizH:"Quiz — 8 questions",check:"Check answers",score:n=>`Score: ${n}/8`,best:n=>`Best score on this device: ${n}/8`,
foot:"Termite BD · Muse Project Factory run #645 · Offline — your log stays in this browser (localStorage). Sources: J. Tea Science Research (Ahmed 2005 list), PMC7564584, Britannica, Pervez Termite Biology.",
other:"Other sign"},
bn:{tabs:["গাইড","প্রজাতি","কলোনি ও ঝুঁকি","আমার লগ","কুইজ"],guideH:"এক নজরে উইপোকা",guideNote:"তথ্যগুলোতে সূত্র দেওয়া আছে। প্রজাতির তালিকাটি বাংলাদেশের চা-বাগানের তালিকা (আহমেদ, ২০০৫) ও ঢাকায় রিপোর্ট করা একটি শহুরে প্রজাতি — এটি সম্পূর্ণ জাতীয় তালিকা নয়। এই অ্যাপ উপদ্রব শনাক্ত করে না; চিকিৎসার জন্য লাইসেন্সপ্রাপ্ত পেস্ট বিশেষজ্ঞের পরামর্শ নিন।",
spH:"বাংলাদেশের প্রজাতি (চা + শহর)",spEmpty:"কোনো প্রজাতি মিলল না। অন্য খোঁজ চেষ্টা করুন।",showing:n=>`${C.bnDigits(C.SPECIES.length)}টির মধ্যে ${C.bnDigits(n)}টি দেখানো হচ্ছে`,
colonyH:"কলোনির ভিতরে",riskH:"বাড়ির ঝুঁকি যাচাই",riskP:"বাড়িতে সত্যিই দেখেছেন এমন লক্ষণে টিক দিন। এটি জরুরিত্বের নির্দেশনা, রোগ নির্ণয় নয়।",
checkRisk:"ঝুঁকি দেখুন",risk:(s,m,l)=>`ঝুঁকির স্কোর ${C.bnDigits(s)}/${C.bnDigits(m)} — ${{none:"কোনো লক্ষণে টিক নেই",low:"কম: নজর রাখুন, স্যাঁতসেঁতে ভাব ও কাঠ-মাটির সংস্পর্শ ঠিক করুন",medium:"মাঝারি: শীঘ্রই কাঠের কাজ পরীক্ষা করুন ও পেশাদার পরীক্ষা বিবেচনা করুন",high:"বেশি: জোরালো লক্ষণ — দ্রুত লাইসেন্সপ্রাপ্ত পেস্ট পরীক্ষা করান"}[l]}।`,
logH:"আমার দেখার লগ",add:"যোগ করুন",exp:"JSON রপ্তানি",imp:"JSON আমদানি",wipe:"সব মুছুন",
placePh:"জায়গা (যেমন মিরপুরের বাড়ি, সিলেটের চা-বাগান)",needPlace:"আগে জায়গা লিখুন।",added:"দেখা যোগ হয়েছে।",badCount:"সংখ্যা ১ বা তার বেশি পূর্ণ সংখ্যা হতে হবে।",
emptyLog:"এখনো কোনো দেখা নেই। উপরে প্রথমটি যোগ করুন।",del:"মুছুন",imported:n=>`${C.bnDigits(n)}টি দেখা আমদানি হয়েছে।`,importBad:"আমদানি বাতিল: ফাইলটি বৈধ Termite BD রপ্তানি নয়।",
wiped:"সব দেখা মুছে ফেলা হয়েছে।",confirmWipe:"সব দেখা মুছবেন? এটি ফেরানো যাবে না।",
quizH:"কুইজ — ৮টি প্রশ্ন",check:"উত্তর দেখুন",score:n=>`স্কোর: ${C.bnDigits(n)}/৮`,best:n=>`এই ডিভাইসে সেরা স্কোর: ${C.bnDigits(n)}/৮`,
foot:"Termite BD · Muse Project Factory run #645 · অফলাইন — আপনার লগ এই ব্রাউজারেই থাকে (localStorage)। সূত্র: J. Tea Science Research (আহমেদ ২০০৫ তালিকা), PMC7564584, Britannica, Pervez Termite Biology।",
other:"অন্য লক্ষণ"}};
let lang=localStorage.getItem("termite-bd-lang")||"en";if(!T[lang])lang="en";
let sightings=[];try{sightings=JSON.parse(localStorage.getItem("termite-bd-log")||"[]");if(!Array.isArray(sightings))sightings=[];}catch(e){sightings=[];}
let favs=new Set();try{favs=new Set(JSON.parse(localStorage.getItem("termite-bd-fav")||"[]"));}catch(e){}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=s=>lang==="bn"?C.bnDigits(s):String(s);
function save(){localStorage.setItem("termite-bd-log",JSON.stringify(sightings));localStorage.setItem("termite-bd-fav",JSON.stringify([...favs]));}
function render(){
 const t=T[lang];document.documentElement.lang=lang;$("langBtn").textContent=lang==="en"?"বাংলা":"English";
 document.querySelectorAll("[data-i]").forEach(el=>{const k=el.dataset.i;if(typeof t[k]==="string")el.textContent=t[k];});
 const tabs=$("tabs");const cur=[...document.querySelectorAll(".tab")].findIndex(s=>!s.hidden);
 tabs.innerHTML=t.tabs.map((x,i)=>`<button type="button" aria-selected="${i===(cur<0?0:cur)}" data-tab="${i}">${esc(x)}</button>`).join("");
 tabs.querySelectorAll("button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach((s,i)=>s.hidden=i!==+b.dataset.tab);render();});
 $("facts").innerHTML=C.FACTS.map(f=>`<div class="card"><div class="big">${esc(num(f.big))}</div><p>${esc(f[lang])}</p><p class="src">${esc(f.src)}</p></div>`).join("");
 renderSpecies();
 $("castes").innerHTML=C.CASTES.map(c=>`<div class="card"><h3>${esc(c.id)}</h3><p>${esc(c[lang])}</p></div>`).join("");
 const checked=new Set([...document.querySelectorAll("#signs input:checked")].map(i=>i.value));
 $("signs").innerHTML=C.SIGNS.map(s=>`<label class="sign"><input type="checkbox" value="${s.id}" ${checked.has(s.id)?"checked":""}><span>${esc(s[lang])}</span></label>`).join("");
 $("sPlace").placeholder=t.placePh;
 const curSign=$("sSign").value;
 $("sSign").innerHTML=C.SIGNS.map(s=>`<option value="${s.id}">${esc(s[lang])}</option>`).join("")+`<option value="other">${esc(t.other)}</option>`;
 if(curSign)$("sSign").value=curSign;
 renderLog();renderQuiz();
 const best=localStorage.getItem("termite-bd-best");$("qBest").textContent=best?t.best(+best):"";
 $("foot").textContent=t.foot;
}
function renderSpecies(){
 const t=T[lang];const list=C.searchSpecies($("q").value,$("hab").value);
 $("spCount").textContent=t.showing(list.length);$("spEmpty").hidden=list.length>0;$("spEmpty").textContent=t.spEmpty;
 $("spList").innerHTML=list.map(s=>`<div class="card"><h3><em>${esc(s.name)}</em></h3><p>${esc(s.bn)}</p><p>${esc(s.where[lang])}</p><button type="button" data-fav="${s.id}">${favs.has(s.id)?"★":"☆"}</button></div>`).join("");
 $("spList").querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{favs.has(b.dataset.fav)?favs.delete(b.dataset.fav):favs.add(b.dataset.fav);save();renderSpecies();});
}
function renderLog(){
 const t=T[lang];
 $("sList").innerHTML=sightings.length?sightings.map((s,i)=>{const sign=C.SIGNS.find(x=>x.id===s.sign);return`<div class="sighting"><span><strong>${esc(s.place)}</strong> · ${esc(sign?sign[lang]:t.other)} · ×${esc(num(s.count))}${s.date?" · "+esc(num(s.date)):""}</span><button type="button" data-del="${i}">${esc(t.del)}</button></div>`;}).join(""):`<p class="note">${esc(t.emptyLog)}</p>`;
 $("sList").querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{sightings.splice(+b.dataset.del,1);save();renderLog();});
}
function renderQuiz(){
 const prev={};document.querySelectorAll("#quizForm input:checked").forEach(i=>prev[i.name]=i.value);
 $("quizForm").innerHTML=C.QUIZ.map((q,i)=>`<fieldset><legend>${esc(num(i+1))}. ${esc(q.q[lang])}</legend>${q.opts.map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}" ${prev["q"+i]==String(j)?"checked":""}> ${esc(o[lang])}</label>`).join("")}</fieldset>`).join("");
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("termite-bd-lang",lang);render();};
$("q").oninput=renderSpecies;$("hab").onchange=renderSpecies;
$("rBtn").onclick=()=>{const ids=[...document.querySelectorAll("#signs input:checked")].map(i=>i.value);const r=C.riskScore(ids);$("rOut").textContent=T[lang].risk(r.score,r.max,r.level);};
$("sAdd").onclick=()=>{const v=C.validateSighting({place:$("sPlace").value,date:$("sDate").value,count:$("sCount").value,sign:$("sSign").value});
 if(!v.ok){$("sMsg").textContent=v.error==="place-required"?T[lang].needPlace:T[lang].badCount;return;}
 sightings.unshift(v.value);save();$("sPlace").value="";$("sMsg").textContent=T[lang].added;renderLog();};
$("expBtn").onclick=()=>{const blob=new Blob([JSON.stringify({app:"termite-bd",sightings},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="termite-bd-log.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);};
$("impFile").onchange=async e=>{const f=e.target.files[0];if(!f)return;const r=C.parseImport(await f.text());
 if(!r.ok){$("sMsg").textContent=T[lang].importBad;return;}sightings=r.sightings;save();$("sMsg").textContent=T[lang].imported(sightings.length);renderLog();e.target.value="";};
$("wipeBtn").onclick=()=>{if(!confirm(T[lang].confirmWipe))return;sightings=[];save();$("sMsg").textContent=T[lang].wiped;renderLog();};
$("qBtn").onclick=()=>{const ans=C.QUIZ.map((_,i)=>{const el=document.querySelector(`input[name=q${i}]:checked`);return el?+el.value:-1;});
 const n=C.scoreQuiz(ans);$("qOut").textContent=T[lang].score(n);
 const best=Math.max(n,+(localStorage.getItem("termite-bd-best")||0));localStorage.setItem("termite-bd-best",String(best));$("qBest").textContent=T[lang].best(best);};
render();
})();
