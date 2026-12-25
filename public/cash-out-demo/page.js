const $ = (selector) => document.querySelector(selector);
const form = $('form');
const url = new URL(location);
const START = '2018-08-31';

const percent = (x, digits = 0) => `${(100 * x).toFixed(digits)}%`;
// small spend areas can be off by a multiple of what was paid
const error = (x) => (x > 3 ? 'over 300%' : percent(x));
const whole = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 });
const compact = (x) => {
  const size = Math.abs(x);
  if (size >= 1e6) return `${(x / 1e6).toFixed(size >= 1e7 ? 1 : 2)}m`;
  if (size >= 1e4) return `${whole.format(x / 1e3)}k`;
  return whole.format(x);
};

const utc = (day) => new Date(`${day}T00:00:00Z`);
const write = (date, options) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...options }).format(date).replace(/Sept\b/, 'Sep');
// the log calls them vendorID_0136
const name = (id) => id.replace(/^vendorID_/, 'Vendor ');
const longDate = (day) => write(utc(day), { day: 'numeric', month: 'long', year: 'numeric' });

function weekLabel(day, week) {
  const from = utc(day);
  from.setUTCDate(from.getUTCDate() + 7 * (week - 1) + 1);
  const to = new Date(from);
  to.setUTCDate(to.getUTCDate() + 6);
  const sameMonth = from.getUTCMonth() === to.getUTCMonth();
  const start = write(from, sameMonth ? { day: 'numeric' } : { day: 'numeric', month: 'short' });
  return `${start}–${write(to, { day: 'numeric', month: 'short' })}`;
}

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const rowHead = (...children) => el('th', { scope: 'row' }, ...children);

// export.py writes a copy of this page that reads stored results instead of asking the app
const stored = 'stored' in document.documentElement.dataset;
const files = {};
const file = (name) => (files[name] ??= fetch(`data/${name}.json`).then((response) => response.json()));

async function getStored(path, { day, area, method }) {
  if (path !== 'plan' && path !== 'accuracy') return file(path);
  const { areas } = await file('options');
  const results = await file(`area-${area ? areas.indexOf(area) + 1 : 0}`);
  return path === 'plan' ? results.plan[day][method] : results.accuracy;
}

async function get(path, params = {}) {
  if (stored) return getStored(path, params);
  const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value));
  const response = await fetch(`api/${path}?${query}`);
  if (response.ok) return response.json();
  const body = await response.json().catch(() => ({}));
  throw new Error(typeof body.detail === 'string' ? body.detail : 'The page could not load its data. Reload to try again.');
}

function bar({ planned, actual }, max) {
  const part = (kind, value) => {
    const node = el('i', { className: kind });
    node.style.width = `${(100 * value) / max}%`;
    return node;
  };
  const parts = [];
  if (Math.min(planned, actual) > 0) parts.push(part('paid', Math.min(planned, actual)));
  if (planned > actual) parts.push(part('missed', planned - actual));
  if (actual > planned) parts.push(part('surprise', actual - planned));
  return el('div', { className: 'bar' }, ...parts);
}

function showPlan(plan, { day, area }) {
  const max = Math.max(...plan.weeks.flatMap((w) => [w.planned, w.actual]), 1);
  const sum = (key) => plan.weeks.reduce((total, week) => total + week[key], 0);

  $('#weeks tbody').replaceChildren(
    ...plan.weeks.map((week) =>
      el('tr', {}, rowHead(weekLabel(day, week.week)), el('td', {}, bar(week, max)),
        el('td', {}, compact(week.planned)), el('td', {}, compact(week.actual))),
    ),
  );
  $('#weeks tfoot').replaceChildren(
    el('tr', {}, rowHead('Eight weeks'), el('td'),
      el('td', {}, el('output', {}, compact(sum('planned')))), el('td', {}, el('output', {}, compact(sum('actual'))))),
  );

  $('#summary').textContent = plan.items
    ? `On ${longDate(day)}, ${whole.format(plan.items)} invoice items${area ? ` in ${area}` : ''} were open. ` +
      `${percent(sum('planned') / (plan.open_value || 1))} of their value was planned for the next eight weeks` +
      (plan.error === null ? '.' : `, and the weeks were off by ${error(plan.error)} in total.`)
    : `On ${longDate(day)}, no invoices${area ? ` in ${area}` : ''} were open. Choose another date or spend area.`;

  $('#wrong').hidden = !plan.vendors.length;
  $('#wrong tbody').replaceChildren(
    ...plan.vendors.map((v) =>
      el('tr', {}, rowHead(name(v.vendor)), el('td', {}, `${compact(Math.abs(v.gap))} ${v.gap > 0 ? 'planned, not paid' : 'paid, not planned'}`)),
    ),
  );
}

const RULES = [['by_days', 'days'], ['by_next_run', 'next'], ['by_vendor_run', 'vendor']];

function showAccuracy(all, area) {
  const rows = all.filter((r) => RULES.every(([rule]) => r[rule] != null));
  const mean = (rule) => error(rows.reduce((total, r) => total + r[rule], 0) / rows.length);
  $('#november').hidden = Boolean(area);
  $('#accuracy figure').hidden = !rows.length;
  $('#verdict').textContent = rows.length
    ? `Average error over ${rows.length} ${rows.length > 1 ? 'Fridays' : 'Friday'}: ${mean('by_days')} when counting days, ${mean('by_next_run')} when moving each invoice to the next payment run, ${mean('by_vendor_run')} with the vendor’s usual run.`
    : 'Nothing was paid in this selection, so there is nothing to compare.';
  if (!rows.length) return;

  // a few tiny spend areas would otherwise flatten everything else
  const top = Math.min(3, Math.max(1.25, ...rows.flatMap((r) => RULES.map(([rule]) => r[rule]))));
  const x = (i) => (rows.length > 1 ? (100 * i) / (rows.length - 1) : 50);
  const y = (value) => 100 - (100 * Math.min(value, top)) / top;
  const svg = (tag, attributes) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  };
  const lines = svg('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
  lines.append(...RULES.map(([rule, kind]) =>
    svg('polyline', { class: kind, points: rows.map((r, i) => `${x(i)},${y(r[rule])}`).join(' ') })));

  const grid = [0, 0.5, 1, 2, 3].filter((value) => value <= top).map((value) => {
    const line = el('span', { className: 'level' }, percent(value));
    line.style.top = `${y(value)}%`;
    return line;
  });
  const cursor = el('i', { className: 'cursor' });
  const pick = (i) => {
    const r = rows[i];
    cursor.style.left = `${x(i)}%`;
    $('#read').textContent =
      `${longDate(r.day)}: ${error(r.by_days)} by days, ${error(r.by_next_run)} by next run, ${error(r.by_vendor_run)} by usual run`;
  };
  const field = el('div', { className: 'area' }, ...grid, lines, cursor);
  field.addEventListener('pointermove', (event) => {
    const box = field.getBoundingClientRect();
    const share = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    pick(Math.round(share * (rows.length - 1)));
  });
  const months = rows.flatMap((r, i) => {
    if (i && rows[i - 1].day.slice(0, 7) === r.day.slice(0, 7)) return [];
    if (!i && rows[1]?.day.slice(0, 7) !== r.day.slice(0, 7)) return [];
    const label = el('span', {}, write(utc(r.day), { month: 'short' }));
    label.style.left = `${x(i)}%`;
    return [label];
  });
  $('#errors').replaceChildren(field, el('div', { className: 'months', ariaHidden: 'true' }, ...months));
  pick(Math.max(0, rows.findIndex((r) => r.day === form.day.value)));

  $('#figures tbody').replaceChildren(
    ...rows.map((r) => el('tr', {}, rowHead(longDate(r.day)), ...RULES.map(([rule]) => el('td', {}, error(r[rule]))))),
  );
}

function showDays(days) {
  const total = days.reduce((sum, d) => sum + d.value, 0);
  const largest = days.toSorted((a, b) => b.value - a.value);
  const top = largest.slice(0, 12).reduce((sum, d) => sum + d.value, 0);
  $('#finding').textContent = `${percent(top / total)} of the value was cleared on 12 days`;

  const first = utc(`${days[0].day.slice(0, 7)}-01`);
  const last = utc(days.at(-1).day);
  const span = (last - first) / 864e5 + 1;
  const place = (date) => `${(100 * (date - first)) / 864e5 / span}%`;
  const describe = (d) => `${longDate(d.day)}: ${compact(d.value)}, ${percent(d.value / total, 1)} of all payments`;
  const pick = (d) => ($('#picked').textContent = describe(d));

  const bars = days.map((d) => {
    const node = el('i', { className: largest.indexOf(d) < 12 ? 'large' : '', title: describe(d), onpointerenter: () => pick(d) });
    node.style.left = place(utc(d.day));
    node.style.height = `${(100 * d.value) / largest[0].value}%`;
    return node;
  });
  const months = [];
  for (const m = new Date(first); m <= last; m.setUTCMonth(m.getUTCMonth() + 1)) {
    const label = el('span', {}, write(m, { month: 'short' }));
    label.style.left = place(m);
    months.push(label);
  }
  $('#days').replaceChildren(
    el('div', { className: 'plot', role: 'img', ariaLabel: `Payments per day. The largest: ${largest.slice(0, 5).map(describe).join('; ')}` }, ...bars),
    el('div', { className: 'months', ariaHidden: 'true' }, ...months),
  );
  pick(largest[0]);
}

function showEarly(vendors) {
  const max = Math.max(...vendors.map((v) => v.peer_days), 1);
  const days = (value, label) => {
    const line = el('span');
    line.style.setProperty('--f', value / max);
    return el('div', { className: 'days' }, line, `${whole.format(value)} ${label}`);
  };
  $('#vendors tbody').replaceChildren(
    ...vendors.map((v) =>
      el('tr', {}, rowHead(el('b', {}, name(v.vendor)), el('small', {}, v.spend_area)),
        el('td', {}, days(v.median_days, 'days'), days(v.peer_days, 'for others')),
        el('td', {}, percent(v.value_share, 1))),
    ),
  );
}

const choice = () => Object.fromEntries(new FormData(form));
let latest = 0;

async function update() {
  const mine = ++latest;
  const chosen = choice();
  const [plan, errors] = await Promise.all([
    get('plan', chosen),
    get('accuracy', { area: chosen.area }),
  ]);
  if (mine !== latest) return;
  showPlan(plan, chosen);
  showAccuracy(errors, chosen.area);
  for (const [key, value] of Object.entries(chosen)) value ? url.searchParams.set(key, value) : url.searchParams.delete(key);
  history.replaceState(null, '', url);
}

function fail(error) {
  $('#problem').textContent = error.message;
  $('#problem').hidden = false;
  document.querySelectorAll('section').forEach((section) => (section.hidden = true));
}

form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('change', () => update().catch(fail));

try {
  const { days, areas } = await get('options');
  form.day.append(...days.toReversed().map((day) => el('option', { value: day }, longDate(day))));
  form.area.append(...areas.map((area) => el('option', { value: area }, area)));
  form.day.value = days.includes(START) ? START : days.at(-1);
  for (const [key, allowed] of [['day', days], ['area', areas], ['method', ['by_days', 'by_next_run', 'by_vendor_run']]]) {
    const wanted = url.searchParams.get(key);
    if (allowed.includes(wanted)) form[key].value = wanted;
  }
  await update();
  showDays(await get('days'));
  showEarly(await get('early'));
} catch (error) {
  fail(error);
}
