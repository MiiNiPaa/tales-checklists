import { chapters, categories, sources } from './data.js?v=collector-1';
import { checkPrefix, editionKey, isChecked, migrateProgress, setChecked } from './progress.js?v=shared-1';
import { read, write, setCheckbox } from '../checklist-storage.js?v=shared-1';
import { bindFilters, byId, categoryFilter, checklistTabs, element as node, normalize, pressed, subgoalChecklist, termsFor } from '../checklist-ui.js?v=shared-2';
import { mountCatalog } from '../checklist-catalog.js?v=shared-2';
import { skits } from './skits.js';
import { initializeLanguage, language, t } from './i18n.js?v=shared-2';
import { mapGrid, searchPoints } from './search-points.js';
import { bookCategories, bookKey, bookObjectives, bookOverviewGoals, bookReferences, bookRouteSteps, bookRows, bookTitle, migrateBookChecks } from './collector.js';
import { skitPlacements, skitScene } from './skit-windows.js';

initializeLanguage();

for (const [number, phase, name, location, url, condition, cutoff, portable] of skits) {
  const [stage, place] = skitPlacements[number] ?? [phase, location];
  const chapter = chapters.find(candidate => candidate.id === stage);
  const details = skitScene(number, language);
  const defeat = Number(number) >= 490;
  chapter.entries.push({
    id: 'sk' + number, title: t('Скит №{number} · {name}', { number, name: t(name) }), originalTitle: name, category: 'skit', location: place,
    description: details.condition || condition || (url ? 'Проверьте появление подсказки в этой локации во время сюжетного этапа.' : 'Условия вне сюжета приведены в указателе скитов.'),
    missable: Boolean(url || details.deadline || defeat), cutoff: Boolean(cutoff || details.deadline || defeat), portable: Boolean(portable), number, chapter,
    deadline: details.deadline || (defeat ? 'До победы в этом разовом бою. Перед попыткой сохранитесь, чтобы продолжить прохождение после поражения.'
      : cutoff ? 'Точная граница сюжетного окна не подтверждена. Посмотрите при первом появлении подсказки.' : ''),
    url: url || sources.skitIndex.url + '#:~:text=' + number
  });
}
const allEntries = chapters.flatMap(chapter => chapter.entries);
const skitEntries = allEntries.filter(entry => entry.number);
const recipeRows = chapters.flatMap(chapter => chapter.entries.filter(entry => entry.category === 'recipe' || entry.id === 'aln01')
  .map(entry => ({ chapter, entry })));
const recipeIds = new Set(recipeRows.map(({ entry }) => entry.id));
const searchPointIds = new Set(searchPoints.map(([id]) => id));
const catalogs = new Map();
const chapterViews = new Map();
const version = byId('version');
const search = byId('search');
const missable = byId('missable');
const unfinished = byId('unfinished');
const mobile = matchMedia('(max-width: 790px)');
const subgoals = {
  mcf18: [
    ['luke', 'Люк'], ['tear', 'Тир'], ['jade', 'Джейд'],
    ['anis', 'Анис'], ['guy', 'Гай'], ['natalia', 'Наталия'],
  ],
};
migrateProgress(new Set(allEntries.map(entry => entry.id)));
migrateBookChecks();
restoreEdition();

const supportsVersion = entry => version.value === 'all' || !entry.version || entry.version === version.value;
const viewerOnly = entry => entry.portable && version.value === 'ps2';
const viewerText = 'В PS2 откройте эту сценку в просмотрщике Keterburg на повторном прохождении. Указанное сюжетное окно относится к 3DS.';
const create = (tag, css, content) => node(tag, css, t(content));
const filterOptions = { t, onChange: applyFilters, onError: storageError };
const types = categoryFilter('abyss:categories', Object.fromEntries(Object.entries(categories).map(([id, name]) => [id, t(name)])), filterOptions);
const routeFilters = bindFilters('abyss:filters:route', { ...filterOptions, search, toggles: { missable, unfinished } });
const tabs = checklistTabs(byId('abyss-tabs'));
let forcedEntry = '';

function restoreEdition() {
  const stored = read(editionKey);
  version.value = ['ps2', '3ds'].includes(stored) ? stored : 'all';
}

function storageError() { byId('storage-error').hidden = false; }

function refreshCatalogs() {
  for (const catalog of catalogs.values()) catalog.render();
}
function sourceLink(key) {
  const source = sources[key];
  const link = create('a', 'entry-source', source.name);
  link.href = source.url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

function createEntry(entry) {
  const element = create('li', 'entry');
  const checkbox = create('input');
  checkbox.type = 'checkbox';
  checkbox.id = 'item-' + entry.id;
  element.id = (entry.number ? 'skit-route-' : 'route-entry-') + entry.id;
  const info = create('div');
  const label = create('label', 'entry-title', entry.title);
  label.htmlFor = checkbox.id;
  label.id = 'title-' + entry.id;
  const meta = create('div', 'meta');
  meta.append(create('span', 'tag', categories[entry.category]));
  if (entry.missable && entry.category !== 'skit') meta.append(create('span', 'tag missable', 'Можно пропустить'));
  const cutoff = create('span', 'tag missable', 'Срок условия');
  if (entry.cutoff) meta.append(cutoff);
  if (entry.ng) meta.append(create('span', 'tag version', 'New Game+'));
  if (entry.version) meta.append(create('span', 'tag version', entry.version === 'ps2' ? 'PS2' : '3DS'));
  const viewer = create('span', 'tag version', 'PS2 · через просмотрщик');
  if (entry.portable) meta.append(viewer);
  if (entry.location) meta.append(create('span', 'tag', entry.location));
  const description = create('p', '', entry.description);
  const deadline = create('p', 'deadline', entry.deadline);
  info.append(label, meta, description);
  if (entry.deadline) info.append(deadline);
  if (entry.source) info.append(sourceLink(entry.source));
  if (entry.url) {
    const link = sourceLink('skitIndex');
    link.href = entry.url;
    link.textContent = t('Условие в указателе');
    info.append(link);
  }
  if (entry.number) {
    const link = create('a', 'catalog-link', 'Открыть в списке сценок');
    link.href = '#skits-' + entry.id;
    info.append(link);
  }
  if (recipeIds.has(entry.id)) {
    const link = create('a', 'catalog-link', 'Открыть рецепт в справочнике');
    link.href = '#recipes-' + entry.id;
    info.append(link);
  }
  if (searchPointIds.has(entry.id) || ['sbm01', 'crp01', 'avp01', 'col003'].includes(entry.id)) {
    const link = create('a', 'catalog-link', 'Открыть точки поиска');
    link.href = searchPointIds.has(entry.id) ? '#search-points-' + entry.id : '#search-points';
    info.append(link);
  }
  const bookItems = bookObjectives[entry.id] ?? bookReferences[entry.id];
  if (bookItems) {
    const links = create('div', 'catalog-sources');
    links.setAttribute('role', 'group');
    links.setAttribute('aria-label', t('Предметы в книге коллекционера'));
    for (const id of bookItems) {
      const link = create('a', 'catalog-link', bookTitle(id));
      link.href = '#collector-' + id;
      links.append(link);
    }
    info.append(links);
  } else if (bookOverviewGoals.has(entry.id)) {
    const link = create('a', 'catalog-link', 'Открыть книгу коллекционера');
    link.href = '#collector';
    info.append(link);
  }
  const steps = (subgoals[entry.id] || []).map(([id, title]) => ({
    keys: [entry.id + ':' + id], title: t(title),
  }));
  const sharedItems = bookObjectives[entry.id];
  if (sharedItems?.length > 1 || bookRouteSteps[entry.id]) {
    for (const id of sharedItems) steps.push({ keys: [bookKey(id)], title: bookTitle(id) });
  }
  if (bookRouteSteps[entry.id]) steps.push({ keys: [entry.id + ':route'], title: t(bookRouteSteps[entry.id]) });
  const keys = steps.length ? steps.flatMap(step => step.keys) : [entry.id];
  const checkPart = id => isChecked(id) || (!sharedItems && isChecked(entry.id));
  const parts = steps.length ? subgoalChecklist(steps, {
    titleId: label.id, isChecked: checkPart, change: update,
    countLabel: (done, total) => t('{done}/{total} подцелей', { done, total }),
  }) : null;
  if (parts) info.append(parts.details);
  element.append(checkbox, info);
  const fields = [entry.title, entry.originalTitle, entry.location, entry.description, entry.deadline, categories[entry.category],
    ...steps.map(step => step.title)];
  const haystack = normalize([...fields, ...fields.map(field => t(field))].join(' '));
  checkbox.addEventListener('change', () => update(keys, checkbox.checked));

  function update(ids, done) {
    if (parts && !sharedItems && isChecked(entry.id)) {
      for (const key of keys) if (!setChecked(key, true)) storageError();
      if (!setChecked(entry.id, false)) storageError();
    }
    for (const id of ids) if (!setChecked(id, done)) storageError();
    refresh();
    refreshCatalogs();
    if (element.hidden) {
      const next = [...element.parentElement.children].find(row => !row.hidden)?.querySelector('input');
      const fallback = [...chapterViews.values()].find(view => !view.section.hidden)?.section.querySelector('summary');
      (next || fallback || search).focus();
    }
  }
  return {
    element, entry, haystack, checkbox,
    renderProgress() {
      setCheckbox(checkbox, keys.filter(checkPart).length, keys.length);
      parts?.refresh();
    },
    renderEdition() {
      if (!entry.portable) return;
      const onlyViewer = viewerOnly(entry);
      const text = t(onlyViewer ? viewerText : entry.description);
      if (description.textContent !== text) description.textContent = text;
      cutoff.hidden = deadline.hidden = onlyViewer;
      viewer.hidden = version.value === '3ds';
    },
  };
}

function createChapter(chapter, index) {
  const section = create('details', 'chapter');
  section.id = chapter.id;
  section.open = index === 0;
  const heading = create('summary');
  const title = create('strong', 'chapter-title', chapter.title);
  const progress = create('span', 'chapter-count');
  heading.append(create('span', 'chapter-number', String(index + 1).padStart(2, '0')), title, progress);
  const items = create('ul', 'items');
  const entries = chapter.entries.map(createEntry);
  items.append(...entries.filter(row => row.entry.category !== 'skit').map(row => row.element));
  section.append(heading, create('p', 'chapter-note', chapter.note));
  if (items.childElementCount) section.append(items);
  const skitEntries = entries.filter(row => row.entry.category === 'skit');
  const skitGroup = create('details', 'skit-group');
  const skitCount = create('span', 'chapter-count');
  if (skitEntries.length) {
    const title = create('summary', '', 'Скиты');
    title.append(skitCount);
    const skitItems = create('ul', 'items');
    skitItems.append(...skitEntries.map(row => row.element));
    skitGroup.append(title, skitItems);
    section.append(skitGroup);
  }
  byId('chapters').append(section);

  const link = create('a', '', chapter.title);
  link.href = '#' + chapter.id;
  const navCount = create('small');
  link.append(navCount);
  link.addEventListener('click', () => {
    section.open = true;
    if (mobile.matches) byId('navigation').open = false;
  });
  byId('chapter-nav').append(link);
  chapterViews.set(chapter.id, { section, entries, progress, navCount, link, skitGroup, skitCount });
}

function refresh({ reveal = false } = {}) {
  const terms = termsFor(search.value);
  const active = terms.length || pressed(missable) || pressed(unfinished) || types.active;
  let shown = 0;
  let total = 0;
  let done = 0;
  for (const { section, entries, progress, navCount, link, skitGroup, skitCount } of chapterViews.values()) {
    let sectionShown = 0;
    let sectionTotal = 0;
    let sectionDone = 0;
    let skitsShown = 0;
    for (const { element, entry, haystack, checkbox, renderProgress, renderEdition } of entries) {
      const allowed = supportsVersion(entry);
      renderEdition();
      renderProgress();
      const checked = checkbox.checked;
      if (allowed) sectionTotal++;
      if (allowed && checked) sectionDone++;
      const matches = allowed && (entry.id === forcedEntry || ((!pressed(missable) || (entry.missable && !viewerOnly(entry)))
        && (!pressed(unfinished) || !checked) && types.matches(entry.category)
        && terms.every(term => haystack.includes(term))));
      element.hidden = !matches;
      if (matches) sectionShown++;
      if (matches && entry.category === 'skit') skitsShown++;
    }
    section.hidden = link.hidden = sectionShown === 0;
    if (reveal && active && sectionShown) section.open = true;
    skitCount.textContent = String(skitsShown);
    skitGroup.hidden = skitsShown === 0;
    if (reveal && skitsShown && (terms.length || types.includes('skit'))) skitGroup.open = true;
    progress.textContent = navCount.textContent = sectionDone + ' / ' + sectionTotal;
    shown += sectionShown;
    total += sectionTotal;
    done += sectionDone;
  }
  byId('progress').max = total || 1;
  byId('progress').value = done;
  byId('percent').textContent = (total ? Math.round(done / total * 100) : 0) + '%';
  byId('total').textContent = t('{done} из {total} отметок', { done, total });
  byId('status').textContent = t('Показано {shown} из {total}', { shown, total });
  byId('empty').hidden = shown !== 0;
}

function followHash(scroll = true) {
  const hash = location.hash.slice(1);
  const target = [...catalogs.keys()].find(id => hash === id || hash.startsWith(id + '-'));
  forcedEntry = /^(?:skit-route-|route-entry-)(.+)$/.exec(hash)?.[1] ?? '';
  tabs.show(target);
  for (const [id, catalog] of catalogs) catalog.follow(hash.startsWith(id + '-') ? hash : '');
  refresh();
  const row = forcedEntry ? byId(hash) : null;
  const chapter = chapterViews.get(hash) ?? chapterViews.get(row?.closest('.chapter')?.id);
  if (chapter && !chapter.section.hidden) chapter.section.open = true;
  if (chapter && (row || hash === chapter.section.id)) {
    if (hash.startsWith('skit-route-')) chapter.skitGroup.open = true;
    if (scroll) requestAnimationFrame(() => (row ?? chapter.section).scrollIntoView({ block: 'start' }));
  }
  for (const view of chapterViews.values()) {
    if (view === chapter) view.link.setAttribute('aria-current', 'location');
    else view.link.removeAttribute('aria-current');
  }
}

function applyFilters() {
  forcedEntry = '';
  refresh({ reveal: true });
}

chapters.forEach(createChapter);
Object.keys(sources).forEach(key => byId('source-links').append(sourceLink(key)));
function markCatalogEntry({ id, key = id }, done) {
  const saved = setChecked(key, done);
  refresh();
  refreshCatalogs();
  return saved;
}

catalogs.set('skits', mountCatalog(byId('skits'), {
  game: 'abyss', t, isChecked,
  introText: 'Некоторые реплики появляются после поражения. Просмотрщик открывается в New Game+ у Ant Lion Man в северо-восточном иглу Keterburg. Omoteura указывает, что там доступны и пропущенные реплики. Для западной PS2 GrayFox описывает повтор уже увиденных сцен.',
  getRows: () => skitEntries.filter(supportsVersion).map(entry => ({
    id: entry.id, number: entry.number, title: entry.title, place: t(entry.location),
    condition: t(viewerOnly(entry) ? viewerText : entry.description), deadline: viewerOnly(entry) ? '' : t(entry.deadline),
    alternative: entry.portable && version.value === 'all' ? t(viewerText) : '',
    chapter: t(entry.chapter.title), routeHref: '#skit-route-' + entry.id,
    search: entry.originalTitle, source: entry.url, missable: entry.missable && !viewerOnly(entry),
  })),
  onChange: markCatalogEntry,
}));
catalogs.set('collector', mountCatalog(byId('collector'), {
  game: 'abyss', t, isChecked, heading: 'Книга коллекционера',
  introText: 'Отмечайте предметы, которые хотя бы раз получили. Для повторного прохождения выберите перенос записей книги в Grade Shop.',
  placeholder: 'Название, локация или способ получения', sourceLabel: 'Способ получения',
  categories: Object.fromEntries(Object.entries(bookCategories).map(([key, label]) => [key, t(label)])),
  getRows: () => bookRows(supportsVersion), onChange: markCatalogEntry,
}));
catalogs.set('recipes', mountCatalog(byId('recipes'), {
  game: 'abyss', t, isChecked, heading: 'Рецепты', placeholder: 'Название или локация', sourceLabel: 'Источники',
  introText: '20 базовых рецептов. Галочки означают получение рецептов и общие с маршрутом. Освоение рецептов каждым героем отмечается в цели «Кулинарные титулы у Бернала».',
  getRows: () => recipeRows.filter(({ entry }) => supportsVersion(entry)).map(({ chapter, entry }) => ({
    id: entry.id, title: { aln01: 'Fried Chicken', aln05: 'Gratin' }[entry.id] ?? t(entry.title),
    place: t(entry.location), condition: t(entry.description), deadline: t(entry.deadline), chapter: t(chapter.title),
    routeHref: '#route-entry-' + entry.id, source: (sources[entry.source] ?? sources.cooking).url, missable: entry.missable,
  })),
  onChange: markCatalogEntry,
}));
catalogs.set('search-points', mountCatalog(byId('search-points'), {
  game: 'abyss', t, isChecked, heading: 'Точки поиска', sourceLabel: 'Cyllya · карта точек поиска',
  introText: 'Для Adventurous Princess нужны 18 пронумерованных точек и 11 одноразовых. Отмечайте каждую после осмотра, даже если нужный материал не выпал. Названия этапов указывают, когда удобно сверить точки на маршруте.',
  getRows: () => searchPoints.map(([id, stage, place, ru, en, name]) => {
    const chapter = chapters.find(candidate => candidate.id === stage);
    const routeEntry = chapter.entries.find(entry => entry.id === id);
    const number = id.startsWith('search-') ? id.slice('search-'.length) : '';
    const title = name ?? routeEntry?.title ?? (language === 'en' ? 'Search Point #' : 'Точка поиска №') + number;
    return {
      id, number, title: t(title), place: [t(place), mapGrid[id]].filter(Boolean).join(' · '), chapter: t(chapter.title),
      condition: routeEntry ? t(routeEntry.description) : language === 'en' ? en : ru,
      deadline: t(routeEntry?.deadline), missable: routeEntry?.missable,
      routeHref: routeEntry ? '#route-entry-' + id : '#' + stage, source: sources.searchMap.url,
    };
  }),
  onChange: markCatalogEntry,
}));
if (mobile.matches) byId('navigation').open = false;
byId('chapter-nav').addEventListener('click', event => {
  if (event.target.closest('a')) tabs.show('route');
});
version.addEventListener('change', () => {
  if (!write(editionKey, version.value)) storageError();
  for (const catalog of catalogs.values()) catalog.setEdition();
  applyFilters();
});
byId('clear').addEventListener('click', () => {
  routeFilters.reset();
  types.clear();
  search.focus();
});
addEventListener('storage', event => {
  if (event.key === null || event.key === editionKey) {
    restoreEdition();
    for (const catalog of catalogs.values()) catalog.setEdition();
    refresh({ reveal: true });
  } else if (event.key.startsWith(checkPrefix)) {
    refreshCatalogs();
    refresh();
  }
});
addEventListener('hashchange', () => followHash());
followHash();
if (search.value || types.active || pressed(missable) || pressed(unfinished)) refresh({ reveal: true });
