export interface NewsItem {
  date: string  // "May 2026"
  text: string  // HTML allowed
}

export interface NewsGroup {
  year: string
  items: NewsItem[]
}

// Most recent first. The "current" group is shown expanded; prior years are collapsed.
export const newsGroups: NewsGroup[] = [
  {
    year: 'current',
    items: [
      { date: 'Dec 2026', text: '🎤 <a href="https://junst.github.io/M0TET/"><strong>M0TET</strong></a> is selected for an <strong>oral presentation</strong> at AAAI 2027, and <a href="https://junst.github.io/VESPA/"><strong>VESPA</strong></a> will be presented as a poster!' },
      { date: 'Dec 2026', text: 'Selected for the <a href="https://aaai.org/conference/aaai/aaai-27/student-scholar-volunteer-program/">AAAI-27 Student Scholar Volunteer Program</a> 🙌' },
      { date: 'Dec 2026', text: '🎉 2 papers accepted to AAAI 2027: <a href="https://junst.github.io/M0TET/"><strong>M0TET</strong></a> (role-agnostic multi-pitch estimation for vocal ensembles) and <a href="https://junst.github.io/VESPA/"><strong>VESPA</strong></a> (vocal ensemble separation guided by pitch slots)!' },
      { date: 'Oct 2026', text: 'Presented a poster at <a href="https://www.saneworkshop.org/sane2026/">SANE 2026</a> (Speech and Audio in the Northeast) at MIT: <a href="/assets/poster/Linear%20STFT%20Multi-Pitch%20Estimation%20and%20Role-Agnostic%20Voice%20Attribution%20for%20Vocal%20Ensembles%20Poster.pdf">Linear STFT Multi-Pitch Estimation and Role-Agnostic Voice Attribution for Vocal Ensembles</a> 🎤' },
      { date: 'Oct 2026', text: 'New preprint on arXiv: <a href="https://arxiv.org/abs/2610.03656">Revisiting Input Time-frequency Representations in Multi-pitch Estimation for Vocal Ensembles</a> 🎼' },
      { date: 'May 2026', text: 'Got my US student visa for the upcoming visit to the University of Michigan! ✈️' },
      { date: 'May 2026', text: '🏆 1 paper accepted to the ICME 2026 ATTM Grand Challenge — won <strong>1st place in the Performance Track</strong> AND <strong>#1 overall in MOS evaluation</strong>! 🎵' },
      { date: 'Apr 2026', text: 'MCJudgeBench is accepted to ACL 2026 Workshop (GEM)!' },
      { date: 'Apr 2026', text: 'Jamendo-MT-QA is accepted to ACL 2026 Findings!' },
      { date: 'Mar 2026', text: '1 paper is accepted to CVPR 2026 Workshop (P13N)!' },
      { date: 'Feb 2026', text: "I will be joining the University of Michigan as a Visiting Graduate Student in August 2026 👨‍🎓" },
      { date: 'Feb 2026', text: '1 paper is accepted to LREC 2026!' },
    ],
  },
  {
    year: '2025',
    items: [
      { date: 'Sep 2025', text: 'Our AIBA paper is accepted to NeurIPS 2025 Workshop (AI for Music) 🎶' },
      { date: 'Sep 2025', text: 'Awarded Brian Impact Foundation (Kakao, USD 1.5K Per paper)' },
      { date: 'Aug 2025', text: 'Selected for NRF Ph.D. Research Fellowship (RS-2025-25422688, USD 20K)' },
      { date: 'Jul 2025', text: 'I will be working at KRAFTON AI in August!' },
      { date: 'May 2025', text: "I'm going to USC summer session in July!" },
    ],
  },
  {
    year: '2024',
    items: [
      { date: 'Oct 2024', text: 'Our model has been downloaded over 33,000 times and has ranked 7th among trending models worldwide!' },
      { date: 'Sep 2024', text: 'Illustrious technical report is submitted in arXiv and HuggingFace!' },
      { date: 'Aug 2024', text: '1st Anniversary at my first company, Onoma AI 🎉' },
      { date: 'May 2024', text: 'One paper is accepted to IIAI-AAI 2024!' },
      { date: 'Jan 2024', text: 'One paper is accepted to CVPR!' },
    ],
  },
]
