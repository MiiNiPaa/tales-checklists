const prefix = 'eternia_v1_';
const year = 365 * 24 * 60 * 60;
const typeCookie = 'eternia_type_filters';
const editionCookie = 'eternia_edition';

function cookieValue(page, name) {
  const prefix = name + '=';
  const entry = page.cookie.split(';').map(part => part.trim()).find(part => part.startsWith(prefix));
  return entry?.slice(prefix.length);
}

function writeCookie(page, name, value, secure) {
  page.cookie = `${name}=${value}; Path=/; Max-Age=${year}; SameSite=Lax${secure ? '; Secure' : ''}`;
  return cookieValue(page, name) === value;
}

export function readEdition(page) {
  try { return cookieValue(page, editionCookie); } catch { return undefined; }
}

export function saveEdition(page, edition, secure) {
  try { return writeCookie(page, editionCookie, edition, secure); } catch { return false; }
}

export function readTypeFilters(page, validCategories) {
  const filters = new Map();
  try {
    for (const pair of (cookieValue(page, typeCookie) || '').split('.')) {
      const [category, mode] = pair.split(':');
      if (validCategories.includes(category) && (mode === 'include' || mode === 'exclude')) filters.set(category, mode);
    }
  } catch { /* Use the default filters when the browser blocks cookies. */ }
  return filters;
}

export function saveTypeFilters(page, filters, secure) {
  const value = [...filters].map(([key, mode]) => `${key}:${mode}`).sort().join('.');
  try { return writeCookie(page, typeCookie, value, secure); } catch { return false; }
}

export function createCatalogProgress(page, catalog, entries, secure) {
  const name = `eternia_${catalog}_v1`;
  const masks = new Map(entries.map(({ id, mask }) => [id, mask]));
  let values = new Map();
  let pending = false;

  function read() {
    if (pending) return values;
    try {
      const encoded = cookieValue(page, name) || '';
      const restored = new Map();
      for (const token of encoded.split('.')) {
        if (!/^[0-9a-z]{2,4}$/.test(token)) continue;
        const id = parseInt(token.slice(0, -1), 36);
        const flags = parseInt(token.slice(-1), 36) & (masks.get(id) || 0);
        if (flags) restored.set(id, flags);
      }
      values = restored;
    } catch { /* Preserve the last readable values. */ }
    return values;
  }

  function update(id, change) {
    read();
    const flags = change(values.get(id) || 0) & (masks.get(id) || 0);
    if (flags) values.set(id, flags);
    else values.delete(id);
    const encoded = [...values].sort(([a], [b]) => a - b).map(([key, mask]) => key.toString(36) + mask.toString(36)).join('.');
    try {
      pending = name.length + encoded.length > 3800 || !writeCookie(page, name, encoded, secure);
    } catch { pending = true; }
    return !pending;
  }

  return { read, update };
}

export function createProgress(page, stages, secure) {
  const groups = new Map(stages.map(stage => [stage.id, new Set(stage.items.flatMap(item => [
    item.id, ...(item.subgoals || []).map(subgoal => subgoal.id),
  ]))]));
  const snapshots = new Map();
  const unsaved = new Set();

  function readGroup(group) {
    return (cookieValue(page, prefix + group) || '').split('.').filter(id => groups.get(group).has(id));
  }

  function read() {
    const completed = new Set();
    for (const group of groups.keys()) {
      if (!unsaved.has(group)) {
        try { snapshots.set(group, readGroup(group)); } catch { /* Keep the last readable state. */ }
      }
      for (const id of snapshots.get(group) || []) completed.add(id);
    }
    return completed;
  }

  function update(group, change) {
    const valid = groups.get(group);
    if (!valid) return false;
    read();
    const updated = new Set(snapshots.get(group));
    change(updated);
    const completed = [...updated].filter(id => valid.has(id));
    snapshots.set(group, completed);
    const name = prefix + group;
    const value = completed.sort().join('.');
    try {
      if (name.length + value.length + 1 > 3800) throw new RangeError('Cookie exceeds the supported size');
      if (!writeCookie(page, name, value, secure)) throw new Error('Cookie unavailable');
      unsaved.delete(group);
    } catch {
      unsaved.add(group);
    }
    return unsaved.size === 0;
  }

  return { read, update };
}
