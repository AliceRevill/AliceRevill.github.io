export type Publication = {
  title: string
  /** Author line as it should appear, e.g. "Reiter, S. S. et al." */
  authors: string
  year: string
  /** Journal or outlet; leave out if not yet published. */
  venue?: string
  /** e.g. "Volume 10, Issue 1" */
  details?: string
  /** "Published", "Under review", … */
  status: string
  doi?: string
  href?: string
  keywords?: string[]
}

/** Newest first. Shown on /publications/ and in the home page tile. */
export const PUBLICATIONS: Publication[] = [
  {
    title: 'Next Generation of Big Data in Archaeology',
    authors: 'Kolar, J. et al.',
    year: '2026',
    status: 'Under review',
  },
  {
    title:
      'The BIAD Standards: Recommendations for Archaeological Data Publication and Insights From the Big Interdisciplinary Archaeological Database',
    authors: 'Reiter, S. S. et al.',
    year: '2024',
    venue: 'Open Archaeology',
    details: 'Volume 10, Issue 1',
    status: 'Published',
    doi: '10.1515/opar-2024-0015',
    href: 'https://doi.org/10.1515/opar-2024-0015',
    keywords: [
      'Big data',
      'Archaeology',
      'Data longevity',
      'FAIR',
      'Publishing',
    ],
  },
]
