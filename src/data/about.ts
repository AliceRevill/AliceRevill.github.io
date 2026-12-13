import type { Folder, Place, ShelfItem } from '@terrazzo/portfolio'
import { LINKS } from '../config.ts'

export const INTRO = {
  greeting: "Hi, I'm Alice!",
  portrait: '/me.jpg',
  portraitAlt: 'Photo of Alice Revill',
  paragraphs: [
    "I'm a PhD researcher in archaeology at UCL, funded by the European Research Council as part of the COREX project. My research explores Neolithic enclosure monuments across Continental Europe investigating their spatial and chronological distributions and the evolution of different enclosure types.",
    "So far I've collected data on over 600 enclosure sites, bringing together scholarly literature and excavation reports, and analysed them using R and Python. I have also imported my enclosure data into BIAD, an archaeological database built during the COREX project, developing my SQL skills. Additionally, I've contributed to two academic papers and presented at several conferences.",
    'Before UCL I studied at Newcastle University, earning a First in BA Archaeology and a Distinction in MA Archaeology, with fieldwork at Birdoswald Roman Fort and at Crowland, a potential medieval hermitage. I am a CIfA student member, and I am looking to transfer these skills into a career in archaeology and heritage.',
  ],
}

export const FOLDERS: Folder[] = [
  { id: '01', category: 'data', tools: ['sql', 'biad', 'data cleaning'] },
  { id: '02', category: 'analysis', tools: ['r', 'python', 'jupyter'] },
  { id: '03', category: 'spatial', tools: ['qgis', 'arcgis', 'dem'] },
  { id: '04', category: 'field', tools: ['excavation', 'geophysics', 'finds'] },
]

/** Map embeds come from openstreetmap.org → Share → HTML. */
export const PLACES: Place[] = [
  {
    id: 'current',
    code: 'LDN',
    label: 'Current',
    note: 'PhD research at UCL, London.',
    coords: '51.5246° N, 0.1340° W',
    embed:
      'https://www.openstreetmap.org/export/embed.html?bbox=-0.1640%2C51.5096%2C-0.1040%2C51.5396&layer=mapnik&marker=51.5246%2C-0.1340',
    link: 'https://www.openstreetmap.org/?mlat=51.5246&mlon=-0.1340#map=14/51.5246/-0.1340',
  },
  {
    id: 'studied',
    code: 'NCL',
    label: 'Studied',
    note: 'BA and MA at Newcastle University.',
    coords: '54.9799° N, 1.6147° W',
    embed:
      'https://www.openstreetmap.org/export/embed.html?bbox=-1.6447%2C54.9649%2C-1.5847%2C54.9949&layer=mapnik&marker=54.9799%2C-1.6147',
    link: 'https://www.openstreetmap.org/?mlat=54.9799&mlon=-1.6147#map=14/54.9799/-1.6147',
  },
]

export const SHELF: ShelfItem[] = [
  {
    title: 'Publications',
    author: 'This site',
    category: 'build',
    href: '/publications/',
  },
  {
    title: 'ORCID',
    author: 'Research record',
    category: 'build',
    href: LINKS.orcid,
    external: true,
  },
  {
    title: 'Academic Profile',
    author: 'UCL',
    category: 'build',
    href: LINKS.ucl,
    external: true,
  },
  {
    title: 'Code',
    author: 'GitHub',
    category: 'craft',
    href: LINKS.github,
    external: true,
  },
  {
    title: 'Career',
    author: 'LinkedIn',
    category: 'life',
    href: LINKS.linkedin,
    external: true,
  },
]
