// Original, self-contained graphics. Every city tile is a day from the public contribution calendar.
const ink='#090e1b', text='#f0edff', lilac='#c4a7ff', blue='#658fff', teal='#52dfc6', red='#f23b61', muted='#a5afcd';
const colors=['#26324b','#437bd5','#8c8df7','#c4a7ff','#f45c80'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const t=(x,y,s,size=14,fill=text,weight=500,anchor='start',mono=false)=>`<text x="${x}" y="${y}" font-family="${mono?'ui-monospace,Consolas,monospace':'system-ui,Segoe UI,sans-serif'}" font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}">${esc(s)}</text>`;
const poly=(points,fill,stroke='none',sw=1)=>`<polygon points="${points.map(p=>p.map(x=>Math.round(x*10)/10).join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const line=(a,b,color,width=1,opacity=1)=>`<path d="M${a.join(' ')}L${b.join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" opacity="${opacity}"/>`;
const frame=(w,h,title,body,more='')=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${esc(title)}</title><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#070b15"/><stop offset=".58" stop-color="#121c33"/><stop offset="1" stop-color="#181026"/></linearGradient><linearGradient id="accent"><stop stop-color="#579fff"/><stop offset=".65" stop-color="#bca7ff"/><stop offset="1" stop-color="#ed3c66"/></linearGradient><radialGradient id="bloom"><stop stop-color="#515bba" stop-opacity=".25"/><stop offset="1" stop-color="#515bba" stop-opacity="0"/></radialGradient><pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="#6884c8" stroke-opacity=".09"/></pattern><pattern id="persian" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 0L30 14L44 22L30 30L22 44L14 30L0 22L14 14ZM22 8L36 22L22 36L8 22ZM7 7H37V37H7Z" stroke="#a398d6" stroke-opacity=".17" fill="none" stroke-width=".6"/></pattern><clipPath id="frame"><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="14"/></clipPath>${more}</defs><style>@media(prefers-reduced-motion:reduce){.motion{display:none}} .pulse{animation:pulse 3.5s ease-in-out infinite}@keyframes pulse{50%{opacity:.42}} .flow{stroke-dasharray:7 23;animation:flow 5s linear infinite}@keyframes flow{to{stroke-dashoffset:-120}}</style><g clip-path="url(#frame)"><rect width="${w}" height="${h}" fill="url(#bg)"/><rect width="${w}" height="${h}" fill="url(#grid)"/><ellipse cx="${w*.62}" cy="${h*.43}" rx="${w*.6}" ry="${h*.65}" fill="url(#bloom)"/><rect x="${w*.83}" width="${w*.17}" height="${h}" fill="url(#persian)" opacity=".55"/>${body}</g><rect x=".75" y=".75" width="${w-1.5}" height="${h-1.5}" rx="14" fill="none" stroke="#394a72"/><path d="M15 1H${w*.38}" stroke="url(#accent)" stroke-width="2"/></svg>\n`;

export function summarize(data,repos,followers){
  const valid=data.filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d[0])&&Number.isFinite(+d[2])&&+d[2]>=0).sort((a,b)=>a[0].localeCompare(b[0]));
  const days=[...new Map(valid.map(d=>[d[0],[d[0],Math.max(0,Math.min(4,Math.trunc(+d[1]||0))),+d[2]]])).values()];
  if(!days.length) throw Error('Empty contribution calendar');
  let active=0,streak=0,best=0,prev;
  for(const [date,,count] of days){if(count>0){active++;streak=prev!==undefined&&Date.parse(date)-prev===86400000?streak+1:1;best=Math.max(best,streak)}else streak=0;prev=Date.parse(date)}
  let current=0; let i=days.length-1; if(days[i][2]===0)i--;
  while(i>=0&&days[i][2]>0&&(current===0||Date.parse(days[i+1][0])-Date.parse(days[i][0])===86400000)){current++;i--}
  return {days,active,best,current,total:days.reduce((a,d)=>a+d[2],0),stars:repos.reduce((a,r)=>a+(Number(r.stars)||0),0),forks:repos.reduce((a,r)=>a+(Number(r.forks)||0),0),projects:repos.filter(r=>!r.fork&&r.name.toLowerCase()!=='lombalo').length,followers};
}

export function renderCity(data,repos,followers){
  const s=summarize(data,repos,followers), {days}=s;
  const start=new Date(days[0][0]+'T00:00:00Z'); start.setUTCDate(start.getUTCDate()-start.getUTCDay());
  const cells=days.map(([date,level,count])=>{const dt=new Date(date+'T00:00:00Z'),week=Math.floor((dt-start)/604800000),row=dt.getUTCDay();return{date,level,count,week,row}});
  const columns=Math.ceil((Math.max(...cells.map(c=>c.week))+1)/2);
  const sx=17.8, sy=6.15, x0=303, y0=132;
  const P=(u,v,z=0)=>[x0+(u-v)*sx,y0+(u+v)*sy-z];
  const point=(u,v,z=0)=>P(u,v,z).map(x=>x.toFixed(1)).join(' ');
  const bounds=[[-.65,-.65],[columns-.35,-.65],[columns-.35,14.65],[-.65,14.65]];
  const board=bounds.map(p=>P(...p));
  const drop=p=>[p[0],p[1]+13];
  let b=t(24,30,'NEURAL CITY',25,lilac,780)+t(24,52,'Yearly contribution circuit',13,muted,500)+t(815,30,`${s.total} contributions`,22,text,760,'end')+t(815,51,`${s.active} active days   /   ${s.current} day streak`,12,teal,600,'end');
  b+=line([24,65],[816,65],'#374669',1);
  // Board substrate and copper bus through the gap between the two half-year districts.
  b+=poly([board[3],board[2],drop(board[2]),drop(board[3])],'#11182f','#53658a',.9);
  b+=poly([board[1],board[2],drop(board[2]),drop(board[1])],'#1b243e','#465a83',.9);
  b+=poly(board,'#10192c','#576b96',1.2);
  for (let a=0;a<columns;a++) {
    b+=line(P(a,-.52),P(a,14.52),'#364766',.55,.65);
    b+=line(P(a,7,0),P(a,7,.2),'#5f81b9',1,.9);
  }
  for(let r=0;r<15;r++) if(r!==7)b+=line(P(-.52,r),P(columns-.48,r),'#30415d',.5,.75);
  const rail=(row)=>`M${point(-.43,row,1)}L${point(columns-.57,row,1)}`;
  b+=`<path d="${rail(7)}" fill="none" stroke="#3b5994" stroke-width="5" opacity=".8"/><path d="${rail(7)}" fill="none" stroke="#84aaff" stroke-width=".8"/><path class="motion flow" d="${rail(7)}" fill="none" stroke="#bce9ff" stroke-width="2.1" opacity=".85"/>`;
  for (let u=0;u<columns;u+=2) b+=`<circle cx="${P(u,7,1)[0]}" cy="${P(u,7,1)[1]}" r="1.7" fill="#83b0fb"/>`;
  const maxCount=Math.max(1,...cells.map(c=>c.count));
  for (const cell of cells.map(c=>({...c,u:c.week%columns,v:c.row+(c.week>=columns?8:0)})).sort((a,b)=>a.u+a.v-b.u-b.v||a.u-b.u)) {
    const {u,v,count,level,date}=cell;
    const footprint=(radius,z)=>[[u-radius,v-radius],[u+radius,v-radius],[u+radius,v+radius],[u-radius,v+radius]].map(p=>P(...p,z));
    const base=footprint(.445,0),tone=colors[level]||colors[0];
    b+=`<g><title>${date}: ${count} contributions</title>`;
    b+=poly(base,count?'#1e2b45':'#1b2640',count?'#657ab2':'#324361',.55);
    if(count){
      // A building's height is proportional to the square root of the day's count.
      const h=7+Math.sqrt(count/maxCount)*44,r=.335,foot=footprint(r,.8),top=footprint(r,h);
      b+=poly([foot[3],foot[2],top[2],top[3]],level>2?'#7662a9':'#2e5898','#3d5076',.4);
      b+=poly([foot[1],foot[2],top[2],top[1]],level===4?'#c33056':level>2?'#a891de':'#4575bf','#45567e',.4);
      b+=poly(top,tone,'#c7d7ff',.7);
      const n=Math.floor(h/7);
      for(let j=1;j<=n;j++){
        const z=4+j*5.5;if(z>h-3)break;
        b+=line(P(u+r,v-r+.09,z),P(u+r,v+r-.09,z),'#cadbff',.7,.58);
      }
      if(level>=3)b+=`<circle cx="${P(u,v,h+1)[0]}" cy="${P(u,v,h+1)[1]}" r="1.9" fill="#fff"/>`;
    } else {
      b+=line(P(u-.22,v,0),P(u+.22,v,0),'#5276a5',.55,.5);
    }
    b+='</g>';
  }
  // Animated light packets are decorative transport, not a second data series.
  for(let i=0;i<4;i++) b+=`<circle class="motion" r="${i===0?2.8:1.9}" fill="${i%2?lilac:teal}" opacity=".95"><animateMotion path="${rail(7)}" dur="${5.6+i*.7}s" begin="-${i*1.6}s" repeatCount="indefinite"/></circle>`;
  // Date headers identify the two contiguous halves, with no artificial activity values.
  const second=cells.find(c=>c.week>=columns)?.date??days.at(-1)[0];
  const labelY=89;
  b+=t(24,labelY,days[0][0],11,muted,600,'start',true)+t(816,labelY,days.at(-1)[0],11,muted,600,'end',true);
  b+=t(24,393,'LOW',10,muted,650,'start',true);
  for(let i=0;i<5;i++)b+=`<rect x="${56+i*16}" y="383" width="12" height="12" rx="2" fill="${colors[i]}"/>`;
  b+=t(142,393,'HIGH',10,muted,650,'start',true)+t(816,393,'Each tile = 1 day · height = contributions',11,muted,550,'end');
  b+=line([24,406],[816,406],'#394767',1);
  const metrics=[['PUBLIC STARS',s.stars,blue],['PUBLIC ORIGINALS',s.projects,lilac],['FORKS RECEIVED',s.forks,red],['FOLLOWERS',s.followers,teal]];
  metrics.forEach(([label,value,color],i)=>{const x=24+i*201;b+=t(x,428,label,10,muted,670,'start',true)+t(x,456,value,25,color,780);if(i>0)b+=line([x-15,418],[x-15,460],'#344461',.8)});
  return frame(840,474,`Neural City: ${s.total} contributions, ${s.active} active days, ${s.current} day streak; every day is mapped to a tile. First district starts ${days[0][0]}, second starts ${second}.`,b);
}

export function renderHero(imageBase64){
  const b=`<image xlink:href="data:image/jpeg;base64,${imageBase64}" x="0" y="0" width="840" height="280" preserveAspectRatio="xMidYMid slice"/><rect width="464" height="280" fill="url(#heroShade)"/><path d="M28 34H106L115 25H171" fill="none" stroke="#85bbff" stroke-width=".7" opacity=".8"/><circle cx="28" cy="34" r="2" fill="#8dbdff"/>`+
  t(34,66,'@lombalo',14,'#adc7ff',650,'start',true)+t(32,132,'AUDITORE',54,'#f3edff',850)+t(35,163,'Local AI. Open systems.',20,'#c6b7ff',670)+t(35,187,'LLM inference  /  Python  /  Linux',12,'#bac8e3',520,'start',true)+
  `<path d="M35 213H355" stroke="#283e67" stroke-width="1"/><path class="motion flow" d="M35 213H355" stroke="#95bfff" stroke-width="2" fill="none"/><circle cx="39" cy="237" r="3" fill="#52dfc6" class="pulse motion"/>`+t(48,241,'BUILD · EXPERIMENT · CONTRIBUTE',11,'#d0c0ff',650,'start',true);
  return frame(840,280,'Auditore, lombalo: local AI and open-source engineering, original carbon-fiber neural processor artwork',b,`<linearGradient id="heroShade"><stop stop-color="#080c16" stop-opacity=".84"/><stop offset=".8" stop-color="#080c16" stop-opacity=".3"/><stop offset="1" stop-color="#080c16" stop-opacity="0"/></linearGradient>`);
}

const projectList=[
  {repo:'Strata-HotRod',title:'Strata-HotRod',label:'OPEN-SOURCE CONTRIBUTOR',sub:'Local LLM inference',desc:['Model compatibility, CUDA setup','and developer tooling.'],color:lilac,visual:'chip'},
  {repo:'Strata-HotRod-Docs',title:'HotRod Docs',label:'COMMUNITY DOCUMENTATION',sub:'Guides for local AI',desc:['Model selection, hardware','and practical onboarding.'],color:blue,visual:'docs'},
  {repo:'',title:'Persian Lombalo',label:'HUGGING FACE  /  ASR',sub:'Persian speech recognition',desc:['Open-source speech model','for Persian audio.'],color:teal,visual:'voice'},
  {repo:'K521-Nexus-RGB',title:'K521 Nexus RGB',label:'HARDWARE ENGINEERING',sub:'Independent RGB control',desc:['Python tools for the','Redragon K521 keyboard.'],color:red,visual:'keys'},
  {repo:'film2media-cli',title:'film2media-cli',label:'PYTHON / CLI',sub:'Terminal media client',desc:['Search, download and stream','directly from the terminal.'],color:'#68e1fc',visual:'terminal'},
  {repo:'Barghak',title:'Barghak',label:'PYTHON / SYSTEMS',sub:'Power outage watchdog',desc:['Monitors planned outages','and safely shuts down Windows.'],color:teal,visual:'bolt'},
  {repo:'steam-fastest-region',title:'Steam Fastest Region',label:'PYTHON / NETWORK',sub:'Network benchmark',desc:['Measure which Steam region','is genuinely fastest for you.'],color:blue,visual:'network'},
  {repo:'',title:'Explore all projects',label:'OPEN SOURCE',sub:'GitHub repositories',desc:['More tools, experiments','and open-source development.'],color:lilac,visual:'code'},
];
function projectArt(type,color){
  let a=`<g transform="translate(296 80)" stroke="${color}" stroke-width="1" fill="none"><circle r="73" stroke-opacity=".13"/><circle r="52" stroke-opacity=".26" stroke-dasharray="3 5"/><path d="M-65 0H65M0-65V65" stroke-opacity=".14"/>`;
  if(type==='chip'){
    a+=`<rect x="-32" y="-32" width="64" height="64" rx="9" fill="#101d36"/><rect x="-19" y="-19" width="38" height="38" rx="5" fill="${color}" fill-opacity=".12"/><path d="M-10-10H10V10H-10Z" fill="${color}" fill-opacity=".5"/>`;
    for(let i=-24;i<=24;i+=12)a+=`<path d="M${i}-32V-44M${i} 32V44M-32 ${i}H-44M32 ${i}H44"/>`;
    a+=`<circle r="11" fill="${color}" class="motion pulse" stroke="none" opacity=".6"/>`;
  } else if(type==='docs'){
    a+=`<path d="M-49-32Q-18-43 0-22Q21-43 49-32V32Q19 22 0 39Q-20 22-49 32Z" fill="#121e37" stroke-width="1.5"/><path d="M0-22V39M-39-19L-10-11M-39-7L-10 1M-39 5L-10 13M10-11L39-19M10 1L39-7M10 13L39 5" stroke-width="1.4" stroke-opacity=".8"/>`;
  } else if(type==='voice'){
    for(let i=0;i<19;i++){const h=5+Math.abs(Math.sin(i*1.4)*Math.cos(i*.39))*47;a+=`<path d="M${-54+i*6} ${-h/2} V${h/2}" stroke-width="2.7" stroke-linecap="round" opacity="${.55+(i%4)*.12}"/>`;}
    a+=`<circle r="56" stroke-dasharray="3 8" class="motion flow"/>`;
  } else if(type==='terminal'){
    a+=`<rect x="-47" y="-35" width="94" height="70" rx="8" fill="#101d36" stroke-width="1.6"/><path d="M-47-21H47" stroke-opacity=".8"/><circle cx="-36" cy="-28" r="2" fill="${red}" stroke="none"/><circle cx="-28" cy="-28" r="2" fill="${lilac}" stroke="none"/><circle cx="-20" cy="-28" r="2" fill="${teal}" stroke="none"/><path d="M-28-7l13 11-13 11M-6 15H20" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3"/><rect x="25" y="5" width="4" height="11" fill="${color}" stroke="none" class="pulse motion"/>`;
  } else if(type==='bolt'){
    a+=`<path d="M8-51L-30 6h25l-5 45L33-11H6Z" fill="${color}" fill-opacity=".12" stroke-width="2.2" stroke-linejoin="round"/><circle r="38" stroke-opacity=".4" stroke-dasharray="3 7" class="motion flow"/><path d="M-60-6H-44M44 6H60" stroke-width="1.5"/>`;
  } else if(type==='network'){
    a+=`<path d="M0-41L-48 24 48 24ZM0-41V4M-48 24L0 4 48 24" fill="${color}" fill-opacity=".06" stroke-width="1.6"/><circle cx="0" cy="-41" r="7" fill="#121e37" stroke-width="2"/><circle cx="-48" cy="24" r="7" fill="#121e37" stroke-width="2"/><circle cx="48" cy="24" r="7" fill="#121e37" stroke-width="2"/><circle cy="4" r="9" fill="${color}" fill-opacity=".6" stroke-width="2"/><circle class="motion" r="3" fill="${lilac}" stroke="none"><animateMotion path="M0 -41L-48 24 48 24 0 -41" dur="5s" repeatCount="indefinite"/></circle>`;
  } else if(type==='code'){
    a+=`<path d="M-17-24L-44 0l27 24M17-24L44 0 17 24M10-36L-10 36" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle r="57" stroke-opacity=".5" stroke-dasharray="8 12" class="motion flow"/>`;
  } else {
    a+=`<g transform="translate(-51 -26)"><rect width="102" height="52" rx="6" fill="#0c1528" stroke-width="1.5"/>`;
    for(let row=0;row<4;row++)for(let col=0;col<9;col++)a+=`<rect x="${5+col*10.4}" y="${5+row*10.4}" width="8" height="7.5" rx="1" fill="${col<3?blue:col<6?lilac:red}" fill-opacity=".39" stroke-opacity=".65"/>`;
    a+='</g>';
  }
  return a+'</g>';
}

export function renderProjects(repos){
  return projectList.map(p=>{
    const r=repos.find(r=>r.name===p.repo);
    const meta=r?(r.fork?'FORK · CONTRIBUTIONS':`★ ${r.stars}  ·  ${r.language||'Code'}`):p.visual==='code'?`${repos.filter(r=>r.name!=='lombalo').length} PUBLIC PROJECTS`:'PERSIAN  /  SPEECH';
    let body=`<rect x="247" width="163" height="180" fill="${p.color}" opacity=".045"/>`+projectArt(p.visual,p.color)+`<path d="M19 141H391" stroke="#34446a"/><path d="M19 141H87" stroke="${p.color}" stroke-width="1.3"/>`;
    body+=t(19,25,p.label,9,p.color,730,'start',true)+t(19,61,p.title,p.title.length>18?19:23,text,790)+t(19,83,p.sub,12,p.color,650)+t(19,108,p.desc[0],12,muted,520)+t(19,124,p.desc[1],12,muted,520)+t(19,161,meta,11,muted,620,'start',true)+t(391,162,'VIEW ↗',11,p.color,750,'end',true);
    return frame(410,178,p.title+' — '+p.sub,body);
  });
}

export function renderLab(repos,languageBytes){
  const vals=languageBytes&&Object.values(languageBytes).some(n=>n>0)?Object.entries(languageBytes):Object.entries(repos.filter(r=>!r.fork&&r.name!=='lombalo'&&r.language).reduce((a,r)=>(a[r.language]=(a[r.language]||0)+1,a),{}));
  vals.sort((a,b)=>b[1]-a[1]);const top=vals.slice(0,4);if(vals.length>4)top.push(['Other',vals.slice(4).reduce((n,r)=>n+r[1],0)]);
  const total=top.reduce((n,r)=>n+r[1],0)||1;
  let b=t(24,32,'ENGINEERING LAB',20,lilac,760)+t(816,31,'TOOLS & CODE',11,muted,650,'end',true)+line([24,44],[816,44],'#394767');
  const categories=[['Local intelligence','LLMs · LoRA · GGUF · CUDA',lilac],['Automation & agents','Python · MCP · APIs · tooling',blue],['Systems engineering','Linux · Bash · Git · Networking',teal]];
  categories.forEach(([heading,sub,color],i)=>{const y=75+i*43;b+=`<circle cx="31" cy="${y-4}" r="4" fill="${color}"/><path d="M31 ${y+4}v24" stroke="#4b658d" stroke-dasharray="2 4"/>`+t(45,y,heading,15,text,720)+t(45,y+16,sub,12,muted,520)});
  b+=line([426,58],[426,204],'#394767')+t(446,70,'LANGUAGE MIX',11,muted,700,'start',true);
  let x=446;
  top.forEach(([name,n],i)=>{const width=n/total*368;b+=`<rect x="${x}" y="84" width="${width}" height="12" fill="${colors[(i+1)%5]}"><title>${esc(name)}: ${(n/total*100).toFixed(1)}%</title></rect>`;x+=width;});
  top.forEach(([name,n],i)=>{const y=117+i*18;b+=`<circle cx="450" cy="${y-4}" r="3" fill="${colors[(i+1)%5]}"/>`+t(461,y,name,12,text,550)+t(815,y,(n/total*100).toFixed(1)+'%',12,muted,600,'end',true)});
  b+=t(815,214,languageBytes?'Code bytes in original public repositories':'Primary language by original public project count',9,muted,500,'end');
  return frame(840,226,'Engineering interests and GitHub language distribution',b);
}
