import type { Highlight, Role } from '@terrazzo/portfolio'

/** Shown under the Work page title. */
export const FOCUS_AREAS =
  'Neolithic enclosure monuments, archaeological databases, GIS, and computational archaeology with SQL, R, and Python.'

/** Newest first. Roles at the same organisation are grouped on the Work page. */
export const ROLES: Role[] = [
  {
    company: 'UCL · COREX Project',
    companyUrl: 'https://profiles.ucl.ac.uk/95260-alice-revill',
    title: 'Research Assistant',
    start: '2027-01',
    end: '2027-03',
    type: 'Part-time',
    summary:
      'Inputting and managing data in the COREX Project database, BIAD, including radiocarbon dates and enclosure data.',
  },
  {
    company: 'UCL · COREX Project',
    companyUrl: 'https://profiles.ucl.ac.uk/95260-alice-revill',
    title: 'PhD in Archaeology',
    start: '2023-09',
    type: 'European Research Council funded',
    summary:
      'Researching Neolithic enclosure monuments across Continental Europe as part of the ERC-funded COREX Project. Expected submission: September 2027.',
    sections: [
      {
        title: 'Research',
        items: [
          'Collected data on over 600 enclosure sites, synthesising scholarly literature and excavation reports to show how the spatial and chronological distribution of this monument class changed through time.',
          'Contributed to two academic papers as part of the COREX project.',
        ],
      },
      {
        title: 'Data',
        items: [
          "Importing enclosure data into the COREX Project database 'BIAD'.",
          'Developed computational skills using SQL and programming in R and Python.',
        ],
      },
    ],
    skills: ['GIS', 'QGIS', 'SQL', 'R', 'Python', 'Git', 'LaTeX'],
  },
  {
    company: 'Newcastle University',
    title: 'MA Archaeology (Distinction)',
    start: '2022-09',
    end: '2023-09',
    type: 'Postgraduate',
    summary:
      'Dissertation: Investigating the relationship between Neolithic enclosure monuments in Ireland and North-West England.',
    sections: [
      {
        title: 'Dissertation',
        items: [
          'Collected data for 113 enclosure sites across three types from scholarly literature, grey literature, excavation reports, and online repositories such as the Historic Environment Record for England and its equivalents for Ireland and Northern Ireland.',
        ],
      },
      {
        title: 'Modules',
        items: [
          'Studied modules spanning the Prehistoric and Medieval periods.',
          'Took modules introducing ArcGIS and surveying historic buildings.',
        ],
      },
    ],
    skills: ['ArcGIS', 'HER research', 'Building survey'],
  },
  {
    company: 'Newcastle University',
    title: 'Fieldwork',
    start: '2021-07',
    end: '2021-08',
    summary:
      'Four weeks of fieldwork across two projects: Birdoswald Roman Fort, and a potential medieval hermitage site in Crowland, Lincolnshire.',
    sections: [
      {
        title: 'Experience',
        items: [
          'Developed key excavation skills and undertook finds processing and geophysical surveys.',
          'Two further days of post-excavation work for the Crowland project.',
        ],
      },
    ],
    skills: ['Excavation', 'Geophysics', 'Finds processing', 'Post-excavation'],
  },
  {
    company: 'Newcastle University',
    title: 'BA (Hons) Archaeology (First Class)',
    start: '2019-09',
    end: '2022-06',
    type: 'Undergraduate',
    summary:
      'Dissertation: Investigating the relationship between grave goods and gender within Iron Age chariot burials in East Yorkshire.',
    sections: [
      {
        title: 'Modules',
        items: [
          'Studied modules spanning the Prehistoric, Roman and Medieval periods.',
          'Completed a desk-based assessment of the impact of a housing development on existing and potential heritage assets.',
        ],
      },
    ],
  },
  {
    company: 'Mott MacDonald',
    title: 'Work Experience, Heritage and Archaeology Consultancy',
    start: '2019-08',
    end: '2019-08',
    summary:
      'Completed desk-based tasks including a heritage survey and a cultural heritage appraisal. Observed meetings and joined a site visit for a heritage building survey.',
  },
]

export const HIGHLIGHTS: Highlight[] = [
  {
    title: 'Mapping European enclosures',
    context: 'PhD · COREX Project',
    problem:
      'Information on Neolithic enclosures is scattered across decades of literature and excavation reports in several languages, making continent-scale patterns less visible.',
    approach:
      'Built a dataset of over 600 enclosure sites, entered it into the BIAD database using SQL, and analysed it with R, Python and QGIS.',
    result:
      'New insights into the spatial and chronological distributions of this monument class and an up to date record stored within the BIAD database.',
    stack: ['SQL', 'R', 'Python', 'QGIS'],
  },
  {
    title: 'Enclosures in Ireland and North-West England',
    context: 'MA dissertation · Newcastle',
    problem:
      'The relationship between Neolithic enclosures in Ireland and North-West England had not been compared directly across their different types to assess whether these were distinct or related.',
    approach:
      'Gathered data on 113 sites across three enclosure types from scholarly literature, grey literature, excavation reports, and Historic Environment Records.',
    result:
      'A Distinction-level dissertation and the foundation for my PhD research.',
    stack: ['HER', 'Literature synthesis'],
  },
]
