import { bindFilters, categoryFilter, element, normalize, pressed, termsFor } from './checklist-ui.js?v=shared-2';

export function mountCatalog(panel, {
  game, t, getRows, isChecked, onChange, heading = 'Сценки', introText,
  placeholder = 'Номер, название или локация', sourceLabel = 'Условие в указателе', categories,
}) {
  const create = (tag, css, text) => element(tag, css, text === undefined ? undefined : t(text));
  const title = create('h2', '', heading);
  const intro = create('p', 'catalog-intro', introText ?? 'Отметки общие с маршрутом. Выберите сюжетный этап, чтобы перейти к окну просмотра.');
  const fields = create('div', 'fields');
  const search = create('input');
  search.type = 'search';
  search.placeholder = t(placeholder);
  search.setAttribute('aria-label', search.placeholder);
  const label = create('label', 'search');
  label.append(search);
  const missable = create('button', 'chip filter', 'Пропускаемое');
  const unfinished = create('button', 'chip filter', 'Не выполнено');
  missable.type = unfinished.type = 'button';
  fields.append(label, missable, unfinished);
  const status = create('p', 'summary-line');
  status.setAttribute('role', 'status');
  const warning = create('p', 'notice storage-notice', 'Браузер заблокировал сохранение. Изменения действуют до перезагрузки.');
  warning.setAttribute('role', 'status');
  warning.hidden = true;
  const list = create('ul', 'items catalog-list');
  const empty = create('p', 'empty', 'По этим фильтрам ничего не найдено.');
  panel.append(title, intro, fields);
  let types;
  if (categories) {
    const details = create('details', 'type-filter');
    const summary = create('summary', '', 'Категории');
    summary.append(create('span', 'type-summary'));
    const content = create('div', 'type-filter-content');
    const options = create('div', 'type-options');
    options.setAttribute('role', 'group');
    options.setAttribute('aria-label', t('Фильтры по категориям'));
    const reset = create('button', 'chip filter', 'Сбросить категории');
    reset.type = 'button';
    content.append(options, reset);
    details.append(summary, content);
    panel.append(details);
    types = categoryFilter(`${game}:categories:${panel.id}`, categories, {
      t, panel: details, onError: storageError, onChange: applyFilters,
    });
  }
  panel.append(status, warning, list, empty);

  function storageError() { warning.hidden = false; }
  let rows;
  let target = '';
  bindFilters(`${game}:filters:${panel.id}`, { search, toggles: { missable, unfinished }, onError: storageError, onChange: applyFilters });

  function applyFilters() {
    target = '';
    render();
  }

  function render() {
    const terms = termsFor(search.value);
    let done = 0;
    let shown = 0;
    for (const row of rows) {
      row.input.checked = isChecked(row.key);
      if (row.input.checked) done++;
      const matches = row.line.id === target || ((!pressed(unfinished) || !row.input.checked)
        && (!pressed(missable) || row.missable) && (!types || types.matches(row.category))
        && terms.every(term => row.text.includes(term)));
      row.line.hidden = !matches;
      if (matches) shown++;
    }
    status.textContent = `${t('{done} из {total} отмечено', { done, total: rows.length })} · ${t('Показано {shown} из {total}', { shown, total: rows.length })}`;
    empty.hidden = shown > 0;
  }

  function setEdition() {
    rows = getRows().map(entry => {
      const { id, number, title, place, condition, deadline, chapter, source } = entry;
      const line = create('li', 'entry');
      line.id = `${panel.id}-${id}`;
      const input = create('input');
      input.type = 'checkbox';
      input.id = `${panel.id}-check-${id}`;
      const name = element('label', 'entry-title', title);
      name.htmlFor = input.id;
      const meta = create('div', 'meta');
      if (entry.category) meta.append(element('span', 'tag', categories[entry.category]));
      if (place) meta.append(element('span', 'tag', place));
      const info = create('div');
      info.append(name);
      if (meta.childElementCount) info.append(meta);
      if (condition) info.append(element('p', '', condition));
      if (deadline) info.append(element('p', 'deadline', deadline));
      if (entry.alternative) info.append(element('p', '', entry.alternative));
      const refs = create('div', 'catalog-sources');
      if (entry.routeHref) {
        const route = element('a', 'catalog-link route-reference', chapter);
        route.href = entry.routeHref;
        refs.append(route);
      }
      if (source) {
        const link = create('a', 'entry-source', sourceLabel);
        link.href = source;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        refs.append(link);
      }
      if (refs.childElementCount) info.append(refs);
      line.append(input, info);
      input.addEventListener('change', () => {
        if (!onChange(entry, input.checked)) storageError();
        render();
        if (line.hidden) search.focus({ preventScroll: true });
      });
      const text = normalize([number, title, place, condition, deadline, chapter, entry.search, entry.alternative, categories?.[entry.category]].join(' '));
      return { key: entry.key ?? id, line, input, text, missable: entry.missable, category: entry.category };
    });
    list.replaceChildren(...rows.map(row => row.line));
    render();
  }

  setEdition();
  return {
    render, setEdition,
    follow(hash) {
      target = hash;
      render();
      if (hash) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: 'start' }));
    },
  };
}
