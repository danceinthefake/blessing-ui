import assert from "node:assert/strict";

// A locator would follow a moving button. A reader's second tap lands in the same place.
export async function checkReadingMark(page, button, status) {
  await button.evaluate(async (el) => {
    await document.fonts.ready;
    el.scrollIntoView({ block: "center", behavior: "instant" });
  });
  const unread = await status.innerText();
  const start = await layout(button);
  const { x, y, width, height } = await button.boundingBox();
  const tap = () => page.touchscreen.tap(x + width * 0.85, y + height / 2);
  await tap();
  assert.notEqual(await status.innerText(), unread);
  assert.deepEqual(await layout(button), start, "Keep Undo in place");
  await tap();
  assert.equal(await status.innerText(), unread);
}

// Measure the layout independently of the button's transient pressed transform.
function layout(button) {
  return button.evaluate((el) => [el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight]);
}
