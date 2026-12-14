const pending = new Map();

export function read(key) {
  if (pending.has(key)) return pending.get(key);
  try { return localStorage.getItem(key); }
  catch { return null; }
}

export function write(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
    pending.delete(key);
    return true;
  } catch {
    pending.set(key, value);
    return false;
  }
}

export function readObject(key) {
  try { return JSON.parse(read(key)) ?? {}; }
  catch { return {}; }
}

export function cookieValues() {
  return new Map(document.cookie.split(';').map(part => {
    const [name, ...value] = part.trim().split('=');
    return [name, value.join('=')];
  }));
}

export function migrateCookies(marker, restore) {
  try {
    if (localStorage.getItem(marker) === '1') return;
    for (const [key, value] of restore(cookieValues())) {
      if (localStorage.getItem(key) === null) localStorage.setItem(key, value);
    }
    localStorage.setItem(marker, '1');
  } catch { /* Keep the migration eligible for retry if storage is unavailable. */ }
}

export function setCheckbox(input, done, total) {
  input.checked = total > 0 && done === total;
  input.indeterminate = done > 0 && done < total;
}
