import { createHash } from 'node:crypto';

export function createManifest(template, base) {
  if (!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base)) throw new Error('BASE_PATH must be an absolute directory path with a trailing slash.');
  // The manifest ID resolves against the origin, not the manifest directory.
  // An ID of "./" would collide with other apps on the same GitHub Pages host.
  return { ...template, id: base, start_url: base, scope: base };
}

export function versionManifestLink(html, manifest) {
  const version = createHash('sha256').update(manifest).digest('hex').slice(0,12);
  return {
    html: html.replace(/(href="[^"]*manifest\.webmanifest)(?:\?[^"]*)?"/, `$1?v=${version}"`),
    cachePath: `manifest.webmanifest?v=${version}`,
  };
}
