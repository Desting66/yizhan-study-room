/* 一盏自习室 · 场景与小人的手绘 SVG
 * 全部由本地矢量绘制，没有外部图片与字体请求。
 */
(function () {
  'use strict';

  const LOOKS = {
    maple: {
      name: '栗棕短发', hair: '#6D4738', hairHi: '#926650', skin: '#FFD9C3',
      sweater: '#D4775B', sweaterHi: '#E99375', accent: '#F7C7A4', style: 'bob'
    },
    peach: {
      name: '蜜桃丸子头', hair: '#9B674C', hairHi: '#BE8B6C', skin: '#FFDDCA',
      sweater: '#E49A9A', sweaterHi: '#F2B9B5', accent: '#FFE6CF', style: 'bun'
    },
    pine: {
      name: '墨绿小学者', hair: '#403137', hairHi: '#604850', skin: '#FFDCC5',
      sweater: '#4F8474', sweaterHi: '#6AA591', accent: '#F3CE7A', style: 'short', glasses: true
    },
    night: {
      name: '夜蓝马尾', hair: '#293A58', hairHi: '#425B87', skin: '#FFDAC3',
      sweater: '#687BB4', sweaterHi: '#869AD0', accent: '#F4D27A', style: 'pony'
    },
    sunny: {
      name: '奶黄短发', hair: '#8B654A', hairHi: '#AD8766', skin: '#FFDFC7',
      sweater: '#D7A047', sweaterHi: '#EDBA60', accent: '#FFF0D3', style: 'bob', clip: true
    },
    sky: {
      name: '雾蓝短发', hair: '#7D8DA8', hairHi: '#A1B3CD', skin: '#FFE1CF',
      sweater: '#7B91AA', sweaterHi: '#99B0C6', accent: '#F5D88E', style: 'short', glasses: true
    },
    cream: {
      name: '奶茶双丸子', hair: '#B28465', hairHi: '#D1A989', skin: '#FFE1CB',
      sweater: '#E6BFA9', sweaterHi: '#F4D6C1', accent: '#D5886C', style: 'twintails'
    }
  };

  const PICKER_IDS = ['maple', 'peach', 'night', 'pine', 'sunny', 'cream'];

  const SEATS = [
    // 前后排错开半个座位，前面小人的气泡不会挡住后面同学的脸和名字牌
    { id: 'back1', cx: 370, top: 250, row: 'back' },
    { id: 'back2', cx: 560, top: 250, row: 'back' },
    { id: 'back3', cx: 750, top: 250, row: 'back' },
    { id: 'back4', cx: 940, top: 250, row: 'back' },
    { id: 'front1', cx: 280, top: 438, row: 'front' },
    { id: 'front2', cx: 470, top: 438, row: 'front' },
    { id: 'front3', cx: 660, top: 438, row: 'front' },
    { id: 'front4', cx: 850, top: 438, row: 'front' }
  ];

  const NPC_DEFS = [
    { id: 'xiaoman', seat: 'back1', name: '小满', look: 'peach', task: '背 Unit 5 单词', focusSec: 18 * 60 + 42, prop: 'book' },
    { id: 'ali', seat: 'back2', name: '阿栗', look: 'pine', task: '高数 · 极限', focusSec: 31 * 60 + 5, prop: 'laptop' },
    { id: 'nanxing', seat: 'back3', name: '南星', look: 'night', task: '整理近代史笔记', focusSec: 12 * 60 + 48, prop: 'book' },
    { id: 'qixi', seat: 'back4', name: '七喜', look: 'sunny', task: '读《小王子》', focusSec: 0, breakSec: 26, prop: 'book' },
    { id: 'songbing', seat: 'front1', name: '松饼', look: 'sky', task: '画完设计稿', focusSec: 42 * 60 + 16, prop: 'laptop' },
    { id: 'yunduo', seat: 'front4', name: '云朵', look: 'cream', task: '写论文引言', focusSec: 8 * 60 + 30, prop: 'book' }
  ];

  const BOOK_COLORS = ['#D57C66', '#E4B46F', '#7FA696', '#6F8EAE', '#D9A5AE', '#917A9F', '#E8D4B1', '#B76750', '#5D887C', '#C59460'];

  function bookRow(x, xEnd, baseline, maxH, seed) {
    let out = '';
    let i = 0;
    let cursor = x;
    while (cursor < xEnd - 8) {
      const w = 8 + ((i * 5 + seed * 4) % 9);
      const h = maxH - ((i * 7 + seed * 6) % Math.floor(maxH * 0.38));
      if (cursor + w > xEnd) break;
      const c = BOOK_COLORS[(i + seed * 3) % BOOK_COLORS.length];
      out += `<rect x="${cursor}" y="${baseline - h}" width="${w}" height="${h}" rx="2" fill="${c}"/>`;
      out += `<rect x="${cursor + 1.5}" y="${baseline - h + 7}" width="${Math.max(w - 3, 3)}" height="2.5" rx="1" fill="#FFF5DD" opacity=".34"/>`;
      if (h > 48) out += `<rect x="${cursor + 1.5}" y="${baseline - 13}" width="${Math.max(w - 3, 3)}" height="2" rx="1" fill="#FFF5DD" opacity=".23"/>`;
      cursor += w + 1.4;
      i++;
    }
    return out;
  }

  function shelfBack() {
    let out = '';
    out += '<rect x="28" y="58" width="226" height="438" rx="14" fill="#9A6647"/>';
    out += '<rect x="28" y="58" width="226" height="438" rx="14" fill="none" stroke="#855638" stroke-width="2" opacity=".55"/>';
    out += '<rect x="40" y="70" width="202" height="412" rx="6" fill="#744A36"/>';
    // 四层书格，书脊颜色低饱和，远看不会抢走小人的注意力
    out += bookRow(54, 229, 157, 77, 1);
    out += bookRow(54, 229, 249, 75, 2);
    out += bookRow(54, 207, 343, 76, 3);
    out += bookRow(66, 230, 438, 77, 4);
    // 第三层留一小块空位，放一只小玻璃瓶和干花
    out += '<rect x="211" y="308" width="18" height="36" rx="7" fill="#D9B78D" opacity=".9"/>';
    out += '<path d="M220 309c-2-15-8-25-15-32M220 309c3-13 9-21 15-26M220 309c0-12 2-22 1-31" fill="none" stroke="#7A9276" stroke-width="2.2" stroke-linecap="round"/>';
    out += '<circle cx="205" cy="276" r="5" fill="#E9B8A6"/><circle cx="235" cy="282" r="4.5" fill="#F2D08F"/><circle cx="222" cy="277" r="4" fill="#F3E5CB"/>';
    // 隔板
    [164, 256, 350, 444].forEach(function (y) {
      out += `<rect x="38" y="${y}" width="204" height="10" rx="4" fill="#B37D57"/>`;
      out += `<rect x="42" y="${y + 1}" width="196" height="2.4" rx="1.2" fill="#E1B992" opacity=".56"/>`;
    });
    out += '<rect x="41" y="454" width="200" height="27" rx="5" fill="#8C5A3E"/>';
    out += '<circle cx="78" cy="467.5" r="4" fill="#E0B57D"/><circle cx="204" cy="467.5" r="4" fill="#E0B57D"/>';
    return out;
  }

  function plants() {
    let out = '';
    // 书架顶上的垂蔓
    out += '<g class="shelf-plant">';
    out += '<path d="M188 55c-2-21-11-32-36-36" fill="none" stroke="#557C62" stroke-width="3" stroke-linecap="round"/>';
    out += '<path d="M191 56c2-24 20-39 38-40" fill="none" stroke="#557C62" stroke-width="3" stroke-linecap="round"/>';
    const leaves = [[159, 28, -35], [174, 37, -50], [185, 43, 28], [203, 32, 38], [219, 22, 51], [229, 62, 58], [238, 91, 37], [234, 118, 28], [84, 43, -42], [103, 49, 36], [131, 41, -37]];
    leaves.forEach(function (l, i) {
      const col = i % 3 === 0 ? '#7CA482' : (i % 3 === 1 ? '#56856C' : '#90B193');
      out += `<ellipse cx="${l[0]}" cy="${l[1]}" rx="12" ry="5.5" fill="${col}" transform="rotate(${l[2]} ${l[0]} ${l[1]})"/>`;
    });
    // 藤蔓顺着书架右边垂下来
    out += '<path d="M230 66c12 28 17 53 9 83c-8 29-1 52 8 74" fill="none" stroke="#5E876E" stroke-width="2.8" stroke-linecap="round"/>';
    [[235, 99, 31], [232, 123, -32], [226, 148, 30], [222, 174, -31], [220, 201, 27], [228, 221, -34]].forEach(function (l, i) {
      const col = i % 2 ? '#84A98A' : '#668F77';
      out += `<ellipse cx="${l[0]}" cy="${l[1]}" rx="10.5" ry="4.8" fill="${col}" transform="rotate(${l[2]} ${l[0]} ${l[1]})"/>`;
    });
    // 一盆小多肉
    out += '<path d="M112 55h40l-6 25c-1 5-5 8-10 8h-8c-5 0-9-3-10-8Z" fill="#C77B62"/>';
    out += '<path d="M108 55h48" stroke="#DE9A80" stroke-width="5" stroke-linecap="round"/>';
    out += '<path d="M132 56c-3-18 4-29 14-31c4 11 2 22-8 31M131 56c-11-11-19-12-26-9c5 10 14 15 24 14M134 55c10-11 18-12 25-10c-4 10-11 16-23 16" fill="#6D9A80"/>';
    out += '</g>';
    return out;
  }

  function windowArt() {
    let out = '';
    // 窗框与玻璃
    out += '<rect x="779" y="44" width="354" height="380" rx="76" fill="#EAD1B0" opacity=".85"/>';
    out += '<rect x="790" y="55" width="332" height="360" rx="68" fill="#FFF2D9"/>';
    out += '<rect x="801" y="66" width="310" height="338" rx="56" fill="url(#nightSky)"/>';
    out += '<g clip-path="url(#windowClip)">';
    out += '<rect x="801" y="66" width="310" height="338" fill="url(#nightSky)"/>';
    // 月亮和光晕
    out += '<circle cx="1056" cy="132" r="92" fill="url(#moonGlow)"/>';
    out += '<circle cx="1056" cy="132" r="27" fill="#FFE8A6"/>';
    out += '<circle cx="1047" cy="124" r="6" fill="#F4D889" opacity=".6"/><circle cx="1065" cy="142" r="4" fill="#F4D889" opacity=".55"/>';
    // 星星
    const stars = [[829, 105, 1.6], [860, 146, 1], [907, 114, 1.4], [976, 97, 1.1], [1000, 158, 1], [1120, 205, 1.3], [872, 190, 1], [938, 178, 1.4], [1104, 103, 1.1], [1033, 185, 0.9]];
    stars.forEach(function (s, i) {
      out += `<circle class="star" style="animation-delay:-${(i * 0.61).toFixed(2)}s" cx="${s[0]}" cy="${s[1]}" r="${s[2]}" fill="#FFF4D1" opacity=".85"/>`;
    });
    // 云
    out += '<path d="M801 213c38-28 76-20 102 0c24-12 53-6 68 12c26-8 56 2 70 20l0 45H801Z" fill="#8E97C1" opacity=".25"/>';
    out += '<path d="M1018 183c27-19 69-16 92 7v27h-109c0-11 4-23 17-34Z" fill="#A4AAD0" opacity=".2"/>';
    // 远处的小城剪影
    out += '<path d="M801 404V352h27v-22h36v28h33v-39h35v31h20v-17h43v33h41v-27h47v25h29v40Z" fill="#25345C" opacity=".92"/>';
    const windows = [[816, 376], [831, 360], [850, 368], [879, 368], [913, 344], [927, 378], [958, 345], [975, 360], [1008, 369], [1030, 357], [1086, 351], [1102, 376]];
    windows.forEach(function (p, i) {
      out += `<rect class="city-light" style="animation-delay:-${(i * 0.47).toFixed(2)}s" x="${p[0]}" y="${p[1]}" width="3.2" height="4.6" rx=".7" fill="${i % 3 === 0 ? '#FFD88B' : '#F2B779'}" opacity=".86"/>`;
    });
    // 夜雨
    const drops = [[818, 82, 35, .2], [848, 100, 46, .35], [889, 86, 30, .1], [925, 96, 40, .6], [962, 82, 27, .25], [990, 114, 43, .75], [1024, 88, 32, .45], [1088, 92, 40, .15], [1121, 112, 32, .55], [832, 150, 44, .7], [873, 162, 28, .4], [920, 170, 38, .2], [952, 182, 31, .8], [1005, 192, 41, .3], [1075, 175, 36, .6], [1109, 158, 40, .12], [1123, 232, 34, .68], [840, 246, 47, .3], [883, 250, 27, .52], [915, 256, 35, .14], [975, 244, 30, .42], [1025, 264, 37, .62], [1092, 280, 30, .32]];
    out += '<g class="rain-layer">';
    drops.forEach(function (d) {
      out += `<line class="rain-drop" x1="${d[0]}" y1="${d[1]}" x2="${d[0] - 5}" y2="${d[1] + d[2]}" style="animation-delay:-${d[3]}s;animation-duration:${(0.82 + d[3] * 0.55).toFixed(2)}s"/>`;
    });
    out += '</g>';
    // 玻璃反光
    out += '<path d="M820 154L880 66h34l-86 124Z" fill="#FFFFFF" opacity=".055"/>';
    out += '<path d="M899 212L972 66h16l-80 169Z" fill="#FFFFFF" opacity=".04"/>';
    out += '</g>';
    // 窗格
    out += '<rect x="801" y="66" width="310" height="338" rx="56" fill="none" stroke="#FFF4DF" stroke-width="7"/>';
    out += '<path d="M954 68v334M803 230h306" stroke="#FFF4DF" stroke-width="7" opacity=".94"/>';
    out += '<path d="M954 68v334M803 230h306" stroke="#D1AE8C" stroke-width="1.4" opacity=".55"/>';
    // 窗台
    out += '<rect x="766" y="408" width="378" height="19" rx="9" fill="#D4A272"/>';
    out += '<rect x="777" y="411" width="356" height="5" rx="2.5" fill="#F1D0AB" opacity=".66"/>';
    out += '<rect x="780" y="427" width="350" height="8" rx="4" fill="#A97452" opacity=".35"/>';
    // 窗台上的一杯热茶
    out += '<g class="sill-cup">';
    out += '<ellipse cx="836" cy="408" rx="17" ry="4" fill="#70462E" opacity=".25"/>';
    out += '<path d="M823 389h26v16c0 3-2 5-5 5h-16c-3 0-5-2-5-5Z" fill="#F5D7B7"/>';
    out += '<path d="M849 394h5c7 0 7 10 0 10h-6" fill="none" stroke="#F5D7B7" stroke-width="3.2"/>';
    out += '<path class="steam steam-one" d="M831 383c-4-5 4-8 0-14"/><path class="steam steam-two" d="M839 382c-4-5 4-8 0-14"/>';
    out += '</g>';
    return out;
  }

  function wallDecor() {
    let out = '';
    // 串灯的电线
    out += '<path d="M276 71C344 109 414 109 486 82C556 56 626 55 694 78C737 91 776 86 801 70" fill="none" stroke="#A78162" stroke-width="2" opacity=".72"/>';
    const bulbs = [[300, 88, '#FFE09A'], [337, 99, '#FFE3A8'], [376, 104, '#FFE09A'], [415, 103, '#FFD687'], [455, 96, '#FFE3A8'], [495, 86, '#FFE09A'], [535, 76, '#FFD687'], [575, 69, '#FFE3A8'], [615, 66, '#FFE09A'], [655, 69, '#FFD687'], [695, 77, '#FFE3A8'], [735, 85, '#FFE09A'], [771, 82, '#FFD687']];
    bulbs.forEach(function (b, i) {
      out += `<g class="bulb" style="animation-delay:-${(i * 0.37).toFixed(2)}s">`;
      out += `<circle cx="${b[0]}" cy="${b[1]}" r="18" fill="url(#bulbGlow)" opacity=".65"/>`;
      out += `<path d="M${b[0] - 4} ${b[1] - 1}q4-7 8 0" fill="none" stroke="#8D6C50" stroke-width="2" stroke-linecap="round"/>`;
      out += `<circle cx="${b[0]}" cy="${b[1] + 2}" r="4.3" fill="${b[2]}"/>`;
      out += `<circle cx="${b[0] - 1.3}" cy="${b[1] + 0.8}" r="1.5" fill="#FFFDF0" opacity=".74"/>`;
      out += '</g>';
    });

    // 墙上的钟，指针由 app.js 跟随真实时间
    out += '<g id="wallClock" transform="translate(624 170)">';
    out += '<circle r="56" fill="#B17D58" opacity=".18"/><circle r="52" fill="#B9825A"/>';
    out += '<circle r="45" fill="#FFF8E9" stroke="#E8D0AE" stroke-width="2"/>';
    const ticks = '';
    let tickMarkup = '';
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 - 90) * Math.PI / 180;
      const r1 = i % 3 === 0 ? 36 : 38;
      tickMarkup += `<line x1="${(Math.cos(a) * r1).toFixed(2)}" y1="${(Math.sin(a) * r1).toFixed(2)}" x2="${(Math.cos(a) * 40).toFixed(2)}" y2="${(Math.sin(a) * 40).toFixed(2)}" stroke="#8E6A50" stroke-width="${i % 3 === 0 ? 2.1 : 1.2}" stroke-linecap="round" opacity=".78"/>`;
    }
    out += tickMarkup;
    out += '<line id="clockHour" x1="0" y1="3" x2="0" y2="-20" stroke="#534237" stroke-width="4" stroke-linecap="round"/>';
    out += '<line id="clockMinute" x1="0" y1="4" x2="0" y2="-32" stroke="#534237" stroke-width="2.4" stroke-linecap="round"/>';
    out += '<circle r="3.7" fill="#C56143"/>';
    out += '</g>';
    return out;
  }

  function floorArt() {
    let out = '';
    let lines = '';
    for (let i = 0; i < 8; i++) {
      const y = 518 + i * i * 4.5 + i * 17;
      lines += `<path d="M0 ${y}H1200" stroke="#85593F" stroke-width="1.5" opacity=".22"/>`;
    }
    const seams = [[80, 521, 72], [335, 521, 60], [605, 521, 73], [910, 521, 58], [1120, 521, 66], [150, 564, 55], [490, 564, 65], [790, 564, 72], [1045, 564, 54], [45, 611, 66], [360, 609, 47], [688, 613, 73], [1010, 610, 62], [230, 671, 54], [553, 669, 64], [880, 674, 70], [129, 731, 77], [462, 734, 54], [770, 730, 67], [1134, 729, 45]];
    seams.forEach(function (s) {
      lines += `<path d="M${s[0]} ${s[1]}v${s[2]}" stroke="#85593F" stroke-width="1.4" opacity=".2"/>`;
    });
    out += '<rect x="0" y="503" width="1200" height="257" fill="url(#floorG)"/>';
    out += lines;
    // 木地板反光
    out += '<rect x="0" y="503" width="1200" height="257" fill="url(#floorLight)" opacity=".58"/>';
    // 踢脚线
    out += '<rect x="0" y="483" width="1200" height="29" fill="#D7A87F"/>';
    out += '<rect x="0" y="484" width="1200" height="4" fill="#F0CDA9" opacity=".64"/>';
    out += '<rect x="0" y="508" width="1200" height="4" fill="#834F36" opacity=".25"/>';
    // 地毯
    out += '<g class="rug">';
    out += '<ellipse cx="606" cy="656" rx="505" ry="101" fill="#456A64"/>';
    out += '<ellipse cx="606" cy="656" rx="474" ry="86" fill="none" stroke="#A5C4AE" stroke-width="2.3" stroke-dasharray="2 10" stroke-linecap="round" opacity=".62"/>';
    out += '<ellipse cx="606" cy="656" rx="444" ry="72" fill="#557E75" opacity=".66"/>';
    out += '<ellipse cx="606" cy="656" rx="444" ry="72" fill="none" stroke="#E0C194" stroke-width="1.6" opacity=".34"/>';
    out += '</g>';
    return out;
  }

  function roomBase() {
    return `
      <defs>
        <linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#F8EAD5"/><stop offset=".62" stop-color="#F3DFC4"/><stop offset="1" stop-color="#EACCA9"/>
        </linearGradient>
        <linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#BD845E"/><stop offset="1" stop-color="#9C6748"/>
        </linearGradient>
        <linearGradient id="floorLight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#FFE4BF" stop-opacity=".42"/><stop offset=".55" stop-color="#FFE4BF" stop-opacity="0"/><stop offset="1" stop-color="#552F20" stop-opacity=".16"/>
        </linearGradient>
        <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#142146"/><stop offset=".5" stop-color="#2A3D6E"/><stop offset="1" stop-color="#6F6C9C"/>
        </linearGradient>
        <radialGradient id="moonGlow">
          <stop offset="0" stop-color="#FFF0B4" stop-opacity=".6"/><stop offset="1" stop-color="#FFF0B4" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="bulbGlow">
          <stop offset="0" stop-color="#FFDF91" stop-opacity=".72"/><stop offset="1" stop-color="#FFDF91" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="roomWarmth" cx=".62" cy=".28" r=".68">
          <stop offset="0" stop-color="#FFE9AF" stop-opacity=".26"/><stop offset=".55" stop-color="#FFD895" stop-opacity=".08"/><stop offset="1" stop-color="#7C533A" stop-opacity=".12"/>
        </radialGradient>
        <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#E2B282"/><stop offset="1" stop-color="#C68B60"/>
        </linearGradient>
        <linearGradient id="deskFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#B97752"/><stop offset="1" stop-color="#9D6042"/>
        </linearGradient>
        <pattern id="wallDots" width="58" height="58" patternUnits="userSpaceOnUse">
          <circle cx="14" cy="14" r="1.25" fill="#C49E76" opacity=".34"/><circle cx="43" cy="43" r=".95" fill="#C49E76" opacity=".27"/>
        </pattern>
        <clipPath id="windowClip"><rect x="801" y="66" width="310" height="338" rx="56"/></clipPath>
        <filter id="softBlur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>
      </defs>
      <rect width="1200" height="760" fill="#2A211C"/>
      <rect width="1200" height="504" fill="url(#wallG)"/>
      <rect width="1200" height="504" fill="url(#wallDots)"/>
      <rect x="0" y="472" width="1200" height="32" fill="#E8C6A0" opacity=".5"/>
      <rect x="0" y="472" width="1200" height="3" fill="#D7AF87" opacity=".65"/>
      ${floorArt()}
      ${windowArt()}
      ${wallDecor()}
      ${shelfBack()}
      ${plants()}
      <rect width="1200" height="760" fill="url(#roomWarmth)" pointer-events="none"/>
      <g id="seatsLayer"></g>
    `;
  }

  function eye(code) {
    return `<g class="eye-${code}"><ellipse class="eye" cx="${code}" cy="96" rx="3.6" ry="4.7" fill="#3B2B2A"/><circle cx="${code - 1.2}" cy="94.6" r="1.25" fill="#FFF9EF" opacity=".92"/></g>`;
  }

  function hairBack(look) {
    const st = look.style;
    if (st === 'bob') {
      return `<path d="M72 91C67 52 89 31 120 31C151 31 173 52 168 91L176 134C160 141 148 136 143 125L97 125C92 136 80 141 64 134Z" fill="${look.hair}"/>`;
    }
    if (st === 'bun') {
      return `<circle cx="120" cy="32" r="24" fill="${look.hair}"/><path d="M100 31c8-11 24-17 38-9" fill="none" stroke="${look.hairHi}" stroke-width="4.5" stroke-linecap="round" opacity=".65"/><path d="M74 94C72 55 94 36 120 36C146 36 168 55 166 94L164 124C148 133 92 133 76 124Z" fill="${look.hair}"/>`;
    }
    if (st === 'short') {
      return `<path d="M76 92C74 56 94 34 122 34C149 34 167 55 165 92L163 115C143 122 98 122 78 114Z" fill="${look.hair}"/>`;
    }
    if (st === 'pony') {
      return `<path d="M151 80C173 79 188 101 180 126C174 147 182 163 168 178C163 158 153 143 156 122C158 105 154 95 149 88Z" fill="${look.hair}"/><path d="M74 93C73 55 94 36 120 36C147 36 167 55 166 94L161 122C143 130 97 130 79 122Z" fill="${look.hair}"/><circle cx="160" cy="82" r="8" fill="${look.accent}"/><path d="M156 78l9 7" stroke="#FFFFFF" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/>`;
    }
    if (st === 'twintails') {
      return `<path d="M77 103C55 100 42 120 48 143C51 156 46 172 60 185C68 173 79 158 82 137C83 125 82 113 77 103Z" fill="${look.hair}"/><path d="M163 103C185 100 198 120 192 143C189 156 194 172 180 185C172 173 161 158 158 137C157 125 158 113 163 103Z" fill="${look.hair}"/><path d="M75 94C74 56 93 36 120 36C147 36 166 56 165 94L160 120C140 127 100 127 80 120Z" fill="${look.hair}"/><circle cx="77" cy="113" r="6" fill="${look.accent}"/><circle cx="163" cy="113" r="6" fill="${look.accent}"/>`;
    }
    return '';
  }

  function hairFront(look) {
    const st = look.style;
    const hi = look.hairHi;
    if (st === 'bob') {
      return `<path d="M77 91C77 55 98 37 121 37C146 37 164 57 164 91C155 79 148 67 143 56C131 77 108 88 77 91Z" fill="${look.hair}"/><path d="M97 54C105 44 120 41 134 46" fill="none" stroke="${hi}" stroke-width="4.5" stroke-linecap="round" opacity=".62"/>${look.clip ? `<path d="M148 67l8 4-7 7Z" fill="${look.accent}" stroke="#C98D42" stroke-width="1"/>` : ''}`;
    }
    if (st === 'bun') {
      return `<path d="M77 92C77 56 97 38 120 38C144 38 163 57 164 93C154 82 147 67 139 52C132 70 109 86 77 92Z" fill="${look.hair}"/><path d="M98 54C108 44 122 41 136 46" fill="none" stroke="${hi}" stroke-width="4.3" stroke-linecap="round" opacity=".64"/><path d="M103 132c7 5 27 5 34 0" fill="none" stroke="${look.accent}" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>`;
    }
    if (st === 'short') {
      return `<path d="M77 91C77 56 98 37 122 37C147 37 164 57 163 90C157 78 149 65 141 54C136 69 126 79 116 82C121 72 123 62 122 53C107 68 95 82 77 91Z" fill="${look.hair}"/><path d="M99 54C108 45 121 42 134 46" fill="none" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity=".62"/>`;
    }
    if (st === 'pony') {
      return `<path d="M77 92C77 56 98 37 121 37C146 37 164 57 164 92C155 82 148 69 142 55C134 74 111 88 77 92Z" fill="${look.hair}"/><path d="M98 54C108 44 121 41 135 46" fill="none" stroke="${hi}" stroke-width="4.3" stroke-linecap="round" opacity=".64"/><path d="M143 57c4 20 12 37 22 51c-17-10-27-26-31-46Z" fill="${look.hair}"/>`;
    }
    if (st === 'twintails') {
      return `<path d="M77 92C78 55 98 37 120 37C145 37 163 57 164 92C152 84 146 72 142 60C132 77 110 87 77 92Z" fill="${look.hair}"/><path d="M132 62c13 0 23 3 32 10" fill="none" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity=".55"/><path d="M98 53C108 44 120 41 132 45" fill="none" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity=".56"/>`;
    }
    return '';
  }

  function glassesMarkup() {
    return '<g class="glasses" fill="none" stroke="#674A3B" stroke-width="2.1"><circle cx="104" cy="96" r="12"/><circle cx="136" cy="96" r="12"/><path d="M116 96h8M92 94l-12-2M148 94l12-2" stroke-linecap="round"/></g><g fill="#FFFDF2" opacity=".1"><circle cx="104" cy="96" r="10"/><circle cx="136" cy="96" r="10"/></g>';
  }

  /* 只画桌面以上的身体，桌子和手由 seatMarkup 负责遮挡关系 */
  function bodyMarkup(look) {
    const glasses = look.glasses ? glassesMarkup() : '';
    return `
      ${hairBack(look)}
      <path d="M57 205C57 165 79 139 101 135L139 135C161 139 183 165 183 205V217H57Z" fill="${look.sweater}"/>
      <path d="M84 146C92 139 103 136 111 135L120 150L129 135C139 136 149 140 157 147" fill="none" stroke="${look.sweaterHi}" stroke-width="5.5" stroke-linecap="round" opacity=".7"/>
      <rect x="108" y="121" width="24" height="24" rx="10" fill="${look.skin}"/>
      <path d="M103 135C104 145 113 152 120 153C128 152 137 144 137 135Z" fill="${look.accent}"/>
      <ellipse cx="77" cy="96" rx="8" ry="10" fill="${look.skin}"/><ellipse cx="163" cy="96" rx="8" ry="10" fill="${look.skin}"/>
      <ellipse cx="120" cy="92" rx="43" ry="40" fill="${look.skin}"/>
      ${hairFront(look)}
      <ellipse cx="97" cy="108" rx="7" ry="4" fill="#F39A91" opacity=".46"/><ellipse cx="143" cy="108" rx="7" ry="4" fill="#F39A91" opacity=".46"/>
      ${eye('104')}${eye('136')}
      <path d="M114 109Q120 115 126 109" fill="none" stroke="#8E5147" stroke-width="2.4" stroke-linecap="round"/>
      ${glasses}
    `;
  }

  function mugMarkup(look) {
    return `<g class="desk-mug">
      <path class="steam steam-one" d="M191 166c-3-4 3-7 0-11"/><path class="steam steam-two" d="M198 166c-3-4 3-7 0-11"/>
      <path d="M186 173h19v17c0 3-2 5-5 5h-9c-3 0-5-2-5-5Z" fill="${look.accent}"/>
      <path d="M205 178h3c5 0 5 8 0 8h-3" fill="none" stroke="${look.accent}" stroke-width="2.8"/>
      <ellipse cx="195.5" cy="174" rx="9.5" ry="2.5" fill="#FFF8E9" opacity=".65"/>
    </g>`;
  }

  function bookMarkup(look) {
    return `<g class="book-prop">
      <path d="M86 184C98 179 110 180 120 186C130 180 143 179 155 184L155 201C142 196 131 198 120 204C110 198 98 196 85 201Z" fill="#FFF8E8" stroke="#DCC6A7" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M120 186V204" stroke="#D9C3A3" stroke-width="1.5"/>
      <path d="M93 188.5c8-1.8 15-.3 21 3M93 193c8-1.5 15-.1 21 3M127 191.4c6-3 12-4.4 21-2.9M127 195.8c6-2.7 12-4 21-2.6" fill="none" stroke="#CCB793" stroke-width="1.5" stroke-linecap="round" opacity=".72"/>
      <path d="M86 186c13-4 25-2 34 3" fill="none" stroke="${look.sweaterHi}" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
      <path d="M148 187l8-11" stroke="#C88B58" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  }

  function laptopMarkup(look) {
    return `<g class="laptop-prop">
      <path d="M75 186c14 1 31 1 45 0l50-2v10H75Z" fill="#B5A99A" opacity=".65"/>
      <rect x="80" y="147" width="88" height="50" rx="9" fill="#E1E1DD"/>
      <rect x="80" y="147" width="88" height="50" rx="9" fill="none" stroke="#C2BFB7" stroke-width="1.6"/>
      <circle cx="124" cy="171" r="6.2" fill="${look.sweaterHi}" opacity=".88"/>
      <path d="M121 172c2-4 5-5 7-5" fill="none" stroke="#FFF8E8" stroke-width="1.7" stroke-linecap="round" opacity=".8"/>
    </g>`;
  }

  function armsMarkup(look, prop, state) {
    const still = state !== 'focus';
    let out = '';
    // 左臂
    out += `<path d="M76 165C73 180 81 190 96 190" fill="none" stroke="${look.sweater}" stroke-width="18" stroke-linecap="round"/>`;
    out += `<path d="M76 165C74 176 79 186 89 189" fill="none" stroke="${look.sweaterHi}" stroke-width="5" stroke-linecap="round" opacity=".55"/>`;
    if (prop === 'laptop') {
      out += `<path d="M164 165C168 179 163 188 152 188" fill="none" stroke="${look.sweater}" stroke-width="18" stroke-linecap="round"/>`;
      out += `<circle cx="94" cy="190" r="7.2" fill="${look.skin}"/><circle cx="153" cy="189" r="7.2" fill="${look.skin}"/>`;
    } else {
      // 右手、笔和一小段前臂，会随写字动画轻轻晃动
      out += `<g class="writing-hand ${still ? 'is-still' : ''}">`;
      out += `<path d="M163 165C168 178 166 187 151 190" fill="none" stroke="${look.sweater}" stroke-width="18" stroke-linecap="round"/>`;
      out += `<path d="M163 167C166 177 165 183 158 187" fill="none" stroke="${look.sweaterHi}" stroke-width="5" stroke-linecap="round" opacity=".5"/>`;
      out += `<circle cx="94" cy="190" r="7.2" fill="${look.skin}"/>`;
      out += `<circle cx="150" cy="189" r="7.4" fill="${look.skin}"/>`;
      out += `<path d="M151 187l7-19" stroke="#8F6951" stroke-width="2.8" stroke-linecap="round"/>`;
      out += `<path d="M158 168l-2 6" stroke="${look.sweaterHi}" stroke-width="3.2" stroke-linecap="round"/>`;
      out += '</g>';
    }
    return out;
  }

  function deskBase(look, self) {
    return `
      <ellipse cx="120" cy="255" rx="106" ry="13" fill="#472817" opacity=".25" filter="url(#softBlur)"/>
      <rect x="12" y="202" width="216" height="49" rx="10" fill="url(#deskFront)"/>
      <path d="M17 215c42 5 161 5 206 0v27c0 5-4 8-9 8H27c-5 0-10-3-10-8Z" fill="#A56545" opacity=".4"/>
      <rect x="7" y="177" width="226" height="31" rx="10" fill="url(#deskTop)"/>
      <path d="M19 181c62 4 146 4 202 0" fill="none" stroke="#F2D0A2" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>
      <rect x="18" y="206" width="204" height="3.5" rx="1.7" fill="#6D412D" opacity=".35"/>
      <rect x="36" y="244" width="18" height="8" rx="4" fill="#6E432E" opacity=".58"/><rect x="186" y="244" width="18" height="8" rx="4" fill="#6E432E" opacity=".58"/>
    `;
  }

  function escapeXml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function nameplate(text, accent, self, empty) {
    const fill = empty ? 'rgba(255,248,235,.38)' : (self ? accent : '#FFF7E8');
    const color = self ? '#FFFFFF' : (empty ? '#8E715C' : '#594A41');
    const stroke = empty ? '#B79A80' : (self ? accent : '#E2CDB0');
    const rawText = String(text);
    const width = Math.min(132, Math.max(78, rawText.length * 17 + 30));
    const x = 120 - width / 2;
    const safeText = escapeXml(rawText);
    return `
      <g class="nameplate">
        <rect x="${x}" y="216" width="${width}" height="28" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="${empty ? 1.2 : 1.5}" ${empty ? 'stroke-dasharray="4 4"' : ''}/>
        <text x="120" y="235" text-anchor="middle" font-size="16" font-weight="${self ? 700 : 600}" fill="${color}" font-family="'Noto Sans SC','Microsoft YaHei UI',sans-serif">${safeText}</text>
      </g>`;
  }

  function bubbleFor(text) {
    return `<g class="self-bubble">
      <rect class="self-bubble-bg" x="43" y="-31" width="154" height="31" rx="15.5"/>
      <path class="self-bubble-tail" d="M111 -1l9 9l9-9Z"/>
      <text id="selfBubbleText" x="120" y="-10.5" text-anchor="middle" font-size="14.5" font-weight="700" fill="#FFF9EF" font-family="'Noto Sans SC','Microsoft YaHei UI',sans-serif">${text}</text>
    </g>`;
  }

  /**
   * @param {object} seat
   * @param {null|{kind:'self'|'npc',name:string,look:string,state:string,prop?:string,bubble?:string}} who
   */
  function seatMarkup(seat, who, hasAnySelf) {
    const tx = seat.cx - 120;
    const ty = seat.top;
    const empty = !who;
    const isSelf = !!who && who.kind === 'self';
    const look = who ? LOOKS[who.look] : null;
    const classes = ['seat'];
    if (isSelf) classes.push('is-self');
    if (empty) classes.push('is-empty');
    if (empty && !hasAnySelf) classes.push('is-open');
    if (who && who.prop === 'laptop') classes.push('has-laptop');
    let out = `<g class="${classes.join(' ')}" data-seat="${seat.id}" data-state="${who ? who.state : 'empty'}" transform="translate(${tx} ${ty})" ${empty ? 'tabindex="0" role="button" aria-label="空座位，点击搬到这里"' : ''}>`;
    if (who) {
      const prop = who.prop || (who.kind === 'self' ? 'book' : 'book');
      out += '<g class="chair">';
      out += '<rect x="41" y="134" width="158" height="110" rx="28" fill="#7A5340"/>';
      out += '<rect x="50" y="141" width="140" height="98" rx="22" fill="#956950"/>';
      out += '<rect x="59" y="149" width="122" height="81" rx="17" fill="#A97A5D" opacity=".52"/>';
      out += '</g>';
      out += `<g class="person" style="--hair:${look.hair};--sweater:${look.sweater}">${bodyMarkup(look)}</g>`;
      out += `<g class="desk">${deskBase(look, isSelf)}`;
      out += `<g class="desk-items">${prop === 'laptop' ? laptopMarkup(look) : bookMarkup(look)}${mugMarkup(look)}</g>`;
      out += `${armsMarkup(look, prop, who.state)}`;
      out += `${nameplate(who.name, look.sweater, isSelf, false)}`;
      out += '</g>';
      // 坐着等你开始时不悬浮气泡，让名字牌保持安静；专注 / 休息时再亮起倒计时
      if (isSelf && who.state !== 'ready') out += bubbleFor(who.bubble || '专注中');
    } else {
      out += '<g class="chair empty-chair">';
      out += '<rect x="51" y="153" width="138" height="98" rx="25" fill="#875D47" opacity=".72"/>';
      out += '<path d="M70 177c32-8 69-8 100 0M70 187c32-7 69-7 100 0" fill="none" stroke="#D7AA87" stroke-width="2" opacity=".22" stroke-linecap="round"/>';
      out += '</g>';
      out += `<g class="desk empty-desk">${deskBase(null, false)}`;
      out += `<g class="empty-mark"><circle cx="120" cy="156" r="15" fill="rgba(255,248,235,.7)" stroke="#B58D6D" stroke-width="1.8" stroke-dasharray="4 4"/><path d="M113 156h14M120 149v14" stroke="#A37659" stroke-width="2.3" stroke-linecap="round"/></g>`;
      out += `${nameplate('空位 · 换到这里', '#C47A5E', false, true)}`;
      out += '</g>';
    }
    out += '<rect class="seat-hit" x="0" y="-24" width="240" height="292" rx="20" fill="transparent"/>';
    out += '</g>';
    return out;
  }

  function avatarPreview(lookId) {
    const look = LOOKS[lookId];
    return `<svg viewBox="57 4 126 135" aria-hidden="true">${bodyMarkup(look)}</svg>`;
  }

  window.YizhanArt = {
    LOOKS: LOOKS,
    PICKER_IDS: PICKER_IDS,
    SEATS: SEATS,
    NPC_DEFS: NPC_DEFS,
    roomBase: roomBase,
    seatMarkup: seatMarkup,
    avatarPreview: avatarPreview
  };
})();
