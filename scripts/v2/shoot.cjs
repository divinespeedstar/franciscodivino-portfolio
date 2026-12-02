const { chromium } = require('/Users/franciscodivino/Documents/brasilmar/node_modules/playwright');
const out = process.argv[2]; const jobs = JSON.parse(process.argv[3]);
(async () => {
  const b = await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:true});
  for (const j of jobs) {
    const ctx = await b.newContext({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 2, isMobile: j.w < 600, hasTouch: j.w < 600 });
    const p = await ctx.newPage();
    try {
      await p.goto(j.url, { waitUntil: 'load', timeout: 45000 });
      await p.waitForTimeout(j.wait || 2500);
      await p.screenshot({ path: `${out}/${j.name}.png`, fullPage: !!j.full });
      console.log('ok', j.name, await p.title(), p.url());
    } catch (e) { console.log('ERR', j.name, e.message.split('\n')[0]); }
    await ctx.close();
  }
  await b.close();
})();
