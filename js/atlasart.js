/* Hand-drawn SVG stickers for the extra picture-book collections. */
window.GameIllustrations.extend(function (art) {
  "use strict";
  var p = "#f7e3aa", gold = "#f0ba68", red = "#e98e7e", blue = "#89bfd2", green = "#9cb878";
  var lavender = "#b8a6d6", cream = "#fff3d6", brown = "#ae8060", dark = "#5a4345", ink = "#6c5751";
  var a = {};
  function path(d, fill, stroke) {
    return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (stroke ? ' stroke="' + stroke + '"' : "") + '/>';
  }
  function rect(x, y, w, h, r, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '"/>';
  }
  function oval(x, y, rx, ry, fill) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"/>';
  }
  function circle(x, y, r, fill) { return oval(x, y, r, r, fill); }
  function layer(d, x, y, scale) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (scale || 1) + ')">' + d + '</g>';
  }
  function stroke(d, color, size) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + size + '"/>';
  }
  function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="3.8" fill="' + dark + '" stroke="none"/>'; }
  function face(x, y, mouth) {
    return layer(dot(-13, -3) + dot(13, -3) + path(mouth || "M-7 9q7 8 14 0"), x, y);
  }
  function nose(x, y, fill) { return oval(x, y, 10, 6, fill || dark); }
  function ears(fill, x, y) { return circle(x, y, 15, fill) + circle(180 - x, y, 15, fill); }
  function sprout(x, y) {
    return layer(path("M0 5q-19 0-21-16Q-5-12 0 5 6-13 24-13 16 3 0 5Z", green) + path("M0 9v-12"), x, y);
  }
  function drop(x, y, scale) {
    return layer(path("M0-13q10 12 10 19a10 10 0 0 1-20 0q0-7 10-19Z", blue), x, y, scale);
  }
  // Animal portraits share a paper edge and use distinct silhouettes.
  a.lion = path("M88 17q13-8 25 3 15-1 21 13 15 3 15 18 12 10 6 24 3 15-12 22-3 14-21 15-10 13-25 7-16 8-28-3-17 4-25-10-15-3-16-20-11-12-4-25-1-15 14-21 4-15 19-16 12-11 31-7Z", "#d78a4e") +
    ears(gold, 58, 41) + oval(90, 72, 43, 38, gold) + oval(90, 83, 24, 17, p) + face(90, 68, "M-10 18q6 6 10-2 4 8 10 2") + nose(90, 76);
  a.tiger = ears(red, 53, 41) + oval(90, 72, 53, 41, "#eda064") + oval(90, 87, 35, 20, cream) +
    path("M79 32l11 22 11-22m-57 18 18 10-23-1m2 8 18 8-23-1m100-24-18 10 23-1m-2 8-18 8 23-1", dark) +
    face(90, 67, "M-8 18q5 7 8 0 3 7 8 0") + nose(90, 76);
  a.elephant = oval(53, 65, 31, 36, lavender) + oval(127, 65, 31, 36, lavender) +
    oval(52, 64, 20, 25, "#e9b4c7") + oval(128, 64, 20, 25, "#e9b4c7") +
    path("M55 67q0-33 35-33t35 33q1 19-16 29-6 4-6 16 0 10 9 8 4-2 1-7-2-6 4-8 12-1 13 11-1 15-17 16-28 1-31-27l-2-8q-24-4-25-30Z", "#a7b6d6") +
    dot(73, 69) + dot(108, 69) + path("M85 93h15m-13 9h12");
  a.monkey = ears(brown, 48, 70) + oval(90, 69, 47, 43, brown) +
    path("M51 73q-3-28 23-29 11 0 16 11 8-11 18-11 24 1 22 29 7 34-40 36-45-2-39-36Z", "#efbf92") +
    path("M76 29q1-14 12-15 6 7 5 16 10-13 19-8l-9 12", brown) + face(90, 76);
  a.bear = ears(brown, 55, 40) + oval(90, 73, 51, 39, "#be946f") +
    oval(90, 88, 24, 16, "#efd2a4") + face(90, 67, "M-7 26q7 6 14 0") + nose(90, 83);
  a.giraffe = path("M79 119l8-65-11-16 7-14 33-1 20 14-2 17-23 4 6 61Z", gold) +
    path("M86 30 78 12m30 11 3-12", null, ink) + circle(78, 12, 5, brown) + circle(111, 12, 5, brown) +
    path("M81 36q-21-18-25-8 0 10 18 14m43-11q24-15 30-3-7 12-22 13", gold) +
    path("M95 63l10 5-3 10-11-4Zm9 22 9 4 2 10-10 1Zm-18 13 10 4-1 11-13-1Z", brown) + dot(111, 38) + path("M123 47h9");
  a.zebra = path("M65 108 69 60 83 35l19-5 25 14 19 19-11 17-31-6-5 35Z", cream) +
    path("M72 66 77 42 67 19l15 7 10 17m10-12 9-19 8 11-3 16", cream) +
    path("M67 85q-11-41 17-53l-3 21-5 5-5 23Z", dark) +
    path("M82 64l18 3-19 6Zm-6 15 25 4-26 6Zm-3 17 25 2-26 7Zm31-59 4 12-12-11Zm17 5 2 14-8-14Z", dark) +
    oval(132, 67, 15, 12, "#ccbfb5") + dot(106, 49);
  a.panda = ears(dark, 55, 40) + oval(90, 73, 51, 39, cream) + oval(69, 71, 13, 16, dark) + oval(111, 71, 13, 16, dark) +
    circle(72, 69, 3.5, cream) + circle(108, 69, 3.5, cream) + nose(90, 84) + path("M83 95q7 7 14 0");
  a.fox = path("M71 98q41 0 48-33 46 5 38 33-10 31-68 23Z", "#e9a066") +
    path("M133 69q33 10 24 32l-20 7-12-9-8-15Z", cream) +
    path("M49 64 44 28l37 20q10-4 17 0l36-20-5 37q10 20-8 31L90 111 60 95q-20-13-11-31Z", "#e79b57") +
    path("M57 56 54 42l16 10m40 0 15-10-3 15", "#eaa398") +
    path("M47 76q26-7 43 19 12-26 40-22 5 21-40 39-44-20-43-36Z", cream) + dot(72, 69) + dot(108, 69) + nose(90, 94);
  a.snake = stroke("M39 97q19 20 59 11 44-7 26-26-12-11-47-7-35 1-35-15 0-19 33-12", ink, 23) +
    stroke("M39 97q19 20 59 11 44-7 26-26-12-11-47-7-35 1-35-15 0-19 33-12", "#94b86e", 18) +
    oval(91, 46, 24, 17, "#a6c477") + dot(93, 42) + stroke("M112 53l13 5 6-4m-6 4 4 5", red, 3) + path("M88 53q9 6 17 1");

  // Garden and small creatures.
  a.flower = stroke("M89 68v51", "#688f5e", 6) + sprout(89, 91) +
    circle(90, 35, 17, red) + circle(112, 53, 17, red) + circle(105, 75, 17, red) +
    circle(75, 75, 17, red) + circle(69, 51, 17, red) + circle(90, 57, 17, gold);
  a.leaf = path("M50 108Q32 51 133 28 143 73 109 94 81 116 50 108Z", green) +
    stroke("M43 116q19-21 72-60m-47 38-3-26m17 13 26 1m-10-15 0-17", "#567c58", 3);
  a.grass = path("M42 113q9-28-7-49 30 16 37 43-3-43 18-71 1 35 3 69 15-38 46-46-18 20-19 50 14-17 28-22-10 20-10 26Z", green) +
    stroke("M52 113h85", "#689057", 5);
  a.bee = oval(72, 48, 18, 24, "#e5f1e8") + oval(103, 42, 17, 24, "#e5f1e8") + oval(86, 78, 47, 24, gold) +
    path("M53 62q9 13 1 31l16 7q10-23-1-46Zm24-8q13 20 3 47l14 1q11-25-2-47Z", dark) +
    dot(115, 76) + path("M114 85q7 3 12-1M109 55l6-14m4 17 11-11") + stroke("M29 78H18m12 12h-9", red, 3);
  a.butterfly = path("M89 70Q63 19 40 30 13 46 59 80 24 98 51 113q26 7 38-33 13 40 39 33 29-14-5-34 45-34 18-49-23-10-52 40Z", red) +
    oval(58, 57, 14, 16, gold) + oval(121, 57, 14, 16, gold) + oval(63, 95, 10, 9, lavender) + oval(116, 95, 10, 9, lavender) +
    oval(90, 74, 6, 25, dark) + path("M88 52q-4-14-14-15m18 15q4-14 14-15");
  a.ant = path("m68 67-11-15-15 3m35 10 3-21 11-6m-9 33 12-14 14 2m-35 16-19 3-6 15m36-14-6 20 9 5m8-21 13 13 16 2") +
    oval(48, 75, 26, 22, brown) + oval(81, 73, 19, 15, brown) + circle(112, 68, 19, "#b68b75") +
    path("M108 52q0-16 11-19m2 21 13-13") + dot(117, 66) + path("M117 75q5 3 10-1");
  a.snail = path("M32 98q20-10 55-10h31l11-22q12-11 22 1l-6 15 6 10q10 21-29 21H35q-11-1-3-15Z", green) +
    circle(80, 76, 31, gold) + path("M74 82q-10-5-2-15 13-12 23 0 13 19-10 27-23 8-31-10") +
    path("M130 64l-5-14m15 12 8-14") + dot(138, 72);
  a.worm = stroke("M34 101q34 18 46-20 11-37 35-18 9 7 15 5", ink, 25) +
    stroke("M34 101q34 18 46-20 11-37 35-18 9 7 15 5", red, 20) +
    circle(137, 66, 17, "#eea392") + dot(142, 61) + path("M138 73q7 4 13-1m-104 29-2 10m16-14 6 10m8-21 10 5m-1-23 10 4");
  a.ladybug = circle(90, 52, 20, dark) + oval(90, 79, 43, 34, red) +
    path("M90 49v62M73 39l-9-10m43 10 9-10") + circle(72, 69, 7, dark) + circle(108, 69, 7, dark) +
    circle(69, 90, 6, dark) + circle(111, 90, 6, dark) + circle(82, 101, 5, dark) + circle(98, 102, 5, dark);
  a.spider = stroke("M91 18v41m-30 10L45 55 32 61m27 20-21-4-10 13m34 1-19 6-6 16m32-12-11 10 2 11m59-53 16-14 13 6m-27 20 21-4 10 13m-34 1 19 6 6 16m-32-12 11 10-2 11", ink, 4) +
    oval(90, 80, 34, 25, lavender) + circle(80, 78, 7, cream) + circle(100, 78, 7, cream) + dot(81, 78) + dot(99, 78) + path("M84 93q6 4 12 0");

  // Produce and food.
  a.pear = path("M70 51q0-25 20-25 19 0 20 25l9 15q26 35-7 48-21 8-44 0-33-13-7-48Z", "#b8c778") + sprout(90, 25) + stroke("M66 79q-5 11 1 18", "#e7e7a6", 4);
  a.peach = path("M90 42q-22-20-46 2-15 18-3 44 12 20 37 26l12 4 13-5q29-8 39-37 7-27-14-38-18-9-38 4Z", "#f0ab91") +
    path("M90 44q16 27-3 60", null, "#bd7e76") + sprout(90, 35);
  a.watermelon = path("M21 62 155 51Q146 103 102 115 57 128 21 62Z", green) +
    path("M28 66 148 57Q139 96 99 108 61 116 28 66Z", "#f7dca0") +
    path("M32 65 144 56Q129 96 99 104 64 112 32 65Z", red) + path("M61 72l4 5m15 11 1-7m20 7 3-7m19-11 3-5", null, dark);
  a.carrot = path("M125 49q-13-4-18-30 21 6 23 19 10-24 24-21-1 15-20 31 17-8 27 1-13 11-36 8Z", green) +
    path("M30 112q8-21 53-60 19-18 36-10 20 12-2 35-37 42-87 35Z", "#f0a366") +
    path("m57 95-4-8m20-2-8-10m27-1-7-13m22 5-2-12");
  a.potato = path("M29 74q0-30 38-43 24-8 54 6 36 16 30 44-5 32-55 35-52 5-67-20-5-10 0-22Z", "#ce9d70") +
    path("M52 63q9-7 14 0m49-2q7 0 8 6M57 92h.1m34-39h.1m21 38h.1", null, "#a87659");
  a.tomato = path("M89 46q-41-15-52 17-12 33 22 46 12 5 30 2 13 4 30-2 34-17 24-44-10-34-54-19Z", red) +
    path("m88 30 6 12 22-1-13 10 11 10-22-4-13 8 2-13-19-3 19-6Z", green) + stroke("M54 73q-3 10 2 16", "#ffc5a1", 4);
  a.corn = path("M58 102Q41 77 81 32q18-19 43-7 24 16 5 44-30 51-61 46Z", gold) +
    path("M61 114q-16-15-13-55 20 5 28 26 18-31 50-29-20 46-51 60Z", green) +
    path("m74 50 50 12m-40-25 49 13m-28-24-26 42m40-37-24 42m-35-9 47 11", null, "#c48b51");
  a.cucumber = path("M37 83q31-33 75-47 25-8 31 10 5 17-18 37-37 30-75 30-24 0-23-12 0-9 10-18Z", "#84aa6e") +
    path("m43 96 84-45m-71 52 78-46", null, "#668d5a") + oval(63, 109, 22, 10, "#dbe4a8") + oval(68, 106, 15, 6, "#eff2c2") + path("M63 106h.1m6 2h.1m6-3h.1");
  a.noodles = oval(90, 78, 54, 14, gold) + path("M35 77h110q-4 27-31 38H66Q39 108 35 77Z", "#8db9c5") +
    stroke("M48 75q4-22 19-3 8-29 21-8 4 7 10 0 15-11 19 0 6 11 16 6m-58-6q12-14 33 5", "#ddb368", 5) +
    stroke("m104 56 43-27m-38 30 45-19", brown, 4);
  a.yogurt = path("M56 57h68l-9 48q-2 12-12 12H77q-11 0-12-12Z", "#c7cbe4") + oval(90, 57, 34, 9, cream) +
    stroke("m106 53 28-32q5-6 8-2", "#92aab7", 5) + path("M84 78q10-13 18 0-4 14-11 15-8-2-7-15Z", red) + path("m89 76 3-7 7 4", green);

  // Things around the home and bathroom.
  a.door = rect(49, 19, 82, 103, 5, brown) + rect(57, 27, 66, 95, 4, "#e9b989") +
    rect(67, 38, 44, 29, 4, p) + rect(67, 81, 44, 30, 4, p) + circle(112, 75, 4, dark);
  a.window = rect(38, 26, 104, 88, 7, brown) + rect(45, 32, 90, 75, 4, blue) +
    path("M46 87q26-19 51 2 15-13 36-8v25H46Z", green) + circle(107, 55, 12, p) + stroke("M90 32v75m-44-38h88", cream, 5);
  a.bed = rect(26, 56, 17, 63, 5, brown) + rect(140, 81, 15, 38, 5, brown) + rect(37, 77, 113, 31, 7, "#a7b0d7") +
    oval(58, 74, 21, 10, cream) + path("M78 73h57q13 1 14 11v17H78Z", lavender) + stroke("M84 83h50m-49 8h52", "#ddcae3", 3);
  a.pillow = path("M38 50q-7-12 5-12 13 1 24 3 36-6 64 0 12-3 17 2 4 4-2 12 5 19-1 33 7 12-2 15-11 4-24 1-33 5-62-1-15 5-21-1-4-3 2-12-6-19 0-40Z", "#b9cee4") +
    path("M50 55q36-10 78-4m-77 42q37 7 77 1", null, "#91b0cc");
  a.blanket = rect(36, 29, 112, 81, 9, lavender) + path("M37 86q39-6 67 13l44-3v13H37Z", "#dbbedb") +
    stroke("M62 34v69m24-69v68m23-69v68m23-68v63m-93-45h107m-107 16h107m-107 16h107", "#f3e1e5", 2) + path("M45 110v10m15-10v10m15-10v10m15-10v10m15-10v10m15-10v10m15-10v10");
  a.lamp = rect(85, 59, 10, 50, 3, brown) + oval(90, 111, 36, 10, brown) +
    path("M52 64l20-44h36l20 44Z", gold) + stroke("M113 64v23", ink, 2) + circle(113, 89, 4, red) + stroke("M72 37h36", "#ffe4ad", 4);
  a.clock = circle(90, 70, 48, brown) + circle(90, 70, 40, cream) + stroke("M90 38v5m0 54v5M55 70h5m60 0h5m-35-2V51m0 19 16 8", dark, 4) + circle(90, 70, 4, red);
  a.cup = path("M117 58q34-12 28 17-4 14-25 11l-2-10q15 4 19-7 1-10-20-4Z", "#8fb4cc") +
    path("M57 47h63l-3 44q-2 17-16 18H77q-14-2-16-17Z", blue) + oval(89, 47, 32, 9, "#dceddf") + stroke("M72 62l2 29", "#dfefe1", 4);
  a.spoon = stroke("M91 61v55", ink, 14) + stroke("M91 62v53", "#bacbd1", 10) +
    oval(90, 46, 24, 26, "#aec4cf") + oval(90, 44, 16, 17, "#d7e1df");
  a.plate = oval(90, 77, 65, 35, "#b0c8d9") + oval(90, 73, 53, 26, cream) + oval(90, 73, 40, 18, "#e7dcb9") + path("M50 85q40 17 80-1", null, "#b4a987");
  a.soap = rect(42, 63, 96, 47, 18, "#db91a8") + rect(49, 66, 82, 22, 12, "#efb6bf") +
    circle(70, 50, 11, blue) + circle(95, 43, 15, "#c5e4e2") + circle(117, 29, 8, "#d8ebdf") + stroke("M52 94h76", "#f5ccca", 4);
  a.towel = rect(46, 38, 88, 70, 8, blue) + rect(50, 41, 75, 28, 8, "#accecf") + path("M51 91h77m-74 17v10m12-10v10m12-10v10m12-10v10m12-10v10m12-10v10m12-10v10") +
    stroke("M56 80h68", cream, 4);
  a.toothbrush = path("M34 101q6-14 22-13l54-40 16-5q15 3 11 13-2 4-14 5L65 103q-22 20-32 11-4-3 1-13Z", "#92beac") +
    path("m106 51-8-17 33-9 9 17-14 4-4-9-4 12-5-10-1 11Z", cream) + stroke("m46 104 16-8", "#dbead1", 4);
  a.toothpaste = path("M40 91 46 65l76-35 20 30-73 50Z", blue) + path("M51 80 128 42l5 9-71 45Z", cream) +
    path("M36 86 54 94 43 112 26 103Z", "#9ca8ce") + stroke("m123 31 18 29", "#d8e7dd", 4);
  a.comb = rect(36, 39, 108, 25, 9, red) + stroke("M44 64v38m11-38v38m11-38v38m11-38v38m11-38v38m11-38v38m11-38v38m11-38v38m11-38v38", "#bb776d", 6) +
    stroke("M46 51h86", "#f7bcac", 4);
  a.mirror = rect(84, 86, 13, 33, 6, brown) + oval(90, 57, 34, 43, brown) + oval(90, 57, 27, 35, blue) + stroke("m74 56 20-24m-12 36 20-23", "#e9f3df", 4);
  a.shower = stroke("M54 106V45q0-22 25-22h16l12 11", "#91a3b0", 7) + path("M91 38q13-18 25-9 8 9 7 15l-26 7Z", blue) +
    drop(106, 67, .5) + drop(125, 73, .5) + drop(143, 63, .5) + drop(133, 95, .5);
  a.bathtub = path("M26 72h128q-1 40-24 43H51q-18-2-25-43Z", blue) + rect(20, 67, 140, 13, 5, cream) +
    stroke("m50 114-3 8m83-8 4 8m-4-57V46q0-8-8-8-7 0-7 8", "#8b9ba8", 5) +
    circle(58, 57, 9, "#d0e9e6") + circle(72, 58, 11, "#d9ebe0") + circle(84, 53, 8, "#d0e9e6");
  a.sink = path("M27 76h126q-1 28-25 30H52q-22-2-25-30Z", blue) + oval(90, 74, 63, 10, cream) +
    rect(78, 105, 24, 18, 3, "#9eafc4") + stroke("M100 70V44q0-14-11-14t-11 12", "#8b9ba8", 6) + drop(78, 56, .48);
  a.tissue = path("M38 79 53 63h77l15 16v34H38Z", blue) + path("M38 79h107v34H38Z", "#a2c8c5") +
    path("M66 70 66 32q9 5 19-2 12-7 25-1l7 40Z", cream) + path("M86 34q-8 16-6 28m27-31q-11 14-10 29", null, "#ccb998");
  // Getting dressed and going outside.
  a.sunglasses = stroke("M28 55h16m91 0h16m-79 8q17-14 36 0", dark, 6) +
    rect(37, 50, 47, 36, 14, "#718da7") + rect(96, 50, 47, 36, 14, "#718da7") +
    stroke("m45 70 16-14m-7 20 15-13m35 7 16-14m-7 20 15-13", "#bdd1dc", 3);
  a.umbrella = stroke("M88 55v51q0 17 16 17 10 0 11-10", "#847687", 6) +
    path("M22 66q10-41 67-48 56 8 68 48-23-15-45 0-24-16-45 0-21-15-45 0Z", red) +
    path("M67 66q1-34 22-48 23 19 23 48-25-15-45 0Z", p) + stroke("M89 18v-9", ink, 3);
  function boot() {
    return path("M43 32h46v44q5 12 18 11 19 0 21 11v11H44Z", gold) +
      path("M43 98h85v11H43Zm0-57h46v9H43Z", "#c88951") + stroke("M54 60v25", "#ffe1a0", 4);
  }
  a.boots = layer(boot(), -10, 0, .87) + layer(boot(), 34, 16, .93);
  a.scarf = path("M88 34q25-10 42 0 19 14 4 32-11 11-40 7l3 46H70L62 67q-24-4-23-20 2-16 49-13Z", red) +
    stroke("M43 49q47 16 94-2m-89 14q37 13 79-3m-59 35h27m-29 12h28", p, 4) + path("M73 119v6m10-6v6m10-6v6");
  function mitten(fill) {
    return path("M47 105 34 77q-6-16 6-17 8-1 14 12l1-33q0-12 15-12 17 1 20 17l5 30-11 31Z", fill) +
      rect(47, 101, 37, 13, 5, p);
  }
  a.gloves = mitten("#dc9eb3") + '<g transform="translate(187 4) scale(-1 1)">' + mitten(lavender) + '</g>';
  a.raincoat = layer(art.coat, 14, 3, .88) + drop(31, 39, .52) + drop(148, 34, .55) + drop(150, 66, .5);
  a.backpack = path("M50 56q-17 2-17 29v21m96-50q17 2 17 29v21M71 35q1-16 19-16t19 16", null, ink) +
    rect(44, 31, 92, 87, 18, "#8cb7b7") + rect(52, 78, 76, 33, 9, "#a8c9bc") +
    stroke("M52 53q0-13 13-13h48q13 0 14 13", "#dfedc8", 4) + rect(79, 57, 22, 13, 4, gold);
  a.bottle = rect(75, 18, 30, 16, 5, "#8aad90") + path("M75 34h30v13q17 7 17 24v34q0 13-12 13H70q-12 0-12-13V71q0-17 17-24Z", "#a5cfda") +
    path("M62 77q15-5 28 0 13 5 28 0v24q0 13-10 13H71q-9 0-9-13Z", "#6db5d0") + stroke("m70 62-1 34", "#e4f1df", 4);
  a.lunchbox = rect(69, 35, 42, 25, 8, brown) + rect(77, 41, 26, 15, 4, p) +
    rect(36, 54, 108, 60, 13, red) + rect(33, 51, 114, 24, 8, "#f2ba86") +
    rect(79, 68, 22, 16, 5, "#fff0b0") + stroke("M54 93h17m38 0h17", "#f7c7b6", 4);
  a.helmet = path("M30 77q0-49 55-56 59-2 66 49l-22 15H57l-7 10H29Z", red) +
    path("M29 91h25l9-14h73l-12 15H67l-8 7H28Z", "#b67e76") +
    path("M47 62q11-24 35-29m4 24q12-17 32-16m-10 12 12 2", null, "#ffcdab") + stroke("M117 90q0 23-19 24-16 0-17-20", ink, 4);

  // Large playground silhouettes and small playthings.
  a.slide = stroke("M40 115 64 35m-8 28h23m-30 19h23m-28 20h25m7-67h19m-18 0v29", brown, 6) +
    path("M74 34h20q3 58 40 64l21-1v14q-48 15-72-36-7-19-9-41Z", red) + stroke("M89 42q9 48 45 62", p, 4);
  a.swing = stroke("M36 119 62 25h55l27 94M69 25v67m41-67v67", brown, 7) +
    rect(62, 90, 56, 14, 5, red) + stroke("M56 47h70", "#d8a582", 4);
  a.seesaw = path("m71 119 19-42 20 42Z", blue) +
    path("m26 64 127 31-4 13L22 78Z", gold) + stroke("M48 69v-17h9m74 40V72h9", ink, 5) + circle(90, 86, 6, red);
  a.sandbox = path("M49 61h83l30 40-12 15H31l-13-15Z", brown) + path("M22 100h137l-27-36H50Z", p) +
    path("m54 93 10-24h13l7 24m13 3 12-22 17 11 5 11", "#e9bb79") + stroke("M38 108h106", "#d6aa7e", 4);
  a.scooter = circle(49, 107, 14, dark) + circle(129, 107, 14, dark) + circle(49, 107, 6, cream) + circle(129, 107, 6, cream) +
    stroke("M48 100h73l7-12V37m-16 0h37", "#699d9f", 9) + stroke("M47 100h62", gold, 5);
  a.skateboard = circle(54, 99, 14, dark) + circle(125, 99, 14, dark) + circle(54, 99, 6, cream) + circle(125, 99, 6, cream) +
    path("M22 66q19 14 39 12h58q22 1 38-15 10 3 1 13-12 16-38 16H60Q30 92 19 76q-4-6 3-10Z", red) +
    stroke("M39 79h105", "#f6c09e", 3);
  a.puzzle = path("M46 33h41q-10 12 1 19 13 6 16-8l-3-11h33v39q-13-7-17 4-3 11 11 12l6-2v25H94q7-12-4-17-14-4-16 9l2 8H46V80q14 7 18-3 2-10-12-13l-6 2Z", blue) +
    path("M89 52v10m15 18h10", null, "#d2e9d9") + circle(77, 78, 7, gold);
  a.bucket = path("M52 62q0-31 18-40 20-10 39 0 19 10 19 40", null, ink) +
    path("M43 62h95l-18 52H62Z", red) + oval(90, 61, 48, 9, gold) + stroke("M60 75l12 28", "#ffc0a5", 4);
  a.shovel = stroke("M92 38v51", brown, 9) + path("M74 22q18-9 36 0l-3 18H77Z", gold) +
    path("M62 83q30-13 59 0-4 28-29 39-25-11-30-39Z", red) + stroke("M92 90v16", "#f9c3a2", 4);
  function bubble(x, y, r) {
    return circle(x, y, r, "#bce3e8") + stroke("M" + (x-r*.66) + " " + y + "q0-" + r*.58 + " " + r*.62 + "-" + r*.62, cream, 3);
  }
  a.bubbles = bubble(66, 76, 32) + bubble(124, 48, 19) + bubble(117, 103, 14) + bubble(49, 29, 9);

  // Familiar landscapes and their weather.
  function snowflake(x, y, scale) {
    return layer(stroke("M0-19v38m-17-9 34-20m-34 0 34 20M0-11l-5-5m5 5 5-5m-5 27-5 5m5-5 5 5m-16-19-6 1m6-1-1-6m23 6 1-6m-1 6 6 1", "#8bb9d0", 3), x, y, scale);
  }
  a.snow = snowflake(80, 69, 2) + snowflake(123, 40, .91) + snowflake(126, 95, .75);
  a.wind = stroke("M26 53h80q18 0 12-13-5-10-17-5M44 69h94q17 0 18 11 0 11-16 12M23 87h80q13 0 12 10-1 12-16 9", "#76a8b7", 5) +
    layer(a.leaf, 35, 58, .47);
  a.rainbow = stroke("M28 108c0-91 124-91 124 0", red, 12) + stroke("M39 108c0-74 102-74 102 0", gold, 10) +
    stroke("M48 108c0-63 84-63 84 0", p, 9) + stroke("M56 108c0-53 68-53 68 0", green, 9) +
    stroke("M64 108c0-42 52-42 52 0", blue, 8) + oval(33, 109, 23, 10, cream) + oval(145, 108, 23, 10, cream);
  a.snowman = circle(90, 86, 34, "#f3f2e7") + circle(90, 44, 26, cream) +
    path("M66 60q24 10 48-1l5 11-10 5 6 18-13 1-5-22q-16-1-31-5Z", red) +
    path("M79 21V8h27v13m-37 0h45v8H69Z", "#a7b3d8") +
    dot(81, 42) + dot(99, 42) + path("m91 45 27 7-26 5Z", gold) + circle(91, 86, 4, brown) + circle(91, 100, 4, brown);
  a.river = path("M24 99q16-11 25-41l27-19 66 7 14 30 5 25q-59 29-137-2Z", green) +
    path("M94 45q-2 15-21 23-14 9 18 12 37 4 19 19l-8 15H69q32-22 4-22-45-9-19-30 21-11 24-21Z", blue) +
    stroke("M83 70q-6 5 9 8m-12 30 20-4", "#d4e9db", 3);
  a.lake = oval(90, 83, 72, 31, green) + oval(90, 83, 59, 22, blue) +
    stroke("M49 80h28m24 6h28m-52 8h21", "#d6eddb", 3) +
    path("M36 68V33l-11 23h21Zm109 0V34l-12 23h24Z", "#80a572");
  a.mountain = path("M16 108 70 34l26 34 23-51 44 91Z", "#8fad87") +
    path("m70 34 17 23-12-3-7 8-14-5Zm49-17 16 32-14-4-10 12-8-6Z", cream) +
    path("m78 109 21-41 15 41Z", "#6f977e") + path("M40 111h108");
  a.beach = oval(90, 81, 72, 38, p) +
    path("M22 70q14-25 62-27 46-2 66 22-13 20-43 17-24-1-36 12-19 10-44-1Z", blue) +
    stroke("M37 80q41 9 59-6 18-11 41-7", "#dff0e2", 4) + oval(112, 96, 5, 9, brown) + oval(132, 89, 5, 9, brown);
  a.rock = path("M38 92 55 51l37-17 42 9 23 30-8 28-35 16-47-2Z", "#a7a3b3") +
    path("m55 51 35 16 44-24m-44 24-13 34 37 16m-37-16-39-9m39 9 72 0", null, "#777889");
  a.shell = path("M90 117Q51 107 34 86 22 71 32 61q4-12 18-11 4-16 23-15 7-13 18-9 14-4 22 9 17-1 20 14 16-1 19 12 17 14-8 41-22 15-54 15Z", "#e9a994") +
    path("m90 107-42-56m42 56-18-71m18 71 1-80m-1 80 22-72m-22 72 44-59", null, "#b77c76") + rect(75, 105, 30, 12, 6, gold);

  // Face and gesture changes carry meaning beyond color.
  var heart = path("M0 12Q-22-4-10-12q6-5 10 4 7-9 13-4Q24-4 0 12Z", red);
  var sun = circle(0, 0, 10, gold) + path("M0-16v-4m0 36v4m16-20h4m-40 0h4m28-12 3-3m-30 30 3-3m-3-27 3 3m24 24 3 3");
  var moon = path("M6-15a17 17 0 1 0 8 26Q-2 5 6-15Z", p);
  function portrait(expression, extra) {
    return path("M52 101q4-18 37-18 36 0 40 22l3 16H48Z", blue) +
      ears("#f0c39c", 51, 65) + oval(90, 62, 40, 40, "#f2c5a0") +
      path("M52 54q-4-31 36-37 43 0 43 38-20-5-32-18-15 17-47 17Z", brown) +
      layer(expression, 90, 68) + (extra || "");
  }
  var eyes = dot(-15, -4) + dot(15, -4);
  var smile = path("M-13 7q13 16 26 0-12 5-26 0Z", "#965852");
  var closed = path("M-21-6q6 6 12 0m18 0q6 6 12 0");
  a.happy = portrait(eyes + smile, layer(heart, 140, 34, .63));
  a.sad = portrait(eyes + path("M-9 12q9-9 18 0m-31-25 11 3m22 0 11-3"), drop(108, 77, .44));
  a.angry = portrait(eyes + stroke("m-22-17 13 7m18 0 13-7m-30 29h16", "#9c685a", 3),
    layer(path("m-12 2 8-5-1-8 8 4 7-5 1 9 7 4-9 5-3 9-7-7-9 2Z", red), 137, 34, .6));
  a.scared = portrait(eyes + oval(0, 10, 7, 10, dark) + path("m-22-16 10-4m24 0 10 4"),
    layer(path("M0-15v17m0 6h.1", null, dark), 143, 39, 1));
  a.sleepy = portrait(closed + oval(0, 10, 8, 10, "#9e6963"), layer(moon, 143, 33, .78));
  a.tired = portrait(path("M-23-8h13m19 0h13m-28 20q6-3 12 0"), drop(124, 52, .42));
  a.hungry = portrait(eyes + oval(0, 10, 10, 7, "#9e6963"), layer(a.noodles, 93, 58, .52));
  a.thirsty = portrait(eyes + path("M-7 10q7 2 14 0"), layer(a.bottle, 108, 56, .49));
  a.excited = portrait(path("M-22-3q6-9 12-1m20 0q6-8 12 1") + smile, layer(sun, 142, 40, .68));
  a.surprised = portrait(circle(-15, -5, 8, cream) + circle(15, -5, 8, cream) + eyes + oval(0, 13, 7, 8, dark),
    stroke("m133 48 13-8m-11 20h16", "#b18a57", 3));

  function compareBalls(big) {
    return circle(58, 77, big ? 33 : 16, gold) + circle(125, 77, big ? 16 : 33, blue) +
      stroke(big ? "M42 72q3-9 11-13m65 15 5-7" : "M51 72l5-5m55 5q3-10 11-13", cream, 4) +
      stroke("m50 31 8 7 8-7", "#a9703f", 4);
  }
  function compareRope(long) {
    return stroke(long ? "M34 55q23-20 46 0t66 0" : "M61 55q16-16 32 0t28 0", "#df886c", 9) +
      stroke(long ? "M62 96q16-16 32 0t28 0" : "M34 96q23-20 46 0t66 0", "#83a9ba", 9) +
      stroke("m82 21 8 7 8-7", "#a9703f", 4);
  }
  a.big = compareBalls(true);
  a.small = compareBalls(false);
  a.long = compareRope(true);
  a.short = compareRope(false);
  a.hot = layer(a.cup, 10, 13, .88) + stroke("M70 39q-8-8 0-18m17 18q-8-8 0-18m17 18q-8-8 0-18", "#d88d7a", 3);
  a.cold = art.water + snowflake(141, 48, .85) + rect(77, 74, 16, 14, 3, "#d4eae6") + rect(92, 68, 14, 13, 3, "#d4eae6");
  a.wet = layer(a.towel, 12, 0, .83) + drop(62, 107, .52) + drop(91, 111, .5) + drop(120, 102, .48);
  a.dry = layer(a.towel, 0, 13, .91) + layer(sun, 133, 33, .88);
  function glass(full) {
    return path("M57 35h66l-7 72H64Z", "#e3f0df") + (full ? path("M60 47q17-5 31 0 19 4 28 0l-6 58H67Z", blue) : "") +
      oval(90, 35, 33, 7, "#f7f4dc") + stroke("M69 49l3 47", "#fbf5dd", 4);
  }
  a.full = glass(true);
  a.empty = glass(false);

  Object.keys(a).forEach(function (key) { art["atlas-" + key] = a[key]; });

  var badges = {
    heart: heart, sun: sun, moon: moon,
    drop: drop(0, 0, .82),
    arrow: stroke("M-13 0h25m-7-6 6 6-6 6", "#99664d", 3),
    back: stroke("M13 0h-25m7-6-6 6 6 6", "#99664d", 3),
    wave: path("M-5 10q-8-4-9-12 0-3 4-2l4 4v-12q2-3 4 0l1 6 3-9q3-1 4 3L4-4l6-6q3 0 2 3L7 5l5-3q4 1 1 5-6 7-18 3Z", "#efbf91"),
    check: stroke("m-11 0 7 8 14-15", "#6e965a", 4),
    question: stroke("M-7-5q-1-8 7-8t8 7q0 5-6 7L0 4m0 7h.1", "#6386a1", 3),
    ear: stroke("M-7-3q-1-9 7-9t8 8q0 6-5 7-4 1-5 6-4 4-7 0m6-12q1-5 5-4", "#688b7a", 3),
    again: stroke("M9-7A11 11 0 1 0 9 7m1-20v7H3", "#99664d", 3),
    spark: path("m0-14 4 10 11 2-9 7 3 11-9-6-9 6 3-11-9-7 11-2Z", gold)
  };
  var standIns = {
    egg: oval(90, 68, 29, 40, cream) + path("M70 85q17 7 24-8", null, "#cfaa85"),
    book: path("M30 41q30-13 60 5 30-17 60-6v70q-26-14-60 3-34-16-60-3Z", cream) + path("M90 46v66m-52-57q20-5 43 5m18 0q22-10 43-5"),
    look: oval(68, 61, 24, 21, cream) + oval(112, 61, 24, 21, cream) + circle(69, 62, 9, dark) + circle(111, 62, 9, dark),
    wave: layer(badges.wave, 90, 72, 3), heart: layer(heart, 90, 72, 3),
    question: layer(badges.question, 90, 72, 3)
  };
  function linePortrait(x, fill, hair) {
    return layer(path("M-23 31q0-21 24-21 23 0 23 21v20h-47Z", fill) +
      circle(0, 0, 20, "#f1c39f") + path("M-20-3q-7-20 18-21 24-2 24 21-15-2-20-11-7 11-22 11Z", hair) +
      dot(-7, 0) + dot(7, 0) + path("M-5 8q5 6 10 0"), x, 66);
  }
  window.GameExpansion.phrases.forEach(function (world) {
    world[5].forEach(function (story) {
      story[1].forEach(function (item, index) {
        var key = window.GAME_DATA.audioKey(item[0].toLowerCase().replace(/[,.!?]/g, ""));
        var prop = a[item[3]] || art[item[3]] || standIns[item[3]];
        var marker = badges[item[4]];
        if (!prop || !marker) throw new Error("Missing phrase artwork: " + key);
        var tail = index === 1 ? "h-5l4 12-20-12H68" : "H92L71 50l4-12h-7";
        art["atlas-phrase-" + key] = linePortrait(45, "#87b7af", brown) + linePortrait(135, "#d9938d", "#775d60") +
          stroke("M58 99q12 4 20-2m44 2q-12 4-20-2", "#eebc94", 7) +
          path("M68 9h44q12 0 12 11v6q0 12-12 12" + tail + "q-12 0-12-12v-6Q56 9 68 9Z", index === 1 ? "#f8dfdc" : "#faeab4") +
          layer(marker, 90, 23, .73) + layer(prop, 51, 57, .43);
      });
    });
  });
});
