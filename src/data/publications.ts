/** How your name appears in author lists. */
export const ME = 'Revill, A.'

export type Publication = {
  title: string
  /** In order, as "Surname, Initials". Entries matching `ME` are highlighted. */
  authors: string[]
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
    authors: [
      'Kolář, J.',
      'Reiter, S. S.',
      'Rose, H. A.',
      'Staniuk, R.',
      'Bulatović, J.',
      'Ryabogina, N.',
      'Speciale, C.',
      'Canteri, E.',
      'Lee, V. Y. K.',
      'Schjerven, N.',
      'Dahlberg, F.',
      'Revill, A.',
      'Carrignon, S.',
      'Macleod, R.',
      'Woodbridge, J.',
      'Fyfe, R.',
      'Shennan, S.',
      'Kristiansen, K.',
    ],
    year: '2026',
    status: 'Under review',
  },
  {
    title:
      'The BIAD Standards: Recommendations for Archaeological Data Publication and Insights From the Big Interdisciplinary Archaeological Database',
    authors: [
      'Reiter, S.',
      'Staniuk, R.',
      'Kolář, J.',
      'Bulatović, J.',
      'Rose, H.',
      'Ryabogina, N.',
      'Speciale, C.',
      'Schjerven, N.',
      'Paulsson, B.',
      'Lee, V.',
      'Canteri, E.',
      'Revill, A.',
      'Dahlberg, F.',
      'Sabatini, S.',
      'Frei, K.',
      'Racimo, F.',
      'Ivanova-Bieg, M.',
      'Traylor, W.',
      'Kate, E.',
      'Derenne, E.',
      'Frank, L.',
      'Woodbridge, J.',
      'Fyfe, R.',
      'Shennan, S.',
      'Kristiansen, K.',
      'Thomas, M.',
      'Timpson, A.',
    ],
    year: '2024',
    venue: 'Open Archaeology',
    details: 'Vol. 10 (Issue 1), pp. 1-26',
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
