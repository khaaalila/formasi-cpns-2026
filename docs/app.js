const messages = {
  id: {
    title: 'Temukan formasi CASN 2026',
    intro: 'Temukan formasi lintas instansi sesuai pendidikan dan lokasi penempatan Anda.',
    skip: 'Lewati', screen: 'Screening awal', optional: 'Semua isian opsional.',
    filters: 'Filter formasi', live: 'Hasil diperbarui saat filter diubah.',
    reset: 'Reset filter', education: 'Pendidikan / jurusan', age: 'Usia',
    location: 'Lokasi penempatan', type: 'Jenis formasi', allTypes: 'Semua jenis',
    educationHint: 'Ketik jurusan', ageHint: 'Contoh: 25', locationHint: 'Ketik lokasi',
    view: 'Lihat Formasi', loading: 'Memuat data BKN…', failed: 'Data gagal dimuat. Muat ulang halaman untuk mencoba lagi.',
    results: 'Daftar formasi', savedList: 'Tersimpan', search: 'Cari formasi',
    searchHint: 'Jabatan, pendidikan, lokasi, atau instansi', sort: 'Urutkan',
    sourceOrder: 'Urutan data BKN', quotaOrder: 'Kuota terbesar', count: 'Formasi',
    agencies: 'Instansi', quota: 'Total kuota', quotaNote: 'Gunakan kuota untuk membandingkan formasi. Data jumlah pelamar belum tersedia.',
    previous: 'Sebelumnya', next: 'Berikutnya', official: 'Daftar formasi resmi SSCASN',
    close: 'Tutup', snapshot: 'Data BKN per', details: 'Lihat detail', save: 'Simpan',
    unsave: 'Hapus dari simpanan', requirements: 'Persyaratan', income: 'Kisaran penghasilan',
    years: 'tahun', missing: 'Tidak tersedia', required: 'Wajib', optionalItem: 'Opsional',
    empty: 'Tidak ada formasi yang cocok. Coba ubah pencarian atau reset filter.',
    emptySaved: 'Belum ada formasi yang disimpan.', remove: 'Hapus filter', page: 'Halaman', of: 'dari',
    minimum: 'Minimum', maximum: 'Maksimum'
  },
  en: {
    title: 'Find CASN 2026 vacancies',
    intro: 'Explore vacancies across agencies by education and placement location.',
    skip: 'Skip', screen: 'Eligibility screening', optional: 'All fields are optional.',
    filters: 'Vacancy filters', live: 'Results update as you change filters.',
    reset: 'Reset filters', education: 'Education / major', age: 'Age',
    location: 'Placement location', type: 'Vacancy type', allTypes: 'All types',
    educationHint: 'Type a major', ageHint: 'Example: 25', locationHint: 'Type a location',
    view: 'View Vacancies', loading: 'Loading BKN data…', failed: 'Unable to load the data. Reload the page to try again.',
    results: 'Vacancies', savedList: 'Saved', search: 'Search vacancies',
    searchHint: 'Job title, education, location, or agency', sort: 'Sort by',
    sourceOrder: 'BKN data order', quotaOrder: 'Highest quota', count: 'Vacancies',
    agencies: 'Agencies', quota: 'Total openings', quotaNote: 'Use the number of openings to compare vacancies. Applicant counts are unavailable.',
    previous: 'Previous', next: 'Next', official: 'Official SSCASN vacancies',
    close: 'Close', snapshot: 'BKN data as of', details: 'View details', save: 'Save',
    unsave: 'Remove from saved', requirements: 'Requirements', income: 'Income range',
    years: 'years', missing: 'Not available', required: 'Required', optionalItem: 'Optional',
    empty: 'No matching vacancies. Try changing your search or resetting the filters.',
    emptySaved: 'You have no saved vacancies yet.', remove: 'Remove filter', page: 'Page', of: 'of',
    minimum: 'Minimum', maximum: 'Maximum'
  }
};

const $ = id => document.getElementById(id);
const getStored = key => {
  try { return JSON.parse(localStorage.getItem('casn2026.' + key)); }
  catch { return null; }
};
const store = (key, value) => {
  try { localStorage.setItem('casn2026.' + key, JSON.stringify(value)); }
  catch { /* Keep the current session usable when storage is unavailable. */ }
};
const savedIds = getStored('saved');
const saved = new Set(Array.isArray(savedIds) ? savedIds : []);
let language = getStored('lang') === 'en' ? 'en' : 'id';
let snapshot;
let overview;
let rows = [];
let browsing = false;
let savedOnly = false;
let page = 0;
let currentDetail;
const pageSize = 24;
const fields = ['education', 'age', 'location', 'type'];
const normalize = value => (value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
const splitEducation = value => (value ?? '').split(' | ').map(item => item.trim()).filter(Boolean);
const t = key => messages[language][key];
const locale = () => language === 'id' ? 'id-ID' : 'en-US';
const number = value => new Intl.NumberFormat(locale()).format(value);
const fmtDate = value => new Intl.DateTimeFormat(locale(), {
  dateStyle: 'long', timeZone: 'UTC'
}).format(new Date(value));

function element(parent, tag, value, className) {
  const node = document.createElement(tag);
  if (value != null) node.textContent = value;
  if (className) node.className = className;
  parent.append(node);
  return node;
}

function translate() {
  document.documentElement.lang = language;
  document.title = t('title');
  $('filter-title').dataset.t = browsing ? 'filters' : 'screen';
  $('filter-help').dataset.t = browsing ? 'live' : 'optional';
  document.querySelectorAll('[data-t]').forEach(node => {
    node.textContent = t(node.dataset.t);
  });
  document.querySelectorAll('[data-placeholder]').forEach(node => {
    node.placeholder = t(node.dataset.placeholder);
  });
  document.querySelectorAll('[data-lang]').forEach(node => {
    node.setAttribute('aria-pressed', node.dataset.lang === language);
  });
  if (snapshot) {
    $('snapshot').textContent = t('snapshot') + ' ' + fmtDate(snapshot);
    renderStats($('overview'), overview, true);
  }
  if (browsing) render();
  if ($('detail').open) renderDetail();
}
document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => {
    language = button.dataset.lang;
    store('lang', language);
    translate();
  });
});

const optionValues = {};
function populateOptions(id, values, tag) {
  const options = [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'id'));
  optionValues[id] = new Set(options.map(normalize));
  const target = $(id + (tag === 'list' ? '-options' : ''));
  options.forEach(value => { element(target, 'option', value).value = value; });
}

function filterRows() {
  const education = normalize($('education').value);
  const location = normalize($('location').value);
  const type = $('type').value;
  const age = $('age').validity.valid ? $('age').valueAsNumber : NaN;
  const terms = normalize($('search').value).split(' ').filter(Boolean);
  const exactEducation = optionValues.education.has(education);
  const exactLocation = optionValues.location.has(location);
  const matching = rows.filter(row => (
    (!savedOnly || saved.has(row.id)) &&
    (!type || row.jenis_formasi === type) &&
    (!education || row.educationKeys.some(key => exactEducation ? key === education : key.includes(education))) &&
    (!location || (exactLocation ? row.locationKey === location : row.locationKey.includes(location))) &&
    (Number.isNaN(age) || ((row.usia_min == null || age >= row.usia_min) &&
      (row.usia_max == null || age <= row.usia_max))) &&
    terms.every(term => row.searchKey.includes(term))
  ));
  return $('sort').value === 'quota' ? matching.sort((a, b) => b.jumlah - a.jumlah) : matching;
}

function showResults() {
  browsing = true;
  $('skip').hidden = true;
  $('apply').hidden = true;
  $('reset').hidden = false;
  $('results').hidden = false;
  translate();
  $('results-title').focus();
}

function updateResults() {
  page = 0;
  if (browsing) render();
}

function resetFilters() {
  $('filter-form').reset();
  $('search').value = '';
  updateResults();
}
$('filter-form').addEventListener('submit', event => {
  event.preventDefault();
  if (snapshot) showResults();
});
$('skip').addEventListener('click', () => {
  resetFilters();
  showResults();
});
$('reset').addEventListener('click', resetFilters);
[...fields, 'search', 'sort'].forEach(id => $(id).addEventListener('input', updateResults));
$('saved').addEventListener('click', () => {
  savedOnly = !savedOnly;
  updateResults();
});
for (const [id, offset] of [['previous', -1], ['next', 1]]) {
  $(id).addEventListener('click', () => {
    page += offset;
    render();
    $('results-title').focus();
  });
}

function summarize(vacancies) {
  return {
    count: vacancies.length,
    agencies: new Set(vacancies.map(row => row.instansi)).size,
    quota: vacancies.reduce((sum, row) => sum + row.jumlah, 0)
  };
}

function renderStats(target, totals, definitionList = false) {
  target.replaceChildren();
  for (const [label, value] of Object.entries(totals)) {
    const stat = element(target, 'div');
    if (definitionList) {
      element(stat, 'dt', t(label));
      element(stat, 'dd', number(value));
    } else {
      element(stat, 'strong', number(value));
      element(stat, 'span', t(label));
    }
  }
}

function render() {
  const matching = filterRows();
  const pageCount = Math.ceil(matching.length / pageSize);
  page = Math.max(0, Math.min(page, pageCount - 1));
  $('saved').textContent = t('savedList') + ' (' + number(saved.size) + ')';
  $('saved').setAttribute('aria-pressed', savedOnly);

  $('chips').replaceChildren();
  for (const id of [...fields, 'search']) {
    const input = $(id);
    if (!input.value.trim()) continue;
    const label = t(id) + ' · ' + input.value.trim();
    const button = element($('chips'), 'button', label + ' ×');
    button.setAttribute('aria-label', t('remove') + ' ' + label);
    button.addEventListener('click', () => {
      input.value = '';
      updateResults();
      input.focus();
    });
  }

  renderStats($('totals'), summarize(matching));

  $('cards').replaceChildren();
  if (!matching.length) {
    element($('cards'), 'p', t(savedOnly && !saved.size ? 'emptySaved' : 'empty'), 'empty');
  }
  matching.slice(page * pageSize, (page + 1) * pageSize).forEach(renderCard);
  $('pages').hidden = pageCount <= 1;
  $('previous').disabled = page === 0;
  $('next').disabled = page >= pageCount - 1;
  $('page-label').textContent = [t('page'), number(page + 1), t('of'), number(pageCount)].join(' ');
}

function renderCard(row) {
  const card = element($('cards'), 'article', null, 'card');
  element(card, 'p', row.instansi, 'meta').lang = 'id';
  element(card, 'h3', row.nama_jabatan).lang = 'id';
  element(card, 'p', row.lokasi_formasi, 'clamp').lang = 'id';
  if (row.nama_pendidikan) element(card, 'p', row.nama_pendidikan, 'clamp').lang = 'id';
  const facts = element(card, 'div', null, 'card-facts');
  element(facts, 'span', row.jenis_formasi, 'tag').lang = 'id';
  element(facts, 'span', t('quota') + ' ' + number(row.jumlah), 'quota');
  const actions = element(card, 'div', null, 'card-actions');
  element(actions, 'button', t('details')).addEventListener('click', () => {
    currentDetail = row;
    renderDetail();
    $('detail').scrollTop = 0;
    $('detail').showModal();
  });
  const saveButton = element(actions, 'button', '');
  const updateSaveButton = () => {
    saveButton.textContent = t(saved.has(row.id) ? 'unsave' : 'save');
    saveButton.setAttribute('aria-pressed', saved.has(row.id));
  };
  updateSaveButton();
  saveButton.addEventListener('click', () => {
    if (!saved.delete(row.id)) saved.add(row.id);
    store('saved', [...saved]);
    if (savedOnly) {
      render();
      $('saved').focus();
    } else {
      updateSaveButton();
      $('saved').textContent = t('savedList') + ' (' + number(saved.size) + ')';
    }
  });
}

function range(min, max, format) {
  if (min == null && max == null) return t('missing');
  if (min == null) return t('maximum') + ' ' + format(max);
  if (max == null) return t('minimum') + ' ' + format(min);
  return min === max ? format(min) : format(min) + ' – ' + format(max);
}

function renderDetail() {
  const row = currentDetail;
  const content = $('detail-content');
  content.replaceChildren();
  const title = element(content, 'h2', row.nama_jabatan);
  title.id = 'detail-title';
  title.lang = 'id';
  element(content, 'p', row.instansi, 'meta').lang = 'id';
  element(content, 'p', row.jenis_pengadaan + ' · ' + row.jenis_formasi).lang = 'id';
  const list = element(content, 'dl');
  function detail(label, value, sourceLanguage) {
    element(list, 'dt', t(label));
    const description = element(list, 'dd', value);
    if (sourceLanguage) description.lang = 'id';
    return description;
  }
  detail('quota', number(row.jumlah));
  detail('location', row.lokasi_formasi || t('missing'), Boolean(row.lokasi_formasi));
  detail('age', range(row.usia_min, row.usia_max, value => number(value) + ' ' + t('years')));
  const currency = new Intl.NumberFormat(locale(), { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
  detail('income', range(row.penghasilan_min, row.penghasilan_max, value => currency.format(value)));
  const education = detail('education', row.educations.length ? null : t('missing'), row.educations.length);
  if (row.educations.length) {
    const items = element(education, 'ul');
    row.educations.forEach(value => element(items, 'li', value));
  }
  const requirements = detail('requirements', row.persyaratan.length ? null : t('missing'));
  if (row.persyaratan.length) {
    const items = element(requirements, 'ul');
    row.persyaratan.forEach(({ nama, mandatory }) => {
      const item = element(items, 'li');
      element(item, 'span', nama).lang = 'id';
      item.append(' (' + t(mandatory ? 'required' : 'optionalItem') + ')');
    });
  }
}
$('close').addEventListener('click', () => $('detail').close());

translate();
try {
  const response = await fetch('./formasi.json');
  if (!response.ok) throw new Error('Snapshot request failed');
  const data = await response.json();
  rows = data.rows.map(row => {
    const educations = splitEducation(row.nama_pendidikan);
    return {
      ...row,
      educations,
      educationKeys: educations.map(normalize),
      locationKey: normalize(row.lokasi_formasi),
      searchKey: normalize([row.nama_jabatan, row.nama_pendidikan, row.lokasi_formasi, row.instansi].join(' '))
    };
  });
  populateOptions('education', rows.flatMap(row => row.educations), 'list');
  populateOptions('location', rows.map(row => row.lokasi_formasi), 'list');
  populateOptions('type', rows.map(row => row.jenis_formasi), 'select');
  snapshot = data.date;
  overview = summarize(rows);
  $('overview').hidden = false;
  $('load-status').hidden = true;
  $('skip').disabled = false;
  $('apply').disabled = false;
} catch (error) {
  console.error(error);
  $('load-status').dataset.t = 'failed';
}
translate();
