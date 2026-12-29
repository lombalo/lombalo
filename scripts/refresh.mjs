const palette = {"bg":"#080D25","panel":"#111831","line":"#303A65","text":"#F0E9FF","muted":"#ABAECF","blue":"#66A1FF","lilac":"#C5B2FF","red":"#E22E44","green":"#209B69"};

function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));}

function shell(width,height,body,title){
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img"><title>${esc(title)}</title>
<defs><linearGradient id="background" x2="1" y2="1"><stop stop-color="#080D25"/><stop offset="1" stop-color="#17122C"/></linearGradient><linearGradient id="electric" x2="1" y2="0"><stop stop-color="#66A1FF"/><stop offset=".56" stop-color="#C5B2FF"/><stop offset="1" stop-color="#E22E44"/></linearGradient><pattern id="carbon" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#12172B"/><rect width="6" height="12" fill="#20243A"/><path d="M0 0H12M0 6H12" stroke="#080D25" stroke-width="1"/></pattern><clipPath id="frame"><rect x="1" y="1" width="${width-2}" height="${height-2}" rx="16"/></clipPath></defs>
<g clip-path="url(#frame)"><rect width="${width}" height="${height}" fill="url(#background)"/><rect width="${width}" height="${height}" fill="url(#carbon)" opacity=".15"/>${body}</g><rect x="1" y="1" width="${width-2}" height="${height-2}" rx="16" fill="none" stroke="#343956" stroke-width="1.5"/></svg>`;
}

function txt(x,y,s,size=16,fill=palette.text,weight=400,anchor="start",family="system-ui, -apple-system, Segoe UI, sans-serif"){
return `<text x="${x}" y="${y}" fill="${fill}" font-family="${family}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(s)}</text>`;
}

function header(){
let body=`<path d="M505 0H840V252H430L505 0Z" fill="#0E1127" opacity=".8"/><path d="M505 0H840V252H430Z" fill="url(#carbon)" opacity=".75"/><path d="M505 0L430 252" stroke="#55527F" opacity=".6"/><path d="M520 0L445 252" stroke="#E22E44" stroke-width="3"/><path d="M25 25H55 M25 25V55 M815 227H785 M815 227V197" fill="none" stroke="#C5B2FF" opacity=".6" stroke-width="2"/><rect x="32" y="25" width="76" height="3" rx="1.5" fill="#209B69"/><rect x="108" y="25" width="76" height="3" fill="#ECE9F6"/><rect x="184" y="25" width="76" height="3" rx="1.5" fill="#E22E44"/>`;
body+=txt(40,65,"LOMBALO / OPEN SOURCE",14,palette.lilac,650,"start","ui-monospace, monospace");
body+=txt(37,130,"auditore",68,palette.text,800);
body+=`<rect x="40" y="150" width="340" height="3" rx="1.5" fill="url(#electric)"><animate attributeName="opacity" values=".65;1;.65" dur="3s" repeatCount="indefinite"/></rect>`;
body+=txt(40,184,"AI systems  ·  Python  ·  Linux",21,palette.blue,600);
body+=txt(40,210,"Backend & performance engineering",16,palette.muted,450);
body+=`<g transform="translate(665 126)"><circle r="91" fill="#0B1127" stroke="#343956" stroke-width="2"/><circle r="82" fill="none" stroke="#3B4774" stroke-width="10" stroke-dasharray="2 7"/><path d="M-65 49 A82 82 0 1 1 75 33" fill="none" stroke="url(#electric)" stroke-width="5" stroke-linecap="round"/><circle r="57" fill="#181C35" stroke="#585D8D"/><g transform="translate(-79 -33)"><path d="M2 50H157" stroke="#525878" stroke-width="1.5" opacity=".8"/><path d="M7 39 Q7 30 18 27L35 23 C45 6 62 1 82 2 C103 3 114 12 125 23L141 27 Q152 31 155 39L157 46L149 48H135C132 35 115 34 110 48H49C46 35 29 34 24 48H11L5 44Z" fill="#E22E44" stroke="#FF7783" stroke-width="1.3"/><path d="M40 23C51 9 63 5 80 6C97 7 110 15 119 23L91 23L86 8H82L85 23Z" fill="#171C35" stroke="#A7A2DB" stroke-width="1"/><path d="M9 34L22 32M126 27L139 30L148 34M53 29H112M59 42L103 42" stroke="#FF9AA1" fill="none" stroke-width="1.5" stroke-linecap="round"/><path d="M56 24L54 40L108 40L112 24" fill="none" stroke="#991C34" stroke-width="1"/><circle cx="37" cy="46" r="11" fill="#0B1020" stroke="#646D95" stroke-width="1.5"/><circle cx="37" cy="46" r="6" fill="#8C8EAD" stroke="#141A2E" stroke-width="2"/><circle cx="123" cy="46" r="11" fill="#0B1020" stroke="#646D95" stroke-width="1.5"/><circle cx="123" cy="46" r="6" fill="#8C8EAD" stroke="#141A2E" stroke-width="2"/><path d="M6 38L14 38" stroke="#FFB2B9" stroke-width="3" stroke-linecap="round"/><path d="M143 33L151 38" stroke="#E8ECFF" stroke-width="2.5" stroke-linecap="round"/><text x="79" y="72" font-size="12" font-family="ui-monospace, monospace" text-anchor="middle" fill="#C5B2FF" font-weight="650">911 GTS</text></g><circle cx="0" cy="-82" r="7" fill="#E22E44"><animateTransform attributeName="transform" type="rotate" values="0;360" dur="8s" repeatCount="indefinite"/></circle><circle cx="0" cy="-82" r="3.5" fill="#C5B2FF"><animateTransform attributeName="transform" type="rotate" values="180;540" dur="8s" repeatCount="indefinite"/></circle></g><path d="M570 226H760" stroke="url(#electric)" stroke-width="2"/>`;
return shell(840,252,body,"auditore | lombalo — AI systems, Python, Linux");
}

function stats(repos,followers){
let projects=repos.filter(r=>!r.fork&&r.name.toLowerCase()!=="lombalo");
let stars=repos.reduce((sum,r)=>sum+Number(r.stars||0),0),forks=repos.reduce((sum,r)=>sum+Number(r.forks||0),0);
let body=txt(25,33,"GITHUB / OVERVIEW",15,palette.lilac,700,"start","ui-monospace, monospace");
const cards=[["PUBLIC STARS",stars,palette.red],["ORIGINAL REPOS",projects.length,palette.blue],["FORKS RECEIVED",forks,palette.lilac],["FOLLOWERS",followers,palette.green]];
cards.forEach(([label,value,color],i)=>{let x=25+i*201;body+=`<rect x="${x}" y="48" width="187" height="81" rx="11" fill="#151B36" stroke="#343A5D"/><rect x="${x+12}" y="62" width="3" height="53" rx="1.5" fill="${color}"/>`;body+=txt(x+24,76,label,12,palette.muted,650,"start","ui-monospace, monospace");body+=txt(x+24,112,value,32,palette.text,750);});
body+=txt(25,159,"MOST STARRED",12,palette.muted,700,"start","ui-monospace, monospace");
const top=repos.filter(r=>r.name!=="lombalo").sort((a,b)=>b.stars-a.stars).slice(0,3);
top.forEach((r,i)=>{const y=183+i*25;body+=txt(25,y,r.name,14,palette.text,550);body+=`<rect x="265" y="${y-10}" width="500" height="8" rx="4" fill="#232A45"/><rect x="265" y="${y-10}" width="${Math.max(0,500*r.stars/Math.max(1,top[0].stars))}" height="8" rx="4" fill="url(#electric)"/>`;body+=txt(812,y,String(r.stars),14,palette.lilac,700,"end")});
return shell(840,258,body,"GitHub statistics: stars, original public repositories, forks, followers and most-starred repositories");
}

function activity(data){
 data=data.slice().sort((a,b)=>a[0].localeCompare(b[0]));
 const total=data.reduce((n,r)=>n+Number(r[2]),0);
 const start=new Date(data[0][0]+"T00:00:00Z");
 const startSunday=new Date(start);startSunday.setUTCDate(startSunday.getUTCDate()-startSunday.getUTCDay());
 const scale=["#252B45","#445A99","#716DC2","#AA8FEA","#E22E44"];
 const step=13.7, x0=57,y0=71;
 let body=txt(25,31,"CONTRIBUTION PULSE",15,palette.lilac,700,"start","ui-monospace, monospace")+txt(815,32,total+" contributions",18,palette.text,700,"end");
 body+=txt(25,55,"LAST 12 MONTHS",11,palette.muted,600,"start","ui-monospace, monospace");
 let lastMonth="";
 for (const [date,level,count] of data){
  let dt=new Date(date+"T00:00:00Z"),col=Math.floor((dt-startSunday)/604800000),row=dt.getUTCDay(),x=x0+col*step,y=y0+row*step;
  const month=dt.toISOString().slice(0,7);
  if(month!==lastMonth && dt.getUTCDate()<=7 && col<51){body+=txt(x,y0-7,dt.toLocaleString("en-US",{month:"short",timeZone:"UTC"}),10,palette.muted,500);lastMonth=month}
  body+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="10.8" height="10.8" rx="2.4" fill="${scale[Math.max(0,Math.min(4,Number(level)))]}"><title>${esc(date)}: ${count} contributions</title>${Number(level)>=3?`<animate attributeName="opacity" values="1;.78;1" dur="${2.8+(col%3)*.6}s" begin="${col%6*.2}s" repeatCount="indefinite"/>`:""}</rect>`;
 }
 ["Mon","Wed","Fri"].forEach((label,i)=>{body+=txt(25,y0+(1+2*i)*step+9,label,10,palette.muted,500)});
 body+=`<rect x="${x0}" y="${y0}" width="2.5" height="93" rx="1.25" fill="#C5B2FF" opacity=".75"><animate attributeName="x" values="${x0};${x0+52*step};${x0}" dur="12s" repeatCount="indefinite"/></rect>`;
 body+=txt(25,192,"Updated "+data[data.length-1][0],11,palette.muted,500);
 body+=txt(685,192,"Less",10,palette.muted,500,"end");
 scale.forEach((c,i)=>body+=`<rect x="${693+i*15}" y="182" width="11" height="11" rx="2" fill="${c}"/>`);
 body+=txt(815,192,"More",10,palette.muted,500,"end");
 return shell(840,211,body,`Contribution heatmap: ${total} contributions over the last year`);
}

// Refresh the profile using public GitHub data. No personal access token is required.
import { mkdir, writeFile } from "node:fs/promises";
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
      name: r.name, stars: r.stargazers_count, forks: r.forks_count, fork: r.fork
    })));
    if (batch.length < 100) return repos;
    page++;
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
await mkdir("assets", { recursive: true });
await writeFile("assets/carbon-banner.svg", header());
await writeFile("assets/stats.svg", stats(repos, user.followers));
let days;
try { days = await graph(); } catch (error) {
  console.warn(error.message + "; using the public calendar.");
  try { days = await publicCalendar(); } catch (fallbackError) {
    console.warn(fallbackError.message + "; keeping the last verified contribution graphic.");
  }
}
if (days?.length >= 300) await writeFile("assets/activity.svg", activity(days));
else console.warn("No complete contribution calendar returned; activity asset was retained.");
console.log("Profile refreshed from public GitHub data.");
