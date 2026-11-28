/* Stages cut from paper: the same controls reveal a different scene for each story. */
(function () {
  "use strict";
  var Scene = window.GameScenes;
  var air = new Set(["bird", "plane", "cloud", "kite", "bee", "butterfly", "jellyfish", "wind", "leaf"]);
  var water = new Set(["fish", "swim", "boat", "river", "dolphin", "crab"]);
  var hops = new Set(["jump", "dance", "horse", "monkey", "dolphin", "slide"]);
  var colorWords = new Set(["red", "blue", "yellow", "green", "pink", "orange"]);
  var drops = new Set(["rain", "shower", "snow", "bathtub", "wash", "soap", "dolphin", "bubbles", "fire-truck"]);
  var setPieces = {
    cat: '<svg class="story-window" viewBox="0 0 180 148" aria-hidden="true"><rect x="17" y="15" width="146" height="123" rx="13" fill="#94c7d2" stroke="#fff3d8" stroke-width="8"/><path d="M90 20v111M21 74h138" stroke="#fff3d8" stroke-width="6"/><path d="M22 116q34-25 67-5t69-9v31H22Z" fill="#759f83"/><path class="story-drape-left" d="M16 12h64q-8 37-38 68L23 130H13Z" fill="#c05c64" stroke="#813c4b" stroke-width="3"/><path class="story-drape-right" d="M164 12h-64q8 37 38 68l19 50h10Z" fill="#c05c64" stroke="#813c4b" stroke-width="3"/><path d="M9 15h162M10 137h160" stroke="#815748" stroke-width="7" stroke-linecap="round"/></svg>',
    "race-car": '<svg class="story-checkered" viewBox="0 0 100 140" aria-hidden="true"><path d="M22 132V13" stroke="#794b39" stroke-width="7" stroke-linecap="round"/><path d="M24 17h64v52H24Z" fill="#fff6db" stroke="#654c48" stroke-width="3"/><path d="M27 20h19v15H27Zm19 15h20v16H46Zm20-15h19v15H66ZM27 51h19v15H27Zm39 0h19v15H66Z" fill="#544248"/></svg>',
    "police-car": '<span class="story-signal" aria-hidden="true"><i></i><i></i></span>'
  };
  var parts = {
    big: '<circle cx="50" cy="51" r="34" fill="#ecb85e" stroke="#805746" stroke-width="3"/><path d="M30 44q3-10 13-13" fill="none" stroke="#fff7d9" stroke-width="5" stroke-linecap="round"/>',
    small: '<circle cx="50" cy="51" r="17" fill="#86bdcd" stroke="#416c74" stroke-width="3"/><path d="M41 48q2-6 7-7" fill="none" stroke="#fff7d9" stroke-width="4" stroke-linecap="round"/>',
    long: '<path d="M10 60q20-33 40-9t40-9" fill="none" stroke="#b64e3c" stroke-width="10" stroke-linecap="round"/>',
    short: '<path d="M32 54q9-16 19-4t17-3" fill="none" stroke="#377c84" stroke-width="10" stroke-linecap="round"/>',
    shoe: '<path d="M31 26h25v31q0 8 17 9t16 14H22V65Z" fill="#df845b" stroke="#794c40" stroke-width="3"/><path d="M30 41h25m-27 9h27m-32 23h62" stroke="#fff7db" stroke-width="5" stroke-linecap="round"/>'
  };
  function picture(word, image, single) {
    var part = parts[single || word.en];
    return part ? '<svg class="story-cutout" viewBox="0 0 100 100" aria-hidden="true">' + part + '</svg>' : image(word);
  }
  function choice(option, target, label, image) {
    return '<button type="button" class="story-card js-story-choice" data-target="' + target + '" aria-label="选' + label(option.cn) + '">' +
      picture(option, image) + '<span class="story-card-mark">' + Scene.mark("paw") + '</span></button>';
  }
  function countCards(story, label, image) {
    return Array.from({ length: story.count }, function (_, i) {
      return '<button type="button" class="story-card story-count-card js-story-count" aria-label="' + label("点数第 " + (i + 1) + " 个" + story.prop.cn) +
        '" aria-pressed="false">' + picture(story.prop, image, story.key === "two" ? "shoe" : null) + '<span class="story-card-mark"></span></button>';
    }).join("");
  }
  function markup(story, word, label, image) {
    var choose = story.kind === "choose", count = story.kind === "count";
    var route = air.has(story.key) ? "sky" : water.has(story.key) ? "water" : hops.has(story.key) ? "hop" : "ground";
    var options = choose ? [choice(word, true, label, image), choice(story.prop, false, label, image)] : null;
    if (choose && Array.from(story.key).reduce(function (sum, letter) { return sum + letter.charCodeAt(0); }, 0) % 2) options.reverse();
    return '<div class="story-set" data-kind="' + story.kind + '" data-route="' + route + '" data-story-key="' + story.key + '"' +
      (story.color ? ' style="--story-ink:' + story.color + '"' : '') + '>' +
      '<div class="story-lightwash" aria-hidden="true"></div>' +
      (setPieces[story.key] || "") +
      '<svg class="story-route" viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="story-route-back" d="M-10 100Q54 42 118 73T310 27"/><path class="story-route-dots" d="M-10 100Q54 42 118 73T310 27"/></svg>' +
      '<div class="story-paper" aria-hidden="true"></div>' +
      '<div class="story-companion" aria-hidden="true"><img src="' + window.GAME_DATA.MASCOTS.wave + '" alt=""></div>' +
      (!choose && !count ? '<div class="story-prop" aria-hidden="true">' + picture(story.prop, image) + '</div>' : '') +
      '<div class="story-subject" aria-hidden="true"' + (choose || count ? ' hidden' : '') + '>' +
        picture(word, image) + (colorWords.has(story.key) ? '<span class="story-paint" aria-hidden="true"></span>' : '') + '</div>' +
      (choose ? '<div class="story-cards story-choices" role="group" aria-label="选一张图">' + options.join("") + '</div>' : count ?
        '<div class="story-cards story-counter" role="group" aria-label="点一点，数一数">' + countCards(story, label, image) + '</div>' :
        '<button type="button" class="story-tap js-story-act" aria-label="' + label(story.action) +
        '"><span>' + Scene.mark(story.style.icon) + '</span><b>' + label(story.action) + '</b></button>') +
      '<div class="story-flourish ' + (drops.has(story.key) ? "story-drops" : "") + '" aria-hidden="true">' +
        Array.from({ length: 6 }, function (_, i) { return '<i style="--n:' + i + '">' + (drops.has(story.key) ? "" : i % 2 ? "✦" : "✧") + '</i>'; }).join("") + '</div>' +
      '<button type="button" class="story-end-tag js-story-ending-audio" hidden aria-label="再听故事结局">' +
      Scene.mark("ear") + ' 故事结局</button></div>';
  }
  function bind(panel, callbacks) {
    var set = panel.querySelector(".story-set");
    var options = Array.from(set.querySelectorAll(".js-story-choice"));
    var tokens = Array.from(set.querySelectorAll(".js-story-count"));
    var hotspot = set.querySelector(".js-story-act");
    var subject = set.querySelector(".story-subject");
    var ending = set.querySelector(".js-story-ending-audio");
    var touched = 0, opened = false;
    function open() {
      if (opened) return;
      opened = true;
      set.classList.add("story-opened");
      if (hotspot) hotspot.hidden = true;
      if (options.length) set.querySelector(".story-choices").hidden = true;
      tokens.forEach(function (token) { token.disabled = true; });
      subject.hidden = false;
      callbacks.open();
    }
    function mark(token) {
      if (token.getAttribute("aria-pressed") === "true") return;
      token.setAttribute("aria-pressed", "true");
      token.querySelector(".story-card-mark").textContent = ++touched;
    }
    options.forEach(function (option) {
      option.addEventListener("click", function () {
        if (opened) return;
        if (option.dataset.target === "true") { open(); return; }
        option.classList.add("story-tried");
        options.find(function (opt) { return opt.dataset.target === "true"; }).classList.add("story-hint");
        callbacks.hint();
      });
    });
    tokens.forEach(function (token) {
      token.addEventListener("click", function () {
        if (opened || token.getAttribute("aria-pressed") === "true") return;
        mark(token);
        if (touched === tokens.length) open();
        else callbacks.count(touched);
      });
    });
    if (hotspot) hotspot.addEventListener("click", open);
    ending.addEventListener("click", callbacks.ending);
    return {
      act: function () { tokens.forEach(mark); open(); },
      finish: function () { set.classList.add("story-ended"); ending.hidden = false; },
      replay: function () {
        set.classList.remove("story-ended");
        // Restart only this scene's animation, even if the word was already practiced.
        void set.offsetWidth;
        set.classList.add("story-ended");
      }
    };
  }
  window.GameStoryPlay = { markup: markup, bind: bind };
})();
