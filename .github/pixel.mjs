// Five columns per glyph, least significant bit at the top.
const font = {
  A:'7e0909097e', B:'7f49494936', C:'3e41414122', D:'7f4141221c', E:'7f49494941', F:'7f09090901',
  G:'3e4141497a', H:'7f0808087f', I:'41417f4141', J:'2040413f01', K:'7f08142241', L:'7f40404040',
  M:'7f020c027f', N:'7f0408107f', O:'3e4141413e', P:'7f09090906', Q:'3e4151215e', R:'7f09192946',
  S:'2649494932', T:'01017f0101', U:'3f4040403f', V:'1f2040201f', W:'7f2018207f', X:'6314081463',
  Y:'0304780403', Z:'6151494543', ' ':'000000', '-':'0808080808', '–':'0808080808', '.':'6060',
  '/':'6010080403', '·':'0808', ',':'4020', '0':'3e5149453e', '1':'427f40', '2':'6249514946',
  '3':'2241494936', '4':'1814127f10', '5':'2745454539', '6':'3e49494932', '7':'0171090503',
  '8':'3649494936', '9':'264949493e', 'Π':'027e027e02', '≈':'140a140a14', "'":'03',
};

export function lettering(text, x, y, size, maxWidth, align = 'middle') {
  let d = '', width = 0;
  for (const char of text.toUpperCase()) {
    const glyph = font[char];
    if (!glyph) throw new Error(`Huruf piksel belum ada: ${char}`);
    for (let i = 0; i < glyph.length; i += 2) {
      const bits = parseInt(glyph.slice(i, i+2), 16);
      for (let row = 0; row < 7;) {
        if (!(bits & (1 << row))) { row++; continue; }
        const start = row;
        while (bits & (1 << row)) row++;
        d += `M${width} ${start}h1v${row-start}h-1Z`;
      }
      width++;
    }
    width++;
  }
  const unit = Math.min(size, maxWidth / (width - 1));
  const offset = align === 'middle' ? .5 : align === 'end' ? 1 : 0;
  return `<path transform="translate(${x-offset*(width-1)*unit} ${y}) scale(${unit})" d="${d}"/>`;
}
