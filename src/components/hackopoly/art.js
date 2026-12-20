// Drawings from the Hackopoly mockups (lobby.html / index.html), unchanged.
// Everything here returns SVG markup strings; user text always goes through esc().

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt() + ';');

// ---------- tokens: the players as rubber-hose sticker characters ----------
// Cyber security things with legs: thick black outlines, cream bodies, one accent colour ('currentColor',
// the token's own colour) with a halftone dot texture, sleepy side-eyes, gloves and big sneakers,
// all inside a cream sticker border. Drawn standing on (0,0); the keys stay the same as the backend's.
const STICKERS=(()=>{
const K = '#111', CR = '#fbf4e2';
const ol = `stroke="${K}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`;
const C = (d) => `<path d="${d}" fill="${CR}" ${ol}/>`;                       // cream shape
const A = (d) => `<path d="${d}" fill="currentColor"/><path d="${d}" fill="url(#hk-dots)"/><path d="${d}" fill="none" ${ol}/>`; // accent + halftone
const L = (d, w = 3.2) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tube = (d, w, f = CR) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 6.4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// sleepy side-eye: white eyes, heavy lids in the body colour, pupils looking right, "=" brows
const eye = (x, y, lid) => `<ellipse cx="${x}" cy="${y}" rx="6.4" ry="8" fill="#fff"/><circle cx="${x + 2.6}" cy="${y + 2.6}" r="3.3" fill="${K}"/>`
  + `<path d="M${x - 6.4} ${y - 1}A6.4 8 0 0 1 ${x + 6.4} ${y - 1}Z" fill="${lid}"/><path d="M${x - 6.4} ${y - 1}H${x + 6.4}" ${ol} fill="none"/><ellipse cx="${x}" cy="${y}" rx="6.4" ry="8" fill="none" ${ol}/>`;
const eyes = (x, y, lid = CR) => eye(x - 6.2, y, lid) + eye(x + 6.2, y, lid) + L(`M${x - 11} ${y - 13}h7M${x - 11} ${y - 16.5}h7M${x + 4} ${y - 13}h7M${x + 4} ${y - 16.5}h7`, 2);

// rubber-hose legs in a walking step, big sneakers with a coloured stripe
const shoe = (x, y, back = false) => back
  ? C(`M${x + 6} ${y}v-6q0-7-8-7q-9 0-13 8q-2 5 2 5z`) + `<path d="M${x - 13} ${y - 4}h19" stroke="currentColor" stroke-width="3"/>` + L(`M${x - 14} ${y - 3}h20`, 2.4)
  : C(`M${x - 6} ${y}v-6q0-7 8-7q9 0 13 8q2 5-2 5z`) + `<path d="M${x - 6} ${y - 4}h19" stroke="currentColor" stroke-width="3"/>` + L(`M${x - 6} ${y - 3}h20`, 2.4);
const legs = (x, hy) => tube(`M${x - 7} ${hy}q-2 12-10 ${-hy - 14}`, 5) + tube(`M${x + 7} ${hy}q10 6 8 ${-hy - 14}`, 5)
  + shoe(x - 13, 0, true) + shoe(x + 12, 0);

// an arm ending in a round glove; pose 'wave' | 'down' | 'peace' | 'point'
const glove = (x, y) => `<circle cx="${x}" cy="${y}" r="6.5" fill="#fff" ${ol}/>` + L(`M${x - 2} ${y - 3}v4M${x + 2} ${y - 3}v4`, 1.6);
const arm = (x, y, dx, dy, pose = 'down') => {
  const ex = x + dx, ey = y + dy;
  let hand = glove(ex, ey);
  if (pose === 'peace') hand = `<path d="M${ex - 3} ${ey - 4}l-3-11M${ex + 2} ${ey - 4}l4-11" stroke="${K}" stroke-width="8.6" stroke-linecap="round"/><path d="M${ex - 3} ${ey - 4}l-3-11M${ex + 2} ${ey - 4}l4-11" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>` + glove(ex, ey);
  if (pose === 'point') hand = `<path d="M${ex} ${ey}l12-2" stroke="${K}" stroke-width="8.6" stroke-linecap="round"/><path d="M${ex} ${ey}l12-2" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>` + glove(ex, ey);
  return tube(`M${x} ${y}q${dx * .2} ${dy * .8} ${dx} ${dy}`, 3.6) + hand;
};

const CHARS = {
  // Lockjaw: a padlock, keyhole for a mouth
  lock: ['Lockjaw', '#ff3b57', () => legs(0, -30) + arm(-24, -50, -12, 14) + arm(24, -52, 12, -18, 'peace')
    + tube('M-13-72v-14a13 13 0 0 1 26 0v14', 7)
    + A('M-16-76h32q8 0 8 8v32q0 8-8 8h-32q-8 0-8-8v-32q0-8 8-8z')
    + eyes(0, -58, 'currentColor')
    + `<path d="M0-46a4.5 4.5 0 0 1 3 8l2 7h-10l2-7a4.5 4.5 0 0 1 3-8z" fill="${K}"/>`],
  // Trojan Tom: the Trojan horse, on its own two feet
  horse: ['Trojan Tom', '#f08a1c', () => legs(-2, -32) + arm(-12, -52, -16, 10) + arm(8, -50, 16, 6, 'point')
    + C('M-2-104l2-14 8 11z') + C('M8-104l6-12 5 13z')
    + C('M-16-30q-8-34 2-66q5-14 18-13q9 1 12 9l14 18q5 7-2 11l-7 3q-5 2-9-1l-5-4q-4 16 2 43z')
    + A('M-12-58q-4-24 4-38q4-8 10-7q-10 18-6 44z')
    + eyes(10, -86) + `<circle cx="27" cy="-73" r="2" fill="${K}"/>` + L('M14-64q6 3 10 0', 2.6)],
  // Wiggles: a striped worm standing tall
  worm: ['Wiggles', '#9b6cff', () => legs(2, -30) + arm(-10, -48, -16, 10, 'peace') + arm(12, -50, 14, 12)
    + tube('M2-32q-12-26 0-50q10-18 0-34', 24)
    + [-46, -64, -84].map((y, i) => `<path d="M${i === 1 ? -8 : -10} ${y}q11 5 24 -1" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')
    + eyes(2, -112) + L('M-2-100q5 4 10 0', 2.4)],
  // Phishy: a fish with a hook in its lip
  hook: ['Phishy', '#3d9be0', () => legs(0, -40) + arm(-6, -52, -14, 12, 'down')
    + L('M34-118V-70', 2) + tube('M34-72v6a6 6 0 0 1-12 0v-3', 2.6, '#c9d3d8')
    + A('M-24-80l-16-12 4 14-4 14 16-10z') + A('M-6-84l6-14 12 11z')
    + A('M-26-64q10-26 34-22q22 4 24 22q-2 18-24 22q-26 2-34-22z') + A('M0-58q8 8 0 14q-8-6 0-14z')
    + eyes(14, -70, 'currentColor') + L('M30-58q-4 3-8 1', 2.4)],
  // Stix: a USB stick
  usb: ['Stix', '#ffc53d', () => legs(0, -30) + arm(-18, -54, -14, 14) + arm(18, -56, 14, -16, 'peace')
    + C('M-11-108h22v20h-22z') + `<path d="M-6-102h4v5h-4zM2-102h4v5h-4z" fill="${K}"/>`
    + C('M-12-90h24q6 0 6 6v50q0 6-6 6h-24q-6 0-6-6v-50q0-6 6-6z')
    + A('M-18-46h36v12q0 6-6 6h-24q-6 0-6-6z')
    + eyes(0, -70) + L('M-4-56q4 4 8 0', 2.4)],
  // Wi-Fido: a router whose antennas are rabbit ears
  router: ['Wi-Fido', '#5fbf3a', () => legs(0, -30) + arm(-30, -46, -12, 14) + arm(30, -48, 14, -14, 'point')
    + tube('M-20-62q-5-18-7-38', 6) + tube('M20-62q5-18 7-38', 6)
    + L('M-6-76q6-5 12 0M-11-83q11-9 22 0', 2.4)
    + A('M-30-64h60q6 0 6 6v22q0 6-6 6h-60q-6 0-6-6v-22q0-6 6-6z')
    + eyes(-2, -45, 'currentColor') + `<g fill="${K}"><circle cx="18" cy="-38" r="2"/><circle cx="25" cy="-38" r="2"/></g>`],
  // Skeleton Key: a key, face on its bow
  key: ['Skeleton Key', '#d9b27c', () => legs(0, -30) + arm(-6, -50, -16, 12) + arm(6, -52, 16, 10, 'down')
    + C('M-6-66h12v36h-12z') + A('M6-52h10v8h-10zM6-40h7v8h-7z')
    + `<circle cy="-90" r="25" fill="${CR}" ${ol}/>` + `<circle cy="-108" r="3.6" fill="#0a0f0c" ${ol}/>`
    + eyes(0, -88) + L('M-4-75q4 3 8 0', 2.4)],
  // Botley: a robot with a glowing chest light
  bot: ['Botley', '#b8c4cc', () => legs(0, -30) + arm(-18, -46, -14, 12, 'peace') + arm(18, -46, 14, 12)
    + tube('M0-104v-12', 3.6) + `<circle cy="-120" r="6" fill="currentColor" ${ol}/>`
    + A('M-18-56h36v26h-36z') + `<circle cy="-43" r="5" fill="#fff" ${ol}/>`
    + C('M-16-106h32q12 0 12 12v28q0 12-12 12h-32q-12 0-12-12v-28q0-12 12-12z')
    + C('M-33-86h5v12h-5zM28-86h5v12h-5z')
    + eyes(0, -84) + L('M-8-66h16M-4-69v6M0-69v6M4-69v6', 2)],
};
  return CHARS;
})();
const STICKER_DEFS=`<defs><pattern id="hk-dots" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="2.25" cy="2.25" r="1.05" fill="#000" opacity=".28"/></pattern><filter id="hk-stk" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="#fbf4e2"/><feComposite in2="d" operator="in" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
// [name, colour, markup] for each token, scaled to fit the -50 -106 100 110 icon box
export const T=Object.fromEntries(Object.entries(STICKERS).map(([k,[name,colour,draw]])=>
  [k,[name,colour,`${STICKER_DEFS}<g transform="scale(.74)" filter="url(#hk-stk)">${draw()}</g>`]]));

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
// every few seconds the eyes blink (hackopoly.css);
// each mask gets its own --hk-wait so the bandits on one page don't all blink together
let maskCount=0;
const MASK=(x,y,w,a=0,one=false)=>{const h=w/2,e=w*.22,wait=-((maskCount++*2.3)%7).toFixed(1);
 const eye=ex=>`<g transform="translate(${ex} 0) scale(1.3) translate(${-ex} 0)"><g class="hk-blink"><path d="M${ex-5.5} 0Q${ex} -5 ${ex+5.5} 0Q${ex} 3.6 ${ex-5.5} 0Z" fill="#fff"/><circle cx="${ex+.6}" cy="-.3" r="2.3" fill="${CR}"/><circle cx="${ex+.9}" cy="-.4" r="1.05" fill="${CK}"/><path d="M${ex-6} -1.6Q${ex} -6 ${ex+6} -2.4" fill="none" stroke="${CK}" stroke-width="1.6"/></g></g>`;
 return `<g transform="translate(${x} ${y}) rotate(${a})" filter="url(#hk-grain)"><g class="hk-mask" style="--hk-wait:${wait}s">${one?`<path d="M${1-h}-2 ${-h-11}-10 ${-h-9}-1ZM${1-h} 2 ${-h-12} 8 ${-h-5} 12Z" fill="${CK}"/>`:`<path d="M${h-1}-2 ${h+11}-10 ${h+9}-1ZM${h-1} 2 ${h+12} 8 ${h+5} 12Z" fill="${CK}"/>`}<path d="M${-h}-6.5Q0-9 ${h}-7V7Q0 9 ${-h} 6.5Z" fill="${CK}"/>${one?eye(w*.14):eye(-e)+eye(e)}</g></g>`};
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
