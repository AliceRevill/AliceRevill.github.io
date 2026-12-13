import type { IconLink } from '@terrazzo/portfolio'
import { LINKS, SITE } from '../config.ts'

export const IDENTITY = {
  eyebrow: 'Archaeologist · PhD Researcher',
  name: SITE.title,
  statement:
    'I study Neolithic enclosure monuments across Continental Europe, combining scholarly literature and excavation reports with GIS, SQL, R and Python.',
  primary: { label: 'See my work', href: '/work/' },
  secondary: { label: 'About me', href: '/about/' },
  location: { label: 'Researching at UCL, London', href: '/about/#place' },
  meta: [
    { label: 'Research', value: 'Neolithic enclosures' },
    { label: 'Project', value: 'ERC COREX' },
    { label: 'Based', value: 'UCL, London' },
  ],
}

export const NOW = {
  role: 'PhD Researcher · UCL, COREX Project',
  building:
    'A dataset of over 600 Neolithic enclosure sites across Continental Europe, and the thesis that goes with it.',
  exploring: ['Spatial analysis', 'Radiocarbon dating', 'Archaeological data'],
  updated: 'December 2026',
}

export const FEATURED = {
  name: 'The BIAD Standards',
  description:
    'Recommendations for archaeological data publication, and insights from the Big Interdisciplinary Archaeological Database.',
  tags: ['Open Archaeology', 'FAIR data', 'Big data', '2024'],
  caption: 'Co-authored paper, open access',
  href: 'https://doi.org/10.1515/opar-2024-0015',
  external: true,
}

export const BUILDING = {
  status: 'In progress',
  title: 'PhD: Neolithic enclosures',
  summary:
    'The spatial and chronological distribution of enclosure monuments across Continental Europe. Submission expected September 2027.',
  tags: ['GIS', 'SQL', 'R', 'Python'],
  href: '/work/',
}

export const SELECTED_WORK = {
  title: 'Selected work',
  themes: [
    { label: 'Neolithic Enclosures', icon: 'layers' },
    { label: 'Archaeological Data', icon: 'network' },
    { label: 'Spatial Analysis', icon: 'chart' },
    { label: 'Computational Archaeology', icon: 'terminal' },
  ] as const,
  href: '/work/',
  action: 'View work',
}

/** Names match brand icons in packages/ui/brands.ts; others get a monogram. */
export const STACK = [
  { name: 'QGIS', useCases: ['Georeferenced plans', 'Spatial analysis'] },
  { name: 'ArcGIS', useCases: ['GIS', 'Mapping'] },
  { name: 'SQL', useCases: ['BIAD database', 'Queries', 'Data cleaning'] },
  { name: 'R', useCases: ['Multivariate analysis', 'Maps & graphs'] },
  { name: 'Python', useCases: ['Hillshade terrain maps', 'Data analysis'] },
  { name: 'Git', useCases: ['Version control', 'Collaboration'] },
  { name: 'Jupyter', useCases: ['Notebooks', 'Exploratory analysis'] },
  { name: 'LaTeX', useCases: ['Thesis', 'Reports', 'CV'] },
]

export const TOOLS = {
  title: 'Current rotation',
  description: 'Apps I keep open for research, writing, and collaboration.',
  tools: ['QGIS', 'Google Earth Pro', 'LaTeX', 'Slack'],
}

export const LIFE = {
  title: 'Outside research',
  interests: [
    { label: 'Fieldwork', href: '/work/', icon: 'compass' },
    { label: 'Golf', href: '/about/', icon: 'spark' },
    { label: 'Code', href: LINKS.github, external: true, icon: 'terminal' },
    { label: 'Research', href: LINKS.orcid, external: true, icon: 'layers' },
  ] satisfies IconLink[],
  caption: 'Former junior golf captain, and happiest out in the field.',
}

export const CONTACT = {
  href: LINKS.email,
  heading: 'Working in archaeology or heritage?',
  subheading: "Let's talk.",
  action: 'Get in touch',
}
