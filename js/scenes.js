/* Visual language for the page frames and speaking missions. */
(function () {
  "use strict";
  var marks = {
    echo: '<path d="M4 5h16a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-6l-5 4v-4H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z"/><path d="M6 11h.01M12 11h.01M18 11h.01" stroke-width="3"/>',
    peek: '<path d="M2 4h20M3 5v15h7M21 5v15h-7M9 5c0 6-2 9-6 11m12-11c0 6 2 9 6 11"/><path d="M12 10v5m-2.5-2.5h5"/>',
    wake: '<path d="M20 16.3A8.6 8.6 0 0 1 7.7 4a9 9 0 1 0 12.3 12.3ZM16 3v6m-3-3h6m2 4v4m-2-2h4"/>',
    magic: '<path d="M3 11h18v10H3zM2 7h20v4H2zM12 7v14m0-14H8c-3 0-3-4 0-4 2 0 4 4 4 4Zm0 0h4c3 0 3-4 0-4-2 0-4 4-4 4Z"/>',
    ripple: '<ellipse cx="12" cy="16" rx="10" ry="4"/><ellipse cx="12" cy="15" rx="5" ry="2"/><path d="M12 2c1.7 2.7 3.4 4.5 3.4 6.2a3.4 3.4 0 1 1-6.8 0C8.6 6.5 10.3 4.7 12 2Z"/>',
    stars: '<path d="m12 2 3 6 6 .8-4.4 4.5 1 6.1-5.6-3-5.6 3 1-6.1L3 8.8 9 8z"/>',
    light: '<path d="M4 22V9a8 8 0 0 1 16 0v13H4ZM12 1v21M4 12h16"/>',
    post: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 7 9-7M8 3l2-2m5 2 3-2"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.2 5.8L8 16l2.2-5.8Z"/>',
    map: '<path d="m2.5 5 6.3-2.5L15 5l6.5-2.5V19L15 21.5 8.8 19l-6.3 2.5V5Zm6.3-2.5V19M15 5v16.5"/><path d="m5.5 14.5 5-4 5.5 3 2.5-4.5" stroke-dasharray="1.2 2.4"/>',
    book: '<path d="M12 20c-3-2-7-2-10-1V5c4-1 7-.5 10 1.5C15 4.5 18 4 22 5v14c-3-1-7-1-10 1Zm0-13.5V20"/>',
    ear: '<path d="M7 9V8a5.5 5.5 0 1 1 11 0c0 3-1.5 4.2-3 5.4-1.8 1.4-2 2.1-2.3 3.9C12.4 19.7 11.2 21 9 21a3 3 0 0 1-3-3m4-9V8a2.5 2.5 0 0 1 5 0c0 2-1.8 2.8-3 4"/>',
    paw: '<path d="M12 12c3 0 3.7 2.1 6.1 4 2 1.7.2 5-2.3 4.2l-2.6-1c-.8-.3-1.6-.3-2.4 0l-2.6 1C5.7 21 3.9 17.7 5.9 16c2.4-1.9 3.1-4 6.1-4Z"/><ellipse cx="5" cy="9" rx="2" ry="2.6" transform="rotate(-22 5 9)"/><ellipse cx="10" cy="5.5" rx="2" ry="2.6"/><ellipse cx="15.5" cy="6" rx="2" ry="2.6"/><ellipse cx="20" cy="10" rx="2" ry="2.6" transform="rotate(22 20 10)"/>',
    play: '<path d="M8 5v14l11-7Z"/>',
    phrase: '<path d="M3 3h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8l-4 3v-3H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm17 5h1a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-1v2l-3-2h-6a2 2 0 0 1-2-2M5 8h.01M9 8h.01M13 8h.01"/>',
    slow: '<path d="M2 15h20M4 15a6 6 0 0 1 12 0m1 0v-2a2.5 2.5 0 1 1 5 0v2M6 15l-1 4m10-4 1 4M8 10l2 5 3-4M4 15l-2-2"/>',
    wheel: '<path d="M4 13 6 8a2 2 0 0 1 2-1h8a2 2 0 0 1 2 1l2 5v5H4Zm0 0h16M6 18v2m12-2v2M7 15.5h.1m9.9 0h.1"/>',
    bell: '<path d="M4 17h16l-2-3V9a6 6 0 0 0-12 0v5Zm6 3a2 2 0 0 0 4 0m7-12 2 2M3 8l-2 2"/>',
    bubbles: '<circle cx="9" cy="14" r="6"/><circle cx="18" cy="6" r="3.5"/><path d="M6 13a3 3 0 0 1 3-3m9 8h.01m2-6h.01"/>',
    stamp: '<path d="M6 13h12a2 2 0 0 1 2 2v4H4v-4a2 2 0 0 1 2-2Zm1 0 2-3a4 4 0 1 1 6 0l2 3M3 22h18"/>'
  };
  function mark(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + marks[name] + '</svg>';
  }
  var places = {
    toycity: '<rect width="600" height="300" fill="#f9d4aa"/><circle cx="100" cy="58" r="34" fill="#ffefb0"/>' +
      '<path d="M0 132q82-56 193 6 83-44 175-9 112-58 232 7v164H0Z" fill="#d9a67b"/>' +
      '<path d="M0 180q119-24 283 15 136 23 317-20v125H0Z" fill="#edb987"/>' +
      '<path d="M337 179V86l111-39 100 33v106Z" fill="#d87158" stroke="#ac5548" stroke-width="4"/><path d="m321 92 126-48 118 36v15L446 62 321 107Z" fill="#894e54"/>' +
      '<path class="garage-door" d="M376 180v-60q0-12 12-12h100q12 0 12 12v70Z" fill="#704f57"/><path d="M379 137h119m-119 14h119m-119 14h119" stroke="#c18573" stroke-width="3"/>' +
      '<path d="M0 218q136-43 304 2t296-1v81H0Z" fill="#675d69"/><path d="M0 258q136-43 304 2t296-1" stroke="#ffe4a3" stroke-width="5" stroke-dasharray="27 19" fill="none"/>' +
      '<path d="M62 217v-77m0 4h64v36H62" fill="#fff3d3" stroke="#785052" stroke-width="4"/><path d="M64 144h15v12H64Zm15 12h15v12H79Zm15-12h15v12H94Zm15 12h15v12h-15Zm-45 12h15v10H64Zm30 0h15v10H94Z" fill="#805759"/>',
    farm: '<rect width="600" height="300" fill="#e9edd0"/><circle cx="122" cy="51" r="40" fill="#ffe7a3"/>' +
      '<path d="M0 130Q81 79 219 132q114-50 233-14 82-20 148 19v163H0Z" fill="#b6c584"/>' +
      '<path d="M0 178q94-42 257-3 170 27 343-21v146H0Z" fill="#8da861"/><path d="M0 244q200-69 357-14t243-6v76H0Z" fill="#a9be76"/>' +
      '<path d="M356 198V105l39-41h81l43 41v93Z" fill="#cc6a58" stroke="#a95148" stroke-width="4"/><path d="m342 112 49-53h84l55 53-10 8-52-48h-72l-45 47Z" fill="#874d50"/>' +
      '<rect x="411" y="94" width="36" height="29" rx="2" fill="#ffebae" stroke="#fff1cc" stroke-width="4"/><path d="M429 94v29m-18-14h36" stroke="#fff1cc" stroke-width="3"/>' +
      '<path d="M397 197v-55h77v55m-77-49 77 47m0-47-77 47" fill="#a95249" stroke="#ffe5be" stroke-width="4"/>' +
      '<path d="M0 205h154m-154 18h154m-133-26v35m39-35v35m40-35v35m40-35v35M516 205h84m-84 18h84m-72-26v36m40-36v36" fill="none" stroke="#f7e5b8" stroke-width="6"/>' +
      '<path d="M398 200q-34 32-57 100h147q-28-57-20-100Z" fill="#e2c185"/><path d="m76 257 8-11 3 8 8-12m411 16 8-15 3 10 9-9" fill="none" stroke="#6c9557" stroke-width="4" stroke-linecap="round"/>',
    aquarium: '<rect width="600" height="300" fill="#92d2dc"/><path d="M0 62q145 32 292-7t308 3v242H0Z" fill="#73b9cd"/>' +
      '<path d="M0 120q154-25 295 8t305-5v177H0Z" fill="#579fb9"/><path d="M0 202q132-37 262-8t338-6v112H0Z" fill="#3887a2"/>' +
      '<path d="M0 264q170-42 344 0t256-18v54H0Z" fill="#e4ceb1"/>' +
      '<path d="m32 0 98 0 90 233-56-8Zm130 0h46l88 225-28-3Zm226 0h24l93 264-17-2Z" fill="#edf6dd" opacity=".22"/>' +
      '<path d="M0 18h600M0 281h600M174 0v300m252-300v300" stroke="#d7f3e9" stroke-width="7" opacity=".54"/>' +
      '<path d="M51 272q14-35-3-60m11 37q35-9 33-28m-39 28q-23-3-29-23m499 35q-17-28-5-49m1 29q-28-5-34-24m40 28q28-12 29-34" stroke="#dd8b95" stroke-width="8" stroke-linecap="round" fill="none"/>' +
      '<g fill="none" stroke="#e7f8ef" opacity=".7" stroke-width="2"><circle cx="453" cy="124" r="12"/><circle cx="479" cy="88" r="7"/><circle cx="106" cy="162" r="11"/><circle cx="87" cy="126" r="6"/><circle cx="530" cy="156" r="5"/></g>',
    clothes: '<rect width="600" height="300" fill="#f1d9b2"/><path d="M0 208h600v92H0Z" fill="#ca956f"/>' +
      '<path d="M18 63h183v145H18Z" fill="#e3b787"/><path d="M25 72h82v132H25Zm92 0h76v132h-76Z" fill="#f2c999" stroke="#b68469" stroke-width="4"/>' +
      '<path d="M94 133v16m31-16v16" stroke="#9e7159" stroke-width="6" stroke-linecap="round"/><ellipse cx="323" cy="244" rx="198" ry="32" fill="#e4b48b"/>' +
      '<path d="M414 209V98q0-38 45-38h46q45 0 45 38v111M416 103h132" fill="none" stroke="#9e7159" stroke-width="6"/>' +
      '<path d="M452 110v15l-25 13h50l-25-13m50-15v15l-24 13h48l-24-13" fill="none" stroke="#b98368" stroke-width="4"/>' +
      '<path d="m432 144-7 25 16 6 3 29h24l3-29 16-6-7-25Z" fill="#9eb5b0"/><path d="m493 143-7 46 14 2 8-24 5 23 14-2-4-45Z" fill="#d58d85"/>',
    picnic: '<rect width="600" height="300" fill="#eef1bc"/><circle cx="466" cy="62" r="42" fill="#ffdc91"/>' +
      '<path d="M0 149Q92 94 263 149t337-22v173H0Z" fill="#a9c381"/><path d="M0 202q103-39 313 0t287-19v117H0Z" fill="#8eae6b"/>' +
      '<path d="m57 295 63-92 346-4 82 96Z" fill="#f4c2a2"/><path d="m70 278 464-4m-443-22 422-3m-400-21 378-2m-351 71 51-95m56 95 24-95m78 95-4-96m101 96-19-96" fill="none" stroke="#fff0c7" stroke-width="8" opacity=".76"/>' +
      '<path d="M467 188q0-45 30-45 28 0 28 45" fill="none" stroke="#a17450" stroke-width="8"/><path d="M452 185h88l-9 38h-68Z" fill="#d7a56b" stroke="#ab8053" stroke-width="4"/>' +
      '<path d="M460 198h74m-72 11h70m-60-22 5 33m10-33 3 33m14-33v33m17-33-4 33" fill="none" stroke="#ac8052" stroke-width="2"/>',
    playroom: '<rect width="600" height="300" fill="#f5d4bf"/><path d="M0 210h600v90H0Z" fill="#d6a683"/>' +
      '<path d="M0 47q150 71 302-5t298 1" fill="none" stroke="#9c716a" stroke-width="4"/><path d="m43 65 12 35 28-22Zm71 25 20 33 20-33Zm73-2 26 30 14-38Zm224-61 26 31 16-33Zm69-2 19 37 21-33Z" fill="#f7e1a1"/>' +
      '<rect x="21" y="139" width="148" height="74" rx="8" fill="#c68d69"/><path d="M26 153h138v21H26Z" fill="#f2bc8a"/><path d="M84 184h25" stroke="#92614d" stroke-width="7" stroke-linecap="round"/>' +
      '<ellipse cx="338" cy="257" rx="162" ry="31" fill="#c4818b"/><ellipse cx="338" cy="257" rx="143" ry="21" fill="none" stroke="#f0b4a0" stroke-width="4" stroke-dasharray="8 7"/>' +
      '<path d="M469 176h62v39h-62Zm65-26h34v65h-34Zm-61 26 27-29 27 29Z" fill="#91b4b6" stroke="#6d8b90" stroke-width="3"/>',
    daily: '<rect width="600" height="300" fill="#cfe6dc"/><path d="M0 221h600v79H0Z" fill="#deb78c"/>' +
      '<rect x="50" y="41" width="164" height="129" rx="10" fill="#eaf4c8" stroke="#89b4a9" stroke-width="7"/><circle cx="164" cy="82" r="23" fill="#ffdd8f"/>' +
      '<path d="M55 139q49-36 92 0 23-17 62 0v26H55Z" fill="#aac891"/><path d="M132 43v126m-79-64h158" stroke="#a3c5b1" stroke-width="6"/>' +
      '<path d="M452 149h112v42H452Zm10 42v34m91-34v34" fill="#efc18c" stroke="#b88668" stroke-width="7"/>' +
      '<path d="M474 149q-3-31 11-37 13-6 20 8" fill="none" stroke="#83a5a5" stroke-width="5"/><rect x="520" y="131" width="24" height="17" rx="4" fill="#dfa591"/>' +
      '<ellipse cx="303" cy="250" rx="140" ry="29" fill="#8db6ae"/><path d="M189 250h226" stroke="#bbd4bc" stroke-width="4" stroke-dasharray="7 8"/>',
    greetings: '<rect width="600" height="300" fill="#e7ebbc"/><circle cx="113" cy="63" r="39" fill="#ffdb89"/>' +
      '<path d="M0 157q128-69 279-7 176-57 321-11v161H0Z" fill="#a8c477"/><path d="M0 210q194-78 337-29 133-32 263-11v130H0Z" fill="#91b37d"/>' +
      '<path d="M220 300q40-74 178-114l46-4q-62 55-33 118Z" fill="#efd09b"/>' +
      '<path d="M398 42q82 63 180 20v112h-14V79q-83 31-150-16v111h-16Z" fill="#aa7963"/>' +
      '<path d="m420 67 8 27 23-14Zm44 19 16 23 16-21Zm43 1 22 15 10-25Z" fill="#df8770"/>' +
      '<path d="M80 162v62m10-60v62" stroke="#aa7860" stroke-width="8"/><path d="M58 127q0-16 28-19 31 0 37 34 6 22-25 26-49 12-40-41Z" fill="#629975"/>',
    manners: '<rect width="600" height="300" fill="#f1cbb2"/><path d="M0 204h600v96H0Z" fill="#d1aa83"/>' +
      '<rect x="47" y="63" width="132" height="120" rx="12" fill="#f9eebc" stroke="#bd906e" stroke-width="6"/><path d="M113 68v108m-60-56h119" stroke="#d6b48d" stroke-width="5"/>' +
      '<path d="M368 84h189v30H368Z" fill="#fae4ae"/><path d="M378 135h168v67H378Z" fill="#ba836e"/><path d="M365 123h193v19H365Z" fill="#dd9e72"/>' +
      '<path d="m397 92 13 14 11-14m30 0 13 14 11-14m30 0 13 14 11-14" fill="#eb9c8a"/><ellipse cx="288" cy="248" rx="151" ry="28" fill="#e1bc97"/>',
    playtime: '<rect width="600" height="300" fill="#ecdbec"/><path d="M0 158q188-60 313-12 155-51 287-10v164H0Z" fill="#a5bc84"/>' +
      '<path d="M0 226q179-58 346-16 117-35 254-11v101H0Z" fill="#94b177"/>' +
      '<path d="m457 191 29-89h52l26 89m-78-89h-28m44 55h20m-20-55v56m20-56v56" fill="none" stroke="#a7756c" stroke-width="6"/>' +
      '<path d="M57 197h97m-71-2 8-32h40l7 32m-65-42h78" fill="none" stroke="#c18c73" stroke-width="7"/>' +
      '<path d="m202 256 184-13m-172 31 198-19" fill="none" stroke="#e4ca92" stroke-width="8" stroke-dasharray="21 11"/>',
    bedtime: '<rect width="600" height="300" fill="#53567b"/><path d="M0 230h600v70H0Z" fill="#786888"/>' +
      '<rect x="388" y="31" width="156" height="126" rx="13" fill="#3b4668" stroke="#a08fb0" stroke-width="6"/>' +
      '<path d="M475 58a27 27 0 1 0 29 33q-34 4-29-33Z" fill="#ffde8d"/><path d="M412 76v11m-5-5h10m104 18v11m-5-5h10m-67 23v10m-5-5h10" stroke="#f9ddb0" stroke-width="3"/>' +
      '<path d="M66 139v77m70-43v43m-70-42h70" stroke="#c89a97" stroke-width="5"/><path d="m76 137 13-36h25l13 36Z" fill="#dfb18d"/><ellipse cx="310" cy="254" rx="147" ry="25" fill="#9686ab"/>'
  };
  places.homecare = places.daily;
  places.table = '<rect width="600" height="300" fill="#f4d8b8"/><path d="M0 218h600v82H0Z" fill="#deb48a"/>' +
    '<rect x="68" y="45" width="157" height="119" rx="12" fill="#c6e2d5" stroke="#b08165" stroke-width="6"/>' +
    '<circle cx="114" cy="79" r="19" fill="#ffe4a5"/><path d="M72 145q38-32 76-13 30-22 73-4v32H72Z" fill="#91b97d"/>' +
    '<path d="M147 50v110M72 106h148" stroke="#f8ecc8" stroke-width="5"/>' +
    '<path d="M365 71h176m-166 0 24 35 25-35m10 0 24 27 23-27m10 0 24 33 23-33" fill="#e69e87" stroke="#ba846a" stroke-width="4"/>' +
    '<ellipse cx="293" cy="236" rx="221" ry="25" fill="#c39473" opacity=".48"/>';
  var sceneAliases = new Map(window.GAME_DATA.WORLDS.filter(function (world) { return world.scenery; })
    .map(function (world) { return [world.id, world.scenery]; }));
  function backdrop(id, word) {
    if (word && (word.art === "phrase-moon" || word.art === "phrase-bed")) id = "bedtime";
    else id = sceneAliases.get(id) || id;
    if (places[id]) {
      return '<div class="scenery scene-' + id + '" aria-hidden="true"><svg class="scenery-art" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice">' + places[id] + '</svg></div>';
    }
    return '<div class="scenery scene-' + id + '" aria-hidden="true">' +
      '<i class="scenery-sun"></i><i class="scenery-cloud cloud-a"></i><i class="scenery-cloud cloud-b"></i>' +
      '<i class="scenery-slope slope-a"></i><i class="scenery-slope slope-b"></i><i class="scenery-ground"></i><i class="scenery-trail"></i>' +
      '<span class="scenery-tree tree-a"><i></i></span><span class="scenery-tree tree-b"><i></i></span>' +
      '<span class="scenery-tree tree-c"><i></i></span><span class="scenery-tree tree-d"><i></i></span>' +
      '<span class="scenery-tuft tuft-a"><i></i></span><span class="scenery-tuft tuft-b"><i></i></span>' +
      '<span class="scenery-tuft tuft-c"><i></i></span><i class="scenery-shine shine-a">✦</i><i class="scenery-shine shine-b">✧</i>' +
      '<i class="scenery-shine shine-c">✦</i></div>';
  }
  function props(mode, index, count, worldId) {
    if (mode === "phrase") {
      return '<div class="phrase-turns" aria-hidden="true"><span class="phrase-guide">' + mark("ear") +
        ' 菲菲说</span><b>›</b><span class="phrase-me">' + mark("echo") + ' 我来说</span></div>';
    }
    if (mode === "echo" && ["toycity", "farm", "aquarium"].includes(worldId)) {
      return '<div class="world-effect effect-' + worldId + '" aria-hidden="true"><i></i><i></i><i></i></div>';
    }
    if (mode === "peek") {
      return '<div class="curtain" aria-hidden="true"><i></i><i></i></div>' +
        '<button class="scene-hotspot js-curtain" aria-label="点小帘子看看">' + mark("peek") + '</button>';
    }
    if (mode === "wake") return '<span class="sleep-cloud" aria-hidden="true">z<span>z</span>Z</span>';
    if (mode === "magic") return '<div class="gift-cover" aria-hidden="true"><i></i><b></b><span>?</span></div>';
    if (mode === "ripple") return '<div class="pond-ripples" aria-hidden="true"><i></i><i></i><i></i></div>';
    if (!["stars", "light", "post"].includes(mode)) return "";
    return '<div class="story-board board-' + mode + '" aria-hidden="true">' +
      Array.from({ length: count }, function (_, n) {
        return '<span class="story-slot ' + (n < index ? "built" : n === index ? "target" : "") + '">' + mark(mode) + '</span>';
      }).join("") + '</div>';
  }
  function toy(mode, worldId) {
    if (worldId === "toycity" || worldId === "transport") return { style: "road", label: "小车跑一跑", icon: "wheel" };
    if (worldId === "farm") return { style: "farm", label: "摇摇铃", icon: "bell" };
    if (worldId === "aquarium" || mode === "ripple") return { style: "water", label: "戳个泡泡", icon: "bubbles" };
    if (mode === "phrase") return { style: "talk", label: "给朋友送个赞", icon: "phrase" };
    return { style: "star", label: "点亮小星星", icon: "stars" };
  }
  window.GameScenes = { mark: mark, backdrop: backdrop, props: props, toy: toy };
})();
