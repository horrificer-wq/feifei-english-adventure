(function () {
  "use strict";
  var DATA = window.GAME_DATA, Store = window.GameStore, Audio = window.GameAudio, Logic = window.GameLogic, Scene = window.GameScenes, Art = window.GameIllustrations;
  var Stories = window.GameWordStories.stories, StoryPlay = window.GameStoryPlay;
  var root = document.getElementById("app");
  var current = { view: "home" }, capture = null, playback = null, recordingUrl = null, version = 0;
  var nextPraise = 0;
  var ICON = {
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0014 0v-1M12 19v3M8 22h8"/></svg>',
    sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4zM17 8a6 6 0 010 8M20 5a10 10 0 010 14"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6l6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5c0-.8.9-1.3 1.6-.9l12 7.5a1 1 0 0 1 0 1.8l-12 7.5c-.7.4-1.6-.1-1.6-.9Z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l4 4L19 6"/></svg>',
    replay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a8 8 0 111 8M4 4v6h6"/></svg>',
    parent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="7" r="3"/><circle cx="18" cy="10" r="2"/><path d="M3 20v-3a6 6 0 0112 0v3M15 15a4 4 0 016 4v1"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }
  function on(selector, fn) {
    root.querySelectorAll(selector).forEach(function (node) { node.addEventListener("click", fn); });
  }
  function clearRecording() {
    if (playback) { playback.pause(); playback = null; }
    if (recordingUrl) { URL.revokeObjectURL(recordingUrl); recordingUrl = null; }
  }
  function cleanup() {
    version += 1;
    Audio.cancelSpeech();
    if (capture) { capture.cancel(); capture = null; }
    clearRecording();
  }
  function begin(view) {
    cleanup();
    current = { view: view };
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function button(label, cls, icon) {
    return '<button type="button" class="button ' + cls + '">' + (icon || "") + '<span>' + label + "</span></button>";
  }
  function cue(key) { return Audio.guide(key, DATA.NAV_CUES[key]); }
  function introduce(word) {
    return Audio.guide((word.phrase ? "phrase-" : "word-") + DATA.audioKey(word.en), word.intro);
  }
  function mapButton() {
    return button("回地图", "button-map js-map", '<span class="button-map-icon" aria-hidden="true">' + Scene.mark("map") + '</span>');
  }
  function header(active) {
    return '<header class="site-header"><button class="brand js-home" aria-label="菲菲开口说，返回首页">' +
      '<span class="brand-mark"><img src="' + DATA.MASCOTS.wave + '" alt=""></span><span class="brand-name">菲菲开口说<small>声音岛 · 英语绘本冒险</small></span></button>' +
      '<nav aria-label="主导航"><button class="nav-link js-map-link ' + (active === "home" ? "selected" : "") + '"' +
      (active === "home" ? ' aria-current="page"' : "") + '>' + Scene.mark("compass") + '冒险地图</button>' +
      '<button class="nav-link js-stickers ' + (active === "stickers" ? "selected" : "") + '"' +
      (active === "stickers" ? ' aria-current="page"' : "") + '>' + Scene.mark("book") + '我的贴纸</button></nav>' +
      '<button class="parent-button js-parent">' + ICON.parent + '<span>家长陪伴</span></button></header>';
  }
  function bindHeader() {
    on(".js-home", renderHome);
    on(".js-map-link, .js-explore", showMap);
    on(".js-stickers", renderStickers);
    on(".js-parent", showParent);
  }
  function image(word, cls) {
    if (word.art) return Art.sticker(word.art, esc(word.cn), cls);
    return '<img class="' + (cls || "") + '" src="' + word.img + '" alt="' + esc(word.cn) + '" draggable="false">';
  }
  function themeStyle(world) { return 'style="--theme:' + world.c + ";--tint:" + world.tint + '"'; }
  function footer() {
    return '<footer class="site-footer"><span>' + Scene.mark("paw") + ' 菲菲的声音岛</span><span>听一听 · 说一说 · 玩着学</span></footer>';
  }
  function showMap(worldId) {
    var section = root.querySelector(".world-section");
    if (!section) { renderHome(); section = root.querySelector(".world-section"); }
    var card = Array.from(section.querySelectorAll(".js-world")).find(function (node) { return node.dataset.world === worldId; });
    var drawer = card && card.closest(".library-drawer");
    if (drawer) drawer.open = true;
    var destination = card || section.querySelector("h2");
    destination.focus({ preventScroll: true });
    (card || section).scrollIntoView({ block: card ? "nearest" : "start" });
  }
  function worldWord(world) {
    return { img: world.icon, art: world.art, cn: world.cn };
  }
  function stepValue(item) {
    return item.assessment ? item.assessment.stars : item.practiced ? -1 : 0;
  }
  function focusHeading() {
    var heading = root.querySelector("h1");
    if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus({ preventScroll: true }); }
  }
  function jumpToChapter(id) {
    var heading = root.querySelector("#" + id);
    if (!heading) return;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: "start" });
  }
  function trailDots(progress) {
    return '<span class="trail-dots" aria-hidden="true">' + Array.from({ length: progress.total }, function (_, index) {
      return '<i class="' + (index < progress.done ? "filled" : "") + '"></i>';
    }).join("") + '</span>';
  }
  function worldCard(world) {
    var progress = Logic.worldProgress(world.id);
    return '<button class="world-card js-world" data-world="' + world.id + '" aria-label="' + world.cn + '" ' + themeStyle(world) + '>' +
      '<div class="world-picture">' + Scene.backdrop(world.id) + image(worldWord(world), "world-icon") +
      (progress.done === progress.total ? '<span class="map-earned">' + ICON.star + '</span>' : '') + '</div>' +
      '<div class="world-text"><div class="world-title"><span>' + world.cn + trailDots(progress) + '</span>' +
      '<span class="world-arrow">' + ICON.arrow + '</span></div></div></button>';
  }
  function worldChapter(id, title, icon, worlds, cls, extra) {
    return '<section class="map-chapter ' + cls + '" aria-labelledby="' + id + '"><h3 id="' + id + '" tabindex="-1" class="map-label">' +
      Scene.mark(icon) + title + '</h3><div class="world-grid ' + (id === "favoriteHeading" ? "featured-worlds" : id === "moreHeading" ? "" : "expansion-worlds") + '">' +
      worlds.map(worldCard).join("") + '</div>' + (extra || "") + '</section>';
  }
  function libraryDrawer(worlds, kind, icon, count) {
    return '<details class="library-drawer"><summary><span class="library-mark">' + Scene.mark(icon) + '</span><span class="library-label"><b>' + kind +
      '</b><small>' + worlds.length + ' 个新主题 · ' + count + '</small></span>' + ICON.arrow + '</summary>' +
      '<div class="world-grid expansion-worlds">' + worlds.map(worldCard).join("") + '</div></details>';
  }
  function postcard(level, world, questions) {
    var words = questions ? questions.map(function (q) { return q.word; }) :
      Logic.levelWords(level, Store.get().completed[level.id]);
    return '<div class="story-postcard" ' + themeStyle(world) + '><div class="postcard-art">' +
      Scene.backdrop(world.id) + '<div class="postcard-origin">' + Scene.mark("map") + '<span>' + world.cn + '</span></div>' +
      image(worldWord(world), "postcard-portrait") + '<span class="postmark" aria-hidden="true">' + Scene.mark("stamp") + '</span></div>' +
      '<div class="postcard-print"><span class="postcard-kicker">故事明信片</span><h2>' + level.title + '</h2>' +
      '<div class="finish-words">' + words.map(function (word, index) {
        var marked = questions && questions[index].practiced;
        return '<button type="button" class="finished-word js-hear-word" data-word="' + esc(word.en) + '" aria-label="听' + esc(word.cn) + '">' +
          image(word) + (marked ? '<span class="postcard-star" aria-hidden="true">' + ICON.star + '</span>' : '') +
          '<span class="finish-word-sound" aria-hidden="true">' + ICON.sound + '</span></button>';
      }).join("") + '</div><p class="word-audio-status" role="status"></p></div></div>';
  }

  function tableInvite() {
    return '<button type="button" class="table-invite js-table-invite"><span class="table-invite-art">' +
      image(DATA.WORDS.picnic[0]) + image(DATA.WORDS.picnic[2]) +
      '</span><span><b>餐桌小剧场</b><small>选饮料，开口点单</small></span><i>' + ICON.play + '</i></button>';
  }
  function wordStoryInvite() {
    return '<button type="button" class="word-story-invite js-word-story-invite"><span class="word-story-invite-art">' +
      image(DATA.WORDS.animals[0]) + image(DATA.WORDS.toycity[0]) +
      '</span><span><b>来玩单词小故事</b><small>找小猫、开赛车、给夜空点星星</small></span><i>' + ICON.play + '</i></button>';
  }
  function tableDrink(order) {
    return DATA.WORDS.picnic[order === "juice" ? 2 : 0];
  }
  function tableScene(order, step, wait) {
    var cups = wait === "choose" ? ["water", "juice"].map(function (kind) {
      var drink = tableDrink(kind), label = kind === "water" ? "选清水" : "选果汁";
      return '<button type="button" class="table-cup js-order-cup cup-' + kind + '" data-order="' + kind + '" aria-label="' + label +
        '">' + image(drink) + '<span>' + (kind === "water" ? "清水" : "果汁") + '</span></button>';
    }).join("") : wait === "pass" ?
      '<button type="button" class="table-cup js-pass-cup cup-' + order + '" aria-label="把杯子递给菲菲">' +
        image(tableDrink(order)) + '<span>' + ICON.arrow + ' 递过去</span></button>' :
      '<div class="table-served-cup cup-' + order + '"><span class="table-coaster" aria-hidden="true"></span>' + image(tableDrink(order)) + '</div>';
    return '<div class="table-set table-step-' + step + (wait ? " table-wait-" + wait : "") + '" ' +
      (order ? 'data-cup="' + order + '"' : "") + '><div class="table-friend"><img src="' + DATA.MASCOTS.wave + '" alt=""><span>菲菲</span></div>' +
      '<div class="table-counter" aria-hidden="true"></div><div class="table-cups">' + cups + '</div></div>';
  }
  function renderHome() {
    begin("home");
    var next = Logic.nextLevel();
    if (next < 0) next = 0;
    var level = DATA.LEVELS[next], journey = Store.get().journey;
    var destination = DATA.WORLDS.find(function (w) { return w.id === level.worldId; });
    var featured = DATA.WORLDS.filter(function (world) { return world.featured; });
    var phrases = DATA.WORLDS.filter(function (world) { return world.phrase && !world.library; });
    var expansion = DATA.WORLDS.filter(function (world) { return world.expansion; });
    var originals = DATA.WORLDS.filter(function (world) { return !world.featured && !world.expansion && !world.phrase && !world.library; });
    var wordLibrary = DATA.WORLDS.filter(function (world) { return world.library && !world.phrase; });
    var phraseLibrary = DATA.WORLDS.filter(function (world) { return world.library && world.phrase; });
    root.innerHTML = header("home") +
      '<main class="page home-page"><section class="map-cover">' + Scene.backdrop("cover") +
        '<button class="fox-help js-map-help" aria-label="听菲菲介绍怎么玩"><img src="' + DATA.MASCOTS.wave + '" alt=""><span>' + ICON.sound + '</span></button>' +
        '<div class="cover-note"><span class="cover-series">' + Scene.mark("book") + ' ' + DATA.TOTAL_WORDS + ' 个单词故事 · ' + DATA.PHRASES.length + ' 句短语</span><h1>声音岛，出发！</h1><p>' + destination.cn + ' · ' + level.title + '</p>' +
        '<div class="cover-actions">' +
        button(journey && journey.levelId === level.id ? "接着玩" : "跟菲菲玩一关", "button-primary js-start", ICON.play) +
        button("自己挑", "button-secondary js-choose", Scene.mark("map")) + '</div></div>' +
        '<figure class="cover-ticket" ' + themeStyle(destination) + '><div class="cover-ticket-art">' + Scene.backdrop(destination.id) +
        image(worldWord(destination)) + '</div><figcaption>' + Scene.mark("stamp") + '<span>下一站 · ' + destination.cn + '</span></figcaption></figure></section>' +
      wordStoryInvite() +
      '<section class="world-section" aria-labelledby="worldHeading"><div class="section-heading">' +
        '<h2 id="worldHeading" tabindex="-1">今天去哪儿玩？</h2><span class="map-guide" aria-hidden="true">' + Scene.mark("map") + ' 冒险地图</span></div>' +
        '<nav class="chapter-index" aria-label="地图分类">' +
        [['favoriteHeading', '小车和动物', 'wheel'], ['phraseHeading', '说短语', 'phrase'], ['dailyHeading', '生活单词', 'magic'], ['moreHeading', '更多岛屿', 'compass']].map(function (link) {
          return '<button class="chapter-link ' + (link[0] === "phraseHeading" ? "js-phrases" : "") + '" data-chapter="' + link[0] + '">' + Scene.mark(link[2]) + '<span>' + link[1] + '</span></button>';
        }).join("") + '</nav>' +
        worldChapter("favoriteHeading", "小车和动物", "wheel", featured, "favorite-chapter") +
        worldChapter("phraseHeading", "开口说短语", "phrase", phrases, "phrase-section",
          tableInvite() + libraryDrawer(phraseLibrary, "更多短语情景", "phrase", phraseLibrary.reduce(function (sum, world) {
            return sum + Logic.levelsInWorld(world.id).filter(function (item) { return !item.orders; }).length * DATA.QUESTIONS_PER_LEVEL;
          }, 0) + " 句短语")) +
        worldChapter("dailyHeading", "生活小冒险", "magic", expansion, "daily-chapter",
          libraryDrawer(wordLibrary, "更多单词主题", "book", wordLibrary.reduce(function (sum, world) {
            return sum + DATA.WORDS[world.id].length;
          }, 0) + " 个单词")) +
        worldChapter("moreHeading", "更多好玩的岛屿", "compass", originals, "more-chapter") + '</section>' +
      '</main>' + footer();
    bindHeader();
    on(".js-map-help", async function (event) {
      var help = event.currentTarget;
      Audio.unlock();
      help.classList.add("is-playing");
      await cue("map-help");
      help.classList.remove("is-playing");
    });
    on(".js-start", function () { Audio.unlock(); renderGame(next); });
    on(".js-choose", function () { showMap(); });
    on(".js-word-story-invite", function () {
      Audio.unlock();
      var first = DATA.LEVELS.findIndex(function (item) { return item.worldId === "animals"; });
      var saved = Store.get().journey;
      var storyLevel = Logic.nextLevel("animals");
      var newToForest = !Logic.worldProgress("animals").done && (!saved || !saved.levelId.startsWith("animals-"));
      renderGame(newToForest || storyLevel < 0 ? first : storyLevel);
    });
    on(".js-table-invite", function () { Audio.unlock(); renderGame(DATA.LEVELS.indexOf(DATA.TABLE_STORY)); });
    on(".chapter-link", function (event) { jumpToChapter(event.currentTarget.dataset.chapter); });
    on(".js-world", function (event) { Audio.unlock(); renderLevels(event.currentTarget.dataset.world); });
  }

  function renderLevels(worldId) {
    begin("levels");
    current.worldId = worldId;
    var world = DATA.WORLDS.find(function (w) { return w.id === worldId; });
    var levels = Logic.levelsInWorld(worldId);
    var progress = Logic.worldProgress(world.id);
    var recommended = DATA.LEVELS[Logic.nextLevel(worldId)] || levels[0];
    var journey = Store.get().journey;
    root.innerHTML = '<main class="page level-page ' + (world.phrase ? "phrase-levels" : "") + '" ' + themeStyle(world) + '>' +
      '<div class="level-map-bar child-bar">' + mapButton() +
      '<button class="parent-button js-parent" aria-label="家长陪伴">' + ICON.parent + '<span>家长陪伴</span></button></div>' +
      '<section class="world-intro">' + Scene.backdrop(worldId) + '<div class="world-lead"><div class="section-kicker">' +
      '声音绘本 · ' + (world.phrase ? "练习故事对话" : "菲菲带你玩") + '</div><h1>' + world.cn + '</h1><p>' + recommended.title + '</p>' +
      button(journey && journey.levelId === recommended.id ? "接着玩" : "玩这一关", "button-primary js-world-start", ICON.play) + '</div>' +
      '<div class="intro-sticker">' + image(worldWord(world)) + '<div class="level-journey" aria-label="已走过 ' + progress.done + ' 站">' +
      Scene.mark("stamp") + trailDots(progress) + '</div></div></section>' +
      '<div class="section-heading mission-heading"><h2>' + (world.phrase ? "选个情景，说三句" : "也可以选一个玩") + '</h2></div>' +
      '<div class="level-grid">' + levels.map(function (level, index) {
        var done = Store.isLevelDone(level.id);
        return '<button class="level-card js-level ' + (done ? "done" : "") + '" data-level="' + DATA.LEVELS.indexOf(level) + '" aria-label="' + level.title + '">' +
          '<div class="level-top"><span class="level-number">' + (index + 1) + '</span><span class="level-status" aria-hidden="true">' +
          (done ? Scene.mark("stamp") : ICON.play) + '</span></div><span class="activity-mark mark-' + level.mode + '">' + Scene.mark(level.mode) + '</span>' +
          '<h3>' + level.title + '</h3><div class="level-words" aria-hidden="true">' +
          (level.mode === "magic" || level.mode === "peek" ? Array.from({ length: level.words.length }, function () { return '<span class="mystery-mark" aria-hidden="true">?</span>'; }).join("") :
            level.words.map(function (word) { return '<span>' + image(word) + "</span>"; }).join("")) +
          '</div></button>';
      }).join("") + '</div></main>' + footer();
    on(".js-parent", showParent);
    on(".js-map", function () { showMap(worldId); });
    on(".js-world-start", function () { Audio.unlock(); renderGame(DATA.LEVELS.indexOf(recommended)); });
    on(".js-level", function (event) { Audio.unlock(); renderGame(Number(event.currentTarget.dataset.level)); });
    focusHeading();
  }

  function renderGame(levelIndex, restart) {
    begin("game");
    current.levelIndex = levelIndex;
    var level = DATA.LEVELS[levelIndex], world = DATA.WORLDS.find(function (w) { return w.id === level.worldId; });
    var isPhrase = level.mode === "phrase";
    var isTable = Boolean(level.orders);
    var toy = Scene.toy(level.mode, world.id);
    var toyIntroduced = false;
    var journey = Store.get().journey;
    var draft = !restart && journey && journey.levelId === level.id ? journey : null;
    var steps = draft ? draft.steps.slice() : [];
    var order = isTable ? (draft && draft.order || (steps.length ? "water" : null)) : null;
    var state = { idx: steps.length, questions: Logic.buildQuestions(level, order), busy: false,
      order: order, handed: false, replyHeard: false };
    steps.forEach(function (value, index) {
      var previous = state.questions[index];
      previous.practiced = value !== 0;
      previous.source = value === -1 ? "parent" : value ? "microphone" : null;
      if (value > 0) previous.assessment = { stars: value };
    });
    function saveCheckpoint() {
      var active = state.questions[state.idx];
      var completed = state.idx + (active && (active.practiced || active.storySeen) ? 1 : 0);
      Store.saveJourney(level.id, state.questions.slice(0, completed).map(stepValue), state.order);
    }
    saveCheckpoint();
    var gameVersion = version;
    root.innerHTML = '<main class="practice-page ' + (isPhrase ? "phrase-practice" : "word-story-practice") + (isTable ? " table-practice" : "") + '" ' +
      themeStyle(world) + '><header class="practice-header">' +
      mapButton() + '<div class="practice-location"><span>' + world.cn +
      '</span><strong>' + level.title + '</strong></div><button class="parent-button js-parent" aria-label="家长陪伴">' +
      ICON.parent + '<span>家长陪伴</span></button></header>' +
      '<div class="practice-progress" aria-label="关卡进度"></div><div id="question"></div></main>';
    on(".js-map", function () { showMap(world.id); });
    on(".js-parent", showParent);
    function alive(token) { return gameVersion === version && token === questionVersion; }
    var questionVersion = 0;

    function showQuestion() {
      Audio.cancelSpeech();
      clearRecording();
      questionVersion += 1;
      var token = questionVersion, q = state.questions[state.idx], word = q.word, count = state.questions.length;
      var story = !isPhrase && Stories.get(word.en), storyWaiting = Boolean(story);
      var tableWait = isTable && (state.idx === 0 && !state.order ? "choose" : state.idx === 2 && !state.handed ? "pass" : "");
      var peek = !story && level.mode === "peek", hiddenWord = story || peek || level.mode === "magic" || tableWait;
      var demoVersion = 0, previousOutcome;
      state.busy = false;
      var question = root.querySelector("#question");
      question.className = "";
      question.dataset.phase = story ? "story" : tableWait || (peek ? "peek" : "listen");
      root.querySelector(".practice-progress").innerHTML = state.questions.map(function (slot, i) {
        var passed = i < state.idx;
        return '<span class="progress-stop ' + (passed ? (slot.practiced ? "finished" : "visited") : i === state.idx ? "now" : "") + '" aria-hidden="true">' +
          (passed ? (slot.practiced ? image(slot.word, "passport-sticker") : ICON.check) : Scene.mark(i === state.idx ? "stamp" : "paw")) + '</span>' +
          (i < count - 1 ? '<i class="' + (i < state.idx ? "filled" : "") + '"></i>' : "");
      }).join("") + '<span class="progress-caption">第 ' + (state.idx + 1) + ' / ' + count + (isPhrase ? " 句" : " 个词") + '</span>';
      question.innerHTML =
        '<section class="speaking-stage"><div class="picture-stage mode-' + (story ? "word-story" : level.mode) + '">' +
          Scene.backdrop(isTable ? "table" : world.id, word) + '<div class="scene-twinkle" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i></div>' +
          (story ? StoryPlay.markup(story, word, esc, image) : isTable ? tableScene(state.order, state.idx, tableWait) :
          '<div class="word-picture"' + (hiddenWord ? ' aria-hidden="true"' : '') + '>' + image(word, "practice-word-image") + '</div>' +
          Scene.props(level.mode, state.idx, count, world.id)) +
          '<span class="picture-label">' + Scene.mark(story ? story.style.icon : level.mode) + '<span>' +
          (story ? story.style.label : tableWait === "choose" ? "选一杯" : tableWait === "pass" ? "请菲菲喝" : hiddenWord ? "小惊喜" : esc(word.cn)) + '</span></span>' +
          (isTable || story ? '' : '<div class="stage-companion" aria-hidden="true"><img src="' + DATA.MASCOTS.wave + '" alt=""><span class="companion-ear">' + Scene.mark("ear") +
          '</span><span class="companion-mic">' + ICON.mic + '</span></div>') +
          '<button class="scene-toy js-scene-toy toy-' + toy.style + '" hidden type="button"><span class="toy-token">' +
          Scene.mark(toy.icon) + '</span><span class="toy-caption">' + toy.label + '</span></button>' +
          '<div class="toy-sparks" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>' +
        '<div class="speaking-panel"><div class="voice-status" role="status"><h1>' + (story ? esc(story.title) : peek ? "帘子后面是谁？" : "小耳朵听一听") +
          '</h1><p></p></div><div class="word-detail">' +
          '<span lang="en" class="practice-english" ' + (hiddenWord ? 'hidden' : '') + '>' + esc(word.display || word.en) + '</span><span class="word-reward" hidden></span></div>' +
          '<div class="sound-meter" aria-hidden="true">' + Array.from({ length: 11 }, function (_, i) { return '<i style="--bar:' + (i % 4) + '"></i>'; }).join("") + '</div>' +
          '<button type="button" class="button stage-action js-primary"' + (tableWait ? ' hidden' : '') + '></button>' +
          '<div class="practice-other"></div><div class="parent-fallback" hidden></div></div></section>';

      var primary = question.querySelector(".js-primary");
      var tools = question.querySelector(".practice-other");
      var rewardDisplay = question.querySelector(".word-reward");
      var companion = question.querySelector(".parent-fallback");
      var scenePanel = question.querySelector(".picture-stage");
      var toyButton = question.querySelector(".js-scene-toy");
      var passport = root.querySelector(".progress-stop.now");
      var storyStage = story && StoryPlay.bind(scenePanel, {
        open: function () {
          if (!alive(token)) return;
          storyWaiting = false;
          demonstrate(level.slow);
        },
        hint: function () {
          if (!alive(token)) return;
          status("看看另一张图", story.opening);
          Audio.unlock();
          Audio.guide(story.openingKey, story.opening);
        },
        count: function (n) {
          if (!alive(token)) return;
          status(story.title, "数到 " + n + " 啦，还有呢！");
          Audio.sfx.sparkle();
        },
        ending: function () {
          if (!alive(token) || state.busy) return;
          clearRecordingPlayback();
          storyStage.replay();
          narrateStoryEnding();
        }
      });
      var actionHandler;
      primary.addEventListener("click", function () { if (actionHandler) actionHandler(); });
      toyButton.addEventListener("click", function () {
        if (!alive(token) || state.busy || scenePanel.classList.contains("toy-fired")) return;
        scenePanel.classList.add("toy-fired", "toy-play-" + toy.style);
        Audio.sfx.sparkle(toy.style);
      });
      toyButton.querySelector(".toy-token").addEventListener("animationend", function (event) {
        if (event.animationName === "toy-tap") scenePanel.classList.remove("toy-fired", "toy-play-" + toy.style);
      });
      function action(kind, label, icon, handle) {
        primary.className = "button stage-action js-primary stage-" + kind;
        if (handle) primary.classList.add("js-" + kind);
        primary.innerHTML = icon + '<span>' + label + '</span>';
        primary.disabled = !handle;
        actionHandler = handle;
      }
      function exposeWord() {
        question.querySelector(".practice-english").hidden = false;
        var picture = question.querySelector(".word-picture");
        if (picture) picture.removeAttribute("aria-hidden");
        question.querySelector(".picture-label > span").textContent = word.cn;
      }
      function phase(value) {
        question.dataset.phase = value;
        toyButton.hidden = Boolean(story) || isTable || value !== "reward";
        if (toyButton.hidden) scenePanel.classList.remove("toy-fired", "toy-play-" + toy.style);
      }
      function status(title, description) {
        if (!alive(token)) return;
        var node = question.querySelector(".voice-status");
        if (node.querySelector("h1").textContent !== title) node.querySelector("h1").textContent = title;
        node.querySelector("p").textContent = description || "";
      }
      function busy(value) {
        state.busy = value;
      }
      function toolButtons(outcome) {
        tools.innerHTML = outcome === "peek" ? '' : outcome === "story" ?
          button("再听故事", "stage-tool js-story-opening-audio", ICON.sound) :
          outcome === "reward" || outcome === "retry" ?
          (recordingUrl ? button("听我说的", "stage-tool js-playback", ICON.sound) : button("再听一遍", "stage-tool js-listen", ICON.sound)) +
          button("再说一次", "stage-tool js-retry", ICON.mic) :
          button("再听一遍", "stage-tool js-listen", ICON.sound) +
          button("慢一点", "stage-tool js-slow", Scene.mark("slow")) +
          (story ? button("听着玩", "stage-tool js-story-listen-through", Scene.mark("ear")) :
            isTable ? button("听着玩", "stage-tool js-table-listen-through", Scene.mark("ear")) : "");
        bindPlayback();
        on(".js-listen", function () { demonstrate(false); });
        on(".js-slow", function () { demonstrate(true); });
        on(".js-retry", startRecording);
        on(".js-table-listen-through", advance);
        on(".js-story-opening-audio", function () { Audio.unlock(); Audio.guide(story.openingKey, story.opening); });
        on(".js-story-listen-through", function () { showStoryEnding(false); });
      }
      function listenReady() {
        phase("listen-ready");
        status("听听菲菲怎么说");
        action("listen-main", "听一听", ICON.sound, function () { demonstrate(level.slow); });
        toolButtons("peek");
      }
      async function demonstrate(slow) {
        if (!alive(token) || state.busy) return;
        Audio.unlock();
        var demo = ++demoVersion;
        var previous = question.dataset.phase;
        previousOutcome = previous === "retry" || previous === "blocked" ? previous : null;
        clearRecordingPlayback();
        companion.hidden = true;
        busy(true);
        question.classList.add("is-listening");
        phase("listen");
        toolButtons("peek");
        action("listen", "菲菲在说", ICON.sound);
        function isCurrent() { return alive(token) && demo === demoVersion; }
        if (isTable && state.idx === 1 && !state.replyHeard) {
          status("菲菲递来杯子", level.reply.display);
          var reply = await Audio.speak(level.reply.en);
          if (!isCurrent()) return;
          state.replyHeard = reply;
        }
        status(isPhrase ? "听听什么时候说" : "先认识一下", !hiddenWord || peek ? word.cn : "");
        var intro = await introduce(word);
        if (!isCurrent()) return;
        if (story || intro || !hiddenWord || peek) {
          exposeWord();
          if (level.mode === "magic") question.classList.add("has-preview");
        }
        status(slow ? "慢慢听英文" : "听听英文怎么说");
        var spoken = await Audio.speak(word.en, { slow: slow });
        if (!isCurrent()) return;
        if (spoken && !q.practiced && !q.storySeen) {
          status("听菲菲说怎么做");
          action("listen", "快轮到你啦", ICON.mic);
          if (story) await Audio.guide("story-follow", window.GameWordStories.followCue);
          else await Audio.guide("follow-along", DATA.FOLLOW_CUE);
          if (!isCurrent()) return;
        }
        question.classList.remove("is-listening");
        busy(false);
        if (q.practiced) { celebrate(q.source, q.assessment, true); return; }
        if (q.storySeen) { showStoryEnding(true); return; }
        if (previous === "retry" || previous === "blocked") { recover(previous, true); return; }
        readyToSpeak(spoken ? "" : "也可以请大朋友陪你说");
      }
      function readyToSpeak(detail) {
        phase("speak");
        status(story ? story.style.prompt : "轮到你说啦！", detail || (story ? "说一说，或者听着玩，都能看结局" : ""));
        action("record", "点我说一说", ICON.mic, startRecording);
        toolButtons("speak");
      }
      function clearRecordingPlayback() {
        if (playback) { playback.pause(); playback = null; }
        question.classList.remove("is-replaying");
        var replayButton = question.querySelector(".js-playback");
        if (replayButton) replayButton.disabled = false;
      }
      function assessmentCard(assessment) {
        var stars = assessment.stars;
        return '<span class="assessment-stars" aria-label="' + stars + ' 颗星" role="img"><span aria-hidden="true">' +
          "★".repeat(stars) + '</span></span>';
      }
      function advance() {
        if (!alive(token) || state.busy) return;
        state.idx += 1;
        if (state.idx === count) { finish(); return; }
        saveCheckpoint();
        showQuestion();
        visitQuestion();
      }
      function narrateStoryEnding() {
        return Audio.guide(story.endingKey, story.ending);
      }
      function storyNext() {
        var last = state.idx === count - 1;
        action("next", last ? "收下明信片" : "下一个小故事", last ? ICON.star : ICON.arrow, advance);
      }
      function showStoryEnding(quiet) {
        if (!alive(token) || state.busy) return;
        q.storySeen = true;
        saveCheckpoint();
        phase("story-ending");
        storyStage.finish();
        status("故事有结局啦！", story.ending);
        storyNext();
        toolButtons("reward");
        companion.hidden = true;
        if (!quiet) narrateStoryEnding();
      }
      async function celebrate(source, assessment, quiet) {
        if (!alive(token)) return;
        var firstStoryEnding = story && !q.storySeen;
        if (!q.practiced) {
          q.practiced = true;
          q.source = source;
          if (source === "parent") Store.saveAttempt(word.en, source);
        }
        if (assessment && (!q.assessment || assessment.stars > q.assessment.stars)) {
          q.assessment = assessment;
          q.source = "microphone";
        }
        saveCheckpoint();
        question.classList.add("has-spoken");
        phase("reward");
        if (story) { q.storySeen = true; storyStage.finish(); }
        exposeWord();
        if (!passport.classList.contains("inked")) {
          passport.classList.add("inked");
          passport.innerHTML = image(word, "passport-sticker");
        }
        if (source === "microphone" && !quiet) q.praise = DATA.PRAISE[nextPraise++ % DATA.PRAISE.length];
        var praise = source === "microphone" ? q.praise : null;
        var title = praise ? praise.cn : source === "parent" ? "和大朋友一起说，真棒！" : "勇敢开口，真棒！";
        var reward = story ? story.ending : isTable ? ["菲菲端来了你选的饮料！", "菲菲听到你的谢谢啦！", "菲菲接到你递来的杯子啦！"][state.idx] :
          isPhrase ? "这句话可以在生活里用哦！" :
          level.mode === "ripple" && !recordingUrl ? "小池塘收到你的声音啦！" : level.reward;
        status(title, reward);
        rewardDisplay.innerHTML = q.assessment ? assessmentCard(q.assessment) : ICON.star;
        rewardDisplay.hidden = false;
        var last = state.idx === count - 1;
        var nextLabel = isTable ? state.idx === 0 ? "接过杯子" : "轮到菲菲" : isPhrase ? "下一句" : "下一个单词";
        if (story) storyNext();
        else action("next", last ? "收下小奖励" : nextLabel, last ? ICON.star : ICON.arrow, advance);
        toolButtons("reward");
        companion.hidden = true;
        if (!quiet) {
          if (isTable && state.idx === 0 && !state.replyHeard) {
            var replied = await Audio.speak(level.reply.en);
            if (!alive(token) || question.dataset.phase !== "reward") return;
            state.replyHeard = replied;
          }
          var ok = praise ? await Audio.guide(praise.key, praise.cn + " " + praise.en) : await Audio.guide("parent", title);
          if (story) {
            if (alive(token) && firstStoryEnding && question.dataset.phase === "reward" && ok) narrateStoryEnding();
            return;
          }
          if (ok && alive(token) && question.dataset.phase === "reward") {
            var follow = last ? "take-reward" : isTable ? "next-phrase" : !toyIntroduced ? "spark-next" : isPhrase ? "next-phrase" : "next-word";
            toyIntroduced = true;
            cue(follow);
          }
        }
      }
      function recover(kind, quiet) {
        var blocked = kind === "blocked";
        phase(kind);
        status(blocked ? "请大朋友帮忙" : "可以再试一次", blocked ? "先继续玩也可以" : "也可以点箭头继续");
        if (story) action("skip-word", "看故事结局", ICON.arrow, function () { showStoryEnding(false); });
        else action("skip-word", state.idx === count - 1 ? "完成这一关" : isPhrase ? "下一句" : "下一个单词", ICON.arrow, advance);
        toolButtons("retry");
        companion.hidden = !blocked;
        companion.innerHTML = blocked ? button("家长陪着说", "stage-tool js-companion", ICON.parent) : "";
        on(".js-companion", function () {
          showCompanion("请在设置里允许使用麦克风，也可以陪孩子说。");
        });
        if (!quiet) cue(blocked ? "mic-help" : "try-or-skip");
      }
      function showAssessment(assessment) {
        if (!alive(token)) return;
        if (assessment.stars > 0) { celebrate("microphone", assessment); return; }
        if (q.practiced) { celebrate(q.source, q.assessment, true); return; }
        if (q.storySeen) { showStoryEnding(true); return; }
        recover("retry");
      }
      function bindPlayback() {
        var btn = question.querySelector(".js-playback");
        if (!btn) return;
        btn.addEventListener("click", function () {
          if (!recordingUrl || state.busy) return;
          Audio.cancelSpeech();
          clearRecordingPlayback();
          playback = new window.Audio(recordingUrl);
          question.classList.add("is-replaying");
          btn.disabled = true;
          playback.onended = playback.onerror = function () {
            if (!alive(token)) return;
            btn.disabled = false;
            question.classList.remove("is-replaying");
          };
          playback.play().catch(function () {
            if (!alive(token)) return;
            btn.disabled = false;
            question.classList.remove("is-replaying");
            status("声音暂时没播出来", "可以再点一次回放，或者重新录一遍");
          });
        });
      }
      function showCompanion(message) {
        if (!alive(token) || state.busy) return;
        Audio.cancelSpeech();
        companion.hidden = false;
        companion.innerHTML =
          '<div class="companion-note">陪孩子说一遍 <b>' + esc(word.display || word.en) + '</b>，再由家长确认。</div>' +
          (message ? '<p class="companion-note">' + esc(message) + '</p>' : '') +
          button("家长确认：孩子已说过", "button-companion js-confirm-parent", ICON.check);
        on(".js-confirm-parent", function () { if (!state.busy) celebrate("parent"); });
        companion.querySelector(".js-confirm-parent").focus();
      }
      function startRecording() {
        if (!alive(token) || state.busy) return;
        if (!Audio.supportsRecording()) {
          if (q.practiced) { celebrate(q.source, q.assessment, true); return; }
          if (q.storySeen) { showStoryEnding(true); return; }
          recover("blocked");
          return;
        }
        if (capture) { capture.cancel(); capture = null; }
        Audio.cancelSpeech();
        clearRecordingPlayback();
        clearRecording();
        phase("opening");
        toolButtons("peek");
        companion.hidden = true;
        rewardDisplay.hidden = true;
        busy(true);
        action("opening", "正在打开麦克风…", ICON.mic);
        status("等一下，菲菲准备好就听");
        capture = Audio.createCapture({
          recognition: Store.get().recognition,
          target: word.en,
          onState: function (phase) {
            if (!alive(token)) return;
            if (phase === "permission") {
              status("请大朋友开启麦克风", "在" + (Audio.isNative ? "iPad" : "浏览器") + "提示里允许使用麦克风，就能开始说");
            }
            if (phase === "recognition-permission") {
              status("请大朋友确认语音识别", "只需设置一次，之后就能直接开口");
            }
            if (phase === "recording") {
              question.dataset.phase = "recording";
              question.classList.add("is-recording");
              action("recording", "菲菲在听…", ICON.mic);
              status("现在说吧！");
            }
            if (phase === "processing") {
              question.classList.remove("is-recording");
              question.dataset.phase = "processing";
              action("opening", "收好声音…", ICON.mic);
              status("听完啦！");
            }
          },
          onLevel: function (levelValue) {
            if (alive(token)) question.querySelector(".sound-meter").style.setProperty("--volume", levelValue.toFixed(3));
          }
        });
        var thisCapture = capture;
        thisCapture.result.then(function (result) {
          if (capture === thisCapture && !result.assessmentPending) capture = null;
          if (!alive(token)) return;
          question.classList.remove("is-recording");
          busy(false);
          if (result.cancelled) {
            if (q.practiced) celebrate(q.source, q.assessment, true);
            else if (q.storySeen) showStoryEnding(true);
            else readyToSpeak();
            return;
          }
          if (result.blob && result.blob.size) recordingUrl = URL.createObjectURL(result.blob);
          var assessment = Logic.assessWord(word.en, result);
          if (assessment.stars > 0) Store.saveAttempt(word.en, "microphone", assessment);
          showAssessment(assessment);
        }).catch(function () {
          if (capture === thisCapture) capture = null;
          if (!alive(token)) return;
          question.classList.remove("is-recording");
          busy(false);
          if (q.practiced) { celebrate(q.source, q.assessment, true); return; }
          if (q.storySeen) { showStoryEnding(true); return; }
          recover("blocked");
        });
        if (thisCapture.assessment) thisCapture.assessment.then(function (result) {
          if (capture !== thisCapture) return;
          capture = null;
          if (!result || gameVersion !== version || !q.assessment) return;
          var assessment = Logic.assessWord(word.en, result);
          if (assessment.stars <= q.assessment.stars) return;
          q.assessment = assessment;
          Store.upgradeStars(word.en, assessment.stars);
          if (alive(token) && !rewardDisplay.hidden) rewardDisplay.innerHTML = assessmentCard(assessment);
          if (state.idx < count) saveCheckpoint();
        });
        thisCapture.start();
      }
      function openCurtain() {
        if (!alive(token) || question.dataset.phase !== "peek") return;
        Audio.unlock();
        question.classList.add("has-peeked");
        var curtainButton = question.querySelector(".js-curtain");
        if (curtainButton) curtainButton.hidden = true;
        exposeWord();
        return demonstrate(false);
      }
      question._visit = function () {
        if (story) {
          status(story.title, story.opening);
          action("reveal", story.action, Scene.mark(story.style.icon), storyStage.act);
          toolButtons("story");
          Audio.guide(story.openingKey, story.opening);
        } else if (tableWait === "choose") {
          status("想喝哪一杯？", "点清水或果汁");
          on(".js-order-cup", function (event) {
            if (!alive(token)) return;
            state.order = event.currentTarget.dataset.order;
            state.questions[0].word = level.orders[state.order];
            saveCheckpoint();
            showQuestion();
            visitQuestion();
          });
          cue("table-choose");
        } else if (tableWait === "pass") {
          status("现在轮到菲菲啦！", "把杯子递给她，再说一遍");
          on(".js-pass-cup", function () {
            if (!alive(token)) return;
            state.handed = true;
            showQuestion();
            visitQuestion();
          });
          cue("table-pass");
        } else if (peek) {
          action("reveal", "打开小帘子", Scene.mark("peek"), openCurtain);
          on(".js-curtain", openCurtain);
          cue("open-curtain");
        } else demonstrate(level.slow);
      };
      current.pause = function () {
        clearRecordingPlayback();
        if (!question.classList.contains("is-listening")) return;
        demoVersion += 1;
        question.classList.remove("is-listening");
        busy(false);
        if (q.practiced) celebrate(q.source, q.assessment, true);
        else if (q.storySeen) showStoryEnding(true);
        else if (previousOutcome) recover(previousOutcome, true);
        else listenReady();
      };
      current.companion = async function () {
        if (!alive(token)) return;
        if (storyWaiting) { storyStage.act(); return; }
        if (tableWait) {
          cue(tableWait === "choose" ? "table-choose" : "table-pass");
          return;
        }
        if (question.dataset.phase === "peek") await openCurtain();
        if (alive(token) && !state.busy) showCompanion();
      };
      current.hint = tableWait === "choose" ? "请孩子自己选一杯，再一起听英语怎么点单。" :
        tableWait === "pass" ? "请孩子点一点杯子，再跟着菲菲说「给你」。" : word.hint;
      window.scrollTo({ top: 0, behavior: "instant" });
      focusHeading();
    }
    function visitQuestion() {
      var question = root.querySelector("#question");
      if (question && question._visit) question._visit();
    }
    function finish() {
      Audio.cancelSpeech();
      clearRecording();
      questionVersion += 1;
      current.pause = current.companion = null;
      current.hint = null;
      Store.finishLevel(level.id, state.order);
      Audio.sfx.win();
      var next = Logic.nextInWorld(levelIndex);
      var allDone = next < 0;
      if (!allDone) Store.saveJourney(DATA.LEVELS[next].id, []);
      root.querySelector(".practice-progress").innerHTML = '<div class="completed-progress">' + Scene.mark("stamp") + ' 小冒险完成！</div>';
      root.querySelector("#question").className = "";
      delete root.querySelector("#question").dataset.phase;
      root.querySelector("#question").innerHTML =
        '<section class="finish-card postcard-finish"><div class="postcard-stand">' + postcard(level, world, state.questions) + '</div>' +
        '<div class="finish-copy"><img class="postcard-fox" src="' + DATA.MASCOTS.cheer + '" alt="">' +
        '<h1>' + (allDone ? "岛屿贴纸到手啦！" : "小冒险完成啦！") + '</h1><p>明信片已放进贴纸册，点小图可以再听。</p>' +
        '<div class="finish-actions">' +
        button(allDone ? "看我的贴纸" : "再玩一关", "button-primary js-finish-next", allDone ? Scene.mark("book") : ICON.play) +
        button("休息一下", "button-secondary js-rest", Scene.mark("map")) + '</div>' +
        button("再玩这一关", "stage-tool js-again", ICON.replay) + '</div></section>';
      on(".js-finish-next", function () {
        if (allDone) renderStickers(true);
        else renderGame(next);
      });
      on(".js-rest", function () { showMap(world.id); });
      on(".js-again", function () { renderGame(levelIndex, true); });
      bindWordAudio();
      window.scrollTo({ top: 0, behavior: "instant" });
      focusHeading();
      cue(allDone ? "sticker-done" : "postcard-done");
    }
    if (state.idx >= state.questions.length) finish();
    else { showQuestion(); visitQuestion(); }
  }

  function bindWordAudio() {
    var buttons = root.querySelectorAll(".js-hear-word"), voice = 0;
    buttons.forEach(function (btn) {
      btn.addEventListener("click", async function () {
        var ticket = ++voice;
        Audio.unlock();
        buttons.forEach(function (b) { b.classList.toggle("is-playing", b === btn); });
        var contextual = btn.closest(".story-postcard") ? DATA.PRACTICE_ITEMS : DATA.PHRASES;
        var item = contextual.find(function (entry) { return entry.en === btn.dataset.word; });
        var contextPlayed = !item || await introduce(item);
        if (ticket !== voice || !btn.isConnected) return;
        var ok = contextPlayed && await Audio.speak(btn.dataset.word);
        if (ticket !== voice || !btn.isConnected) return;
        btn.classList.remove("is-playing");
        var live = root.querySelector(".word-audio-status");
        if (live) live.textContent = ok ? "" : "这次声音没播出来，点一下再试试。";
      });
    });
  }

  function stickerSection(title, words, className) {
    return '<section class="word-collection ' + className + '" aria-label="' + title + '"><h2>' + title + '</h2>' +
      '<div class="word-collection-grid">' + words.map(function (word) {
        return '<button class="album-word js-hear-word" data-word="' + esc(word.en) + '" aria-label="听' + esc(word.cn) + '">' +
          '<span class="album-illustration">' + image(word) + '</span><span>' + esc(word.cn) + '</span>' + ICON.sound + '</button>';
      }).join("") + '</div></section>';
  }

  function postcardTile(level) {
    var world = DATA.WORLDS.find(function (item) { return item.id === level.worldId; });
    var words = Logic.levelWords(level, Store.get().completed[level.id]);
    return '<button class="postcard-tile js-postcard" type="button" data-id="' + level.id + '" aria-label="打开' + level.title + '明信片" ' + themeStyle(world) + '>' +
      '<span class="postcard-thumb">' + Scene.backdrop(world.id) + image(words[0], "postcard-main") +
      image(words[1], "postcard-second") + '<i aria-hidden="true">' + Scene.mark(level.mode) + '</i></span>' +
      '<span class="postcard-tile-name">' + level.title + '</span></button>';
  }
  function readPostcard(level) {
    begin("postcard");
    var world = DATA.WORLDS.find(function (item) { return item.id === level.worldId; });
    root.innerHTML = header("stickers") + '<main class="page postcard-page"><h1 tabindex="-1">打开故事明信片</h1><p>点一张小图，再听一次。</p>' +
      postcard(level, world) + button("回贴纸册", "button-primary js-close-postcard", Scene.mark("book")) + '</main>' + footer();
    bindHeader();
    bindWordAudio();
    on(".js-close-postcard", function () { renderStickers(false, "postcardHeading"); });
    focusHeading();
  }
  function renderStickers(openIslandAlbum, focusId) {
    begin("stickers");
    var practiced = new Set(Store.get().practiced);
    var items = DATA.PRACTICE_ITEMS.filter(function (item) { return practiced.has(item.en); });
    var words = items.filter(function (item) { return !item.phrase; });
    var phrases = items.filter(function (item) { return item.phrase; });
    var completed = Object.keys(Store.get().completed).reverse();
    var levels = new Map(DATA.LEVELS.map(function (level) { return [level.id, level]; }));
    var cards = completed.filter(Store.isLevelDone).map(function (id) { return levels.get(id); }).filter(Boolean);
    var visibleCards = 6;
    var islands = DATA.WORLDS.map(function (world) {
      var progress = Logic.worldProgress(world.id);
      return { world: world, progress: progress, earned: progress.done === progress.total };
    });
    root.innerHTML = header("stickers") + '<main class="page sticker-page"><div class="collection-heading">' +
      '<h1>我的声音贴纸</h1><p>翻一翻明信片，也可以点图复听。</p></div>' +
      (cards.length ? '<section class="postcard-shelf" aria-labelledby="postcardHeading"><h2 id="postcardHeading" tabindex="-1">' +
        Scene.mark("post") + ' 故事明信片</h2><div class="postcard-grid">' + cards.slice(0, visibleCards).map(postcardTile).join("") + '</div>' +
        (cards.length > visibleCards ? button("看更多明信片", "button-secondary js-more-postcards", ICON.arrow) : "") + '</section>' : "") +
      (words.length ? stickerSection("单词贴纸", words, "first") : '') +
      (phrases.length ? stickerSection("短语贴纸", phrases, "phrase-stickers") : '') +
      (items.length || cards.length ? '<p class="word-audio-status" role="status"></p>' :
        '<div class="empty-sticker"><img src="' + DATA.MASCOTS.wave + '" alt=""><div><p>去认识一位朋友，就能带回一张贴纸。</p>' +
        button("去找朋友", "button-primary js-explore", Scene.mark("map")) + '</div></div>') +
      '<details class="island-album"' + (openIslandAlbum === true ? " open" : "") + '><summary>岛屿大贴纸 · ' + islands.filter(function (island) {
        return island.earned;
      }).length + ' 枚</summary><div class="sticker-grid">' +
      islands.map(function (island) {
        var world = island.world, progress = island.progress;
        return '<button class="collection-sticker js-world ' + (island.earned ? "earned" : "") + '" data-world="' + world.id + '" ' + themeStyle(world) +
          '><div class="sticker-disc">' + Scene.backdrop(world.id) + image(worldWord(world)) +
          (island.earned ? '<span class="earned-star">' + ICON.star + '</span>' : "") + '</div><h2>' + world.cn +
          '</h2><p>' + (island.earned ? "已收集！" : progress.done + " / " + progress.total + " 个任务") + '</p></button>';
      }).join("") + '</div></details></main>' + footer();
    bindHeader();
    on(".js-world", function (event) { renderLevels(event.currentTarget.dataset.world); });
    var shelf = root.querySelector(".postcard-grid");
    if (shelf) {
      shelf.addEventListener("click", function (event) {
        var tile = event.target.closest(".js-postcard");
        if (tile) readPostcard(levels.get(tile.dataset.id));
      });
      on(".js-more-postcards", function (event) {
        var btn = event.currentTarget;
        shelf.insertAdjacentHTML("beforeend", cards.slice(visibleCards, visibleCards + 6).map(postcardTile).join(""));
        var firstNew = shelf.children[visibleCards];
        visibleCards += 6;
        btn.hidden = visibleCards >= cards.length;
        firstNew.focus();
      });
    }
    bindWordAudio();
    focusHeading();
    if (focusId) jumpToChapter(focusId);
    if (openIslandAlbum === true) {
      var islands = root.querySelector(".island-album > summary");
      islands.focus({ preventScroll: true });
      islands.scrollIntoView({ block: "start" });
    }
  }

  function showParent() {
    if (root.querySelector("dialog")) return;
    Audio.cancelSpeech();
    if (capture) { capture.cancel(); capture = null; }
    if (current.pause) current.pause();
    else if (playback) playback.pause();
    var dialog = document.createElement("dialog");
    dialog.className = "parent-dialog";
    var stats = Store.get();
    dialog.setAttribute("aria-labelledby", "parentHeading");
    dialog.innerHTML = '<div class="dialog-header"><div><h2 id="parentHeading">家长陪伴</h2></div>' +
      '<button class="dialog-close" aria-label="关闭家长陪伴">' + ICON.close + '</button></div>' +
      (current.hint ? '<div class="parent-in-practice"><p><b>本词发音提示：</b>' + esc(current.hint) + '</p>' +
        button("家长陪着说", "stage-tool js-dialog-companion", ICON.parent) + '</div>' : '') +
      '<p class="parent-intro">适合 4–5 岁。每关听说 3 个单词或短语；每天玩几个小关，按孩子的节奏来。</p>' +
      '<div class="parent-stats"><div><b>' + stats.attempts + '</b><span>有声录音尝试</span></div><div><b>' + stats.parentAttempts +
      '</b><span>家长陪练确认</span></div><div><b>' + Store.practicedCount() + '</b><span>练过的词和短语</span></div></div>' +
      '<div class="parent-guide"><p><span>01</span><b>先认识，再跟读</b> 菲菲先用中文介绍，再示范英文。点小乌龟可以听慢速示范。</p>' +
      '<p><span>02</span><b>说完自动停止</b> 请允许使用麦克风。孩子读完后停顿一下，会自动结束录音。</p>' +
      '<p><span>03</span><b>星星鼓励开口</b> 听清给 3 星，听起来接近给 2 星，开口尝试给 1 星。星星只作游戏反馈；即使没听到声音，也可以继续学习。</p></div>' +
      '<div class="parent-setting"><div><b>轻轻的提示音</b><p>调整奖励音效，英语示范一直可以播放。</p></div>' +
      '<label class="switch"><input type="checkbox" id="effects" ' + (stats.sound ? "checked" : "") + ' aria-label="提示音开关"><span></span></label></div>' +
      '<div class="parent-setting"><div><b>读词星星 <span class="optional-label">默认开启</span></b><p>' +
      (Audio.supportsRecognition() ? "识别结果仅用于星星反馈。关掉后仍会奖励开口尝试。" : "当前设备不支持识别，仍可录音和收集开口星星。") +
      '</p></div><label class="switch"><input type="checkbox" id="recognition" ' + (stats.recognition ? "checked" : "") +
      (Audio.supportsRecognition() ? "" : " disabled") + ' aria-label="读词星星开关"><span></span></label></div>' +
      '<p class="privacy-note">录音临时用于回放，继续下一题或离开练习后清除。跟读检查可能使用' + (Audio.isNative ? "Apple" : "浏览器") +
      '的联网语音服务。练习进度和最佳星数保存在本机，识别文字不保存。家长陪练单独记录。</p>' +
      '<div class="reset-area"><button class="text-button js-reset-progress">重新开始口语进度</button></div>';
    root.appendChild(dialog);
    dialog.querySelector(".dialog-close").addEventListener("click", function () { dialog.close(); });
    var companionAction = dialog.querySelector(".js-dialog-companion");
    if (companionAction) companionAction.addEventListener("click", function () {
      dialog.close();
      if (current.companion) current.companion();
    });
    dialog.querySelector("#effects").addEventListener("change", function (event) {
      Store.setSound(event.target.checked); Audio.setMuted(!event.target.checked);
    });
    dialog.querySelector("#recognition").addEventListener("change", function (event) { Store.setRecognition(event.target.checked); });
    dialog.querySelector(".js-reset-progress").addEventListener("click", function () {
      dialog.querySelector(".reset-area").innerHTML = '<p>会清除本机的口语进度和贴纸，确定重新开始吗？</p>' +
        '<button class="reset-confirm">确认重新开始</button><button class="reset-cancel">保留进度</button>';
      dialog.querySelector(".reset-confirm").addEventListener("click", function () {
        Store.reset(); Audio.setMuted(false); dialog.close(); renderHome();
      });
      dialog.querySelector(".reset-cancel").addEventListener("click", function () { dialog.close(); });
    });
    dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("close", function () { dialog.remove(); });
    dialog.showModal();
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      Audio.cancelSpeech();
      if (capture && !Audio.isNative) { capture.cancel(); capture = null; }
      if (current.pause) current.pause();
      else if (playback) playback.pause();
    }
  });
  window.addEventListener("pagehide", cleanup);
  Audio.setMuted(!Store.isSoundOn());
  renderHome();
})();
