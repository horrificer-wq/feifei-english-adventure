/* Cut-paper characters and objects for the picture-book worlds. */
(function () {
  "use strict";
  var art = {};

  function car(name, color, body, windows, details, front) {
    art[name] = '<g stroke="#433b48" stroke-width="3" stroke-linejoin="round">' +
      '<path fill="' + color + '" d="' + body + '"/>' + windows + details +
      '<path d="M20 102h136" stroke="#433b48" stroke-width="7" stroke-linecap="round"/>' +
      [47, front || 132].map(function (x) {
        return '<circle cx="' + x + '" cy="103" r="15" fill="#403a49"/><circle cx="' + x +
          '" cy="103" r="7" fill="#e2e3df" stroke="#777784"/>';
      }).join("") + '</g>';
  }
  car("race-car", "#ef624b", "M14 82l17-8 18-2 16-18h34l19 17 40 8 7 12-5 12H16Z",
    '<path fill="#bde4eb" d="M57 73l13-14h26l15 14Z"/>',
    '<path fill="#eea845" d="M18 72V57h-7v15Z"/><path d="M12 77v-7h29" fill="none"/><path d="M20 91h143" stroke="#fff2c6" stroke-width="5"/><circle cx="94" cy="89" r="11" fill="#fffcdf" stroke="none"/><path d="m95 81-5 8h8l-5 8" fill="none" stroke="#ae4538" stroke-width="2"/>');
  car("taxi", "#ffc650", "M15 82l21-10 15-22h59l19 24 25 8 8 12-7 9H16Z",
    '<path fill="#bfe6e8" d="M44 73l12-18h24v18Zm43 0V55h20l14 18Z"/>',
    '<path fill="#ffe88e" d="M70 50v-9h27v9"/><path stroke="#433b48" stroke-dasharray="5 5" stroke-width="5" d="M66 86h53"/><path d="M148 87h9" stroke="#fff3b8" stroke-width="5"/>');
  car("police-car", "#638ac8", "M15 83l18-9 21-24h56l20 24 27 8 7 13-6 9H16Z",
    '<path fill="#c6eaf0" d="m43 74 15-19h22v19Zm44 0V55h20l16 19Z"/>',
    '<path d="M67 50v-7q0-5 5-5h26q5 0 5 5v7Z" fill="#fb7763"/><path d="M86 39v9h15v-5q0-4-4-4Z" fill="#91d9ff" stroke="none"/><path d="M53 78h67l-5 20H58Z" fill="#fff8de" stroke="none"/><path d="m87 78 3 6 7 1-5 4 1 7-6-3-6 3 1-7-5-4 7-1Z" fill="#e5a648" stroke="none"/>');
  car("fire-truck", "#ec5c4c", "M17 54h83v5h36l24 21v22H17Z",
    '<path d="M106 64h25l17 17h-42Z" fill="#bde4eb"/>',
    '<path d="M20 59V46h84v13Zm12-13v13m15-13v13m15-13v13m15-13v13m15-13v13" fill="#f8ddb2"/><rect x="61" y="70" width="32" height="26" rx="4" fill="#fab16c"/><path d="M67 77h20m-20 6h20m-20 6h20" stroke="#ae563f" stroke-width="2"/><path d="M113 59v-8h14v8" fill="#ffe987"/>');
  car("ambulance", "#fff6dd", "M17 102V52q0-9 9-9h83q8 0 12 11l13 20 19 6 7 10v12Z",
    '<path d="M109 55h9l13 20h-22Z" fill="#bde4eb"/>',
    '<path d="M24 90h130" stroke="#e76b5d" stroke-width="5"/><path d="M55 55h10v8h8v10h-8v8H55v-8h-8V63h8Z" fill="#e76b5d" stroke="none"/><path d="M95 43v-8h21v8" fill="#ff8f70"/>');
  car("tow-truck", "#e9a64d", "M19 83h70V54h44l27 25v23H19Z",
    '<path d="M104 59h26l18 19h-44Z" fill="#bde4eb"/>',
    '<path d="M73 83 28 47l6-8 58 41m-61-34v19q0 8-8 8t-8-7" fill="none" stroke-width="5"/><path d="M102 54v-8h25v8" fill="#ffe692"/><path d="M43 87h39" stroke-dasharray="6 4" stroke="#fff2b9" stroke-width="5"/>');

  function eye(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="3.4" fill="#37323d" stroke="none"/>';
  }
  function legs(color) {
    return '<path d="M49 94v21h10l5-19m23 1 5 18h10l3-25" fill="' + color +
      '"/><path d="M50 114h10m32 0h10" stroke-width="5"/>';
  }
  art.cow = legs("#faf0d9") + '<path d="M43 67q-18 0-20 17m-1-2-4 9" fill="none"/>' +
    '<ellipse cx="76" cy="79" rx="43" ry="25" fill="#fff5dc"/><path d="M41 72q9-13 22-14 15 9 5 20-12 13-30 4m37 20q-2-24 18-19 13 1 14 9-10 10-32 10" fill="#65514d" stroke="none"/>' +
    '<path d="M107 55q-15-20-6-22 9 1 16 17m22 0q6-22 15-17 7 7-9 24" fill="#f4c486"/>' +
    '<path d="M106 53q-22-12-24 1-1 9 20 10m42-11q20-11 24 1 2 11-21 11" fill="#f3aa9f"/>' +
    '<path d="M100 63q0-17 27-17 25 0 25 18l1 15q0 19-25 20-27 0-28-21Z" fill="#fff3dc"/>' +
    '<path d="M111 48q18-7 24 0l-5 16-12 4-12-9Z" fill="#695451" stroke="none"/>' +
    '<ellipse cx="128" cy="81" rx="24" ry="13" fill="#f6aaa0"/>' + eye(113, 66) + eye(139, 66) +
    '<path d="M118 81h.1m19 0h.1m-14 5q5 4 10 0" fill="none" stroke-linecap="round"/>';
  art.horse = legs("#bc7755") + '<path d="M44 66Q24 52 22 89q9 1 25-15Z" fill="#633d3b"/>' +
    '<path d="M35 76q10-22 40-15l19 2 8-24 17-13 19 10 19 25q5 13-11 15l-23-8-7 18Q86 108 51 99 34 93 35 76Z" fill="#c68258"/>' +
    '<path d="M91 67q0-34 21-40l20 2-5 14-15 6-6 21Z" fill="#784841"/>' +
    '<path d="M117 32q-4-12 1-17 10 5 11 14m4 4q2-13 8-13 6 7 0 19" fill="#eaa575"/>' +
    '<path d="M141 50q7 2 16 11 5 13-11 15l-17-6q-3-12 12-20Z" fill="#f4bc92"/>' + eye(128, 46) +
    '<path d="M148 63h.1" stroke-linecap="round"/><path d="M56 78q10 6 23 2" fill="none" stroke="#a66246"/>';
  art.pig = legs("#ed9f9a") + '<path d="M37 70q-21 6-20-9 1-9 8-5 4 4-2 7" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="77" cy="76" rx="48" ry="28" fill="#ef9e9c"/><path d="M100 50q-1-24 19-11l8 12m6 1q17-24 25-13 4 8-7 22" fill="#f3ada6"/>' +
    '<ellipse cx="125" cy="74" rx="36" ry="28" fill="#ffc0b5"/><ellipse cx="130" cy="82" rx="20" ry="13" fill="#ee8e8f"/>' +
    eye(109, 70) + eye(145, 68) + '<path d="M124 82h.1m12 0h.1" stroke-width="4" stroke-linecap="round"/><path d="M52 68q8-7 17-7" fill="none" stroke="#ffd3bd"/>';
  art.sheep = legs("#655852") + '<path d="M34 91q-12-3-10-12-3-8 6-13-1-10 10-14 2-11 14-10 7-10 18-5 10-8 20 0 13-6 21 5 13-3 18 10 10 4 7 15 10 7 4 17 2 13-11 17-6 11-17 6-9 8-19 3-11 7-20 1-11 5-20-2-12 1-21-8Z" fill="#fff6db"/>' +
    '<path d="M108 58q-23-16-26-5-2 11 23 15m38-10q21-12 23-2 1 10-19 12" fill="#83706b"/>' +
    '<path d="M103 64q0-13 22-13t24 15l-3 20q-4 12-20 12-18 0-21-13Z" fill="#78615a"/>' +
    '<path d="M105 59q-5-12 7-15 4-10 14-6 11-4 18 5 12 6 6 15-6 5-12-1-10 8-18-1-8 7-15 3Z" fill="#fff8e3"/>' +
    '<path d="M51 75q-7-5 0-10 7-5 11 3m12 17q-6-6 1-9 5-3 9 3" fill="none" stroke="#d4b896"/>' +
    '<path d="M114 69h.1m25 0h.1" stroke="#fff9e8" stroke-width="5" stroke-linecap="round"/><path d="m122 79 5 3 5-3m-5 3v5" fill="none" stroke="#f4b597"/>';
  art.goat = legs("#d0a27a") + '<path d="m40 70-15-17q-4 15 6 22" fill="#b48362"/>' +
    '<ellipse cx="74" cy="78" rx="43" ry="23" fill="#e1b88a"/><path d="M104 52q-15-11-12-26 3-4 8 1l16 23m11-1 10-25q7-8 9 0 2 17-10 29" fill="#b39383"/>' +
    '<path d="M103 53Q79 41 79 52q0 10 21 13m36-12q24-14 26-3 2 10-21 15" fill="#e8b092"/>' +
    '<path d="M102 61q5-16 22-16 22 2 24 23l-7 17-5 23-11-9-3-14-14-8Z" fill="#f5d2a3"/>' +
    eye(113, 66) + eye(137, 65) + '<path d="m123 77 6 3 5-4m-5 4v5" fill="none"/>';
  art.hen = '<path d="M82 96v19m18-20 2 19m-30 0h17m7 0h16" fill="none" stroke="#b47045" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M54 89Q27 81 22 53q11 1 20 13l-2-19q16 7 22 21l2-13q16 13 14 24Z" fill="#b36353"/>' +
    '<path d="M109 48q-10-22 1-23 4 1 7 7-1-15 6-15 6 1 6 14 11-11 14-3 3 7-8 17" fill="#ec735c"/>' +
    '<path d="M45 78q9-16 47-11 10-6 11-21 4-13 21-12 22 2 21 19l-11 23q-4 26-40 27-37 1-49-25Z" fill="#fff1ce"/>' +
    '<path d="M64 78q22-9 43 1-11 19-31 14-7-2-12-15Z" fill="#efbe86"/><path d="m143 47 17 8-18 5Z" fill="#ffc061"/>' +
    '<path d="M140 61q11 6 4 14-7 5-10-6" fill="#e96c59"/>' + eye(130, 47);

  art.shark = '<path d="M48 74Q30 69 17 46q-2 27 11 36-9 12-6 24l28-20" fill="#79a7c3"/>' +
    '<path d="M70 62 91 27q14 12 16 32" fill="#729bb9"/>' +
    '<path d="M37 82q21-24 62-27 42-5 64 20 9 11-5 17-45 20-91 6Z" fill="#85b4cd"/>' +
    '<path d="M54 88q63 11 106-12 9 10-4 15-39 18-87 7Z" fill="#e7f1e7" stroke="none"/>' +
    '<path d="M97 82q-3 18-27 25l8-19" fill="#729bb9"/>' + eye(143, 71) +
    '<path d="M145 84q9 0 14-4m-38-10-2 10m-5-8-3 9" fill="none" stroke-width="2"/>';
  art.dolphin = '<path d="M50 90Q30 87 23 69q-10 19 3 27-9 8-6 17 22-3 32-15" fill="#87bdd4"/>' +
    '<path d="M73 57q-3-18-21-31 25-4 41 17" fill="#75a8c2"/>' +
    '<path d="M41 92q11-37 49-53 34-18 56 1 7 5 7 14l14 5q6 6-6 10l-18-1q-13 22-47 28l-53 3Z" fill="#92c9dd"/>' +
    '<path d="M46 95q58-2 91-37l26 3q4 3-5 5l-16-1q-18 29-94 32Z" fill="#e2f1e8" stroke="none"/>' +
    '<path d="M112 71q1 22-29 32l10-25" fill="#7eb2cc"/>' + eye(138, 49) + '<path d="m149 62 9 1" fill="none"/>';
  art.turtle = '<path d="M50 84 23 94l21 4q-5 9-3 17 14 1 29-22m30-2q6 18 22 20l-1-20" fill="#75a878"/>' +
    '<path d="M111 79q6-10 12-23 9-15 27-10 20 6 14 21-5 12-23 11l-12 13-21 1" fill="#9ac68a"/>' +
    '<path d="M31 84q5-45 49-47 38-4 55 48-40 18-104-1Z" fill="#9ab764"/>' +
    '<path d="m81 43 19 12 4 18-21 13-21-13 1-18Z" fill="#c9ce79"/><path d="m64 55-18-2m16 20-25 9m67-9 23 10m-27-28 17-4M83 86v7" fill="none" stroke="#66824e"/>' +
    '<path d="M89 86q-11 28-30 27l7-23" fill="#82b382"/>' + eye(150, 58) + '<path d="M151 69q6 1 10-2" fill="none"/>';
  art.octopus = '<g fill="none" stroke="#79567d" stroke-width="12" stroke-linecap="round">' +
    '<path d="M68 74q-15 30-34 14m38-8q-14 37-34 25m43-19q-8 37-29 32m36-29q0 30-13 33m21-34q1 29 16 34m-9-36q9 34 29 30m-19-36q15 31 33 24m-27-31q18 28 36 12"/></g>' +
    '<path d="M68 74q-15 30-34 14m38-8q-14 37-34 25m43-19q-8 37-29 32m36-29q0 30-13 33m21-34q1 29 16 34m-9-36q9 34 29 30m-19-36q15 31 33 24m-27-31q18 28 36 12" fill="none" stroke="#d49bd2" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M57 66q0-40 35-40 35 0 35 40 0 23-35 23-36 0-35-23Z" fill="#dca6dc"/>' +
    eye(77, 63) + eye(108, 63) + '<path d="M86 70q6 8 12 0" fill="none"/><path d="M71 48q6-10 17-12" fill="none" stroke="#f6d5ed" stroke-width="4" stroke-linecap="round"/>';
  art.jellyfish = '<g fill="none" stroke-linecap="round" stroke-width="5"><path d="M50 75q-14 16 0 25t-2 22m44-43q-15 13-1 24t1 22m28-46q-12 13 2 22t0 21" stroke="#b17ab5"/>' +
    '<path d="M65 74q-11 12 3 24t-1 22m40-47q8 13-3 25t2 22m30-47q10 10 3 22" stroke="#e89fae"/></g>' +
    '<path d="M34 73q6-49 56-50 47 1 59 50-4 12-16 7-9 9-21 1-11 9-23 1-11 9-23 0-11 7-18-1-9 2-14-8Z" fill="#f1b5c6"/>' +
    '<path d="M41 64q13-32 49-34 31 0 49 27-23 11-98 7Z" fill="#fbd4da" stroke="none"/>' +
    eye(74, 63) + eye(107, 63) + '<path d="M86 69q5 5 10 0" fill="none"/>';
  art.crab = '<path d="M59 85 36 82l-10 11m29-2-19 8-5 10m33-11-16 10-1 8m78-31 23-3 10 11m-29-2 19 8 5 10m-33-11 16 10 1 8M56 83 36 65m91 18 21-18" fill="none" stroke="#bb5c53" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M40 69Q12 77 13 48q1-8 7-11l9 16 8-4-4-16q21 1 22 17 1 13-15 19Zm104 0q28 8 27-21-1-8-7-11l-9 16-8-4 4-16q-21 1-22 17-1 13 15 19Z" fill="#ea7d68"/>' +
    '<path d="M72 73V58m39 15V58" fill="none" stroke="#bb5c53" stroke-width="5"/><circle cx="72" cy="57" r="8" fill="#fff5dc"/><circle cx="111" cy="57" r="8" fill="#fff5dc"/>' +
    '<path d="M49 89q0-21 43-22 42 0 43 22-1 20-43 21-42-1-43-21Z" fill="#ee8d73"/>' +
    eye(73, 57) + eye(110, 57) + '<path d="M84 85q8 9 16 0" fill="none"/>';

  art.hat = '<path d="M39 83 48 49q5-17 22-17 10 1 20 6 11-5 21-5 18 0 23 18l8 32Z" fill="#e9ad65"/>' +
    '<path d="m45 65 90 1 6 19H40Z" fill="#d56a59"/><ellipse cx="90" cy="89" rx="71" ry="14" fill="#eebb74"/>' +
    '<path d="M25 90q65 14 132-1" stroke="#fff0b2" fill="none"/><path d="M64 52q11-9 25-1" stroke="#ffe0a1" fill="none"/>';
  art.shirt = '<path d="M59 24 27 36 15 62l25 14 12-15v52h76V61l12 15 25-14-12-26-32-12q-13 14-31 14T59 24Z" fill="#80c6bd"/>' +
    '<path d="M68 24q7 14 22 14t22-14h9q-2 24-31 24T59 24Z" fill="#f2eabf"/><path d="M57 99h67" stroke="#59a69b"/>' +
    '<path d="M100 58h16v15l-8 5-8-5Z" fill="#ffc578"/>';
  art.shoes = '<g transform="translate(-3,-20) scale(.83)">' + sneaker() + '</g><g transform="translate(20,24)">' + sneaker() + '</g>';
  function sneaker() {
    return '<path d="M27 72 29 42q3-8 16-6l17 6 12-7 13 20 39 9q12 4 12 16H28Z" fill="#f18b70"/>' +
      '<path d="M27 73q31 4 63 1l48-4 2 8q-1 8-8 8H33q-8 0-8-7Z" fill="#ffebc7"/>' +
      '<path d="m74 44-15 7m21 0-15 8m22-1-15 7" fill="none" stroke="#fff6d7" stroke-width="4"/>' +
      '<path d="M31 49q12 2 17-10" stroke="#f9b38e" fill="none"/>';
  }
  art.pants = '<path d="M53 21h74l13 92-41 3-9-57-9 57-41-3Z" fill="#83a9d2"/>' +
    '<path d="M53 21h74l2 14H51Z" fill="#5d89b3"/><path d="M57 39q17 5 20-7m26 0q3 12 20 7M89 37v17m-44 48 32 3m26 0 32-3" fill="none" stroke="#3d638b"/>' +
    '<circle cx="90" cy="29" r="3" fill="#f0cb80"/>';
  art.socks = '<g transform="translate(6,2) rotate(-13 58 68)">' + sock("#e6a0a4", "#ffd9bd") +
    '</g><g transform="translate(58,10) rotate(12 58 68)">' + sock("#eab376", "#fff0bc") + '</g>';
  function sock(base, edge) {
    return '<path d="M41 22h35v54l11 7q13 8 7 21-5 11-18 7l-33-11q-7-3-6-14Z" fill="' + base +
      '"/><path d="M41 22h35v15H40Zm-3 58q16 0 20 21l-15-1q-7-3-6-14Z" fill="' + edge +
      '"/><path d="M42 47h32m-32 9h32" stroke="#fff3d3" stroke-width="5"/>';
  }
  art.coat = '<path d="M60 31 39 40 19 100l29 9 10-36-3 41h70l-3-41 10 36 29-9-20-60-21-9Z" fill="#edb650"/>' +
    '<path d="M64 35q-1-23 26-23t26 23l-26 22Z" fill="#f2c769"/><path d="M71 30q2-11 19-11t19 11L90 45Z" fill="#be8344"/>' +
    '<path d="M90 53v61M65 81h15v17H65Zm35 0h15v17h-15Z" stroke="#9f653a" fill="none"/><path d="M93 65h.1" stroke-width="6"/>';

  art.water = '<path d="M54 27h72l-9 81q0 7-8 7H71q-8 0-8-7Z" fill="#e2f3ed"/>' +
    '<path d="M59 55q17-5 32 0t30 0l-6 50q-1 6-7 6H73q-5 0-6-6Z" fill="#91cee3" stroke="none"/>' +
    '<ellipse cx="90" cy="27" rx="36" ry="7" fill="#fcffed"/><path d="m68 43 5 50" stroke="#fffde6" stroke-width="5"/>' +
    '<path d="M138 38q-7 10-7 14a7 7 0 0 0 14 0q0-4-7-14Z" fill="#95c7df"/>';
  art.rice = '<path d="M34 71q-1-9 7-13-1-11 9-13 3-11 15-11 5-13 19-12 10-8 23 0 13-1 20 11 11-1 15 10 12 3 13 14 9 9 0 17Z" fill="#fff7e0"/>' +
    '<path d="M30 69h131q-2 35-36 46H65Q32 105 30 69Z" fill="#7aaec3"/><path d="M33 81h125" stroke="#d3ece3" stroke-width="6"/>' +
    '<path d="m63 51 4-5m15-8 6-4m14 16 5 4m17-7 4 6m-45 5 5-2m39 9 5-1m-78-4 6 2" fill="none" stroke="#d5af87"/>';
  art.juice = '<path d="M106 67V27l20-13" fill="none" stroke="#cc7766" stroke-width="7"/>' +
    '<path d="M51 37h75l-10 72q-1 6-8 6H69q-7 0-8-6Z" fill="#ffefc3"/>' +
    '<path d="M55 56h67l-7 52q0 5-7 5H69q-5 0-6-5Z" fill="#f6aa55" stroke="none"/><ellipse cx="89" cy="37" rx="38" ry="7" fill="#ffdf9a"/>' +
    '<circle cx="130" cy="44" r="18" fill="#eca655"/><circle cx="130" cy="44" r="13" fill="#ffcc78" stroke="#ffe695"/><path d="m120 39 19 10m-7-16-6 23" stroke="#fff1bf"/>' +
    '<path d="m66 52 6 50" stroke="#fff1bf" stroke-width="4"/>';
  art.soup = '<path d="M122 63 146 28q5-7 10-2t0 11l-27 37" fill="#b0c6c4"/>' +
    '<path d="M25 72h130q-7 37-41 42H67Q32 107 25 72Z" fill="#d58976"/>' +
    '<ellipse cx="90" cy="71" rx="65" ry="17" fill="#ffcc82"/><path d="M40 73q13-11 36-10 20 0 41 10" fill="none" stroke="#f89961"/>' +
    '<path d="m61 67 8 2m30 4 7-3m16 2 5 3" stroke="#8a9a57" stroke-width="4"/>' +
    '<path d="M59 43q9-9 0-19m22 19q9-12 2-23m20 26q7-8 1-15" stroke="#a87a76" opacity=".7" fill="none"/>';
  art.cheese = '<path d="m28 69 83-38 48 29-88 43Z" fill="#ffda71"/><path d="m28 69 43 26 88-35v36l-88 23-43-24Z" fill="#eeb451"/>' +
    '<path d="M71 96v22" fill="none"/><g fill="#f0a44e" stroke="#cd9042"><ellipse cx="92" cy="60" rx="10" ry="5"/><ellipse cx="120" cy="52" rx="8" ry="4"/><ellipse cx="68" cy="70" rx="8" ry="4"/><ellipse cx="103" cy="98" rx="7" ry="5"/><ellipse cx="137" cy="85" rx="5" ry="4"/><ellipse cx="46" cy="88" rx="5" ry="4"/></g>';
  art.grape = '<path d="M88 52q-6-24 13-40" stroke="#6e8651" stroke-width="5" fill="none"/><path d="M90 31q-25 6-35-18 26-3 35 18Zm5 5q17-21 32-11-3 18-32 11Z" fill="#94ae61"/>' +
    '<g fill="#a991ce" stroke="#6c5386"><circle cx="68" cy="58" r="17"/><circle cx="111" cy="57" r="18"/><circle cx="90" cy="56" r="18" fill="#b497d1"/><circle cx="74" cy="80" r="17"/><circle cx="104" cy="81" r="17" fill="#a17fc5"/><circle cx="90" cy="101" r="17" fill="#987cbf"/></g>' +
    '<path d="M62 51h.1m21-3h.1m23 2h.1M67 74h.1m32 0h.1M84 94h.1" stroke="#e5cef1" stroke-width="5"/>';
  art.strawberry = '<path d="M90 51C60 20 29 42 42 71q13 31 40 48 8 6 17 0 29-18 40-48 13-36-28-30Z" fill="#ed766b"/>' +
    '<path d="M89 53Q78 49 67 41l13-1-6-13 15 11q6-18 10-16l1 15 14-6-3 10 13 2q-12 12-25 9l-8 10Z" fill="#82a15d"/>' +
    '<path d="M60 61l2 4m13 9 2 4m17-8-1 4m20-13-2 4m-6 23-2 4m-26 7 2 4m12-13-1 4m-25-15 2 4" fill="none" stroke="#ffd29b" stroke-width="3.5"/>';

  art.ball = '<circle cx="90" cy="68" r="48" fill="#f1b464"/><path d="M53 38q32 12 38 29t30 31q18-16 17-31Q109 61 107 24 71 13 53 38Z" fill="#f48173"/>' +
    '<path d="M91 67q-29 4-45 21 15 30 44 28-10-24 1-49Z" fill="#82bcb8"/><path d="M91 67q17 15 30 31-13 14-31 18-11-27 1-49Z" fill="#fff0ba"/>' +
    '<path d="M61 44q8-9 17-11" fill="none" stroke="#ffefbd" stroke-width="5"/>';
  art.blocks = '<path d="M30 83h50v33H30Z" fill="#86bdb6"/><path d="M81 83h66v33H81Z" fill="#729fc1"/>' +
    '<path d="M54 53h48v30H54Z" fill="#ed9d80"/><path d="M102 53h34v30h-34Z" fill="#e9b963"/>' +
    '<path d="m68 53 26-30 28 30Z" fill="#d8786d"/><path d="M39 91h31m-29 13h22m27-13h43m-20 15h21M62 61h26m22 0h16" stroke="#fff3c6" fill="none"/>';
  art.kite = '<path d="M107 81q-4 25-25 18-19-7-20 10t-21 6" stroke="#88716b" stroke-width="2.5" fill="none"/>' +
    '<path d="m82 97-18-8 4 15 14-2 11 11 1-15Z" fill="#f09b8c"/>' +
    '<path d="m113 14 40 40-48 36-39-39Z" fill="#ffd480"/><path d="m113 14 40 40-44 2Z" fill="#f39180"/>' +
    '<path d="m66 51 43 5-4 34Z" fill="#8bc2bd"/><path d="m109 56 44-2-48 36Z" fill="#94b6d9"/><path d="m113 14-8 76m-39-39 87 3" fill="none"/>';
  art.doll = '<path d="M65 53q-17 0-20 12-1 11 17 6m54-18q17 0 20 12 1 11-17 6" fill="#edbe9d"/>' +
    '<path d="M72 90q-6 17-4 23 4 10 15 3l6-22m6-1 7 22q11 9 16-1 1-7-5-23" fill="#edbe9d"/>' +
    '<path d="M73 55h34l17 39q-30 17-67 0Z" fill="#e795a9"/><path d="M64 84q31 12 53 0" fill="none" stroke="#ffdfc8" stroke-width="5"/>' +
    '<circle cx="90" cy="36" r="24" fill="#f3c8a7"/><path d="M66 34q-2-22 22-25 24-2 27 24-14-2-22-12-14 13-27 13Z" fill="#91644d"/>' +
    '<path d="m110 20 3-12 12 5-8 10 3 11-12 1-1-10Z" fill="#f0a3af"/>' + eye(81, 38) + eye(100, 38) + '<path d="M86 46q5 5 10 0" fill="none"/>';
  art.drum = '<path d="M40 65h100l-9 37q-44 26-82 0Z" fill="#e5826c"/><path d="m44 75 14 28 13-21 20 28 17-28 17 21 10-28" fill="none" stroke="#ffd284" stroke-width="4"/>' +
    '<ellipse cx="90" cy="66" rx="50" ry="17" fill="#f9dfaf"/><ellipse cx="90" cy="67" rx="40" ry="11" fill="#fff3ca" stroke="#d7a977"/>' +
    '<path d="m41 26 41 23m54-23-40 24" fill="none" stroke="#875c47" stroke-width="5"/><circle cx="85" cy="51" r="6" fill="#b77d54"/><circle cx="94" cy="52" r="6" fill="#b77d54"/>';
  art.robot = '<path d="M90 35V17m-26 58-20 5-4 15m76-20 20 5 4 15M74 102v12h-9m41-12v12h9" fill="none" stroke="#657a89" stroke-width="7"/>' +
    '<circle cx="90" cy="17" r="6" fill="#ed9170"/><rect x="61" y="64" width="58" height="41" rx="8" fill="#92b9be"/><rect x="58" y="30" width="64" height="38" rx="8" fill="#a2c7d3"/>' +
    '<rect x="69" y="37" width="42" height="21" rx="7" fill="#ffedbe"/>' + eye(79, 47) + eye(101, 47) +
    '<circle cx="90" cy="84" r="9" fill="#f4b874"/><path d="M84 84h12" stroke="#754f41"/>';

  function kidHead(x, y, mouth) {
    return '<g transform="translate(' + x + ' ' + y + ')"><circle r="22" fill="#efbe96"/>' +
      '<path d="M-21 1q-6-24 15-26 22-6 29 17-9 2-14-6-12 11-28 11Z" fill="#715044"/>' +
      eye(-5, 0) + eye(10, 0) + (mouth || '<path d="M1 10q5 5 11-1" fill="none"/>') + '</g>';
  }
  function kidShirt(x, y, color) {
    return '<path transform="translate(' + x + ' ' + y + ')" d="M-12 0h24l7 34q-17 12-42 2Z" fill="' + color + '"/>';
  }
  art.eat = '<path d="M43 98h94v15H43Z" fill="#c79368"/><ellipse cx="113" cy="91" rx="29" ry="8" fill="#e7ebc7"/>' +
    kidShirt(67, 60, "#82aeca") + kidHead(67, 39, '<ellipse cx="12" cy="11" rx="4" ry="3.5" fill="#8a5349"/>') +
    '<path d="M79 75q15 7 16-12l-6-7" fill="none" stroke="#efbe96" stroke-width="10"/>' +
    '<path d="M89 54q8-13 16-3-5 9-16 8Z" fill="#e9866d"/><path d="M118 88q3-6 8 0-3 5-8 0Z" fill="#e9866d"/>';
  art.drink = kidShirt(75, 67, "#e8a466") + kidHead(75, 46) +
    '<path d="M87 83q20 0 22-24" fill="none" stroke="#efbe96" stroke-width="10"/>' +
    '<g transform="rotate(28 106 55)"><path d="M94 45h30l-3 23H98Z" fill="#a4ced8"/><path d="M97 53h25l-2 13H99Z" fill="#66adc5" stroke="none"/><ellipse cx="109" cy="45" rx="15" ry="3" fill="#e6f7e9"/></g>';
  art.wash = kidShirt(55, 67, "#eaa780") + kidHead(55, 45) +
    '<path d="M27 92h123q-2 17-17 22H44q-15-5-17-22Z" fill="#9abcd2"/>' +
    '<path d="M139 87V62q0-11-11-11t-10 9" stroke="#849daa" stroke-width="7" fill="none"/>' +
    '<path d="M119 66q-1 16-11 20m16-18-2 12" fill="none" stroke="#6ebbd3" stroke-width="3"/>' +
    '<path d="M70 74q13 12 29 8m-30-2q14 11 27 7" stroke="#efbe96" stroke-width="8" fill="none"/>' +
    '<g fill="#dcf3eb" stroke="#80adbb" stroke-width="1.5"><circle cx="98" cy="82" r="5"/><circle cx="107" cy="78" r="4"/><circle cx="99" cy="71" r="3"/></g>';
  art.walk = '<path d="M82 91 62 117m29-25 18 15 18 2" stroke="#6e95b3" stroke-width="12" fill="none"/>' +
    '<path d="M55 117h12m57-9 7 1" stroke="#795951" stroke-width="7"/>' + kidShirt(85, 61, "#80bbae") + kidHead(86, 39) +
    '<path d="M73 70 55 82m41-11 14 13 12-7" stroke="#efbe96" stroke-width="8" fill="none"/>' +
    '<path d="M37 96h13m-9 8h15" stroke="#9bb789" stroke-width="3"/>';
  art.clap = kidShirt(88, 65, "#89b7bc") + kidHead(88, 42) +
    '<path d="M73 77q-6 18 13 15m16-15q6 18-13 15" stroke="#efbe96" stroke-width="9" fill="none"/>' +
    '<path d="m84 94-7-14q-2-4 3-5l9 10 7-12q4-3 5 2l-3 15q-1 9-14 4Z" fill="#efbe96"/>' +
    '<path d="m70 65-6-4m43 3 6-6m-25 13-1-6" fill="none" stroke="#b67645" stroke-width="2.5"/>';
  art.sit = '<path d="M44 60h28v39H44Zm0 40h58v7H44Zm3 7v13m49-13v13" fill="#ce9a69" stroke="#927054" stroke-width="5"/>' +
    '<path d="M76 94h28l2 22h14" stroke="#6d8fb1" stroke-width="11" fill="none"/>' +
    kidShirt(76, 59, "#d88d9a") + kidHead(77, 37) + '<path d="M89 72q7 18 17 18" fill="none" stroke="#efbe96" stroke-width="8"/>';

  function conversation(symbol, paper, extra, speaker) {
    var right = speaker === "right";
    var x = right ? 130 : 50;
    return '<path d="M' + x + ' 110q0-18 ' + (right ? "-26" : "26") + ' 0" stroke="#fff0ad" stroke-width="14" fill="none"/>' +
      kidShirt(47, 82, "#83b9af") + kidHead(47, 61) +
      '<g transform="translate(180 0) scale(-1 1)">' + kidShirt(47, 82, "#e99b7e") + kidHead(47, 61) + '</g>' +
      '<path d="M60 93q13 10 23-4m37 4q-13 10-23-4" stroke="#efbe96" stroke-width="8" fill="none"/>' +
      '<path d="M71 14h38q12 0 12 11v13q0 10-12 10H' + (right ? '102l7 11-23-11H71' : '93L70 59l7-11h-6') +
      'q-12 0-12-10V25q0-11 12-11Z" fill="' + paper + '"/>' +
      '<g transform="translate(90 31)">' + symbol + '</g>' + (extra || '');
  }
  var heart = '<path d="M0 11Q-19 0-13-8q6-5 13 3 7-8 13-3Q19 0 0 11Z" fill="#ec917f"/>';
  var sun = '<path d="M-15 7h30m-29-4h28m-22-3a8 8 0 0 1 16 0M0-11v-4m-12 9-3-4m27 4 3-4" fill="none" stroke="#b7783a"/>';
  var check = '<path d="m-12 0 8 8 15-17" fill="none" stroke="#598058" stroke-width="4"/>';
  var arrow = '<path d="M-12 0h23m-7-7 7 7-7 7" fill="none" stroke="#996043" stroke-width="3.5"/>';
  var question = '<path d="M-6-5q0-7 7-7t7 6q0 5-5 7L0 5m0 6h.1" fill="none" stroke="#6786a3" stroke-width="3"/>';
  var wave = '<path d="M-5 9q-5 0-7-6l-3-6q1-3 4-1l4 3v-11q1-4 4-1l1 7 2-8q3-2 4 1l-1 8 4-5q4-1 4 2L8 0l4-3q3 0 2 3l-4 6q-4 6-15 3Z" fill="#f0bd8d"/>';
  var star = '<path d="m0-12 3 8 9 1-7 5 2 9L0 6l-7 5 2-9-7-5 9-1Z" fill="#f4bf68"/>';
  function smallProp(key, x, y, scale) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + scale + ')">' + art[key] + '</g>';
  }
  art["phrase-sunrise"] = conversation(sun, "#fff1bf");
  art["phrase-question"] = conversation(question, "#eaf2d8");
  art["phrase-smile"] = conversation('<circle r="11" fill="#ffc875"/>' + eye(-4, -2) + eye(4, -2) + '<path d="M-4 4q4 4 8 0" fill="none"/>',
    "#fdf1bf", "", "right");
  art["phrase-meet"] = conversation(heart, "#ffedcf", '<path d="M82 89q6 6 16 0" fill="none" stroke="#efbe96" stroke-width="8"/>');
  art["phrase-wave"] = conversation(wave, "#ffedc9", "", "right");
  var moon = '<path d="M7-11a11 11 0 1 0 6 17Q0 7 3-6Z" fill="#f7ca77"/><path d="M-6-6v5m-3-2.5h6" stroke="#f9eed2"/>';
  art["phrase-moon"] = conversation(moon, "#e4e6fa");
  art["phrase-excuse"] = conversation(wave, "#fff0cd");
  art["phrase-help"] = conversation(question, "#f9ead9", '<rect x="72" y="96" width="37" height="24" rx="4" fill="#e2af73"/>' +
    '<path d="M69 95h42v7H69Zm20 0v25" fill="#f3ca87"/>');
  art["phrase-thanks"] = conversation(heart, "#ffe1d9", '<path d="M73 96h34v23H73Z" fill="#e5b995"/><path d="M89 96v23m-18-25h38" stroke="#fcdfae" stroke-width="4"/>');
  art["phrase-sorry"] = conversation('<path d="M-10-2q3-4 7-1m6 0q4-3 7 1M-5 7q5-6 10 0" fill="none" stroke="#9d665d" stroke-width="3"/>', "#ffebe0",
    '<path d="m90 78 2 5 5 1-5 2-1 5-3-5-5 1 4-4Z" fill="#e8b96a"/>');
  art["phrase-okay"] = conversation(check, "#e6efce", "", "right");
  art["phrase-welcome"] = conversation(heart, "#ffedd1", "", "right");
  art["phrase-hungry"] = conversation(sun, "#ffecc2", smallProp("rice", 57, 75, .37));
  art["phrase-juice"] = conversation(question, "#ffedc3", smallProp("juice", 55, 73, .39));
  art["phrase-thirsty"] = conversation('<path d="M0-12q9 9 9 15a9 9 0 0 1-18 0q0-6 9-15Z" fill="#8ec9dc"/>',
    "#e1f2ed", smallProp("water", 59, 78, .35));
  art["phrase-soapy"] = '<g transform="translate(-5 0) scale(1.07)">' + art.wash +
    '<path d="M128 28h23q5 0 5 5v9q0 5-5 5h-8l-8 7 2-7h-9q-5 0-5-5v-9q0-5 5-5Z" fill="#e7f3db"/>' +
    '<circle cx="134" cy="38" r="3" fill="#a1d2d4"/><circle cx="145" cy="37" r="3" fill="#a1d2d4"/></g>';
  art["phrase-shoes"] = conversation(check, "#fff2cb", smallProp("shoes", 57, 75, .38));
  art["phrase-go"] = conversation(arrow, "#fff1bc");
  art["phrase-bed"] = '<path d="M23 88V57q0-8 8-8h7q8 0 8 8v19m-23 30v13m132-13v13" fill="#9c7891" stroke="#795765" stroke-width="7"/>' +
    '<path d="M21 81h123q13 0 13 13v13H21Z" fill="#a7a8d6"/><ellipse cx="52" cy="82" rx="23" ry="11" fill="#ffefd1"/>' +
    '<path d="M74 80h67q16 0 16 16v11H74Z" fill="#b6b8e3"/><path d="M85 90l8 7 9-7m16 0 8 7 9-7" fill="none" stroke="#e4daef"/>' +
    '<g transform="translate(111 42) scale(1.5)">' + moon + '</g>';
  art["phrase-ball"] = conversation(star, "#fff2cb", smallProp("ball", 56, 67, .38));
  art["phrase-join"] = conversation(question, "#f5e7f2", smallProp("blocks", 55, 71, .39));
  art["phrase-give"] = conversation(arrow, "#ffead0", smallProp("robot", 56, 74, .38));
  art["phrase-my-turn"] = conversation('<g transform="scale(-1 1)">' + arrow + '</g>', "#e8f0d2", smallProp("ball", 45, 77, .32));
  art["phrase-your-turn"] = conversation(arrow, "#ffebcc", smallProp("ball", 80, 77, .32), "right");
  art["phrase-again"] = conversation('<path d="M8-7A10 10 0 1 0 9 6M9-13v7H2" fill="none" stroke="#a27253" stroke-width="3"/>', "#f7e6d2",
    smallProp("ball", 59, 75, .36));

  function sticker(key, label, cls) {
    return '<svg class="paper-illustration ' + (cls || "") + '" viewBox="0 0 180 140" role="img" aria-label="' + label + '">' +
      '<ellipse cx="90" cy="123" rx="68" ry="7" fill="#283d40" opacity=".12"/>' +
      '<g stroke="#654b4a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' + art[key] + '</g></svg>';
  }
  window.GameIllustrations = {
    sticker: sticker,
    get keys() { return Object.keys(art); },
    extend: function (build) { build(art); }
  };
})();
