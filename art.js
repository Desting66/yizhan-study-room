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
    },
    berry: {
      name: '莓果贝雷帽', hair: '#6F4656', hairHi: '#95697B', skin: '#FFDCC9',
      sweater: '#C36F7C', sweaterHi: '#DF93A0', accent: '#FFE8D4', style: 'wavy',
      eyeColor: '#49303B', beretColor: '#8C4667', beretBand: '#D9A45C',
      scarfColor: '#F7E3CC', outfit: 'scarf'
    },
    mint: {
      name: '薄荷猫耳', hair: '#5FA993', hairHi: '#87C9B3', skin: '#FFE1CA',
      sweater: '#F1D79B', sweaterHi: '#FAE8BB', accent: '#F08F88', style: 'bob',
      eyeColor: '#2C6257', catEars: true, outfit: 'hoodie', mouth: 'cat'
    },
    violet: {
      name: '紫藤长发', hair: '#6E5A91', hairHi: '#9A84BD', skin: '#FFE1D1',
      sweater: '#B8A3D6', sweaterHi: '#D5C4E9', accent: '#FFE08F', style: 'long',
      eyeColor: '#3F3566', starClip: true, outfit: 'stripes'
    },
    cocoa: {
      name: '可可双丸子', hair: '#3A2829', hairHi: '#604444', skin: '#E7B38D',
      sweater: '#E49554', sweaterHi: '#F2B47A', accent: '#68B9AA', style: 'spacebuns',
      eyeColor: '#352427', outfit: 'star'
    },
    salt: {
      name: '海盐耳机', hair: '#9BBCCF', hairHi: '#C7DDE9', skin: '#F7D3BC',
      sweater: '#527995', sweaterHi: '#789CB6', accent: '#F4A58B', style: 'wavy',
      eyeColor: '#2E526B', headphones: true
    },
    chestnut: {
      name: '栗子卷毛', hair: '#B4633C', hairHi: '#DA8B5C', skin: '#F3C7A6',
      sweater: '#709985', sweaterHi: '#90B8A3', accent: '#F4C979', style: 'fluffy',
      eyeColor: '#4B3624', freckles: true, outfit: 'dots'
    },
    wheat: {
      name: '麦穗麻花辫', hair: '#B7834E', hairHi: '#D9AA70', skin: '#FFDDC3',
      sweater: '#6687A3', sweaterHi: '#8BAAC4', accent: '#F5D27B', style: 'braid',
      eyeColor: '#384960'
    },
    orange: {
      name: '橘气小狼尾', hair: '#D9773E', hairHi: '#F3A166', skin: '#F6CFAE',
      sweater: '#348079', sweaterHi: '#5BA49C', accent: '#FFE08A', style: 'wolf',
      eyeColor: '#56351F', bandaid: true
    },
    sakura: {
      name: '樱花蝴蝶结', hair: '#DFA1B4', hairHi: '#F6C7D4', skin: '#FFE3D5',
      sweater: '#B7607D', sweaterHi: '#D986A1', accent: '#FFF0D8', style: 'bob',
      eyeColor: '#673247', ribbon: '#D85778', outfit: 'pearl'
    }
  };

  const PICKER_IDS = ['maple', 'peach', 'night', 'pine', 'sunny', 'cream', 'sky', 'berry', 'mint', 'violet', 'cocoa', 'salt', 'chestnut', 'wheat', 'orange', 'sakura'];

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
    let out = '<g class="window-main">';
    // 窗框与玻璃
    out += '<rect x="779" y="44" width="354" height="380" rx="76" fill="#EAD1B0" opacity=".85"/>';
    out += '<rect x="790" y="55" width="332" height="360" rx="68" fill="#FFF2D9"/>';
    out += '<g clip-path="url(#windowClip)">';
    out += '<g class="window-pane pane-rain">';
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
    out += windowPanesExtra();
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
    out += '</g>';
    return out;
  }

  function windowPanesExtra() {
    let out = '';

    // 炉火：窗外换成暖紫色的冬夜，雪花轻轻落；屋里的壁炉在另一层
    out += `<g class="window-pane pane-fire">
      <rect x="801" y="66" width="310" height="338" fill="url(#fireSky)"/>
      <g fill="#FFF1D7" opacity=".82"><circle cx="842" cy="107" r="1.5"/><circle cx="922" cy="117" r="1.1"/><circle cx="980" cy="94" r="1.2"/><circle cx="1058" cy="109" r="1.4"/><circle cx="1093" cy="155" r="1"/><circle cx="878" cy="163" r=".9"/></g>
      <circle cx="1042" cy="153" r="73" fill="url(#moonGlow)" opacity=".78"/><circle cx="1042" cy="153" r="24" fill="#FFE9BC"/><circle cx="1034" cy="146" r="5.4" fill="#F4D69B" opacity=".5"/>
      <path d="M801 321C843 296 882 307 916 290S961 270 991 282S1027 310 1055 290S1096 260 1111 271V405H801Z" fill="#423555" opacity=".88"/>
      <path d="M801 344C849 320 890 327 928 318S981 299 1012 311S1056 331 1081 316S1105 305 1111 307V405H801Z" fill="#675066" opacity=".86"/>
      <g fill="#D9C9D6" opacity=".7"><path d="M801 321C843 296 882 307 916 290S949 278 965 279C940 288 905 300 875 315S828 334 801 334Z"/><path d="M1022 294C1042 279 1076 270 1094 265C1101 263 1107 265 1111 271L1111 282C1080 283 1053 293 1022 307Z"/></g>
      <g fill="#FFF8ED"><circle class="snow-flake" cx="824" cy="112" r="2.1" style="animation-delay:-1.2s;animation-duration:8.8s"/><circle class="snow-flake" cx="868" cy="186" r="1.5" style="animation-delay:-4.6s;animation-duration:10.2s"/><circle class="snow-flake" cx="902" cy="132" r="1.8" style="animation-delay:-2.7s;animation-duration:9.3s"/><circle class="snow-flake" cx="923" cy="212" r="1.4" style="animation-delay:-6.3s;animation-duration:11.4s"/><circle class="snow-flake" cx="946" cy="172" r="2" style="animation-delay:-.4s;animation-duration:10.6s"/><circle class="snow-flake" cx="972" cy="119" r="1.3" style="animation-delay:-5.2s;animation-duration:8.4s"/><circle class="snow-flake" cx="994" cy="226" r="1.7" style="animation-delay:-3.1s;animation-duration:12s"/><circle class="snow-flake" cx="1011" cy="163" r="1.4" style="animation-delay:-7.5s;animation-duration:9.8s"/><circle class="snow-flake" cx="1037" cy="217" r="1.9" style="animation-delay:-2s;animation-duration:11.2s"/><circle class="snow-flake" cx="1060" cy="178" r="1.4" style="animation-delay:-5.8s;animation-duration:10.4s"/><circle class="snow-flake" cx="1082" cy="119" r="2" style="animation-delay:-3.6s;animation-duration:9s"/><circle class="snow-flake" cx="1096" cy="221" r="1.5" style="animation-delay:-.9s;animation-duration:11.8s"/><circle class="snow-flake" cx="852" cy="241" r="1.5" style="animation-delay:-4s;animation-duration:10.9s"/><circle class="snow-flake" cx="938" cy="258" r="1.2" style="animation-delay:-6.9s;animation-duration:9.6s"/><circle class="snow-flake" cx="1006" cy="271" r="1.4" style="animation-delay:-2.4s;animation-duration:11.1s"/><circle class="snow-flake" cx="1069" cy="253" r="1.2" style="animation-delay:-5.1s;animation-duration:9.9s"/></g>
    </g>`;

    // 海浪：月亮、远帆、分层的海面和慢慢漂动的波峰
    out += `<g class="window-pane pane-waves">
      <rect x="801" y="66" width="310" height="338" fill="url(#seaSky)"/>
      <g fill="#FFF3D2" opacity=".8"><circle cx="842" cy="105" r="1.5"/><circle cx="894" cy="140" r="1.1"/><circle cx="947" cy="96" r="1.3"/><circle cx="1082" cy="105" r="1.2"/><circle cx="872" cy="178" r="1"/><circle cx="1090" cy="201" r=".9"/></g>
      <circle cx="1038" cy="133" r="76" fill="url(#moonGlow)"/><circle cx="1038" cy="133" r="25" fill="#FFE9AE"/><circle cx="1030" cy="126" r="5.5" fill="#F3D889" opacity=".55"/>
      <path d="M801 244C858 236 907 242 958 239C1016 236 1065 240 1111 244V405H801Z" fill="#123552" opacity=".7"/>
      <path d="M921 244l15-34l3.5 34Z" fill="#0D223A" opacity=".9"/><path d="M911 246h35l-5 7h-25Z" fill="#0D223A" opacity=".9"/>
      <g class="sea-wave sea-wave-back"><path d="M756 284C782 263 809 263 835 284S888 305 914 284S967 263 993 284S1046 305 1072 284S1125 263 1151 284S1176 295 1182 286V420H756Z" fill="#1D607E" opacity=".92"/></g>
      <g class="sea-wave sea-wave-mid"><path d="M752 311C774 294 798 294 820 311S864 328 886 311S930 294 952 311S996 328 1018 311S1062 294 1084 311S1128 328 1150 311S1174 302 1180 307V420H752Z" fill="#2A859E" opacity=".92"/></g>
      <g class="sea-wave sea-wave-front"><path d="M758 345C780 325 807 325 829 345S878 365 900 345S949 325 971 345S1020 365 1042 345S1091 325 1113 345S1152 356 1178 340V420H758Z" fill="#48A8B6" opacity=".95"/></g>
      <g class="sea-glints" fill="#FFE9B3"><ellipse cx="1036" cy="271" rx="18" ry="2.8" opacity=".55"/><ellipse cx="1048" cy="302" rx="24" ry="2.4" opacity=".42"/><ellipse cx="1031" cy="322" rx="12" ry="2" opacity=".4"/><ellipse cx="1061" cy="357" rx="16" ry="1.8" opacity=".26"/></g>
    </g>`;

    // 林间：清晨的太阳、远山、两棵框景的树、飞鸟和飘叶
    out += `<g class="window-pane pane-forest">
      <rect x="801" y="66" width="310" height="338" fill="url(#forestSky)"/>
      <circle cx="979" cy="146" r="92" fill="url(#sunGlow)"/><circle cx="979" cy="146" r="30" fill="#FFF2BC"/><circle cx="969" cy="138" r="7" fill="#FFE7A1" opacity=".5"/>
      <g class="forest-cloud" fill="#FFFFFF" opacity=".3"><ellipse cx="898" cy="111" rx="43" ry="12"/><ellipse cx="930" cy="103" rx="34" ry="15"/><ellipse cx="1050" cy="99" rx="34" ry="9"/><ellipse cx="1073" cy="106" rx="27" ry="9"/></g>
      <path d="M801 269C849 231 892 244 938 236S1020 210 1066 225S1095 245 1111 244V405H801Z" fill="#80B7A0" opacity=".82"/>
      <path d="M801 308C854 282 911 293 965 281S1048 257 1111 284V405H801Z" fill="#50977F"/>
      <path d="M801 345C866 320 921 334 987 320S1057 312 1111 329V405H801Z" fill="#357965" opacity=".92"/>
      <g class="forest-birds" fill="none" stroke="#3F5F5A" stroke-width="2.1" stroke-linecap="round"><path d="M947 173q7-7 14 0q7-7 14 0"/><path d="M1006 193q5-5 10 0q5-5 10 0"/><path d="M922 204q4-4 8 0q4-4 8 0"/></g>
      <g class="forest-tree forest-tree-left">
        <path d="M868 406C870 346 856 292 876 226L892 228C880 294 897 350 892 406Z" fill="#5D5A43"/>
        <path d="M880 298C852 267 829 253 801 247M884 272C906 239 930 222 952 213" fill="none" stroke="#5D5A43" stroke-width="6" stroke-linecap="round"/>
        <g class="forest-canopy"><circle cx="825" cy="186" r="43" fill="#4A9173"/><circle cx="866" cy="153" r="49" fill="#66A985"/><circle cx="912" cy="184" r="47" fill="#559D7B"/><circle cx="854" cy="220" r="39" fill="#79B993"/><circle cx="908" cy="226" r="28" fill="#68AB85"/><circle cx="832" cy="146" r="27" fill="#80BC95"/></g>
      </g>
      <g class="forest-tree forest-tree-right">
        <path d="M1082 406C1078 351 1096 294 1071 226L1088 222C1103 289 1092 346 1102 406Z" fill="#565942"/>
        <path d="M1081 288C1100 250 1112 225 1123 208" fill="none" stroke="#565942" stroke-width="5.5" stroke-linecap="round"/>
        <g class="forest-canopy forest-canopy-right"><circle cx="1070" cy="168" r="45" fill="#4D9578"/><circle cx="1110" cy="195" r="41" fill="#64A887"/><circle cx="1051" cy="210" r="35" fill="#74B58E"/><circle cx="1091" cy="139" r="33" fill="#3F876E"/><circle cx="1079" cy="229" r="24" fill="#8BC49A"/></g>
      </g>
      <g class="forest-leaf forest-leaf-one"><ellipse cx="1047" cy="153" rx="5" ry="2.2" fill="#D6DD86" transform="rotate(-25 1047 153)"/></g>
      <g class="forest-leaf forest-leaf-two"><ellipse cx="1018" cy="118" rx="4" ry="1.8" fill="#B8D38A" transform="rotate(22 1018 118)"/></g>
      <g class="forest-leaf forest-leaf-three"><ellipse cx="1062" cy="205" rx="4.5" ry="2" fill="#E5D58B" transform="rotate(-40 1062 205)"/></g>
      <circle class="forest-pollen" cx="962" cy="236" r="1.8" fill="#FFF4B8"/><circle class="forest-pollen" cx="1009" cy="272" r="1.4" fill="#FFF8CC"/><circle class="forest-pollen" cx="931" cy="294" r="1.3" fill="#FFF2AE"/>
    </g>`;

    // 咖啡馆：暖色壁灯、CAFE 小招牌和漂浮的暖光斑
    out += `<g class="window-pane pane-cafe">
      <rect x="801" y="66" width="310" height="338" fill="url(#cafeView)"/>
      <circle cx="965" cy="203" r="154" fill="url(#cafeGlow)"/>
      <g class="cafe-bokeh" fill="#FFD890"><circle cx="846" cy="120" r="15" opacity=".2"/><circle cx="870" cy="228" r="9" opacity=".24"/><circle cx="908" cy="190" r="7" opacity=".19"/><circle cx="930" cy="268" r="17" opacity=".17"/><circle cx="1002" cy="205" r="8" opacity=".22"/><circle cx="1045" cy="261" r="13" opacity=".17"/><circle cx="1077" cy="137" r="11" opacity=".16"/><circle cx="1103" cy="226" r="16" opacity=".2"/><circle cx="1088" cy="300" r="7" opacity=".22"/><circle cx="846" cy="293" r="11" opacity=".16"/><circle cx="924" cy="133" r="4.5" opacity=".28"/><circle cx="1021" cy="108" r="6" opacity=".17"/></g>
      <g class="cafe-shelves" fill="#3B2029" opacity=".52"><path d="M801 322C852 302 892 318 943 304S1030 283 1081 300S1104 307 1111 303V405H801Z"/><rect x="831" y="289" width="19" height="27" rx="3"/><rect x="855" y="277" width="16" height="39" rx="3"/><rect x="1023" y="280" width="18" height="29" rx="3"/><rect x="1046" y="273" width="15" height="36" rx="3"/></g>
      <g class="cafe-lamp cafe-lamp-left"><path d="M866 66V139" stroke="#352027" stroke-width="2.8"/><path d="M841 162Q866 124 891 162Z" fill="#8A4B4B" stroke="#3D2029" stroke-width="1.8" stroke-linejoin="round"/><circle cx="866" cy="167" r="8" fill="#FFE39A"/><circle cx="866" cy="163" r="31" fill="url(#bulbGlow)" opacity=".8"/></g>
      <g class="cafe-lamp cafe-lamp-right"><path d="M1062 66V163" stroke="#352027" stroke-width="2.8"/><path d="M1041 183Q1062 150 1083 183Z" fill="#9A5A4C" stroke="#3D2029" stroke-width="1.8" stroke-linejoin="round"/><circle cx="1062" cy="188" r="7" fill="#FFE39A"/><circle cx="1062" cy="184" r="28" fill="url(#bulbGlow)" opacity=".8"/></g>
      <g class="cafe-sign"><rect x="920" y="91" width="112" height="42" rx="11" fill="#2B1920" stroke="#F0BA76" stroke-width="1.8" opacity=".92"/><text x="976" y="121" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="22" font-weight="700" letter-spacing="4" fill="#FFE3A8">CAFÉ</text></g>
      <g class="cafe-aroma" fill="none" stroke="#FFF0D8" stroke-width="1.8" stroke-linecap="round" opacity=".32"><path d="M936 242c-7-10 7-15 0-26M949 247c-6-8 6-13 0-21M961 241c-7-10 7-15 0-25"/></g>
    </g>`;

    // 柔白：浅蓝晨光、缓慢漂移的云和轻轻飘过的蒲公英
    out += `<g class="window-pane pane-white">
      <rect x="801" y="66" width="310" height="338" fill="url(#softSky)"/>
      <circle cx="1024" cy="137" r="91" fill="url(#softSunGlow)"/><circle cx="1024" cy="137" r="27" fill="#FFFDF2" opacity=".92"/>
      <g class="soft-cloud soft-cloud-one" fill="#FFFFFF"><ellipse cx="886" cy="147" rx="45" ry="13" opacity=".52"/><ellipse cx="915" cy="137" rx="32" ry="17" opacity=".48"/><ellipse cx="852" cy="140" rx="23" ry="11" opacity=".47"/></g>
      <g class="soft-cloud soft-cloud-two" fill="#FFFFFF"><ellipse cx="950" cy="223" rx="54" ry="12" opacity=".37"/><ellipse cx="983" cy="214" rx="29" ry="13" opacity=".33"/><ellipse cx="917" cy="218" rx="26" ry="10" opacity=".32"/></g>
      <g class="soft-cloud soft-cloud-three" fill="#FFFFFF"><ellipse cx="1104" cy="183" rx="29" ry="9" opacity=".36"/><ellipse cx="1081" cy="177" rx="19" ry="10" opacity=".31"/></g>
      <path d="M801 304C855 271 904 286 953 275S1030 250 1111 286V405H801Z" fill="#B8D6D8" opacity=".72"/>
      <path d="M801 337C857 311 915 317 973 306S1050 293 1111 316V405H801Z" fill="#D4E7E3" opacity=".85"/>
      <g class="dandelion" fill="#FFFEF8"><circle cx="997" cy="165" r="2"/><path d="M997 165l-7-6M997 165l1-9M997 165l7-5" fill="none" stroke="#FFFEF8" stroke-width="1" opacity=".72"/></g>
      <g class="dandelion dandelion-two" fill="#FFFEF8"><circle cx="1032" cy="261" r="1.7"/><path d="M1032 261l-6-5M1032 261l2-8M1032 261l6-4" fill="none" stroke="#FFFEF8" stroke-width=".9" opacity=".7"/></g>
    </g>`;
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

  function ambientEffects() {
    let out = '';

    out += `<g class="ambient-layer layer-waves">
      <rect width="1200" height="760" fill="url(#wavesRoomGlow)"/>
    </g>`;

    out += `<g class="ambient-layer layer-forest">
      <rect width="1200" height="760" fill="url(#forestRoomGlow)"/>
      <g class="forest-rays"><polygon points="884 124 1099 111 618 505 290 505" fill="url(#forestRay)" opacity=".48"/><polygon points="1034 132 1108 124 823 505 613 505" fill="url(#forestRay)" opacity=".38"/></g>
      <g class="forest-motes" fill="#FFF3B5"><circle cx="725" cy="184" r="2.2" opacity=".55"/><circle cx="797" cy="263" r="1.6" opacity=".48"/><circle cx="533" cy="235" r="1.8" opacity=".4"/><circle cx="629" cy="302" r="1.4" opacity=".42"/><circle cx="469" cy="196" r="1.5" opacity=".34"/><circle cx="1011" cy="320" r="1.7" opacity=".38"/></g>
    </g>`;

    out += `<g class="ambient-layer layer-cafe">
      <rect width="1200" height="760" fill="url(#cafeRoomGlow)"/>
      <g class="room-bokeh" fill="#FFE2A5"><circle cx="710" cy="166" r="3" opacity=".46"/><circle cx="753" cy="225" r="2" opacity=".38"/><circle cx="684" cy="267" r="2.4" opacity=".32"/><circle cx="1108" cy="305" r="2.6" opacity=".4"/><circle cx="1024" cy="291" r="1.8" opacity=".36"/><circle cx="552" cy="151" r="2" opacity=".28"/></g>
    </g>`;

    out += `<g class="ambient-layer layer-white">
      <rect width="1200" height="760" fill="url(#whiteRoomGlow)"/>
      <g class="curtain curtain-left" fill="#FFFDF5"><path d="M786 61C805 65 814 87 813 113C811 155 819 186 815 221C811 259 821 298 815 340C811 374 810 400 796 418C783 407 783 376 779 348C773 311 785 275 778 240C772 203 781 170 776 137C772 108 778 81 786 61Z" opacity=".43"/><path d="M790 74C787 132 797 173 789 229S790 323 790 366M801 78C798 139 806 184 800 245S803 320 799 357" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity=".47"/></g>
      <g class="curtain curtain-right" fill="#FFFDF5"><path d="M1126 61C1107 65 1098 87 1099 113C1101 155 1093 186 1097 221C1101 259 1091 298 1097 340C1101 374 1102 400 1116 418C1129 407 1129 376 1133 348C1139 311 1127 275 1134 240C1140 203 1131 170 1136 137C1140 108 1134 81 1126 61Z" opacity=".43"/><path d="M1122 74C1125 132 1115 173 1123 229S1122 323 1122 366M1111 78C1114 139 1106 184 1112 245S1109 320 1113 357" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity=".47"/></g>
      <g class="room-seeds" fill="#FFFFFF"><circle cx="689" cy="253" r="2.2"/><circle cx="610" cy="312" r="1.6"/><circle cx="439" cy="241" r="1.8"/><circle cx="345" cy="297" r="1.4"/><circle cx="781" cy="319" r="1.5"/><circle cx="532" cy="337" r="1.7"/></g>
    </g>`;

    out += `<g class="ambient-layer layer-fire">
      <rect width="1200" height="760" fill="url(#fireRoomGlow)"/>
      <ellipse cx="1072" cy="336" rx="252" ry="225" fill="url(#hearthGlow)"/>
      <g class="hearth-main">
        <ellipse cx="1074" cy="497" rx="125" ry="11" fill="#532A21" opacity=".26"/>
        <!-- 烟道从顶边接下来，壁炉主体一路落到地板 -->
        <path d="M1038 0H1112V194H1038Z" fill="url(#hearthBrick)"/>
        <path d="M1038 0H1112V194H1038Z" fill="none" stroke="#6D3D2F" stroke-width="2" opacity=".38"/>
        <path d="M1046 21h59M1046 43h59M1046 65h59M1046 87h59M1046 109h59M1046 131h59M1046 153h59M1046 175h59" fill="none" stroke="#E7B18B" stroke-width="1.4" opacity=".35"/>
        <rect x="948" y="190" width="254" height="27" rx="9" fill="#8A523A"/>
        <rect x="956" y="193" width="238" height="5.5" rx="2.75" fill="#D2936E" opacity=".68"/>
        <rect x="963" y="214" width="224" height="17" rx="6" fill="#6D3E2D"/>
        <rect x="981" y="229" width="190" height="251" rx="22" fill="url(#hearthBrick)"/>
        <rect x="987" y="235" width="178" height="239" rx="18" fill="none" stroke="#E2AC86" stroke-width="1.6" opacity=".38"/>
        <path d="M994 254h44M1058 250h93M990 278h25M1143 276h16M989 304h19M1145 304h15M990 329h10M1151 329h8M1010 355h6M1136 355h6M1010 381h6M1136 381h6M1010 407h6M1136 407h6M1010 433h6M1136 433h6M1010 458h6M1136 458h6" fill="none" stroke="#E5B18C" stroke-width="1.8" stroke-linecap="round" opacity=".36"/>
        <path d="M1010 470V333C1010 285 1038 254 1076 254C1114 254 1142 285 1142 333V470Z" fill="#603628"/>
        <path d="M1020 469V334C1020 292 1045 265 1076 265C1107 265 1132 292 1132 334V469Z" fill="#211416"/>
        <ellipse cx="1076" cy="455" rx="48" ry="15" fill="#FF8C3E" opacity=".28"/>
        <g class="flames" transform="translate(661 192)"><path class="flame flame-outer" d="M374 273C358 250 378 229 390 204C391 226 405 234 401 249C416 239 419 211 414 193C436 218 442 240 435 255C447 247 453 236 451 224C468 242 466 260 458 273Z" fill="#FF823B"/><path class="flame flame-mid" d="M384 273C374 254 391 239 400 219C401 238 413 241 409 253C423 245 427 232 424 217C440 235 443 251 436 263C446 257 450 250 450 241C459 251 459 265 453 273Z" fill="#FFC451"/><path class="flame flame-core" d="M398 273C391 259 404 250 410 234C412 248 422 250 420 258C428 254 431 250 432 244C438 252 438 264 431 273Z" fill="#FFF1A9"/></g>
        <g class="hearth-logs" transform="translate(661 190)"><rect x="371" y="264" width="89" height="16" rx="8" fill="#5A2F23" transform="rotate(5 415 272)"/><rect x="375" y="268" width="82" height="14" rx="7" fill="#75412B" transform="rotate(-8 416 275)"/><path d="M385 273c16-3 43-2 60 1" fill="none" stroke="#B56B45" stroke-width="1.5" stroke-linecap="round" opacity=".65"/><circle cx="444" cy="269" r="2" fill="#FFD675" opacity=".8"/></g>
        <g class="hearth-sparks" fill="#FFE199" transform="translate(661 188)"><circle cx="390" cy="244" r="1.5"/><circle cx="430" cy="226" r="1.2"/><circle cx="447" cy="251" r="1.4"/><circle cx="411" cy="212" r="1.1"/></g>
        <!-- 壁炉台与落地底座 -->
        <rect x="964" y="470" width="226" height="18" rx="7" fill="#8F5A42"/>
        <rect x="972" y="472" width="210" height="3" rx="1.5" fill="#DCA27C" opacity=".58"/>
        <rect x="979" y="479" width="196" height="23" rx="6" fill="#7E4A36"/>
        <rect x="987" y="482" width="180" height="4" rx="2" fill="#B67D5D" opacity=".55"/>
      </g>
      <g class="room-embers" fill="#FFD078"><circle cx="1025" cy="355" r="2" style="--dx:-12px;--dur:5.1s;animation-delay:-.7s"/><circle cx="1048" cy="322" r="1.6" style="--dx:13px;--dur:4.5s;animation-delay:-2.4s"/><circle cx="1081" cy="308" r="2.2" style="--dx:-6px;--dur:5.8s;animation-delay:-4.1s"/><circle cx="1110" cy="326" r="1.5" style="--dx:16px;--dur:4.9s;animation-delay:-1.6s"/><circle cx="1134" cy="350" r="2.3" style="--dx:-9px;--dur:6.1s;animation-delay:-3.2s"/><circle cx="1125" cy="286" r="1.7" style="--dx:10px;--dur:5.4s;animation-delay:-.2s"/><circle cx="1060" cy="278" r="1.4" style="--dx:-8px;--dur:4.7s;animation-delay:-2.9s"/><circle cx="1142" cy="322" r="1.6" style="--dx:-14px;--dur:5.6s;animation-delay:-4.8s"/></g>
    </g>`;
    return out;
  }

  function roomBase() {
    return `
      <title id="roomTitle">雨夜自习室</title>
      <desc id="roomDesc">一间暖色的书房，窗外下着夜雨。六位小人在书桌前安静学习，你的小人也坐在屋里。</desc>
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
        <linearGradient id="fireSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241F49"/><stop offset=".54" stop-color="#573C63"/><stop offset="1" stop-color="#C27A6E"/></linearGradient>
        <linearGradient id="seaSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1B3D"/><stop offset=".55" stop-color="#1C4069"/><stop offset="1" stop-color="#6A97AA"/></linearGradient>
        <linearGradient id="forestSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7EBFCE"/><stop offset=".55" stop-color="#BFE0D6"/><stop offset="1" stop-color="#F6E7BC"/></linearGradient>
        <radialGradient id="sunGlow"><stop offset="0" stop-color="#FFF5B8" stop-opacity=".92"/><stop offset=".45" stop-color="#FFEBA0" stop-opacity=".35"/><stop offset="1" stop-color="#FFF0B0" stop-opacity="0"/></radialGradient>
        <linearGradient id="cafeView" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#31202E"/><stop offset=".45" stop-color="#7B4449"/><stop offset="1" stop-color="#D88C5C"/></linearGradient>
        <radialGradient id="cafeGlow"><stop offset="0" stop-color="#FFD68A" stop-opacity=".68"/><stop offset=".52" stop-color="#F5A86D" stop-opacity=".24"/><stop offset="1" stop-color="#F5A86D" stop-opacity="0"/></radialGradient>
        <linearGradient id="softSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9CDDF"/><stop offset=".58" stop-color="#D6E9ED"/><stop offset="1" stop-color="#F8F0E5"/></linearGradient>
        <radialGradient id="softSunGlow"><stop offset="0" stop-color="#FFFDF2" stop-opacity=".85"/><stop offset=".46" stop-color="#FFF9E9" stop-opacity=".25"/><stop offset="1" stop-color="#FFF9E9" stop-opacity="0"/></radialGradient>
        <radialGradient id="wavesRoomGlow" cx=".82" cy=".27" r=".88"><stop offset="0" stop-color="#76BEDC" stop-opacity=".27"/><stop offset=".55" stop-color="#5A8CAE" stop-opacity=".1"/><stop offset="1" stop-color="#2B4162" stop-opacity=".08"/></radialGradient>
        <radialGradient id="forestRoomGlow" cx=".81" cy=".27" r=".94"><stop offset="0" stop-color="#FFF1A9" stop-opacity=".31"/><stop offset=".46" stop-color="#D8E5A7" stop-opacity=".13"/><stop offset=".82" stop-color="#93C2A3" stop-opacity=".06"/><stop offset="1" stop-color="#69A38C" stop-opacity=".05"/></radialGradient>
        <radialGradient id="cafeRoomGlow" cx=".8" cy=".3" r=".9"><stop offset="0" stop-color="#FFD28D" stop-opacity=".3"/><stop offset=".48" stop-color="#F0AE87" stop-opacity=".14"/><stop offset="1" stop-color="#B75E67" stop-opacity=".08"/></radialGradient>
        <radialGradient id="whiteRoomGlow" cx=".82" cy=".29" r=".98"><stop offset="0" stop-color="#F3FCFF" stop-opacity=".35"/><stop offset=".5" stop-color="#D7ECF7" stop-opacity=".17"/><stop offset="1" stop-color="#BFD9E8" stop-opacity=".09"/></radialGradient>
        <radialGradient id="fireRoomGlow" cx=".89" cy=".43" r=".88"><stop offset="0" stop-color="#FFB259" stop-opacity=".32"/><stop offset=".42" stop-color="#FF9F5D" stop-opacity=".15"/><stop offset=".78" stop-color="#E57C61" stop-opacity=".07"/><stop offset="1" stop-color="#9D5057" stop-opacity=".07"/></radialGradient>
        <linearGradient id="hearthBrick" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#CB8D6B"/><stop offset=".5" stop-color="#BB7A5D"/><stop offset="1" stop-color="#A2624D"/></linearGradient>
        <radialGradient id="hearthGlow"><stop offset="0" stop-color="#FFC16D" stop-opacity=".55"/><stop offset=".55" stop-color="#FF9C53" stop-opacity=".17"/><stop offset="1" stop-color="#FF9C53" stop-opacity="0"/></radialGradient>
        <linearGradient id="forestRay" gradientUnits="userSpaceOnUse" x1="1090" y1="105" x2="380" y2="500"><stop offset="0" stop-color="#FFF8D7" stop-opacity=".92"/><stop offset=".62" stop-color="#FFF5C7" stop-opacity=".35"/><stop offset="1" stop-color="#FFF5C7" stop-opacity="0"/></linearGradient>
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
      ${ambientEffects()}
      <rect width="1200" height="760" fill="url(#roomWarmth)" pointer-events="none"/>
      <g id="seatsLayer"></g>
    `;
  }

  function eye(code, color) {
    const ink = color || '#3B2B2A';
    const c = Number(code);
    return `<g class="eye-${code}"><g class="eye-open"><ellipse class="eye" cx="${c}" cy="96" rx="3.6" ry="4.7" fill="${ink}"/><circle cx="${c - 1.2}" cy="94.6" r="1.25" fill="#FFF9EF" opacity=".92"/></g><path class="eye-rest" d="M${(c - 6.3).toFixed(1)} 96.4Q${c} 102.2 ${(c + 6.3).toFixed(1)} 96.4" fill="none" stroke="${ink}" stroke-width="2.35" stroke-linecap="round"/></g>`;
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
    if (st === 'wavy') {
      return `<path d="M73 93C68 55 89 31 120 31C151 31 173 55 168 93C175 110 181 128 173 144C166 154 154 149 150 138C143 148 132 142 130 128L110 128C107 142 97 148 90 138C85 149 73 154 66 144C58 128 65 110 73 93Z" fill="${look.hair}"/><path d="M71 113c-3 9-1 16 4 23M169 113c3 9 1 16-4 23" fill="none" stroke="${look.hairHi}" stroke-width="3" stroke-linecap="round" opacity=".58"/>`;
    }
    if (st === 'long') {
      return `<path d="M72 94C69 52 91 30 120 30C149 30 171 52 168 94C176 124 171 160 179 188C168 195 153 187 145 176L95 176C87 187 72 195 61 188C69 160 64 124 72 94Z" fill="${look.hair}"/><path d="M75 121c-2 20 0 40 4 57M165 121c2 20 0 40-4 57" fill="none" stroke="${look.hairHi}" stroke-width="3" stroke-linecap="round" opacity=".48"/>`;
    }
    if (st === 'spacebuns') {
      return `<circle cx="82" cy="34" r="22" fill="${look.hair}"/><circle cx="158" cy="34" r="22" fill="${look.hair}"/><path d="M70 31c3-8 11-12 19-11M147 31c3-8 11-12 19-11" fill="none" stroke="${look.hairHi}" stroke-width="4" stroke-linecap="round" opacity=".64"/><path d="M75 94C73 55 94 36 120 36C146 36 167 55 165 94L162 122C146 130 94 130 78 122Z" fill="${look.hair}"/><circle cx="92" cy="49" r="6.5" fill="${look.accent}"/><circle cx="148" cy="49" r="6.5" fill="${look.accent}"/><path d="M88 48l8 2M144 48l8 2" stroke="#FFFFFF" stroke-opacity=".27" stroke-width="2" stroke-linecap="round"/>`;
    }
    if (st === 'fluffy') {
      return `<g fill="${look.hair}"><circle cx="80" cy="95" r="19"/><circle cx="75" cy="76" r="17"/><circle cx="87" cy="56" r="18"/><circle cx="105" cy="42" r="19"/><circle cx="125" cy="36" r="20"/><circle cx="146" cy="43" r="19"/><circle cx="160" cy="59" r="17"/><circle cx="166" cy="82" r="16"/><circle cx="160" cy="101" r="16"/><circle cx="96" cy="109" r="16"/><circle cx="144" cy="109" r="16"/><circle cx="120" cy="82" r="42"/></g>`;
    }
    if (st === 'wolf') {
      return `<path d="M75 92C72 55 94 33 122 33C150 33 168 56 165 92L172 109L160 120L153 133L140 125L120 135L100 125L87 133L80 120L68 109Z" fill="${look.hair}"/><path d="M84 102c-2 7-1 13 2 18M157 102c2 7 1 13-2 18" fill="none" stroke="${look.hairHi}" stroke-width="3" stroke-linecap="round" opacity=".58"/>`;
    }
    if (st === 'braid') {
      return `<path d="M74 94C72 55 94 34 120 34C147 34 168 55 166 94L162 125C144 134 96 134 78 125Z" fill="${look.hair}"/><path d="M78 106c-1 8 1 14 3 19M162 106c1 8-1 14-3 19" fill="none" stroke="${look.hairHi}" stroke-width="2.6" stroke-linecap="round" opacity=".5"/>`;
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
    if (st === 'wavy') {
      return `<path d="M77 92C77 56 98 37 121 37C146 37 164 57 164 92C155 82 148 69 142 55C134 74 111 88 77 92Z" fill="${look.hair}"/><path d="M98 54C108 44 121 41 135 46" fill="none" stroke="${hi}" stroke-width="4.3" stroke-linecap="round" opacity=".64"/><path d="M139 52c9 10 16 23 16 37" fill="none" stroke="${look.hair}" stroke-width="4.2" stroke-linecap="round" opacity=".48"/>`;
    }
    if (st === 'long') {
      return `<path d="M80 84C72 106 75 137 81 164C89 151 91 119 89 90Z" fill="${look.hair}"/><path d="M160 84C168 106 165 137 159 164C151 151 149 119 151 90Z" fill="${look.hair}"/><path d="M77 92C77 55 98 37 120 37C145 37 164 56 164 92C155 82 148 68 139 53C128 72 100 84 77 92Z" fill="${look.hair}"/><path d="M98 54C107 44 120 41 133 45" fill="none" stroke="${hi}" stroke-width="4.2" stroke-linecap="round" opacity=".62"/><path d="M82 105c-1 17 1 32 3 45M158 105c1 17-1 32-3 45" fill="none" stroke="${hi}" stroke-width="2.8" stroke-linecap="round" opacity=".54"/>`;
    }
    if (st === 'spacebuns') {
      return `<path d="M77 92C77 56 97 38 120 38C144 38 163 57 164 93C154 82 147 67 139 52C132 70 109 86 77 92Z" fill="${look.hair}"/><path d="M98 54C108 44 122 41 136 46" fill="none" stroke="${hi}" stroke-width="4.3" stroke-linecap="round" opacity=".64"/>`;
    }
    if (st === 'fluffy') {
      const curls = [[88, 61, 17], [105, 49, 18], [127, 47, 18], [146, 56, 17], [156, 74, 12], [95, 77, 12], [114, 59, 12]];
      return `<g fill="${look.hair}">${curls.map((c) => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`).join('')}</g><path d="M99 54c4-6 10-9 16-8M124 42c7-3 15 1 19 7M143 53c5 1 9 5 11 9" fill="none" stroke="${hi}" stroke-width="3.6" stroke-linecap="round" opacity=".62"/>`;
    }
    if (st === 'wolf') {
      return `<path d="M77 91C77 56 98 37 122 37C147 37 164 57 163 90C157 78 149 65 141 54C136 69 126 79 116 82C121 72 123 62 122 53C107 68 95 82 77 91Z" fill="${look.hair}"/><path d="M120 39C123 25 135 17 148 19C139 25 134 34 133 43Z" fill="${look.hair}"/><path d="M125 35C129 28 136 24 142 23" fill="none" stroke="${hi}" stroke-width="2.6" stroke-linecap="round" opacity=".68"/><path d="M99 54C108 45 121 42 134 46" fill="none" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity=".62"/>`;
    }
    if (st === 'braid') {
      const plaits = [[158, 113, 10, 13, -22], [153, 126, 10.5, 13, 22], [155, 140, 10.5, 13, -22], [149, 153, 10, 13, 22], [150, 166, 9.5, 12, -22], [144, 178, 9, 11, 22]];
      const plaitSvg = plaits.map((p) => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${p[2]}" ry="${p[3]}" fill="${look.hair}" stroke="${hi}" stroke-width="1.25" opacity=".98" transform="rotate(${p[4]} ${p[0]} ${p[1]})"/>`).join('');
      return `<path d="M77 92C77 55 98 37 121 37C146 37 164 57 164 92C154 82 147 69 139 55C129 75 107 87 77 92Z" fill="${look.hair}"/><path d="M98 54C108 44 121 41 135 46" fill="none" stroke="${hi}" stroke-width="4.3" stroke-linecap="round" opacity=".64"/><g class="hair-braid">${plaitSvg}<path d="M138 171l-9-4v9Z" fill="${look.accent}"/><path d="M145 173l9-5v9Z" fill="${look.accent}"/><circle cx="141" cy="173" r="3.4" fill="${look.accent}"/></g>`;
    }
    return '';
  }

  function glassesMarkup() {
    return '<g class="glasses" fill="none" stroke="#674A3B" stroke-width="2.1"><circle cx="104" cy="96" r="12"/><circle cx="136" cy="96" r="12"/><path d="M116 96h8M92 94l-12-2M148 94l12-2" stroke-linecap="round"/></g><g fill="#FFFDF2" opacity=".1"><circle cx="104" cy="96" r="10"/><circle cx="136" cy="96" r="10"/></g>';
  }

  function starPath(cx, cy, outer, inner) {
    const points = [];
    for (let i = 0; i < 10; i++) {
      const angle = (-90 + i * 36) * Math.PI / 180;
      const radius = i % 2 === 0 ? outer : inner;
      points.push(`${i === 0 ? 'M' : 'L'}${(cx + Math.cos(angle) * radius).toFixed(1)} ${(cy + Math.sin(angle) * radius).toFixed(1)}`);
    }
    return points.join('') + 'Z';
  }

  function accessoryMarkup(look) {
    let out = '';
    if (look.beretColor) {
      out += `<g class="hair-accessory beret">
        <path d="M77 61C75 38 99 23 131 26C156 28 173 45 170 66C168 77 151 72 125 69C104 67 86 73 77 61Z" fill="${look.beretColor}"/>
        <path d="M98 43C111 35 127 32 143 36" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".13"/>
        <path d="M83 67C104 62 140 64 168 71" fill="none" stroke="${look.beretBand}" stroke-width="3.4" stroke-linecap="round" opacity=".95"/>
        <path d="M124 28c-1-5 2-8 6-9" fill="none" stroke="${look.beretColor}" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="132" cy="27" r="3.2" fill="${look.beretBand}"/>
      </g>`;
    }
    if (look.catEars) {
      out += `<g class="hair-accessory cat-ears">
        <path d="M82 62L77 23L110 39Z" fill="${look.hair}"/><path d="M158 62L163 23L130 39Z" fill="${look.hair}"/>
        <path d="M85 52L82 33L99 42Z" fill="#F7B2AA"/><path d="M155 52L158 33L141 42Z" fill="#F7B2AA"/>
        <path d="M82 31l-2 16M158 31l2 16" stroke="${look.hairHi}" stroke-width="2.3" stroke-linecap="round" opacity=".55"/>
      </g>`;
    }
    if (look.headphones) {
      out += `<g class="hair-accessory headphones">
        <path d="M68 88C65 29 175 29 172 88" fill="none" stroke="${look.eyeColor}" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M71 75C75 40 97 28 120 28" fill="none" stroke="${look.hairHi}" stroke-width="2" stroke-linecap="round" opacity=".55"/>
        <rect x="60" y="81" width="21" height="32" rx="9.5" fill="${look.accent}" stroke="${look.eyeColor}" stroke-width="2"/>
        <rect x="159" y="81" width="21" height="32" rx="9.5" fill="${look.accent}" stroke="${look.eyeColor}" stroke-width="2"/>
        <rect x="64" y="86" width="8.5" height="22" rx="4.2" fill="#FFF2E2" opacity=".9"/>
        <rect x="167.5" y="86" width="8.5" height="22" rx="4.2" fill="#FFF2E2" opacity=".9"/>
      </g>`;
    }
    if (look.ribbon) {
      const edge = '#B43F5D';
      out += `<g class="hair-accessory hair-bow">
        <path d="M154 53C151 62 144 69 134 74C138 63 143 55 150 49Z" fill="${look.ribbon}" stroke="${edge}" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M159 53C163 63 167 70 174 76C172 64 168 55 162 49Z" fill="${look.ribbon}" stroke="${edge}" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M155 48C144 31 130 33 132 47C134 59 147 57 156 48Z" fill="${look.ribbon}" stroke="${edge}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M157 48C169 31 183 34 180 48C177 60 164 57 156 48Z" fill="${look.ribbon}" stroke="${edge}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M143 42c4-3 9-3 13 1M165 43c4-4 8-3 11-1" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".24"/>
        <ellipse cx="156.5" cy="48" rx="6" ry="6.8" fill="${look.ribbon}" stroke="${edge}" stroke-width="1.6"/>
      </g>`;
    }
    if (look.starClip) {
      out += `<g class="hair-accessory star-clip">
        <path d="${starPath(158, 63, 10, 4.4)}" fill="${look.accent}" stroke="#C89536" stroke-width="1.1" stroke-linejoin="round"/>
        <circle cx="148" cy="54" r="1.8" fill="${look.accent}" opacity=".92"/><circle cx="168" cy="55" r="1.25" fill="#FFFFFF" opacity=".8"/>
      </g>`;
    }
    return out;
  }

  function outfitMarkup(look) {
    const outfit = look.outfit;
    if (outfit === 'scarf') {
      return `<g class="outfit scarf">
        <path d="M90 143C102 157 138 157 150 143" fill="none" stroke="${look.scarfColor}" stroke-width="14" stroke-linecap="round"/>
        <path d="M144 149c5 11 5 22 2 34l14 2c4-12 3-24-1-36Z" fill="${look.scarfColor}"/>
        <path d="M100 148C112 155 127 156 138 152" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".52"/>
        <path d="M149 162c4 6 4 13 2 18" fill="none" stroke="#E5C9AA" stroke-width="2" stroke-linecap="round" opacity=".75"/>
      </g>`;
    }
    if (outfit === 'hoodie') {
      return `<g class="outfit hoodie">
        <path d="M94 138C86 146 85 155 86 164M146 138c8 8 9 17 8 26" fill="none" stroke="${look.sweaterHi}" stroke-width="4" stroke-linecap="round" opacity=".72"/>
        <path d="M109 152c0 8-1 15-2 22M131 152c0 8 1 15 2 22" fill="none" stroke="${look.accent}" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="107" cy="174" r="2.1" fill="${look.accent}"/><circle cx="133" cy="174" r="2.1" fill="${look.accent}"/>
      </g>`;
    }
    if (outfit === 'stripes') {
      return `<g class="outfit stripes" fill="none" stroke="#FFF5E2" stroke-width="4.2" stroke-linecap="round" opacity=".64">
        <path d="M74 157C100 164 143 164 166 157"/><path d="M64 170C98 179 143 179 176 170"/><path d="M62 183C100 192 145 192 176 183"/><path d="M69 196C99 204 141 204 172 196"/>
      </g>`;
    }
    if (outfit === 'star') {
      return `<g class="outfit star-print">
        <path d="${starPath(145, 158, 8.2, 3.7)}" fill="${look.accent}" opacity=".92"/>
        <circle cx="99" cy="154" r="2.5" fill="${look.accent}" opacity=".78"/><circle cx="111" cy="166" r="1.6" fill="${look.accent}" opacity=".72"/>
      </g>`;
    }
    if (outfit === 'dots') {
      return `<g class="outfit dots-print" fill="${look.accent}" opacity=".7">
        <circle cx="92" cy="155" r="2.5"/><circle cx="109" cy="148" r="1.8"/><circle cx="125" cy="160" r="2.2"/><circle cx="143" cy="148" r="1.8"/><circle cx="154" cy="161" r="2.4"/><circle cx="105" cy="170" r="1.8"/><circle cx="136" cy="173" r="1.9"/><circle cx="161" cy="147" r="1.45"/><circle cx="78" cy="164" r="1.6"/>
      </g>`;
    }
    if (outfit === 'pearl') {
      return `<g class="outfit pearls">
        <path d="M102 139C110 147 130 147 138 139" fill="none" stroke="${look.accent}" stroke-width="3.2" stroke-linecap="round" opacity=".9"/>
        <g fill="${look.accent}" stroke="#E8CEAA" stroke-width=".8"><circle cx="104" cy="141" r="3.3"/><circle cx="112" cy="145.5" r="3.5"/><circle cx="120" cy="147" r="3.8"/><circle cx="128" cy="145.5" r="3.5"/><circle cx="136" cy="141" r="3.3"/></g>
        <g fill="#FFFFFF" opacity=".72"><circle cx="103" cy="140" r="1"/><circle cx="119" cy="145.7" r="1.1"/><circle cx="135" cy="140" r="1"/></g>
      </g>`;
    }
    return '';
  }

  /* 只画桌面以上的身体，桌子和手由 seatMarkup 负责遮挡关系 */
  function bodyMarkup(look) {
    const glasses = look.glasses ? glassesMarkup() : '';
    const freckles = look.freckles ? '<g fill="#B46F55" opacity=".58"><circle cx="91" cy="111" r="1.25"/><circle cx="97" cy="114" r="1.1"/><circle cx="103" cy="111.5" r="1.05"/><circle cx="137" cy="111.5" r="1.05"/><circle cx="143" cy="114" r="1.1"/><circle cx="149" cy="111" r="1.25"/></g>' : '';
    const bandaid = look.bandaid ? '<g class="face-bandaid" transform="rotate(-18 148 113)"><rect x="141" y="109.5" width="23" height="8.2" rx="4.1" fill="#FFE2BC" stroke="#DAAA82" stroke-width="1"/><rect x="147.5" y="110.7" width="10" height="5.8" rx="2" fill="#F0C89D" opacity=".82"/><circle cx="143.5" cy="113.6" r=".8" fill="#D7A47B"/><circle cx="156.2" cy="113.6" r=".8" fill="#D7A47B"/></g>' : '';
    const mouth = look.mouth === 'cat'
      ? '<path d="M111.5 109.5q4.2 4.4 8.4 0q4.2 4.4 8.4 0" fill="none" stroke="#8E5147" stroke-width="2.2" stroke-linecap="round"/>'
      : '<path d="M114 109Q120 115 126 109" fill="none" stroke="#8E5147" stroke-width="2.4" stroke-linecap="round"/>';
    return `
      ${hairBack(look)}
      <path d="M57 205C57 165 79 139 101 135L139 135C161 139 183 165 183 205V217H57Z" fill="${look.sweater}"/>
      <path d="M84 146C92 139 103 136 111 135L120 150L129 135C139 136 149 140 157 147" fill="none" stroke="${look.sweaterHi}" stroke-width="5.5" stroke-linecap="round" opacity=".7"/>
      <rect x="102" y="123" width="36" height="24" rx="14" fill="${look.skin}"/>
      <path d="M103 135C104 145 113 152 120 153C128 152 137 144 137 135Z" fill="${look.accent}"/>
      ${outfitMarkup(look)}
      <ellipse cx="77" cy="96" rx="8" ry="10" fill="${look.skin}"/><ellipse cx="163" cy="96" rx="8" ry="10" fill="${look.skin}"/>
      <ellipse cx="120" cy="92" rx="43" ry="40" fill="${look.skin}"/>
      ${hairFront(look)}
      ${accessoryMarkup(look)}
      <ellipse cx="97" cy="108" rx="7" ry="4" fill="#F39A91" opacity=".46"/><ellipse cx="143" cy="108" rx="7" ry="4" fill="#F39A91" opacity=".46"/>
      ${freckles}${bandaid}
      ${eye('104', look.eyeColor)}${eye('136', look.eyeColor)}
      ${mouth}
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
  function seatMarkup(seat, who, hasAnySelf, options) {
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
      out += `<g class="desk-items">${prop === 'laptop' ? laptopMarkup(look) : bookMarkup(look)}${options && options.mug === false ? '' : mugMarkup(look)}</g>`;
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

  // 同桌的桌子是连续的：如果每人的杯子跟着自己的座位一起画，右边同桌后画的桌面会盖住杯柄。
  // 主页面因此把杯子留到同一排的座位全部画完后再叠加；桌面小卡只有一个人，仍使用默认的内嵌杯子。
  function mugLayerMarkup(seat, who) {
    if (!who || !LOOKS[who.look]) return '';
    return `<g class="seat-mug-overlay" data-mug-for="${seat.id}" data-state="${who.state}" transform="translate(${seat.cx - 120} ${seat.top})" aria-hidden="true">${mugMarkup(LOOKS[who.look])}</g>`;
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
    mugLayerMarkup: mugLayerMarkup,
    avatarPreview: avatarPreview
  };
})();
