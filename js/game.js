/* Word recognition gives encouragement; only the attempt affects progress. */
(function () {
  "use strict";
  var DATA = window.GAME_DATA;
  var DIGITS = ["zero", "one", "two", "three", "four", "five"];
  var ALTERNATIVES = { mom: ["mom", "mum"], one: ["one", "won"], two: ["two", "to", "too"], four: ["four", "for"] };
  function normalize(text) {
    return String(text || "").toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\bi(?:'m|\s+am)\b/g, "im")
      .replace(/\byou(?:'re|\s+are)\b/g, "youre")
      .replace(/\bthat(?:'s|\s+is)\b/g, "thats")
      .replace(/\blet(?:'s|\s+us)\b/g, "lets")
      .replace(/\bit(?:'s|\s+is)\b/g, "its")
      .replace(/\bhere(?:'s|\s+is)\b/g, "heres")
      .replace(/\bi(?:'ll|\s+will)\b/g, "ill")
      .replace(/\b(?:can't|cannot|can\s+not)\b/g, "cant")
      .replace(/\bdo(?:n't|\s+not)\b/g, "dont")
      .replace(/\b[0-5]\b/g, function (digit) { return DIGITS[Number(digit)]; })
      .replace(/[^a-z\s]/g, " ").replace(/\bgrand\s+ma\b/g, "grandma")
      .replace(/\b(a|an|the)\b/g, "").replace(/\s+/g, " ").trim();
  }
  function matchWord(text, word) {
    var normalized = normalize(text);
    if (word.includes(" ")) {
      var compact = normalized.replace(/ /g, "");
      var target = normalize(word).replace(/ /g, "");
      return target.length > 0 && compact.length > 0 && compact.split(target).every(function (segment) { return segment === ""; });
    }
    var variants = ALTERNATIVES[word] || [word];
    return Boolean(normalized) && normalized.split(" ").every(function (token) { return variants.indexOf(token) !== -1; });
  }
  function distance(a, b) {
    var row = Array.from({ length: b.length + 1 }, function (_, i) { return i; });
    for (var i = 1; i <= a.length; i++) {
      var previous = row[0];
      row[0] = i;
      for (var j = 1; j <= b.length; j++) {
        var old = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
        previous = old;
      }
    }
    return row[b.length];
  }
  function soundForm(word) {
    return word.replace(/^(kn|wr)/, function (pair) { return pair[1]; })
      .replace(/ph/g, "f").replace(/ck/g, "k").replace(/qu/g, "kw")
      .replace(/c(?=[eiy])/g, "s").replace(/c/g, "k")
      .replace(/(.)\1+/g, "$1").replace(/([^aeiou])e$/, "$1");
  }
  function closeWord(text, word) {
    if (word.includes(" ")) {
      var heardPhrase = soundForm(normalize(text).replace(/ /g, ""));
      var targetPhrase = soundForm(normalize(word).replace(/ /g, ""));
      return heardPhrase === targetPhrase ||
        heardPhrase[0] === targetPhrase[0] &&
        heardPhrase.replace(/[^aeiouy]/g, "") === targetPhrase.replace(/[^aeiouy]/g, "") &&
        distance(heardPhrase, targetPhrase) === 1;
    }
    var tokens = normalize(text).split(" ");
    if (!tokens[0] || !tokens.every(function (token) { return token === tokens[0]; })) return false;
    var heard = soundForm(tokens[0]);
    return (ALTERNATIVES[word] || [word]).some(function (variant) {
      var target = soundForm(variant);
      if (heard === target) return true;
      // A small consonant difference is common in early speech. Keep vowels
      // and the start of the word as anchors rather than grading spelling.
      return Math.min(heard.length, target.length) >= 2 && Math.max(heard.length, target.length) >= 3 &&
        heard[0] === target[0] &&
        heard.replace(/[^aeiouy]/g, "") === target.replace(/[^aeiouy]/g, "") &&
        distance(heard, target) === 1;
    });
  }
  function levelsInWorld(id) {
    return DATA.LEVELS.filter(function (level) { return level.worldId === id; });
  }
  function levelWords(level, order) {
    return level.orders && Object.prototype.hasOwnProperty.call(level.orders, order) ?
      [level.orders[order]].concat(level.words.slice(1)) : level.words;
  }
  window.GameLogic = {
    levelWords: levelWords,
    buildQuestions: function (level, order) {
      return levelWords(level, order).map(function (word) { return { word: word, mode: level.mode, practiced: false }; });
    },
    nextLevel: function (worldId) {
      var store = window.GameStore, journey = store.get().journey;
      var levels = DATA.LEVELS;
      if (journey) {
        var saved = levels.findIndex(function (level) {
          return level.id === journey.levelId && (!worldId || level.worldId === worldId);
        });
        if (saved >= 0) return saved;
      }
      if ((!worldId || worldId === DATA.TABLE_STORY.worldId) && !store.isLevelDone(DATA.TABLE_STORY.id)) {
        return levels.indexOf(DATA.TABLE_STORY);
      }
      if ((!worldId || worldId === "animals") &&
          !levels.some(function (level) { return level.worldId === "animals" && store.isLevelDone(level.id); })) {
        return levels.findIndex(function (level) { return level.worldId === "animals" && level.mode === "peek"; });
      }
      return levels.findIndex(function (level) {
        return (!worldId || level.worldId === worldId) && !store.isLevelDone(level.id);
      });
    },
    nextInWorld: function (levelIndex) {
      var levels = DATA.LEVELS, world = levels[levelIndex].worldId;
      var next = levels.findIndex(function (level, i) {
        return i > levelIndex && level.worldId === world && !window.GameStore.isLevelDone(level.id);
      });
      return next >= 0 ? next : levels.findIndex(function (level) {
        return level.worldId === world && !window.GameStore.isLevelDone(level.id);
      });
    },
    levelsInWorld: levelsInWorld,
    worldProgress: function (id) {
      var levels = levelsInWorld(id);
      return { total: levels.length, done: levels.filter(function (level) {
        return window.GameStore.isLevelDone(level.id);
      }).length };
    },
    matchWord: matchWord,
    assessWord: function (word, result) {
      result = result || {};
      var heard = String(result.transcript || "").trim().slice(0, 96);
      if (result.cancelled) return { stars: 0 };
      if (result.recognitionStatus === "recognized" && normalize(heard)) {
        var exact = matchWord(heard, word);
        var lowerConfidence = result.confidence > 0 && result.confidence < 0.4;
        if (exact && !lowerConfidence && !result.provisional) return { stars: 3 };
        var alternatives = Array.isArray(result.alternatives) ? result.alternatives.slice(0, 2) : [];
        if (exact || closeWord(heard, word) || alternatives.some(function (text) {
          return matchWord(String(text).slice(0, 96), word);
        })) return { stars: 2 };
        return { stars: 1 };
      }
      return { stars: result.heardVoice ? 1 : 0 };
    }
  };
})();
