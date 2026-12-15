// Drawings from the Hackopoly mockups (lobby.html / index.html), unchanged.
// Everything here returns SVG markup strings; user text always goes through esc().

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt() + ';');

// ---------- tokens: the hacker cast as flat avatar portraits ----------
// Head-and-shoulders, rounded-square heads, big white eyes, rosy cheeks, no outlines.
// Drawn standing on (0,0), about 100 units tall. 'currentColor' is the token's own colour (its clothes).
// The keys stay the same as the backend's: lock = Hacker, horse = Courier, and so on.
const SK={light:['#f6d3b3','#eea98c'],fair:['#f2c4a0','#e39a78'],tan:['#d9a06b','#c27a48'],brown:['#a86a44','#8a4f30'],dark:['#7a4a32','#5e3523']};
const shirt=(c='currentColor')=>`<path d="M-36 0V-5Q-36-19-21-19H21Q36-19 36-5V0Z" fill="${c}"/>`;
const neck=(k)=>`<rect x="-9" y="-27" width="18" height="10" fill="${SK[k][1]}"/>`;
const ears=(k)=>`<circle cx="-30" cy="-50" r="6" fill="${SK[k][0]}"/><circle cx="30" cy="-50" r="6" fill="${SK[k][0]}"/>`;
const head=(k,fill)=>`<rect x="-29" y="-80" width="58" height="58" rx="17" fill="${fill||SK[k][0]}"/>`;
const eyes=(y=-50,pupil='#3f2618',dx=1)=>[-12,12].map(x=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#fff"/><circle cx="${x+dx}" cy="${y+.5}" r="4" fill="${pupil}"/>`).join('');
const brows=(c,y=-62,tilt=0)=>`<rect x="-19" y="${y}" width="13" height="4" rx="2" fill="${c}" transform="rotate(${tilt} -12.5 ${y+2})"/><rect x="6" y="${y}" width="13" height="4" rx="2" fill="${c}" transform="rotate(${-tilt} 12.5 ${y+2})"/>`;
const cheeks=(k,y=-37)=>`<circle cx="-20" cy="${y}" r="5.5" fill="${SK[k][1]}" opacity=".8"/><circle cx="20" cy="${y}" r="5.5" fill="${SK[k][1]}" opacity=".8"/>`;
const nose=(k)=>`<rect x="-4" y="-44" width="8" height="6" rx="3" fill="${SK[k][1]}"/>`;
const mouth=(kind='flat',c='#7a3b2e')=>kind==='smile'?`<path d="M-7-33Q0-26 7-33" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`
 :kind==='grin'?`<path d="M-8-34H8Q8-26 0-26Q-8-26-8-34Z" fill="#fff" stroke="${c}" stroke-width="2.4" stroke-linejoin="round"/>`
 :kind==='smirk'?`<path d="M-6-31Q2-30 8-35" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`
 :`<rect x="-6" y="-33" width="12" height="3.2" rx="1.6" fill="${c}"/>`;
export const T={
lock:['Hacker','#ff3b57',
 `<rect x="-40" y="-94" width="80" height="82" rx="30" fill="currentColor"/><rect x="-33" y="-86" width="66" height="70" rx="24" fill="#000" opacity=".28"/>`+
 shirt()+neck('light')+head('light')+
 `<path d="M-31-60Q-31-90 0-90Q31-90 31-60Q22-76 0-76Q-22-76-31-60Z" fill="currentColor"/>`+
 brows('#3a2a22',-62,12)+eyes()+cheeks('light')+nose('light')+mouth('smirk')+
 `<path d="M-8-19V-6M8-19V-6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`],
horse:['Courier','#f08a1c',
 shirt()+neck('tan')+ears('tan')+head('tan')+
 `<rect x="-29" y="-66" width="6" height="18" rx="3" fill="#4a2c1a"/><rect x="23" y="-66" width="6" height="18" rx="3" fill="#4a2c1a"/>`+
 `<path d="M-31-62Q-31-90 0-90Q31-90 31-62Z" fill="currentColor"/><rect x="-2" y="-66" width="44" height="7" rx="3.5" fill="currentColor"/><path d="M-31-62Q-31-90 0-90Q31-90 31-62" fill="#000" opacity=".12"/>`+
 brows('#4a2c1a',-58,0)+eyes(-47)+cheeks('tan')+nose('tan')+mouth('smile')+
 `<rect x="8" y="-22" width="28" height="20" rx="2" fill="#c8945a"/><rect x="20" y="-22" width="4" height="20" fill="#f4e3c4"/>`],
worm:['Phantom','#9b6cff',
 `<path d="M18-24Q40-22 46-8L34-10" fill="currentColor"/>`+shirt()+`<rect x="-9" y="-27" width="18" height="10" fill="currentColor"/>`+
 `<circle cx="-30" cy="-50" r="6" fill="currentColor"/><circle cx="30" cy="-50" r="6" fill="currentColor"/>`+head('light','currentColor')+
 `<rect x="-29" y="-62" width="58" height="22" rx="8" fill="${SK.fair[0]}"/>`+brows('#2a1f3d',-62,-14)+eyes(-51,'#2a1f3d')],
hook:['Phisher','#3d9be0',
 `<path d="M30-12L46-100" stroke="#8a5a2b" stroke-width="3.5" stroke-linecap="round"/><path d="M46-100V-72" stroke="#3a3f46" stroke-width="1.5"/><rect x="38" y="-72" width="16" height="12" rx="1.5" fill="#fff"/><path d="M38-71L46-65L54-71" fill="none" stroke="#3d9be0" stroke-width="1.8"/>`+
 shirt()+neck('fair')+ears('fair')+head('fair')+
 `<rect x="-24" y="-94" width="48" height="20" rx="9" fill="#ffc53d"/><rect x="-40" y="-78" width="80" height="8" rx="4" fill="#ffc53d"/><rect x="-24" y="-80" width="48" height="4" fill="#e0a520"/>`+
 brows('#a0582e',-62,-6)+eyes()+cheeks('fair')+nose('fair')+mouth('grin')+
 `<circle cx="30" cy="-14" r="6" fill="${SK.fair[0]}"/>`],
usb:['Script kiddie','#ffc53d',
 shirt()+neck('dark')+head('dark')+
 `<path d="M-30-64Q-30-90 0-90Q30-90 30-64Z" fill="#ff3b57"/><rect x="-44" y="-68" width="20" height="7" rx="3.5" fill="#ff3b57"/>`+
 `<path d="M-33-56Q-33-96 0-96Q33-96 33-56" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/><rect x="-40" y="-62" width="12" height="22" rx="5" fill="#b2ec2f"/><rect x="28" y="-62" width="12" height="22" rx="5" fill="#b2ec2f"/>`+
 brows('#2a1a12',-63,-8)+eyes(-51,'#2a1a12')+cheeks('dark')+nose('dark')+mouth('grin','#3a1c12')+
 `<rect x="10" y="-16" width="10" height="16" rx="2" fill="#dce7e4"/><rect x="12" y="-22" width="6" height="6" fill="#9aa4a8"/>`],
router:['Sysadmin','#5fbf3a',
 shirt()+neck('light')+ears('light')+head('light')+
 `<path d="M-30-62Q-32-86-12-88Q-6-94 4-90Q20-94 28-82Q34-74 30-62Q24-74 8-74Q-8-78-18-72Q-26-70-30-62Z" fill="#6b3f22"/>`+
 `<path d="M-29-48Q-29-20 0-20Q29-20 29-48Q24-36 16-36Q8-40 0-38Q-8-40-16-36Q-24-36-29-48Z" fill="#6b3f22"/>`+
 brows('#6b3f22',-65,-4)+eyes(-51)+
 `<circle cx="-12" cy="-51" r="10" fill="none" stroke="#2b2f36" stroke-width="3"/><circle cx="12" cy="-51" r="10" fill="none" stroke="#2b2f36" stroke-width="3"/><path d="M-2-52H2" stroke="#2b2f36" stroke-width="3"/>`+
 nose('light')+`<rect x="-6" y="-33" width="12" height="3.2" rx="1.6" fill="#f6d3b3"/>`+
 `<rect x="-34" y="-20" width="16" height="18" rx="2" fill="#fff"/><path d="M-18-16h3a4 4 0 0 1 0 8h-3" fill="none" stroke="#fff" stroke-width="3"/><path d="M-30-26q-2-3 0-6M-24-26q-2-3 0-6" stroke="#dce7e4" stroke-width="2" fill="none" stroke-linecap="round"/>`],
key:['Spy','#d9b27c',
 shirt()+`<path d="M-21-19L0 0L21-19H12L0-8L-12-19Z" fill="#b08a50"/>`+neck('light')+ears('light')+head('light')+
 `<rect x="-22" y="-98" width="44" height="22" rx="7" fill="#2a2f38"/><rect x="-22" y="-82" width="44" height="6" fill="#d9b27c"/><rect x="-44" y="-78" width="88" height="8" rx="4" fill="#2a2f38"/>`+
 `<rect x="-22" y="-57" width="18" height="11" rx="4" fill="#1a1d22"/><rect x="4" y="-57" width="18" height="11" rx="4" fill="#1a1d22"/><rect x="-4" y="-54" width="8" height="3" fill="#1a1d22"/>`+
 `<rect x="-19" y="-55" width="5" height="3" rx="1.5" fill="#fff" opacity=".5"/>`+
 cheeks('light')+nose('light')+mouth('flat')+
 `<circle cx="27" cy="-12" r="6" fill="none" stroke="#ffc53d" stroke-width="3.5"/><path d="M27-6V6M27 0h5" stroke="#ffc53d" stroke-width="3.5"/>`],
bot:['Bot','#b8c4cc',
 `<path d="M0-82V-94" stroke="#8a96a0" stroke-width="4"/><circle cy="-98" r="5.5" fill="#ff3b57"/>`+
 shirt('#8a96a0')+`<rect x="-9" y="-27" width="18" height="10" fill="#6c7780"/>`+
 `<rect x="-36" y="-60" width="8" height="18" rx="3" fill="#8a96a0"/><rect x="28" y="-60" width="8" height="18" rx="3" fill="#8a96a0"/>`+
 head('', 'currentColor')+`<rect x="-22" y="-71" width="44" height="34" rx="10" fill="#1d2430"/>`+
 `<rect x="-15" y="-61" width="9" height="9" rx="2.5" fill="#ff3b57"/><rect x="6" y="-61" width="9" height="9" rx="2.5" fill="#ff3b57"/><rect x="-6" y="-47" width="12" height="3" rx="1.5" fill="#b2ec2f"/>`+
 `<circle cx="-17" cy="-45" r="3.5" fill="#ff8fb0" opacity=".7"/><circle cx="17" cy="-45" r="3.5" fill="#ff8fb0" opacity=".7"/>`]};
// ---------- the original objects (padlock, Trojan horse, worm...): the cast on the rest of the site ----------
// hand drawn in crayon: cream bodies, dark teal pencil outlines and deep moss crayon shading, a black bandit mask with red eyes.
// drawn upright, standing on (0,0), about 100 units tall; same keys as the player tokens
const CB='#00281c',CS='#28925b',CC='#fbf4e2',CK='#121212',CR='#e2323e';
const LN=`stroke="${CB}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"`;
// cream shape with a blue pencil edge
const P=(d)=>`<path d="${d}" fill="${CC}" ${LN}/>`;
// blue crayon scribble (grainy fill)
const SH=(d,o=.9)=>`<path d="${d}" fill="${CS}" opacity="${o}" filter="url(#hk-crayon)"/>`;
// a blue line drawn with the pencil
const LI=(d,w=3.2)=>`<path d="${d}" fill="none" stroke="${CB}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// a cream tube with blue edges (shackle, worm body...)
const TB=(d,w)=>`<path d="${d}" fill="none" stroke="${CB}" stroke-width="${w+6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${CC}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// the bandit mask: a black band with a knot and two red-eyed slits, centred on (x,y)
// one=true: a side view, so a single eye toward the front and the knot tied at the back
const MASK=(x,y,w,a=0,one=false)=>{const h=w/2,e=w*.22;
 const eye=ex=>`<g transform="translate(${ex} 0) scale(1.3) translate(${-ex} 0)"><path d="M${ex-5.5} 0Q${ex} -5 ${ex+5.5} 0Q${ex} 3.6 ${ex-5.5} 0Z" fill="#fff"/><circle cx="${ex+.6}" cy="-.3" r="2.3" fill="${CR}"/><circle cx="${ex+.9}" cy="-.4" r="1.05" fill="${CK}"/><path d="M${ex-6} -1.6Q${ex} -6 ${ex+6} -2.4" fill="none" stroke="${CK}" stroke-width="1.6"/></g>`;
 return `<g transform="translate(${x} ${y}) rotate(${a})" filter="url(#hk-grain)">${one?`<path d="M${1-h}-2 ${-h-11}-10 ${-h-9}-1ZM${1-h} 2 ${-h-12} 8 ${-h-5} 12Z" fill="${CK}"/>`:`<path d="M${h-1}-2 ${h+11}-10 ${h+9}-1ZM${h-1} 2 ${h+12} 8 ${h+5} 12Z" fill="${CK}"/>`}<path d="M${-h}-6.5Q0-9 ${h}-7V7Q0 9 ${-h} 6.5Z" fill="${CK}"/>${one?eye(w*.14):eye(-e)+eye(e)}</g>`};
const DEFS=`<defs><filter id="hk-crayon" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -3 2.2" result="a"/><feComposite in="SourceGraphic" in2="a" operator="in"/></filter><filter id="hk-grain"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="9" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2 2.4" result="a"/><feComposite in="SourceGraphic" in2="a" operator="in"/></filter><filter id="hk-wobble" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="2" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;
export const OBJ={
lock:['Padlock',CB,TB('M-20-52v-19a20 20 0 0 1 40 0v19',7)+P('M-35-58h70q3 0 3 3v48q0 3-3 3h-70q-3 0-3-3v-48q0-3 3-3z')+SH('M18-56h16q2 0 2 2v46q0 2-2 2H18z')+SH('M-34-12h52v6h-52z',.5)+MASK(-6,-41,58,-3)+`<path d="M-6-26a5 5 0 0 1 3 9l2 7h-10l2-7a5 5 0 0 1 3-9" fill="${CB}"/>`],
horse:['Trojan',CB,P('M-34-18v-32q0-9 10-9H0l8-30q3-9 13-6l22 16q5 6-2 11H28v50H12v-16q-16-12-30 0v16z')+SH('M14-57h12v39H13v-16l1-2z')+LI('M2-60 9-88l6-9',7)+LI('M-34-50q-12 4-10 20',6)+LI('M-24-46h24M-24-36h24',2)+MASK(29,-82,28,36,true)+`<g filter="url(#hk-grain)" fill="${CB}"><circle cx="-26" cy="-11" r="11"/><circle cx="21" cy="-11" r="11"/></g><g fill="${CC}"><circle cx="-26" cy="-11" r="4"/><circle cx="21" cy="-11" r="4"/></g>`],
worm:['Worm',CB,TB('M-32-15H12q20 0 20-17T10-49Q-12-49-12-72',21)+LI('M-20-6v-18M0-6v-18M22-24l14-11M6-40v-16',2.6)+`<circle cx="-12" cy="-78" r="21" fill="${CC}" ${LN}/>`+SH('M-2-96a21 21 0 0 1 0 36q10-18 0-36')+MASK(-13,-80,46,-6)+LI('M-19-66q6 4 12 0',2.6)],
hook:['Phish hook',CB,P('M-38-54h76q3 0 3 3v44q0 3-3 3h-76q-3 0-3-3v-44q0-3 3-3z')+SH('M-39-10 0-34l39 24v4h-78z',.55)+LI('M-38-51 0-27l38-24')+TB('M14-88v40a13 13 0 0 1-26 0v-9l-7 8',4)+`<circle cx="14" cy="-94" r="6" fill="none" stroke="${CB}" stroke-width="4"/>`+MASK(0,-16,50)],
usb:['USB stick',CB,P('M-17-94h34v36h-34z')+`<path d="M-10-84h7v9h-7zM3-84h7v9H3z" fill="${CB}"/>`+P('M-24-64h48q3 0 3 3v54q0 3-3 3h-48q-3 0-3-3v-54q0-3 3-3z')+SH('M10-62h14q2 0 2 2v52q0 2-2 2H10z')+MASK(-1,-41,44,-4)+LI('M-8-20q7 6 14 0',2.6)],
router:['Router',CB,LI('M-30-38-38-84M30-38l8-46',5)+LI('M-9-52q9-8 18 0M-18-64q18-16 36 0',3)+P('M-41-40h82q3 0 3 3v30q0 3-3 3h-82q-3 0-3-3v-30q0-3 3-3z')+SH('M-42-13h84v6q0 2-2 2h-80q-2 0-2-2z',.75)+MASK(-8,-27,58)+`<g fill="${CB}"><circle cx="31" cy="-24" r="3"/></g>`],
key:['Root key',CB,P('M-8-52H8v48H-8zM8-30h18v10H8zM8-14h13v10H8z')+SH('M1-50h6v45H1z')+`<circle cy="-74" r="26" fill="${CC}" ${LN}/>`+SH('M10-98a26 26 0 0 1 0 48q14-24 0-48')+MASK(0,-76,54,-5)],
bot:['Botnet',CB,P('M-34-86h68q3 0 3 3v44q0 3-3 3h-68q-3 0-3-3v-44q0-3 3-3z')+SH('M24-84h10q1 0 1 1v44q0 1-1 1H24z')+P('M-26-80h50v36h-50z')+P('M-38-34h76v28q0 2-2 2h-72q-2 0-2-2z')+SH('M-37-34h74v8h-74z',.8)+LI('M14-18h16M14-12h16',2.2)+`<g fill="${CB}"><circle cx="-28" cy="-15" r="2.2"/><circle cx="-20" cy="-15" r="2.2"/></g>`+MASK(0,-62,54)]};
// crayon objects need their filters; the wobble makes every pencil line a little shaky
const objMarkup=d=>`${DEFS}<g filter="url(#hk-wobble)">${d[2]}</g>`;

// a player's token (portrait), or with object=true the original object of the same key
export const tok=(k,object=false)=>{const d=(object?OBJ:T)[k];return object?`<g color="${d[1]}">${objMarkup(d)}</g>`:`<g color="${d[1]}">${d[2]}</g>`};
export const ico=(k,object=false)=>`<svg viewBox="-50 -106 100 110" aria-hidden="true">${tok(k,object)}</svg>`;

// a player's token: the one they picked, else the one for their seat (same rule as the backend)
export const TOKEN_KEYS=['lock','horse','worm','hook','usb','router','key','bot'];
export const tokenOf=(p,i=0)=>p?.token||TOKEN_KEYS[(p?.turnOrder??i)%TOKEN_KEYS.length];

// ---------- board: flat drawing pushed through an isometric matrix ----------
export const CX=560,OY=70;
const iso=(x,y)=>[CX+(x-y)*.866,OY+(x+y)*.5];
const sides=[
 [['Email Server','#e0353d'],['Web Server','#1f6fe0'],['Alert',0]],
 [['Workstation','#f08a1c'],['Database','#7b3fe4'],['Dark Market','#13a05a']],
 [['Firewall','#d9408f'],['Cloud Server','#00a6b8'],['SOC','#c9a50e']],
 [['Data Center','#e0353d'],['Alert',0],['AI Core','#b2ec2f']]];
// hand drawn, like a picture-book board: mint pencil outlines that wobble, crayon-grain colour bands,
// a little scribble under every name, plus cash, cards and dice lying round it
const ML='#e0fac0',MLN=`stroke="${ML}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
const BDEFS=`<defs><filter id="hk-bwobble" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;
// a pencil scribble: a little wave from x0, w wide, at y
const squig=(x0,y,w,c=ML,o=.55,sw=2.2)=>{let d=`M${x0} ${y}`;for(let x=0;x<w;x+=10)d+=`q2.5 -4.5 5 0t5 0`;return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" opacity="${o}"/>`};
const TW=140;
const tile=([n,c],t,flip)=>{const w=n.split(' '),by=flip?76:0,ty=flip?36:60,ly=ty+12*(w.length-1)+14;
 return `<g transform="${t}"><rect width="${TW}" height="100" fill="${c===0?'#2a1a06':'#06140d'}"/>${c?`<rect y="${by}" width="${TW}" height="24" fill="${c}" opacity=".35"/><rect y="${by}" width="${TW}" height="24" fill="${c}" filter="url(#hk-crayon)"/><path d="M0 ${flip?76:24}H${TW}" fill="none" ${MLN}/>`:`<circle cx="${TW/2}" cy="${flip?76:24}" r="12" fill="#ff9d2e" filter="url(#hk-crayon)"/><circle cx="${TW/2}" cy="${flip?76:24}" r="12" fill="none" stroke="#ffd29a" stroke-width="2"/>`}${w.map((s,i)=>`<text x="${TW/2}" y="${ty+i*17-(w.length-1)*5}" font-size="17" text-anchor="middle" fill="${c===0?'#ffd29a':ML}">${s}</text>`).join('')}${squig(TW/2-25,ly,50,c===0?'#ffd29a':ML)}<rect width="${TW}" height="100" fill="none" ${MLN}/></g>`};
const corner=(x,y,a,b,f)=>`<g transform="translate(${x} ${y})"><rect width="100" height="100" fill="${f}" opacity=".45"/><rect width="100" height="100" fill="${f}" filter="url(#hk-crayon)"/><text x="50" y="48" font-size="21" text-anchor="middle" fill="${f=='#0d2a1a'?ML:'#02100a'}">${a}<tspan x="50" dy="22">${b}</tspan></text><rect width="100" height="100" fill="none" ${MLN}/></g>`;
const poly=(p,f,x='')=>`<polygon points="${p.map(q=>q.join()).join(' ')}" fill="${f}" ${x}/>`,dn=([x,y],d)=>[x,y+d];
const A=iso(0,620),B=iso(620,620),C=iso(620,0),D=iso(0,0);
let flat='<rect width="620" height="620" fill="#030a06"/>';
// players move clockwise from Start (bottom right): bottom row, left column, top row, right column
[380,240,100].forEach((x,i)=>flat+=tile(sides[0][i],`translate(${x} 520)`));
[520,380,240].forEach((y,i)=>flat+=tile(sides[1][i],`translate(0 ${y}) rotate(-90)`,1));
[100,240,380].forEach((x,i)=>flat+=tile(sides[2][i],`translate(${x} 0)`,1));
[240,380,520].forEach((y,i)=>flat+=tile(sides[3][i],`translate(520 ${y}) rotate(-90)`));
flat+=corner(520,520,'Start','+100','#b2ec2f')+corner(0,520,'Quaran-','tine','#0d2a1a')+corner(0,0,'Alert','!','#ff9d2e')+corner(520,0,'Breach','!','#ff3b57');
flat+=`<rect x="102" y="102" width="416" height="416" fill="none" ${MLN}/><rect x="2" y="2" width="616" height="616" fill="none" stroke="${ML}" stroke-width="4.5" stroke-linejoin="round"/>`;
// anything drawn flat on the table goes through the same matrix, lifted by z
const onTable=(s,z=0)=>`<g transform="matrix(.866 .5 -.866 .5 ${CX} ${OY-z})">${s}</g>`;
// a pile of cards: coloured backs, a cream face on top with a coloured header and scribbles
const deck=(x,y,c,s,n=5)=>{let o='';for(let i=0;i<n;i++)o+=onTable(i<n-1?`<rect x="${x}" y="${y}" width="84" height="56" rx="5" fill="${c}" stroke="${CB}" stroke-width="2"/>`
 :`<g transform="translate(${x} ${y})"><rect width="84" height="56" rx="5" fill="${CC}" stroke="${CB}" stroke-width="2.4"/><path d="M5 0h74q5 0 5 5v15H0V5q0-5 5-5z" fill="${c}" filter="url(#hk-crayon)"/><text x="42" y="16" font-size="15" text-anchor="middle" fill="#fff">${s}</text>${squig(14,32,56,CB,.8)}${squig(14,44,40,CB,.8)}</g>`,i*5);return o};
// banknotes lying on the table, a few stacked with a little twist
const note=(c)=>`<rect width="96" height="52" rx="3" fill="${c}" stroke="${CB}" stroke-width="2.4"/><rect x="6" y="6" width="84" height="40" rx="2" fill="none" stroke="${CS}" stroke-width="1.8"/><ellipse cx="48" cy="26" rx="18" ry="11" fill="none" stroke="${CB}" stroke-width="2"/>${squig(38,27,20,CB,.9,2)}<rect x="11" y="11" width="9" height="12" rx="1.5" fill="none" stroke="${CB}" stroke-width="1.8"/><rect x="76" y="29" width="9" height="12" rx="1.5" fill="none" stroke="${CB}" stroke-width="1.8"/>`;
const cash=(x,y,c,n=3,a=0)=>{let o='';for(let i=0;i<n;i++)o+=onTable(`<g transform="translate(${x} ${y}) rotate(${a+(i%2?4:-3)} 48 26)">${note(c)}</g>`,i*4);return o};
// a die: an isometric cube standing on the table at (x,y), s = edge
const die=(x,y,s=26)=>{const[gx,gy]=iso(x,y),h=.866*s,p=(pts)=>pts.map(([a,b])=>`${gx+a},${gy+b}`).join(' '),
 pip=(a,b,r=s*.09)=>`<ellipse cx="${gx+a}" cy="${gy+b}" rx="${r*1.15}" ry="${r*.8}" fill="${CB}"/>`;
 return `<g ${LN}><polygon points="${p([[-h,-.5*s],[0,0],[0,-s],[-h,-1.5*s]])}" fill="${CC}"/><polygon points="${p([[0,0],[h,-.5*s],[h,-1.5*s],[0,-s]])}" fill="#cfe9b4"/><polygon points="${p([[0,-s],[-h,-1.5*s],[0,-2*s],[h,-1.5*s]])}" fill="#fff"/></g>`
  +pip(0,-1.5*s)+pip(-.62*s,-.95*s)+pip(-.25*s,-.55*s)+pip(.25*s,-.82*s)+pip(.43*s,-.75*s)+pip(.62*s,-.65*s)};
// a prop that moves: k = float (drifts up and down), flutter (cash lifting), hop (the dice); i staggers the timing
const mv=(k,i,x)=>`<g class="hk-mv hk-mv--${k}" style="--i:${i}">${x}</g>`;
const base=DEFS+BDEFS+poly([dn(A,60),dn(B,60),dn(C,60),dn(D,60)],'#b2ec2f26')
 +poly([A,B,dn(B,26),dn(A,26)],'#28925b',`stroke="${CB}" stroke-width="3" stroke-linejoin="round"`)+poly([B,C,dn(C,26),dn(B,26)],'#00281c',`stroke="${CB}" stroke-width="3" stroke-linejoin="round"`)
 +`<g filter="url(#hk-bwobble)">${onTable(flat)}</g>`
 // round the edge of the table
 +mv('flutter',0,cash(-102,302,'#e0fac0',3,-14))+mv('float',1,deck(-150,140,'#c25e00','Alert',2))
 +mv('flutter',2,cash(250,-170,'#b2ec2f',2,10))+mv('float',3,deck(150,-110,'#0b7a45','CTF',3))
 +mv('flutter',4,cash(250,690,'#b2ec2f',4,-8))+mv('float',5,deck(400,690,'#0b7a45','CTF',2))
 +mv('flutter',6,cash(690,260,'#e0fac0',3,12))
 // the middle: the two card piles, a stack of cash and the dice
 +mv('flutter',7,cash(228,328,'#b2ec2f',2,-10))+deck(268,245,'#c25e00','Alert')+deck(268,325,'#0b7a45','CTF')+mv('hop',0,die(311,219,24))+mv('hop',1,die(427,323));
// ---------- things standing on some of the tiles ----------
// drawn upright in crayon, standing on (0,0); [flat x, flat y at the back of the tile, so the name stays readable, drawing]
const disk=t=>`<path d="M-26 ${t}v18a26 8 0 0 0 52 0v-18" fill="${CC}" ${LN}/>`+SH(`M10 ${t+2}h15v17q-5 5-15 6z`)+`<ellipse cy="${t}" rx="26" ry="8" fill="${CC}" ${LN}/><circle cx="-14" cy="${t+12}" r="2.6" fill="#b2ec2f"/><circle cx="-6" cy="${t+13}" r="2.6" fill="${CB}"/>`;
const POPS=[
 // Database: three stacked disks
 [28,254,disk(-26)+disk(-46)+disk(-66)],
 // Firewall: a brick wall on fire
 [116,26,`<path d="M-32-30C-34-46-24-48-26-62C-16-54-14-46-14-40C-10-52-4-56-6-74C8-62 10-50 6-38C12-46 20-50 18-62C30-50 34-40 32-30z" fill="#ff9d2e" filter="url(#hk-crayon)"/><path d="M-32-30C-34-46-24-48-26-62C-16-54-14-46-14-40C-10-52-4-56-6-74C8-62 10-50 6-38C12-46 20-50 18-62C30-50 34-40 32-30" fill="none" stroke="${CR}" stroke-width="2.6" stroke-linejoin="round"/><path d="M-16-30C-18-38-10-42-10-48C-4-42-2-36-4-30zM8-30C6-36 12-40 12-46C18-40 18-34 16-30z" fill="#ffd400"/>`
  +P('M-36-32h72v32h-72z')+SH('M14-31h21v30H14z',.7)+LI('M-36-21h72M-36-10h72M-20-32v11M4-32v11M24-32v11M-8-21v11M14-21v11M-24-10v10M2-10v10M26-10v10',2.4)],
 // Cloud Server: a cloud resting just above its tile
 [258,22,'<g transform="translate(0 28)">'+P('M-32-38a14 14 0 0 1 4-27a18 18 0 0 1 33-9a15 15 0 0 1 25 12a12 12 0 0 1-3 24z')+SH('M-28-42q30 6 54 0q4 4-1 4h-50q-6 0-3-4z')+LI('M-12-56q5-5 10 0',2.4)+'</g>'],
 // Data Center: a tall server rack with blinking lights
 [542,142,P('M-20-86h40v86h-40z')+SH('M8-85h11v84H8z')+[0,1,2,3,4].map(i=>LI(`M-13 ${-76+i*15}h18`,2.6)+`<circle cx="-1" cy="${-71+i*15}" r="2.4" fill="${i%2?'#ffc53d':'#b2ec2f'}"/>`).join('')],
 // AI Core: a chip with legs and a spark
 [542,422,LI('M-34-44h8M-34-32h8M-34-20h8M26-44h8M26-32h8M26-20h8M-12-62v-8M0-62v-8M12-62v-8',3)+P('M-26-62h52v52h-52z')+SH('M10-61h15v50H10z')+P('M-14-50h28v28h-28z')+`<text x="0" y="-30" font-size="14" text-anchor="middle" fill="${CB}" stroke="none">AI</text>`+LI('M-26-2v-8M0-2v-8M18-2v-8',3)+`<path d="M30-74l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#b2ec2f" ${LN}/>`],
 // Email Server: an envelope with a red badge
 [422,542,P('M-32-46h64v42h-64z')+SH('M-31-8 0-30l31 22v3h-62z',.55)+LI('M-31-44 0-22l31-22')+`<circle cx="30" cy="-46" r="9" fill="${CR}" ${LN}/><text x="30" y="-41.5" font-size="12" text-anchor="middle" fill="#fff" stroke="none">1</text>`]];
// each one: a soft shadow and the drawing standing on it ([ground y, markup], to sort with the seats)
const pops=POPS.map(([x,y,d])=>{const[gx,gy]=iso(x,y);
 return [gy,`<g transform="translate(${gx} ${gy})"><ellipse cx="4" cy="2" rx="30" ry="10" fill="#000" opacity=".4"/><g filter="url(#hk-wobble)" transform="scale(.82)">${d}</g></g>`]});
const seats=[[0,136],[-172,82],[172,82],[-172,-72],[172,-72],[0,-124]],order=[5,3,4,1,2,0];

// the isometric board with up to six players standing on their seats
// players: [{ n: name, t: token key, host, me }]; names may be '' for silhouettes
// empty: label for empty seats ('Take seat' / 'Invite'), which then become buttons
// pick: your own token becomes a button that opens the token picker
// objects: draw the original objects instead of the player portraits
// seats: false hides the six seats in the middle (the homepage)
// owned: player tokens standing on tiles they own, [{ t: token key, x, y }] in flat board coords
export function boardMarkup(players,{room=true,last='',empty='',pick=false,objects=false,seats:showSeats=true,owned=[]}={}){
 const items=order.map(i=>{const[x,y]=seats[i],p=players[i],n=p&&p.n,w=n?Math.max(64,n.length*12+26):0;
  const act=!p&&empty?` data-act="seat" tabindex="0" role="button" aria-label="${esc(empty)}"`:p&&p.me&&pick?` data-act="me" tabindex="0" role="button" aria-label="Change your token"`:'';
  return `<g transform="translate(${CX+x} ${OY+310+y})"${act}>${act?`<title>${p?'Change your token':esc(empty)}</title>`:''}<ellipse rx="58" ry="32" fill="${p?(p.host&&room?'#006b33':'#28925b'):'none'}" stroke="#b2ec2f" stroke-width="3" ${p?'':'stroke-dasharray="9 8" opacity=".55"'}/>${!p&&empty?`<text class="seat-label" y="7" font-size="19" text-anchor="middle" fill="#b2ec2f">+ ${esc(empty)}</text>`:''}${p?`<ellipse cx="16" cy="4" rx="40" ry="17" fill="#000" opacity=".4"/><g class="${n&&n==last?'new':''}"><g class="hk-bob" style="--i:${i}"><g transform="translate(0 6)">${tok(p.t,objects)}</g></g></g>${n?`<g transform="translate(0 30)"><rect x="${-w/2}" y="-14" width="${w}" height="29" rx="8" fill="#020604" stroke="#b2ec2f" stroke-width="2"/><text y="8" font-size="21" text-anchor="middle" fill="#fff">${esc(n)}</text></g>`:''}`:''}</g>`});
 // seats and pop-ups drawn back to front, so nearer things cover farther ones
 // an owner stands on their tile in a ring of their colour, with a little flag
 const owners=owned.map(({t,x,y},i)=>{const[gx,gy]=iso(x,y),c=T[t][1];
  return [gy,`<g transform="translate(${gx} ${gy})"><ellipse rx="30" ry="13" fill="${c}" opacity=".35"/><ellipse rx="30" ry="13" fill="none" stroke="${c}" stroke-width="3"/><path d="M24-2V-40" stroke="#e0fac0" stroke-width="2.6" stroke-linecap="round"/><path d="M24-40h16l-4 6 4 6H24z" fill="${c}" stroke="#e0fac0" stroke-width="2" stroke-linejoin="round"/><g class="hk-bob" style="--i:${i*2}"><g transform="translate(0 4) scale(.62)">${tok(t)}</g></g></g>`]});
 return base+[...(showSeats?order.map((i,k)=>[OY+310+seats[i][1],items[k]]):[]),...pops,...owners].sort((a,b)=>a[0]-b[0]).map(q=>q[1]).join('');
}

export const boardViewBox=w=>w<=520?'200 35 720 720':w<=820?'10 30 1100 740':'0 0 1120 760';
