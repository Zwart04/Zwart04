import islands from './islands.json' with { type: 'json' };

// BPS-Statistics Indonesia, WFP, OCHA ROAP (2020), via geoBoundaries IDN ADM2.
// https://www.geoboundaries.org/api/current/gbOpen/IDN/ADM2/ — CC BY 3.0 IGO.
// Districts merged and simplified for the banner, not for navigation.
const credit = '<metadata>Adapted district boundaries: BPS-Statistics Indonesia, WFP, OCHA ROAP (2020), https://www.geoboundaries.org/api/current/gbOpen/IDN/ADM2/ — https://creativecommons.org/licenses/by/3.0/igo/</metadata>';

export function region(label) {
  return label.replace(/^(?:Hari Ulang Tahun|Milad|Hari Jadi) (?:Provinsi )?/, '');
}

function atlas(label) {
  const name = region(label);
  const { path, x, y, place } = islands[name];
  const ntb = name === 'Nusa Tenggara Barat';
  const side = x > 295 ? -1 : 1;
  const dy = y < 51 ? 44 : -41;
  return `${credit}
    <g transform="translate(-210 -100)">
      <path id="coast" d="${path}" fill-rule="evenodd" pathLength="1000"/>
      <g stroke-linejoin="round"><use xlink:href="#coast" fill="#14536b" stroke="#49b6cd" stroke-width="13" opacity=".15"/>
        <use xlink:href="#coast" y="5" fill="#167985" stroke="#167985" stroke-width="3"/>
        <use xlink:href="#coast" fill="url(#land)" stroke="#b2f4d2" stroke-width="1.5"/>
        <use class="trace" xlink:href="#coast" fill="none" stroke="#fff3a5" stroke-width="3"/>
      </g>
      <g transform="translate(${x} ${y})">
        <circle class="radar" fill="none" stroke="#ffe695" stroke-width="2" r="16"/>
        <path stroke="#fff1be" fill="none" d="M0 0l${side*26} ${dy}h${side*14}"/>
        <use xlink:href="#pin"/><circle cy="-20" r="4" fill="#fff"/>
        <text x="${side*46}" y="${dy+6}" text-anchor="${side < 0 ? 'end' : 'start'}" font-size="18" font-weight="650" stroke="#112e40" stroke-width="5" paint-order="stroke" fill="#fff7d5">${place}</text>
      </g>
      ${ntb ? '<g fill="#ccffef" font-size="14" font-weight="600" letter-spacing="2" text-anchor="middle"><text x="57" y="174">LOMBOK</text><text x="279" y="179">SUMBAWA</text></g>' : ''}
    </g>`;
}

const globe = '<circle r="69" fill="#164569" stroke="#8dd9f2" stroke-width="4"/><g fill="none" stroke="#6bb4cf" stroke-width="2"><ellipse rx="34" ry="69"/><path d="M-68 0H68M-58-34H58M-58 34H58"/></g><path fill="#7cd3ad" d="M-52-42l34-17 18 13-6 17-20 3-4 23-19-4-12-16zM-20 7l19-9 23 19-27 37-15-18zM18-42l23 3 21 24-20 20-20-11-11-18z"/>';
const heart = '<path class="heartbeat" fill="#ff849e" d="M0 55l-52-50q-25-45 13-57 26-9 39 15 13-24 39-15 38 12 13 57z"/>';
const flame = '<g class="heartbeat"><path fill="#ffac58" d="M0-80Q49-22 0-18Q-36-21 0-80"/><path fill="#fff2b6" d="M0-52Q18-20 0-21Q-19-22 0-52"/></g>';
const book = '<path fill="#77d6e4" d="M-88-42Q-42-57 0-29Q42-57 88-42V60Q39 43 0 69Q-39 43-88 60Z"/><path id="sheet" fill="#fff0ce" d="M0-38Q36-68 78-56V47Q35 34 0 58Z"/><use xlink:href="#sheet" transform="scale(-1 1)"/><g stroke="#bc9073" fill="none" stroke-width="4"><path d="M-64-30l43 9m-43 12 43 9m-43 12 31 7M21-21l43-9M21 0l43-9M21 21l31-7"/></g><g class="page"><use xlink:href="#sheet" fill="#ffd87e"/></g>';
const spark = '<use xlink:href="#sparkle" fill="#ffe598"/>';
const burst = '<g class="celebrate" fill="none" stroke="#ffcc79" stroke-width="5" stroke-linecap="round"><path d="M0-33v-36M0 33v36M33 0h36M-33 0h-36M22-22l27-27m-71 71-27 27m71-27 27 27m-71-71-27-27"/></g>';
const tree = '<path fill="#bd8c63" d="M-9 0h18v79H-9z"/><g class="spring"><path fill="#63c395" d="M0-89l43 65H28L65 29H-65l37-53h-15z"/><path fill="#b6e697" d="M0-89l-43 65h15l-37 53h23L0-26Z"/></g>';
const gear = '<g class="spin" fill="#ffc476"><path fill-rule="evenodd" d="M-12-80H12V-62L35-52 49-66 66-49 52-35 62-12H80V12H62L52 35 66 49 49 66 35 52 12 62V80H-12V62L-35 52-49 66-66 49-52 35-62 12H-80V-12H-62L-52-35-66-49-49-66-35-52-12-62ZM-33 0a33 33 0 1 0 66 0a33 33 0 1 0-66 0"/></g>';
const wings = '<g class="swell"><path fill="#fcf2cf" d="M-114-2l22-34h14l8 29 62-3-38-54h23l69 51 43 2 25 11-25 11-43 2-69 51h-23l38-54-62-3-8 29h-14Z"/><path fill="#ef775d" d="M-89-4h149v8H-89z"/></g>';
const leaf = '<path fill="#82db95" d="M0 53Q-93 54-62-26Q-7-25 0 37Q-2-53 66-68Q94 10 8 42V83H0Z"/>';
const flag = '<path stroke="#e3ecff" stroke-width="6" d="M-65 90V-78"/><g class="spring"><path fill="url(#flag)" d="M-62-78Q-31-90 9-73T90-66V20Q52 31 9 12T-62 6Z"/></g>';
const art = {
  diplomacy: `${globe}<g class="orbit"><ellipse fill="none" stroke="#ffdb7c" stroke-width="3" rx="126" ry="47"/><circle cx="126" r="9" fill="#fff8bf"/></g>`,
  health: `${heart}<path class="pulse-line" fill="none" stroke="#eaffed" stroke-width="7" stroke-linejoin="round" d="M-147 4h100l17-22L-9 28 15-45 34 4h113"/>`,
  nature: `<g transform="translate(-78 21) scale(.7)">${tree}</g>${tree}<g transform="translate(85 30) scale(.6)">${tree}</g><g class="plume">${leaf}</g>`,
  education: book,
  science: '<circle class="heartbeat" r="14" fill="#ffe584"/><g class="orbit" stroke="#83e9dc" stroke-width="3" fill="none"><ellipse id="atom" rx="100" ry="32"/><use xlink:href="#atom" transform="rotate(60)"/><use xlink:href="#atom" transform="rotate(120)"/><circle cx="100" r="8" fill="#fff"/></g>',
  sea: '<g class="swell"><path fill="#f7df9b" d="M-8-92V4h-83ZM3-68V4h64Z"/><path fill="#ed795c" d="M-99 14H96L65 48H-72Z"/></g><path class="tide" stroke-dasharray="62 18" stroke="#70d9ec" stroke-width="5" d="M-143 48h286M-123 65h246"/>',
  air: wings,
  press: '<rect x="-82" y="-63" width="164" height="127" rx="9" fill="#f6eccf"/><path fill="#e77052" d="M-65-48H65v18H-65z"/><path fill="#4774a4" d="M-65-17h49v58h-49z"/><path class="pulse-line" stroke="#1a3f61" stroke-width="7" d="M-1-13h66M-1 3h66M-1 19h66M-1 35h66"/>',
  heritage: '<g class="spin"><rect x="-66" y="-66" width="132" height="132" rx="14" fill="url(#kawung)" stroke="#ffce8e" stroke-width="6"/></g>',
  music: '<use xlink:href="#sound" transform="translate(-103 0) scale(2)"/><use class="note-up" xlink:href="#music-note" x="-58" y="-23" fill="#ffee97"/>',
  sport: '<g class="spin"><circle r="75" fill="#f6f4dc"/><path fill="#193752" d="M0-30l30 21-11 36h-38L-30-9zM-18-70H18L0-51zM-74-20l21 6-13 26zM74-20 53-14l13 26zM-55 48l23-2 5 23zM55 48l-23-2-5 23z"/></g>',
  faith: `${flame}<path fill="#fff1cf" d="M-22-16h44v90h-44z"/><path fill="#ebbe69" d="M-55 70H55v10H-55z"/>`,
  crescent: `<path fill="#fbd582" d="M39-76A84 84 0 1 0 85 30A71 71 0 0 1 39-76Z"/><g class="twinkle"><use xlink:href="#sparkle" x="39" y="-28" fill="#fffac3"/></g><use class="sway" xlink:href="#lantern" x="119" y="-71"/>`,
  christmas: `${tree}<use class="twinkle" xlink:href="#sparkle" y="-82" fill="#ffd86a"/><path fill="#ff7379" d="M-17-27h11v11h-11zm41 28h11v11H24zm-62 4h11v11h-11z"/>`,
  lantern: '<g class="sway"><rect x="-26" y="-83" width="52" height="161" rx="9" fill="#f6c05d"/><rect x="-60" y="-62" width="120" height="119" rx="43" fill="#ed504f"/><ellipse rx="27" ry="58" fill="#fa7555"/><use xlink:href="#sparkle" fill="#ffecac"/></g>',
  independence: flag,
  memorial: `${flame}<path fill="#e8e2d6" d="M-15-13H15L32 59H-32ZM-57 60H57V76H-57Z"/><path fill="#c76163" d="M-67 76H67v7H-67z"/>`,
  civic: '<g fill="#f1d4a6"><path d="M-102-29L0-80 102-29ZM-87 50H87v12H-87zM-103 67h206v11h-206z"/><path stroke="#f1d4a6" stroke-width="15" d="M-66-20v64m44-64v64m44-64v64m44-64v64"/></g><use class="twinkle" xlink:href="#sparkle" y="-49" fill="#a97556"/>',
  justice: '<path stroke="#e7c180" stroke-width="8" d="M0-65V68M-51 70H51"/><g class="spring" fill="#ffd88f"><path fill="none" stroke="#ffdc9b" stroke-width="4" d="M-86-46H86M-60-46l-33 62h66zM60-46L27 16h66z"/><path d="M-93 16a33 26 0 0 0 66 0ZM27 16a33 26 0 0 0 66 0Z"/></g>',
  labor: gear,
  birthday: `${flame}<path fill="#ffbb85" d="M-76-5H76V65H-76Z"/><path fill="#fff0dc" d="M-76-9H76v25H-76zM-76 40H76v9H-76z"/><path fill="#c277a5" d="M-6-23H6V0H-6z"/>`,
  family: `${heart}<g fill="#ffe4ba"><circle cx="-84" cy="-33" r="22"/><circle cx="84" cy="-33" r="22"/><path d="M-115 58V25a31 31 0 1 1 62 0v33zM53 58V25a31 31 0 1 1 62 0v33z"/></g>`,
  earth: `${globe}<g class="orbit"><use xlink:href="#sparkle" fill="#a9f6a5" x="93"/></g>`,
  stars: `${burst}<g transform="translate(-119 24) scale(.68)">${burst}</g><g transform="translate(102 -32) scale(.58)">${burst}</g>${spark}`,
  food: `<g class="spring">${leaf}</g><path stroke="#ffd779" stroke-width="8" stroke-linecap="round" d="M-60 66l-30-98m14 45-22-7m17-8 15-20m-20 4-20-7M60 66l30-98M76 13l22-7M81-2 66-22m20 4 20-7"/>`,
  travel: '<path fill="none" stroke="#80d8d8" stroke-width="5" class="travel-line" d="M-118 37Q-47-108 6 0T118-37"/><use xlink:href="#pin" x="-118" y="37"/><use xlink:href="#pin" x="118" y="-37"/>',
  quiet: '<circle r="75" fill="#e9ca97"/><path fill="#243750" d="M-112 83h224L30 5 4 21-39-15Z"/>',
};

export function illustration(key, theme, label) {
  if (key === 'islands') return atlas(label);
  if (label.includes('Catur')) return '<path fill="#ffe7b8" d="M-65 80h130V63H50V46H-49v17h-16zM-37 40C-26 4 7 3 5-36L-53 5-71-7l33-61 43-18 29 19Q69-38 43 40Z"/><circle class="twinkle" cx="-23" cy="-53" r="7" fill="#173449"/>';
  if (label.includes('Telur')) return '<ellipse class="spring" rx="65" ry="78" fill="#fff4d8"/><circle class="heartbeat" cy="13" r="35" fill="#ffab46"/>';
  if (/Radio|Telekomunikasi|Telkom|Indosat|Satelit/.test(label)) return '<g fill="none" stroke="#96dced" stroke-width="5"><circle class="radar" cy="-25" r="47"/><circle class="radar" style="animation-delay:-1.6s" cy="-25" r="47"/><path d="M-33 71L0-26 33 71M-22 45h44l-33-39h22L-22 45"/></g><circle cy="-25" r="10" fill="#ffb068"/>';
  if (/Televisi|Film/.test(label)) return '<rect x="-103" y="-64" width="206" height="126" rx="13" fill="#85bde5"/><rect x="-93" y="-54" width="186" height="106" fill="#0a233d"/><path class="heartbeat" fill="#ffbd7d" d="M-17-31L34 0-17 30Z"/><path fill="#91b3cf" d="M-9 62H9v11h29v7h-76v-7h29z"/>';
  if (/Hari Air |Hari Tani|Bambu/.test(label)) return label.includes('Air ') ? '<path class="swell" fill="#69c9f2" d="M0-90Q-120 65 0 80Q120 65 0-90"/>' : `<g class="spring">${leaf}</g>`;
  if (/Pancasila/.test(label)) theme = 'pancasila';
  if (/Hari Pos |Filateli/.test(label)) return '<g class="spring"><rect x="-90" y="-56" width="180" height="112" rx="8" fill="#ffdfa1"/><path fill="none" stroke="#b67954" stroke-width="5" d="M-87-51L0 14 87-51"/><circle r="16" fill="#ed6756"/></g>';
  if (/Hari (Puisi|Bahasa|Dongeng|Arsip)/.test(label)) return book;
  if (/Matematika/.test(label)) return '<text class="spring" fill="#c5f4fc" font-family="serif" font-size="92" text-anchor="middle" y="25">π ≈ 3,14</text>';
  if (/Keantariksaan/.test(label)) return art.science;
  if (/Hari Pohon|Menanam Pohon|Mangrove/.test(label)) return `<g transform="translate(0 77)"><g class="grow"><g transform="translate(0 -77)">${tree}</g></g></g>`;
  if (key === 'diplomacy' && label.includes('Indonesia dan ')) {
    const partner = label.split('Indonesia dan ')[1].replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    return art.diplomacy + `<text x="0" y="95" font-size="16" fill="#fff4cd" text-anchor="middle">Indonesia · ${partner}</text>`;
  }
  if (theme === 'vesak') return '<g class="heartbeat" fill="#ffb0cf"><path d="M0 50Q-52 12 0-83Q52 12 0 50M-6 60Q-86 52-86-39Q-10-16-6 60M6 60Q86 52 86-39Q10-16 6 60"/></g>';
  if (theme.startsWith('eid-')) return art.crescent + '<use class="sway" xlink:href="#ketupat" x="-118" y="-27"/>';
  if (theme === 'pancasila') return '<path class="heartbeat" fill="#ffd679" d="M0-86 23-28 88-26 37 14 55 77 0 42-55 77-37 14-88-26-23-28Z"/>';
  if (theme === 'easter') return '<ellipse class="heartbeat" rx="54" ry="76" fill="#c6acf8"/><path fill="none" stroke="#f9e3a2" stroke-width="11" d="M-52 0l26-21L0 0l26-21L52 0M-44 37h88"/>';
  if (theme === 'ascension') return '<g class="spring"><path fill="#f9edd1" d="M-10-83H10v28h30v19H10v80h-20v-80h-30v-19h30Z"/><path fill="#c3e7ff" d="M-89 67a25 25 0 0 1 38-32 52 52 0 0 1 102 0 25 25 0 0 1 38 32Z"/></g>';
  if (key === 'default') return '';
  if (!art[key]) throw new Error(`Ilustrasi belum tersedia: ${key}`);
  return art[key];
}
