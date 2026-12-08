export const KEY = 'fala-favorites-v1';
export function validUrl(value) { try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : null; } catch { return null; } }
export function normalizeStation(value) {
  if (!value || typeof value.name !== 'string' || !value.name.trim()) throw new Error('Brakuje nazwy stacji.');
  const url = validUrl(value.url_resolved || value.url);
  if (!url) throw new Error('Stacja musi mieć poprawny adres HTTP lub HTTPS.');
  return { stationuuid: typeof value.stationuuid === 'string' && value.stationuuid ? value.stationuuid.slice(0,200) : `custom:${url}`, name: value.name.trim().slice(0,150), url, url_resolved: url, countrycode: typeof value.countrycode === 'string' ? value.countrycode.slice(0,2).toUpperCase() : '', tags: typeof value.tags === 'string' ? value.tags.slice(0,200) : '', codec: typeof value.codec === 'string' ? value.codec.slice(0,20) : '', bitrate: Number(value.bitrate) || 0, hls: Boolean(value.hls), custom: Boolean(value.custom) };
}
export function parseImport(text) {
  const data = JSON.parse(text); const list = Array.isArray(data) ? data : data.stations;
  if (!Array.isArray(list) || list.length > 5000) throw new Error('Wybierz plik eksportu Fala zawierający maksymalnie 5000 stacji.');
  return list.map(normalizeStation);
}
export function mergeStations(current, incoming) { const result = [...current]; for (const station of incoming) if (!result.some(item => item.stationuuid === station.stationuuid || item.url === station.url)) result.push(station); return result; }
let mirrors = ['https://all.api.radio-browser.info', 'https://de1.api.radio-browser.info'];
let discovery;
async function discoverServers() {
  if (!discovery) discovery = fetch('https://all.api.radio-browser.info/json/servers', { signal: AbortSignal.timeout(3500) }).then(response => response.ok ? response.json() : []).then(servers => {
    const hosts = [...new Set(servers.filter(server => /^[a-z0-9-]+\.api\.radio-browser\.info$/.test(server.name)).map(server => `https://${server.name}`))].sort(() => Math.random() - .5);
    mirrors = [...new Set([...hosts, ...mirrors])];
  }).catch(() => {});
  await discovery;
}
export async function searchStations({ name = '', country = '', tag = '', offset = 0, signal } = {}) {
  await discoverServers();
  signal?.throwIfAborted();
  const params = new URLSearchParams({ offset, limit: 30, hidebroken: true, order: 'clickcount', reverse: true });
  if(name) params.set('name', name);
  if(country) params.set('countrycode', country);
  if(tag) params.set('tag', tag);
  for (const host of mirrors) { try { const response = await fetch(`${host}/json/stations/search?${params}`, { signal: AbortSignal.any([signal || new AbortController().signal, AbortSignal.timeout(9000)]) }); if(!response.ok) throw new Error('API'); const list = await response.json(); if (!Array.isArray(list)) throw new Error('API'); return list.flatMap(value => { try { return [normalizeStation(value)]; } catch { return []; } }); } catch(error) { if(signal?.aborted) throw error; } }
  throw new Error('Nie udało się pobrać stacji. Sprawdź połączenie i spróbuj ponownie.');
}
