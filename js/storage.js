(function () {
  "use strict";
  var KEY = "wordplanet.speak.v2";
  var ipad = window.SoundIslandNative;
  var cache;
  function defaults() {
    return { completed: {}, practiced: [], attempts: 0, parentAttempts: 0, sound: true, recognition: true, assessmentVersion: 1, scores: {}, stars: {}, journey: null };
  }
  function load() {
    if (cache) return cache;
    cache = defaults();
    try {
      var data = JSON.parse((ipad ? ipad.savedProgress : localStorage.getItem(KEY)) || "null");
      if (data && typeof data === "object") {
        cache.completed = data.completed && typeof data.completed === "object" && !Array.isArray(data.completed) ? data.completed : {};
        cache.practiced = Array.isArray(data.practiced) ? data.practiced.filter(function (s) { return typeof s === "string"; }) : [];
        cache.attempts = Number.isFinite(data.attempts) ? Math.max(0, data.attempts) : 0;
        cache.parentAttempts = Number.isFinite(data.parentAttempts) ? Math.max(0, data.parentAttempts) : 0;
        var level = data.journey && window.GAME_DATA.LEVELS.find(function (item) { return item.id === data.journey.levelId; });
        if (level && Array.isArray(data.journey.steps) && data.journey.steps.length <= level.words.length) {
          cache.journey = {
            levelId: data.journey.levelId,
            steps: data.journey.steps.map(function (value) {
              return [-1, 0, 1, 2, 3].includes(value) ? value : 0;
            })
          };
          if (level.orders && ["water", "juice"].includes(data.journey.order)) cache.journey.order = data.journey.order;
        }
        cache.sound = data.sound !== false;
        // Existing saves had recognition disabled before scoring existed.
        cache.recognition = data.assessmentVersion === 1 ? data.recognition !== false : true;
        if (data.scores && typeof data.scores === "object" && !Array.isArray(data.scores)) {
          Object.keys(data.scores).forEach(function (word) {
            if (Number.isFinite(data.scores[word]) && data.scores[word] >= 0 && data.scores[word] <= 100) cache.scores[word] = data.scores[word];
          });
        }
        if (data.stars && typeof data.stars === "object") {
          Object.keys(data.stars).forEach(function (word) {
            var count = data.stars[word];
            if (Number.isInteger(count) && count >= 1 && count <= 3) cache.stars[word] = count;
          });
        }
      } else if (!ipad) {
        // Keep the old save intact; only inherit the effects preference.
        var old = JSON.parse(localStorage.getItem("wordplanet.save.v1") || "null");
        if (old) cache.sound = old.sound !== false;
      }
    } catch (_) { /* Storage is optional. */ }
    return cache;
  }
  function persist() {
    try {
      var value = JSON.stringify(load());
      if (ipad) ipad.post({ command: "saveProgress", value: value });
      else localStorage.setItem(KEY, value);
    } catch (_) { /* Storage is optional. */ }
  }
  window.GameStore = {
    get: load,
    isLevelDone: function (id) { return Boolean(load().completed[id]); },
    completedCount: function () { return Object.keys(load().completed).length; },
    practicedCount: function () { return load().practiced.length; },
    saveAttempt: function (word, source, assessment) {
      var data = load();
      if (source === "parent" || (assessment && assessment.stars > 0)) {
        if (data.practiced.indexOf(word) === -1) data.practiced.push(word);
      }
      if (source === "parent") data.parentAttempts += 1;
      else data.attempts += 1;
      if (assessment && assessment.stars > 0) data.stars[word] = Math.max(data.stars[word] || 0, assessment.stars);
      persist();
    },
    upgradeStars: function (word, stars) {
      var data = load();
      if (data.stars[word] > 0 && stars > data.stars[word]) {
        data.stars[word] = stars;
        persist();
      }
    },
    saveJourney: function (id, steps, order) {
      var data = load();
      data.journey = { levelId: id, steps: steps };
      if (order) data.journey.order = order;
      if (steps.length === window.GAME_DATA.QUESTIONS_PER_LEVEL) data.completed[id] = order || true;
      persist();
    },
    finishLevel: function (id, order) {
      var data = load();
      data.completed[id] = order || true;
      if (data.journey && data.journey.levelId === id) data.journey = null;
      persist();
    },
    isSoundOn: function () { return load().sound; },
    setSound: function (value) { load().sound = Boolean(value); persist(); },
    setRecognition: function (value) { load().recognition = Boolean(value); load().assessmentVersion = 1; persist(); },
    reset: function () { cache = defaults(); persist(); }
  };
})();
