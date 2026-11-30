import { competitionScore, englishRequirement, matchesIncome, matchesType, searchMatcher } from './criteria.mjs';
import { matchesSelectionStages, nationalSelectionSource, selectionFor } from './selection.mjs';

const messages = {
  id: {
    selection: 'Tahapan seleksi CPNS', selectionStages: 'Seleksi administrasi → SKD → SKB',
    selectionSource: 'Sumber resmi', selectionCopy: 'Salinan pengumuman atau paparan',
    selectionReview: 'Cek lagi ke sumber', selectionFilter: 'Tahapan tes',
    skdOnly: 'SKD saja', skdSkb: 'SKD → SKB',
    catOnly: 'SKD → SKB CAT tanpa tes tambahan', additionalTests: 'SKD → SKB dengan tes tambahan',
    selectionHelp: 'Semua formasi CPNS di snapshot ini memiliki tahap SKB.',
    title: 'Temukan formasi CASN 2026',
    intro: 'Temukan formasi lintas instansi sesuai pendidikan dan lokasi penempatan Anda.',
    start: 'Cek kecocokan', skip: 'Lihat semua formasi', home: 'Beranda PegaB',
    optional: 'Semua isian opsional.', back: 'Kembali', continue: 'Lanjut',
    step: 'Pertanyaan', guideHeading: 'Temukan formasi yang cocok', matching: 'Formasi cocok',
    skipQuestion: 'Lewati pertanyaan ini', editGuide: 'Ubah screening', notSet: 'Belum diisi',
    askEducation: 'Apa kualifikasi pendidikan Anda?', helpEducation: 'Ketik jurusan sesuai ijazah atau gunakan pilihan dari data BKN.',
    askAge: 'Berapa usia Anda saat mendaftar?', helpAge: 'Hasil mengikuti batas usia masing-masing formasi.',
    askLocation: 'Di mana Anda ingin ditempatkan?', helpLocation: 'Ketik nama wilayah atau unit penempatan.',
    askType: 'Jenis formasi apa yang Anda cari?', helpType: 'Pilih kategori atau biarkan semua jenis tetap tampil.',
    detailPanel: 'Pratinjau formasi', ageError: 'Masukkan usia dalam tahun sebagai bilangan bulat minimal 1.',
    filters: 'Filter formasi',
    reset: 'Reset filter', education: 'Pendidikan / jurusan', age: 'Usia',
    location: 'Lokasi penempatan', type: 'Jenis formasi', allTypes: 'Semua jenis',
    educationHint: 'Contoh: S-1 Hukum', ageHint: 'Contoh: 25', locationHint: 'Contoh: Jakarta',
    view: 'Lihat formasi', loading: 'Memuat data BKN…', failed: 'Data gagal dimuat. Muat ulang halaman untuk mencoba lagi.',
    results: 'Daftar formasi', savedList: 'Tersimpan', search: 'Cari formasi',
    searchHint: 'Jabatan, pendidikan, lokasi, atau instansi', sort: 'Urutkan',
    sourceOrder: 'Urutan data BKN', quotaOrder: 'Kuota terbesar', incomeOrder: 'Penghasilan tertinggi', count: 'Formasi',
    competitionOrder: 'Persaingan terendah',
    agencies: 'Instansi', quota: 'Total kuota', opening: 'Kuota', quotaNote: 'Perkiraan persaingan dihitung dari jumlah jurusan yang memenuhi syarat dibagi kuota. Data jumlah pelamar belum tersedia.',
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
    selection: 'CPNS selection stages', selectionStages: 'Administrative screening → SKD → SKB',
    selectionSource: 'Official source', selectionCopy: 'Copy of the announcement or briefing',
    selectionReview: 'Check the source again', selectionFilter: 'Test stages',
    skdOnly: 'SKD only', skdSkb: 'SKD → SKB',
    catOnly: 'SKD → SKB CAT without additional tests', additionalTests: 'SKD → SKB with additional tests',
    selectionHelp: 'All CPNS vacancies in this snapshot have an SKB stage.',
    title: 'Find CASN 2026 vacancies',
    intro: 'Explore vacancies across agencies by education and placement location.',
    start: 'Check eligibility', skip: 'View all vacancies', home: 'PegaB home',
    optional: 'All fields are optional.', back: 'Back', continue: 'Continue',
    step: 'Question', guideHeading: 'Find vacancies that fit', matching: 'Matching vacancies',
    skipQuestion: 'Skip this question', editGuide: 'Edit screening', notSet: 'Not set',
    askEducation: 'What is your educational qualification?', helpEducation: 'Enter the major on your diploma or choose an option from the BKN data.',
    askAge: 'How old will you be when you apply?', helpAge: 'Results follow the age limits for each vacancy.',
    askLocation: 'Where would you like to work?', helpLocation: 'Enter a region or placement unit.',
    askType: 'What type of vacancy are you looking for?', helpType: 'Choose a category or keep all vacancy types visible.',
    detailPanel: 'Vacancy preview', ageError: 'Enter your age in years as a whole number of at least 1.',
    filters: 'Vacancy filters',
    reset: 'Reset filters', education: 'Education / major', age: 'Age',
    location: 'Placement location', type: 'Vacancy type', allTypes: 'All types',
    educationHint: 'Example: S-1 Hukum', ageHint: 'Example: 25', locationHint: 'Example: Jakarta',
    view: 'View vacancies', loading: 'Loading BKN data…', failed: 'Unable to load the data. Reload the page to try again.',
    results: 'Vacancies', savedList: 'Saved', search: 'Search vacancies',
    searchHint: 'Job title, education, location, or agency', sort: 'Sort by',
    sourceOrder: 'BKN data order', quotaOrder: 'Highest quota', incomeOrder: 'Highest income', count: 'Vacancies',
    competitionOrder: 'Lowest estimated competition',
    agencies: 'Agencies', quota: 'Total openings', opening: 'Openings', quotaNote: 'Estimated competition is the number of eligible majors divided by the number of openings. Applicant counts are unavailable.',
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
let reachedStep = 1;
let popularEducation = [];
let savedOnly = false;
let page = 0;
let currentDetail;
let selectedRow;
let previewRequested = false;
let detailTrigger;
const pageSize = 24;
const questions = ['education', 'age', 'location', 'type'];
const advancedFields = ['agency', 'test', 'selectionFilter', 'salaryMin', 'salaryMax'];
const fields = [...questions, ...advancedFields];
const desktopDetail = matchMedia('(min-width: 70rem)');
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
  document.title = t('title') + ' | PegaB';
  $('back').setAttribute('aria-label', t('home'));
  $('detail-panel').setAttribute('aria-label', t('detailPanel'));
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
  if (view === 'guide') renderGuide();
  if (view === 'catalog') render();
  if ($('detail').open) renderDetail(currentDetail, $('detail-content'), 'detail-title');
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
  const selectionFilter = $('selectionFilter').value;
  const min = $('salaryMin').value ? $('salaryMin').valueAsNumber : null;
  const max = $('salaryMax').value ? $('salaryMax').valueAsNumber : null;
  const invalidIncome = !$('salaryMin').validity.valid || !$('salaryMax').validity.valid ||
    (min !== null && max !== null && min > max);
  $('salary-error').hidden = !invalidIncome;
  $('salary-error').textContent = invalidIncome ? t('salaryError') : '';
  if (invalidIncome) return [];
  const age = $('age').validity.valid ? $('age').valueAsNumber : NaN;
  const matchesSearch = searchMatcher(normalize($('search').value), optionValues.education);
  const exactEducation = optionValues.education.has(education);
  const exactLocation = optionValues.location.has(location);
  const matching = rows.filter(row => (
    (!savedOnly || saved.has(row.id)) &&
    matchesType(row, type) &&
    (!agency || row.instansi === agency) &&
    (!test || row.english === test) &&
    matchesSelectionStages(row, selectionFilter) &&
    matchesIncome(row, min, max) &&
    (!education || row.educationKeys.some(key => exactEducation ? key === education : key.includes(education))) &&
    (!location || (exactLocation ? row.locationKey === location : row.locationKey.includes(location))) &&
    (Number.isNaN(age) || ((row.usia_min == null || age >= row.usia_min) &&
      (row.usia_max == null || age <= row.usia_max))) &&
    matchesSearch(row)
  ));
  const sort = $('sort').value;
  if (sort === 'quota') matching.sort((a, b) => b.jumlah - a.jumlah);
  if (sort === 'income') matching.sort((a, b) => (b.penghasilan_max ?? -1) - (a.penghasilan_max ?? -1));
  if (sort === 'competition') matching.sort((a, b) => a.competition - b.competition || 0);
  return matching;
}

function updateGuidePreview() {
  questions.forEach((id, index) => {
    const input = $(id);
    const value = id === 'type' && input.value ? input.selectedOptions[0].textContent : input.value.trim();
    const summary = $('guide-summary-' + index);
    summary.textContent = value || t('notSet');
    if ((id === 'education' || id === 'location' || (id === 'type' && value && input.value !== 'special')) && value) summary.lang = 'id';
    else summary.removeAttribute('lang');
  });
  $('live-count').textContent = $('age').validity.valid ? number(filterRows().length) : '—';
  $('live-total').textContent = t('of') + ' ' + number(overview.count);
  $('guide-suggestions').querySelectorAll('button').forEach(button => {
    const input = $(questions[step - 1]);
    button.setAttribute('aria-pressed', normalize(input.value) === normalize(button.value));
  });
}

function renderGuide() {
  $('step-progress').textContent = [t('step'), number(step), t('of'), number(questions.length)].join(' ');
  $('guide-steps').replaceChildren();
  questions.forEach((id, index) => {
    const item = element($('guide-steps'), 'li');
    const button = element(item, 'button');
    button.disabled = index + 1 > reachedStep;
    if (index + 1 === step) button.setAttribute('aria-current', 'step');
    element(button, 'span', number(index + 1), 'step-number').setAttribute('aria-hidden', 'true');
    const text = element(button, 'span');
    element(text, 'strong', t(id));
    element(text, 'span').id = 'guide-summary-' + index;
    button.addEventListener('click', () => goToStep(index + 1));
  });
  $('guide-suggestions').replaceChildren();
  const suggestions = step === 1 ? popularEducation : step === 2 ? ['23', '26', '30', '34'] : [];
  for (const value of suggestions) {
    const input = $(questions[step - 1]);
    const button = element($('guide-suggestions'), 'button', step === 1 ? value : number(Number(value)) + ' ' + t('years'));
    if (step === 1) button.lang = 'id';
    button.value = value;
    button.addEventListener('click', () => {
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }
  updateGuidePreview();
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
  questions.forEach((id, index) => { $(id + '-field').hidden = guiding && step !== index + 1; });
  $('advanced').hidden = !browsing;
  if (guiding) {
    const question = questions[step - 1];
    const key = question[0].toUpperCase() + question.slice(1);
    $('guide-title').dataset.t = 'ask' + key;
    $('guide-help').dataset.t = 'help' + key;
    $('apply').dataset.t = step < questions.length ? 'continue' : 'view';
  }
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
  if (step > 1) showView('guide', step - 1);
  else showView('home');
});

function updateResults() {
  page = 0;
  if (view === 'catalog') render();
  if (view === 'guide') updateGuidePreview();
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
function goToStep(next) {
  if (next > step && next > 2 && !$('age').validity.valid) {
    if (step !== 2) showView('guide', 2);
    showAgeError(true);
    $('age').focus();
    return;
  }
  reachedStep = Math.max(reachedStep, Math.min(next, questions.length));
  if (next > questions.length) {
    showView('catalog');
  } else if (next !== step) {
    showView('guide', next);
  }
}
$('filter-form').addEventListener('submit', event => {
  event.preventDefault();
  if (view === 'guide') goToStep(step + 1);
});
$('skip-question').addEventListener('click', () => {
  $(questions[step - 1]).value = '';
  if (step === 2) showAgeError(false);
  goToStep(step + 1);
});
$('start').addEventListener('click', () => {
  savedOnly = false;
  resetFilters();
  reachedStep = 1;
  showView('guide');
});
$('edit-guide').addEventListener('click', () => {
  savedOnly = false;
  page = 0;
  $('search').value = '';
  for (const id of advancedFields) $(id).value = '';
  reachedStep = questions.length;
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

  $('catalog').append($('detail-panel'));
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
  const visible = matching.slice(page * pageSize, (page + 1) * pageSize);
  if (!visible.includes(selectedRow)) {
    selectedRow = visible[0];
    previewRequested = false;
  }
  visible.forEach(renderCard);
  renderInlineDetail();
  $('pages').hidden = pageCount <= 1;
  $('previous').disabled = page === 0;
  $('next').disabled = page >= pageCount - 1;
  $('page-label').textContent = [t('page'), number(page + 1), t('of'), number(pageCount)].join(' ');
}

function renderCard(row) {
  const card = element($('cards'), 'article', null, 'card');
  card.id = 'card-' + row.id;
  const title = element(card, 'h2');
  const preview = element(title, 'button', row.nama_jabatan, 'card-title');
  preview.id = 'preview-' + row.id;
  preview.lang = 'id';
  preview.setAttribute('aria-controls', 'detail-panel');
  card.addEventListener('click', event => {
    if (event.target.closest('.card-actions, #detail-panel')) return;
    $('preview-' + selectedRow.id).removeAttribute('aria-current');
    selectedRow = row;
    previewRequested = true;
    renderInlineDetail();
    $('inline-detail').scrollTop = 0;
  });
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
  const details = element(actions, 'button', t('details'));
  details.id = 'details-' + row.id;
  details.setAttribute('aria-haspopup', 'dialog');
  details.addEventListener('click', () => {
    detailTrigger = details;
    currentDetail = row;
    renderDetail(row, $('detail-content'), 'detail-title');
    $('detail').scrollTop = 0;
    $('detail').showModal();
  });
  const saveButton = element(actions, 'button');
  saveButton.id = 'save-' + row.id;
  renderSaveButton(saveButton, row);
  saveButton.addEventListener('click', () => toggleSave(row));
}

function renderSaveButton(button, row) {
  button.textContent = t(saved.has(row.id) ? 'unsave' : 'save');
  button.setAttribute('aria-pressed', saved.has(row.id));
}

function toggleSave(row) {
  if (!saved.delete(row.id)) saved.add(row.id);
  store('saved', [...saved]);
  if (savedOnly) {
    render();
    $('saved').focus();
  } else {
    renderSaveButton($('save-' + row.id), row);
    if (selectedRow === row && $('inline-save')) renderSaveButton($('inline-save'), row);
    $('saved').textContent = t('savedList') + ' (' + number(saved.size) + ')';
  }
}

function renderInlineDetail() {
  const panel = $('detail-panel');
  const row = selectedRow;
  panel.hidden = !row || (!desktopDetail.matches && !previewRequested);
  if (panel.hidden) return;

  const target = desktopDetail.matches ? $('catalog') : $('card-' + row.id);
  if (panel.parentElement !== target) target.append(panel);
  $('preview-' + row.id).setAttribute('aria-current', 'true');
  const content = $('inline-detail');
  renderDetail(row, content, 'inline-title', true);
  const button = element(content, 'button', null, 'primary');
  button.id = 'inline-save';
  renderSaveButton(button, row);
  button.addEventListener('click', () => toggleSave(row));
}

desktopDetail.addEventListener('change', () => {
  if (view !== 'catalog' || !selectedRow) return;
  const transferFocus = $('detail-panel').contains(document.activeElement);
  const preview = $('preview-' + selectedRow.id);
  preview.removeAttribute('aria-current');
  renderInlineDetail();
  if (transferFocus) preview.focus({ preventScroll: true });
});

const money = value => new Intl.NumberFormat(locale(), {
  style: 'currency', currency: 'IDR', maximumFractionDigits: 0
}).format(value);

function range(min, max, format) {
  if (min == null && max == null) return t('missing');
  if (min == null) return t('maximum') + ' ' + format(max);
  if (max == null) return t('minimum') + ' ' + format(min);
  return min === max ? format(min) : format(min) + ' – ' + format(max);
}

function renderDetail(row, content, titleId, summary = false) {
  content.replaceChildren();
  const title = element(content, 'h2', row.nama_jabatan);
  title.id = titleId;
  title.tabIndex = -1;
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
  if (summary) return;
  if (row.jenis_pengadaan === 'CPNS') {
    const selection = row.selection;
    const stages = detail('selection');
    element(stages, 'p', t('selectionStages'));
    if (selection) element(stages, 'p', selection.description).lang = 'id';
    if (!selection || selection.needsReview) {
      const notice = element(stages, 'p');
      element(notice, 'strong', t('selectionReview'), 'tag');
    }
    const source = element(stages, 'a', t(selection?.copy ? 'selectionCopy' : 'selectionSource'));
    source.href = selection?.source ?? nationalSelectionSource;
    if (selection?.extraSource) {
      stages.append(' · ');
      element(stages, 'a', t(selection.copy ? 'selectionSource' : 'selectionCopy')).href = selection.extraSource;
    }
  }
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
    const educationKeys = educations.map(normalize);
    return {
      ...row,
      english: englishRequirement(row.persyaratan),
      selection: selectionFor(row),
      educations,
      educationKeys,
      competition: competitionScore(educationKeys, row.jumlah),
      locationKey: normalize(row.lokasi_formasi),
      searchKey: normalize([row.nama_jabatan, row.nama_pendidikan, row.lokasi_formasi, row.instansi].join(' '))
    };
  });
  const educationCounts = new Map();
  for (const row of rows) {
    for (const value of new Set(row.educations)) {
      educationCounts.set(value, (educationCounts.get(value) ?? 0) + 1);
    }
  }
  popularEducation = [...educationCounts]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'id'))
    .slice(0, 6).map(([value]) => value);
  populateOptions('education', [...educationCounts.keys()], 'list');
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
