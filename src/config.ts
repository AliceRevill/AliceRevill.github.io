/**
 * Site-wide settings: who you are, where to find you, and page copy.
 * Page content lives in src/data/ and blog posts in src/content/blog/.
 * Set your domain as `site` in astro.config.ts.
 */

export const SITE = {
  /** Your name; used as the site title. */
  title: 'Alice Revill',
  description:
    'PhD researcher in archaeology at UCL, studying Neolithic enclosure monuments across Continental Europe with GIS, SQL, R and Python.',
  /** Default author on posts and in feeds. */
  author: 'Alice Revill',
  jobTitle: 'PhD Researcher in Archaeology',
  /** Letter in the header badge. */
  monogram: 'A',
  /** Letters on generated share images. */
  ogMonogram: 'AR',
  lang: 'en',
  /** "Source" link in the footer; empty string hides it. */
  sourceUrl: '',
}

export const LINKS = {
  email: 'mailto:alice.revill.23@ucl.ac.uk',
  github: 'https://github.com/AliceRevill',
  linkedin: 'https://www.linkedin.com/in/alice-revill-b891b62ba',
  orcid: 'https://orcid.org/0009-0001-1367-8078',
  ucl: 'https://profiles.ucl.ac.uk/95260-alice-revill',
}

/** Shown in the footer and as `sameAs` in structured data. */
export const SOCIALS = [
  { label: 'GitHub', href: LINKS.github },
  { label: 'LinkedIn', href: LINKS.linkedin },
  { label: 'ORCID', href: LINKS.orcid },
  { label: 'UCL Profile', href: LINKS.ucl },
]

export const NAV = [
  { label: 'About', href: '/about/' },
  { label: 'Work', href: '/work/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Journal', href: '/blog/' },
]

export const PAGES = {
  about: {
    title: 'About',
    description:
      'PhD researcher in archaeology at UCL. Background, skills, and life outside research.',
  },
  work: {
    title: 'Work',
    description:
      'Research, education, fieldwork, and the jobs that fitted around them.',
  },
  publications: {
    title: 'Publications',
    description:
      'Papers I have contributed to as part of the ERC-funded COREX project.',
  },
  blog: {
    title: 'Journal',
    description: 'Notes on archaeology, data, and research.',
  },
}
