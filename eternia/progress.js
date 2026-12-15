import { migrateCookies, read, write } from '../checklist-storage.js?v=shared-1';

export const editionKey = 'eternia:edition';
export const categoryKey = 'eternia:categories';
export const checkPrefix = 'eternia:check:';
export const collectorPrefix = 'eternia:collector:';
const sharedItems = { 'tim-perfume': 307, 'hand-fan': 329, watercloud: 242 };
const retiredItemChecks = new Map([
  [14, ['morle-whistle']], [220, ['sylph-ring']],
  [229, ['resume-ring']], [303, ['bush-baby']], [305, ['vase']], [315, ['firewood-bug']],
  [316, ['goat-horn']], [317, ['gold-choker']], [327, ['snow-tomato']],
  [304, ['button']], [340, ['collector-book']], [341, ['darkness']], [347, ['aifread-tomb']],
  [350, ['monster-book']], [351, ['morle-earring']], [352, ['sd']], [20, ['deck-brush']],
  [307, ['tim-perfume']], [329, ['balloons-advanced:fan', 'balloons-advanced']],
]);

function collectorValue(id) {
  const saved = read(collectorPrefix + id);
  if (saved !== null) return Number(saved);
  return Number(retiredItemChecks.get(id)?.some(check => read(checkPrefix + check) === '1') || false);
}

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
    return new Set([...ids].filter(id => Object.hasOwn(sharedItems, id)
      ? collectorValue(sharedItems[id]) === 1
      : read(checkPrefix + id) === '1'));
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
        const key = Object.hasOwn(sharedItems, id) ? collectorPrefix + sharedItems[id] : checkPrefix + id;
        if (previous.has(id) !== updated.has(id) && !write(key, updated.has(id) ? '1' : '0')) saved = false;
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

  const flagsFor = id => (catalog === 'collector' ? collectorValue(id) : Number(read(prefix + id))) & masks.get(id);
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
