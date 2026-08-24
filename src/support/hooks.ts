import {
  After,
  AfterAll,
  Before,
  BeforeAll,
  ITestCaseHookParameter,
  setDefaultTimeout,
  Status
} from '@cucumber/cucumber';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Browser, chromium } from 'playwright';
import { SauceDemoWorld } from './custom-world';
import { runtimeConfig } from './runtime-config';

let browser: Browser;

setDefaultTimeout(runtimeConfig.defaultTimeoutMs);

function safeFileName(value: string): string {
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
  return normalized || 'scenario';
}

BeforeAll(async function (): Promise<void> {
  browser = await chromium.launch({
    headless: runtimeConfig.headless,
    slowMo: runtimeConfig.slowMoMs
  });
});

Before(async function (this: SauceDemoWorld): Promise<void> {
  await this.initialize(browser);
  await this.context.tracing.start({
    screenshots: true,
    snapshots: true,
    sources: true
  });
  this.traceStarted = true;
});

After(async function (
  this: SauceDemoWorld,
  { pickle, result }: ITestCaseHookParameter
): Promise<void> {
  if (!this.context) {
    return;
  }

  const shouldCaptureEvidence = result?.status !== Status.PASSED;
  const fileBase = `${Date.now()}-${safeFileName(pickle.name)}`;

  try {
    if (shouldCaptureEvidence && this.page) {
      const screenshotDirectory = resolve(process.cwd(), 'screenshots');
      await mkdir(screenshotDirectory, { recursive: true });
      const screenshotPath = resolve(screenshotDirectory, `${fileBase}.png`);
      const screenshot = await this.page.screenshot({
        path: screenshotPath,
        fullPage: true
      });
      await this.attach(screenshot, 'image/png');
      await this.attach(`Captura: ${screenshotPath}`, 'text/plain');
    }
  } finally {
    try {
      if (this.traceStarted) {
        if (shouldCaptureEvidence) {
          const traceDirectory = resolve(process.cwd(), 'traces');
          await mkdir(traceDirectory, { recursive: true });
          const tracePath = resolve(traceDirectory, `${fileBase}.zip`);
          await this.context.tracing.stop({ path: tracePath });
          await this.attach(`Trace: ${tracePath}`, 'text/plain');
        } else {
          await this.context.tracing.stop();
        }
        this.traceStarted = false;
      }
    } finally {
      await this.context.close();
    }
  }
});

AfterAll(async function (): Promise<void> {
  await browser?.close();
});
