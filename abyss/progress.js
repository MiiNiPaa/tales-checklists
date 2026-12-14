const cookieNames = ['abyss_checks_v1', 'abyss_skits_v1'];
const editionCookie = 'abyss_edition';
const yearInSeconds = 365 * 24 * 60 * 60;

function nameFor(id) {
  return /^sk\d{3}$/.test(id) ? cookieNames[1] : cookieNames[0];
}

export function readProgress(cookieJar, validIds) {
  const completed = new Set();
  for (const part of cookieJar.split(';')) {
    const [name, value] = part.trim().split('=');
    if (!cookieNames.includes(name) || !value) continue;
    for (const id of value.split('.')) {
      if (validIds.has(id) && nameFor(id) === name) completed.add(id);
    }
  }
  return completed;
}

export function saveProgress(page, completed, secure, changedId) {
  const name = nameFor(changedId);
  const value = [...completed].filter(id => nameFor(id) === name).sort().join('.');
  return writeCookie(page, name, value, secure);
}

export function readEdition(page) {
  try {
    const name = editionCookie + '=';
    const entry = page.cookie.split(';').map(part => part.trim()).find(part => part.startsWith(name));
    const value = entry?.slice(name.length);
    if (value === 'ps2' || value === '3ds') return value;
  } catch { /* Keep the default when cookies are unavailable. */ }
  return 'all';
}

export function saveEdition(page, edition, secure) {
  return writeCookie(page, editionCookie, edition, secure);
}

function writeCookie(page, name, value, secure) {
  const entry = name + '=' + value;
  if (entry.length > 3800) return false;
  try {
    page.cookie = entry + '; Path=/; Max-Age=' + yearInSeconds + '; SameSite=Lax' + (secure ? '; Secure' : '');
    return page.cookie.split(';').some(part => part.trim() === entry);
  } catch {
    return false;
  }
}
