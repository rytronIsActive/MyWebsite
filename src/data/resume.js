/*
 * All of the site's content lives in this file.
 * Update your CV here and every page (and the search) follows.
 *
 * Card types
 *   feature  title, subtitle, meta, body, bullets, tags, and a visual:
 *            either `media` (images/videos, shown as a slideshow) or
 *            `stat` (a big number poster, used when there is no media).
 *   toplist  a ranked "top 5" style list
 *   genres   groups of skills shown as chips
 *   stats    a grid of big numbers
 *   links    the final card: links, CV download and a contact card
 *
 * Colours: each section sets one `theme` (see src/themes.js: code, academic,
 * career, projects, lime) and its cards alternate between that colour's main
 * and deep tones. A card can still set its own `theme` to override this.
 * Each section also sets a `motif`, its design:
 *   academic  University: serif type, a framed page, a round seal
 *   career    Work: a career timeline in the header (each card's `tab` and
 *             `when`), photos taped on like a pinboard
 * Projects have no section motif: each project card sets its own `theme` and
 * an `art` illustration (src/components/ProjectArt.jsx: xray, shop, shoe,
 * heart, thermal, berries) shown with its stat.
 * A card can also set `design` for a one-off look (University: tartan, sandstone).
 * The About section is styled as a code editor (`motif: 'code'`): each card
 * names a `file` in UPPER_SNAKE_CASE (shown as an editor tab) and can show a short `code` panel.
 *
 * Adding media to a feature card, e.g.
 *   media: [
 *     { type: 'image', src: 'media/gaiabot-1.jpg', alt: 'Detected strawberries' },
 *     { type: 'video', src: 'media/gaiabot-demo.mp4', poster: 'media/gaiabot-poster.jpg' },
 *     { type: 'image', src: 'media/logo.jpg', alt: 'Logo', fit: 'contain' },
 *   ]
 * A card with both media and a `stat` shows the stat as a sticker on the photos.
 * Put the files in /public/media. Paths are relative to the site root.
 */

export const profile = {
  name: 'Pak Him (Ryan) Kwok',
  firstName: 'Ryan',
  role: 'Software developer',
  location: 'Hong Kong',
  education: 'AI & Computer Science, University of Edinburgh',
  email: 'ryankwok991@gmail.com',
  // Phone number is left off the site's pages on purpose (bots harvest them).
  // The CV download (public/PakHimKwok_CV.pdf) is linked from the Links card.
  cvUrl: 'PakHimKwok_CV.pdf',
};

export const links = [
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/pakhimkwokryan/',
    display: 'linkedin.com/in/pakhimkwokryan',
  },
  {
    label: 'GitHub',
    url: 'https://github.com/rytronIsActive',
    display: 'github.com/rytronIsActive',
  },
  {
    label: 'Email',
    url: 'mailto:ryankwok991@gmail.com',
    display: 'ryankwok991@gmail.com',
  },
];

export const sections = [
  {
    id: 'about',
    title: 'About',
    blurb: 'Who I am and what I work with',
    theme: 'code',
    motif: 'code',
    cards: [
      {
        type: 'feature',
        id: 'hello',
        file: 'ABOUT_ME',
        kicker: 'Meet',
        title: 'Pak Him (Ryan) Kwok',
        subtitle: 'Software developer · Edinburgh AI & CS graduate',
        body:
          'I graduated in Artificial Intelligence and Computer Science from the University of Edinburgh, and I am looking for software developer roles. I am a fast learner who is keen to pick up new technologies, and I am strongest in Java, Python, JavaScript and SQL.',
        tags: ['Java', 'Spring Boot', 'React', 'PyTorch'],
        media: [{ type: 'image', src: 'media/about-ryan.jpg', alt: 'Ryan at lunch, smiling over a pizza' }],
      },
      {
        type: 'toplist',
        id: 'languages',
        file: 'TOP_LANGUAGES',
        code: `langs = ["Java", "Python", "JavaScript",
         "SQL", "HTML & CSS"]
for rank, lang in enumerate(langs, 1):
    print(f"#{rank} {lang}")`,
        kicker: 'On repeat',
        title: 'Top languages',
        items: [
          { name: 'Java', note: 'Spring Boot, Spring MVC, JUnit, Maven' },
          { name: 'Python', note: 'PyTorch, OpenCV, BeautifulSoup' },
          { name: 'JavaScript', note: 'React, Next.js, Node.js' },
          { name: 'SQL', note: 'Querying and cleaning datasets' },
          { name: 'HTML & CSS', note: 'Flexbox, Grid, Tailwind CSS' },
        ],
      },
      {
        type: 'genres',
        id: 'skills',
        file: 'TECH_STACK',
        code: `backend:  [Spring Boot, Microservices]
frontend: [React, Next.js, Tailwind]
ai:       [PyTorch, Computer Vision]
infra:    [Docker, AWS EC2, Linux]`,
        kicker: 'Top genres',
        title: 'What I work on',
        groups: [
          { name: 'Backend', items: ['Spring Boot', 'Spring MVC', 'OOP', 'RESTful APIs', 'Microservices'] },
          { name: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
          { name: 'AI', items: ['PyTorch', 'Computer Vision', 'LLMs'] },
          { name: 'Testing & automation', items: ['JUnit', 'Selenium'] },
          { name: 'Tools & infrastructure', items: ['Maven', 'Docker', 'AWS EC2', 'Linux', 'Git'] },
          { name: 'Engineering', items: ['SOLID', 'Performance optimisation'] },
          { name: 'Web scraping', items: ['BeautifulSoup'] },
        ],
      },
      {
        type: 'toplist',
        id: 'certifications',
        file: 'CERTIFICATIONS',
        code: `{
  "microsoft": "Azure AI Fundamentals",
  "ibm": "Machine Learning with Python",
  "mit": "Data Science & Machine Learning"
}`,
        kicker: 'Certifications',
        title: 'Certified',
        items: [
          { name: 'Azure AI Fundamentals', note: 'Microsoft' },
          { name: 'Machine Learning with Python', note: 'IBM' },
          { name: 'Data Science & Machine Learning', note: 'MIT' },
        ],
      },
      {
        type: 'stats',
        id: 'numbers',
        file: 'BY_THE_NUMBERS',
        code: `SELECT COUNT(*) FROM projects;  -- 6
SELECT COUNT(*) FROM roles;     -- 4
SELECT COUNT(*) FROM degrees;   -- 1
SELECT COUNT(*) FROM certs;     -- 3`,
        kicker: 'By the numbers',
        title: 'The short version',
        stats: [
          { value: '6', label: 'projects' },
          { value: '4', label: 'roles and programmes' },
          { value: '1', label: 'degree' },
          { value: '3', label: 'certifications' },
        ],
      },
    ],
  },
  {
    id: 'university',
    title: 'University',
    blurb: 'Four years of AI & CS in Edinburgh',
    theme: 'academic',
    motif: 'academic',
    cards: [
      {
        type: 'feature',
        id: 'edinburgh',
        theme: 'tartan',
        design: 'tartan',
        kicker: '2021 – 2025',
        title: 'The University of Edinburgh',
        subtitle: 'BSc (Hons) Artificial Intelligence and Computer Science',
        meta: 'Scotland · 09/2021 – 07/2025',
        bullets: ['Second Class Honours, Division 1 (2:1)'],
        tags: ['Artificial Intelligence', 'Computer Science'],
        stat: { value: '4 yrs', label: 'in Scotland' },
        media: [
          { type: 'image', src: 'media/uni-old-college.jpg', alt: 'Ryan in the Old College quad, University of Edinburgh' },
          { type: 'image', src: 'media/uni-edinburgh-skyline.jpg', alt: 'Edinburgh rooftops and a spire under a rainbow' },
          { type: 'image', src: 'media/uni-edinburgh-night.jpg', alt: 'The Scott Monument lit up at night above an EDINBURGH sign' },
        ],
      },
      {
        type: 'feature',
        id: 'uni-life',
        kicker: 'What I did there',
        title: 'Four years at Informatics',
        subtitle: 'School of Informatics, University of Edinburgh',
        body:
          'I spent four years in Edinburgh learning how to build software and how to make machines learn. Coursework covered object-oriented programming, algorithms and data structures, and software engineering practice. Outside lectures I built deep-learning projects in medical imaging, robotics and autonomous driving, and came home in the summer of 2024 to intern at ASTRI. I graduated in July 2025 with a 2:1.',
        tags: ['PyTorch', 'Computer Vision', 'Object-Oriented Programming'],
        stat: { value: '2:1', label: 'BSc (Hons), July 2025' },
        media: [
          { type: 'image', src: 'media/uni-informatics-graduation.jpg', alt: 'Ryan in his graduation gown at the School of Informatics' },
          { type: 'image', src: 'media/uni-appleton-tower.jpg', alt: 'Ryan in his gown outside Appleton Tower' },
          { type: 'image', src: 'media/uni-graduation-portrait.jpg', alt: 'Graduation portrait of Ryan holding his degree' },
        ],
      },
      {
        type: 'toplist',
        id: 'courses',
        theme: 'sandstone',
        design: 'sandstone',
        kicker: 'Selected courses',
        title: 'Courses that stuck',
        items: [
          { name: 'Object-Oriented Programming' },
          { name: 'Software Engineering and Professional Practice' },
          { name: 'Introduction to Algorithms and Data Structures' },
        ],
      },
    ],
  },
  {
    id: 'work',
    title: 'Work',
    blurb: 'Consulting, research and engineering',
    theme: 'career',
    motif: 'career',
    cards: [
      {
        type: 'feature',
        id: 'guidemy',
        tab: 'Guidemy',
        when: 'Now',
        kicker: '07/2026 – Present',
        title: 'Software Engineering Programme',
        subtitle: 'Guidemy Institute of Technology',
        meta: 'Full time',
        bullets: [
          'Advanced Java and software engineering mentorship: OOP, SOLID principles, abstraction, inheritance, polymorphism, generics, Optional and the Stream API.',
          'Studied JVM memory management: stack, heap, method area (Metaspace), object references, garbage collection and class loading.',
          'Explored Java Collections Framework internals (ArrayList, LinkedList, HashMap, HashSet, TreeSet): hashing, data structures, algorithmic complexity and performance trade-offs.',
          'Learnt system design and microservice architecture: service decomposition, RESTful APIs, scalability and architectural trade-offs.',
          'Currently developing an end-to-end, cloud-deployable full-stack application, integrating frontend, backend services, database management and deployment workflows.',
        ],
        tags: ['Java', 'OOP', 'SOLID', 'JVM', 'Stream API', 'System design', 'Microservices', 'RESTful APIs'],
        stat: { value: 'Now', label: 'building an end-to-end, cloud-deployable full-stack app' },
      },
      {
        type: 'feature',
        id: 'fdm',
        tab: 'FDM',
        when: '2026',
        kicker: '04/2026 – 06/2026',
        title: 'Software Consultant',
        subtitle: 'FDM Group',
        meta: 'Full time',
        bullets: [
          'Implemented a Java elevator simulation using OOP, multithreading and TDD, correctly coordinating passenger loading and transportation under predefined operating conditions.',
          'Analysed and maintained a Hong Kong airport traffic dataset in SQL: cleaning and modifying records and running multi-condition queries across flight codes, airlines, times and origin airports.',
          'Built a Unix/Bash recycle-bin script with shell commands and loops to replicate file deletion and restoration.',
          'Co-developed an opportunity-matching MVP with HSBC using spec-driven development. It ranked candidates across 8 clean-power ecosystem categories and 15 approved pairings by geography, sector fit and weighted preferences, with an explainable rationale for each recommendation.',
        ],
        tags: ['Java', 'Multithreading', 'TDD', 'SQL', 'Bash', 'Unix', 'Spec-driven development'],
        media: [
          {
            type: 'video',
            src: 'media/fdm-hsbc-mvp-demo.mp4',
            poster: 'media/fdm-hsbc-mvp-demo-poster.jpg',
            alt: 'Screen recording of the opportunity-matching MVP dashboard',
            fit: 'contain',
          },
          { type: 'image', src: 'media/fdm-hsbc-team.jpg', alt: 'The FDM and HSBC team in front of the event banners' },
          { type: 'image', src: 'media/fdm-hsbc-build-1.jpg', alt: 'Ryan coding the MVP while mentors look on' },
          { type: 'image', src: 'media/fdm-hsbc-build-2.jpg', alt: 'The team reviewing the MVP at a desk' },
        ],
      },
      {
        type: 'feature',
        id: 'wsd',
        tab: 'WSD',
        when: '2025–26',
        kicker: '11/2025 – 02/2026',
        title: 'Technical Consultant',
        subtitle: 'WSD (formerly WallStreetDocs)',
        meta: 'Full time',
        body:
          'Financial technology company providing document, data and workflow automation for structured products and global financial institutions.',
        bullets: [
          'Developed and enhanced PHP-based document automation for Morgan Stanley: legal wording updates, new ETF onboarding, and changes to pricing supplements and term sheets.',
          'Translated evolving client and product requirements into automated document-generation logic aligned with client-specific specifications.',
          'Managed change requests for Morgan Stanley Taiwan and served as the primary request handler for Barclays Taiwan, working with internal teams and senior banking stakeholders.',
        ],
        tags: ['PHP', 'Document automation', 'Requirements', 'Stakeholder management'],
        media: [
          { type: 'image', src: 'media/wsd-logo.jpg', alt: 'WSD logo', fit: 'contain' },
        ],
      },
      {
        type: 'feature',
        id: 'astri',
        tab: 'ASTRI',
        when: '2024',
        kicker: '06/2024 – 08/2024',
        title: 'Summer Intern',
        subtitle: 'ASTRI (Hong Kong Applied Science and Technology Research Institute)',
        meta: 'Summer internship',
        bullets: [
          'Selected as 1 of 110 interns from 3,000+ applicants for the 2024 Summer Internship Programme, an intake rate under 3.7%.',
          'Contributed to a joint 3D scene-reconstruction demonstration with HKUST, using LiDAR to capture and reconstruct an indoor conference room.',
          'Evaluated and prototyped COLMAP, GLOMAP and 3D Gaussian Splatting for real-world object and indoor scene reconstruction.',
          'Configured ROS/URDF and Isaac ROS Nvblox environments to explore voxel mapping, occupancy grids and mobile-robot navigation.',
        ],
        tags: ['LiDAR', '3D reconstruction', 'COLMAP', 'GLOMAP', '3D Gaussian Splatting', 'ROS', 'Isaac ROS Nvblox'],
        media: [
          { type: 'image', src: 'media/astri-team.jpg', alt: 'Ryan and fellow interns in front of the ASTRI sign' },
          { type: 'image', src: 'media/astri-presentation.jpg', alt: 'A research presentation in an ASTRI lecture room' },
          { type: 'image', src: 'media/astri-3d-reconstruction.jpg', alt: 'A 3D-reconstructed bunny model on screen' },
          { type: 'image', src: 'media/astri-point-cloud.jpg', alt: 'A full-screen 3D scan viewer reflecting the interns' },
          { type: 'image', src: 'media/astri-interns.jpg', alt: 'ASTRI interns in matching T-shirts at a team bowling outing' },
        ],
      },
    ],
  },
  {
    id: 'projects',
    title: 'Projects',
    blurb: 'From vertebrae to strawberries',
    theme: 'projects',
    cards: [
      {
        type: 'toplist',
        id: 'top-projects',
        kicker: 'Top projects',
        title: 'Six things I built',
        items: [
          { name: 'Lumbosacral Radiograph', note: 'YOLOv8 segmentation' },
          { name: 'Eazy Store', note: 'React e-commerce storefront' },
          { name: 'AI Shoe Vendor', note: 'LLM shopping chatbot' },
          { name: 'ProjectX', note: 'Multimodal cardiac diagnosis · 2nd place' },
          { name: 'Robust 3D Occupancy', note: 'Autonomous driving perception' },
          { name: 'GaiaBot', note: 'Strawberry-harvesting robot vision' },
        ],
      },
      {
        type: 'feature',
        id: 'radiograph',
        theme: 'xray',
        art: 'xray',
        kicker: 'Medical imaging',
        title: 'Lumbosacral Radiograph Project',
        bullets: [
          'Developed a medical image segmentation pipeline using YOLOv8 to identify vertebral structures.',
          'Manually annotated six vertebral levels (L1–L5 and S1) in lumbosacral radiographs.',
          'Generated pixel-level ground-truth segmentation masks from annotated radiographs.',
          'Trained a YOLOv8 segmentation model for automated vertebral localisation and labelling.',
        ],
        tags: ['YOLOv8', 'Segmentation', 'Computer Vision', 'Python'],
        stat: { value: '6', label: 'vertebral levels annotated by hand: L1–L5 and S1' },
      },
      {
        type: 'feature',
        id: 'eazy-store',
        theme: 'shop',
        art: 'shop',
        kicker: 'Web',
        title: 'Eazy Store',
        bullets: [
          'Built and self-hosted an e-commerce storefront using React, JavaScript, CSS, Vite and Node.js.',
          'Developed reusable React JSX components for navigation, product listings and page layouts.',
          'Implemented dynamic component rendering and data passing with React props.',
          'Designed responsive interfaces using CSS Flexbox, Grid and transitions.',
          'Configured Vite for development and production builds, with Node.js/npm for dependencies.',
        ],
        tags: ['React', 'JavaScript', 'CSS', 'Vite', 'Node.js'],
        stat: { value: 'React', label: '+ Vite + Node.js, built and self-hosted' },
      },
      {
        type: 'feature',
        id: 'shoe-vendor',
        theme: 'shoe',
        art: 'shoe',
        kicker: 'LLM',
        title: 'AI Shoe Vendor',
        bullets: [
          'Developed an LLM-powered shopping chatbot using Python, Gradio ChatInterface and the OpenAI API.',
          'Integrated OpenAI function calling and JSON schemas to connect the LLM to a shoe database.',
          'Built a tool execution workflow for function selection, argument generation and response generation.',
          'Supported conversational product discovery, selection and simulated checkout.',
        ],
        tags: ['Python', 'Gradio', 'OpenAI API', 'Function calling', 'JSON Schema', 'LLMs'],
        stat: { value: '3', label: 'step tool workflow: choose a function, generate arguments, respond' },
      },
      {
        type: 'feature',
        id: 'projectx',
        theme: 'heart',
        art: 'heart',
        kicker: 'Healthcare AI · 2nd place',
        title: 'ProjectX: Multimodal Cardiac Diagnosis',
        bullets: [
          'Developed a multimodal cardiac classification model in PyTorch, combining heart sounds and demographics.',
          'Preprocessed audio with 4,000 → 1,000 Hz downsampling, spectrogram generation and zero-padding.',
          'Extracted features using CNN spatial attention and Bi-LSTM temporal attention.',
          'Integrated a hypernetwork to generate patient-specific classification weights and biases.',
          'Achieved 0.6419 AUROC in 5-fold cross-validation, outperforming the 0.5584 baseline.',
          'Awarded 2nd place among 200+ participants from 40+ universities.',
        ],
        tags: ['PyTorch', 'CNN', 'Bi-LSTM', 'Attention', 'Hypernetwork', 'Audio'],
        stat: { value: '2nd', label: 'place among 200+ participants from 40+ universities' },
      },
      {
        type: 'feature',
        id: 'occupancy',
        theme: 'thermal',
        art: 'thermal',
        kicker: 'Autonomous driving',
        title: 'Robust 3D Occupancy Perception',
        bullets: [
          'Developed a 3D occupancy prediction pipeline using Python, PyTorch and OccNeRF.',
          'Generated simulated thermal images from nuScenes by keeping only the RGB red channel.',
          'Configured Docker/CUDA 11.3 and optimised RTX 4090 training with FP16 mixed precision.',
          'Reduced dataset size by 20× and trained OccNeRF models over 12 epochs.',
          'Benchmarked predictions against LiDAR ground truth using AbsRel, RMSE and depth-threshold accuracy.',
          'Showed that thermal-like inputs retained 80–85% of RGB depth-threshold performance.',
        ],
        tags: ['Python', 'PyTorch', 'OccNeRF', 'Docker', 'CUDA', 'nuScenes', 'FP16'],
        stat: { value: '80–85%', label: 'of RGB depth-threshold performance kept with thermal-like inputs' },
      },
      {
        type: 'feature',
        id: 'gaiabot',
        theme: 'berries',
        art: 'berries',
        kicker: 'Robotics',
        title: 'GaiaBot: Strawberry-Harvesting Robot',
        bullets: [
          'Developed a YOLOv5 object detection model using Python, PyTorch and OpenCV.',
          'Trained on 654 annotated images to classify ripe strawberries, unripe strawberries and peduncles.',
          'Generated bounding boxes, class predictions and confidence scores for robotic harvesting decisions.',
          'Achieved a peak F1 score of 0.73 across 159 validation images.',
          'Attained 0.918 precision-recall AUC for ripe strawberry detection.',
        ],
        tags: ['YOLOv5', 'Python', 'PyTorch', 'OpenCV', 'Object detection'],
        stat: { value: '0.918', label: 'precision-recall AUC for ripe strawberry detection' },
      },
    ],
  },
  {
    id: 'links',
    title: 'Links',
    blurb: 'Where to find me',
    theme: 'lime',
    cards: [
      {
        type: 'links',
        id: 'links',
        kicker: 'Say hello',
        title: "Let's talk.",
        body: 'Thanks for reading. Here is where to find me.',
      },
    ],
  },
];
