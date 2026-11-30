const englishTest = /\b(?:TOEFL|IELTS|TOEIC|DUOLINGO|PTE|EPT)\b|\bbahasa inggris\b/i;

export function competitionScore(educationKeys, quota) {
  if (!educationKeys.length || !Number.isFinite(quota) || quota <= 0) return Infinity;
  return new Set(educationKeys).size / quota;
}

export function searchMatcher(query, educationOptions) {
  const qualification = query.replace(/^([sd])\s*-?\s*([123]|iv|iii|ii|i)(?= |$)/, '$1-$2');
  if (educationOptions.has(qualification)) return row => row.educationKeys.includes(qualification);
  if (/^(?:s-[123]|d-(?:iv|iii|ii|i|[123]))(?: |$)/.test(qualification)) {
    const prefix = qualification.includes(' ') ? qualification : qualification + ' ';
    return row => row.educationKeys.some(key => key === qualification || key.startsWith(prefix));
  }
  const terms = query.split(' ').filter(Boolean);
  return row => terms.every(term => row.searchKey.includes(term));
}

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
