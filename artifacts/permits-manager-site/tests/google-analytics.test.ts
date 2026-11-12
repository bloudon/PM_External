import assert from 'node:assert/strict';
import test from 'node:test';
import { createGoogleAnalytics, GA4_MEASUREMENT_ID } from '../src/lib/google-analytics.ts';

function setup(hostname = 'permitsmanager.com') {
  const commands: unknown[][] = [];
  const scripts: string[] = [];
  const page = { pathname: '/roofing', title: 'Roofing | Permits Manager' };
  const tracker = createGoogleAnalytics({
    hostname, origin: `https://${hostname}`,
    referrer: 'https://example.com/private-person?email=private@example.com#private',
    readPage: () => page,
    enqueue: (...command) => commands.push(command),
    loadScript: (url) => scripts.push(url),
  });
  return { tracker, page, commands, scripts };
}

test('loads one direct GA4 tag on each public marketing hostname', () => {
  for (const host of ['permitsmanager.com', 'www.permitsmanager.com']) {
    const { tracker, commands, scripts } = setup(host);
    tracker.pageView();
    tracker.pageView();
    tracker.event('cta_request_demo');
    assert.deepEqual(scripts, [`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`]);
    assert.equal(commands.filter(c => c[0] === 'config').length, 1);
    assert.equal(commands.filter(c => c[1] === 'page_view').length, 1);
    const config = commands.find(c => c[0] === 'config')!;
    assert.equal((config[2] as {send_page_view: boolean}).send_page_view, false);
  }
});

test('preview, localhost, app subdomain and lookalike domains never initialize tracking', () => {
  for (const host of ['localhost', '127.0.0.1', 'preview.replit.dev', 'app.permitsmanager.com', 'permitsmanager.com.evil.example']) {
    const { tracker, scripts, commands } = setup(host);
    tracker.pageView();
    tracker.event('demo_submitted');
    assert.deepEqual(scripts, []);
    assert.deepEqual(commands, []);
  }
});

test('SPA navigation and Back count page views; query-only edits do not', () => {
  const { tracker, page, commands } = setup();
  tracker.pageView();
  page.pathname = '/demo?email=private@example.com#private';
  page.title = 'Request a demo';
  tracker.pageView();
  page.pathname = '/demo?industry=hvac';
  tracker.pageView();
  page.pathname = '/roofing';
  tracker.pageView();
  assert.equal(commands.filter(c => c[1] === 'page_view').length, 3);
  assert.equal(JSON.stringify(commands).includes('private'), false);
  const demo = commands.find(c => c[1] === 'page_view' && (c[2] as {page_title: string}).page_title === 'Request a demo');
  assert.equal((demo![2] as {page_location: string}).page_location, 'https://permitsmanager.com/demo');
});

test('only fixed marketing event names are accepted, with no field payload', () => {
  const { tracker, commands } = setup();
  tracker.event('private@example.com');
  assert.equal(commands.length, 0);
  for (const name of ['cta_request_demo', 'cta_sign_in', 'cta_get_started', 'demo_submitted', 'signup_submitted', 'contact_submitted']) {
    tracker.event(name);
  }
  assert.equal(commands.filter(c => c[0] === 'event').length, 6);
  assert.equal(JSON.stringify(commands).includes('private'), false);
});
