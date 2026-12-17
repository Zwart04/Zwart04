// Satu petak gambar = 2 px. Setiap adegan digambar hanya saat daerahnya terpilih.
const scene = (title, art) => ({ title, svg: `<g transform="scale(2)" shape-rendering="crispEdges">${art}</g>` });
const p = (fill, d) => `<path fill="${fill}" d="${d}"/>`;
const at = (x, y, art) => `<g transform="translate(${x} ${y})">${art}</g>`;
const motion = (name, art) => `<g class="${name}">${art}</g>`;
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
const row = (x, y, w, h, n, step) => repeat(n, i => `M${x+i*step} ${y}h${w}v${h}h-${w}Z`);
const cream = '#fff0c5', gold = '#ffc563', rust = '#cf6249', ink = '#192b42';
const stone = '#9ebac5', shade = '#4a6a81', wood = '#975139', straw = '#e49a4a';

const sun = (x, y) => at(x, y,
  p('#ff9963', 'M-5-10H5V-8H8V-5H10V5H8V8H5V10H-5V8H-8V5H-10V-5H-8V-8H-5Z') +
  p('#ffdc88', 'M-5-10H5V-8H8V-5H10V0H-10V-5H-8V-8H-5ZM-9 2H9V4H-9Z'));
const star = (x, y) => at(x, y, motion('twinkle', p(cream, 'M-1-4H1V-1H4V1H1V4H-1V1H-4V-1H-1Z')));
const cloud = (x, y) => at(x, y, motion('spring', p('#c0e4e5', 'M-13 0H-8V-2H-5V-5H2V-3H6V-1H12V1H-13Z')));
const birds = (x, y) => at(x, y, motion('spring', p(cream, 'M-8 0H-5V2H-3V0H0V2H-2V4H-6V2H-8ZM3-5H5V-4H7V-5H9V-3H7V-2H5V-3H3Z')));
const flag = (x, y) => at(x, y, p(stone, 'M0 0H1V17H0Z') + motion('heartbeat',
  p('#ff594f', 'M1 0H8V1H15V5H1Z') + p('#fff8e2', 'M1 4H8V5H15V9H8V8H1Z')));
const lawn = () => p('#1b5351', 'M-48 32H48V37H41V40H28V42H-30V40H-42V37H-48Z') +
  p('#88c86b', 'M-48 32H48V35H-48ZM-37 37H-16V38H-37ZM24 36H39V38H24Z');
const tree = (x, y) => at(x, y, p(wood, 'M-1-10H2V0H-1Z') +
  p('#217a66', 'M-6-8V-15H-4V-18H3V-16H5V-13H7V-7H4V-5H-4V-8Z') +
  p('#92d36a', 'M-6-10V-15H-4V-18H3V-16H5V-14H0V-12H-3V-10Z'));
const lake = () => p('#1a8399', 'M-50 20H50V29H46V35H38V39H24V42H-22V40H-34V36H-44V31H-50Z') +
  p('#54cec8', 'M-50 20H50V22H-50ZM-47 28H-30V30H-47ZM27 33H43V35H27ZM-28 37H-8V39H-28ZM-4 32H11V33H-4Z') +
  motion('twinkle', p(cream, 'M-35 25H-21V26H-35ZM14 28H34V30H14ZM-6 38H13V39H-6Z'));
const ridge = () => p('#347388', 'M-50 24V0H-45V-4H-40V-11H-35V-15H-29V-10H-23V-6H-18V-12H-13V-17H-8V-23H-1V-27H6V-20H10V-14H16V-8H24V-4H29V-9H34V-14H41V-9H45V-4H50V24Z') +
  p('#58a9a4', 'M-50 3V0H-45V-4H-40V-11H-35V-15H-29V-10H-34V-4H-38V1H-44V3ZM-18 0V-12H-13V-17H-8V-23H-1V-27H6V-20H0V-16H-5V-10H-11V-4H-15V0Z') +
  p('#21575c', 'M-50 8H-42V5H-32V1H-23V5H-15V10H-8V15H2V11H10V5H18V2H27V6H34V9H41V5H50V24H-50Z');

function monas() {
  return sun(-25,-19) + cloud(28,-26) +
    p('#295575', 'M-47 32V10H-39V2H-36V-3H-32V2H-29V16H-24V8H-15V32ZM14 32V12H21V-1H25V-5H30V-1H33V15H38V6H44V12H47V32Z') +
    p('#79b1c2', row(-37,6,2,7,2,4) + row(23,3,2,7,2,4) + row(40,10,2,8,2,3)) + lawn() +
    tree(-40,32) + tree(40,32) + p(stone, 'M-6-23H6V12H8V22H-8V12H-6Z') +
    p(cream, 'M-6-23H1V21H-8V12H-6Z') + p('#6b8399', 'M-8-24H8V-20H-8ZM-11-27H11V-24H-11Z') +
    p(cream, 'M-11-28H11V-26H-11ZM-6-31H6V-28H-6Z') +
    motion('heartbeat', p('#f48039', 'M-3-31V-33H-5V-38H-3V-36H-2V-41H1V-45H3V-40H5V-37H6V-34H4V-31Z') +
      p('#ffde56', 'M-3-31V-34H-1V-38H1V-42H2V-36H4V-33H2V-31Z')) + star(10,-38) +
    p(stone, 'M-30 17H30V20H25V23H21V26H18V31H28V34H-28V31H-18V26H-21V23H-25V20H-30Z') +
    p(cream, 'M-30 16H30V19H-30ZM-25 20H8V22H-22V24H-16V26H-19V24H-22V22H-25ZM-28 30H28V32H-28Z') +
    p(shade, row(-16,26,3,4,7,5)) + p('#e8c98c', 'M-13 34H13V36H17V38H21V40H-21V38H-17V36H-13Z');
}

function sasak() {
  return sun(-30,-28) +
    p('#326386', 'M-51 11V-4H-45V-8H-40V-12H-32V-17H-27V-21H-20V-26H-13V-23H-4V-26H3V-31H9V-35H15V-39H20V-33H24V-27H28V-22H33V-17H37V-12H44V-7H50V11Z') +
    p('#68b4b4', 'M-45-4V-8H-40V-12H-32V-17H-27V-21H-20V-26H-13V-23H-4V-26H3V-31H9V-35H15V-39H20V-33H16V-30H12V-25H8V-22H0V-19H-10V-16H-16V-20H-22V-15H-28V-11H-35V-7H-40V-4Z') +
    p('#39857c', 'M-51 28V5H-46V0H-40V-5H-28V-1H-18V4H22V-1H29V-7H36V-10H40V-6H45V-2H50V28Z') +
    cloud(36,-35) + birds(-40,-9) + lawn() + tree(-43,32) + tree(43,32) +
    p(wood, 'M-23 8H23V25H20V33H15V25H-15V33H-20V25H-23Z') +
    p('#482638', 'M-26 9H26V14H-26ZM-26 22H26V25H-26ZM-21 26H-14V28H-21ZM14 26H21V28H14Z') +
    p(straw, row(-21,14,3,7,9,5)) + p('#542e2a', 'M-32 16V9H-30V1H-27V-5H-22V-10H-16V-14H-9V-17H9V-14H16V-10H22V-5H27V1H30V9H32V16H25V13H20V10H13V8H-13V10H-20V13H-25V16Z') +
    p('#efaf54', 'M-34 15V7H-32V0H-29V-6H-25V-11H-19V-15H-12V-18H-5V-20H5V-18H12V-15H19V-11H25V-6H29V0H32V7H34V15H30V12H25V8H20V5H14V3H-14V5H-20V8H-25V12H-30V15Z') +
    p('#bc713d', 'M5-18H12V-15H19V-11H25V-6H29V0H32V7H34V15H30V12H27V5H24V0H19V-5H15V-10H10V-14H5ZM-17-4H-14V2H-17ZM-25 1H-22V6H-25ZM-30 6H-28V10H-30Z' + row(-10,-6,2,6,6,4)) +
    p('#ffe191', 'M-31 1V-3H-28V-7H-24V-11H-19V-15H-12V-18H-5V-20H5V-17H-4V-15H-10V-12H-16V-9H-21V-5H-25V-1H-28V1Z') +
    p('#613634', 'M-3-19V-23H-1V-21H1V-23H3V-19ZM-7 9H7V23H-7Z') + p(ink,'M-5 11H5V22H-5Z') +
    p(wood, 'M-7 24H7V28H9V32H11V36H-11V32H-9V28H-7Z') + p(gold, 'M-7 23H7V25H-7ZM-9 28H9V30H-9ZM-11 33H11V35H-11Z');
}

function waeRebo() {
  const house = (x, y, size) => at(x, y,
    p('#663937', `M-1-${size*10+5}H1V0H-1Z`) +
    repeat(5, i => {
      const w = size*(i+1);
      const top = (i-5)*size*2;
      return p('#aa603c', `M-${w} ${top}H${w}v${size}h2v${size}H-${w+2}v-${size}h2Z`) +
        p('#e6a653', `M-${w} ${top}H0v${size*2}H-${w+2}v-${size}h2Z`) +
        p('#754039', `M-${w+2} ${top+size*2-2}H${w+2}v2H-${w+2}Z`) +
        p('#ffd17b', `M-${w} ${top}H${w}v1H-${w}Z`);
    }) + p(ink, `M-${size} 0v-${size*2}h${2*size}V0Z`));
  return sun(27,-23) + ridge() + cloud(-32,-35) + lawn() +
    p('#4e996d','M-48 21H48V32H-48Z') + house(-31,24,3) + house(31,24,3) + house(0,34,6) +
    p('#ffc66c', 'M-6 35H6V37H10V39H13V42H-13V39H-10V37H-6Z');
}

function meru() {
  const tower = (x, y, n) => at(x, y, p(wood, `M-5 0V-${7*n+6}H5V0Z`) +
    p(gold, `M-1-${7*n+10}H1V0H-1Z`) + repeat(n, i => {
      const w = 5 + i, top = (i-n)*7 - 6;
      return p(ink, `M-4 ${top}H4v2H${w-2}v2H${w}v1h2v2H-${w+2}v-2h2v-1h2v-2H-4Z`) +
        p('#798490', `M-4 ${top}H1v1H-3v2H-${w-1}v2h-2v-2h2v-2H-4Z`);
    }) + p('#e7954c','M-7-6H7V0H-7Z') + p(ink,'M-3-5H3V0H-3Z'));
  return sun(23,-28) + ridge() + birds(-37,-34) + lake() + tree(35,22) +
    p('#216659','M-41 21H41V25H36V27H-35V25H-41Z') +
    p('#8d9392','M-35 16H32V23H-35Z') + p(cream,'M-35 16H32V18H-35ZM-30 21H28V22H-30Z') +
    tower(-12,16,7) + tower(16,16,4) + star(-4,-38) +
    p('#22566a','M-25 28H1V30H-25ZM-21 32H-3V34H-21ZM-18 36H-7V37H-18ZM9 28H24V30H9Z');
}

function prambanan() {
  const spire = (x, y, n) => at(x, y,
    p(gold, `M-1-${n*8+26}H1v6H-1Z`) + repeat(n, i => {
      const w = 4 + 2*i, top = (i-n)*8 - 21;
      return p('#685060', `M-${w-2} ${top}H${w-2}v3h2v5H-${w}v-5h2Z`) +
        p('#cc8460', `M-${w-2} ${top}H1v6H-${w}v-3h2Z`) +
        p('#f2bb78', `M-${w} ${top+4}H${w}v2H-${w}Z`);
    }) + p('#865a59','M-11-22H11V-6H14V0H-14V-6H-11Z') +
    p('#ecab69','M-11-21H0V-6H-11ZM-14-7H14V-5H-14ZM-15-2H15V0H-15Z') +
    p(ink,'M-5-6V-15H-3V-17H-1V-19H1V-17H3V-15H5V-6Z'));
  return sun(-22,-22) + birds(28,-34) + lawn() + spire(-30,29,4) + spire(30,29,4) + spire(0,34,6) +
    p('#fadd9e','M-6 28H6V30H-6ZM-8 32H8V34H-8ZM-10 36H10V38H-10Z');
}

function tugu() {
  return sun(26,-22) + ridge() + lawn() + tree(-35,32) + tree(38,32) +
    p(cream,'M-2-28H2V-21H4V-11H6V-4H8V10H13V26H17V31H24V35H-24V31H-17V26H-13V10H-8V-4H-6V-11H-4V-21H-2Z') +
    p(stone,'M2-21H4V-11H6V-4H8V10H13V26H17V31H24V35H6V26H3V-4H1V-11H0V-21Z') +
    p(gold,'M-1-41H1V-36H3V-31H5V-28H-5V-31H-3V-36H-1ZM-5-25H5V-22H-5ZM-7-12H7V-9H-7ZM-10-5H10V-2H-10ZM-12 7H12V10H-12ZM-16 24H16V27H-16ZM-22 30H22V32H-22Z') +
    p(wood,'M-2-2H2V7H-2ZM-6 12H6V22H-6Z') + p(gold,'M-1 13H1V15H3V19H1V21H-1V19H-3V15H-1Z') + star(-7,-36);
}

function sate() {
  return sun(-29,-24) + cloud(29,-33) + lawn() +
    p(cream,'M-45 5H45V32H-45ZM-18-8H18V6H-18ZM-10-20H10V-7H-10Z') +
    p(stone,'M-45 7H45V10H-45ZM-45 18H45V20H-45ZM-45 29H45V32H-45ZM-18-7H18V-4H-18Z') +
    p('#382d3b','M-47 7V4H-42V1H-37V-2H-18V-8H-22V-10H-17V-12H-13V-14H13V-12H17V-10H22V-8H18V-2H37V1H42V4H47V7ZM-15-19V-21H-10V-23H-6V-25H-2V-27H2V-25H6V-23H10V-21H15V-19Z') +
    p('#925050','M-45 4H45V6H-45ZM-16-11H16V-9H-16ZM-9-22H8V-21H-9Z') +
    p(gold,'M-1-44H1V-26H-1Z' + repeat(6, i => `M-2 ${-43+3*i}h4v2h-4Z`)) + star(7,-39) +
    p(ink, row(-8,-18,2,4,4,5) + row(-40,11,3,6,14,6) + row(-40,21,3,7,14,6)) +
    p(cream,'M-17-5H17V32H-17Z') + p(shade,row(-14,-2,4,11,5,6) + row(-14,14,3,13,5,6)) +
    p(ink,'M-5 30V17H-3V15H3V17H5V30Z') + p(stone,'M-17 10H17V12H-17ZM-12 29H12V31H-12ZM-15 33H15V35H-15Z') + tree(-43,33) + tree(43,33);
}

function heroes() {
  return sun(-21,-20) + cloud(26,-29) + lawn() + flag(-33,-7) +
    p('#67a9b9','M9 31V26H14V21H19V16H24V11H29V16H34V21H39V26H44V31Z') +
    p('#b9eddf','M10 27H43V29H10ZM16 22H37V24H16ZM21 17H32V19H21ZM25 13H27V31H25Z') +
    p(stone,'M-4-42H4V-29H5V-15H7V0H9V14H12V25H16V30H23V34H-23V30H-16V25H-12V14H-9V0H-7V-15H-5V-29H-4Z') +
    p('#fff8db','M-4-42H0V25H-12V14H-9V0H-7V-15H-5V-29H-4ZM-16 25H16V28H-16ZM-23 30H23V32H-23Z') +
    p('#cae3dd',repeat(10, i => `M-${4+Math.floor(i/2)} ${i*6-37}H${4+Math.floor(i/2)}v1H-${4+Math.floor(i/2)}Z`)) +
    p(gold,'M-2 10H2V13H4V15H2V18H-2V15H-4V13H-2Z') + tree(-43,33) + tree(43,33);
}

function gadang() {
  return sun(-25,-22) + ridge() + lawn() + tree(-30,33) + tree(33,33) +
    p(cream,'M-15-20H15V24H18V29H22V34H-22V29H-18V24H-15Z') +
    p(stone,'M8-20H15V24H18V29H22V34H12V29H8ZM-16 1H16V4H-16ZM-16 12H16V15H-16ZM-19 24H19V27H-19Z') +
    p(ink,'M-23-41H-21V-37H-17V-34H-14V-31H-8V-29H8V-31H14V-34H17V-37H21V-41H23V-33H21V-29H19V-22H22V-19H-22V-22H-19V-29H-21V-33H-23Z') +
    p(rust,'M-21-35H-18V-32H-14V-29H-9V-27H9V-29H14V-32H18V-35H21V-31H18V-27H16V-23H-16V-27H-18V-31H-21Z') +
    p(gold,'M-23-42H-21V-38H-23ZM21-42H23V-38H21ZM-21-23H21V-21H-21Z') +
    p(ink,'M-10-14H-7V-17H7V-14H10V-5H7V-2H-7V-5H-10Z' + row(-10,5,4,6,3,8) + row(-10,16,4,7,3,8)) +
    p(cream,'M-8-13H-5V-15H5V-13H8V-6H5V-4H-5V-6H-8Z') + p(ink,'M-5-10H1V-8H-5Z') +
    at(0,-10,motion('spin',p(rust,'M-1-6H1V6H-1Z') + p(cream,'M-1 1H1V6H-1Z'))) + star(26,-34);
}

function ampera() {
  const tower = x => at(x,0,
    p('#8d3744','M-8 26V-31H8V26H3V-16H-3V26Z') + p('#fa6044','M-8 25V-32H6V25H3V-17H-5V25Z') +
    p('#ffb055','M-8-31H8V-29H-8ZM-8-26H8V-24H-8ZM-8-21H8V-19H-8Z') +
    p(ink, row(-6,-29,3,3,3,4) + row(-6,-24,3,3,3,4)) + p(stone,'M-10 22H10V26H-10Z') + star(0,-35));
  return sun(1,-16) + birds(-39,-25) + lake() +
    p('#446781', 'M-50 20V4H-41V9H-33V1H-28V8H-4V0H3V4H7V12H32V3H39V-1H46V9H50V20Z') +
    p(ink,'M-51 9H51V15H-51Z') + tower(-24) + tower(24) +
    p('#ef593e','M-51 7H51V11H-51ZM-51 13H51V15H-51Z') + p(cream, row(-50,6,2,2,21,5)) +
    at(-1,24,motion('spring',p(gold,'M-9 0H6V3H-9Z') + p(cream,'M-7-4H2V0H-7Z') + p(ink,'M-14 2H13V4H10V6H-10V4H-14Z')));
}

function pinisi() {
  return sun(34,-24) + birds(-31,-29) + lake() +
    p(wood,'M-21-32H-19V21H-21ZM12-40H14V21H12ZM-40 12H42V17H39V21H34V25H-31V22H-36V18H-40Z') +
    p('#e48849','M-45 10H-32V13H34V10H46V13H41V16H-40V13H-45ZM-36 19H38V21H-36Z') +
    p(cream,'M-39 9V4H-36V-1H-33V-7H-30V-13H-27V-19H-24V9ZM-17-27H-11V-23H-6V-20H-3V-13H-17ZM-17-11H-3V-7H0V0H3V9H-17ZM-10-28V-31H-3V-33H8V-12H3V-17H0V-21H-4V-25H-7V-28ZM16-33H19V-28H22V-23H25V-17H28V-12H31V-7H34V-2H37V3H40V9H16Z') +
    p('#ffbd66','M-17-16H-3V-13H-17ZM-17 5H3V9H-17ZM16 5H40V9H16ZM16-4H32V-2H16Z') +
    p(ink,row(-30,16,3,2,11,6)) + flag(13,-42);
}

function honai() {
  return sun(30,-28) + ridge() + cloud(-31,-31) + lawn() + tree(-42,33) + tree(42,33) +
    p(wood, 'M-29 5H29V32H-29Z') + p(straw,row(-27,12,3,19,11,5)) +
    p('#422639','M-8 33V19H-6V16H6V19H8V33ZM-31 10H31V14H-31Z') +
    p('#ae663b','M-38 12V4H-35V-3H-31V-9H-26V-14H-20V-18H-13V-21H-5V-24H5V-21H13V-18H20V-14H26V-9H31V-3H35V4H38V12Z') +
    p('#efaa51','M-38 9V4H-35V-3H-31V-9H-26V-14H-20V-18H-13V-21H-5V-24H5V-21H11V-17H15V-13H20V-8H24V-2H27V4H29V9Z') +
    p('#ffdb80','M-35 0V-3H-31V-9H-26V-14H-20V-18H-13V-21H-5V-24H5V-21H-3V-18H-9V-15H-15V-12H-22V-7H-27V-2H-31V0Z' + row(-33,4,2,5,11,6) + row(-21,-4,2,5,8,6) + row(-12,-11,2,4,5,6)) +
    p(wood,'M-3-23V-28H-1V-26H1V-28H3V-23Z') + p('#ffcb81','M-9 32H9V35H-9ZM-14 37H14V39H-14Z');
}

function cenderawasih() {
  return p(wood,'M-47 19H-10V16H9V13H22V9H36V6H48V10H37V13H24V17H12V20H-8V23H-47Z') +
    p('#75cd77','M-42 18V14H-46V10H-48V5H-40V8H-36V13H-34V18ZM-31 24H-22V28H-26V32H-35V28H-31ZM37 5V-1H41V-5H49V1H45V5Z') +
    motion('sway',p('#ff8042','M-5-4H10V-10H17V-15H23V-21H28V-26H32V-32H36V-22H34V-15H30V-9H26V-4H32V-9H37V-14H42V-18H46V-8H43V-2H39V3H32V8H25V13H12V10H0Z') +
      p(gold,'M-1-4H8V-10H14V-16H19V-23H23V-29H26V-38H29V-24H26V-17H23V-10H19V-4H14V1H-1ZM10 3H20V-2H26V-8H32V-14H37V-21H40V-28H43V-16H40V-8H36V-2H32V3H26V6H10Z') +
      p(cream,'M-1-4H5V-14H9V-21H13V-31H15V-19H12V-12H9V-6H6V-2H-1ZM20 8H28V5H33V1H38V-5H41V-2H39V3H35V7H30V10H20Z')) +
    p(stone,'M-19 9H-16V17H-13V19H-22V17H-19ZM-7 10H-4V15H0V17H-10V15H-7Z') +
    p('#963e3f','M-31-16H-14V-11H-6V-7H5V1H1V6H-5V11H-21V8H-26V3H-29V-6H-31Z') +
    p('#e57849','M-16-7H-5V-4H1V0H-3V4H-13V1H-18V-4H-16Z') +
    p('#1b957a','M-32-16H-18V-12H-21V-5H-25V-1H-29V-6H-32Z') +
    p(gold,'M-35-14V-21H-31V-24H-22V-21H-18V-18H-16V-12H-21V-15H-26V-17H-31V-14Z') +
    p(ink,'M-36-17H-26V-11H-31V-9H-36Z') + p(cream,'M-46-12H-41V-15H-35V-11H-46ZM-32-16H-30V-14H-32Z') + star(-13,-27);
}

function karst() {
  const rock = (x, y, w) => at(x, y,
    p('#305366', `M-${w+4} 0V-${w}h3V-${w*2}h3V-${w*3}H${w-3}v${w}h4v${w}h3V0Z`) +
    p('#8eb69d', `M-${w+4} 0V-${w}h3V-${w*2}h4V-6h3V0Z`) +
    p('#20765a',`M-${w+4}-${w}v-${w+3}h3v-${w-3}h5v-4H${w-4}v4h4v${w}h3v${w-3}h-6v-4H0v5Z`) +
    p('#a7da6b',`M-${w+3}-${w+6}v-${w-4}h3v-${w-2}h4v-4H${w-4}v4H1v4H-4v4h-4v4Z`) +
    p('#86f0d9',`M-${w+5} 0H${w+5}v2H-${w+5}Z`));
  return sun(-20,-27) + birds(22,-38) + p('#268e97','M-50 2H50V24H-50Z') + lake() +
    rock(-4,5,10) + rock(23,14,9) + rock(-30,22,14) + rock(31,31,12) + rock(-5,33,6);
}

function bromo() {
  return sun(28,-25) + ridge() + cloud(-31,-33) +
    p('#b86f57','M-49 30V24H-44V19H-36V14H-30V9H-25V3H-22V-4H-18V-9H-13V-7H-8V-4H0V-7H8V-11H14V-6H18V2H22V10H29V16H35V20H42V25H48V30Z') +
    p('#f6ae6c','M-49 30V24H-44V19H-36V14H-30V9H-25V3H-22V-4H-18V-9H-13V-7H-8V-4H0V-7H8V-11H14V-6H9V-2H3V1H-4V8H-9V14H-13V21H-19V27H-25V30H-34V27H-29V21H-23V17H-19V10H-16V4H-14V-1H-18V4H-21V10H-25V15H-30V19H-35V24H-40V30Z') +
    p('#714b55','M7 0H11V8H16V13H20V20H26V26H30V30H22V26H17V21H13V14H9V7H7ZM-3 30V22H1V12H4V23H7V30Z') +
    at(-3,-7,`<g transform="scale(.5)">${motion('plume',p('#e6ede4','M-4 0V-8H-10V-12H-16V-20H-10V-26H2V-22H8V-14H4V-10H10V-4H4V0Z'))}</g>`) +
    p('#db945d','M-48 30H48V34H37V37H22V40H-21V37H-38V34H-48Z') + p(cream,'M-34 31H-9V32H-34ZM-8 35H16V36H-8ZM15 31H37V32H15Z');
}

function borobudur() {
  const bell = (x, y) => at(x,y,p('#9b817c','M-1-21H1V-14H4V-11H6V-8H8V-3H10V0H-10V-3H-8V-8H-6V-11H-4V-14H-1Z') +
    p('#f9c986','M-1-21H0V-13H-3V-10H-5V-6H-7V-3H-8V-8H-6V-11H-4V-14H-1ZM-10-3H10V-1H-10Z') +
    p('#483947',row(-4,-10,2,2,3,3) + row(-5,-6,2,2,4,3)));
  return sun(25,-26) + ridge() + birds(-31,-35) +
    p('#937871','M-47 36V24H-37V8H-23V-5H23V8H37V24H47V36Z') +
    p('#604956','M-11-4V-12H-9V-17H-6V-21H-3V-25H-1V-39H1V-25H3V-21H6V-17H9V-12H11V-4Z') +
    p('#f3bc80','M-11-5V-12H-9V-17H-6V-21H-3V-25H-1V-39H0V-20H-3V-16H-5V-11H-7V-5ZM-23-5H23V-2H-23ZM-37 8H37V11H-37ZM-47 24H47V27H-47ZM-47 34H47V37H-47Z') +
    repeat(3,i => bell(-24+24*i,8)) + repeat(4,i => bell(-35+23*i,24)) + p(ink,row(-44,28,4,5,13,7)) +
    p('#dca36d','M-3 12H3V19H6V27H10V34H13V39H-13V34H-10V27H-6V19H-3Z') + p(cream,repeat(6,i => `M-${2+2*i} ${16+4*i}H${2+2*i}v1H-${2+2*i}Z`));
}

function mosque() {
  const dome = (x, y) => at(x,y,p(gold,'M-1-23H1V-13H-1Z') +
    p(ink,'M-11 0V-9H-8V-12H-5V-15H-2V-18H2V-15H5V-12H8V-9H11V0Z') +
    p('#657996','M-10-2V-8H-7V-11H-4V-14H-1V-11H-3V-8H-6V-2Z') + p(gold,'M-12-1H12V1H-12Z'));
  const tower = x => at(x,30,p(cream,'M-3 0V-53H3V0ZM-5-39H5V-36H-5ZM-5-47H5V-44H-5Z') +
    p(ink,'M-4-53V-58H-2V-62H2V-58H4V-53ZM-1-50H1V-47H-1ZM-1-42H1V-39H-1Z') + p(gold,'M-1-67H1V-62H-1Z'));
  return sun(-19,-22) + lawn() + tower(-44) + tower(44) + dome(-26,5) + dome(26,5) + dome(0,-10) + star(6,-34) +
    p(cream,'M-39 32V5H-14V-9H14V5H39V32Z') + p(stone,'M-39 8H39V10H-39ZM-16-6H16V-4H-16ZM-40 30H40V33H-40Z') +
    p(ink,row(-10,-1,3,6,5,4) + repeat(5,i => `M${-36+i*15} 30v-12h2v-3h2v-2h3v2h2v3h2v12Z`)) + p(gold,'M-12 32H12V34H-12ZM-16 36H16V38H-16Z');
}

function lighthouse() {
  return sun(-27,-18) + birds(29,-20) + lake() +
    p('#6a8289','M-44 25V20H-39V15H-34V11H-22V15H-14V20H12V14H19V11H28V14H33V17H39V22H43V25Z') +
    p('#ddc6a0','M-39 20V15H-34V11H-22V15H-30V20ZM14 20V14H19V11H28V14H21V20ZM-44 24H42V27H-44Z') +
    p(stone,'M-7-23H7V-9H9V5H11V18H14V24H-14V18H-11V5H-9V-9H-7Z') +
    p('#fffbe1','M-7-23H1V24H-14V18H-11V5H-9V-9H-7Z') +
    p(ink,'M-11-24H11V-21H-11ZM-7-34H7V-24H-7ZM-9-34V-36H-5V-38H-2V-42H2V-38H5V-36H9V-34ZM-3 24V14H3V24Z' + repeat(3,i => `M-2 ${-18+10*i}h4v4h-4Z`)) +
    p(gold,'M-5-32H5V-26H-5Z') + motion('twinkle',p(cream,'M-3-32H3V-26H-3ZM-12-30H-27V-28H-12ZM12-30H34V-28H12Z'));
}

function snowPeak() {
  return sun(-28,-23) +
    p('#688fa3','M-50 22V8H-45V2H-41V-6H-36V-10H-32V-15H-28V-10H-25V-4H-19V-12H-15V-20H-10V-28H-6V-34H0V-39H5V-33H8V-26H13V-21H17V-15H20V-9H26V-15H31V-20H35V-14H39V-6H44V2H48V12H50V22Z') +
    p('#344967','M-14 23V16H-8V8H-4V2H0V-6H3V-18H6V-21H9V-15H12V-9H17V-3H20V3H24V9H29V14H33V23ZM30 1H34V-7H37V0H41V7H45V17H36V10H30Z') +
    p('#e9fcff','M-22-4H-19V-12H-15V-20H-10V-28H-6V-34H0V-39H5V-33H8V-26H13V-21H17V-15H20V-9H15V-13H11V-18H7V-24H4V-20H0V-14H-4V-8H-8V-14H-11V-10H-15V-5H-18V-1H-22Z') +
    cloud(30,-29) + p('#217064','M-50 10H-43V14H-37V18H-28V21H-22V17H-14V14H-7V19H5V24H15V20H23V15H33V11H42V8H50V30H-50Z') +
    p('#539b70','M-49 23H-42V27H-30V24H-16V29H-7V34H9V27H20V24H35V22H47V34H35V37H22V40H-23V37H-39V34H-49Z');
}

function rafflesia() {
  const upper = p('#b53545','M-11-5V-12H-16V-20H-19V-29H-15V-34H-10V-38H-5V-41H6V-39H12V-36H16V-30H19V-22H16V-15H12V-8Z') +
    p('#f46142','M-11-11V-16H-15V-21H-17V-29H-13V-33H-9V-37H-4V-39H6V-37H11V-34H14V-30H16V-23H13V-18H10V-13Z') +
    p('#ffcca0','M-11-30H-7V-26H-11ZM-3-35H1V-32H-3ZM4-31H9V-27H4ZM9-23H13V-20H9ZM-4-26H0V-22H-4ZM-10-22H-7V-19H-10ZM3-20H6V-16H3Z');
  const pair = p('#b53545','M1 1V-11H12V-18H19V-25H36V-21H40V-15H44V-4H40V2H34V7H28V12H35V25H31V31H25V36H17V39H8V35H3V28H0Z') +
    p('#f46142','M10-8V-14H18V-20H23V-23H34V-19H39V-13H41V-5H38V0H31V4H19V2H10ZM2 13H15V7H24V10H29V15H33V23H29V29H23V34H16V36H10V32H6V27H2Z') +
    p('#ffcca0','M20-15H23V-11H20ZM28-20H31V-17H28ZM26-9H30V-5H26ZM34-14H37V-10H34ZM34-6H38V-3H34ZM17-6H21V-3H17ZM20 11H24V15H20ZM25 19H29V22H25ZM9 17H13V21H9ZM17 19H21V23H17ZM20 27H24V30H20ZM10 26H14V30H10Z');
  return p('#25845c','M-47-17H-35V-11H-25V7H19V-13H29V-18H40V-21H47V-9H44V4H37V15H45V22H40V32H28V36H19V41H-5V38H-21V34H-32V27H-43V18H-38V7H-44V-5H-47Z') +
    upper + pair + `<g transform="scale(-1 1)">${pair}</g>` + p('#ff9960','M-16-7H-13V-12H-8V-16H8V-12H13V-7H16V7H13V12H8V16H-8V12H-13V7H-16Z') +
    p('#692439','M-11-6H-7V-11H7V-6H11V6H7V11H-7V6H-11Z') + motion('heartbeat',p(gold,row(-5,-4,2,3,3,4) + row(-3,2,2,3,2,4))) + star(33,-25);
}

export function landmark(name) {
  switch (name) {
    case 'DKI Jakarta': return scene('Monas', monas());
    case 'Nusa Tenggara Barat': return scene('Rumah Sasak dan Rinjani', sasak());
    case 'Nusa Tenggara Timur': return scene('Mbaru Niang Wae Rebo', waeRebo());
    case 'Bali': return scene('Pura Ulun Danu Beratan', meru());
    case 'Daerah Istimewa Yogyakarta': return scene('Candi Prambanan', prambanan());
    case 'Kota Yogyakarta': return scene('Tugu Pal Putih', tugu());
    case 'Kota Bandung': return scene('Gedung Sate', sate());
    case 'Kota Surabaya': return scene('Tugu Pahlawan', heroes());
    case 'Sumatera Barat': return scene('Jam Gadang', gadang());
    case 'Sumatera Selatan':
    case 'Kota Palembang': return scene('Jembatan Ampera', ampera());
    case 'Sulawesi Selatan': return scene('Pinisi', pinisi());
    case 'Papua Pegunungan': return scene('Honai', honai());
    case 'Papua': return scene('Cenderawasih', cenderawasih());
    case 'Papua Barat Daya': return scene('Raja Ampat', karst());
    case 'Papua Tengah': return scene('Puncak Jaya', snowPeak());
    case 'Jawa Timur': return scene('Gunung Bromo', bromo());
    case 'Jawa Tengah': return scene('Candi Borobudur', borobudur());
    case 'Aceh': return scene('Masjid Raya Baiturrahman', mosque());
    case 'Kepulauan Bangka Belitung': return scene('Mercusuar Lengkuas', lighthouse());
    case 'Bengkulu': return scene('Rafflesia arnoldii', rafflesia());
    default: return null;
  }
}
