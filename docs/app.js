import { englishRequirement, matchesIncome, matchesType } from './criteria.mjs';

const messages = {
  id: {
    title: 'Temukan formasi CASN 2026',
    intro: 'Temukan formasi lintas instansi sesuai pendidikan dan lokasi penempatan Anda.',
    start: 'Mulai panduan', skip: 'Lihat semua formasi', home: 'Beranda CASN 2026',
    optional: 'Semua isian opsional.', back: 'Kembali', continue: 'Lanjut',
    stepOne: 'Pendidikan dan usia', stepTwo: 'Penempatan dan jenis formasi', step: 'Langkah',
    typeHint: 'Contoh, formasi umum.', ageError: 'Masukkan usia dalam tahun sebagai bilangan bulat minimal 1.',
    filters: 'Filter formasi',
    reset: 'Reset filter', education: 'Pendidikan / jurusan', age: 'Usia',
    location: 'Lokasi penempatan', type: 'Jenis formasi', allTypes: 'Semua jenis',
    educationHint: 'Contoh: S-1 Hukum', ageHint: 'Contoh: 25', locationHint: 'Contoh: Jakarta',
    view: 'Lihat formasi', loading: 'Memuat data BKN…', failed: 'Data gagal dimuat. Muat ulang halaman untuk mencoba lagi.',
    results: 'Daftar formasi', savedList: 'Tersimpan', search: 'Cari formasi',
    searchHint: 'Jabatan, pendidikan, lokasi, atau instansi', sort: 'Urutkan',
    sourceOrder: 'Urutan data BKN', quotaOrder: 'Kuota terbesar', count: 'Formasi',
    agencies: 'Instansi', quota: 'Total kuota', opening: 'Kuota', quotaNote: 'Gunakan kuota untuk membandingkan formasi. Data jumlah pelamar belum tersedia.',
    previous: 'Sebelumnya', next: 'Berikutnya', official: 'Daftar formasi resmi SSCASN',
    close: 'Tutup', snapshot: 'Data BKN per', details: 'Lihat detail', save: 'Simpan',
    unsave: 'Hapus dari simpanan', requirements: 'Persyaratan', income: 'Kisaran penghasilan',
    years: 'tahun', missing: 'Tidak tersedia', required: 'Wajib', optionalItem: 'Opsional',
    empty: 'Tidak ada formasi yang cocok. Coba ubah pencarian atau reset filter.',
    emptySaved: 'Belum ada formasi yang disimpan.', remove: 'Hapus filter', page: 'Halaman', of: 'dari',
    minimum: 'Minimum', maximum: 'Maksimum', advanced: 'Filter lanjutan',
    agency: 'Instansi', allAgencies: 'Semua instansi', test: 'Tes bahasa Inggris', allTests: 'Semua',
    special: 'Semua formasi khusus', requiredTest: 'Tes Inggris wajib',
    unknownTest: 'Status tes Inggris tidak tersedia', listedTest: 'Tes Inggris tercantum', unlistedTest: 'Tes Inggris tidak tercantum di BKN',
    testHelp: 'Periksa pengumuman instansi untuk ketentuan lengkap.',
    salary: 'Kisaran penghasilan (Rp)', salaryMin: 'Minimum', salaryMax: 'Maksimum',
    salaryHelp: 'Kisaran yang beririsan ikut ditampilkan.',
    salaryError: 'Masukkan angka rupiah utuh dengan minimum tidak melebihi maksimum.'
  },
  en: {
    title: 'Find CASN 2026 vacancies',
    intro: 'Explore vacancies across agencies by education and placement location.',
    start: 'Start guide', skip: 'View all vacancies', home: 'CASN 2026 home',
    optional: 'All fields are optional.', back: 'Back', continue: 'Continue',
    stepOne: 'Education and age', stepTwo: 'Placement and vacancy type', step: 'Step',
    typeHint: 'For example, a general vacancy.', ageError: 'Enter your age in years as a whole number of at least 1.',
    filters: 'Vacancy filters',
    reset: 'Reset filters', education: 'Education / major', age: 'Age',
    location: 'Placement location', type: 'Vacancy type', allTypes: 'All types',
    educationHint: 'Example: S-1 Hukum', ageHint: 'Example: 25', locationHint: 'Example: Jakarta',
    view: 'View vacancies', loading: 'Loading BKN data…', failed: 'Unable to load the data. Reload the page to try again.',
    results: 'Vacancies', savedList: 'Saved', search: 'Search vacancies',
    searchHint: 'Job title, education, location, or agency', sort: 'Sort by',
    sourceOrder: 'BKN data order', quotaOrder: 'Highest quota', count: 'Vacancies',
    agencies: 'Agencies', quota: 'Total openings', opening: 'Openings', quotaNote: 'Use the number of openings to compare vacancies. Applicant counts are unavailable.',
    previous: 'Previous', next: 'Next', official: 'Official SSCASN vacancies',
    close: 'Close', snapshot: 'BKN data as of', details: 'View details', save: 'Save',
    unsave: 'Remove from saved', requirements: 'Requirements', income: 'Income range',
    years: 'years', missing: 'Not available', required: 'Required', optionalItem: 'Optional',
    empty: 'No matching vacancies. Try changing your search or resetting the filters.',
    emptySaved: 'You have no saved vacancies yet.', remove: 'Remove filter', page: 'Page', of: 'of',
    minimum: 'Minimum', maximum: 'Maximum', advanced: 'Advanced filters',
    agency: 'Agency', allAgencies: 'All agencies', test: 'English test', allTests: 'All',
    special: 'All special vacancies', requiredTest: 'English test required',
    unknownTest: 'English test status unavailable', listedTest: 'English test listed', unlistedTest: 'English test not listed by BKN',
    testHelp: 'Check the agency announcement for full requirements.',
    salary: 'Income range (IDR)', salaryMin: 'Minimum', salaryMax: 'Maximum',
    salaryHelp: 'Overlapping ranges are included.',
    salaryError: 'Enter whole amounts in rupiah with the minimum at or below the maximum.'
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
let view = 'home';
let step = 1;
let savedOnly = false;
let page = 0;
let currentDetail;
let detailTrigger;
const pageSize = 24;
const fields = ['education', 'age', 'location', 'type', 'agency', 'test', 'salaryMin', 'salaryMax'];
const mobile = matchMedia('(max-width: 48rem)');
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
  $('back').setAttribute('aria-label', t('home'));
  $('step-progress').textContent = [t('step'), number(step), t('of'), number(2)].join(' ');
  $('age-error').textContent = t('ageError');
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
  if (view === 'catalog') render();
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
  const agency = $('agency').value;
  const test = $('test').value;
  const min = $('salaryMin').value ? $('salaryMin').valueAsNumber : null;
  const max = $('salaryMax').value ? $('salaryMax').valueAsNumber : null;
  const invalidIncome = !$('salaryMin').validity.valid || !$('salaryMax').validity.valid ||
    (min !== null && max !== null && min > max);
  $('salary-error').hidden = !invalidIncome;
  $('salary-error').textContent = invalidIncome ? t('salaryError') : '';
  if (invalidIncome) return [];
  const age = $('age').validity.valid ? $('age').valueAsNumber : NaN;
  const terms = normalize($('search').value).split(' ').filter(Boolean);
  const exactEducation = optionValues.education.has(education);
  const exactLocation = optionValues.location.has(location);
  const matching = rows.filter(row => (
    (!savedOnly || saved.has(row.id)) &&
    matchesType(row, type) &&
    (!agency || row.instansi === agency) &&
    (!test || row.english === test) &&
    matchesIncome(row, min, max) &&
    (!education || row.educationKeys.some(key => exactEducation ? key === education : key.includes(education))) &&
    (!location || (exactLocation ? row.locationKey === location : row.locationKey.includes(location))) &&
    (Number.isNaN(age) || ((row.usia_min == null || age >= row.usia_min) &&
      (row.usia_max == null || age <= row.usia_max))) &&
    terms.every(term => row.searchKey.includes(term))
  ));
  return $('sort').value === 'quota' ? matching.sort((a, b) => b.jumlah - a.jumlah) : matching;
}

function setMobileFilters(open) {
  $('toggle-filters').hidden = !mobile.matches;
  $('toggle-filters').setAttribute('aria-expanded', open);
  $('filters').hidden = mobile.matches && !open;
}

function showView(nextView, nextStep = 1) {
  view = nextView;
  step = nextStep;
  const guiding = view === 'guide';
  const browsing = view === 'catalog';
  $('hero').hidden = view !== 'home';
  $('guide').hidden = !guiding;
  $('results').hidden = !browsing;

  const form = $('filter-form');
  form.hidden = !guiding && !browsing;
  if (guiding) {
    $('guide-fields').append(form);
    form.setAttribute('aria-describedby', 'guide-help');
  } else if (browsing) {
    $('catalog-fields').append(form);
    form.removeAttribute('aria-describedby');
  }
  $('profile-fields').hidden = guiding && step === 2;
  $('placement-fields').hidden = guiding && step === 1;
  $('advanced').hidden = !browsing;
  $('type-example').hidden = !guiding;
  $('progress').value = step;
  $('guide-title').dataset.t = step === 1 ? 'stepOne' : 'stepTwo';
  $('apply').dataset.t = step === 1 ? 'continue' : 'view';
  setMobileFilters(false);
  translate();
  $(guiding ? 'guide-title' : browsing ? 'results-title' : 'welcome-title').focus();
}

mobile.addEventListener('change', () => {
  const focus = document.activeElement;
  setMobileFilters($('filters').contains(focus));
  if (!mobile.matches && focus === $('toggle-filters')) $('education').focus();
});
$('toggle-filters').addEventListener('click', () => setMobileFilters($('filters').hidden));
$('back').addEventListener('click', () => showView('home'));
$('guide-back').addEventListener('click', () => {
  if (step === 2) showView('guide', 1);
  else showView('home');
});

function updateResults() {
  page = 0;
  if (view === 'catalog') render();
}

function showAgeError(invalid) {
  $('age-error').hidden = !invalid;
  if (invalid) $('age').setAttribute('aria-invalid', 'true');
  else $('age').removeAttribute('aria-invalid');
}

function resetFilters() {
  $('filter-form').reset();
  $('search').value = '';
  showAgeError(false);
  updateResults();
}

function viewAll() {
  savedOnly = false;
  resetFilters();
  showView('catalog');
}
$('filter-form').addEventListener('submit', event => {
  event.preventDefault();
  if (view !== 'guide') return;
  const invalidAge = !$('age').validity.valid;
  showAgeError(invalidAge);
  if (invalidAge) {
    if (step === 2) showView('guide', 1);
    $('age').focus();
    return;
  }
  if (step === 1) showView('guide', 2);
  else showView('catalog');
});
$('start').addEventListener('click', () => {
  savedOnly = false;
  resetFilters();
  showView('guide');
});
$('skip').addEventListener('click', viewAll);
$('guide-skip').addEventListener('click', viewAll);
$('reset').addEventListener('click', resetFilters);
$('age').addEventListener('input', () => {
  if (view === 'catalog' || !$('age-error').hidden) showAgeError(!$('age').validity.valid);
});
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
      stat.append(' ' + t(label));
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
    const value = input.tagName === 'SELECT' ? input.selectedOptions[0].textContent : input.value.trim();
    const label = t(id) + ' · ' + value;
    const button = element($('chips'), 'button', label + ' ×');
    button.setAttribute('aria-label', t('remove') + ' ' + label);
    button.addEventListener('click', () => {
      input.value = '';
      updateResults();
      if (id !== 'search' && $('filters').hidden) setMobileFilters(true);
      if (input.closest('#advanced')) $('advanced').open = true;
      input.focus();
    });
  }

  renderStats($('totals'), summarize(matching));

  $('cards').replaceChildren();
  if (!matching.length) {
    const empty = element($('cards'), 'div', null, 'empty');
    element(empty, 'p', t(savedOnly && !saved.size ? 'emptySaved' : 'empty'));
    if (!savedOnly || saved.size) {
      const reset = element(empty, 'button', t('reset'));
      reset.id = 'empty-reset';
      reset.addEventListener('click', () => {
        resetFilters();
        $('results-title').focus();
      });
    }
    if (savedOnly) {
      const all = element(empty, 'button', t('skip'));
      all.id = 'empty-all';
      all.addEventListener('click', viewAll);
    }
  }
  matching.slice(page * pageSize, (page + 1) * pageSize).forEach(renderCard);
  $('pages').hidden = pageCount <= 1;
  $('previous').disabled = page === 0;
  $('next').disabled = page >= pageCount - 1;
  $('page-label').textContent = [t('page'), number(page + 1), t('of'), number(pageCount)].join(' ');
}

function renderCard(row) {
  const card = element($('cards'), 'article', null, 'card');
  element(card, 'h2', row.nama_jabatan).lang = 'id';
  element(card, 'p', row.instansi, 'meta').lang = 'id';
  element(card, 'p', row.lokasi_formasi, 'clamp').lang = 'id';
  element(card, 'p', t('opening') + ' ' + number(row.jumlah), 'quota');
  const facts = element(card, 'div', null, 'card-facts');
  if (row.nama_pendidikan) element(facts, 'p', row.nama_pendidikan, 'clamp').lang = 'id';
  element(facts, 'span', row.jenis_formasi, 'tag').lang = 'id';
  if (row.penghasilan_min != null || row.penghasilan_max != null) {
    element(facts, 'p', t('income') + ' · ' + range(row.penghasilan_min, row.penghasilan_max, money), 'income');
  }
  const actions = element(card, 'div', null, 'card-actions');
  element(actions, 'button', t('details')).addEventListener('click', event => {
    detailTrigger = event.currentTarget;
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

const money = value => new Intl.NumberFormat(locale(), {
  style: 'currency', currency: 'IDR', maximumFractionDigits: 0
}).format(value);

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
  detail('opening', number(row.jumlah));
  detail('location', row.lokasi_formasi || t('missing'), Boolean(row.lokasi_formasi));
  detail('age', range(row.usia_min, row.usia_max, value => number(value) + ' ' + t('years')));
  detail('test', t(row.english));
  detail('income', range(row.penghasilan_min, row.penghasilan_max, money));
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
$('detail').addEventListener('close', () => {
  (detailTrigger.isConnected ? detailTrigger : $('results-title')).focus();
});

translate();
try {
  const response = await fetch('./formasi.json');
  if (!response.ok) throw new Error('Snapshot request failed');
  const data = await response.json();
  rows = data.rows.map(row => {
    const educations = splitEducation(row.nama_pendidikan);
    return {
      ...row,
      english: englishRequirement(row.persyaratan),
      educations,
      educationKeys: educations.map(normalize),
      locationKey: normalize(row.lokasi_formasi),
      searchKey: normalize([row.nama_jabatan, row.nama_pendidikan, row.lokasi_formasi, row.instansi].join(' '))
    };
  });
  populateOptions('education', rows.flatMap(row => row.educations), 'list');
  populateOptions('location', rows.map(row => row.lokasi_formasi), 'list');
  populateOptions('type', rows.map(row => row.jenis_formasi), 'select');
  populateOptions('agency', rows.map(row => row.instansi), 'select');
  snapshot = data.date;
  overview = summarize(rows);
  $('overview').hidden = false;
  $('load-status').hidden = true;
  $('skip').disabled = false;
  $('start').disabled = false;
} catch (error) {
  console.error(error);
  $('load-status').dataset.t = 'failed';
}
translate();
