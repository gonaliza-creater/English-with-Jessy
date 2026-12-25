const assert = require('node:assert/strict');

module.exports = async function checkRepeat(page) {
  const listen = page.locator('#list article').first().getByRole('button', {name: '듣기'});
  const status = page.locator('#status');
  await page.locator('#navPersonal').click();
  const options = page.locator('#playbackOptions');
  if (!(await options.evaluate(element => element.open))) await options.locator('summary').click();
  await page.locator('#order').selectOption('both');
  await page.locator('#gap').fill('0');
  await page.locator('#loop').check();
  const captured = await page.evaluate(() => {
    const saved = {personal: localStorage.getItem('jessy'), study: JSON.parse(localStorage.getItem('jessy-study-v1'))};
    window.testCalls = [];
    window.testErrors = ['interrupted', 'canceled'];
    window.speechSynthesis.speak = utterance => {
      testCalls.push([utterance.text, utterance.lang]);
      const error = testErrors.shift();
      setTimeout(() => error ? utterance.onerror?.({error}) : utterance.onend?.(), 20);
    };
    return saved;
  });
  await listen.click();
  await page.setViewportSize({width: 844, height: 390});
  await page.waitForFunction(() => testCalls.length >= 6, null, {timeout: 6000});
  await page.locator('#stop').click();
  const calls = await page.evaluate(() => testCalls.slice(0, 6));
  assert.deepEqual(calls.map(row => row[1]), ['ko-KR','ko-KR','ko-KR','en-US','ko-KR','en-US']);
  assert.deepEqual(calls[0], calls[1]);
  assert.deepEqual(calls[1], calls[2]);

  // A hidden page can lose its audio route. Wait until visible and keep Stop authoritative.
  for (const resume of [false, true]) {
    await page.evaluate(() => {
      window.testCalls.length = 0;
      window.testErrors = ['interrupted'];
      Object.defineProperty(document, 'hidden', {configurable: true, get: () => true});
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await listen.click();
    await page.waitForFunction(() => document.querySelector('#status').textContent.includes('다시 재생'));
    if (!resume) await page.locator('#stop').click();
    await page.evaluate(() => {
      delete document.hidden;
      document.dispatchEvent(new Event('visibilitychange'));
    });
    if (resume) {
      await page.waitForFunction(() => testCalls.length >= 3);
      await page.locator('#stop').click();
    } else {
      await page.waitForTimeout(650);
      assert.equal(await page.evaluate(() => testCalls.length), 1);
      assert.equal(await status.textContent(), '정지');
    }
  }
  await page.evaluate(() => { window.testCalls.length = 0; window.testErrors = Array(4).fill('audio-busy'); });
  await listen.click();
  await page.waitForFunction(() => document.querySelector('#status').textContent.includes('음성 재생 실패'));
  assert.equal(await page.evaluate(() => testCalls.length), 3);
  const after = await page.evaluate(() => ({
    personal: localStorage.getItem('jessy'), study: JSON.parse(localStorage.getItem('jessy-study-v1'))
  }));
  assert.equal(after.personal, captured.personal);
  for (const [id, item] of Object.entries(captured.study.items)) assert.deepEqual(after.study.items[id], item);
  console.log('PASS: rotation, interrupted repeat, visibility recovery, manual stop, bounded retries and saved records');
};
