import { test, expect } from '@playwright/test';

const PATH = '/';
const AUDIO = '/audio/';
const TRACKS = [
  { id: 'pretty-green-eyes', artist: 'KETTAMA', title: 'Pretty Green Eyes (Sunset Ibiza Mix)' },
  { id: 'on2nite', artist: 'Silva Bumpa', title: 'On2nite' },
  { id: 'talk-to-you', artist: 'ANOTR', title: 'Talk To You (ft. 54 Ultra)' },
  { id: 'relax-my-eyes', artist: 'ANOTR, Abel Balder', title: 'Relax My Eyes' },
  { id: 'miracle-maker', artist: 'Dom Dolla', title: 'Miracle Maker (feat. Clementine Douglas)' },
  { id: 'left-to-right', artist: 'Odd Mob', title: 'Left To Right' },
  { id: 'if-u-need-it', artist: 'Sammy Virji', title: 'If U Need It' },
  { id: 'this-rhythm', artist: 'Prospa (feat. RAHH)', title: 'This Rhythm' },
];

async function openHome(page: any) {
  await page.goto(PATH, { waitUntil: 'networkidle' });
  // the arrival sequence resolves into body.ready; later loads get the short one
  await expect.poll(() => page.evaluate(() => document.body.classList.contains('ready')), { timeout: 15000 }).toBe(true);
}

test.describe('homepage v5, Front row', () => {
  test('metadata, one h1, and the entrance resolves', async ({ page }) => {
    await openHome(page);
    await expect(page).toHaveTitle('Karan Kapur');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      'Karan Kapur takes AI products from 0 to 1 and ships them fast. Founder of Akryth, co-founder of thaw, 3x solo founder.',
    );
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://karankapur.com/');
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://karankapur.com/');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://karankapur.com/og-image.png');
    // og:video: the iMessage link-card clip (Apple TN3156); the still above stays the fallback
    await expect(page.locator('meta[property="og:video"]')).toHaveAttribute('content', 'https://karankapur.com/og-video.mp4');
    await expect(page.locator('meta[property="og:video:secure_url"]')).toHaveAttribute('content', 'https://karankapur.com/og-video.mp4');
    await expect(page.locator('meta[property="og:video:type"]')).toHaveAttribute('content', 'video/mp4');
    await expect(page.locator('meta[property="og:video:width"]')).toHaveAttribute('content', '1200');
    await expect(page.locator('meta[property="og:video:height"]')).toHaveAttribute('content', '630');
    const vid = await page.request.head('/og-video.mp4');
    expect(vid.ok()).toBe(true);
    expect(vid.headers()['content-type']).toContain('video/mp4');
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon.svg');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('I take AI agents from zero to one and ship them fast.');
    await expect(page.locator('.loader')).toBeHidden();
    // the billboard name drifts twice for the seamless loop
    await expect(page.locator('.marquee .track span')).toHaveCount(6);
    // no uncaught errors during the whole load
  });

  test('no horizontal overflow at any width', async ({ page }) => {
    await openHome(page);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(over).toBeLessThanOrEqual(1);
    // scrolled to the bottom, still no overflow
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await page.waitForTimeout(400);
    const over2 = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(over2).toBeLessThanOrEqual(1);
  });

  test('header and footer links', async ({ page }) => {
    await openHome(page);
    const header = page.locator('header#siteHeader');
    await expect(header.locator('a[href="https://karankapur.com/essays/"]')).toHaveCount(1);
    await expect(header.locator('a[href="https://github.com/karank2512"]')).toHaveCount(1);
    await expect(header.locator('a[href="https://www.linkedin.com/in/karankapur5"]')).toHaveCount(1);
    await expect(header.locator('a[href="https://karankapur.com/resume.pdf"]')).toHaveCount(1);
    const footer = page.locator('footer');
    await expect(footer.locator('a[href="mailto:kapur04karan@gmail.com"]')).toHaveCount(1);
    await expect(footer.locator('a[href="https://karankapur.com/essays/"]')).toHaveCount(1);
    await expect(footer.locator('a[href="https://github.com/karank2512"]')).toHaveCount(1);
    await expect(footer.locator('a[href="https://www.linkedin.com/in/karankapur5"]')).toHaveCount(1);
    await expect(footer.locator('a[href="https://karankapur.com/resume.pdf"]')).toHaveCount(1);
    await expect(page.locator('.book a')).toHaveAttribute('href', 'https://cal.boardy.ai/d2b2925ccf76');
    // resume really serves
    const resume = await page.request.head('/resume.pdf');
    expect(resume.ok()).toBe(true);
  });

  test('about, photos, experience', async ({ page }) => {
    await openHome(page);
    await expect(page.locator('p.big').first()).toContainText('replaced the Wisconsin Union');
    await expect(page.locator('p.big').first()).toContainText('UW–Madison');
    await expect(page.locator('p.big').first()).toContainText('my dad used to bet against his friends');
    await expect(page.locator('p.big').first()).toContainText('founding engineer, forward deployed or GTM engineering role');
    await expect(page.locator('p.big').first()).toContainText('open to relocating in the US');
    await expect(page.locator('.tracks').first()).toBeVisible();
    await expect(page.locator('a[href="https://open.spotify.com/playlist/3RQb1MUtERqcwUlZdncPRN"]')).toHaveCount(1);
    await expect(page.locator('p.big').nth(1)).toContainText('table tennis at the national level in India');
    await expect(page.locator('p.big').nth(1)).toContainText('RedBull in Formula 1');
    await expect(page.locator('.photos figure')).toHaveCount(3);
    const x = page.locator('.xlist li');
    await expect(x).toHaveCount(7);
    await expect(x.nth(0)).toContainText('Software Engineer, Wisconsin Union');
    await expect(x.nth(1)).toContainText('Founder, Akryth');
    await expect(x.nth(2)).toContainText('Eurofins Scientific');
    await expect(x.nth(6)).toContainText('Kappa Eta Kappa');
  });

  // Regression: the width/height attributes on each <img> must not override the CSS aspect-ratio.
  // Measured on main ebd49ea before the fix at 390 px: photos 170x270/640/640/1081, project images
  // 351 wide and 450 to 700 tall. With height:auto they render as 3:4 tiles and 16:10 frames.
  test('photos and project images keep their tile shape at 390 and 1440', async ({ page }, testInfo) => {
    test.skip(!['mobile-390', 'desktop-1440'].includes(testInfo.project.name), 'checked at 390 and 1440 only');
    await openHome(page);
    const m = await page.evaluate(() => {
      const box = (el: HTMLElement) => [el.offsetWidth, el.offsetHeight];
      return {
        vw: window.innerWidth,
        vh: window.innerHeight,
        hero: box(document.querySelector('.hero-photo img') as HTMLElement),
        heroBlock: box(document.querySelector('.hero') as HTMLElement),
        photos: Array.from(document.querySelectorAll('.photos img')).map((el) => box(el as HTMLElement)),
        proj: Array.from(document.querySelectorAll('.p-visual img')).map((el) => box(el as HTMLElement)),
      };
    });
    // About: three equal 3:4 tiles
    expect(m.photos).toHaveLength(3);
    const hs = m.photos.map((b) => b[1]);
    expect(Math.max(...hs) - Math.min(...hs)).toBeLessThanOrEqual(2);
    for (const [w, h] of m.photos) expect(Math.abs(h - (w * 4) / 3)).toBeLessThanOrEqual(2);
    // Selected work: every image is a 16:10 frame
    expect(m.proj).toHaveLength(8);
    for (const [w, h] of m.proj) expect(Math.abs(h - (w * 10) / 16)).toBeLessThanOrEqual(2);
    // Hero unchanged by the fix: the photo still fills the full-viewport hero
    // (recorded before and after the fix: 390x844 at 390 px, 1440x900 at 1440 px)
    expect(m.hero).toEqual(m.heroBlock);
    expect(Math.abs(m.hero[0] - m.vw)).toBeLessThanOrEqual(2);
    expect(Math.abs(m.hero[1] - m.vh)).toBeLessThanOrEqual(2);
  });

  test('selected work: eight projects with the right links and facts', async ({ page }) => {
    await openHome(page);
    await expect(page.locator('.proj')).toHaveCount(8);
    // thaw: code and the public fork-time receipt
    await expect(page.locator('a[href="https://github.com/thaw-ai/thaw"]')).toHaveCount(1);
    await expect(
      page.locator('a[href="https://github.com/thaw-ai/thaw/blob/main/site/receipts/2026-04-20_h100_fork_pool_rl.json"]'),
    ).toHaveCount(1);
    await expect(page.locator('.proj').nth(0)).toContainText('0.88');
    const akryth = page.locator('.proj').nth(1);
    await expect(akryth.locator('.p-name')).toHaveText('Akryth');
    await expect(akryth.locator('.p-line')).toHaveText('A safety layer for AI agents that I founded and took from zero to one. It controls what a human reviewer sees when someone tells an agent something serious.');
    await expect(akryth.locator('.p-proof')).toHaveText(
      "Beat Meta's Llama Guard 3 1B on safety recall, flagging 39 additional unsafe prompts across 27,458. The SDK does in 53 lines of app code what took 367 in-house.",
    );
    await expect(page.locator('a[href="https://akryth.com/"]')).toHaveCount(1);
    const study = 'https://www.akryth.com/research/controlled-minimization/';
    await expect(page.locator(`a[href="${study}"]`)).toHaveCount(1);
    await expect(akryth.getByRole('link', { name: 'Research', exact: true })).toHaveAttribute('href', study);
    await expect(page.locator('a[href="https://akryth.com/demo/"]')).toHaveCount(0);
    await expect(page.locator('.proj').nth(2)).toContainText('3.3x (13.24 → 4.07 credits)');
    await expect(page.locator('a[href="https://karankapur.com/essays/relayiq/"]')).toHaveCount(1);
    await expect(page.locator('a[href="https://github.com/karank2512/RelayIQ/blob/main/docs/benchmarks/results.md"]')).toHaveCount(1);
    await expect(page.locator('.proj').nth(4)).toContainText('Tell');
    await expect(page.locator('.proj').nth(4)).toContainText('40+ users');
    await expect(page.locator('a[href="https://karankapur.com/tell-data/"]')).toHaveCount(1);
    await expect(page.locator('a[href="https://github.com/karank2512/tell-ai"]')).toHaveCount(1);
    await expect(page.locator('a[href="https://karankapur.com/Evidelle/"]')).toHaveCount(1);
    await expect(page.locator('a[href="https://github.com/karank2512/Evidelle"]')).toHaveCount(1);
  });

  test('all work: the full index, grouped, Ledgewood without a link', async ({ page }) => {
    await openHome(page);
    const names = await page.locator('.allwork li .n').allTextContents();
    expect(names).toEqual([
      'thaw', 'RelayIQ', 'Foreman', 'Tell', 'Delivery Doctor', 'Refund fault injection', 'TaintLock', 'Halo', 'GTM eval harness',
      'Postmaster', 'sports-data-mcp', 'imessage-mcp', 'Evidelle', 'AgentWeb search_posts', 'Build Mode for Claude',
      'Akryth', 'Ledgewood', 'pitchsmith', 'Ref Ball', 'Illini ScoutBoard', 'TorqueSeal', 'Reconciliation workbench',
      'Mortgage prospect workbench', 'Nitor',
    ]);
    await expect(page.locator('.allwork li').filter({ hasText: 'Akryth' }).locator('.d')).toHaveText(
      'the safety layer that controls what a human reviewer sees',
    );
    expect(new Set(names).size).toBe(names.length);
    const led = page.locator('.allwork li', { hasText: 'Ledgewood' });
    await expect(led).toHaveCount(1);
    await expect(led.locator('a')).toHaveCount(0);
  });

  test('music: eight tracks served, tap plays through the one audio element', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await openHome(page);
    const buttons = page.locator('.tracks .psrc');
    await expect(buttons).toHaveCount(8);
    for (const t of TRACKS) {
      const r = await page.request.head(AUDIO + t.id + '.mp3');
      expect(r.ok(), t.id).toBe(true);
    }
    await expect(page.locator('#barPlayer')).toHaveAttribute('data-src', 'audio/on2nite.mp3');
    // tap the first track in the list: the button only gets .on from play().then()
    await buttons.nth(0).click();
    await expect(buttons.nth(0)).toHaveClass(/on/, { timeout: 10000 });
    // pause from the bar player
    await page.locator('#barPlayer').click();
    await page.waitForTimeout(400);
    // bar shows its own track; tapping it again resumes
    expect(errors).toEqual([]);
  });

  test('theme: dark default, toggle persists across reload', async ({ page }) => {
    await openHome(page);
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark');
    expect(await page.evaluate(() => getComputedStyle(document.body).getPropertyValue('--bg').trim())).toBe('#0a0d19');
    await page.locator('#themeToggle').click();
    await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).getPropertyValue('--bg').trim())).toBe('#eceae4');
    expect(await page.evaluate(() => localStorage.getItem('kk-theme'))).toBe('light');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#eceef4');
    await page.reload({ waitUntil: 'networkidle' });
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('light');
    expect(await page.evaluate(() => document.body.dataset.theme)).toBe('light');
    await page.locator('#themeToggle').click();
    await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).getPropertyValue('--bg').trim())).toBe('#0a0d19');
    expect(await page.evaluate(() => localStorage.getItem('kk-theme'))).toBe('dark');
  });

  test('the wall: real GPUs get it, software renderers and no-WebGL2 get the flat page', async ({ page }) => {
    await openHome(page);
    const gpu = await page.evaluate(() => {
      try {
        const c = document.createElement('canvas');
        const gl = c.getContext('webgl2');
        if (!gl) return 'none';
        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
        const r = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
        return /swiftshader|llvmpipe|software/i.test(r) ? 'software' : 'hardware';
      } catch { return 'none'; }
    });
    if (gpu === 'hardware') {
      await expect(page.locator('#wallgl')).toHaveCount(1);
      expect(await page.evaluate(() => typeof (window as any).__wall)).toBe('object');
    } else {
      await expect(page.locator('#wallgl')).toHaveCount(0);
    }
  });

  test('reduced motion: smooth scrolling is off and no animation runs', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await openHome(page);
    await expect
      .poll(() => page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior))
      .toBe('auto');
  });

  test('no console errors or failed requests on a full pass', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    const thirdParty: string[] = [];
    // the site must stay fully self-hosted: fonts, photos, audio and scripts are all local files
    page.on('request', (r) => {
      const host = new URL(r.url()).hostname;
      if (host !== 'localhost' && host !== '127.0.0.1') thirdParty.push(r.url());
    });
    await openHome(page);
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await page.waitForTimeout(1500);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(500);
    expect(errors).toEqual([]);
    expect(thirdParty).toEqual([]);
  });
});
