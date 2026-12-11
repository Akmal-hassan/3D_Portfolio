/**
 * Projects Data File
 * Add, reorder, or edit featured projects here without touching UI components.
 */
export const projectsData = [
  {
    id: 1,
    slug: 'bluebells-ecommerce',
    name: 'BlueBells – Mobile E-commerce Platform',
    category: 'E-Commerce / Full-Stack',
    shortDescription:
      'A mobile-first e-commerce storefront engineered for iPhone & Samsung retail, featuring dynamic product filtering, cart persistence, and MongoDB-backed order workflows.',
    overview:
      'BlueBells was designed to make high-ticket smartphone shopping feel effortless on mobile and desktop. It combines fast catalog filtering, specification comparisons, secure checkout state, and a structured Node.js + MongoDB backend.',
    highlights: [
      'Responsive storefront tuned for mobile shoppers and rapid product discovery',
      'RESTful product, cart, and order endpoints built with Express.js and MongoDB',
      'Clean visual hierarchy with instant variant selection and order summary tracking',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'CSS3'],
    image: '/images/project-bluebells.png',
    liveUrl: 'https://demo-bluebells-ecommerce.vercel.app',
    githubUrl: 'https://github.com/akmalhassan/bluebells-ecommerce',
  },
  {
    id: 2,
    slug: 'cloud-pharmacy-pos',
    name: 'Cloud Pharmacy – Medical POS SaaS',
    category: 'Healthcare SaaS / POS',
    shortDescription:
      'A complete medical Point-of-Sale SaaS interface built for pharmacies to manage prescriptions, batch inventory, rapid billing, and daily sales metrics.',
    overview:
      'Cloud Pharmacy streamlines counter checkout and stock supervision for medical stores. Built around clarity under pressure, it prioritizes barcode-friendly lookup, stock alerts, and structured invoice generation.',
    highlights: [
      'Real-time POS cart and billing workspace tailored for pharmacy counters',
      'Inventory batch, expiry tracking, and low-stock visibility',
      'Modular React + Tailwind CSS dashboard engineered for speed and legibility',
    ],
    technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB', 'REST APIs'],
    image: '/images/project-pharmacy.png',
    liveUrl: 'https://demo-cloud-pharmacy-pos.vercel.app',
    githubUrl: 'https://github.com/akmalhassan/cloud-pharmacy-pos',
  },
  {
    id: 3,
    slug: 'business-management-system',
    name: 'Business Management System',
    category: 'Enterprise MERN Suite',
    shortDescription:
      'An integrated operations platform uniting inventory control, customer records, invoicing, and revenue analytics into one scalable MERN workspace.',
    overview:
      'Built to replace fragmented spreadsheets, this Business Management System centralizes daily operations—giving business owners role-based views across stock movement, client accounts, and financial summaries.',
    highlights: [
      'Role-based access control and structured REST API architecture',
      'Unified ledger, invoice tracking, and operational analytics modules',
      'Built with clean React state patterns and MongoDB aggregation pipelines',
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS'],
    image: null,
    previewType: 'bms-architecture',
    liveUrl: 'https://github.com/akmalhassan',
    githubUrl: 'https://github.com/akmalhassan',
  },
  {
    id: 4,
    slug: 'multer-cloudinary-api',
    name: 'Multer & Cloudinary Media API',
    category: 'Backend Infrastructure',
    shortDescription:
      'A production-minded Node.js and Express.js file ingestion service handling multipart uploads, MIME validation, and automated Cloudinary CDN optimization.',
    overview:
      'Media handling is a bottleneck in many full-stack apps. This backend service provides secure upload middleware, file size and type guards, and clean Cloudinary asset transformations ready to plug into any MERN product.',
    highlights: [
      'Streamlined Multer middleware with strict file validation and cleanup',
      'Automatic Cloudinary upload, format optimization, and secure URL persistence',
      'Reusable REST endpoint design ready for e-commerce and SaaS platforms',
    ],
    technologies: ['Node.js', 'Express.js', 'Multer', 'Cloudinary', 'REST APIs'],
    image: '/images/project-multer.png',
    liveUrl: 'https://demo-multer-cloudinary-api.vercel.app',
    githubUrl: 'https://github.com/akmalhassan/multer-cloudinary-backend',
  },
];
