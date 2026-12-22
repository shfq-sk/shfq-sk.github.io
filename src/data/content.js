// All text on the site lives in this file. Edit here, not in the components.
//
// SOURCE OF FACTS: the owner's resume (kept locally, not in git) and answers
// the owner gives directly. Do not add or embellish anything else.

export const profile = {
  name: 'Shafeeq Shaik',
  headline: 'Biomedical Engineering Student',
  initials: 'SS',
  // Optional headshot: put it in public/images/ and set e.g. '/images/me.jpg'.
  // The initials show while this is empty.
  photo: '/images/shafeeq.jpg',
  // "Sophomore" goes out of date: check it each school year.
  intro:
    'Sophomore Biomedical Engineering student at San José State University interested in bioinformatics and genomics, with hands-on experience in biomechanics research, CAD, and Python.',
  // Short version of `seeking`, shown at the top of the page.
  status: 'Seeking research or internship opportunities',
  seeking:
    'Seeking a research or internship opportunity to apply coursework and project experience toward computational biology and genomics.',
  facts: [
    { icon: 'cap', label: 'Education', value: 'BS Biomedical Engineering, SJSU', note: 'Expected May 2029' },
    { icon: 'dna', label: 'Focus', value: 'Bioinformatics & Genomics', note: 'Bioinformatics minor in progress' },
    { icon: 'pin', label: 'Based in', value: 'Sunnyvale, CA', note: '' },
  ],
  description:
    'Portfolio of Shafeeq Shaik, a Biomedical Engineering student at San José State University interested in bioinformatics and genomics.',
};

export const contact = {
  email: 'shafi2007.sk@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shafeeq-shaik23',
  github: 'https://github.com/shfq-sk',
  instagram: 'https://www.instagram.com/_shafeeq_shaik',
};

// Each project is one expandable card.
// `icon` is a name from src/components/Icon.astro.
// `images` is optional: put files in public/images/ and add
//   images: [{ src: '/images/name.jpg', alt: 'What it shows', width: 900, height: 600 }]
// Visitors can click an image to open it full size.
export const projects = [
  {
    // Do not link to the live app or its source: it holds real attendee data.
    // The screenshots use demo data only.
    title: 'BABDC 2027 Check-in App',
    icon: 'qr',
    badge: 'Featured',
    meta: '2027 Bay Area Biomedical Device Conference',
    summary: 'Built and deployed a web app to manage attendee check-in for a student-run biomedical device conference.',
    details: [
      'Full-stack app with Next.js, React and TypeScript on a Supabase (PostgreSQL) backend, deployed on Vercel.',
      'QR code check-in using a phone camera, with name/email search, badge tracking and live attendance counts.',
      'Excel/CSV import with column matching and preview, so attendee lists can be re-uploaded without creating duplicate IDs or losing check-in records.',
      'Personalized QR code emails with batch sending and duplicate-send protection.',
      'Attendee data secured with role-based access control, PostgreSQL Row Level Security and approval-based staff accounts.',
      'Email delivery set up with Resend and Cloudflare DNS (SPF, DKIM, DMARC).',
      'Automated tests (Vitest) and GitHub Actions pipelines for type checks, builds, tests and secret scanning.',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Supabase', 'Vercel', 'Resend', 'Cloudflare', 'Docker', 'Vitest', 'GitHub Actions'],
    images: [
      {
        src: '/images/babdc-checkin-search.jpg',
        alt: 'Check-in search screen with demo data: two matching attendees, a count of 128 of 200 checked in and 117 badges given, and a table by attendee type',
        width: 900,
        height: 820,
      },
      {
        src: '/images/babdc-checkin-attendee.jpg',
        alt: 'Demo attendee page showing check-in and badge times, undo buttons, an Email QR code button and the QR code',
        width: 900,
        height: 1040,
      },
    ],
  },
  {
    // Facts and plot come from the README of the linked repository.
    // Keep the limits with the findings.
    title: 'RNA-seq: Dexamethasone Response',
    icon: 'flask',
    meta: 'Paired reanalysis · Public teaching dataset GSE52778',
    summary: 'Which genes are expressed differently in human airway smooth muscle cells from four donors after treatment with the steroid dexamethasone?',
    details: [
      'Reanalyzed gene counts published by NCBI in Python with PyDESeq2, using a paired design that compares each donor with themselves across 16,802 genes.',
      'Found 458 genes at least 2-fold higher and 421 at least 2-fold lower with dexamethasone (adjusted p < 0.05).',
      'Limitation: a small sample of four donors, which supports conclusions about large effects only.',
      'Limitation: the gene list is fragile. Dropping any one donor loses 12% to 21% of the called genes.',
      'Limitation: no validation in another dataset or in the lab.',
    ],
    tags: ['Python', 'RNA-seq', 'PyDESeq2', 'Differential expression'],
    images: [
      {
        src: '/images/rnaseq-volcano.png',
        alt: 'Volcano plot of gene expression with dexamethasone against untreated cells: 458 genes higher and 421 lower. One gene, ALOX15B, is marked as having an unreliable fold change.',
        width: 1042,
        height: 819,
      },
    ],
    link: { label: 'View code and results', href: 'https://github.com/shfq-sk/rnaseq-differential-expression' },
  },
  {
    // Facts and plot come from the README of the linked repository.
    // Keep the limits with the findings.
    title: 'TP53 Variants in ClinVar',
    icon: 'dna',
    meta: 'Exploratory analysis · Public ClinVar data',
    summary: 'Exploratory analysis of public ClinVar data: how do pathogenic and benign germline TP53 variants differ by type and position in the protein?',
    details: [
      'Cleaned the December 2026 ClinVar release in Python, going from 3,969 unique TP53 variants to 2,342 with a clear pathogenic or benign classification.',
      '94% of pathogenic missense variants were in the DNA-binding domain, compared with 27% of benign ones.',
      'Tested the pattern by shuffling the labels 10,000 times; no shuffle was as extreme as the real data.',
      'Limitation: the clustering is partly built into the classifications, because location can be used as evidence of pathogenicity. It is not an independent biological discovery.',
      'Limitation: this is not clinical interpretation and must not be used for any health decision.',
      'Limitation: one gene, from one dated release of submitted data.',
      'Data: ClinVar (NCBI); protein domains from UniProt (CC BY 4.0).',
    ],
    tags: ['Python', 'Bioinformatics', 'ClinVar', 'Permutation testing'],
    images: [
      {
        src: '/images/clinvar-tp53-positions.png',
        alt: 'TP53 missense variants by protein position: pathogenic ones concentrate in the DNA-binding domain, while benign ones are spread along the protein',
        width: 1600,
        height: 1056,
      },
    ],
    link: { label: 'View code and results', href: 'https://github.com/shfq-sk/clinvar-variant-analysis' },
  },
  {
    // Facts and plot come from the README and results of the linked repository.
    title: 'Lung Tumor Gene Expression Analysis',
    icon: 'dna',
    meta: 'Independent learning project · Public NCBI GEO data',
    summary: 'Which genes differ between lung tumors and neighboring normal tissue in non-smoking women?',
    details: [
      'Reanalyzed GSE19804: 120 paired tumor and adjacent normal samples from 60 female patients in Taiwan.',
      'Built a Python pipeline that cleans the data, checks sample quality, runs PCA and applies a paired t-test with Benjamini-Hochberg correction to 20,848 genes.',
      'Found 383 genes at least 2-fold higher and 800 at least 2-fold lower in tumors (adjusted p < 0.05).',
      'Exploratory and simplified: the results are associations and have not been validated in a second dataset or in the lab.',
    ],
    tags: ['Python', 'Bioinformatics', 'PCA', 'Differential expression'],
    images: [
      {
        src: '/images/gene-expression-volcano.png',
        alt: 'Volcano plot of gene expression changes between lung tumor and adjacent normal tissue',
        width: 1045,
        height: 990,
      },
    ],
    link: { label: 'View code and results', href: 'https://github.com/shfq-sk/gene-expression-analysis' },
  },
  {
    // Facts and plot come from the README and results of the linked repository.
    // Keep the limitations with the findings.
    title: 'MAUDE Reports on Orthopedic Impactors',
    icon: 'chart',
    meta: 'Exploratory analysis · Public FDA data',
    summary: 'Exploratory analysis of public FDA adverse event reports: what failure modes do reports on orthopedic surgical impactors describe?',
    details: [
      'Analyzed 28,881 openFDA MAUDE reports received 2015–2025, after excluding non-impactors and near-certain copies.',
      'Grouped the described failures in Python using coded problem fields and phrase rules. Fracture or breakage was the most common, appearing in 79.9% of reports.',
      'In a 150-report spot check by an AI assistant, not an independent expert, 8.0% had at least one wrong label.',
      'Limitation: reports are unverified and incomplete. Some are voluntary, many events are never reported, and some duplicates remain.',
      'Limitation: no failure rates. MAUDE has no count of instruments in use or procedures done.',
      'Limitation: no comparisons between companies or products.',
    ],
    tags: ['Python', 'openFDA', 'FDA MAUDE', 'Data cleaning'],
    images: [
      {
        src: '/images/maude-failure-categories.png',
        alt: 'Bar chart of reports by failure category: fracture or breakage 79.9%, cracking 11.7%, wear or deformation 11.3%, jamming or fit 9.0%, loosening or disassembly 5.0%, other 3.6%. Counts are reports, not failure rates.',
        width: 1280,
        height: 656,
      },
    ],
    link: { label: 'View code and methods', href: 'https://github.com/shfq-sk/maude-orthopedic-impactor-analysis' },
  },
  {
    // Facts and plot come from the README of the linked repository.
    // Keep the limits and the data attribution (ODC-By) with the card.
    title: 'ECG Beat Detection and HRV',
    icon: 'pulse',
    meta: 'Learning project · Four public MIT-BIH records',
    summary: 'A learning project that finds heartbeats in four public ECG recordings, measures heart rate variability and checks the results against expert annotations.',
    details: [
      'Filtered the signals and built a Pan-Tompkins-style beat detector from scratch in Python.',
      'Computed heart rate and heart rate variability (SDNN, RMSSD) and flagged unusually timed beats.',
      'At a ±150 ms tolerance, sensitivity was at least 99.57% and precision at least 98.27% on each of the four records.',
      'Where it fails: most detector errors are on the noisy record (105), and the timing rule found only 3.40% of early beats on record 232.',
      'Limitation: four hand-picked records from one database, one lead, offline processing.',
      'Limitation: no clinical validation. This is not a diagnostic tool or a medical device.',
      'Data: MIT-BIH Arrhythmia Database (PhysioNet), Open Data Commons Attribution License v1.0.',
    ],
    tags: ['Python', 'Signal processing', 'ECG'],
    images: [
      {
        src: '/images/ecg-beat-detection.png',
        alt: 'Ten seconds of MIT-BIH record 105: detected R peaks against expert annotations, with two small beats at the start missed by the detector. Below, the energy signal used for detection.',
        width: 1430,
        height: 650,
      },
    ],
    link: { label: 'View code and results', href: 'https://github.com/shfq-sk/ecg-analysis' },
  },
];

// An organization with several roles lists them newest first.
export const experience = [
  {
    organization: 'SJSU – Davidson College of Engineering',
    location: 'San Jose, CA',
    roles: [
      {
        title: 'Undergraduate Research Assistant',
        dates: 'Aug 2025 – Present',
        points: [
          'Design, build, and test a low-cost planar biaxial tester for characterizing soft tissue mechanics, using LEGO components for the frame, 3D-modeled buckets for loading weights, and fishing line to transmit load.',
          'Fabricate latex specimens with a black speckle pattern and analyze specimen quality and test performance in MATLAB.',
        ],
      },
    ],
  },
  {
    organization: '2027 Bay Area Biomedical Device Conference (BABDC)',
    location: 'San Jose, CA',
    roles: [
      {
        title: 'Website Lead',
        dates: 'Sep 2026 – Present',
        points: [
          'Designed and built the conference website (babdc.org) from scratch with Astro and Tailwind CSS, replacing an outdated Wix site; reusable components and data files let future officers update content by editing a single file.',
          'Deployed on Cloudflare with a custom domain, keeping hosting cost to about $15 per year.',
          'Built and deployed a full-stack attendee check-in app for the conference (see Projects: BABDC 2027 Check-in App).',
        ],
        link: { label: 'Visit babdc.org', href: 'https://babdc.org' },
      },
    ],
  },
  {
    organization: 'Indian Students Organization – SJSU',
    location: 'San Jose, CA',
    roles: [
      {
        title: 'Treasurer / Director of Finance',
        dates: 'Oct 2026 – Present',
        points: [
          'Manage finances for Raas Garba x DJ Night 2026, the club’s largest event (approx. $20–30K, SJSU Event Center).',
          'Process reimbursements and book rooms for upcoming events.',
        ],
      },
      {
        title: 'Chief Coordinator (Finance)',
        dates: 'Sep 2026 – Oct 2026',
        points: ['Supported the finance director with event finances, room bookings, and reimbursement forms.'],
      },
      {
        title: 'Social Media Coordinator',
        dates: 'Aug 2026 – Sep 2026',
        points: ['Brainstormed content ideas and created reels and posters to promote club events.'],
      },
    ],
  },
  {
    organization: 'BABDC 2026',
    location: 'San Jose, CA',
    roles: [
      {
        title: 'Website Committee Volunteer',
        dates: 'Oct 2025 – Apr 2026',
        points: [
          'Managed and updated the conference website, keeping program, speaker, and sponsor information current; streamlined registration and schedule navigation for attendees.',
          'Supported on-site event operations, including setup, attendee greeting, and speaker introductions.',
        ],
      },
    ],
  },
];

export const skills = [
  { group: 'Programming & analysis', icon: 'chart', items: ['Python', 'TypeScript', 'MATLAB'] },
  { group: 'Design', icon: 'cube', items: ['SolidWorks', 'CAD / 3D modeling'] },
  { group: 'Web', icon: 'browser', items: ['HTML/CSS', 'Astro', 'Tailwind CSS', 'React', 'Next.js', 'Full-Stack Development'] },
  { group: 'Data & delivery', icon: 'layers', items: ['PostgreSQL', 'Supabase', 'CI/CD'] },
  { group: 'Lab', icon: 'flask', items: ['TLC', 'Specimen fabrication'] },
  {
    group: 'Languages',
    icon: 'globe',
    items: ['English (native/bilingual)', 'Telugu (native/bilingual)', 'Hindi (native/bilingual)', 'Spanish (limited working)'],
  },
];

// Taken from the certificates themselves. Do not add the certificate files to the repo.
export const certifications = [
  {
    name: 'SOLIDWORKS Design Associate (CSWA)',
    issuer: 'Dassault Systèmes',
    date: 'December 2026',
    note: 'Credential ID C-2J9MAPTKG6',
    link: '',
  },
  {
    name: 'Python Developer Certification',
    issuer: 'freeCodeCamp',
    date: 'August 2026',
    note: 'Approximately 300 hours of work',
    link: 'https://freecodecamp.org/certification/shfq/python-v9',
  },
];
