function graphic(id){
 const seq=graphic.n=(graphic.n||0)+1;
 const marks={onyx:'Onyx Odds',anden:'anden',nodekit:'NodeKit',augea:'Augea'};
 const angle=(x,y,r)=>'translate('+x+' '+y+') rotate('+r+')';
 let pic='';
 if(id==='onyx'){
 pic=`<rect width="800" height="440" fill="#1a1a1b"/>
 <g fill="none" stroke="#777" stroke-width="1" opacity=".48">${Array.from({length:27},(_,i)=>`<path d="M-50 ${210+i*12} C220 ${-100+i*13},420 ${475+i*9},860 ${-140+i*14}"/>`).join('')}</g>
 <g transform="${angle(257,92,-14)}"><rect x="-17" y="21" width="493" height="302" rx="26" fill="#ff5727" stroke="#fc8d70" stroke-width="2"/>
 <rect width="493" height="302" rx="26" fill="url(#silver)" stroke="#fff" stroke-width="2"/>
 <clipPath id="trim"><rect width="493" height="302" rx="26"/></clipPath><g clip-path="url(#trim)" stroke="#3b3b3c" opacity=".57" fill="none">${Array.from({length:50},(_,i)=>`<ellipse cx="445" cy="222" rx="${40+i*3.7}" ry="${75+i*2.5}" transform="rotate(${24+i*1.9} 445 222)"/>`).join('')}</g>
 <g transform="translate(34 103)" fill="#dfd8c4" stroke="#53514b" stroke-width="1.4"><rect width="66" height="49" rx="8"/><path d="M0 16H19V7L25 0M0 33H19V42L25 49M66 16H47V8L41 0M66 32H47V42L41 49M19 16V33H47V16Z" fill="none"/></g>
 <text x="32" y="58" font-weight="800" font-size="37" font-style="italic" letter-spacing="-2.8">ONYX</text>
 <path d="M438 33q8 9 0 18m6-23q12 14 0 28m6-33q16 19 0 38" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
 <text x="33" y="250" font-family="monospace" letter-spacing="3" font-size="22">••••  ••••  ••••  0426</text></g>`;
 }
 if(id==='anden'){
 pic=`<rect width="800" height="440" fill="#c1f773"/>
 <g stroke="#88ba44" fill="none" opacity=".69">${Array.from({length:15},(_,i)=>`<circle cx="548" cy="320" r="${145+i*17}"/>`).join('')}</g>
 <g transform="${angle(315,97,-10)}">
 <rect x="-7" y="5" width="348" height="666" rx="54" stroke="#141414" stroke-width="3" fill="#54594c"/><rect width="342" height="666" rx="53" fill="#161817" stroke="#484848" stroke-width="2"/>
 <clipPath id="screen"><rect x="12" y="12" width="318" height="630" rx="43"/></clipPath><g clip-path="url(#screen)">
 <rect x="12" y="12" width="318" height="630" fill="#f6f6f3"/>
 <text x="40" y="42" font-size="15" font-weight="600">9:41</text><rect x="118" y="23" width="95" height="26" rx="14"/>
 <path d="M261 42v-3m4 3v-5m4 5v-8m4 8V31" stroke="#111" stroke-width="3"/><rect x="282" y="32" width="23" height="11" rx="3"/>
 <text x="31" y="99" font-size="35" font-weight="bold" letter-spacing="-2.6">Atlas</text><circle cx="292" cy="86" r="18" fill="#191b18"/><path d="M292 78v16m-8-8h16" stroke="white" stroke-width="2"/>
 <rect x="10" y="119" width="330" height="500" fill="#e0ded5"/><path d="M0 210l91 -24 24 103L0 300M185 163l107-23 14 70-111 30" fill="#b1d9a4"/>
 <g stroke="white" stroke-width="5" transform="rotate(-14 160 310)">${Array.from({length:12},(_,i)=>`<path d="M${i*43-60} 95v540 M-100 ${145+37*i}h580"/>`).join('')}</g>
 <path d="M240 116C295 182 128 254 175 330S258 469 205 555" stroke="#9bc7e1" stroke-width="23" fill="none"/>
 <path d="M-5 256l400 30M75 126l12 298" stroke="#fff" stroke-width="11" fill="none"/>
 <g transform="translate(169 207)"><path d="M0 49Q-37 16-37 0a37 37 0 1 1 74 0Q37 16 0 49" fill="#191b18"/><circle r="24" fill="#c1f773"/><path d="M-14 0H14M0 -14V14M-10-10 10 10M-10 10 10-10" stroke="#191b18" stroke-width="5"/></g>
 <g fill="#181818" stroke="#fff" stroke-width="3"><circle cx="67" cy="200" r="10"/><circle cx="264" cy="261" r="10"/></g><rect x="26" y="303" width="288" height="130" rx="21" fill="#fff"/>
 <text x="46" y="341" font-size="21" font-weight="600" letter-spacing="-.8">Friday night pizza</text><text x="46" y="367" font-size="15">West Loop, Chicago</text></g></g>
 <text x="44" y="260" font-size="81" font-weight="bold" letter-spacing="-7" fill="#13180f">anden.</text>`;
 }
 if(id==='nodekit'){
 pic=`<rect width="800" height="440" fill="#b5bcff"/><g stroke="#8d96df" stroke-width="1" opacity=".68">${Array.from({length:25},(_,i)=>`<path d="M${i*60-720} 440l800-440m-800 0 800 440"/>`).join('')}</g>`;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
 const x=491+(j-k)*75, y=220+(j+k)*35-i*74;
 pic+=`<g transform="translate(${x} ${y})" stroke="#181828" stroke-width="2" stroke-linejoin="round"><path d="M0 0l-64 -31 64 -31 64 31Z" fill="${i===2&&j===1&&k===1?'#ff663a':'#f0f1ff'}"/><path d="M0 0v63l-64-31v-63Z" fill="#6d76cd"/><path d="M0 0v63l64-31v-63Z" fill="#24253c"/></g>`
 }
 }
 if(id==='augea'){
 pic='<rect width="800" height="440" fill="#ff8a55"/>';
 for(let i=0;i<3;i++){
 pic+=`<g transform="translate(${192+i*58},${142-i*36}) skewY(-10)"><rect width="393" height="342" rx="13" stroke="#211e1b" fill="${['#1a1918','#f35c33','#ffe5cc'][i]}" stroke-width="3"/>`
 if(i===2){pic+='<path d="M0 47h393" stroke="#211e1b" stroke-width="2"/><circle cx="24" cy="24" r="6"/><circle cx="44" cy="24" r="6"/><circle cx="64" cy="24" r="6"/>';for(let y=0;y<10;y++)for(let x=0;x<16;x++)pic+=`<rect x="${21+x*22}" y="${68+y*25}" width="16" height="18" rx="2" fill="${(y===2||y===6)?'#f25223':['#252322','#b79780','#443e3a','#e8c3a2'][(x*y*3+y+x*x+y*y)%4]}"/>`;}
 pic+='</g>'}
 }
 return '<span class="cover" aria-hidden="true"><svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica Neue,Arial,sans-serif">'+(`<defs><linearGradient id="silver" x2="1" y2=".65"><stop stop-color="#aeaba6"/><stop offset=".33" stop-color="#efefed"/><stop offset=".6" stop-color="#bdbdbb"/><stop offset="1" stop-color="#f9f8f5"/></linearGradient></defs>`+pic+`<text x="39" y="63" font-size="33" letter-spacing="-1.6" fill="${id==='onyx'?'white':'#191919'}" font-weight="bold">${marks[id]}</text>`).replace(/(id="|url\(#)(silver|trim|screen)/g,'$1$2'+seq)+'</svg></span>'
}
