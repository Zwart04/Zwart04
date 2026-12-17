import { readFileSync, writeFileSync, renameSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
// Tanggal tetap: https://id.wikipedia.org/wiki/Daftar_hari_penting_di_Indonesia (kontributor Wikipedia, CC BY-SA 4.0; diringkas per tanggal).
import events from './events.json' with { type: 'json' };

const wib = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta' });
const hijri = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', { timeZone: 'Asia/Jakarta', month: 'numeric', day: 'numeric' });
const special = {
  '01-01': 'new-year', '05-01': 'labor', '06-01': 'pancasila', '08-17': 'independence',
  '10-02': 'batik', '12-25': 'christmas',
};
// https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2026
// https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2027
const observances = [
  ['isra', 'Isra Mikraj', '01-16', '01-05', '12-26'],
  ['imlek', 'Tahun Baru Imlek', '02-17', '02-06'],
  ['nyepi', 'Hari Suci Nyepi', '03-19', '03-08'],
  ['friday', 'Wafat Yesus Kristus', '04-03', '03-26'],
  ['easter', 'Paskah', '04-05', '03-28'],
  ['ascension', 'Kenaikan Yesus Kristus', '05-14', '05-06'],
  ['vesak', 'Hari Raya Waisak', '05-31', '05-20'],
  ['muharram', 'Tahun Baru Islam', '06-16', '06-06'],
  ['maulid', 'Maulid Nabi Muhammad', '08-25', '08-15'],
];
// Penetapan Indonesia mengesampingkan perkiraan kalender Hijriah.
const dates = {
  2026: { start: '02-19', fitri: '03-21', adha: '05-27' },
  2027: { start: '02-08', fitri: '03-10', adha: '05-17' },
};
const weekly = {
  '01-0-last': 'Hari Kusta Internasional', '03-6-last': 'Earth Hour',
  '05-0-2': 'Hari Ibu Internasional', '06-0-3': 'Hari Ayah Internasional',
  '10-1-1': 'Hari Habitat Sedunia', '10-4-2': 'Hari Penglihatan Sedunia',
};

function occasion(iso, holidays = {}) {
  const date = new Date(iso + 'T00:00:00Z');
  const md = iso.slice(5);
  if (special[md]) return [special[md], events[md][0]];
  const year = iso.slice(0, 4);
  const local = dates[year];
  const scheduled = observances.find(([, , first, second, extra]) =>
    year === '2026' ? md === first : year === '2027' && (md === second || md === extra));
  if (scheduled) return scheduled.slice(0, 2);
  const [month, day] = hijri.format(date).split('/').map(Number);
  const holiday = holidays[iso];
  const name = holiday?.holiday === true && Array.isArray(holiday.summary) && holiday.summary.find(s => typeof s === 'string' && !/cuti bersama|joint holiday/i.test(s));
  if (local) {
    if (md === local.adha) return ['eid-adha', 'Iduladha'];
    if (md === local.fitri || new Date(+date - 86400000).toISOString().slice(5, 10) === local.fitri) return ['eid-fitri', 'Idulfitri'];
    if (md >= local.start && md < local.fitri) return ['ramadan', 'Ramadan'];
  } else {
    if (name && /idul fitri/i.test(name)) return ['eid-fitri', 'Idulfitri'];
    if (name && /idul adha/i.test(name)) return ['eid-adha', 'Iduladha'];
    if (month === 10 && day <= 2) return ['eid-fitri', 'Idulfitri'];
    if (month === 12 && day === 10) return ['eid-adha', 'Iduladha'];
    if (month === 9) return ['ramadan', 'Ramadan'];
  }
  const weekday = `${md.slice(0, 2)}-${date.getUTCDay()}-`;
  const last = new Date(+date + 7 * 86400000).getUTCMonth() !== date.getUTCMonth();
  const movable = ['Isra Mikraj', 'Tahun Baru Imlek', 'Hari Suci Nyepi', 'Wafat Isa Almasih', 'Hari Paskah', 'Kenaikan Isa Al Masih', 'Hari Raya Waisak', 'Tahun Baru Hijriah', 'Maulid Nabi Muhammad'];
  const match = !local && name && movable.find(title => name.includes(title));
  if (match) return observances[movable.indexOf(match)].slice(0, 2);
  const label = events[md]?.[0]
    || weekly[weekday + Math.ceil(date.getUTCDate() / 7)] || (last && weekly[weekday + 'last']);
  return label ? ['national', label] : ['default', ''];
}

function calendarFor(year, holidays) {
  const calendar = {};
  for (let day = Date.UTC(year, 0); day < Date.UTC(year + 2, 0); day += 86400000) {
    const iso = new Date(day).toISOString().slice(0, 10);
    calendar[iso] = occasion(iso, holidays);
  }
  return calendar;
}

const activities = [
  ['flightdeck', 'keys', 'rail', 'balloon', 'tennis', 'draw', 'cablecar', 'airship'],
  ['temple', 'palace', 'drums', 'photo', 'circus', 'lift', 'garden', 'tower'],
  ['kiteplay', 'magic', 'camera', 'vocals', 'hoop', 'beacon', 'stargaze', 'art'],
  ['reef', 'race', 'snow', 'stage', 'parade', 'ship', 'orbiting', 'express'],
];
const fullScenes = {
  studio: 'Clawd memasang huruf Z, Codex mengetik, Qwen dan Mistral mengoper jeruk bersama DeepSeek.',
  space: 'Codex meluncur dengan roket, Clawd menjelajah bulan dan Qwen mengorbit di dalam kapsul.',
};

function sceneFor(iso) {
  // Propagate each digit into the next lane so all four activities change daily.
  const base = activities[0].length;
  const count = base ** activities.length;
  const day = (Date.parse(iso) / 86400000) % (count + 2);
  if (day >= count) return day === count ? 'studio' : 'space';
  let index = day;
  let offset = 0;
  return activities.map(options => {
    offset = (offset + index % base) % base;
    index = Math.floor(index / base);
    return options[offset];
  }).join(' ');
}

function choreography(iso, theme, label, scene) {
  const day = Date.parse(iso) / 86400000;
  const seed = createHash('sha256').update(`${theme}:${label}:${iso}`).digest();
  if (scene !== 'studio') {
    const selectors = scene.split(' ').map(name => `.adventure.${name}`).join(',');
    return `.banner{--travel:${10 + seed[0] % 6}s;--beat:${900 + seed[1] * 3}ms;--drift:${24 + seed[2] % 55}px;--accent:hsl(${seed[3]} 90% 72%)}\n${selectors}{display:inline}`;
  }
  const moves = ['skip', 'glide', 'zigzag', 'loop', 'pulse'];
  const offset = theme === 'default' ? day : seed[0];
  const shift = seed[1] % 81 - 55;
  const swap = Math.floor(day / 4) % 2 !== 0;
  // Keep the ball, contact flashes and players together. Land on the original beats.
  const rules = [
    `.banner{--start:${-30-seed[2]%49}px;--hop:${-seed[3]%24}px;--entry:${seed[4]}px;--arc:${-seed[5]%144}px;--dive:${44+seed[6]%49}px;--run:${seed[7]%90-50}px;--leap:${-seed[8]%20}px;--lean:${seed[9]%90-45}px;--jump:${-seed[10]%28}px}`,
    `#pass,#mistral{translate:${shift}px -4px}`,
  ];
  const positions = [
    ['codex', (swap ? 841 : 410) + seed[11] % 111, 24],
    ['kimi', (swap ? 470 : 970) + seed[12] % 130, 57],
    ['grok', 20 + seed[13] % 24, 93 + seed[14] % 32], ['muse', 1210 + seed[15] % 47, 169],
    ['minimax', 106 + seed[16], 354],
  ];
  positions.forEach(([id, x, y], i) => {
    const motion = moves[(offset + i) % moves.length];
    const animation = theme === 'nyepi' ? '' : `animation:${motion} ${(30 + seed[17+i] % 30) * 100}ms ease-in-out infinite`;
    rules.push(`#${id}{transform:translate(${x}px,${y}px);${animation}}`);
  });
  return rules.join('\n');
}

function render(svg, iso, [theme, label]) {
  const lines = label ? [label] : [];
  if (label.length > 62) {
    const middle = Math.floor(label.length / 2);
    const left = label.lastIndexOf(' ', middle);
    const right = label.indexOf(' ', middle);
    const split = middle - left <= right - middle ? left : right;
    lines.splice(0, 1, label.slice(0, split), label.slice(split + 1));
  }
  const height = lines.length ? 440 + 34 * lines.length : 420;
  const caption = lines.map((line, i) => `<tspan x="700" y="${455 + i * 34}">${line.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')}</tspan>`).join(' ');
  const scene = sceneFor(iso);
  const description = fullScenes[scene] ?? scene.split(' ').map(name => titles.get(name)).join('. ') + '.';
  return svg.replace(/data-theme="[\w-]+"/, `data-theme="${theme}"`)
    .replace(/data-scene="[\w ]+"/, `data-scene="${scene}"`)
    .replace(/<desc id="bannerDesc">.*?<\/desc>/, `<desc id="bannerDesc">${description}</desc>`)
    .replace(/height="\d+" viewBox="0 0 1400 \d+"/, `height="${height}" viewBox="0 0 1400 ${height}"`)
    .replace(/<rect width="1400" height="\d+"(?= rx="22"| fill="url\(#bg\)")/g, `<rect width="1400" height="${height}"`)
    .replace(/<style id="daily">[^<]*<\/style>/, `<style id="daily">${choreography(iso, theme, label, scene)}</style>`)
    .replace(/(<text id="occasion" [^>]*>).*?<\/text>/, (_, tag) => tag + caption + '</text>');
}

const root = new URL('../', import.meta.url);
const banners = readdirSync(root).filter(name => /^zwart-mascots-[a-f0-9]{12}\.svg$/.test(name));
assert.equal(banners.length, 1, 'Expected one versioned profile banner');
const file = new URL(banners[0], root);
const svg = readFileSync(file, 'utf8');
const titles = new Map(Array.from(svg.matchAll(/<g class="adventure (\w+)"><title>([^<]+)<\/title>/g), ([, name, title]) => [name, title]));

if (process.argv[2] === '--test') {
  assert.equal(wib.format(new Date('2026-12-24T17:00Z')), '2026-12-25');
  for (const [md, expected] of Object.entries({ '01-02':'default', '02-19':'ramadan', '03-20':'ramadan', '03-21':'eid-fitri', '03-22':'eid-fitri', '05-27':'eid-adha', '08-17':'independence', '10-02':'batik', '10-03':'default', '12-15':'national', '12-24':'default', '12-25':'christmas' })) {
    assert.equal(occasion('2026-' + md)[0], expected, md);
  }
  assert.equal(occasion('2026-12-24', {'2026-12-24':{holiday:true,summary:['Cuti Bersama Natal']}})[0], 'default');
  assert.equal(occasion('2026-12-23', {'2026-12-23':{holiday:true,summary:['<script/>']}})[0], 'default');
  assert.equal(occasion('2026-02-17', {'2026-02-17':{holiday:true,summary:['Tahun Baru Imlek']}})[1], 'Tahun Baru Imlek');
  for (const [iso, expected] of Object.entries({
    '2026-03-19':'nyepi', '2027-03-08':'nyepi', '2027-03-09':'ramadan',
    '2027-03-10':'eid-fitri', '2027-03-11':'eid-fitri', '2027-05-17':'eid-adha',
    '2027-01-05':'isra', '2027-12-26':'isra', '2027-03-28':'easter',
    '2026-06-16':'muharram', '2027-12-24':'default', '2027-12-25':'christmas',
  })) assert.equal(occasion(iso)[0], expected, iso);
  const rollover = calendarFor(2027);
  assert.deepEqual(rollover['2028-02-29'], occasion('2028-02-29'));
  assert.equal(rollover['2027-12-25'][0], 'christmas');
  assert.equal(rollover['2028-01-01'][0], 'new-year');
  const sample = iso => render(svg, iso, occasion(iso));
  for (const iso of ['2026-12-17', '2026-08-18', '2026-12-24']) {
    const banner = sample(iso);
    const text = banner.match(/<text id="occasion" [^>]*>(.*?)<\/text>/)[1];
    assert.equal(text.replace(/<[^>]*>/g, ''), occasion(iso)[1]);
    assert.equal(render(banner, iso, occasion(iso)), banner);
  }
  const seen = new Set();
  let previous = [];
  for (let i = 0; i < activities[0].length ** activities.length + 2; i++) {
    const iso = new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10);
    const scene = sceneFor(iso);
    assert(!seen.has(scene), `${iso}: repeated ${scene}`);
    seen.add(scene);
    const names = scene.split(' ');
    assert(names.every(name => !previous.includes(name)), `${iso}: repeated activity`);
    if (!fullScenes[scene]) assert(names.every(name => titles.has(name)), `${iso}: missing artwork`);
    previous = names;
  }
  console.log('Calendar and banner checks passed');
} else if (process.argv[2] === '--preview') {
  console.log(JSON.stringify(calendarFor(2026)));
} else {
  const today = wib.format(new Date());
  let holidays = {};
  if (!dates[today.slice(0, 4)]) try {
    const response = await fetch('https://raw.githubusercontent.com/guangrei/APIHariLibur_V2/main/calendar.json', {signal: AbortSignal.timeout(8000)});
    if (!response.ok) throw Error(`HTTP ${response.status}`);
    holidays = await response.json();
  } catch (error) {
    console.warn('Kalender daring tidak tersedia, memakai kalender lokal:', error.message);
  }
  const calendar = calendarFor(Number(today.slice(0, 4)), holidays);
  const [theme, label] = calendar[today];
  writeFileSync(new URL('./calendar.json', import.meta.url), JSON.stringify(calendar, null, 1) + '\n');
  const updated = render(svg, today, calendar[today]);
  if (updated !== svg) writeFileSync(file, updated);
  const version = createHash('sha256').update(updated).digest('hex').slice(0, 12);
  const filename = `zwart-mascots-${version}.svg`;
  if (banners[0] !== filename) renameSync(file, new URL(filename, root));
  for (const path of ['README.md', 'README.en.md']) {
    const readme = new URL('../' + path, import.meta.url);
    const source = readFileSync(readme, 'utf8');
    const next = source.replace(/zwart-mascots-[a-f0-9]{12}\.svg/, filename);
    assert(next.includes(filename), `${path}: banner missing`);
    if (source !== next) writeFileSync(readme, next);
  }
  console.log(today, theme, label);
}
