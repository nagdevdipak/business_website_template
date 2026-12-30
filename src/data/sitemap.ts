export interface NavLinkItem {
  label: string;
  to: string;
  description: string;
}

export interface NavGroup {
  id: string;
  label: string;
  to?: string;
  items: NavLinkItem[];
}

export interface JourneyStep {
  label: string;
  to: string;
  summary: string;
}

export interface PageContentSpec {
  slug: string;
  eyebrow: string;
  title: string;
  lead: string;
  phaseNote: string;
  disclaimer?: string;
  sections: {
    heading: string;
    body: string;
    items?: string[];
  }[];
  relatedLinks?: { label: string; to: string }[];
  journeyIndex?: number;
}

export const ORG_PLACEHOLDER = {
  name: '[Organization Name Placeholder]',
  shortName: '[Org Name]',
  tagline: 'Replace with approved organization tagline and positioning statement.',
  email: '[contact-email@organization-domain]',
  phone: '[+91-XXXXXXXXXX]',
  address: '[Registered Office Address — Replace with approved address]',
  hours: '[Business Hours — Replace with approved schedule]',
};

export const PRIMARY_NAV_GROUPS: NavGroup[] = [
  {
    id: 'who-we-are',
    label: 'Who We Are',
    items: [
      { label: 'Organization Overview', to: '/who-we-are', description: 'Mission, history, and core profile' },
      { label: 'Our Business Ecosystem', to: '/business-ecosystem', description: 'Connected ventures and initiatives' },
      { label: 'Our Philosophy', to: '/philosophy', description: 'Guiding principles and values' },
      { label: 'How We Work', to: '/how-we-work', description: 'Approach, methodology, and execution' },
      { label: 'Founder / CMD', to: '/founder-cmd', description: 'Leadership profile and message' },
      { label: 'Our Achievements', to: '/achievements', description: 'Verified milestones and recognitions' },
      { label: 'Books & Thoughts', to: '/books-and-thoughts', description: 'Publications and perspectives' },
      { label: 'Pan India → Global Vision', to: '/pan-india-global-vision', description: 'Regional reach and global roadmap' },
    ],
  },
  {
    id: 'offerings',
    label: 'Offerings',
    items: [
      { label: 'Book Selling', to: '/books', description: 'Books by Dr. D. D. Dhongade Patil' },
      { label: 'Blogs', to: '/blogs', description: 'Articles, insights, and commentary' },
      { label: 'Live Webinar', to: '/webinars', description: 'Upcoming live sessions and events' },
      { label: 'Life Coach', to: '/life-coach', description: 'Coaching services and enquiry' },
      { label: 'Foreign Tours', to: '/foreign-tours', description: 'Tour packages and travel enquiries' },
      { label: 'Awards', to: '/awards', description: 'Honours and official recognitions' },
    ],
  },
  {
    id: 'impact',
    label: 'Our Impact',
    items: [
      { label: 'Impact Overview', to: '/impact', description: 'All six focus areas at a glance' },
      { label: 'Employment', to: '/impact/employment', description: 'Job creation and livelihood initiatives' },
      { label: 'Entrepreneurship', to: '/impact/entrepreneurship', description: 'Enabling new business builders' },
      { label: 'Financial Literacy', to: '/impact/financial-literacy', description: 'Financial awareness programmes' },
      { label: 'Skill Development', to: '/impact/skill-development', description: 'Training and capability building' },
      { label: 'Technology', to: '/impact/technology', description: 'Digital enablement and innovation' },
      { label: 'Social Contribution', to: '/impact/social-contribution', description: 'Community outreach and responsibility' },
    ],
  },
  {
    id: 'media',
    label: 'Media & Gallery',
    items: [
      { label: 'All Media & Gallery', to: '/gallery', description: 'Browse every category' },
      { label: 'Events', to: '/gallery/events', description: 'Conference and programme highlights' },
      { label: 'Awards', to: '/gallery/awards', description: 'Award ceremonies and recognitions' },
      { label: 'Business Events', to: '/gallery/business-events', description: 'Summits, meets, and launches' },
      { label: 'Team', to: '/gallery/team', description: 'Leadership and team moments' },
      { label: 'Media Coverage', to: '/gallery/media-coverage', description: 'Press and public features' },
      { label: 'Photos / Videos', to: '/gallery/photos-videos', description: 'Curated visual archive' },
    ],
  },
  {
    id: 'careers',
    label: 'Careers',
    items: [
      { label: 'Join Our Team', to: '/careers', description: 'Life and culture at the organization' },
      { label: 'Current Openings', to: '/careers/openings', description: 'Explore open positions' },
      { label: 'Departments', to: '/careers/departments', description: 'Teams across the ecosystem' },
      { label: 'Employee Benefits', to: '/careers/benefits', description: 'Approved benefits and growth' },
      { label: 'Apply Now', to: '/careers/apply', description: 'Submit an application' },
    ],
  },
];

export const TOP_LEVEL_LINKS: NavLinkItem[] = [
  { label: 'News & Updates', to: '/news', description: 'Latest announcements and press updates' },
  { label: 'Contact', to: '/contact', description: 'Reach out to the organization' },
];

export const EXPLORE_JOURNEY: JourneyStep[] = [
  { label: 'Who We Are', to: '/who-we-are', summary: 'Organization overview' },
  { label: 'Our Business Ecosystem', to: '/business-ecosystem', summary: 'Connected verticals' },
  { label: 'Our Philosophy', to: '/philosophy', summary: 'Values & purpose' },
  { label: 'How We Work', to: '/how-we-work', summary: 'Process & governance' },
  { label: 'Founder / CMD', to: '/founder-cmd', summary: 'Leadership profile' },
  { label: 'Our Achievements', to: '/achievements', summary: 'Verified milestones' },
  { label: 'Books & Thoughts', to: '/books-and-thoughts', summary: 'Publications & ideas' },
  { label: 'Pan India → Global Vision', to: '/pan-india-global-vision', summary: 'Expansion roadmap' },
  { label: 'News / Media', to: '/news', summary: 'Updates & coverage' },
  { label: 'Contact Us', to: '/contact', summary: 'Start a conversation' },
];

export const IMPACT_CATEGORIES = [
  {
    slug: 'employment',
    label: 'Employment',
    description: 'Replace with approved overview of employment and livelihood initiatives.',
  },
  {
    slug: 'entrepreneurship',
    label: 'Entrepreneurship',
    description: 'Replace with approved overview of entrepreneurship mentorship and ventures.',
  },
  {
    slug: 'financial-literacy',
    label: 'Financial Literacy',
    description: 'Replace with approved overview of financial literacy workshops and outreach.',
  },
  {
    slug: 'skill-development',
    label: 'Skill Development',
    description: 'Replace with approved overview of training, skilling, and capability programmes.',
  },
  {
    slug: 'technology',
    label: 'Technology',
    description: 'Replace with approved overview of technology adoption and digital platforms.',
  },
  {
    slug: 'social-contribution',
    label: 'Social Contribution',
    description: 'Replace with approved overview of community and social responsibility initiatives.',
  },
] as const;

export const GALLERY_CATEGORIES = [
  { slug: 'all', label: 'All' },
  { slug: 'events', label: 'Events' },
  { slug: 'awards', label: 'Awards' },
  { slug: 'business-events', label: 'Business Events' },
  { slug: 'team', label: 'Team' },
  { slug: 'media-coverage', label: 'Media Coverage' },
  { slug: 'photos-videos', label: 'Photos / Videos' },
] as const;

export const FOOTER_COLUMNS = [
  {
    heading: 'Who We Are',
    links: [
      { label: 'Organization Overview', to: '/who-we-are' },
      { label: 'Our Business Ecosystem', to: '/business-ecosystem' },
      { label: 'Our Philosophy', to: '/philosophy' },
      { label: 'How We Work', to: '/how-we-work' },
      { label: 'Founder / CMD', to: '/founder-cmd' },
      { label: 'Our Achievements', to: '/achievements' },
      { label: 'Books & Thoughts', to: '/books-and-thoughts' },
      { label: 'Pan India → Global Vision', to: '/pan-india-global-vision' },
    ],
  },
  {
    heading: 'Offerings',
    links: [
      { label: 'Book Selling', to: '/books' },
      { label: 'Blogs', to: '/blogs' },
      { label: 'Live Webinar', to: '/webinars' },
      { label: 'Life Coach', to: '/life-coach' },
      { label: 'Foreign Tours', to: '/foreign-tours' },
      { label: 'Awards', to: '/awards' },
    ],
  },
  {
    heading: 'Our Impact',
    links: IMPACT_CATEGORIES.map((c) => ({ label: c.label, to: `/impact/${c.slug}` })),
  },
  {
    heading: 'Media, Careers & News',
    links: [
      { label: 'Media & Gallery', to: '/gallery' },
      { label: 'Join Our Team', to: '/careers' },
      { label: 'Current Openings', to: '/careers/openings' },
      { label: 'Departments', to: '/careers/departments' },
      { label: 'Employee Benefits', to: '/careers/benefits' },
      { label: 'Apply Now', to: '/careers/apply' },
      { label: 'News & Updates', to: '/news' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
];

export const SECTION_PAGES: Record<string, PageContentSpec> = {
  'who-we-are': {
    slug: 'who-we-are',
    eyebrow: 'Who We Are',
    title: 'Organization Overview',
    lead: 'Replace with an approved introduction summarizing the organization’s purpose, legal identity, and core mandate.',
    phaseNote: 'Database-backed CMS page content will be connected in Phase 5.',
    journeyIndex: 0,
    sections: [
      {
        heading: 'Our Identity & Mandate',
        body: 'Replace with approved organization history, founding year, mission statement, and vision statement.',
      },
      {
        heading: 'What We Focus On',
        body: 'Outline the primary domains, communities served, and long-term commitments once approved by leadership.',
        items: [
          'Replace with approved pillar 1',
          'Replace with approved pillar 2',
          'Replace with approved pillar 3',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Our Business Ecosystem', to: '/business-ecosystem' },
      { label: 'Our Philosophy', to: '/philosophy' },
      { label: 'Founder / CMD', to: '/founder-cmd' },
    ],
  },
  'business-ecosystem': {
    slug: 'business-ecosystem',
    eyebrow: 'Who We Are',
    title: 'Our Business Ecosystem',
    lead: 'Replace with approved narrative explaining how each business vertical, initiative, and knowledge platform fits together.',
    phaseNote: 'Ecosystem vertical cards will be managed through the CMS in Phase 5.',
    journeyIndex: 1,
    sections: [
      {
        heading: 'Connected Verticals',
        body: 'List only confirmed entities, divisions, or initiatives approved for public display.',
        items: [
          '[Vertical / Entity 1 — Replace with approved name and summary]',
          '[Vertical / Entity 2 — Replace with approved name and summary]',
          '[Vertical / Entity 3 — Replace with approved name and summary]',
        ],
      },
      {
        heading: 'Synergy & Value Creation',
        body: 'Replace with approved explanation of how shared leadership, governance, and technology connect the ecosystem.',
      },
    ],
    relatedLinks: [
      { label: 'How We Work', to: '/how-we-work' },
      { label: 'Our Impact', to: '/impact' },
    ],
  },
  philosophy: {
    slug: 'philosophy',
    eyebrow: 'Who We Are',
    title: 'Our Philosophy',
    lead: 'Replace with approved statement of core beliefs, ethical standards, and guiding values.',
    phaseNote: 'Editable via the CMS in Phase 5.',
    journeyIndex: 2,
    sections: [
      {
        heading: 'Core Values',
        body: 'Provide concise, authentic value statements approved by the organization.',
        items: [
          '[Value 1 — Replace with approved heading and description]',
          '[Value 2 — Replace with approved heading and description]',
          '[Value 3 — Replace with approved heading and description]',
        ],
      },
      {
        heading: 'Commitment to Stakeholders',
        body: 'Replace with approved commitments to customers, partners, team members, and society.',
      },
    ],
    relatedLinks: [
      { label: 'How We Work', to: '/how-we-work' },
      { label: 'Social Contribution', to: '/impact/social-contribution' },
    ],
  },
  'how-we-work': {
    slug: 'how-we-work',
    eyebrow: 'Who We Are',
    title: 'How We Work',
    lead: 'Replace with approved overview of operational processes, collaboration model, and quality standards.',
    phaseNote: 'Editable via the CMS in Phase 5.',
    journeyIndex: 3,
    sections: [
      {
        heading: 'Operating Principles',
        body: 'Describe how initiatives move from planning and validation to delivery and review.',
        items: [
          'Step 1 — [Replace with approved stage description]',
          'Step 2 — [Replace with approved stage description]',
          'Step 3 — [Replace with approved stage description]',
          'Step 4 — [Replace with approved stage description]',
        ],
      },
      {
        heading: 'Governance & Transparency',
        body: 'Replace with approved governance, compliance, and accountability practices.',
      },
    ],
    relatedLinks: [
      { label: 'Founder / CMD', to: '/founder-cmd' },
      { label: 'Careers', to: '/careers' },
    ],
  },
  'founder-cmd': {
    slug: 'founder-cmd',
    eyebrow: 'Who We Are',
    title: 'Founder / CMD',
    lead: 'Replace with approved biography and leadership profile. No biographical details have been fabricated.',
    phaseNote: 'Founder profile, approved portrait, and message will be managed in the CMS (Phase 5).',
    journeyIndex: 4,
    sections: [
      {
        heading: 'Leadership Message',
        body: 'Replace with an approved quote or welcome note from the Founder / CMD.',
      },
      {
        heading: 'Profile & Background',
        body: 'Replace with verified education, career milestones, and areas of focus supplied by the organization.',
      },
    ],
    relatedLinks: [
      { label: 'Books & Thoughts', to: '/books-and-thoughts' },
      { label: 'Book Selling', to: '/books' },
      { label: 'Our Achievements', to: '/achievements' },
    ],
  },
  achievements: {
    slug: 'achievements',
    eyebrow: 'Who We Are',
    title: 'Our Achievements',
    lead: 'Replace with verified organizational milestones, recognitions, and historical highlights.',
    phaseNote: 'Achievement records and verified metrics will be database-backed in Phase 5.',
    disclaimer: 'Only verified metrics and documented milestones entered by an authorized administrator should be published here.',
    journeyIndex: 5,
    sections: [
      {
        heading: 'Key Milestones',
        body: 'No sample numbers or claims are shown until verified records are supplied.',
        items: [
          '[Year] — [Replace with verified milestone]',
          '[Year] — [Replace with verified milestone]',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Awards', to: '/awards' },
      { label: 'Our Impact', to: '/impact' },
    ],
  },
  'books-and-thoughts': {
    slug: 'books-and-thoughts',
    eyebrow: 'Who We Are',
    title: 'Books & Thoughts',
    lead: 'Explore published books by Dr. D. D. Dhongade Patil alongside approved articles and reflections.',
    phaseNote: 'Connected to the Books catalogue and Blogs CMS in Phases 5 and 6.',
    journeyIndex: 6,
    sections: [
      {
        heading: 'Published Works',
        body: 'Browse official titles, synopses, pricing, and availability once added to the catalogue.',
      },
      {
        heading: 'Selected Thoughts & Articles',
        body: 'Approved essays, commentary, and reading guides will appear here automatically from the blog module.',
      },
    ],
    relatedLinks: [
      { label: 'Book Selling Catalogue', to: '/books' },
      { label: 'Read Blogs', to: '/blogs' },
    ],
  },
  'pan-india-global-vision': {
    slug: 'pan-india-global-vision',
    eyebrow: 'Who We Are',
    title: 'Pan India → Global Vision',
    lead: 'Replace with approved overview of regional presence across India and future international expansion goals.',
    phaseNote: 'Map/presence records and roadmap items will be managed in the CMS (Phase 5).',
    journeyIndex: 7,
    sections: [
      {
        heading: 'Pan India Expansion',
        body: 'Replace with confirmed states, cities, offices, or active regions — do not list unconfirmed locations.',
      },
      {
        heading: 'Global Vision',
        body: 'Replace with approved international goals, partnerships, and strategic timeline.',
      },
    ],
    relatedLinks: [
      { label: 'Foreign Tours', to: '/foreign-tours' },
      { label: 'News & Updates', to: '/news' },
    ],
  },
  books: {
    slug: 'books',
    eyebrow: 'Offerings',
    title: 'Book Selling — Books by Dr. D. D. Dhongade Patil',
    lead: 'Official catalogue placeholder for books authored by Dr. D. D. Dhongade Patil. Prices, covers, and stock will be loaded from the database.',
    phaseNote: 'Full catalogue, search/filters, cart, checkout, and sandbox payment verification will be built in Phase 6.',
    disclaimer: 'Shipping, tax, refund, cancellation, and invoice rules must be confirmed by the organization before production launch.',
    sections: [
      {
        heading: 'Catalogue Preview',
        body: 'No fabricated titles or prices are listed. Once authorized staff add books in the admin dashboard, they will display here with cover image, synopsis, price, and availability.',
      },
    ],
    relatedLinks: [
      { label: 'Books & Thoughts', to: '/books-and-thoughts' },
      { label: 'Blogs', to: '/blogs' },
    ],
  },
  blogs: {
    slug: 'blogs',
    eyebrow: 'Offerings',
    title: 'Blogs',
    lead: 'Insights, commentary, and knowledge articles published by authorized editors.',
    phaseNote: 'Blog listing, categories, tags, detail pages, and publishing workflow will be connected in Phase 5.',
    sections: [
      {
        heading: 'Latest Articles',
        body: 'No sample articles have been invented. Published blog posts will appear here with category filters and SEO metadata.',
      },
    ],
    relatedLinks: [
      { label: 'News & Updates', to: '/news' },
      { label: 'Books & Thoughts', to: '/books-and-thoughts' },
    ],
  },
  webinars: {
    slug: 'webinars',
    eyebrow: 'Offerings',
    title: 'Live Webinar & Events',
    lead: 'Upcoming live webinars, workshops, and business events with online registration.',
    phaseNote: 'Event listings, capacity tracking, and registration workflows will be connected in Phase 5.',
    disclaimer: 'Private meeting links are never exposed publicly and are shared only with confirmed registrants. Attendance, payment, and cancellation policies are configurable.',
    sections: [
      {
        heading: 'Upcoming Live Sessions',
        body: 'No placeholder schedules are invented. Authorized staff will publish session dates, time zones, venues, and registration deadlines from the CMS.',
      },
    ],
    relatedLinks: [
      { label: 'Media & Gallery — Events', to: '/gallery/events' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  'life-coach': {
    slug: 'life-coach',
    eyebrow: 'Offerings',
    title: 'Life Coach',
    lead: 'Replace with approved overview of coaching programmes, focus areas, and coach profile.',
    phaseNote: 'Appointment/enquiry form and admin lead management will be connected in Phase 6.',
    disclaimer: 'Coaching services are not presented as medical or mental-health treatment unless the organization holds required qualifications and explicitly approves such a statement.',
    sections: [
      {
        heading: 'Programme Overview',
        body: 'Replace with approved description of individual or group coaching formats, session structure, and intended audience.',
      },
      {
        heading: 'Request a Session',
        body: 'Visitors will be able to submit preferred date/time slots and contact details once the Phase 6 booking/enquiry workflow is enabled.',
      },
    ],
    relatedLinks: [
      { label: 'Contact Us', to: '/contact' },
      { label: 'Live Webinar', to: '/webinars' },
    ],
  },
  'foreign-tours': {
    slug: 'foreign-tours',
    eyebrow: 'Offerings',
    title: 'Foreign Tours',
    lead: 'Replace with approved international tour packages, itineraries, and enquiry options.',
    phaseNote: 'Tour package listings and enquiry lead management will be connected in Phase 6.',
    disclaimer: 'Visa, travel, insurance, cancellation, and pricing details require organization approval before publication. No package details have been fabricated.',
    sections: [
      {
        heading: 'Tour Packages',
        body: 'Once approved packages are added in the CMS, each card will display destination, duration, itinerary, inclusions/exclusions, and indicative pricing.',
      },
    ],
    relatedLinks: [
      { label: 'Pan India → Global Vision', to: '/pan-india-global-vision' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  awards: {
    slug: 'awards',
    eyebrow: 'Offerings',
    title: 'Awards & Recognition',
    lead: 'Official awards, honours, and recognitions verified and published by the organization.',
    phaseNote: 'Award records with issuer, date, description, and supporting media will be managed in Phase 5.',
    disclaimer: 'No awards or press mentions have been invented. Replace with verified records only.',
    sections: [
      {
        heading: 'Recognitions Archive',
        body: 'Each verified award entry will display the award title, issuing body, date, summary, and optional supporting media.',
      },
    ],
    relatedLinks: [
      { label: 'Our Achievements', to: '/achievements' },
      { label: 'Media & Gallery — Awards', to: '/gallery/awards' },
    ],
  },
  news: {
    slug: 'news',
    eyebrow: 'News & Updates',
    title: 'News & Updates',
    lead: 'Official announcements, press releases, and organizational updates.',
    phaseNote: 'Database-backed news listing, categories, featured items, and article detail pages will be built in Phase 5.',
    journeyIndex: 8,
    sections: [
      {
        heading: 'Recent Announcements',
        body: 'No sample news articles are fabricated. Authorized editors will publish updates with categories, dates, and featured flags.',
      },
    ],
    relatedLinks: [
      { label: 'Media Coverage', to: '/gallery/media-coverage' },
      { label: 'Blogs', to: '/blogs' },
    ],
  },
};
