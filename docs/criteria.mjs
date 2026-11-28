const englishTest = /\b(?:TOEFL|IELTS|TOEIC|DUOLINGO|PTE|EPT)\b|\bbahasa inggris\b/i;

export function englishRequirement(requirements) {
  const listed = requirements.filter(({ nama }) => englishTest.test(nama));
  if (listed.some(({ mandatory }) => mandatory === 1)) return 'requiredTest';
  if (listed.length) return 'listedTest';
  return requirements.length ? 'unlistedTest' : 'unknownTest';
}

export function matchesIncome(row, min, max) {
  if (min === null && max === null) return true;
  const low = row.penghasilan_min;
  const high = row.penghasilan_max;
  return Number.isFinite(low) && Number.isFinite(high) && low <= high &&
    (min === null || high >= min) && (max === null || low <= max) &&
    (min === null || max === null || min <= max);
}

export function matchesType(row, type) {
  return !type || (type === 'special' ? Boolean(row.jenis_formasi) && row.jenis_formasi !== 'UMUM' : row.jenis_formasi === type);
}
