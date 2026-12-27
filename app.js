const $=s=>document.querySelector(s);
const data={
 onyx:{
 name:'Onyx Odds',role:'Senior Engineer',time:'Mar – Sep 2026',tag:'TypeScript · Node.js · VGS · Paysafe',
 title:'Integrating Paysafe, Apple Pay and 3D Secure at Onyx Odds.',
 intro:'I led payment integrations and affiliate tracking as Onyx Odds grew from 400,000 to 1 million users.',
 work:[
 ['Payments','I integrated Paysafe through VGS so we could process card payments without handling raw card numbers on our servers. I also rebuilt 3D Secure for saved cards and added Apple Pay.'],
 ['Operations','I built Overwatch, a console that let our operations team roll out changes across web and iOS without waiting for an app release. Both clients used the same feature flags.'],
 ['Attribution','I connected AppsFlyer events across web and mobile by user ID, then built a React dashboard so the growth team could see which affiliates brought in signups.']
 ]},
 anden:{
 name:'Anden',role:'Solo developer',time:'Independent project',tag:'Next.js · TypeScript · PostgreSQL · Supabase',
 title:'Turning a shared Instagram Reel into a plan with friends.',
 intro:'Someone sends a restaurant Reel to the group chat. Everyone wants to go, but nobody picks a date. I built Anden so friends can turn that Reel into an invitation and vote on a time.',
 work:[
 ['Place matching','I used names and street addresses to tell branches of the same restaurant apart. In a 66-case test, Anden ranked the correct place first for 85% of searches with a known match, up from about 60%.'],
 ['Message delivery','I stored encrypted Instagram webhook events in PostgreSQL. In local crash tests, the worker restarted and sent the remaining replies without repeating the ones it had already sent.']
 ],
 url:'https://joinanden.com',link:'Visit Anden',
 lab:'Try matching a place',help:'Remove the address or change it to 48 Park Ave. This simplified demo ranks three fictional venues in your browser.',
 options:['Exact location','Two branches','No match']},
 nodekit:{
 name:'NodeKit',role:'Co-founder & Founding Software Engineer',time:'Mar 2022 – Jun 2025',tag:'gRPC · Redis · PostgreSQL · Rollkit',
 title:'Sharing a sequencer across networks with different block times.',
 intro:'I co-founded NodeKit to help blockchains share a system for ordering transactions. I led development of the APIs and gRPC services that connected block builders and validators.',
 proof:'NodeKit raised a <a href="https://www.prnewswire.com/news-releases/nodekit-raises-a-1-2m-pre-seed-round-led-by-borderless-capital-to-build-a-shared-sequencer-l1--302014332.html" target="_blank" rel="noopener">$1.2M pre-seed</a> led by Borderless Capital. <a href="https://www.linkedin.com/posts/nick-preszler_im-excited-to-share-that-nodekit-has-received-activity-7163948207406788608-y3I0" target="_blank" rel="noopener">a16z CSX later invested</a>, and we joined its <a href="https://a16zcrypto.com/posts/article/crypto-startup-accelerator-csx-spring-2024-cohort/" target="_blank" rel="noopener">Spring 2024 cohort in London</a>.',
 work:[
 ['Block delivery','I built the endpoints that let builders submit blocks and validators retrieve them, along with the Redis and PostgreSQL storage layer for block payloads.'],
 ['Shared sequencing','I built a relay that let networks use the same transaction order while keeping their own block times, ranging from 2 to 12 seconds.'],
 ['Auctions','I co-developed Baton and Arcadia, two auctions for blockspace.']
 ]},
 augea:{
 name:'Augea',role:'Co-founder',time:'Independent project',tag:'TypeScript · MinHash · Locality-sensitive hashing',
 title:'Detecting duplicate training data across conflicting licenses.',
 intro:'I built a tool to check training datasets before use. About 57% of the rows in Alpaca Cleaned matched Stanford Alpaca, even though the datasets carried different license labels.',
 work:[
 ['Duplicate detection','I used hashes to find identical rows and MinHash to find likely near matches. That narrowed down which pairs needed a closer look.'],
 ['License checks','Across five public datasets, my revised checks caught five of six known license issues, up from three. The reports kept automated findings separate from sellers’ declarations.']
 ],
 lab:'Compare two records',help:'This example counts shared words directly. The larger pipeline used MinHash to estimate similarity.',
 options:['Exact copy','Near match','Different text']}
};
const keys=Object.keys(data);
$('#projects').innerHTML=keys.map(id=>{const d=data[id];return `<a class="project" href="#${id}">${graphic(id)}<div><h3>${d.name}</h3><p>${d.title}</p><span class="meta">${d.tag}</span></div><span class="more">Read case study</span></a>`}).join('');
function updateTime(){
 const now=new Date();
 $('#clock').dateTime=now.toISOString();
 $('#clock').textContent=now.toLocaleTimeString('en-US',{timeZone:'America/Chicago',hour:'numeric',minute:'2-digit',second:'2-digit',hour12:true})+' CT';
}
updateTime();setInterval(updateTime,1000);
function theme(night){
 document.documentElement.dataset.theme=night?'night':'day';
 $('.theme use').setAttribute('href',night?'#sun':'#moon');
 $('.theme').setAttribute('aria-label',night?'Switch to light theme':'Switch to dark theme');
 $('meta[name=theme-color]').content=night?'#1c1e23':'#faf9f6';
 drawCity(night);
}
theme(document.documentElement.dataset.theme==='night');
$('.theme').onclick=()=>{theme(document.documentElement.dataset.theme!=='night');try{localStorage.setItem('rtTheme',document.documentElement.dataset.theme)}catch{}};
for(const b of document.querySelectorAll('.views button')) b.onclick=()=>{
 $('#projects').className=b.dataset.style;
 for(const c of document.querySelectorAll('.views button')) c.setAttribute('aria-pressed',String(c===b));
}
const dlg=$('#contact');
$('.close').onclick=()=>dlg.close();
let timer;
document.addEventListener('click',async e=>{
 if(e.target.closest('[data-contact]'))dlg.showModal();
 else if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}
 if(e.target.closest('[data-copy]')){
 const feedback=dlg.open?$('.notice'):$('#toast');clearTimeout(timer);
 try{await navigator.clipboard.writeText('rtavarez.cs@gmail.com');feedback.textContent='Email address copied'}
 catch{const r=document.createRange();r.selectNodeContents($(dlg.open?'dialog .email':'footer .email'));let sel=getSelection();sel.removeAllRanges();sel.addRange(r);feedback.textContent='Email selected. Use Copy to save it.'}
 timer=setTimeout(()=>feedback.textContent='',2800);
 }
});
function example(id,i){
 let el=$('.result');
 document.querySelectorAll('.controls button').forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 if(id==='anden'){
 const captions=['Meet at Juniper Pizza on 125 Lake St this Friday?','Try Juniper Pizza this weekend?','We have to go here!'];
 if(i>=0)$('#caption').value=captions[i];
 const words=s=>s.toLowerCase().replace(/street\b/g,'st').replace(/avenue\b/g,'ave').split(/[^a-z0-9]+/).filter(Boolean);
 const tokens=new Set(words($('#caption').value));
 const hits=[['Juniper Pizza','125 Lake St'],['Juniper Pizza','48 Park Ave'],['Lake Coffee','12 Lake St']].map(([name,address])=>{
 let n=words(name).every(w=>tokens.has(w)),a=words(address),m=tokens.has(a[1])&&(tokens.has(a[0])||tokens.has(a[2]));
 return {name,address,score:(n?2:0)+(m?1:0)+(m&&tokens.has(a[0])?2:0)};
 }).sort((a,b)=>b.score-a.score);
 const [best,second]=hits;
 const names=hits.filter(h=>words(h.name).every(w=>tokens.has(w)));
 const byName=names.length===2?'Two branches match Juniper Pizza.':names.length===1?names[0].name:'No complete venue name found.';
 el.innerHTML='<div class="compare"><small>Name alone</small><p>'+byName+'</p></div><small>Name and address</small>'+(best.score<2?'<strong>Which place is it?</strong><p>Try adding a venue name or the street address. Other sample locations are 48 Park Ave and 12 Lake St.</p>':best.score===second.score?'<strong>Two possible locations</strong><p>Juniper Pizza has branches at 125 Lake St and 48 Park Ave. Add a street name to narrow it down.</p>':'<strong>'+best.name+' · '+best.address+'</strong><p>Best match in this sample. The organizer can review the location before inviting friends.</p>');
 }else{
 let a='Find the nearest train station in Chicago',b=[a,'Find the closest train station in Chicago','Sort a list of numbers'][i];
 const x=new Set(a.toLowerCase().split(' ')),y=new Set(b.toLowerCase().split(' '));
 const same=[...x].filter(s=>y.has(s)).length,total=new Set([...x,...y]).size;
 el.innerHTML='<strong>'+Math.round(same/total*100)+'% word overlap</strong><p>'+a+'<br>'+b+'</p><hr><p>'+same+' shared words out of '+total+' distinct words across both rows.</p>';
 }
}
function showCase(id){
 const d=data[id],n=keys[(keys.indexOf(id)+1)%keys.length];
 const demoSection=d.lab?`<details class="try"><summary>${d.lab}</summary>
 <div class="lab"><div class="sample">Interactive example · Sample data</div><p>${d.help}</p>
 <div class="controls" role="group" aria-label="Choose example">${d.options.map(s=>'<button>'+s+'</button>').join('')}</div>
 ${id==='anden'?'<label for="caption">Sample caption</label><input id="caption" maxlength="260" autocomplete="off">':''}
 <div class="result" aria-live="polite" aria-atomic="true"></div></div></details>`:'';
 $('#detail').innerHTML=`<div class="crumbs"><a href="#work">All work</a><span>${d.time}</span></div>
 <section class="casehead">
 <div><div class="eyebrow"><span></span>${d.role}</div>
 <h1>${d.name}<span class="period">.</span></h1><p class="lede">${d.intro}</p>
 ${d.proof?'<p class="proof">'+d.proof+'</p>':''}
 ${d.url?'<a class="visit" target="_blank" rel="noopener" href="'+d.url+'">'+d.link+'</a>':''}</div>
 ${graphic(id)}</section>
 <section class="contributions" aria-labelledby="contribution-title">
 <h2 id="contribution-title">What I built</h2>
 ${d.work.map(([topic,copy])=>'<div class="point"><h3>'+topic+'</h3><p>'+copy+'</p></div>').join('')}
 </section>${demoSection}
 <div class="caseEnd"><a class="btn" href="Ricardo_Tavarez.pdf" target="_blank" rel="noopener"><svg class="ico"><use href="#file"/></svg>View résumé</a><a class="next" href="#${n}">${graphic(n)}<div><small>Next project</small><h3>${data[n].name}</h3></div></a></div>`;
 if(d.lab){
 document.querySelectorAll('.controls button').forEach((b,i)=>b.onclick=()=>example(id,i));
 if($('#caption'))$('#caption').oninput=()=>example(id,-1);
 example(id,0);
 }
}
function route(){
 const id=location.hash.slice(1), detail=keys.includes(id);
 $('#home').hidden=detail;$('#detail').hidden=!detail;
 document.title=detail?data[id].name+' — Ricardo Tavarez':'Ricardo Tavarez — Software Engineer in Chicago';
 if(detail)showCase(id);
 const target=['work','about','main'].includes(id)?document.getElementById(id):null;
 if(target){target.scrollIntoView({behavior:'instant'});target.tabIndex=-1;target.focus({preventScroll:true})}
 else{window.scrollTo({top:0,behavior:'instant'});if(detail)$('#main').focus({preventScroll:true})}
}
window.addEventListener('hashchange',route);route();

