(function(root){
"use strict";
const SPECIES=[
{id:"heimi",name:"Coptotermes heimi",bn:"কপ্টোটার্মিস হেইমি",group:"livewood",where:{en:"Tea gardens; live-wood termite of tea bushes in Bangladesh.",bn:"চা-বাগান; বাংলাদেশে চা-গাছের জীবন্ত কাঠের উইপোকা।"}},
{id:"championi",name:"Microcerotermes championi",bn:"মাইক্রোসেরোটার্মিস চ্যাম্পিওনি",group:"livewood",where:{en:"Tea gardens; one of four live-wood termites reported on Bangladesh tea.",bn:"চা-বাগান; বাংলাদেশের চায়ে রিপোর্ট করা চার জীবন্ত-কাঠ উইপোকার একটি।"}},
{id:"obesi",name:"Microtermes obesi",bn:"মাইক্রোটার্মিস ওবেসি",group:"livewood",where:{en:"Tea gardens; live-wood termite (Termitidae) reported on Bangladesh tea.",bn:"চা-বাগান; বাংলাদেশের চায়ে রিপোর্ট করা জীবন্ত-কাঠ উইপোকা (টার্মিটিডি)।"}},
{id:"aleemi",name:"Macrotermes aleemi",bn:"ম্যাক্রোটার্মিস আলিমি",group:"livewood",where:{en:"Tea gardens; Macrotermes are fungus-growing, mound-building termites.",bn:"চা-বাগান; ম্যাক্রোটার্মিস ছত্রাক-চাষি, ঢিবি-তৈরিকারী উইপোকা।"}},
{id:"feae",name:"Odontotermes feae",bn:"ওডোন্টোটার্মিস ফি",group:"scavenger",where:{en:"Tea gardens; scavenging termite feeding on dead and dying tissue.",bn:"চা-বাগান; মৃত ও মরতে থাকা অংশ খাওয়া ময়লা-পরিষ্কারক উইপোকা।"}},
{id:"horni",name:"Odontotermes horni",bn:"ওডোন্টোটার্মিস হর্নি",group:"scavenger",where:{en:"Tea gardens; scavenging Odontotermes reported from Bangladesh tea.",bn:"চা-বাগান; বাংলাদেশের চা থেকে রিপোর্ট করা ময়লা-পরিষ্কারক ওডোন্টোটার্মিস।"}},
{id:"parvidens",name:"Odontotermes parvidens",bn:"ওডোন্টোটার্মিস পারভিডেন্স",group:"scavenger",where:{en:"Tea gardens; third scavenging species in the Bangladesh tea list.",bn:"চা-বাগান; বাংলাদেশের চায়ের তালিকার তৃতীয় ময়লা-পরিষ্কারক প্রজাতি।"}},
{id:"gestroi",name:"Coptotermes gestroi",bn:"কপ্টোটার্মিস জেস্ট্রোই",group:"urban",where:{en:"Cities; subterranean species reported as a threat to woodwork and documents in Dhaka.",bn:"শহর; ঢাকায় কাঠের কাজ ও কাগজপত্রের জন্য হুমকি হিসেবে রিপোর্ট করা মাটির নিচের প্রজাতি।"}}
];
const FACTS=[
{big:"3,105",en:"estimated termite species worldwide; about 80 subterranean species are pests, 38 of them Coptotermes.",bn:"বিশ্বে আনুমানিক উইপোকার প্রজাতি; মাটির নিচের প্রায় ৮০টি ক্ষতিকর, তার ৩৮টি কপ্টোটার্মিস।",src:"PMC7564584"},
{big:"7",en:"termite species listed for Bangladesh tea: 4 live-wood + 3 scavenging species (Ahmed, 2005).",bn:"বাংলাদেশের চায়ের জন্য তালিকাভুক্ত উইপোকা: ৪টি জীবন্ত-কাঠ + ৩টি ময়লা-পরিষ্কারক (আহমেদ, ২০০৫)।",src:"J. Tea Sci. Res."},
{big:"3",en:"castes in a colony — workers, soldiers and reproductives (king and queen).",bn:"একটি কলোনিতে বর্ণ — কর্মী, সৈনিক ও প্রজননকারী (রাজা ও রানি)।",src:"Britannica"},
{big:"6–8 mm",en:"typical length of workers and soldiers; pale cream, wingless, usually eyeless.",bn:"কর্মী ও সৈনিকের সাধারণ দৈর্ঘ্য; হালকা ক্রিম রঙ, ডানাহীন, সাধারণত চোখহীন।",src:"Pervez, Termite Biology"},
{big:"100k+",en:"a mature underground colony can reach hundreds of thousands; drywood colonies usually stay under 1,000.",bn:"পরিণত ভূগর্ভস্থ কলোনি লক্ষাধিক হতে পারে; শুকনো-কাঠের কলোনি সাধারণত ১,০০০-এর নিচে থাকে।",src:"ExterMetro life cycle"},
{big:"10+ yrs",en:"a queen can live over a decade in some subterranean species, laying eggs for years.",bn:"কিছু মাটির নিচের প্রজাতিতে রানি দশ বছরের বেশি বাঁচতে পারে, বছরের পর বছর ডিম পাড়ে।",src:"ExterMetro life cycle"}
];
const CASTES=[
{id:"worker",en:"Workers — pale, wingless majority. They eat wood, tunnel, build mud tubes and feed the colony.",bn:"কর্মী — হালকা রঙের, ডানাহীন সংখ্যাগরিষ্ঠ। এরাই কাঠ খায়, সুড়ঙ্গ ও মাটির নল বানায়, কলোনিকে খাওয়ায়।"},
{id:"soldier",en:"Soldiers — bigger heads and jaws, built to defend the colony against ants and other threats.",bn:"সৈনিক — বড় মাথা ও চোয়াল, পিঁপড়া ও অন্য হুমকি থেকে কলোনি রক্ষার জন্য তৈরি।"},
{id:"alate",en:"Alates (swarmers) — winged reproductives that fly out after warm rain, pair up and shed their wings.",bn:"ডানাওয়ালা (ঝাঁক) — উষ্ণ বৃষ্টির পর উড়ে বের হয়, জুটি বাঁধে ও ডানা ঝরিয়ে ফেলে।"},
{id:"royal",en:"King & queen — the founding pair, deep in the nest; the queen lays eggs for years.",bn:"রাজা ও রানি — প্রতিষ্ঠাতা জুটি, বাসার গভীরে; রানি বছরের পর বছর ডিম পাড়ে।"}
];
const SIGNS=[
{id:"tubes",w:3,en:"Mud tubes on walls, pillars or wood",bn:"দেয়াল, খুঁটি বা কাঠে মাটির নল"},
{id:"wings",w:3,en:"Piles of identical shed wings near windows/lights",bn:"জানালা/বাতির কাছে একই রকম ঝরা ডানার স্তূপ"},
{id:"hollow",w:2,en:"Wood sounds hollow when tapped",bn:"টোকা দিলে কাঠ ফাঁপা শোনায়"},
{id:"frass",w:2,en:"Fine dust / pellets under wooden furniture",bn:"কাঠের আসবাবের নিচে মিহি গুঁড়া / দানা"},
{id:"swarm",w:3,en:"Winged insects swarming indoors after rain",bn:"বৃষ্টির পর ঘরে ডানাওয়ালা পোকার ঝাঁক"},
{id:"damp",w:1,en:"Damp wall, leaking pipe or wood touching soil",bn:"স্যাঁতসেঁতে দেয়াল, ফুটো পাইপ বা মাটি ছুঁয়ে থাকা কাঠ"},
{id:"paper",w:2,en:"Books, papers or cardboard eaten at edges",bn:"বই, কাগজ বা কার্ডবোর্ডের কিনারা খাওয়া"}
];
const QUIZ=[
{q:{en:"What is the Bangla name for termite?",bn:"উইপোকার ইংরেজি নাম কী?"},opts:[{en:"Termite",bn:"Termite"},{en:"Ant",bn:"Ant"},{en:"Bee",bn:"Bee"},{en:"Moth",bn:"Moth"}],a:0},
{q:{en:"How many castes does a termite colony have?",bn:"উইপোকার কলোনিতে কয়টি বর্ণ থাকে?"},opts:[{en:"1",bn:"১"},{en:"2",bn:"২"},{en:"3",bn:"৩"},{en:"5",bn:"৫"}],a:2},
{q:{en:"Which caste actually eats the wood?",bn:"কোন বর্ণ আসলে কাঠ খায়?"},opts:[{en:"Soldiers",bn:"সৈনিক"},{en:"Workers",bn:"কর্মী"},{en:"Alates",bn:"ডানাওয়ালা"},{en:"Queen only",bn:"শুধু রানি"}],a:1},
{q:{en:"Alates usually swarm…",bn:"ডানাওয়ালারা সাধারণত ঝাঁক বাঁধে…"},opts:[{en:"in deep winter",bn:"গভীর শীতে"},{en:"after warm rain",bn:"উষ্ণ বৃষ্টির পর"},{en:"at noon daily",bn:"প্রতিদিন দুপুরে"},{en:"never",bn:"কখনোই না"}],a:1},
{q:{en:"How many termite species were listed for Bangladesh tea?",bn:"বাংলাদেশের চায়ের জন্য কয়টি উইপোকা তালিকাভুক্ত?"},opts:[{en:"3",bn:"৩"},{en:"4",bn:"৪"},{en:"7",bn:"৭"},{en:"20",bn:"২০"}],a:2},
{q:{en:"Soldiers are recognised by…",bn:"সৈনিক চেনা যায়…"},opts:[{en:"big heads & jaws",bn:"বড় মাথা ও চোয়াল"},{en:"bright wings",bn:"উজ্জ্বল ডানা"},{en:"stripes",bn:"ডোরা"},{en:"long legs",bn:"লম্বা পা"}],a:0},
{q:{en:"A mature underground colony can reach…",bn:"পরিণত ভূগর্ভস্থ কলোনি পৌঁছাতে পারে…"},opts:[{en:"10",bn:"১০"},{en:"100",bn:"১০০"},{en:"hundreds of thousands",bn:"লক্ষাধিক"},{en:"exactly 1,000",bn:"ঠিক ১,০০০"}],a:2},
{q:{en:"Shed identical wings near a window suggest…",bn:"জানালার কাছে একই রকম ঝরা ডানা বোঝায়…"},opts:[{en:"ants only",bn:"শুধু পিঁপড়া"},{en:"a termite swarm happened",bn:"উইপোকার ঝাঁক হয়েছিল"},{en:"rain tomorrow",bn:"কাল বৃষ্টি"},{en:"nothing",bn:"কিছুই না"}],a:1}
];
function searchSpecies(q,group){
 q=String(q||"").trim().toLowerCase();
 return SPECIES.filter(s=>(!group||group==="all"||s.group===group)&&(!q||s.name.toLowerCase().includes(q)||s.bn.includes(q)||s.where.en.toLowerCase().includes(q)||s.where.bn.includes(q)));
}
function riskScore(ids){
 const set=new Set(ids||[]);let score=0;const max=SIGNS.reduce((a,s)=>a+s.w,0);
 for(const s of SIGNS)if(set.has(s.id))score+=s.w;
 const level=score===0?"none":score<=3?"low":score<=7?"medium":"high";
 return{score,max,level};
}
function validateSighting(x){
 if(!x||typeof x!=="object")return{ok:false,error:"not-object"};
 const place=String(x.place||"").trim();if(!place)return{ok:false,error:"place-required"};
 if(place.length>120)return{ok:false,error:"place-too-long"};
 const count=Number(x.count);if(!Number.isInteger(count)||count<1||count>100000)return{ok:false,error:"count-invalid"};
 const date=String(x.date||"");if(date&&!/^\d{4}-\d{2}-\d{2}$/.test(date))return{ok:false,error:"date-invalid"};
 const sign=String(x.sign||"other");if(!SIGNS.some(s=>s.id===sign)&&sign!=="other")return{ok:false,error:"sign-invalid"};
 return{ok:true,value:{place,date,count,sign}};
}
function parseImport(text){
 let data;try{data=JSON.parse(text);}catch(e){return{ok:false,error:"bad-json"};}
 if(!data||data.app!=="termite-bd"||!Array.isArray(data.sightings))return{ok:false,error:"bad-shape"};
 const out=[];for(const s of data.sightings){const v=validateSighting(s);if(!v.ok)return{ok:false,error:v.error};out.push(v.value);}
 if(out.length>500)return{ok:false,error:"too-many"};
 return{ok:true,sightings:out};
}
function scoreQuiz(answers){let n=0;QUIZ.forEach((q,i)=>{if(Number(answers[i])===q.a)n++;});return n;}
const BN="০১২৩৪৫৬৭৮৯";
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>BN[+d]);}
const api={SPECIES,FACTS,CASTES,SIGNS,QUIZ,searchSpecies,riskScore,validateSighting,parseImport,scoreQuiz,bnDigits};
if(typeof module!=="undefined"&&module.exports)module.exports=api;root.TermiteCore=api;
})(typeof window!=="undefined"?window:globalThis);
