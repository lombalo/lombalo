const palette = {"bg":"#080b1b","panel":"#141a35","line":"#303b60","text":"#f1edff","muted":"#adb4d6","blue":"#65a7ff","lilac":"#c4a4ff","red":"#f34861","green":"#22bf87","cyan":"#68e1fc"};
const featured = [
  {
    "repo": "Strata-HotRod",
    "title": "Strata-HotRod",
    "sub": "Local LLM inference",
    "desc": [
      "Open-source contributions to model",
      "compatibility, CUDA setup and web UI."
    ],
    "tag": "CONTRIBUTOR",
    "color": "#C4A4FF",
    "icon": "chip"
  },
  {
    "repo": "Strata-HotRod-Docs",
    "title": "HotRod Docs",
    "sub": "Community documentation",
    "desc": [
      "Installation, model guides, hardware",
      "selection and performance tuning."
    ],
    "tag": "DOCUMENTATION",
    "color": "#65a7ff",
    "icon": "book"
  },
  {
    "repo": "",
    "title": "Persian Lombalo",
    "sub": "Persian speech recognition",
    "desc": [
      "Open-source Persian ASR model",
      "published on Hugging Face."
    ],
    "tag": "HUGGING FACE",
    "color": "#FDBE7B",
    "icon": "wave"
  },
  {
    "repo": "K521-Nexus-RGB",
    "title": "K521 Nexus RGB",
    "sub": "Hardware tooling",
    "desc": [
      "Independent lighting control for",
      "the Redragon K521 keyboard."
    ],
    "tag": "PYTHON / RGB",
    "color": "#F34861",
    "icon": "keyboard"
  },
  {
    "repo": "film2media-cli",
    "title": "film2media-cli",
    "sub": "Terminal media client",
    "desc": [
      "Search, download and stream media",
      "directly from the command line."
    ],
    "tag": "PYTHON / CLI",
    "color": "#68E1FC",
    "icon": "terminal"
  },
  {
    "repo": "Barghak",
    "title": "Barghak",
    "sub": "System automation",
    "desc": [
      "Planned power-outage monitoring",
      "and automatic system shutdown."
    ],
    "tag": "PYTHON / SYSTEMS",
    "color": "#22BF87",
    "icon": "bolt"
  },
  {
    "repo": "steam-fastest-region",
    "title": "Steam Fastest Region",
    "sub": "Networking benchmark",
    "desc": [
      "Measure which Steam region",
      "is genuinely fastest for you."
    ],
    "tag": "PYTHON / NETWORK",
    "color": "#65A7FF",
    "icon": "network"
  },
  {
    "repo": "",
    "title": "Explore all projects",
    "sub": "GitHub repositories",
    "desc": [
      "More tools, experiments and",
      "open-source development."
    ],
    "tag": "GITHUB",
    "color": "#C4A4FF",
    "icon": "code"
  }
];

function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));}

function txt(x,y,s,size=16,fill=palette.text,weight=400,anchor="start",mono=false){return `<text x="${x}" y="${y}" fill="${fill}" font-family="${mono?'ui-monospace, SFMono-Regular, Consolas, monospace':'system-ui, -apple-system, Segoe UI, sans-serif'}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(s)}</text>`}

function shell(w,h,body,title){
return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${esc(title)}</title><defs>
<linearGradient id="bg" x2="1" y2="1"><stop stop-color="#070B17"/><stop offset=".55" stop-color="#0E162D"/><stop offset="1" stop-color="#1D1031"/></linearGradient>
<linearGradient id="electric" x2="1" y2="0"><stop stop-color="#5ca7ff"/><stop offset=".55" stop-color="#b9a2ff"/><stop offset="1" stop-color="#f34861"/></linearGradient>
<linearGradient id="border" x2="1" y2="1"><stop stop-color="#4B6DAD"/><stop offset=".6" stop-color="#3C385A"/><stop offset="1" stop-color="#954460"/></linearGradient>
<radialGradient id="halo"><stop stop-color="#5875E5" stop-opacity=".34"/><stop offset=".6" stop-color="#6551C0" stop-opacity=".13"/><stop offset="1" stop-color="#6551C0" stop-opacity="0"/></radialGradient>
<radialGradient id="redHalo"><stop stop-color="#f34861" stop-opacity=".17"/><stop offset="1" stop-color="#f34861" stop-opacity="0"/></radialGradient>
<linearGradient id="glass" x2="1" y2="1"><stop stop-color="#1D2D4D"/><stop offset="1" stop-color="#161735"/></linearGradient>
<pattern id="grid" width="21" height="21" patternUnits="userSpaceOnUse"><path d="M21 0H0V21" fill="none" stroke="#7995d7" opacity=".14" stroke-width=".7"/></pattern>
<pattern id="carbon" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#12172B"/><rect width="6" height="12" fill="#292a40"/><path d="M0 0H12M0 6H12" stroke="#080D25" stroke-width="1"/></pattern>
<pattern id="girih" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M23 1L31 15L45 23L31 31L23 45L15 31L1 23L15 15Z M23 9L37 23L23 37L9 23Z M8 8L38 8L38 38L8 38Z" stroke="#ad9dda" stroke-width=".65" stroke-opacity=".23" fill="none"/></pattern><clipPath id="frame"><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="16"/></clipPath></defs>
<g clip-path="url(#frame)"><rect width="${w}" height="${h}" fill="url(#bg)"/><rect width="${w}" height="${h}" fill="url(#carbon)" opacity=".10"/><ellipse cx="${w*.76}" cy="${h*.43}" rx="${w*.56}" ry="${h*.80}" fill="url(#halo)"/><ellipse cx="${w}" cy="${h}" rx="${w*.42}" ry="${h*.88}" fill="url(#redHalo)"/><rect x="${w*.62}" y="0" width="${w*.38}" height="${h}" fill="url(#girih)" opacity=".32"/>${body}</g><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="16" fill="none" stroke="url(#border)" stroke-width="1.5"/></svg>`;
}

function iconSVG(icon,color){
const common=`fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
const shapes={chip:`<rect x="10" y="10" width="28" height="28" rx="5"/><rect x="17" y="17" width="14" height="14" rx="3"/><path d="M16 4v6M24 4v6M32 4v6M16 38v6M24 38v6M32 38v6M4 16h6M4 24h6M4 32h6M38 16h6M38 24h6M38 32h6"/>`,book:`<path d="M24 12C16 6 8 8 5 10v27c7-3 14-1 19 3 6-4 12-6 19-3V10c-6-4-13-3-19 2zm0 0v28"/><path d="M10 17l8 3m-8 5 8 3m12-8 8-3m-8 11 8-3"/>`,wave:`<path d="M4 24h5l4-11 5 23 6-30 6 36 5-23 4 5h5"/>`,keyboard:`<rect x="4" y="10" width="40" height="28" rx="5"/><path d="M10 17h3m5 0h3m5 0h3m5 0h3M10 24h3m5 0h3m5 0h3m5 0h3M10 31h3m5 0h19"/>`,terminal:`<rect x="4" y="7" width="40" height="34" rx="5"/><path d="M11 18l7 6-7 6M23 30h12"/>`,bolt:`<path d="M27 3L8 27h15l-2 18 19-25H25z"/>`,network:`<circle cx="24" cy="9" r="5"/><circle cx="9" cy="36" r="5"/><circle cx="39" cy="36" r="5"/><path d="M22 14L11 31m15-17 11 17M14 36h20"/>`,code:`<path d="M15 13L4 24l11 11m18-22 11 11-11 11M29 9L19 39"/>`};return `<g ${common}>${shapes[icon]||shapes.code}</g>`;
}

function projectCard(p,repos){
const r=repos.find(r=>r.name===p.repo);
const badge=r?`${r.fork?"↗ Fork":"★ "+r.stars}  ·  ${r.language||"Code"}`:p.icon==="code"?`${repos.filter(r=>r.name!=="lombalo").length} public projects`:"ASR / AI";
let body=`<rect x="1" y="1" width="408" height="160" fill="url(#grid)" opacity=".48"/><defs><radialGradient id="cardTone"><stop stop-color="${p.color}" stop-opacity=".17"/><stop offset="1" stop-color="${p.color}" stop-opacity="0"/></radialGradient></defs><ellipse cx="355" cy="51" rx="150" ry="97" fill="url(#cardTone)"/><path d="M344 1V12L366 34H408M327 1V12L348 34V51L372 75H408" stroke="${p.color}" stroke-opacity=".23" fill="none" stroke-width="1.1"/><rect x="18" y="19" width="59" height="59" rx="13" fill="#10182e" stroke="${p.color}" stroke-opacity=".7"/><g transform="translate(28 29) scale(.8)">${iconSVG(p.icon,p.color)}</g><rect x="18" y="91" width="3" height="38" rx="1.5" fill="${p.color}"/>`;
body+=txt(91,35,p.title,19,palette.text,750)+txt(91,58,p.sub,12,p.color,620);
body+=txt(29,105,p.desc[0],13,palette.muted,500)+txt(29,123,p.desc[1],13,palette.muted,500);
body+=`<path d="M18 137H392" stroke="#344361" opacity=".8"/>`+txt(19,153,p.tag,9,p.color,700,"start",true)+txt(391,153,badge,10,palette.text,550,"end",true);
body+=`<circle cx="392" cy="20" r="3" fill="${p.color}"><animate attributeName="opacity" values=".45;1;.45" dur="3.5s" repeatCount="indefinite"/></circle>`;
return shell(410,164,body,`${p.title} — ${p.sub}. ${badge}`);
}

function stats(repos,followers,languageBytes){
const projects=repos.filter(r=>!r.fork&&r.name.toLowerCase()!=="lombalo");
const stars=repos.reduce((s,r)=>s+Number(r.stars||0),0),forks=repos.reduce((s,r)=>s+Number(r.forks||0),0);
let body=txt(25,33,"GITHUB / OVERVIEW",15,palette.lilac,730,"start",true)+txt(815,33,"PUBLIC DATA",11,palette.muted,550,"end",true);
const cards=[["PUBLIC STARS",stars,palette.red,"★"],["ORIGINAL REPOS",projects.length,palette.blue,"<>"],["FORKS RECEIVED",forks,palette.lilac,"↗"],["FOLLOWERS",followers,palette.green,"+" ]];
cards.forEach(([label,value,color,glyph],i)=>{const x=25+i*201;body+=`<rect x="${x}" y="48" width="187" height="89" rx="12" fill="#121a35" stroke="#415179"/><rect x="${x+12}" y="61" width="3" height="62" rx="1.5" fill="${color}"/><circle cx="${x+163}" cy="69" r="12" fill="${color}" opacity=".13"/>`+txt(x+163,73,glyph,13,color,750,"middle",true)+txt(x+24,78,label,11,palette.muted,650,"start",true)+txt(x+24,116,value,34,palette.text,780)});
body+=txt(25,167,"MOST STARRED",12,palette.muted,700,"start",true)+`<path d="M459 155V280" stroke="#384260"/>`;
const top=repos.filter(r=>r.name!=="lombalo").sort((a,b)=>b.stars-a.stars).slice(0,3);
top.forEach((r,i)=>{const y=192+i*32;body+=txt(25,y,r.name,13,palette.text,580)+txt(437,y,r.stars,13,palette.lilac,700,"end",true)+`<rect x="25" y="${y+7}" width="412" height="5" rx="2.5" fill="#252e50"/><rect x="25" y="${y+7}" width="${Math.max(0,412*r.stars/Math.max(1,top[0].stars))}" height="5" rx="2.5" fill="url(#electric)"/>`});
const hasBytes=languageBytes&&Object.values(languageBytes).some(v=>v>0);let vals=hasBytes?languageBytes:{};
if(!hasBytes)for(const r of repos.filter(r=>r.name!=="lombalo"&&r.language)){vals[r.language]=(vals[r.language]||0)+1}
const ordered=Object.entries(vals).sort((a,b)=>b[1]-a[1]);const full=ordered.reduce((n,r)=>n+r[1],0)||1;
const topLang=ordered.slice(0,4);let other=ordered.slice(4).reduce((n,r)=>n+r[1],0);if(other>0)topLang.push(["Other",other]);
const cols=[palette.blue,palette.lilac,palette.red,palette.cyan,palette.green];body+=txt(480,167,"LANGUAGE BREAKDOWN",12,palette.muted,700,"start",true);
let offset=0;topLang.forEach(([name,n],i)=>{let pct=n/full*100;body+=`<circle cx="536" cy="223" r="43" fill="none" stroke="${cols[i]}" stroke-width="11" pathLength="100" stroke-dasharray="${pct} ${100-pct}" stroke-dashoffset="${-offset}" transform="rotate(-90 536 223)"/>`;offset+=pct;let y=186+i*18;body+=`<circle cx="601" cy="${y-4}" r="3.5" fill="${cols[i]}"/>`+txt(612,y,name,12,palette.text,580)+txt(814,y,`${pct.toFixed(1)}%`,11,palette.muted,550,"end",true)});
body+=txt(536,221,ordered.length||0,23,palette.text,800,"middle")+txt(536,234,"LANGS",9,palette.muted,650,"middle",true)+txt(814,282,hasBytes?"Code bytes · original public repos":"Main language · public project count",9,palette.muted,500,"end");
return shell(840,300,body,"Public GitHub metrics, most-starred projects, and language breakdown");
}

function activity(data){
data=data.slice().sort((a,b)=>a[0].localeCompare(b[0]));
const total=data.reduce((n,r)=>n+Number(r[2]),0),start=new Date(data[0][0]+"T00:00:00Z");
const base=new Date(start);base.setUTCDate(base.getUTCDate()-base.getUTCDay());
const cols=["#252c49","#42649c","#8674d3","#c4a4ff","#f34861"],x0=57,y0=75,step=13.7;
let body=txt(25,33,"CONTRIBUTION PULSE",15,palette.lilac,730,"start",true)+txt(815,33,total+" contributions",18,palette.text,730,"end")+txt(25,55,"LAST 12 MONTHS",11,palette.muted,650,"start",true);
let lastMonth="",maxCol=0;
for(const [date,level,count] of data){const dt=new Date(date+"T00:00:00Z"),col=Math.floor((dt-base)/604800000),row=dt.getUTCDay(),x=x0+col*step,y=y0+row*step;maxCol=Math.max(maxCol,col);const month=date.slice(0,7);if(month!==lastMonth&&dt.getUTCDate()<=7&&col<51){body+=txt(x,y0-7,dt.toLocaleString("en-US",{month:"short",timeZone:"UTC"}),10,palette.muted,500);lastMonth=month}
body+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="10.8" height="10.8" rx="2.6" fill="${cols[Math.max(0,Math.min(4,Number(level)))]}"><title>${esc(date)}: ${count} contributions</title>${Number(level)>=3?`<animate attributeName="opacity" values="1;.68;1" dur="${2.8+col%3*.55}s" begin="${col%6*.2}s" repeatCount="indefinite"/>`:""}</rect>`}
["Mon","Wed","Fri"].forEach((label,i)=>body+=txt(25,y0+(1+2*i)*step+9,label,10,palette.muted,500));
let d="";for(let col=0;col<=maxCol;col++){const x=x0+col*step+5.4;for(const row of (col%2===0?[0,1,2,3,4,5,6]:[6,5,4,3,2,1,0])) d+=(d?"L":"M")+x.toFixed(1)+" "+(y0+row*step+5.4).toFixed(1);}
for(let i=4;i>=0;i--)body+=`<circle r="${4.4-i*.45}" fill="${i===0?palette.cyan:palette.lilac}" opacity="${1-i*.15}"><animateMotion path="${d}" dur="58s" begin="${-i*.13}s" repeatCount="indefinite"/></circle>`;
body+=txt(25,198,"Updated "+data.at(-1)[0],10,palette.muted,500)+txt(685,198,"Less",10,palette.muted,500,"end");
cols.forEach((c,i)=>body+=`<rect x="${693+i*15}" y="188" width="11" height="11" rx="2" fill="${c}"/>`);
body+=txt(815,198,"More",10,palette.muted,500,"end");
return shell(840,218,body,`Animated contribution heatmap: ${total} contributions over the last year`);
}

function cadence(data){
data=data.slice().sort((a,b)=>a[0].localeCompare(b[0]));
let streak=0,best=0,active=0,prev;
for(const [date,,count] of data){const time=Date.parse(date);if(count>0){active++;streak=prev!==undefined&&time-prev===86400000?streak+1:1;best=Math.max(best,streak)}else streak=0;prev=time}
let current=0;let idx=data.length-1;if(data[idx]?.[2]===0)idx--;
while(idx>=0&&data[idx][2]>0){if(current>0&&(Date.parse(data[idx+1][0])-Date.parse(data[idx][0])!==86400000))break;current++;idx--}
const weeks=[];for(let i=11;i>=0;i--){const a=Math.max(0,data.length-(i+1)*7),b=data.length-i*7;const values=data.slice(a,b);weeks.push({n:values.reduce((s,r)=>s+Number(r[2]),0),label:values[0]?.[0].slice(5)||""})}
let body=txt(25,33,"CODING RHYTHM",15,palette.lilac,730,"start",true)+txt(815,33,"LAST YEAR / LAST 84 DAYS",11,palette.muted,550,"end",true);
const items=[["CURRENT STREAK",current,"days",palette.cyan],["BEST STREAK",best,"days",palette.lilac],["ACTIVE DAYS",active,"days",palette.green]];
items.forEach(([label,v,unit,color],i)=>{const y=53+i*57;body+=`<rect x="25" y="${y}" width="214" height="50" rx="9" fill="#101a30" stroke="#344361"/><circle cx="42" cy="${y+15}" r="3.5" fill="${color}"/>`+txt(53,y+19,label,10,palette.muted,700,"start",true)+txt(39,y+40,v,20,palette.text,760)+txt(81,y+39,unit,10,palette.muted,500)});
body+=txt(270,63,"CONTRIBUTIONS PER 7 DAYS",11,palette.muted,700,"start",true);
const mx=Math.max(1,...weeks.map(w=>w.n));
for(let i=0;i<=3;i++){const y=190-i*31;body+=`<path d="M270 ${y}H815" stroke="#415071" stroke-opacity=".46" stroke-dasharray="3 4"/>`;}
weeks.forEach((w,i)=>{const x=278+i*44.6,h=w.n/mx*92;body+=`<rect x="${x}" y="${190-h}" width="29" height="${Math.max(h,2)}" rx="4" fill="${i===11?palette.red:palette.blue}" opacity="${i===11?1:.72+i*.018}"><title>${esc(w.label)}: ${w.n} contributions</title></rect>`;if(w.n>0)body+=txt(x+14.5,184-h,w.n,10,palette.text,650,"middle",true);if(i%3===0||i===11)body+=txt(x+14.5,205,w.label,9,palette.muted,500,"middle",true);});
body+=txt(815,225,"Each bar = 7 days",10,palette.muted,500,"end");
return shell(840,240,body,"Current and longest contribution streaks, active days, and recent weekly contributions");
}

function escF(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));}

function ftext(x,y,s,size=14,color=palette.text,weight=500,anchor="start",mono=false){return `<text x="${x}" y="${y}" fill="${color}" font-family="${mono?'ui-monospace, SFMono-Regular, Consolas, monospace':'system-ui, -apple-system, Segoe UI, sans-serif'}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${escF(s)}</text>`}

function fframe(w,h,body,title){return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${escF(title)}</title><defs><linearGradient id="dark" x2="1" y2="1"><stop stop-color="#070B17"/><stop offset=".5" stop-color="#0E162D"/><stop offset="1" stop-color="#1D1031"/></linearGradient><linearGradient id="neon"><stop stop-color="#4799FC"/><stop offset=".55" stop-color="#C9ABFD"/><stop offset="1" stop-color="#EC3265"/></linearGradient><radialGradient id="glow"><stop stop-color="#8D63DC" stop-opacity=".33"/><stop offset="1" stop-color="#8D63DC" stop-opacity="0"/></radialGradient><pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#6984d0" stroke-opacity=".14" stroke-width=".8"/></pattern><pattern id="girih" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 1L30 14L43 22L30 30L22 43L14 30L1 22L14 14Z M22 8L36 22L22 36L8 22Z M7 7L37 7L37 37L7 37Z" stroke="#A491CD" stroke-width=".65" stroke-opacity=".18" fill="none"/></pattern><clipPath id="frame"><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="14"/></clipPath></defs><g clip-path="url(#frame)"><rect width="${w}" height="${h}" fill="url(#dark)"/><rect width="${w}" height="${h}" fill="url(#grid)" opacity=".8"/><rect x="${w*.62}" width="${w*.38}" height="${h}" fill="url(#girih)" opacity=".34"/><ellipse cx="${w*.8}" cy="${h*.5}" rx="${w*.5}" ry="${h}" fill="url(#glow)"/>${body}</g><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="14" fill="none" stroke="#596291" stroke-width="1.4"/></svg>`;}

function topology(){
let body=ftext(22,28,"ENGINEERING  /  FOCUS MAP",12,palette.lilac,750,"start",true)+`<path d="M22 39H818" stroke="#40466C"/>`;
const cx=158,cy=137;
body+=`<ellipse cx="${cx}" cy="${cy}" rx="111" ry="94" fill="url(#glow)"/><g transform="translate(${cx} ${cy})"><circle r="71" fill="#0B1226" stroke="#34446d"/><circle r="62" fill="none" stroke="#756FBA" stroke-dasharray="2 5" stroke-width="2"/><circle r="53" fill="none" stroke="url(#neon)" stroke-width="2"/>`;
let star="";for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,r=i%2===0?42:19;star+=(i?"L":"M")+(r*Math.cos(a)).toFixed(2)+" "+(r*Math.sin(a)).toFixed(2)}
body+=`<path d="${star}Z" stroke="#C9ABFD" fill="#151B3E" stroke-width="1.8"/><rect x="-24" y="-24" width="48" height="48" rx="8" transform="rotate(45)" fill="#131F3C" stroke="#76A6FB"/><circle r="13" fill="#142744" stroke="#65A7FF" stroke-width="2"/><path d="M-5-7L-12 0L-5 7M5-7L12 0L5 7M3-10L-3 10" fill="none" stroke="#e4d7ff" stroke-width="1.6" stroke-linecap="round"/><circle cx="0" cy="-62" r="4" fill="#68e1fc"><animateTransform attributeName="transform" type="rotate" values="0;360" dur="9s" repeatCount="indefinite"/></circle><circle cx="0" cy="-62" r="2.8" fill="#f34861"><animateTransform attributeName="transform" type="rotate" values="180;540" dur="9s" repeatCount="indefinite"/></circle></g>`;
body+=ftext(cx,224,"LOMBALO / CORE",10,palette.lilac,700,"middle",true);
const rows=[["AI & LLM SYSTEMS","Local inference · LoRA · Quantization · Persian ASR",palette.lilac],["BACKEND & AUTOMATION","Python utilities · MCP agents · Developer tooling",palette.cyan],["LINUX & PERFORMANCE","Networking · Infrastructure · CUDA & open-source",palette.red]];
rows.forEach(([title,sub,col],i)=>{
const y=53+i*61,mid=y+25, path=`M${cx+75} ${cy} H273 Q294 ${cy} 294 ${mid} H331`;
body+=`<path d="${path}" fill="none" stroke="${col}" stroke-width="1.7" opacity=".53"/><circle r="3.3" fill="${col}"><animateMotion path="${path}" dur="${2.5+i*.45}s" begin="${-i*.7}s" repeatCount="indefinite"/></circle><path d="M330 ${y}H797L817 ${y+19}V${y+49}H330Z" fill="#10182d" fill-opacity=".92" stroke="${col}" stroke-opacity=".6"/><path d="M331 ${y}V${y+49}" stroke="${col}" stroke-width="3"/><circle cx="351" cy="${y+15}" r="3" fill="${col}"/>`;
body+=ftext(363,y+20,title,11,col,750,"start",true)+ftext(350,y+38,sub,13,palette.text,500);
});
return fframe(840,248,body,"Animated engineering focus map: AI and LLM systems; backend and automation; Linux and performance");
}

function signalRows(events,repos,user){
const accepted={PushEvent:["PUSH",palette.cyan],PullRequestEvent:["PULL REQUEST",palette.lilac],IssuesEvent:["ISSUE",palette.red],IssueCommentEvent:["DISCUSSION",palette.blue],CreateEvent:["CREATE",palette.green],PullRequestReviewEvent:["REVIEW",palette.lilac],ReleaseEvent:["RELEASE",palette.green]};
const clean=s=>String(s||"").replace(/\s+/g," ").slice(0,43);
const valid=(events||[]).filter(e=>e.public!==false&&accepted[e.type]&&e.repo?.name&&e.repo.name.toLowerCase()!==`${user}/${user}`.toLowerCase()&&e.created_at&&Number.isFinite(Date.parse(e.created_at))).sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at)).slice(0,5).map(e=>{let [status,color]=accepted[e.type];if(e.type==="PullRequestEvent"&&e.payload?.action==="closed"&&e.payload?.pull_request?.merged)status="PR MERGED";else if(e.type==="PullRequestEvent"&&e.payload?.action==="opened")status="PR OPENED";else if(e.type==="IssuesEvent"&&e.payload?.action==="opened")status="ISSUE OPENED";return {status,color,name:clean(e.repo.name),date:e.created_at}});
if(valid.length)return {mode:"PUBLIC GITHUB EVENTS",rows:valid};
const fallback=repos.filter(r=>r.name.toLowerCase()!==user.toLowerCase()&&r.pushedAt&&Number.isFinite(Date.parse(r.pushedAt))).sort((a,b)=>Date.parse(b.pushedAt)-Date.parse(a.pushedAt)).slice(0,5).map(r=>({status:"REPO PUSH",color:palette.cyan,name:clean(`${user}/${r.name}`),date:r.pushedAt}));
return {mode:"RECENT PUBLIC REPOSITORY PUSHES",rows:fallback};
}

function signal(events,repos,user){
const {mode,rows}=signalRows(events,repos,user);
let body=`<rect width="840" height="39" fill="#090D1D" opacity=".9"/><circle cx="21" cy="19.5" r="4" fill="#f34861"/><circle cx="35" cy="19.5" r="4" fill="#d9b786"/><circle cx="49" cy="19.5" r="4" fill="#22bf87"/><path d="M0 39H840" stroke="#47517C"/>`;
body+=ftext(66,24,"neural-city / signal stream",13,palette.lilac,700,"start",true)+ftext(817,24,"PUBLIC ACTIVITY / UTC",10,palette.muted,550,"end",true);
body+=ftext(24,58,mode,10,palette.cyan,650,"start",true)+ftext(817,58,"AUTO-REFRESHED",10,palette.muted,550,"end",true);
body+=`<path d="M31 78V199" stroke="#6179AC" stroke-width="1.5" stroke-dasharray="2 5"/>`;
rows.forEach((r,i)=>{
const y=83+i*26,stamp=new Date(r.date).toISOString().slice(0,16).replace("T"," ");
body+=`<rect x="41" y="${y-15}" width="777" height="23" rx="5" fill="#111a30" opacity="${i%2===0?.85:.58}"/><circle cx="31" cy="${y-4}" r="4" fill="${r.color}">${i===0?`<animate attributeName="opacity" values="1;.3;1" dur="2.3s" repeatCount="indefinite"/>`:""}</circle>`;
body+=ftext(51,y,stamp,11,palette.muted,550,"start",true)+ftext(203,y,r.status,11,r.color,750,"start",true)+ftext(347,y,r.name,13,palette.text,600,"start",true);
});
if(rows.length===0)body+=ftext(51,99,"No recent public activity was returned.",13,palette.muted,500);
body+=`<path d="M23 215H817" stroke="#35436A"/>`+ftext(24,235,"❯",13,palette.green,750,"start",true)+ftext(41,235,"activity stream from GitHub",11,palette.muted,580,"start",true)+`<rect x="232" y="224" width="6.5" height="13" rx="1" fill="#C4A4FF"><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;.48;.5;.98;1" dur="1.35s" repeatCount="indefinite"/></rect>`;
return fframe(840,250,body,"Recent publicly visible GitHub activity log, refreshed by GitHub Actions");
}

// Refresh the profile using public GitHub data. No personal access token is required.
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { renderCity, renderHero, renderProjects, renderLab } from "./neural-city.mjs";
const username = process.env.PROFILE_USER || "lombalo";
const token = process.env.GITHUB_TOKEN;
const api = "https://api.github.com";
const headers = { Accept: "application/vnd.github+json", "User-Agent": "lombalo-profile-generator" };
if (token) headers.Authorization = "Bearer " + token;
async function get(path, options = {}) {
  const response = await fetch(api + path, { ...options, headers: { ...headers, ...(options.headers || {}) }, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error("GitHub API HTTP " + response.status + " for " + path);
  return response.json();
}
async function repositories() {
  let repos = [], page = 1;
  while (true) {
    const batch = await get("/users/" + encodeURIComponent(username) + "/repos?type=owner&per_page=100&page=" + page);
    repos.push(...batch.filter(r => !r.private).map(r => ({
      name: r.name, stars: r.stargazers_count, forks: r.forks_count, fork: r.fork, language: r.language, pushedAt: r.pushed_at
    })));
    if (batch.length < 100) return repos;
    page++;
  }
}
async function collectLanguages(repos) {
  const originals = repos.filter(r => !r.fork && r.name.toLowerCase() !== username.toLowerCase());
  const totals = {};
  try {
    for (let i=0; i<originals.length; i+=4) {
      const sets = await Promise.all(originals.slice(i,i+4).map(r => get("/repos/" + encodeURIComponent(username) + "/" + encodeURIComponent(r.name) + "/languages")));
      for (const languages of sets) for (const [name,n] of Object.entries(languages)) totals[name] = (totals[name] || 0) + Number(n);
    }
    return totals;
  } catch (error) {
    console.warn("Language bytes unavailable; showing primary language per public project. " + error.message);
    return null;
  }
}
async function graph() {
  const result = await get("/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: "query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}", variables: { login: username } })
  });
  const calendar = result.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar || result.errors?.length) throw new Error("Contribution calendar is unavailable in GraphQL");
  const levels = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
  return calendar.weeks.flatMap(w => w.contributionDays.map(d => [d.date, levels[d.contributionLevel] ?? 0, d.contributionCount]));
}
async function publicCalendar() {
  // GitHub's public profile calendar is the fallback when the Actions token lacks GraphQL access.
  const response = await fetch("https://github.com/users/" + encodeURIComponent(username) + "/contributions", { headers: { "User-Agent": "lombalo-profile-generator", Accept: "text/html" }, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error("Public contribution calendar HTTP " + response.status);
  const html = await response.text();
  const attr = (tag, name) => tag.match(new RegExp(name + '="([^"]*)"'))?.[1];
  const counts = new Map();
  for (const match of html.matchAll(/<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/gi)) {
    const id = attr(match[1], "id"), target = attr(match[1], "for");
    const count = match[2].replace(/<[^>]+>/g, "").trim().match(/^([\d,]+) contribution/);
    const value = count ? Number(count[1].replaceAll(",", "")) : 0;
    if (id) counts.set(id, value);
    if (target) counts.set(target, value);
  }
  const days = [];
  for (const match of html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/gi)) {
    const tag = match[0], date = attr(tag, "data-date"), level = Number(attr(tag, "data-level"));
    const count = counts.get(attr(tag, "aria-labelledby")) ?? counts.get(attr(tag, "id"));
    if (!date || !Number.isInteger(level) || count === undefined && level > 0) continue;
    days.push([date, level, count ?? 0]);
  }
  if (days.length < 300) throw new Error("Public contribution calendar format changed");
  return days;
}
const [repos, user] = await Promise.all([repositories(), get("/users/" + encodeURIComponent(username))]);
await mkdir("assets/city", { recursive: true });
await mkdir("assets/gallery", { recursive: true });
const languages = await collectLanguages(repos);
await writeFile("assets/city/hero.svg", renderHero((await readFile("assets/city/hero-art.jpg")).toString("base64")));
await writeFile("assets/city/lab.svg", renderLab(repos, languages));
// Retain the original detailed dashboard, engineering map, and gallery.
await writeFile("assets/engineering-focus.svg", topology());
await writeFile("assets/forge-dashboard.svg", stats(repos, user.followers, languages));
for (const [i, project] of featured.entries()) await writeFile("assets/gallery/project-" + (i+1) + ".svg", projectCard(project, repos));
for (const [i, svg] of renderProjects(repos).entries()) await writeFile("assets/city/project-" + (i+1) + ".svg", svg);
let events = [];
try {
  const result = await get("/users/" + encodeURIComponent(username) + "/events/public?per_page=30");
  if (Array.isArray(result)) events = result;
} catch (error) {
  console.warn("Public event feed unavailable; using public repository push dates. " + error.message);
}
await writeFile("assets/signal-stream.svg", signal(events, repos, username));

let days;
try { days = await graph(); } catch (error) {
  console.warn(error.message + "; using the public calendar.");
  try { days = await publicCalendar(); } catch (fallbackError) {
    console.warn(fallbackError.message + "; keeping the last verified contribution graphic.");
  }
}
if (days?.length >= 300) {
  await writeFile("assets/city/neural-city.svg", renderCity(days, repos, user.followers));
  await writeFile("assets/forge-calendar.svg", activity(days));
  await writeFile("assets/forge-rhythm.svg", cadence(days));
} else console.warn("No complete contribution calendar returned; keeping verified activity graphics.");
console.log("Profile refreshed from public GitHub data.");
