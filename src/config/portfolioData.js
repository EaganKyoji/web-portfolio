export const PORTFOLIO_CONFIG = {
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'techstack', label: 'TechStack' },
    { id: 'project', label: 'Project' },
    { id: 'contact', label: 'Contact', isPillRight: true },
  ],

  hero: {
    greeting: "Hi, It's Eagan!",
    subtitle: 'Get ready to set down your data in ink and paint a futuristic tomorrow!',
    tagline: 'Identify, analyze, and build',
  },

  techStack: {
    heading: 'Tools',
    // x/y: tile centre on the 1440x1038 design frame; tilt in degrees; ay: top edge of the branch where the string starts
    tools: [
      ['python','Python',275,490,-5,263],['mysql','MySQL',649,490,3.5,286],['numpy','NumPy',862,480,-1,300],
      ['kaggle','Kaggle',1043,476,3.5,299],['pandas','Pandas',1233,484,-4,286],['tauri','Tauri',268,879,6,654],
      ['tailwindcss','Tailwind CSS',809,880,-2,660],['css3','CSS3',1014,879,3,646],['html5','HTML5',1220,866,-5,642],
    ].map(([id, name, x, y, tilt, ay]) => ({ id, name, x, y, tilt, ay })),
  },

  projects: [
    {
      id: 'sirm-t',
      title: 'SIRM-T',
      description:
        'An information system designed to assist in patient diagnosis based on previous medical histories',
      ctaText: 'Click for the repo!',
      url: 'https://github.com/EaganKyoji/sirmt',
      tiltDeg: -6.5,
      isComingSoon: false,
    },
    {
      id: 'unet-cell',
      title: 'Microscopic Cell Segmentation Using U-Net',
      description:
        'An information system designed to assist in patient diagnosis based on previous medical histories',
      ctaText: 'Click for the repo!',
      url: 'https://www.kaggle.com/code/eaganrainmahasin/segmentation-u-net',
      tiltDeg: 1.5,
      isComingSoon: false,
    },
    {
      id: 'coming-soon',
      title: 'COMING SOON',
      description: '',
      ctaText: '',
      url: '',
      tiltDeg: -3,
      isComingSoon: true,
    },
  ],

  contact: {
    heading: 'Connect in Ink',
    japaneseHeading: 'お問い合わせ',
    subheading:
      'Have a dataset to decode, a model to architect, or an idea worth building? Leave a mark.',
    // PLACEHOLDER PERSONAL DETAILS: Replace with your real information
    name: 'Eagan',
    role: 'Data & Software Engineer',
    location: 'Sidoarjo, Indonesia (Remote Available)',
    email: 'eaganrain@gmail.com',
    availability: 'Open for collaborations & engineering roles',
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        handle: '@Eagan Kyoji',
        url: 'https://github.com/EaganKyoji',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'Eagan Rainmahasin Alma\'qushai',
        url: 'https://www.linkedin.com/in/eagan-rainmahasin-alma-qushai-010230329/',
      },
      {
        id: 'kaggle',
        label: 'Kaggle',
        handle: '@eaganrainmahasin',
        url: 'https://www.kaggle.com/eaganrainmahasin/code',
      },
    ],
  },
};