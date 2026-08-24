import 'dotenv/config';

function readNonNegativeInteger(name: string, fallback: number): number {
  const rawValue = process.env[name];
  if (rawValue === undefined) {
    return fallback;
  }

  if (!/^\d+$/.test(rawValue)) {
    throw new Error(`${name} debe ser un entero mayor o igual a 0.`);
  }

  const value = Number(rawValue);
  if (!Number.isSafeInteger(value)) {
    throw new Error(`${name} debe ser un entero seguro mayor o igual a 0.`);
  }
  return value;
}

function readBoolean(name: string, fallback: boolean): boolean {
  const rawValue = process.env[name];
  if (rawValue === undefined) {
    return fallback;
  }

  if (rawValue === 'true') {
    return true;
  }
  if (rawValue === 'false') {
    return false;
  }
  throw new Error(`${name} debe ser true o false.`);
}

const baseUrl = process.env.BASE_URL ?? 'https://www.saucedemo.com';
new URL(baseUrl);

export const runtimeConfig = Object.freeze({
  baseUrl,
  headless: readBoolean('HEADLESS', true),
  slowMoMs: readNonNegativeInteger('SLOW_MO_MS', 0),
  defaultTimeoutMs: readNonNegativeInteger('DEFAULT_TIMEOUT_MS', 15_000)
});
