import { initializeSiteLanguage, language } from '../site-language.js?v=header-1';
import { chapters, categories, sources } from './data.js';
import { blueMagic, chocographs } from './collections.js';
import { chocographSteps, subgoalsFor } from './subgoals.js';

const english = {
  'Final Fantasy IX — чеклист прохождения': 'Final Fantasy IX — Game Checklist',
  'Хронологический чеклист побочных заданий и пропускаемого контента Final Fantasy IX для PlayStation и ремастера.': 'A chronological side quest and missable-content checklist for Final Fantasy IX on PlayStation and remastered editions.',
  'Хронологический чеклист побочных заданий, секретов и пропускаемого контента.': 'A chronological checklist of side quests, secrets, and missable content.',
  'К чеклисту': 'Skip to checklist',
  'Навигация по прохождению': 'Walkthrough navigation',
  'Чеклист прохождения': 'Game checklist',
  'Общий прогресс': 'Overall progress',
  'Сюжетные этапы': 'Story stages',
  'Источники': 'Sources',
  'Выбор игры': 'Game selection',
  'Редакция игры': 'Game edition',
  'Все редакции': 'All editions',
  'Ремастер': 'Remaster',
  'PlayStation · Ремастер': 'PlayStation · Remaster',
  'Язык': 'Language',
  'Поиск и фильтры': 'Search and filters',
  'Поиск по чеклисту': 'Search the checklist',
  'Квест, предмет или локация': 'Quest, item, or location',
  'Пропускаемое': 'Missable',
  'Не выполнено': 'Incomplete',
  'Категории': 'Categories',
  'Все категории': 'All categories',
  'Чеклисты Final Fantasy IX': 'Final Fantasy IX checklists',
  'Маршрут': 'Route',
  'Синяя магия': 'Blue Magic',
  'Чокографы': 'Chocographs',
  'Фильтры по категориям': 'Category filters',
  '«Показать» оставляет в списке выбранные категории. «Скрыть» исключает категорию.': '“Show” limits the list to the selected categories. “Hide” excludes a category.',
  'Сбросить категории': 'Reset categories',
  'Без фильтра': 'No filter',
  'Показать': 'Show',
  'Скрыть': 'Hide',
  'Браузер заблокировал сохранение категорий.': 'The browser blocked saving category filters.',
  'К чеклисту синей магии': 'Open the Blue Magic checklist',
  'К чеклисту чокографов': 'Open the Chocograph checklist',
  'Изучить заклинание можно с любого противника в списке. Используйте Eat ниже 25% HP или Cook в Trance ниже 50% HP.': 'Any listed enemy can teach the spell. Use Eat below 25% HP or Cook in Trance below 50% HP.',
  'Отмечайте карту и сокровище отдельно. Чтобы найти тайник, выберите нужный чокограф в меню игры.': 'Track each map and treasure separately. Select the Chocograph in the game menu before looking for its cache.',
  'Заклинание, противник или локация': 'Spell, enemy, or location',
  'Чокограф, место или награда': 'Chocograph, location, or reward',
  'Самое раннее получение': 'Earliest opportunity',
  'Противники и места встреч': 'Enemies and encounter locations',
  'Где выкопать карту': 'Where to dig up the map',
  'Где открыть сокровище': 'Where to open the treasure',
  'Способность для тайника': 'Ability for the treasure',
  'Награда': 'Reward',
  'Можно пропустить': 'Missable',
  'Браузер заблокировал сохранение редакции.': 'The browser blocked saving the selected edition.',
  'Браузер заблокировал сохранение отметок. Изменения действуют до перезагрузки.': 'The browser blocked saving progress. Changes will last until the page reloads.',
  'Для отметок и фильтров нужен JavaScript.': 'Enable JavaScript to check items and use filters.',
  'По этим фильтрам ничего не найдено.': 'No items match these filters.',
  'Сбросить фильтры': 'Reset filters',
  'Отметки хранятся в этом браузере. В названиях этапов и описаниях есть сюжетные спойлеры.': 'Progress is stored in this browser. Chapter titles and descriptions contain story spoilers.',
};
const t = text => language === 'en' ? english[text] ?? text : text;
const localized = values => values[language === 'en' ? 1 : 0];
initializeSiteLanguage(t);

const byId = id => document.getElementById(id);
const search = byId('search');
const version = byId('version');
const filterButtons = [...document.querySelectorAll('[data-toggle]')];
const mobile = matchMedia('(max-width: 790px)');
const filters = { missable: false, unfinished: false };
const checkPrefix = 'ff9:check:';
const editionKey = 'ff9:edition';
const typeKey = 'ff9:types';
const checked = new Map();
const inherited = new Map();
const typeControls = new Map();
const entrySteps = new Map(chapters.flatMap(chapter => chapter.entries.map(entry => [entry.id, subgoalsFor(entry.id)])));
const chapterViews = new Map();
const discViews = new Map();
const catalogViews = [];
const normalize = value => value.toLowerCase().replaceAll('ё', 'е').replace(/[’‘]/g, "'");

function stored(key) {
  try { return localStorage.getItem(key); }
  catch { return null; }
}

function store(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function readTypes() {
  try {
    const modes = JSON.parse(stored(typeKey)) ?? {};
    return new Map(Object.keys(categories).flatMap(id => (
      ['include', 'exclude'].includes(modes[id]) ? [[id, modes[id]]] : []
    )));
  } catch {
    return new Map();
  }
}

let typeFilters = readTypes();

function keysFor(step) {
  return step.ids ?? [step.id];
}

for (const [id, steps] of entrySteps) {
  if (steps.length === 0 || stored(checkPrefix + id) !== '1') continue;
  for (const key of steps.flatMap(keysFor)) inherited.set(key, true);
}

function isChecked(id) {
  if (!checked.has(id)) {
    const value = stored(checkPrefix + id);
    checked.set(id, value === null ? inherited.has(id) : value === '1');
  }
  return checked.get(id);
}

function writeChecks(ids, value) {
  const focused = document.activeElement?.closest('.entry');
  const panel = focused?.closest('[role=tabpanel]');
  let saved = true;
  for (const id of ids) {
    checked.set(id, value);
    if (!store(checkPrefix + id, value ? '1' : inherited.has(id) ? '0' : null)) saved = false;
  }
  byId('cookie-error').hidden = saved;
  refresh();
  if (focused?.hidden) {
    const next = [...focused.parentElement.children].find(item => !item.hidden);
    (next?.querySelector('input') || panel?.querySelector('input[type=search]'))?.focus();
  }
}

function renderCheck(input, ids) {
  const done = ids.filter(isChecked).length;
  input.checked = done === ids.length;
  input.indeterminate = done > 0 && done < ids.length;
}

function create(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
}

function sourceLink(key) {
  const [name, url] = sources[key];
  const link = create('a', 'entry-source', localized(name));
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function configureCheck(box, id, title) {
  box.type = 'checkbox';
  box.id = 'item-' + id;
  const label = create('label', 'entry-title', title);
  label.htmlFor = box.id;
  return label;
}

function makeSubgoals(steps, parentId) {
  const details = create('details', 'item-subgoals');
  const summary = create('summary', 'subgoals-summary');
  const list = create('ul', 'subgoal-list');
  summary.setAttribute('aria-describedby', parentId);
  const rows = steps.map(step => {
    const li = create('li');
    const label = create('label', 'subgoal-label');
    const input = create('input');
    const ids = keysFor(step);
    input.type = 'checkbox';
    input.addEventListener('change', () => writeChecks(ids, input.checked));
    label.append(input, create('span', '', localized(step.title)));
    li.append(label);
    list.append(li);
    return { input, ids };
  });
  details.append(summary, list);
  return {
    details,
    refresh() {
      for (const { input, ids } of rows) renderCheck(input, ids);
      const done = rows.filter(row => row.input.checked).length;
      summary.textContent = language === 'en' ? `${done}/${rows.length} subgoals` : `${done}/${rows.length} субцелей`;
    },
  };
}

function createEntry(entry) {
  const element = create('li', 'entry');
  const checkbox = create('input');
  const steps = entrySteps.get(entry.id);
  const ids = steps.length ? steps.flatMap(keysFor) : [entry.id];
  const info = create('div');
  const label = configureCheck(checkbox, entry.id, localized(entry.title));
  label.id = 'title-' + entry.id;
  const meta = create('div', 'meta');
  meta.append(create('span', 'tag', localized(categories[entry.category])));
  if (entry.deadline[0]) meta.append(create('span', 'tag missable', t('Можно пропустить')));
  if (entry.version) meta.append(create('span', 'tag version', t('Ремастер')));
  meta.append(create('span', 'tag', entry.location));
  info.append(label, meta, create('p', '', localized(entry.description)));
  if (entry.deadline[0]) info.append(create('p', 'deadline', localized(entry.deadline)));
  info.append(sourceLink(entry.source));
  const target = ['marsh-blue', 'end-blue'].includes(entry.id) ? 'blue-magic'
    : ['choco-open', 'choco-reef', 'ship-lagoon', 'choco-deep', 'choco-air', 'end-cgraphs'].includes(entry.id) ? 'chocographs' : '';
  if (target) {
    const link = create('a', 'catalog-link', t(target === 'blue-magic' ? 'К чеклисту синей магии' : 'К чеклисту чокографов'));
    link.href = '#' + target;
    link.addEventListener('click', () => {
      showTab(target);
      tabs.find(tab => tab.getAttribute('aria-controls') === target).focus();
    });
    info.append(link);
  }
  const subgoals = steps.length ? makeSubgoals(steps, label.id) : null;
  if (subgoals) info.append(subgoals.details);
  element.append(checkbox, info);
  const subgoalText = normalize(steps.flatMap(step => step.title).join(' '));
  const haystack = normalize([entry.location, ...entry.title, ...entry.description,
    ...entry.deadline, ...categories[entry.category], subgoalText].join(' '));
  checkbox.addEventListener('change', () => {
    writeChecks(ids, checkbox.checked);
  });
  return { element, checkbox, entry, haystack, subgoals, subgoalText, ids };
}

function createDisc(disc) {
  const title = language === 'en' ? 'Disc ' + disc : 'Диск ' + disc;
  const heading = create('h2', 'disc-title', title);
  const navHeading = create('strong', 'disc-nav', title);
  byId('chapters').append(heading);
  byId('chapter-nav').append(navHeading);
  const view = { heading, navHeading, chapters: [] };
  discViews.set(disc, view);
  return view;
}

function createChapter(chapter, index) {
  const disc = discViews.get(chapter.disc) ?? createDisc(chapter.disc);
  const section = create('details', 'chapter');
  section.id = chapter.id;
  section.open = index === 0;
  const heading = create('summary');
  const title = localized(chapter.title);
  const count = create('span', 'chapter-count');
  heading.append(create('span', 'chapter-number', String(index + 1).padStart(2, '0')),
    create('strong', 'chapter-title', title), count);
  const entries = chapter.entries.map(createEntry);
  const items = create('ul', 'items');
  items.append(...entries.map(row => row.element));
  section.append(heading, create('p', 'chapter-note', localized(chapter.note)), items);
  byId('chapters').append(section);
  const link = create('a', '', title);
  link.href = '#' + chapter.id;
  const navCount = create('small');
  link.append(navCount);
  link.addEventListener('click', () => {
    showTab('route');
    section.open = true;
    if (mobile.matches) byId('navigation').open = false;
  });
  byId('chapter-nav').append(link);
  const view = { section, entries, count, navCount, link };
  disc.chapters.push(view);
  chapterViews.set(chapter.id, view);
}

function summaryCount(done, total) {
  return language === 'en' ? `${done} of ${total} checked` : `${done} из ${total} отмечено`;
}

function renderTypes() {
  const include = [...typeFilters.values()].filter(mode => mode === 'include').length;
  const exclude = typeFilters.size - include;
  byId('type-summary').textContent = [
    include && `${t('Показать').toLowerCase()} ${include}`,
    exclude && `${t('Скрыть').toLowerCase()} ${exclude}`,
  ].filter(Boolean).join(' · ') || t('Все категории');
  byId('reset-types').disabled = typeFilters.size === 0;
  for (const [id, control] of typeControls) {
    control.value = typeFilters.get(id) ?? '';
    control.setAttribute('value', control.value);
  }
  return include > 0;
}

function persistTypes() {
  byId('type-storage-error').hidden = store(typeKey, JSON.stringify(Object.fromEntries(typeFilters)));
  refresh(true);
}

function catalogField(label, content) {
  const field = create('p', 'catalog-field');
  field.append(create('strong', '', t(label)), ' · ' + content);
  return field;
}

function createCatalogItem(item, spells) {
  const element = create('li', 'entry');
  const checkbox = create('input');
  const title = spells ? item.title : `#${item.number} ${item.title}`;
  const label = configureCheck(checkbox, item.id, title);
  label.id = 'title-' + item.id;
  const info = create('div');
  info.append(label);
  let details;
  let subgoals;
  let searchable;
  let ids = [item.id];
  if (spells) {
    info.append(catalogField('Самое раннее получение', localized(item.earliest) + ' · ' + item.first));
    details = create('details');
    const summary = create('summary', '', t('Противники и места встреч'));
    summary.setAttribute('aria-describedby', label.id);
    const list = create('ul', 'enemy-list');
    for (const [enemy, place, ru, en] of item.enemies) {
      const row = create('li');
      const note = ru ? ' · ' + localized([ru, en]) : '';
      row.append(create('strong', '', enemy), create('span', '', place + note));
      list.append(row);
    }
    details.append(summary, list);
    info.append(details);
    searchable = [...item.earliest, item.first, ...item.enemies.flat()];
  } else {
    info.append(catalogField('Где выкопать карту', localized(item.dig)),
      catalogField('Где открыть сокровище', localized(item.spot)),
      catalogField('Способность для тайника', item.ability), catalogField('Награда', item.reward));
    const steps = chocographSteps(item);
    ids = steps.flatMap(keysFor);
    subgoals = makeSubgoals(steps, label.id);
    info.append(subgoals.details);
    searchable = [...item.dig, ...item.spot, item.ability, item.reward];
  }
  checkbox.addEventListener('change', () => writeChecks(ids, checkbox.checked));
  element.append(checkbox, info);
  return { element, checkbox, ids, details, subgoals, haystack: normalize([title, ...searchable].join(' ')) };
}

function makeCatalog({ id, title, intro, placeholder, list, source, secondSource, spells }) {
  const panel = byId(id);
  const input = create('input');
  input.type = 'search';
  input.placeholder = t(placeholder);
  input.setAttribute('aria-label', t(placeholder));
  const searchLabel = create('label', 'search');
  searchLabel.append(input);
  const unfinished = create('button', 'chip', t('Не выполнено'));
  unfinished.type = 'button';
  unfinished.setAttribute('aria-pressed', 'false');
  const fields = create('div', 'fields');
  fields.append(searchLabel, unfinished);
  const count = create('p', 'summary-line');
  count.setAttribute('aria-live', 'polite');
  const empty = create('p', 'empty', t('По этим фильтрам ничего не найдено.'));
  const items = create('ul', 'items catalog-list');
  const entries = list.map(item => createCatalogItem(item, spells));
  items.append(...entries.map(row => row.element));
  const refs = create('div', 'catalog-sources');
  refs.append(sourceLink(source), sourceLink(secondSource));
  panel.append(create('h2', '', t(title)), create('p', 'catalog-intro', t(intro)), fields, count, items, empty, refs);
  const view = { input, unfinished, count, empty, entries };
  input.addEventListener('input', () => refreshCatalog(view, true));
  unfinished.addEventListener('click', () => {
    unfinished.setAttribute('aria-pressed', String(unfinished.getAttribute('aria-pressed') !== 'true'));
    refreshCatalog(view);
  });
  catalogViews.push(view);
}

function refreshCatalog({ input, unfinished, count, empty, entries }, reveal = false) {
  const terms = normalize(input.value).trim().split(/\s+/).filter(Boolean);
  let done = 0;
  let shown = 0;
  for (const { element, checkbox, ids, details, subgoals, haystack } of entries) {
    renderCheck(checkbox, ids);
    subgoals?.refresh();
    if (checkbox.checked) done++;
    const matches = terms.every(term => haystack.includes(term))
      && (!checkbox.checked || unfinished.getAttribute('aria-pressed') !== 'true');
    if (details && reveal && terms.length && matches) details.open = true;
    element.hidden = !matches;
    if (matches) shown++;
  }
  count.textContent = summaryCount(done, entries.length);
  empty.hidden = shown > 0;
}

function refresh(reveal = false) {
  const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
  const hasIncludes = renderTypes();
  const filtering = terms.length || filters.missable || filters.unfinished || typeFilters.size;
  let done = 0;
  let total = 0;
  let shown = 0;
  for (const { section, entries, count, navCount, link } of chapterViews.values()) {
    let chapterShown = 0;
    let chapterTotal = 0;
    let chapterDone = 0;
    for (const { element, checkbox, entry, haystack, subgoals, subgoalText, ids } of entries) {
      renderCheck(checkbox, ids);
      subgoals?.refresh();
      const allowed = version.value !== 'ps1' || !entry.version;
      if (allowed) {
        chapterTotal++;
        if (checkbox.checked) chapterDone++;
      }
      const mode = typeFilters.get(entry.category);
      const matches = allowed && (!filters.missable || entry.deadline[0])
        && (!filters.unfinished || !checkbox.checked) && mode !== 'exclude' && (!hasIncludes || mode === 'include')
        && terms.every(term => haystack.includes(term));
      element.hidden = !matches;
      if (reveal && matches && subgoals && terms.length && terms.every(term => subgoalText.includes(term))) {
        subgoals.details.open = true;
      }
      if (matches) chapterShown++;
    }
    section.hidden = link.hidden = chapterShown === 0;
    if (reveal && filtering && chapterShown) section.open = true;
    count.textContent = navCount.textContent = chapterDone + ' / ' + chapterTotal;
    done += chapterDone;
    total += chapterTotal;
    shown += chapterShown;
  }
  for (const { heading, navHeading, chapters: views } of discViews.values()) {
    heading.hidden = navHeading.hidden = views.every(view => view.section.hidden);
  }
  byId('progress').max = total || 1;
  byId('progress').value = done;
  byId('percent').textContent = Math.round(total ? done / total * 100 : 0) + '%';
  byId('total').textContent = summaryCount(done, total);
  byId('status').textContent = language === 'en' ? `Showing ${shown} of ${total}` : `Показано ${shown} из ${total}`;
  byId('empty').hidden = shown !== 0;
  for (const catalog of catalogViews) refreshCatalog(catalog);
}

const tabs = [...document.querySelectorAll('.checklist-tabs [role=tab]')];
for (const tab of tabs) {
  tab.addEventListener('click', () => showTab(tab.getAttribute('aria-controls')));
}
document.querySelector('.checklist-tabs').addEventListener('keydown', event => {
  const index = tabs.indexOf(event.target);
  if (index < 0) return;
  const offsets = { ArrowLeft: -1, ArrowRight: 1, Home: -index, End: tabs.length - 1 - index };
  if (offsets[event.key] === undefined) return;
  event.preventDefault();
  const target = tabs[(index + offsets[event.key] + tabs.length) % tabs.length];
  target.focus();
  target.click();
});

function showTab(destination) {
  for (const tab of tabs) {
    const id = tab.getAttribute('aria-controls');
    const selected = id === destination;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    byId(id).hidden = !selected;
  }
}

function followHash() {
  const hash = location.hash.slice(1);
  showTab(['blue-magic', 'chocographs'].includes(hash) ? hash : 'route');
  const current = chapterViews.get(hash);
  if (current && !current.section.hidden) current.section.open = true;
  for (const view of chapterViews.values()) {
    if (view === current) view.link.setAttribute('aria-current', 'location');
    else view.link.removeAttribute('aria-current');
  }
}

const edition = stored(editionKey);
version.value = ['ps1', 'remaster'].includes(edition) ? edition : 'all';
chapters.forEach(createChapter);
for (const [id, title] of Object.entries(categories)) {
  const label = create('label', 'type-option');
  const control = create('select');
  control.dataset.category = id;
  control.add(new Option(t('Без фильтра'), ''));
  control.add(new Option(t('Показать'), 'include'));
  control.add(new Option(t('Скрыть'), 'exclude'));
  control.addEventListener('change', () => {
    if (control.value) typeFilters.set(id, control.value);
    else typeFilters.delete(id);
    persistTypes();
  });
  label.append(create('span', '', localized(title)), control);
  byId('type-options').append(label);
  typeControls.set(id, control);
}
makeCatalog({
  id: 'blue-magic', title: 'Синяя магия', spells: true, list: blueMagic,
  intro: 'Изучить заклинание можно с любого противника в списке. Используйте Eat ниже 25% HP или Cook в Trance ниже 50% HP.',
  placeholder: 'Заклинание, противник или локация', source: 'blueRoster', secondSource: 'blueEarly',
});
makeCatalog({
  id: 'chocographs', title: 'Чокографы', list: chocographs,
  intro: 'Отмечайте карту и сокровище отдельно. Чтобы найти тайник, выберите нужный чокограф в меню игры.',
  placeholder: 'Чокограф, место или награда', source: 'choco', secondSource: 'chocoSites',
});
Object.keys(sources).forEach(key => byId('source-links').append(sourceLink(key)));
if (mobile.matches) byId('navigation').open = false;
search.addEventListener('input', () => refresh(true));
version.addEventListener('change', () => {
  byId('edition-cookie-error').hidden = store(editionKey, version.value);
  refresh(true);
});
filterButtons.forEach(button => button.addEventListener('click', () => {
  const key = button.dataset.toggle;
  filters[key] = !filters[key];
  button.setAttribute('aria-pressed', String(filters[key]));
  refresh(true);
}));
byId('reset-types').addEventListener('click', () => {
  typeFilters.clear();
  persistTypes();
  byId('type-filter').querySelector('summary').focus();
});
byId('clear').addEventListener('click', () => {
  search.value = '';
  for (const button of filterButtons) {
    filters[button.dataset.toggle] = false;
    button.setAttribute('aria-pressed', 'false');
  }
  typeFilters.clear();
  persistTypes();
  search.focus();
});
addEventListener('hashchange', followHash);
addEventListener('storage', event => {
  if (event.storageArea !== localStorage) return;
  if (event.key === null || event.key === editionKey) {
    version.value = ['ps1', 'remaster'].includes(event.newValue) ? event.newValue : 'all';
  }
  if (event.key === null || event.key === typeKey) typeFilters = readTypes();
  if (event.key === null) {
    checked.clear();
    inherited.clear();
  } else if (event.key.startsWith(checkPrefix)) {
    checked.delete(event.key.slice(checkPrefix.length));
  } else if (event.key !== editionKey && event.key !== typeKey) {
    return;
  }
  refresh();
});
refresh();
followHash();
