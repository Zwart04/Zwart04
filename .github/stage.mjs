import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { illustration, mapLabels, region } from './illustrations.mjs';
import { lettering } from './pixel.mjs';
import { landmark } from './landmarks.mjs';
import { motif } from './motifs.mjs';

// Only ship today's actors. Hidden groups must not start hundreds of unused animations.
const source = readFileSync(new URL('./banner.svg', import.meta.url), 'utf8');
const acts = new Map(Array.from(source.matchAll(/<g class="act (\w+)[^"]*"><title>([^<]+)<\/title>[\s\S]*?\n<\/g>/g),
  ([svg, name, title]) => [name, { svg, title }]));
const template = source.replace(/<defs id="activities">[\s\S]*?<\/defs>\n<\/svg>/, '</svg>');
const swimming = '<g class="ocean-swim" transform="translate(0 490)"><g class="dive"><g class="diver"><use xlink:href="#swimmer" transform="scale(.67)"/><path fill="#99edff" opacity=".84" d="M51-9h7v5h-7zm20 9h10v4H71zm14-14h5v5h-5z"/></g></g></g>';
const xml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// Keep bodies and props together. Only positions within a habitat rotate.
const sprites = {
  pilot: [42,39,76,'read'], builder: [48,32,87,'salute-beat'], kitten: [38,28,76,'stretch'],
  bot: [32,32,64,'survey'], rider: [37,36,72,''], yeti: [45,64,124,'greet'],
  prism: [0,0,84,'twinkle'], sound: [51,0,103,'bass'],
};

// Skyline, foreground, sky colour and highlights. No parade or games for remembrance days.
const directions = {
  islands: ['flightdeck balloon airship cablecar', 'ship reef parade express', '#15516b', '#ffbc79'],
  diplomacy: ['flightdeck airship', 'ship express', '#214572', '#ffc787'],
  health: ['clouds', 'clinic', '#235362', '#ff93a3'],
  nature: ['balloon', 'grove', '#17544f', '#bbdf85'],
  education: ['clouds', 'library', '#354369', '#ffd681'],
  science: ['airship', 'orbiting', '#313661', '#8ae9ff'],
  sea: ['clouds', 'ship reef', '#145578', '#79e5db'],
  air: ['flightdeck', 'runway', '#285574', '#f8b577'],
  press: ['clouds', 'news', '#334866', '#ffb681'],
  heritage: ['draw', 'craft', '#562f44', '#f6bf70'],
  music: ['keys', 'stage', '#44295b', '#ff8dcd'],
  sport: ['tennis', 'race', '#1e5260', '#ccf171'],
  faith: ['clouds', 'vigil', '#253457', '#ffdc9e'],
  crescent: ['moonrise', 'prayer', '#104855', '#ffdb85'],
  christmas: ['winterSky', 'gifts', '#143458', '#f29188'],
  lantern: ['lanterns', 'parade', '#62243d', '#ffd170'],
  independence: ['saluteSky', 'march', '#592a40', '#ff9484'],
  memorial: ['clouds', 'vigil', '#223449', '#d6b185'],
  civic: ['clouds', 'city', '#283f60', '#efc588'],
  justice: ['clouds', 'library', '#254154', '#edce92'],
  labor: ['cablecar', 'city', '#35485d', '#ffbb68'],
  birthday: ['balloon', 'stage', '#493052', '#ffa5a3'],
  family: ['balloon', 'picnic', '#523452', '#ffb89b'],
  earth: ['clouds', 'grove', '#134e59', '#8ad9ac'],
  stars: ['airship', 'orbiting', '#302951', '#a5a9ff'],
  food: ['clouds', 'picnic', '#375846', '#ffd17c'],
  travel: ['rail', 'express', '#2d4663', '#ffc370'],
  quiet: ['clouds', 'vigil', '#18283b', '#ac9a85'],
};

const scenic = {
  clouds: '<g class="float" transform="translate(0 45)"><use xlink:href="#bird"/><use xlink:href="#bird" x="40" y="13"/><use xlink:href="#bird" x="76" y="-4"/></g>',
  moonrise: '<use class="sway" xlink:href="#lantern" x="186" y="-34"/><use class="sway" xlink:href="#lantern" x="1030" y="-26"/>',
  saluteSky: '<g transform="translate(0 -14) scale(1 .65)"><g class="float"><path stroke="#fc4756" stroke-width="5" d="M-121 39h120"/><path stroke="white" stroke-width="5" d="M-121 44h120"/><path fill="#a9bcdb" d="M0 37h22L8 19h12l28 18h28l12 5-12 6H48L20 66H8l14-18H0Z"/></g></g>',
  march: '<path fill="#cf495a" d="M0 398h1400v6H0z"/><path fill="#fff0dc" d="M0 404h1400v6H0z"/><g transform="translate(658 393) scale(.81)"><path stroke="#ffd68a" stroke-width="5" d="M0 0v-90"/><g class="spring"><path fill="url(#flag)" d="M2-92h31v5h40v-5h23v54H73v5H33v-5H2Z"/></g></g>',
  gifts: '<path fill="#9bbdd9" d="M0 394h144v-6h156v6h396v-9h216v9h326v-6h162v32H0Z"/><g transform="translate(656 349)"><g class="gift-drop"><path fill="#e76262" d="M0 0h56v44H0z"/><path fill="#ffd675" d="M22 0h12v44H22zM-4 0h64v9H-4zM10-12h12v12H10zm24 0h12v12H34z"/></g></g>',
  winterSky: '<rect class="flurries" width="1400" y="-146" height="566" fill="url(#flakes)"/>',
  lanterns: [159, 544, 927, 1045].map((x,i) => `<g transform="translate(${x} 55)"><g class="lucky-kite" style="animation-delay:-${i*3.5}s"><path fill="#e74b40" d="M-15-15h30v4h6v28h-6v4h-30v-4h-6v-28h6z"/><path fill="#ffce70" d="M-13-20h26v5h-26zm0 41h26v5h-26zM-3-15h6v36h-6zM-3 26h6v10h-6z"/></g></g>`).join(''),
  grove: '<path fill="#154844" d="M0 378Q380 315 729 378T1400 353v67H0Z"/>' + [42, 92, 342, 640, 726, 1067, 1302, 1346].map((x,i) => `<use xlink:href="#fir" transform="translate(${x} 390) scale(${1+i%3*.3})"/>`).join(''),
  library: '<path fill="#9d6550" d="M0 394h1400v26H0z"/><path fill="#e6b783" d="M0 394h1400v6H0z"/><g transform="translate(650 330) scale(.72)"><path fill="#da8074" d="M0 90V18h25v72z"/><path fill="#7dc6bd" d="M29 90V0h27v90z"/><path fill="#ffc97a" d="M80 90L58 14l23-6 26 75z"/></g>',
  news: '<g transform="translate(640 315)"><use xlink:href="#pilot"/><path fill="#7896b5" d="M0 63h168v24H0z"/><path fill="#ec7c6e" d="M97 39h63v24H97z"/><circle class="heartbeat" cx="110" cy="51" r="6" fill="#fff"/></g>',
  clinic: '<g class="runner" transform="translate(0 322)"><path fill="#e5f3ed" d="M-91 0H37v19h32l24 31v22H-91Z"/><path fill="#ef6859" d="M-48 6h14v15h15v14h-15v15h-14V35h-15V21h15zM-91 55H93v7H-91Z"/><path fill="#2c5274" d="M43 25h22l16 21H43Z"/><circle cx="-52" cy="72" r="15" fill="#07152a"/><circle cx="60" cy="72" r="15" fill="#07152a"/></g>',
  runway: '<path stroke="#6285a3" stroke-width="9" stroke-dasharray="86 21" d="M0 400h1400"/>',
  craft: '<path fill="url(#kawung)" d="M0 385h1400v35H0z"/>',
  city: '<path fill="#112038" d="M0 399v-40h130v-29h80v38h92v-13h98v-44h50v54h116v-23h122v-30h76v48h74v-20h103v-23h82v32h135v-20h66v27h176v64H0Z"/><path stroke="#f0c582" stroke-width="7" stroke-dasharray="9 18" d="M0 376h1400M0 393h1400"/>',
  picnic: '<path fill="#23554c" d="M0 373Q405 343 728 369T1400 364v56H0Z"/><path fill="#cd796c" d="M525 380h350l40 25H480Z"/><path stroke="#ffe6ac" stroke-dasharray="14 12" stroke-width="6" d="M523 393h349"/>',
  vigil: '<path stroke="#bfb499" stroke-width="2" opacity=".42" d="M0 391h1400"/>',
  prayer: '<path fill="#0a2735" d="M0 420v-66h203v-30h12v-35h8v35h12v30h311v-21h30v-31h9v31h31v21h25q0-29 59-59 59 30 59 59h25v-21h31v-31h9v31h30v21h312v-30h12v-35h8v35h12v30h202v66Z"/><g class="eid"><use xlink:href="#ketupat" x="641" y="342"/><use xlink:href="#ketupat" x="759" y="342"/></g>',
};

function coast() {
  return `<g id="landscape">
    <path fill="#16364b" d="M0 348V276h20v-12h16v-16h20v-16h20v-16h28v8h24v-12h20v-12h28v16h12v16h20v16h16v16h28v20h36v16h52v20h108v-12h36v16h68v16h88v-12h72v20h116v-12h56v-16h44v16h88v-12h52v-12h40v-12h64v12h52v-16h40v-20h32v-12h36v-12h48v124Z"/>
    <path fill="#0e2a3e" d="M0 336h220v-8h52v-12h52v-12h72v12h128v8h104v-8h96v12h64v12h108v-12h108v8h116v-12h76v-12h72v-12h64v-12h68v100H0Z"/>
    <rect y="346" width="1400" height="74" fill="url(#sea)"/><rect class="current" y="347" width="1620" height="73" fill="url(#ripples)" opacity=".42"/>
  </g>`;
}

// Position the whole costume around the sprite's centre, not the SVG origin.
function spectators(key, top, bottom, day, building) {
  const still = ['memorial','quiet','faith'].includes(key);
  const left = day % 2 && !building ? 1324 : 74;
  const right = 1398-left;
  const seats = [['yeti',right,222,88], ['prism',1324,72,64]];
  if (!building) seats.push(['builder',left,223,76], ['bot',76,66,59]);
  if (!acts.has(top) && bottom !== 'news') seats.push(['pilot', day%2 ? 818 : 342,67,69]);
  if (!acts.has(bottom)) {
    const clinic = bottom === 'clinic';
    const bank = clinic ? [82,1320] : day%2 ? [956,282] : [282,956];
    seats.push(['kitten',bank[0],clinic ? 293 : 360,clinic ? 51 : 76], ['rider',bank[1],clinic ? 293 : 351,clinic ? 51 : 84],
      ['sound',acts.has(top) ? 585 : day%2 ? 383 : 827,acts.has(top) ? 360 : 68,78]);
  }
  const props = {
    education:'<g transform="translate(0 24) scale(.28)"><use xlink:href="#sheet"/><use xlink:href="#sheet" transform="scale(-1 1)"/></g>',
    health:'<path fill="#fff" d="M-29-38h58v15h-58z"/><path fill="#e95959" d="M-3-37h6v4h4v5H3v4h-6v-4h-4v-5h4z"/>',
    nature:'<g transform="translate(40 39) scale(.72)"><g class="grow"><use xlink:href="#fir"/></g></g>',
    music:'<use class="note-up" xlink:href="#music-note" x="21" y="-22" fill="#ffe1ae"/>',
    memorial:'<path fill="#ffe8b3" d="M34 34V7h10v27z"/><circle class="heartbeat" cx="39" r="6" fill="#ffb058"/>',
    family:'<path class="note-up" fill="#ff95aa" d="M24-30l-13-14q0-11 13-6 13-5 13 6Z"/>',
  };
  return seats.map(([id,x,y,size],i) => {
    const [cx,cy,span,action] = sprites[id];
    const flag = key === 'independence' && x === 74;
    const limit = flag ? .68 : y < 100 ? .95 : key === 'christmas' && y > 300 ? .8 : 1.2;
    const scale = Math.min(size / span, limit).toFixed(3);
    const move = still ? '' : id === 'builder' && key === 'independence' ? 'honour'
      : id === 'yeti' && key === 'christmas' ? 'chime' : action;
    const prop = id === 'builder' ? (props[key] ?? '') : '';
    if (id === 'prism' && !still && !['crescent','christmas','independence','lantern'].includes(key)) {
      return '<g transform="translate(1390 15) scale(.61)"><g class="meteor"><use xlink:href="#shooting-star"/></g></g>';
    }
    const perch = ['builder','yeti','pilot','rider','kitten'].includes(id)
      ? `<path fill="#416080" d="M-47 0h94v5H34v4h-68V5h-13Z" transform="translate(0 ${cy*scale})"/><path fill="#7fabb9" d="M-47 0h94v2h-94Z" transform="translate(0 ${cy*scale})"/>` : '';
    return `<g transform="translate(${flag ? 61 : x} ${y})">${perch}<g class="${move}" style="animation-delay:-${(i*.61).toFixed(2)}s"><use xlink:href="#${id}" transform="scale(${scale}) translate(${-cx} ${-cy})"/>${prop}</g></g>`;
  }).join('');
}

function eventStage(key, theme, label, seed, day) {
  const [tops, bottoms, sky, sun] = directions[key];
  const choose = (s, i) => { const options = s.split(' '); return options[seed[i] % options.length]; };
  const regional = key === 'islands';
  const name = regional ? region(label) : '';
  const icon = regional ? landmark(name) : null;
  const map = regional && !icon;
  const routes = {
    'Nusa Tenggara Barat': ['flightdeck','ship'], 'Nusa Tenggara Timur': ['balloon','reef'],
    'DKI Jakarta': ['rail','city'], 'Kota Bandung': ['cablecar','express'],
    'Daerah Istimewa Yogyakarta': ['balloon','parade'], 'Kota Yogyakarta': ['rail','parade'],
    'Papua Pegunungan': ['flightdeck','parade'],
  };
  const [top,bottom] = routes[name] ?? (/Catur/.test(label) ? ['clouds','library'] : [choose(tops,0),choose(bottoms,1)]);
  const background = regional && ['ship','reef'].includes(bottom) ? coast() : '';
  const exchange = theme === 'eid-fitri' ? '<g transform="translate(635 360)"><g class="pass-gift"><use xlink:href="#ketupat" transform="scale(.73)"/></g></g>'
    : theme === 'ramadan' ? '<g transform="translate(636 346)"><g class="iftar"><path fill="#ffd884" d="M-34 22h68v7h-68z"/><path fill="#ac6150" d="M-26 10h16v12h-16zM-6 7h16v15H-6zM14 10h14v12H14z"/><path class="plume" stroke="#fff5cc" stroke-width="3" fill="none" d="M4 0v-8h-7v-8h7v-7"/></g></g>' : '';
  const building = /Perumahan|Bangunan|Arsitektur/.test(label);
  const scene = part => acts.has(part) ? acts.get(part).svg : scenic[part];
  const skyDetail = theme === 'christmas' ? '<g transform="translate(530 62)"><g class="chime"><use xlink:href="#jingle" transform="scale(1.3)"/></g></g>' : '';
  const figure = icon?.svg ?? illustration(key,theme,label);
  const centre = 1143;
  const mark = building ? 'translate(74 60) scale(.77)' : 'translate(-60 18) scale(.91)';
  const stage = `${background}
    <use xlink:href="#wordmark" transform="${mark}"/>
    <g transform="translate(${centre} 191) scale(${map ? .52 : .87})">${figure}</g>
    ${scene(top)}${skyDetail}${scene(bottom)}${exchange}${building ? acts.get('tower').svg : ''}${spectators(key,top,bottom,day,building)}`;
  let labels = '';
  if (map) labels = `<g transform="translate(${centre} 231)">${mapLabels(label)}</g>`;
  if (icon) labels = `<g fill="#ffefbd"><title>${xml(icon.title)}</title>${lettering(icon.title,centre,322,2,244)}</g>`;
  if (key === 'diplomacy' && label.includes('Indonesia dan ')) {
    labels = `<g fill="#fff4cd">${lettering('Indonesia · ' + label.split('Indonesia dan ')[1],centre,320,1.7,281)}</g>`;
  }
  const description = [icon?.title ?? (map ? 'Peta '+name : label),
    ...[top,bottom].filter(part => acts.has(part)).map(part => acts.get(part).title)].join('. ');
  return {stage,labels,sky,sun,scene:[key,top,bottom].join(' '),description};
}

function caption(label) {
  if (!label) return '';
  const lines = [label];
  if (label.length > 84) {
    const split = label.lastIndexOf(' ', Math.ceil(label.length / 2));
    lines.splice(0, 1, label.slice(0, split), label.slice(split + 1));
  }
  return `<g fill="#eef7fa">
    <text id="occasion" visibility="hidden">${xml(label)}</text>
    <g id="headline">${lines.map((s,i) => lettering(s,700,lines.length === 1 ? 15 : 4+i*20,lines.length === 1 ? 2.5 : 2,1100)).join('')}</g>
    <path fill="var(--accent)" opacity=".7" d="M44 22h80v4H44zm1232 0h80v4h-80z"/>
  </g>`;
}

export function render(iso, [theme, label], rotation) {
  const key = motif(theme, label);
  const seed = createHash('sha256').update(`${iso}:${label}`).digest();
  const day = Date.parse(iso) / 86400000;
  let layout;
  if (key === 'default') {
    const names = rotation === 'studio' ? ['studio','tower','parade'] : rotation.split(' ');
    const side = day % 2 && rotation !== 'studio' && rotation !== 'space' ? ' transform="translate(1400 0) scale(-1 1)"' : '';
    layout = {
      scene: rotation, sky: '#263959', sun: '#5e8fb3', description: names.map(n => acts.get(n).title).join('. '),
      stage: `<use xlink:href="#wordmark"/><g${side}>${names.map(n => acts.get(n).svg).join('\n')}</g>`,
    };
  } else layout = eventStage(key, theme, label, seed, day);
  const palette = `--sky:${layout.sky};--sun:${layout.sun};--accent:${layout.sun};--travel:${15000+seed.readUInt16BE(2)%5000}ms;--beat:${1200+seed[3]*2}ms;--drift:${25+seed[4]%32}px;--delay:-${5500+seed.readUInt16BE(6)%3800}ms;--departure:-${7500+seed.readUInt16BE(8)%7000}ms`;
  const fields = { ...layout, palette, description: xml(layout.description), theme, motif:key, caption:caption(label) + (layout.labels ?? ''), swim:layout.scene.split(' ').includes('reef') ? '' : swimming };
  return template.replace(/\{\{(\w+)\}\}/g, (_, name) => fields[name]);
}
