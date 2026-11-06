import { chromium } from '@playwright/test';
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://localhost:5191/', { waitUntil: 'networkidle' });
await p.waitForTimeout(6000);
await p.screenshot({ path: process.argv[2] });
await b.close();
