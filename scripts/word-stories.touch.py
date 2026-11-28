"""Touch regression for the offline games. Run after ios/scripts/prepare-game.py."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def run(browser, bundle, mode, screenshots):
    size = {"forest": (1088, 696), "race": (744, 1080), "count": (390, 780), "color": (780, 390)}[mode]
    seed = {"completed": {"school-speak-1": True}}
    if mode != "forest":
        seed["journey"] = {
            "levelId": {"race": "toycity-speak-1", "count": "numbers-speak-7", "color": "colors-speak-1"}[mode],
            "steps": [],
        }
    context = browser.new_context(viewport=dict(zip(("width", "height"), size)), is_mobile=True,
                                  has_touch=True, device_scale_factor=1)
    page = context.new_page()
    errors, external = [], []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: external.append(r.url) if r.url.startswith("http") else None)
    page.add_init_script("""
        window.SoundIslandNative = {
          savedProgress: localStorage.getItem("test-progress") || SEED,
          post(event) {
            if (event.command === "saveProgress") localStorage.setItem("test-progress", event.value);
            if (event.command === "startCapture") window.attempt = event;
          }
        };
        window.heard = [];
        document.addEventListener("ended", event => {
          if (event.target.tagName === "AUDIO" && event.target.src.includes("/audio/"))
            window.heard.push(new URL(event.target.src).pathname.split("/audio/")[1]);
        }, true);
    """.replace("SEED", json.dumps(json.dumps(seed))))
    page.goto((bundle / "index.html").as_uri(), wait_until="networkidle")
    main = page.locator(".js-primary")
    set_piece = page.locator(".story-set")
    listen = page.locator(".js-story-listen-through")
    if mode == "forest":
        page.get_by_role("button", name="来玩单词小故事", exact=False).tap()
    else:
        expect(page.locator(".js-start")).to_have_text("接着玩")
        page.locator(".js-start").tap()
    word = {"forest": "cat", "race": "race-car", "count": "three", "color": "red"}[mode]
    expect(set_piece).to_have_attribute("data-story-key", word)
    assert page.evaluate("innerWidth === document.documentElement.scrollWidth")
    expect(main).to_be_in_viewport(ratio=1)
    expect(page.locator(".practice-english")).to_be_hidden()
    phase = page.locator("#question")
    initial_y = main.bounding_box()["y"]

    if screenshots:
        page.screenshot(path=screenshots / f"word-story-{mode}-opening.png")
    if mode == "forest":
        wrong = page.get_by_role("button", name="选小狗", exact=True)
        right = page.get_by_role("button", name="选小猫", exact=True)
        expect(wrong).to_be_in_viewport(ratio=1)
        wrong.tap()
        expect(right).to_have_class("story-card js-story-choice story-hint")
        expect(phase).to_have_attribute("data-phase", "story")
        page.wait_for_function("() => heard.includes('guide/story-in-cat.mp3')", timeout=10000)
        right.tap()
    elif mode == "count":
        ducks = page.locator(".js-story-count")
        expect(ducks).to_have_count(3)
        ducks.nth(1).tap()
        ducks.nth(1).tap()
        expect(page.locator('.js-story-count[aria-pressed=true]')).to_have_count(1)
        ducks.nth(0).tap()
        expect(phase).to_have_attribute("data-phase", "story")
        ducks.nth(2).tap()
        expect(page.locator('.js-story-count[aria-pressed=true]')).to_have_count(3)
    elif mode == "race":
        page.locator(".js-story-act").tap()
    else:
        main.tap()
    expect(main).to_have_text("点我说一说", timeout=15000)
    assert abs(main.bounding_box()["y"] - initial_y) < 12, "The main control moved"
    page.wait_for_function("""word => heard.slice(-3).join(',') ===
        [`guide/word-${word}.mp3`, `normal/${word}.mp3`, 'guide/story-follow.mp3'].join(',')""", arg=word)

    if mode == "forest":
        main.tap()
        expect(main).to_have_text("正在打开麦克风…")
        page.evaluate("""soundIslandCaptureEvent({id:attempt.id, kind:'state', phase:'recording'})""")
        expect(main).to_have_text("菲菲在听…")
        page.evaluate("""soundIslandCaptureEvent({id:attempt.id, kind:'result',
            audio:'AQID', heardVoice:true, assessmentPending:true})""")
        expect(page.get_by_role("img", name="1 颗星")).to_be_visible()
        expect(page.locator(".js-playback")).to_be_visible()
        assert page.evaluate("GameStore.get().journey.steps") == [1]
        expect(main).to_have_text("下一个小故事")
        page.evaluate("""soundIslandCaptureEvent({id:attempt.id, kind:'assessment',
            heardVoice:true, recognitionStatus:'recognized', transcript:'cat'})""")
        expect(page.get_by_role("img", name="3 颗星")).to_be_visible()
        assert page.evaluate("GameStore.get().journey.steps") == [3]
        page.wait_for_function("() => heard.includes('guide/story-out-cat.mp3')", timeout=12000)
    elif mode == "race":
        page.locator(".js-slow").tap()
        expect(main).to_have_text("点我说一说", timeout=15000)
        assert "slow/race-car.mp3" in page.evaluate("heard")
        listen.tap()
        assert page.evaluate("typeof attempt === 'undefined'")
    elif mode == "color":
        main.tap()
        page.evaluate("soundIslandCaptureEvent({id:attempt.id, kind:'error', name:'NotAllowedError'})")
        expect(main).to_have_text("看故事结局")
        expect(page.locator(".js-companion")).to_be_visible()
        main.tap()
    else:
        main.tap()
        page.evaluate("soundIslandCaptureEvent({id:attempt.id, kind:'result', heardVoice:false})")
        expect(main).to_have_text("看故事结局")
        main.tap()

    expect(page.locator(".story-ended")).to_be_visible()
    expect(page.locator(".js-story-ending-audio")).to_be_in_viewport(ratio=1)
    if mode != "forest":
        expect(page.locator(".assessment-stars")).to_have_count(0)
        assert page.evaluate("GameStore.get().journey.steps") == [0]
        assert page.evaluate("GameStore.practicedCount()") == 0
    if screenshots:
        page.screenshot(path=screenshots / f"word-story-{mode}-ending.png")
    if mode == "forest":
        page.reload(wait_until="load")
        expect(page.locator(".js-start")).to_have_text("接着玩")
        page.locator(".js-start").tap()
        expect(set_piece).to_have_attribute("data-story-key", "dog")
        assert page.evaluate("GameStore.isLevelDone('school-speak-1')")
    else:
        main.tap()
        expect(phase).to_have_attribute("data-phase", "story")
    assert not errors and not external, (errors, external)
    context.close()
    print(f"{mode}: touch, narration, ending and save passed at {size[0]}×{size[1]}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("bundle", type=Path)
    parser.add_argument("mode", choices=["forest", "race", "count", "color"])
    parser.add_argument("--screenshots", type=Path)
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.webkit.launch()
        run(browser, args.bundle.resolve(), args.mode, args.screenshots)
        browser.close()
