import test from 'node:test';
import assert from 'node:assert/strict';
import { renderCity, renderHero, renderProjects, renderLab, summarize } from './neural-city.mjs';
const days=Array.from({length:365},(_,i)=>[new Date(Date.UTC(2025,0,i+1)).toISOString().slice(0,10),i%7===0?2:0,i%7===0?3:0]);
const repos=[{name:'example',stars:9,forks:1,fork:false,language:'Python'}];
test('city accurately displays one tile per contribution day and metrics',()=>{
 const s=summarize(days,repos,4), svg=renderCity(days,repos,4);
 assert.equal(s.total,159);
 assert.equal(s.active,53);
 assert.equal(s.stars,9);
 assert.equal((svg.match(/<title>\d{4}-\d{2}-\d{2}: \d+ contributions<\/title>/g)||[]).length,365);
 assert.match(svg,/159 contributions/);
 assert.match(svg,/prefers-reduced-motion/);
 assert.doesNotMatch(svg,/NaN|undefined|<script/);
});
test('all SVG functions render nonempty self-contained markup',()=>{
 const outputs=[renderHero('YWJjZA=='),renderLab(repos,{Python:100}),...renderProjects(repos)];
 for(const svg of outputs){assert.match(svg,/^<svg/);assert.match(svg,/<\/svg>\n$/);assert.doesNotMatch(svg,/NaN|undefined|<script/)}
});
test('escaping dynamic language names and fallback labels',()=>{
 const svg=renderLab([{name:'x',fork:false,language:'<bad>'}],null);
 assert.match(svg,/&lt;bad&gt;/);assert.match(svg,/Primary language by original public project count/);
});
test('expanded gallery keeps eight distinct project cards',()=>{
  const svg=renderProjects(repos);
  assert.equal(svg.length,8);
  assert.match(svg[4],/film2media-cli/);
  assert.match(svg[5],/Barghak/);
  assert.match(svg[6],/Steam Fastest Region/);
  assert.match(svg[7],/Explore all projects/);
});
