export interface Award {
  title: string  // HTML allowed
  year: string
}

export const awards: Award[] = [
  { title: 'AAAI-27 Student Scholar Volunteer Program', year: '2026' },
  { title: 'ISMIR 2026 Best Reviewers — Honorable Mention', year: '2026' },
  {
    title: 'ICME 2026 ATTM Grand Challenge — <strong>1st Place, Performance Track</strong> & <strong>#1 Overall MOS</strong>',
    year: '2026',
  },
  { title: 'CES 2025 Innovation Award — AI category', year: '2025' },
  { title: 'CES 2024 Innovation Award — AI category', year: '2024' },
]
