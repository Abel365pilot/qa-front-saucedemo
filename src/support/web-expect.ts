import { expect } from 'playwright/test';
import { runtimeConfig } from './runtime-config';

export const webExpect = expect.configure({
  timeout: runtimeConfig.defaultTimeoutMs
});
