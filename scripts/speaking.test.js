import assert from "node:assert/strict";
import test from "node:test";

const saved = new Map([["wordplanet.speak.v2", JSON.stringify({
  completed: { "animals-speak-1": true }, practiced: ["dog"],
  assessmentVersion: 1, recognition: false, scores: { dog: 100 }
})]]);
globalThis.window = {};
Object.defineProperty(globalThis, "localStorage", { value: {
  getItem: (key) => saved.get(key),
  setItem: (key, value) => saved.set(key, value)
} });
await import("../js/expansion.js");
await import("../js/data.js");
await import("../js/game.js");
await import("../js/storage.js");
const { GameLogic: logic, GameStore: store } = window;
const heard = (transcript, other = {}) => ({
  transcript, heardVoice: true, recognitionStatus: "recognized", confidence: 0.8, ...other
});

test("clear words, near pronunciations and alternate candidates give different encouragement", () => {
  assert.equal(logic.assessWord("cat", heard("A cat.")).stars, 3);
  assert.equal(logic.assessWord("three", heard("3")).stars, 3);
  assert.equal(logic.assessWord("cat", heard("ca")).stars, 2);
  assert.equal(logic.assessWord("cat", heard("hat", { alternatives: ["cat"] })).stars, 2);
  assert.equal(logic.assessWord("cat", heard("cat", { provisional: true })).stars, 2);
  assert.equal(logic.assessWord("cat", heard("cat", { confidence: 0.15 })).stars, 2);
  assert.equal(logic.assessWord("cat", heard("dog")).stars, 1);
  assert.equal(logic.assessWord("cat", heard("dog cat")).stars, 1);
  assert.equal(logic.assessWord("race car", heard("Racecar.")).stars, 3);
  assert.equal(logic.assessWord("fire truck", heard("a fire truck")).stars, 3);
  assert.equal(logic.assessWord("police car", heard("police tar")).stars, 2);
  assert.equal(logic.assessWord("police car", heard("car")).stars, 1);
});

test("every recorded attempt earns a star even when speech recognition is unavailable", () => {
  for (const recognitionStatus of ["timeout", "no-result", "unavailable", "disabled", "unsupported"]) {
    assert.equal(logic.assessWord("cat", { heardVoice: true, recognitionStatus }).stars, 1);
    assert.equal(logic.assessWord("cat", { heardVoice: false, recognitionStatus }).stars, 0);
  }
  assert.equal(logic.assessWord("cat", { ...heard("cat"), cancelled: true }).stars, 0);
});

test("phrase scoring accepts contracted and expanded speech without requiring a match", () => {
  assert.equal(logic.assessWord("i'm fine", heard("I'm fine.")).stars, 3);
  assert.equal(logic.assessWord("i'm fine", heard("I am fine.")).stars, 3);
  assert.equal(logic.assessWord("you're welcome", heard("You’re welcome!")).stars, 3);
  assert.equal(logic.assessWord("that's okay", heard("That is okay.")).stars, 3);
  assert.equal(logic.assessWord("let's play", heard("Let us play.")).stars, 3);
  assert.equal(logic.assessWord("can i play", heard("play")).stars, 1);
  assert.equal(logic.assessWord("i can't open it", heard("I cannot open it.")).stars, 3);
  assert.equal(logic.assessWord("don't worry", heard("Do not worry.")).stars, 3);
  assert.equal(logic.assessWord("i'll give it back", heard("I will give it back.")).stars, 3);
});

test("attempts count as practice and retain the best stars without losing old progress", () => {
  assert.equal(store.get().recognition, false);
  assert.equal(store.isLevelDone("animals-speak-1"), true);
  store.saveAttempt("cat", "microphone", logic.assessWord("cat", heard("ca")));
  store.saveAttempt("cat", "microphone", logic.assessWord("cat", { heardVoice: true }));
  store.upgradeStars("cat", 3);
  store.upgradeStars("cat", 2);
  store.upgradeStars("bird", 3);
  store.saveAttempt("fish", "parent");
  const persisted = JSON.parse(saved.get("wordplanet.speak.v2"));
  assert.deepEqual(persisted.practiced, ["dog", "cat", "fish"]);
  assert.deepEqual(persisted.scores, { dog: 100 });
  assert.deepEqual(persisted.stars, { cat: 3 });
  assert.equal(persisted.attempts, 2);
  assert.equal(persisted.parentAttempts, 1);
});

test("a pause retains the last mission and its word outcomes across reloads", async () => {
  const levels = window.GAME_DATA.LEVELS;
  const mission = levels.findIndex((level) => level.id === "farm-speak-3");
  store.saveJourney(levels[mission].id, [2, -1]);
  await import("../js/storage.js?reload");
  const reloaded = window.GameStore;
  assert.equal(logic.nextLevel(), mission);
  assert.equal(logic.nextLevel("farm"), mission);
  assert.equal(logic.nextLevel("toycity"), levels.findIndex((level) => level.worldId === "toycity"));
  assert.deepEqual(reloaded.get().journey.steps, [2, -1]);
  assert.ok(reloaded.isLevelDone("animals-speak-1"));
  reloaded.finishLevel(levels[mission].id);
  assert.equal(reloaded.get().journey, null);
  assert.equal(logic.nextInWorld(mission), mission + 1);
});
