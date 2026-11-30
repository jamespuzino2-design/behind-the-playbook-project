(function(){
'use strict';
const root=document.getElementById('athlete-game');if(!root)return;
const {wearables,references,getSimulation,getDataRoutes,privacyRisks,saleExplanation}=window.AthleteStory;
const icons=window.Playbook.icons,characterArt=window.AthleteCharacter;
let deviceId=null,screen='device',step=0;
const flowLabels=['You connect','Device collects','Coach views','Staff use','Company processes','Other providers'];
function avatar(){return characterArt.draw();}
function links(ids){return [...new Set(ids)].map(id=>`<a href="purpose.html#${id}">${references[id]}</a>`).join('');}
function position(){return screen==='simulation'?step:5;}
function flowIcon(i){
 if(i===0)return avatar();
 if(i===1)return icons[deviceId==='sensor'?'health':deviceId];
 const bodies={2:'<circle cx="24" cy="13" r="7"/><path d="M10 40V33a14 14 0 0128 0v7M17 28v12M31 28v12"/>',3:'<circle cx="18" cy="13" r="6"/><circle cx="34" cy="17" r="5"/><path d="M6 39V32a12 12 0 0124 0v7M31 28a10 10 0 0113 9v2"/>',4:'<rect x="9" y="6" width="30" height="36" rx="2"/><path d="M16 14h4m8 0h4M16 22h4m8 0h4M16 30h4m8 0h4M22 42V34h5v8"/>',5:'<path d="M11 34a9 9 0 010-18 13 13 0 0125 0 9 9 0 010 18H11Z"/><path d="M24 23v17m-6-6 6 6 6-6"/>'};
 return `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${bodies[i]}</svg>`;
}
const mapPoints=[[15,69],[25,22],[49,23],[50,74],[77,23],[84,74]];
const mapLabels=['School','Your device','Coach','Team staff','Software company','Other providers'];
function visualMap(){
 const now=mapPoints[step],from=mapPoints[Math.max(0,step-1)];
 return `<div class="visual-map " id="visual-map" role="img" aria-label="Your athlete enters school. Their data moves from the device to coach, staff, company, and other providers. Current location: ${mapLabels[step]}."><svg class="campus-ground" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><rect width="1000" height="600" fill="#e9f0e2"/><path d="M0 530H1000M360 0V600M620 0V600" stroke="#d4decb" stroke-width="28"/><rect x="25" y="25" width="145" height="170" rx="13" fill="#b7cba8"/><path d="M40 45H155V175H40ZM40 110H155" stroke="#f9fcf4" stroke-width="3" fill="none"/><circle cx="97" cy="110" r="25" stroke="#f9fcf4" stroke-width="3" fill="none"/><path d="M150 414L250 132H490V444L770 138 840 444" fill="none" stroke="#adc2a0" stroke-width="11" stroke-linejoin="round"/><path d="M150 414L250 132H490V444L770 138 840 444" fill="none" stroke="#f6faf0" stroke-width="2" stroke-dasharray="8 9"/><g fill="#91ad7c"><circle cx="70" cy="320" r="20"/><circle cx="315" cy="320" r="19"/><circle cx="650" cy="510" r="22"/><circle cx="920" cy="230" r="24"/><circle cx="900" cy="70" r="17"/></g></svg>${mapPoints.map((point,i)=>`<div class="map-location ${i===step?'location-current':''} ${i<step?'location-reached':''}" style="left:${point[0]}%;top:${point[1]}%"><div class="map-location-icon">${i===0?'<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M5 32L40 8 75 32V72H5Z" fill="#f7f9ee" stroke="#173c32" stroke-width="3"/><path d="M25 72V48H55V72M17 34H25M55 34H63" fill="none" stroke="#173c32" stroke-width="5"/></svg>':flowIcon(i)}</div><span>${mapLabels[i]}</span></div>`).join('')}<div class="campus-athlete ${step===0?'arriving':''}">${avatar()}</div>${step>0?`<div class="moving-record" style="--from-x:${from[0]}%;--from-y:${from[1]}%;left:${now[0]}%;top:${now[1]}%" aria-hidden="true"><span class="record-sheet"><i></i><i></i><i></i></span><span>DATA</span></div>`:''}<span class="map-scene-label">${step===0?'Your athlete arrives at school':'Follow the data'}</span></div>`;
}
function startFilm(){screen='simulation';step=0;render(true);}
function moveScene(direction){if(screen!=='simulation')return;const next=step+direction;if(next<0){screen='device';render(true);return;}if(next>5){screen='summary';render(true);return;}step=next;render(true);}
function controls(backLabel,nextLabel){return `<div class="story-controls sim-controls"><button type="button" class="quiet-btn" data-action="previous">← ${backLabel}</button><button type="button" class="btn" data-action="next">${nextLabel} →</button></div>`;}
function selectedDeviceDetails(){
 const d=wearables.find(d=>d.id===deviceId);if(!d)return '';
 return `<details class="equipment-more device-how"><summary>How the ${d.name.toLowerCase()} works</summary><p>${d.details.how}</p></details>`;
}
function deviceScreen(){return `<div class="story-onboard"><div class="story-instruction"><span class="eyebrow">The equipment handout</span><h2 id="story-title" tabindex="-1">What will you wear?</h2><p>Pick a device and see where the athlete’s data goes.</p></div><div class="wearable-options" role="group" aria-label="Choose a wearable">${wearables.map(d=>`<button class="wearable-choice ${d.id===deviceId?'selected':''}" data-wearable="${d.id}" aria-pressed="${d.id===deviceId}">${icons[d.id==='sensor'?'health':d.id]}<span class="eyebrow">${d.tag}</span><strong>${d.name}</strong><span>${d.description}</span></button>`).join('')}</div><div aria-live="polite" aria-atomic="true">${selectedDeviceDetails()}</div><div class="story-controls"><button class="btn" data-action="start" ${deviceId?'':'disabled'}>Start the simulation</button></div></div>`;}
function dataRouteChart(){return `<section class="data-route-chart" aria-labelledby="data-route-title"><h3 id="data-route-title">Where your data goes</h3><p class="route-caption">Here’s the path in this story. The companies involved can vary by service.</p><div class="route-table" role="table" aria-label="Data, recipients, and privacy concerns"><div class="route-head" role="row"><span role="columnheader">What data?</span><span role="columnheader">Who gets it?</span><span role="columnheader">Why is that a privacy risk?</span></div>${getDataRoutes(deviceId).map(r=>`<div class="route-entry" role="row"><div role="cell"><span class="mobile-route-label" aria-hidden="true">What data?</span><strong>${r.data}</strong></div><div role="cell"><span class="mobile-route-label" aria-hidden="true">Who gets it?</span>${r.recipient}</div><div role="cell"><span class="mobile-route-label" aria-hidden="true">Why it matters</span>${r.risk}</div></div>`).join('')}</div></section>`;}
function simulationScreen(){
 const sim=getSimulation(deviceId),part=sim.steps[step];
 return `<section class="visual-simulation" aria-labelledby="story-title"><div class="film-heading"><span class="eyebrow">${wearables.find(d=>d.id===deviceId).name} / Visual simulation</span><span>Scene ${step+1} of 6</span></div>${visualMap()}<div class="film-caption" aria-live="polite" aria-atomic="true"><h2 id="story-title" tabindex="-1">${part.title}</h2><p>${part.text}</p></div><div class="film-controls manual-scene-controls"><button type="button" class="quiet-btn" data-action="back-scene">← ${step===0?'Equipment':'Previous'}</button><button type="button" class="quiet-btn" data-action="replay-scene">Replay animation</button><button type="button" class="btn" data-action="next-scene">${step===5?'See data chart':'Next'} →</button></div><p class="film-footnote">Keep in mind, the same record can be in more than one place at once.</p></section>`;
}
function summaryScreen(){return `<section class="story-scene quick-ending" aria-labelledby="story-title"><span class="eyebrow">The story explained</span><h2 id="story-title" tabindex="-1">The tracker was only one part.</h2><p>The athlete connected and got on with practice. Now look at how many places the information can reach.</p>${dataRouteChart()}${controls('Back to the story','Why is this a problem?')}</section>`;}
function risksScreen(){return `<section class="story-scene privacy-risks-screen" aria-labelledby="story-title"><span class="eyebrow">Why this matters</span><h2 id="story-title" tabindex="-1">What could go wrong?</h2><div class="privacy-risk-cards">${privacyRisks.map(r=>`<article><h3>${r.title}</h3><p>${r.text}</p></article>`).join('')}</div><section class="sale-explainer"><h3>Where does it end up?</h3><p>${saleExplanation}</p><details class="story-research"><summary>Sources for uses and sharing</summary><div class="evidence-links">${links(['catapult','hudl','subprocessors'])}</div></details></section><details class="breach-example"><summary>A real college breach example</summary><p>In 2023, an attacker accessed University of Michigan systems containing personal information about some students and others. The state attorney general warned about scams and identity theft. That’s why it matters where information is kept after you share it.</p><div class="evidence-links">${links(['breach-context'])}</div></details>${controls('Back to the data chart','What should change?')}</section>`;}
function changesScreen(){
 const sim=getSimulation(deviceId);
 return `<section class="story-scene changes-screen" aria-labelledby="story-title"><span class="eyebrow">Now change the approach</span><h2 id="story-title" tabindex="-1">What can we do differently?</h2><div class="change-cards">${sim.changes.map(c=>`<article><h3>${c.before}</h3><p><strong>What you can ask and do:</strong> ${c.athlete}</p><p><strong>What the school and companies should do:</strong> ${c.team}</p></article>`).join('')}</div><p class="change-limit">You should not have to manage this alone. Ask for specific changes and a written response, and bring unresolved concerns to the school’s privacy contact or an athlete representative. The school and its companies still need to protect the records they hold.</p><details class="project-context"><summary>Why this is a bigger issue</summary><p>Tracking can be useful. I still want athletes to understand what they are agreeing to, especially when the team is the one asking.</p><ul><li><strong>Student-athletes</strong> face privacy concerns and judgments based on their records.</li><li><strong>Coaches and care staff</strong> need useful information and enough context to interpret it responsibly.</li><li><strong>Athletic departments</strong> choose tools, make rules, and respond to questions.</li><li><strong>Technology companies</strong> process records under agreements that athletes may not fully understand.</li></ul><p>I’d like schools to make this easier to understand. Tell athletes what gets collected, who gets it, how long it stays, and who they can talk to. Give them a say in those rules and support them when they have questions.</p></details><details class="ending-evidence"><summary>Sources behind this simulation</summary><p>These are the sources behind what you just saw. They explain the devices, athlete experiences, and how organizations handle the information.</p><div class="evidence-links">${links(sim.sources)}</div></details><div class="story-controls"><button type="button" class="quiet-btn" data-action="previous">← Back to the risks</button><button type="button" class="btn" data-action="restart-simulation">Replay this simulation</button></div><div class="simulation-finish"><button type="button" class="quiet-btn" data-action="new-device">Try another device</button><a href="purpose.html#research-sources">Open all sources</a></div></section>`;
}
function render(focus=false){
 root.innerHTML=`<div class="story-toolbar"><span>BEHIND THE PLAYBOOK / GUIDED SIMULATION</span></div>${screen==='device'?deviceScreen():screen==='simulation'?simulationScreen():screen==='summary'?summaryScreen():screen==='risks'?risksScreen():changesScreen()}`;
  if(focus){const heading=document.getElementById('story-title');heading?.focus({preventScroll:true});const top=root.getBoundingClientRect().top;if(top<20||top>window.innerHeight*.5)root.scrollIntoView({behavior:'instant',block:'start'});}
}
root.addEventListener('click',event=>{
 const device=event.target.closest('[data-wearable]');if(device&&screen==='device'&&wearables.some(d=>d.id===device.dataset.wearable)){deviceId=device.dataset.wearable;render();root.querySelector(`[data-wearable="${deviceId}"]`)?.focus({preventScroll:true});return;}
 const action=event.target.closest('[data-action]')?.dataset.action;
 if(action==='start'&&screen==='device'&&deviceId){startFilm();}
 else if(action==='back-scene'){moveScene(-1);}
 else if(action==='next-scene'){moveScene(1);}
 else if(action==='replay-scene'&&screen==='simulation'){render(true);}
 else if(action==='next'){
  if(screen==='simulation'){moveScene(1);return;}
  else if(screen==='summary')screen='risks';else if(screen==='risks')screen='changes';else return;render(true);
 }
 else if(action==='previous'){
  if(screen==='simulation'){moveScene(-1);return;}
  else if(screen==='summary'){screen='simulation';step=5;}
  else if(screen==='risks')screen='summary';
  else if(screen==='changes')screen='risks';else return;render(true);
 }
 else if(action==='restart-simulation'&&deviceId){startFilm();}
 else if(action==='new-device'){screen='device';deviceId=null;step=0;render(true);}
});
render();
})();
