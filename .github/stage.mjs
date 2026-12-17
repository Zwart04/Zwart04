import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { illustration, mapLabels, region } from './illustrations.mjs';
import { lettering } from './pixel.mjs';
import { motif } from './motifs.mjs';

// Only ship today's actors. Hidden groups must not start hundreds of unused animations.
const source = readFileSync(new URL('./banner.svg', import.meta.url), 'utf8');
const acts = new Map(Array.from(source.matchAll(/<g class="act (\w+)[^"]*"><title>([^<]+)<\/title>[\s\S]*?\n<\/g>/g),
  ([svg, name, title]) => [name, { svg, title }]));
const template = source.replace(/<defs id="activities">[\s\S]*?<\/defs>\n<\/svg>/, '</svg>');
const xml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// Skyline, foreground, sky colour and highlights. No parade or games for remembrance days.
const directions = {
  islands: ['flightdeck balloon airship', 'ship reef', '#15516b', '#ffbc79'],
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
  christmas: ['winterSky', 'snow', '#143458', '#f29188'],
  lantern: ['lanterns', 'parade', '#62243d', '#ffd170'],
  independence: ['flightdeck', 'parade', '#592a40', '#ff9484'],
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
  moonrise: '<use class="sway" xlink:href="#lantern" x="112" y="-16"/><use class="sway" xlink:href="#lantern" x="1290" y="-6"/>',
  winterSky: '<rect class="flurries" width="1400" y="-146" height="566" fill="url(#flakes)"/>',
  lanterns: '<g fill="#f7775c" class="spring"><use xlink:href="#lantern" x="84" y="-10"/><use xlink:href="#lantern" x="136" y="-27"/><use xlink:href="#lantern" x="1270" y="-27"/><use xlink:href="#lantern" x="1322" y="-10"/></g>',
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

function coast(name) {
  const rinjani = name === 'Nusa Tenggara Barat';
  return `<g id="landscape">
    <path fill="#16364b" d="M0 348V248h20v-12h16v-16h20v-16h20v-16h28v8h24v-12h20v-12h28v16h12v16h20v16h16v16h28v20h36v16h52v20h108v-12h36v16h68v16h88v-12h72v20h116v-12h56v-16h44v16h88v-12h52v-12h40v-12h64v12h52v-16h40v-20h32v-12h36v-12h48v124Z"/>
    ${rinjani ? `<path fill="#255069" d="M36 236v-16h20v-16h20v-16h28v8h24v-12h20v-12h28v16h12v16h20v16h-24v-12h-24v12h-16v12h-16v-12h-24v-12H80v12H64v16Z"/>
      <g transform="translate(55 256)"><path fill="#bf8857" d="M12 38h68v40H12z"/><path fill="#48303a" d="M-6 48Q16-20 46-22T98 48Z"/><path fill="#eab568" d="M-8 48Q17-18 46-19T100 48L71 28H22Z"/><path fill="#2b2633" d="M34 78V48h24v30z"/><path stroke="#d79960" stroke-width="6" d="M16 75v13m58-13v13"/></g>` : ''}
    <path fill="#0e2a3e" d="M0 336h220v-8h52v-12h52v-12h72v12h128v8h104v-8h96v12h64v12h108v-12h108v8h116v-12h76v-12h72v-12h64v-12h68v100H0Z"/>
    <rect y="346" width="1400" height="74" fill="url(#sea)"/><rect class="current" y="347" width="1620" height="73" fill="url(#ripples)" opacity=".42"/>
  </g>`;
}

function witnesses(key, top, bottom) {
  const still = ['memorial','quiet','faith','crescent'].includes(key);
  const transit = acts.has(bottom) || bottom === 'clinic';
  const cast = [[66,214,'builder',.86],[1252,178,'yeti',.88],[1297,146,'prism',.51],[73,89,'bot',.78]];
  if (!acts.has(top)) {
    if (bottom !== 'news') cast.push([289,transit ? 58 : 315,'pilot',.79]);
    cast.push([671,72,'luna',.82]);
  }
  if (!transit) cast.push([421,332,'kitten',.88],[899,321,'rider',.88],[1066,360,'swimmer',.7],[760,356,'sound',.72]);
  else if (bottom === 'clinic') cast.push([421,60,'kitten',.78],[547,44,'rider',.78],[837,71,'swimmer',.66],[1011,57,'sound',.7]);
  const moves = {builder:'salute', yeti:'encourage', prism:'disco', bot:'survey', pilot:'read', luna:'phase-wheel', kitten:'stretch', rider:'peek', swimmer:'drift', sound:'bass'};
  const castArt = cast.map(([x,y,id,scale],i) => `<g transform="translate(${x} ${y}) scale(${scale})"><use class="${still ? '' : moves[id]}" style="animation-delay:-${i*.47}s" xlink:href="#${id}"/></g>`).join('');
  const prop = {
    education: '<g transform="translate(325 373) scale(.32)"><use xlink:href="#sheet"/><use xlink:href="#sheet" transform="scale(-1 1)"/></g>',
    health: '<path fill="#fff" d="M58 196h93v23H58z"/><path fill="#e95959" d="M100 199h9v5h5v8h-5v5h-9v-5h-5v-8h5z"/>',
    family: '<g class="note-up" fill="#ff95aa"><path d="M346 306l-13-14q0-11 13-6 13-5 13 6Z"/></g>',
    nature: '<g transform="translate(162 292)"><g class="grow"><use xlink:href="#fir"/></g></g>',
    music: '<use class="note-up" xlink:href="#music-note" x="129" y="200" fill="#ffe1ae"/>',
    memorial: '<path fill="#ffe8b3" d="M159 290v-27h10v27z"/><circle class="heartbeat" cx="164" cy="256" r="6" fill="#ffb058"/>',
  };
  return castArt + (prop[key] ?? '');
}

function eventStage(key, theme, label, seed) {
  const [tops, bottoms, sky, sun] = directions[key];
  const choose = (s, i) => { const options = s.split(' '); return options[seed[i] % options.length]; };
  const map = key === 'islands';
  const name = map ? region(label) : '';
  const routes = {
    'Nusa Tenggara Barat': ['flightdeck','ship'],
    'Nusa Tenggara Timur': ['balloon','reef'],
    'DKI Jakarta': ['rail','express'],
    'Kota Bandung': ['cablecar','express'],
    'Daerah Istimewa Yogyakarta': ['balloon','parade'],
    'Kota Yogyakarta': ['rail','parade'],
    'Papua Pegunungan': ['flightdeck','parade'],
  };
  const [top, bottom] = routes[name] ?? (/Catur/.test(label) ? ['clouds','library'] : [choose(tops, 0), choose(bottoms, 1)]);
  const background = map && ['ship','reef'].includes(bottom) ? coast(name) : '';
  const provinceSky = ['#15516b','#205071','#254761','#164e5e'];
  const figure = illustration(key, theme, label);
  const horizon = acts.get(bottom)?.svg ?? scenic[bottom];
  const action = /Perumahan|Bangunan|Arsitektur/.test(label) ? acts.get('tower').svg : '';
  const ambient = acts.get(top)?.svg ?? scenic[top];
  const landmarks = name === 'Nusa Tenggara Timur'
    ? '<g transform="translate(51 256)"><path fill="#ab714a" d="M0 78Q12 36 39-17Q67 36 79 78Z"/><path fill="none" stroke="#e7bc72" stroke-width="4" d="M15 39h49M9 54h60M4 69h71"/><path fill="#2b2633" d="M32 78V56h15v22Z"/></g>' : '';
  const companions = map ? `<g transform="translate(225 271) scale(.72)"><use class="salute" xlink:href="#builder"/></g>
    <g transform="translate(1270 207) scale(.9)"><use class="encourage" xlink:href="#yeti"/></g>
    <g transform="translate(1400 18) scale(.86)"><g class="meteor"><use xlink:href="#shooting-star" transform="scale(.68)"/></g></g>
    <g transform="translate(101 85) scale(.8)"><use class="survey" xlink:href="#bot"/></g>` : witnesses(key, top, bottom);
  const stage = `${background}${landmarks}
    ${name === 'Nusa Tenggara Barat' ? '<path d="M312 289Q511 216 708 295T1110 299" class="travel-line" stroke="#9ce8dc" opacity=".48" stroke-width="2" fill="none"/>' : ''}
    <use xlink:href="#wordmark" transform="translate(${action ? 105 : 26} ${action ? 80 : 65}) scale(${action ? .56 : .64})"/>
    <g transform="translate(1015 197) scale(${map ? 1.11 : 1.04})">${figure}</g>
    ${ambient}${map ? scenic.clouds : ''}${horizon}${action}${action ? '' : companions}`;
  return { stage, sky: map ? provinceSky[seed[5] % provinceSky.length] : sky, sun, scene: `${key} ${top} ${bottom}`, description: map ? `Peta ${region(label)}. ${acts.get(bottom).title}.` : label };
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
  let layout;
  if (key === 'default') {
    const names = rotation === 'studio' ? ['studio','tower','parade'] : rotation.split(' ');
    const groups = names.map(name => acts.get(name));
    layout = {
      scene: rotation, sky: '#263959', sun: '#5e8fb3', description: groups.map(g => g.title).join('. '),
      stage: `<use xlink:href="#wordmark"/>${groups.map(g => g.svg).join('\n')}`,
    };
  } else layout = eventStage(key, theme, label, seed);
  const palette = `--sky:${layout.sky};--sun:${layout.sun};--accent:${layout.sun};--travel:${15000+seed.readUInt16BE(2)%5000}ms;--beat:${1200+seed[3]*2}ms;--drift:${25+seed[4]%32}px;--delay:-${5500+seed.readUInt16BE(6)%3800}ms;--departure:-${7500+seed.readUInt16BE(8)%7000}ms`;
  let labels = '';
  if (key === 'islands') labels = `<g transform="translate(1015 237) scale(1.11)">${mapLabels(label)}</g>`;
  if (key === 'diplomacy' && label.includes('Indonesia dan ')) {
    labels = `<g fill="#fff4cd">${lettering('Indonesia · ' + label.split('Indonesia dan ')[1],1015,321,2,395)}</g>`;
  }
  const fields = { ...layout, palette, description: xml(layout.description), theme, motif:key, caption:caption(label) + labels };
  return template.replace(/\{\{(\w+)\}\}/g, (_, name) => fields[name]);
}
