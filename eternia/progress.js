import { migrateCookies, read, write } from '../checklist-storage.js?v=shared-1';

export const editionKey = 'eternia:edition';
export const categoryKey = 'eternia:categories';
export const checkPrefix = 'eternia:check:';

export function createProgress(stages, categories) {
  const groups = new Map(stages.map(stage => [stage.id, new Set(stage.items.flatMap(item => [
    item.id, ...(item.subgoals || []).map(subgoal => subgoal.id),
  ]))]));

  migrateCookies('eternia:route:cookies-migrated', cookies => {
    const entries = [];
    for (const [group, ids] of groups) {
      for (const id of (cookies.get('eternia_v1_' + group) || '').split('.')) {
        if (ids.has(id)) entries.push([checkPrefix + id, '1']);
      }
    }
    const edition = cookies.get('eternia_edition');
    if (edition) entries.push([editionKey, edition]);
    const filters = (cookies.get('eternia_type_filters') || '').split('.').map(pair => pair.split(':'))
      .filter(([id, mode]) => Object.hasOwn(categories, id) && ['include', 'exclude'].includes(mode));
    if (filters.length) entries.push([categoryKey, JSON.stringify(Object.fromEntries(filters))]);
    return entries;
  });

  function readGroup(ids) {
    return new Set([...ids].filter(id => read(checkPrefix + id) === '1'));
  }

  return {
    read: () => new Set([...groups.values()].flatMap(ids => [...readGroup(ids)])),
    update(group, change) {
      const ids = groups.get(group);
      const previous = readGroup(ids);
      const updated = new Set(previous);
      change(updated);
      let saved = true;
      for (const id of ids) {
        if (previous.has(id) !== updated.has(id) && !write(checkPrefix + id, updated.has(id) ? '1' : '0')) saved = false;
      }
      return saved;
    },
  };
}

export function createCatalogProgress(catalog, entries) {
  const prefix = `eternia:${catalog}:`;
  const masks = new Map(entries.map(({ id, mask }) => [id, mask]));
  migrateCookies(prefix + 'cookies-migrated', cookies => {
    const restored = [];
    for (const token of (cookies.get(`eternia_${catalog}_v1`) || '').split('.')) {
      if (!/^[0-9a-z]{2,4}$/.test(token)) continue;
      const id = parseInt(token.slice(0, -1), 36);
      const flags = parseInt(token.slice(-1), 36) & (masks.get(id) || 0);
      if (flags) restored.push([prefix + id, String(flags)]);
    }
    return restored;
  });

  const flagsFor = id => Number(read(prefix + id)) & masks.get(id);
  return {
    read() {
      const values = new Map();
      for (const id of masks.keys()) {
        const flags = flagsFor(id);
        if (flags) values.set(id, flags);
      }
      return values;
    },
    update(id, change) {
      return write(prefix + id, String(change(flagsFor(id)) & masks.get(id)));
    },
  };
}
