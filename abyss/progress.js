import { migrateCookies, read, write } from '../checklist-storage.js?v=shared-1';

export const editionKey = 'abyss:edition';
export const checkPrefix = 'abyss:check:';

export function migrateProgress(validIds) {
  migrateCookies('abyss:cookies-migrated', cookies => {
    const entries = [];
    const edition = cookies.get('abyss_edition');
    if (['all', 'ps2', '3ds'].includes(edition)) entries.push([editionKey, edition]);
    for (const [cookie, isSkit] of [['abyss_checks_v1', false], ['abyss_skits_v1', true]]) {
      for (const id of (cookies.get(cookie) || '').split('.')) {
        if (validIds.has(id) && /^sk\d{3}$/.test(id) === isSkit) entries.push([checkPrefix + id, '1']);
      }
    }
    return entries;
  });
}

export const isChecked = id => read(checkPrefix + id) === '1';
export const setChecked = (id, done) => write(checkPrefix + id, done ? '1' : '0');
