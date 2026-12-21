// Generates storyboard_ep01.html from the episode 1 script.
// Every [shot] line in the script = one panel; the lines after it = what is said.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'scripts', 'حلقة-01-نوم-الظالمين.md'), 'utf8');
// approved file if it exists, otherwise the draft (so drafts show up for review)
const pick = (dir, f) => { const a = path.join(root, dir, f); return fs.existsSync(a) ? a : path.join(root, dir, 'draft', f); };
const b64 = (f, dir = 'locations') => 'data:image/svg+xml;base64,' + fs.readFileSync(pick(dir, f)).toString('base64');
const BG = { living: b64('loc_living_room.svg'), kitchen: b64('loc_kitchen.svg'), fridge: b64('loc_fridge.svg'),
  bed_egg: b64('loc_bedroom_egg.svg'), bed_egg_n: b64('loc_bedroom_egg_night.svg'), bed_falafel: b64('loc_bedroom_falafel.svg'), bed_falafel_n: b64('loc_bedroom_falafel_night.svg') };
BG.sink = b64('loc_kitchen_sink.svg'); BG.sinkOpen = b64('loc_kitchen_sink_open.svg'); BG.fridgeOpen = b64('loc_kitchen_fridge_open.svg');
const SCN = { dollhouse: b64('scene_dollhouse.svg'), bubble: b64('scene_bubble_2014.svg'), brain: b64('scene_brain.svg'), brainDark: b64('scene_brain_dark.svg'),
  save: b64('scene_save_game.svg'), keys: b64('scene_keys_hand.svg'), eyes: b64('scene_eyes_dark.svg') };
const PROP = { board: b64('prop_whiteboard.svg', 'props'), foodFaces: b64('fridge_food_faces.svg', 'props'), bio: b64('prop_bio_clock.svg', 'props') };
const full = uri => `<image href="${uri}" width="640" height="360"/>`;

// ---------- parse ----------
const panels = []; let section = '', cur = null;
for (const raw of script.split('\n')) {
  const l = raw.trim();
  if (l.startsWith('## ')) { section = l.slice(3); continue; }
  if (!section || !l || l.startsWith('#') || l.startsWith('---') || l.startsWith('**')) continue;
  if (l.startsWith('[')) { cur = { section, shot: l.replace(/^\[|\]$/g, ''), lines: [] }; panels.push(cur); }
  else if (cur) cur.lines.push(l);
}


// ---------- real character art: crop cells from the approved pose sheets ----------
function loadSheet(name,file){
  let svg=fs.readFileSync(pick(path.join('characters',name),file||name+'_poses.svg'),'utf8');
  const xf=[...svg.matchAll(/<g transform="translate\((\d+),(\d+)\) scale\(([\d.]+)\)" filter="url\(#wob\)">/g)].map(m=>m.slice(1).map(Number));
  if(file) svg=svg.replace(/<g class="ctx">[\s\S]*?<\/g><!--\/ctx-->/g,'').replace(/<g class="o" stroke-width="1.8"><rect x="-58"[\s\S]*?<\/g>/g,'')
                 .replace(/<rect x="-150" y="-6" width="300" height="20" rx="8" fill="#C9B8E8" class="o"\/><path d="M-148,-6 Q-150,-40 -120,-38 Q-92,-36 -94,-6Z" fill="#FFFFFF" class="o"\/>/g,'');
  const vb=svg.match(/viewBox="0 0 (\d+) (\d+)"/); const W=+vb[1],H=+vb[2];
  const cells=[];
  const grp=svg.match(/<g fill="#F6DDB6">([\s\S]*?)<\/g>/);
  if(grp) for(const m of grp[1].matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/g)) cells.push(m.slice(1).map(Number));
  for(const m of svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)" rx="\d+" fill="#F6DDB6"\/>/g)) cells.push(m.slice(1).map(Number));
  const labels=[...svg.matchAll(/<text class="lbl"[^>]*>([^<]*)<\/text>/g)].map(m=>m[1]);
  svg=svg.replace(/<rect width="\d+" height="\d+" fill="#FBEBD0"\/>/,'').replace(/<g fill="#F6DDB6">[\s\S]*?<\/g>/,'')
         .replace(/<rect [^>]*fill="#F6DDB6"\/>/g,'').replace(/<text[^>]*>[^<]*<\/text>/g,'');
  return {W,H,cells,labels,xf,extra:!!file,uri:'data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64')};
}
const SHEET={}; for(const c of ['cactus','egg','falafel','ice','spray']){
  const list=[loadSheet(c)];
  for(const f of [c+'_poses_extra.svg',c+'_poses_props.svg',c+'_poses_ep01.svg']) if(fs.existsSync(pick(path.join('characters',c),f))) list.push(loadSheet(c,f));
  SHEET[c]=[]; for(const S of list) S.cells.forEach((cell,i)=>{const label=S.labels[i]||''; SHEET[c].push({S,cell,label,xf:S.xf[i],extra:S.extra,seat:S.extra&&/الكنبة|قاعد|بيدوب|بيقرا|بيقلب صفحة/.test(label)})});
}
const POSE_RULES=[
  [/البركة بتاعة التلج/,'بركة عالأرض'],[/بانبهار|سبوت لايت/,'مبهورة'],[/الشق|كراك/,'والشق بيطول'],[/عينيها حمرا|شبكة عنكبوت/,'عينيها حمرا'],
  [/نور موبايل|بتضغط "التالي"/,'ماسكة الموبايل'],[/بتدوّر على المفاتيح/,'بتدوّر عالمفاتيح'],[/ملح في كوباية الشاي/,'بتحط ملح بالشاي'],
  [/وبترشّ الشاي/,'بترشّ الشاي'],[/بتاكل مخلل/,'بتاكل مخلل'],[/طبق فول/,'بتاكل فول'],[/بتقفل الباب عليه بالرجل/,'بتسكّر الخزانة'],
  [/البخّاخ بيحاول يطلع/,'راسه طالع'],[/رشة ملح على طبق/,'ملح على طبق'],[/بتشد البطانية/,'وبتشد البطانية'],[/بيوشوش/,'بيوشوش'],
  [/بانبهار/,'الفرحة'],[/بيقرا كتاب/,'بيقرا كتاب'],[/بيقلب صفحة/,'بيقلب صفحة'],[/لابس نضارة|السبورة|سبورة/,'بيشرح بالنضارة'],
  [/قشرتها|فقاعة فوق راسها/,'نايمة وعينيها'],[/مابيدوبش|مش بيدوب/,'قاعد على الكنبة'],[/بيدوب/,'بيدوب'],[/بركة|وفيها عينين/,'صار بركة'],
  [/نايمة على ضهرها|عينيها مفتوحة/,'نايمة وعينيها'],[/نايم ومتغطّي|بيتقلّب|وهو نايم/,'نايم ومتغطّي'],
  [/قاعد على الكنبة|قاعد رايق/,'قاعد'],
  [/قاعدة|القعدة|الكنبة|نايمة على ضهرها/,'قاعدة'],[/بتشاور|بيشاور|بيشرح/,'أشّر'],[/بيطلع راسه|بيوشوش|بيتسلل/,'بيتسلّل'],
  [/بيفرك/,'شرير'],[/بيخبّط|بيحاول يطلع/,'مهزوم'],[/بيدوب|بركة|حزينة/,'زعلان'],
  [/بتدوّر|بتفتكر/,'متوترة'],[/بتشرب|بترشّ|وشها بيتلوّن/,'facepalm'],[/بتحط|بتعمل شاي/,'بتفكّر'],[/بتبص للكاميرا/,'شو دخلني']];
function pickPose(k,shot){ const P=SHEET[k];
  for(const [re,word] of POSE_RULES) if(re.test(shot)){const i=P.findIndex(p=>p.label.includes(word)); if(i>=0) return P[i];}
  return P[0]; }
// place an extra pose so that its seat line (local y -50) lands on seatY, at u px per sheet unit
function seatArt(p,cx,seatY,u,dim){ const [x,y,w,hh]=p.cell, ch=hh-55, [ox,oy,sc]=p.xf;
  const seatSheet=oy-50*sc, left=cx-(ox-x)*u, top=seatY-(seatSheet-y)*u;
  return '<svg x="'+left+'" y="'+top+'" width="'+w*u+'" height="'+ch*u+'" viewBox="'+x+' '+y+' '+w+' '+ch+'"'+(dim?' style="filter:brightness(.6) saturate(.8)"':'')+'><image href="'+p.S.uri+'" width="'+p.S.W+'" height="'+p.S.H+'"/></svg>'; }
function bedArt(p,dim){ const [x,y,w,hh]=p.cell, ch=hh-55, [ox,oy,sc]=p.xf, u=(800/3)/(300*sc);
  const left=966/3-(ox-x)*u, top=640/3-(oy-6*sc-y)*u;
  return '<svg x="'+left+'" y="'+top+'" width="'+w*u+'" height="'+ch*u+'" viewBox="'+x+' '+y+' '+w+' '+ch+'"'+(dim?' style="filter:brightness(.62) saturate(.8)"':'')+'><image href="'+p.S.uri+'" width="'+p.S.W+'" height="'+p.S.H+'"/></svg>'; }
const poseBy=(k,word)=>SHEET[k].find(p=>p.label.includes(word));
const DIM='filter:brightness(.6) saturate(.8)';
// place pose p so that its local point (0,yLocal) lands on (cx,yPanel), at u panel px per sheet px
function poseAt(p,cx,yLocal,yPanel,u,style){ const [x,y,w,hh]=p.cell, ch=hh-55, [ox,oy,sc]=p.xf;
  const left=cx-(ox-x)*u, top=yPanel-(oy+yLocal*sc-y)*u;
  return '<svg x="'+left+'" y="'+top+'" width="'+w*u+'" height="'+ch*u+'" viewBox="'+x+' '+y+' '+w+' '+ch+'"'+(style?' style="'+style+'"':'')+'><image href="'+p.S.uri+'" width="'+p.S.W+'" height="'+p.S.H+'"/></svg>'; }
function charArt(k,shot,cx,bottom,h,dim){
  const p=pickPose(k,shot), S=p.S;
  const [x,y,w,hh]=p.cell; const ch=hh-55; const sc=h/ch; const ww=w*sc;
  return '<svg x="'+(cx-ww/2)+'" y="'+(bottom-h)+'" width="'+ww+'" height="'+h+'" viewBox="'+x+' '+y+' '+w+' '+ch+'"'+(dim?' style="filter:brightness(.6) saturate(.8)"':'')+'><image href="'+S.uri+'" width="'+S.W+'" height="'+S.H+'"/></svg>';
}

// ---------- tiny character icons (origin = feet, ~110 tall) ----------
const INK = '#2A1810';
const ICON = {
  cactus: `<g><path d="M-22,-40 L22,-40 L17,0 L-17,0Z" fill="#D9703F" stroke="${INK}" stroke-width="2.5"/><rect x="-25" y="-46" width="50" height="9" rx="3" fill="#E58252" stroke="${INK}" stroke-width="2.5"/><path d="M-17,-46 C-21,-80 -12,-104 0,-105 C12,-104 21,-80 17,-46Z" fill="#6FB25C" stroke="${INK}" stroke-width="2.5"/><circle cx="8" cy="-104" r="6" fill="#FF7EA8" stroke="${INK}" stroke-width="2"/><circle cx="-7" cy="-26" r="3.5" fill="${INK}"/><circle cx="7" cy="-26" r="3.5" fill="${INK}"/><path d="M-5,-15 Q0,-11 5,-15" fill="none" stroke="${INK}" stroke-width="2"/></g>`,
  egg: `<g><ellipse cx="0" cy="-42" rx="30" ry="42" fill="#FFF8EC" stroke="${INK}" stroke-width="2.5"/><path d="M-6,-84 l4,10 l-6,6 l5,9" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="-9" cy="-46" r="4" fill="${INK}"/><circle cx="9" cy="-46" r="4" fill="${INK}"/><path d="M-6,-30 q6,-4 12,0" fill="none" stroke="${INK}" stroke-width="2"/></g>`,
  falafel: `<g><circle cx="0" cy="-34" r="34" fill="#A8692E" stroke="${INK}" stroke-width="2.5"/><g fill="#F3E2B3"><circle cx="-14" cy="-50" r="2.5"/><circle cx="12" cy="-56" r="2.5"/><circle cx="18" cy="-30" r="2.5"/><circle cx="-20" cy="-22" r="2.5"/></g><path d="M-14,-36 q5,3 10,0 M4,-36 q5,3 10,0" fill="none" stroke="${INK}" stroke-width="2.2"/><path d="M-6,-20 q6,4 12,0" fill="none" stroke="${INK}" stroke-width="2"/></g>`,
  ice: `<g><rect x="-30" y="-62" width="60" height="62" rx="12" fill="#BFE6F5" stroke="${INK}" stroke-width="2.5"/><path d="M-20,-52 l10,0" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="-9" cy="-32" r="4" fill="${INK}"/><circle cx="9" cy="-32" r="4" fill="${INK}"/><path d="M-5,-18 q5,-3 10,0" fill="none" stroke="${INK}" stroke-width="2"/></g>`,
  spray: `<g><rect x="-20" y="-80" width="40" height="80" rx="8" fill="#9AA3AD" stroke="${INK}" stroke-width="2.5"/><rect x="-11" y="-96" width="22" height="16" rx="3" fill="#D8342C" stroke="${INK}" stroke-width="2.5"/><path d="M-14,-58 l10,5 M14,-58 l-10,5" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="-7" cy="-48" r="3.5" fill="${INK}"/><circle cx="7" cy="-48" r="3.5" fill="${INK}"/><path d="M-9,-32 q9,8 18,0" fill="none" stroke="${INK}" stroke-width="2.2"/></g>`,
};
const NAMES = [['cactus', /صبّارة|صبارة/], ['egg', /البيضة/], ['falafel', /(?<!طبق )الفلافل/], ['ice', /التلج/], ['spray', /البخّاخ|البخاخ/]];

function clock(x, y, r, time) {
  let h = 12, m = 0; const t = time && time.match(/(\d+):(\d+)/); if (t) { h = +t[1]; m = +t[2]; }
  const am = m / 60 * 2 * Math.PI, ah = ((h % 12) + m / 60) / 12 * 2 * Math.PI;
  const p = (a, L) => `${x + Math.sin(a) * L},${y - Math.cos(a) * L}`;
  return `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#FFF3DC" stroke="${INK}" stroke-width="3"/><path d="M${x},${y} L${p(ah, r * .5)} M${x},${y} L${p(am, r * .78)}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>${time ? `<text x="${x}" y="${y + r + 24}" font-size="22" text-anchor="middle" fill="#fff" font-weight="700">${time}</text>` : ''}</g>`;
}
const alarm = (x, y, r, time) => `<g><path d="M${x - r * .7},${y + r * .8} l-${r * .35},${r * .45} M${x + r * .7},${y + r * .8} l${r * .35},${r * .45}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="${x - r * .75}" cy="${y - r * .85}" r="${r * .4}" fill="#D8342C" stroke="${INK}" stroke-width="2"/><circle cx="${x + r * .75}" cy="${y - r * .85}" r="${r * .4}" fill="#D8342C" stroke="${INK}" stroke-width="2"/>${clock(x, y, r, '')}${time ? `<text x="${x}" y="${y - r - 14}" font-size="16" text-anchor="middle" fill="#fff" font-weight="800" stroke="${INK}" stroke-width="3" paint-order="stroke">${time}</text>` : ''}</g>`;
const marker = (t, x, y, sz = 20, col = '#2E6FB8') => `<text x="${x}" y="${y}" font-size="${sz}" text-anchor="middle" fill="${col}" font-weight="700" font-family="Segoe Print, Comic Sans MS, Segoe UI, sans-serif">${t}</text>`;
function markerClock(x, y, r, time) { const t = time.match(/(\d+):(\d+)/); const h = +t[1], m = +t[2];
  const am = m / 60 * 2 * Math.PI, ah = ((h % 12) + m / 60) / 12 * 2 * Math.PI, P = (a, L) => `${x + Math.sin(a) * L},${y - Math.cos(a) * L}`;
  return `<g stroke="#D8342C" stroke-width="3.2" fill="none" stroke-linecap="round"><circle cx="${x}" cy="${y}" r="${r}"/><path d="M${x},${y} L${P(ah, r * .5)} M${x},${y} L${P(am, r * .8)}"/><path d="M${x},${y - r + 3} v6 M${x + r - 3},${y} h-6 M${x},${y + r - 3} v-6 M${x - r + 3},${y} h6" stroke-width="2.4"/></g>` + marker(time, x, y + r + 22, 18, '#D8342C'); }
const titleBanner = t => `<g><rect x="90" y="10" width="460" height="40" rx="12" fill="#FFF8EC" stroke="${INK}" stroke-width="3"/><text x="320" y="38" font-size="20" text-anchor="middle" font-weight="800" fill="${INK}">${t}</text></g>`;
const phone = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-14" y="-24" width="28" height="48" rx="5" fill="#222" stroke="${INK}" stroke-width="2"/><rect x="-11" y="-19" width="22" height="36" rx="2" fill="#BFE0FF"/></g>`;
const battery = (x, y, pct, col) => `<g transform="translate(${x},${y})"><rect x="-40" y="-70" width="80" height="140" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="-14" y="-82" width="28" height="12" rx="3" fill="${INK}"/><rect x="-32" y="${62 - 124 * pct / 100}" width="64" height="${124 * pct / 100}" rx="5" fill="${col}"/><text y="100" font-size="26" text-anchor="middle" font-weight="800" fill="${INK}">${pct}%</text></g>`;

let NIGHT = false, ROOM = 'egg';
const SEAT_Y = 196, SEAT_U = 0.5;
function drawPanel(p) {
  const s = p.shot;
  let bg = 'living', dark = /بالليل|الفجر|ضلمة|الضلمة|سودا|أسود/.test(s) || /الفجر|بالليل/.test(p.lines.join(' '));
  if (/أوضة البيضة/.test(s)) ROOM = 'egg'; if (/أوضة الفلافل/.test(s)) ROOM = 'falafel';
  if (/^أوضة|أوضة البيضة|أوضة الفلافل|من الباب|وهو نايم|بيتقلّب|فقاعة فوق راسها|قشرتها/.test(s)) bg = 'bedroom'; else if (/التلاجة|تلاجة/.test(s)) bg = 'fridge'; else if (/المطبخ|المجلى|الخزانة|الشاي|ملح/.test(s)) bg = 'kitchen';
  if (/المجلى|الخزانة/.test(s)) bg = /بتقفل|بيحاول يطلع/.test(s) ? 'sinkOpen' : 'sink';
  if (bg === 'fridge' && /4 الفجر|بتاكل مخلل/.test(s)) bg = 'fridgeOpen';
  if (/بالليل|الفجر|ضلمة|تلاتة|4 الفجر|سهران/.test(s + p.lines.join(' '))) NIGHT = true;
  if (/الصبح|عنوان:|لوحة/.test(s)) NIGHT = false;
  dark = dark || NIGHT; if (/الصبح/.test(s)) dark = false;
  let special = '';
  if (/شاشة سودا|قطع على أسود|أسود\./.test(s)) special = 'black';
  if (special === 'black' && /صبّارة/.test(s) && !/لوجو/.test(s)) special = ''; // phone light on her face in the dark
  if (/بطارية|البطارية/.test(s)) special = 'battery';
  if (/لوحة رسمية|عنوان:|لوجو/.test(s)) special = 'card';
  if (/مخ كرتوني|Save Game|شاشة لعبة|المخ بيرصّ/.test(s)) special = 'brain';
  if (/ساعة بيولوجية/.test(s)) special = 'bio';
  if (/ساعة الحيط/.test(s) && !/صبّارة نفس/.test(s)) special = special || 'clock';
  if (/زوم على إيد البيضة/.test(s)) special = 'keys';
  if (/عينيها بس اللي باينة/.test(s)) special = 'eyes';
  if (/سقف الشقة/.test(s)) special = 'house';
  // "عنوان: ... . <scene>" -> draw the scene with the title as a banner
  let banner = '';
  if (special === 'card' && NAMES.some(([, re]) => re.test(s.split('.').slice(1).join('.')))) { banner = (s.match(/عنوان:?\s*([^.\]]+)/) || [, ''])[1].trim(); special = ''; }

  let g = '';
  if (special === 'black') g += `<rect width="640" height="360" fill="#000"/>`;
  else if (special === 'card') {
    const txt = (s.match(/عنوان:?\s*([^.\]]+)/) || s.match(/(صبّارة \| 01[^\]]*)/) || [, 'لوحة'])[1];
    g += `<rect width="640" height="360" fill="#FBEBD0"/><rect x="40" y="40" width="560" height="280" rx="20" fill="#F6DDB6" stroke="${INK}" stroke-width="4"/><text x="320" y="190" font-size="30" text-anchor="middle" font-weight="800" fill="${INK}">${txt.trim().slice(0, 40)}</text>`;
  } else if (special === 'battery') {
    g += `<rect width="640" height="360" fill="#FBEBD0"/><line x1="320" y1="0" x2="320" y2="360" stroke="${INK}" stroke-width="4"/>` + battery(160, 170, 100, '#6FB25C') + charArt('cactus','',470,300,200,false) + battery(560, 150, 3, '#D8342C').replace('scale', 'scale');
  } else if (special === 'brain') {
    g += full(/Save Game|شاشة لعبة/.test(s) ? SCN.save : /النور بيقطع/.test(s) ? SCN.brainDark : SCN.brain);
  } else if (special === 'keys') { g += full(SCN.keys);
  } else if (special === 'eyes') { g += full(SCN.eyes);
  } else if (special === 'bio') {
    const c = SHEET.cactus[0], u = 0.6, ty = 340 - 108 * c.xf[2] * u;
    g += `<image href="${BG.living}" width="640" height="360" preserveAspectRatio="xMidYMid slice" style="filter:brightness(.45) saturate(.7)"/>` + poseAt(c, 320, 0, 340, u, '') + `<circle cx="320" cy="${ty}" r="52" fill="#FFF3B0" opacity=".35"/><image href="${PROP.bio}" x="280" y="${ty - 40}" width="80" height="80"/>`;
  } else if (special === 'clock') {
    g += `<image href="${BG.living}" width="640" height="360" preserveAspectRatio="xMidYMid slice" style="filter:brightness(.45) saturate(.7)"/>` + clock(320, 170, 110, (s.match(/\d+:\d+/) || [''])[0]);
  } else if (special === 'house') {
    g += full(SCN.dollhouse);
  } else {
    if (bg === 'bedroom') g += `<image href="${BG['bed_' + ROOM + (dark ? '_n' : '')]}" width="640" height="360"/>`;
    else if (bg === 'fridge' && /^جوا التلاجة/.test(s)) g += `<svg width="640" height="360" viewBox="480 190 1200 675"><image href="${BG.fridge}" width="1920" height="1080"/><image href="${PROP.foodFaces}" width="1920" height="1080"/></svg>`;
    else g += `<image href="${BG[bg]}" width="640" height="360" preserveAspectRatio="xMidYMid slice" ${dark && bg !== 'fridgeOpen' ? 'style="filter:brightness(.42) saturate(.65) hue-rotate(10deg)"' : ''}/>`;
    if (bg === 'fridge' && !/^جوا التلاجة/.test(s) && /الجبنة|المخلل|طبق الفلافل/.test(s)) g += `<image href="${PROP.foodFaces}" width="640" height="360"${dark ? ' style="filter:brightness(.42) saturate(.65)"' : ''}/>`;
  }

  // characters
  if (!['black', 'card', 'brain', 'clock', 'house', 'keys', 'eyes', 'bio'].includes(special)) {
    const who = NAMES.filter(([, re]) => re.test(s)).map(([k]) => k);
    if (special === 'battery' || /^جوا التلاجة/.test(s)) who.length = 0;
    if (bg === 'bedroom' && !who.length) who.push(ROOM); // the room's owner is in the shot even if not named
    if (/بيوشوش/.test(s) && !who.includes('cactus')) who.unshift('cactus'); // he whispers in HER ear
    if (bg === 'sink') who.length = 0; // the spray is locked inside the cabinet
    // whiteboard lesson
    const lesson = who.includes('falafel') && /سبورة|السبورة/.test(s);
    if (lesson) {
      // lesson corner: closer camera on the window side of the living room
      g += `<svg width="640" height="360" viewBox="900 300 1020 574"><image href="${BG.living}" width="1920" height="1080"/></svg>`;
      g += `<image href="${PROP.board}" x="200" y="56" width="240" height="280"/>`;
      const tm = s.match(/\d+:\d+/);
      if (tm) g += markerClock(330, 128, 42, tm[0]); else g += marker('نفس الميعاد', 330, 118, 26) + marker('كل يوم', 330, 154, 26) + marker('✓', 330, 196, 32, '#3E8E4E');
    }
    // the bed's sleeper is always there in the "from the door" shot
    if (bg === 'bedroom' && /من الباب/.test(s) && !who.includes('falafel')) g += bedArt(poseBy('falafel', 'نايم ومتغطّي'), dark);
    const zoom = /زوم|عينيها بس/.test(s);
    const sc = zoom ? 2.1 : who.length > 2 ? 1.1 : 1.35;
    const seated = bg === 'living' && !zoom && /قاعد|قاعدة|القعدة|على الكنبة|نايم|بتاكل|بيتفرّج/.test(s);
    who.forEach((k, i) => {
      const p = pickPose(k, s), st = dark ? DIM : '';
      if (/البطانية/.test(p.label)) { g += poseAt(p, 128, -50, SEAT_Y + 10, 0.75, st); return; }
      if (k === 'cactus' && /بيوشوش/.test(s)) { g += '<clipPath id="cbk"><rect width="640" height="161"/></clipPath><g clip-path="url(#cbk)">' + poseAt(poseBy('spray', 'بيوشوش'), 188, -108, 157, 0.5, st) + '</g>' + seatArt(poseBy('cactus', 'ماسكة الموبايل'), 137, SEAT_Y, SEAT_U, dark); return; }
      if (/بيوشوش/.test(p.label)) return; // drawn with the cactus, behind the couch back
      if (bg === 'sinkOpen') { g += k === 'cactus' ? poseAt(p, 190, 0, 313, 0.54, '') : poseAt(p, 310, 0, 368, 0.5, ''); return; }
      if (bg === 'fridgeOpen') { g += poseAt(p, 200, 0, 300, 0.52, ''); return; }
      if (p.extra && /^نايم/.test(p.label)) { g += bg === 'bedroom' ? bedArt(p, dark) : charArt(k, s, 320, 335, 380, dark); return; }
      if (bg === 'bedroom' && /من الباب/.test(s)) { const D = [[548, 282, 150], [590, 280, 132], [612, 286, 54]][i] || [560, 282, 140]; g += charArt(k, s, D[0], D[1], /عالأرض/.test(p.label) ? 120 : /بركة/.test(p.label) ? 50 : D[2], dark); return; }
      if (lesson && k === 'falafel') { g += charArt(k, s, 140, 345, 262, dark); return; }
      if (p.seat && bg === 'living' && !zoom && i === 0) { g += seatArt(p, 137, SEAT_Y, SEAT_U, dark); return; }
      if (seated && i === 0 && k === 'cactus') { g += charArt(k, 'قاعدة', 137, 232, 218, dark); return; }
      if (p.extra && /بركة/.test(p.label)) { const x = 110 + i * (420 / Math.max(1, who.length - 1)); g += charArt(k, s, x, 360, 150, dark); return; }
      const x = who.length === 1 ? 300 : 110 + i * (420 / Math.max(1, who.length - 1));
      const h = zoom ? 330 : who.length > 2 ? 190 : 230;
      g += charArt(k, s, seated ? x + 140 : x, zoom ? 400 : 350, h, dark);
    });
    if (/موبايل/.test(s) && !special && bg !== 'sinkOpen' && !who.some(k => /موبايل/.test(pickPose(k, s).label))) g += phone(who.length ? 400 : 320, 230, zoom ? 1.8 : 1.1);
    const scene = banner ? s.split('.').slice(1).join('.') : s;
    if (/ساعة/.test(scene.replace('صوت ساعة', '')) && !special && !lesson && bg !== 'fridgeOpen') g += bg === 'bedroom' ? alarm(128, 210, 13, (s.match(/\d+:\d+/) || [''])[0]) : clock(560, 70, 40, (s.match(/\d+:\d+/) || [''])[0]);
    if (banner) g += titleBanner(banner);
    if (dark && /موبايل/.test(s)) g += who[0] === 'cactus' && pickPose('cactus', s).seat ? `<circle cx="137" cy="150" r="62" fill="#9CC8FF" opacity=".2"/>` : `<circle cx="330" cy="220" r="120" fill="#9CC8FF" opacity=".18"/>`;
    if (/فقاعة فوق راسها/.test(s)) g += full(SCN.bubble) + poseAt(poseBy('egg', 'بتلوّح'), 382, 0, 172, 0.29, 'filter:sepia(.75)');
    if (/قمر/.test(s)) g += `<g><circle cx="490" cy="83" r="22" fill="#FFF3C4" opacity=".35"/><circle cx="490" cy="83" r="15" fill="#FFF3C4"/><circle cx="497" cy="78" r="13" fill="#3A3F66"/></g>`;
    if (bg === 'sink' && /بيخبّط/.test(s)) g += `<g font-weight="900" fill="#FFD23F" stroke="${INK}" stroke-width="3" paint-order="stroke"><text x="250" y="200" font-size="30" transform="rotate(-12 250 200)">&#x202B;دق!&#x202C;</text><text x="300" y="250" font-size="26" transform="rotate(10 300 250)">&#x202B;دق!&#x202C;</text></g><path d="M208,215 l-10,-4 M206,240 l-12,0 M208,265 l-10,4 M325,220 l10,-4 M327,250 l12,0" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Tahoma, sans-serif">${g}</svg>`;
}

// ---------- page ----------
const secs = [...new Set(panels.map(p => p.section))];
let n = 0, totalSec = 0;
const body = secs.map(sec => {
  const cards = panels.filter(p => p.section === sec).map(p => {
    n++;
    const words = p.lines.join(' ').split(/\s+/).filter(Boolean).length;
    const dur = Math.max(2, Math.round(words * 60 / 150 + 1)); totalSec += dur;
    const cam = /زوم/.test(p.shot) ? 'زوم' : /قطع/.test(p.shot) ? 'قطع' : /بتتقسم|نصين/.test(p.shot) ? 'شاشة مقسومة' : 'لقطة';
    const lines = p.lines.map(l => {
      const m = l.match(/^([^:]{2,30})(\s*\([^)]*\))?:\s*(.*)$/);
      return m && /البخّاخ|الفلافل/.test(m[1]) ? `<p class="who">${m[1]}${m[2] || ''}:</p><p>${m[3]}</p>` : `<p>${l}</p>`;
    }).join('') || '<p class="mute">(بدون كلام)</p>';
    return `<div class="card"><div class="frame">${drawPanel(p)}<span class="num">${n}</span><span class="cam">${cam} · ~${dur}ث</span></div><div class="shot">${p.shot}</div><div class="vo">${lines}</div></div>`;
  }).join('');
  return `<h2>${sec}</h2><div class="grid">${cards}</div>`;
}).join('');

const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>صبّارة | 01 | نوم الظالمين: ستوري بورد</title>
<style>
body{margin:0;background:#F4E6CC;color:#2A1810;font-family:"Segoe UI",Tahoma,sans-serif}
header{padding:28px 32px 8px}h1{margin:0;font-size:30px}header p{margin:6px 0 0;color:#6b4a36}
h2{margin:30px 32px 12px;font-size:22px;border-bottom:3px solid #2A1810;padding-bottom:6px;display:inline-block}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:18px;padding:0 32px}
.card{background:#FFF8EC;border:2.5px solid #2A1810;border-radius:14px;overflow:hidden;box-shadow:4px 4px 0 #2A1810}
.frame{position:relative;aspect-ratio:16/9;background:#000;border-bottom:2.5px solid #2A1810}.frame svg{width:100%;height:100%;display:block}
.num{position:absolute;top:8px;right:8px;background:#6FB25C;border:2px solid #2A1810;border-radius:20px;padding:1px 11px;font-weight:800}
.cam{position:absolute;bottom:8px;left:8px;background:#2A1810cc;color:#fff;border-radius:8px;padding:2px 9px;font-size:13px}
.shot{padding:10px 12px 4px;font-size:13.5px;color:#6b4a36;line-height:1.5}
.vo{padding:2px 12px 12px;font-size:15.5px;line-height:1.55}.vo p{margin:3px 0}.vo .who{color:#B8322A;font-weight:800;margin-top:6px}.mute{color:#a08a78}
footer{padding:30px;color:#6b4a36}
</style></head><body>
<header><h1>صبّارة | 01 | نوم الظالمين: ستوري بورد</h1><p>${panels.length} لقطة · المدة التقريبية ~${Math.round(totalSec / 60 * 10) / 10} دقيقة · مولّد تلقائيًا من السكربت</p></header>
${body}
<footer>الرسومات هون تخطيط سريع (مواقع الشخصيات والكاميرا)، الرسم النهائي بيكون بستايل الشخصيات المعتمد.</footer>
</body></html>`;
fs.writeFileSync(path.join(__dirname, 'storyboard_ep01.html'), html);
console.log('panels', panels.length, 'approx sec', totalSec);
