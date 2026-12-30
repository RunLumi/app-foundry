#!/usr/bin/env node
// Checks that a signed .ipa or .aab carries the usage-statistics configuration (docs/TELEMETRY.md). Metro inlines the
// service address into the JavaScript bundle, so a bundle without it was built without telemetry and sends nothing.
//
// Usage: node scripts/store/telemetry-bundle.mjs <file.ipa|file.aab>   exit 0 present, 1 missing or unreadable
//
// local-build.sh runs it on every build and play-upload.mjs before every upload. It never prints a key.
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const TELEMETRY_HOST = 'telemetry.runlumi.app';
const BUNDLE = /(^|\/)(main\.jsbundle|index\.android\.bundle)$/;
const MAX_BUNDLE_BYTES = 512 * 1024 * 1024;

function unzip(args) {
  const r = spawnSync('unzip', args, { maxBuffer: MAX_BUNDLE_BYTES });
  if (r.error || r.status !== 0) {
    throw new Error(`cannot read the build: ${r.error?.message ?? r.stderr.toString().trim()}`);
  }
  return r.stdout;
}

/** True when the JavaScript bundle inside the archive names the telemetry service. */
export function bundleHasTelemetry(archive) {
  const entry = unzip(['-Z1', archive])
    .toString('utf8')
    .split('\n')
    .find((name) => BUNDLE.test(name));
  if (!entry) throw new Error(`no JavaScript bundle in ${archive}`);
  return unzip(['-p', archive, entry]).includes(TELEMETRY_HOST);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const archive = process.argv[2];
  if (!archive) {
    console.error('Usage: telemetry-bundle.mjs <file.ipa|file.aab>');
    process.exit(2);
  }
  try {
    if (!bundleHasTelemetry(archive)) {
      throw new Error(`${archive} was built without the usage-statistics configuration`);
    }
    console.log('telemetry bundle: configuration present');
  } catch (error) {
    console.error(`TELEMETRY BUNDLE CHECK FAILED: ${error.message}`);
    process.exit(1);
  }
}
