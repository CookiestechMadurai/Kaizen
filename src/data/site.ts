import {
  BadgeCheck,
  Building2,
  FileText,
  Factory,
  Landmark,
  Map,
  ShieldCheck,
  Trees,
} from 'lucide-react';

export const heroSlides = [
  {
    title: 'Luxury Villa Stewardship',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=80',
  },
  {
    title: 'High-Rise Communities',
    image:
      'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1800&q=80',
  },
  {
    title: 'Commercial Asset Consulting',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80',
  },
  {
    title: 'Land Development',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=80',
  },
  {
    title: 'Property Inspection',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1800&q=80',
  },
  {
    title: 'Landscaping Project',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=80',
  },
  {
    title: 'Industrial Development',
    image:
      'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1800&q=80',
  },
];

export const stats = [
  { value: 500, label: 'Projects Supported' },
  { value: 100, label: 'Satisfied Clients' },
  { value: 50, label: 'Property Management Contracts' },
  { value: 10, label: 'Specialized Services' },
];

export const whyChooseKaizen = [
  'End-to-End Solutions',
  'Trusted Expertise',
  'Property Protection',
  'Government Approval Support',
  'Professional Execution',
  'Transparent Process',
];

export type ServiceSummary = {
  title: string;
  description: string;
  image: string;
  icon: typeof Building2;
};

export const serviceSummaries: ServiceSummary[] = [
  {
    title: 'Property Management',
    description:
      'On-ground monitoring, tenant coordination, maintenance, tax payments, and long-term asset protection.',
    image:
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    icon: Building2,
  },
  {
    title: 'Documentation & Approvals',
    description:
      'Structured support for title-linked records, file movement, approval pathways, and compliance coordination.',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    icon: FileText,
  },
  {
    title: 'Survey & FMB Services',
    description:
      'Land measurements, boundary fixing, GPS-backed survey assistance, and resurvey support for clarity on the ground.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    icon: Map,
  },
  {
    title: 'Registration Support',
    description:
      'Document scrutiny, EC verification, value checks, sale deed coordination, and appointment support.',
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80',
    icon: BadgeCheck,
  },
  {
    title: 'Land Development',
    description:
      'Land clearing, fencing, road preparation, planting, farm layout setup, and site-ready improvements.',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    icon: Trees,
  },
  {
    title: 'Industrial Approval Support',
    description:
      'Factory-linked guidance for sheds, power-load applications, licensing, and operational readiness.',
    image:
      'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
    icon: Factory,
  },
];

export const homeProjects = [
  {
    title: 'Gated Villa Estate Oversight',
    description:
      'End-to-end maintenance coordination, security supervision, and seasonal landscaping for an absentee owner portfolio.',
    category: 'Residential',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Corporate Park Documentation Strategy',
    description:
      'Approval tracking, utility coordination, and documentation review for a multi-building commercial campus.',
    category: 'Commercial',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Industrial Land Readiness Program',
    description:
      'Boundary marking, access planning, soil preparation, and compliance sequencing for an industrial plot.',
    category: 'Industrial',
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Farm Layout & Landscape Development',
    description:
      'Road alignment, planting grids, fencing, and rainwater strategy for a high-value peripheral land parcel.',
    category: 'Land Development',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
];

export type ProjectEntry = {
  title: string;
  description: string;
  category: string;
  image: string;
};

export const allProjects: ProjectEntry[] = [
  ...homeProjects,
  {
    title: 'Luxury Apartment Asset Care Program',
    description:
      'Periodic inspection, utility management, tenant interface, and premium maintenance for investor-owned homes.',
    category: 'Property Management',
    image:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'High-Street Retail Premises Compliance',
    description:
      'Site surveys, approval follow-up, and documentation support for a premium retail frontage.',
    category: 'Commercial',
    image:
      'https://images.unsplash.com/photo-1462396240927-52058a6a84ec?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Peripheral Township Land Preparation',
    description:
      'Clearing, grading, compound fencing, and layout support for a future residential development zone.',
    category: 'Land Development',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Manufacturing Expansion Support',
    description:
      'Shed planning coordination, EB load support, and approval sequencing for a growing production unit.',
    category: 'Industrial',
    image:
      'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1200&q=80',
  },
];

export type TestimonialEntry = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: TestimonialEntry[] = [
  {
    quote:
      'Kaizen became our eyes on the ground. Their updates, discipline, and execution gave us complete confidence while managing our Chennai property from Dubai.',
    name: 'R. Narayanan',
    role: 'NRI Villa Owner',
  },
  {
    quote:
      'From documentation review to approval follow-up, every step felt structured and accountable. They handled a sensitive commercial asset with real professionalism.',
    name: 'Meera Venkatesh',
    role: 'Commercial Property Investor',
  },
  {
    quote:
      'We engaged Kaizen for land preparation and regulatory coordination before factory expansion. Their process reduced uncertainty and kept the project moving.',
    name: 'S. Karthik',
    role: 'Industrial Unit Director',
  },
  {
    quote:
      'Their team combines field presence with strong administrative follow-through. For absentee landowners, that balance is incredibly valuable.',
    name: 'Aparna Iyer',
    role: 'Land Asset Consultant',
  },
];

export const companyTimeline = [
  {
    year: '2017',
    title: 'Foundation',
    description:
      'Kaizen began with a focused mission to bring structure, accountability, and premium service standards to property support.',
  },
  {
    year: '2019',
    title: 'Expanded Documentation Services',
    description:
      'The company extended into approvals, land records, and legal support workflows for more complete client coverage.',
  },
  {
    year: '2022',
    title: 'Development & Industrial Support',
    description:
      'Kaizen added site-readiness, industrial coordination, and land improvement capabilities for larger assignments.',
  },
  {
    year: '2025',
    title: 'Integrated Property Partner',
    description:
      'Today the firm supports residential, commercial, NRI, and industrial clients with one integrated operating model.',
  },
];

export const serviceDetails = [
  {
    title: 'Property Management',
    icon: Building2,
    image:
      'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1600&q=80',
    description:
      'A discreet, dependable management program for owners who need their property protected, maintained, and professionally represented at all times.',
    benefits: [
      'Site Inspection',
      'Security Checks',
      'Tenant Management',
      'EB & Water Tax Payments',
      'Maintenance',
      'Cleaning',
      'Encroachment Monitoring',
    ],
  },
  {
    title: 'Documentation Services',
    icon: FileText,
    image:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1600&q=80',
    description:
      'Careful document handling that protects ownership clarity, supports applications, and reduces friction during important property transactions.',
    benefits: [
      'Patta Transfer',
      'Subdivision',
      'Chitta',
      'Adangal',
      'A-Register Extract',
      'Legal Heir Linkage',
    ],
  },
  {
    title: 'Survey Services',
    icon: Map,
    image:
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80',
    description:
      'Reliable measurement support for owners, buyers, and developers who need physical clarity before decisions are made on site.',
    benefits: [
      'FMB Copy',
      'Land Measurement',
      'Boundary Fixing',
      'GPS Survey',
      'Resurvey Support',
    ],
  },
  {
    title: 'Approval Services',
    icon: Landmark,
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
    description:
      'Coordination support for approval pathways, file movement, and process follow-up across property-related authorities.',
    benefits: [
      'DTCP Approval',
      'CMDA Approval',
      'Panchayat Approval',
      'Layout Regularization',
      'Building Plan Approval',
    ],
  },
  {
    title: 'Utility & NOC Services',
    icon: ShieldCheck,
    image:
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=80',
    description:
      'Structured assistance for utility connections, record changes, and NOC-linked requirements that affect property usability and compliance.',
    benefits: [
      'EB Name Transfer',
      'Water Connection',
      'Sewerage Connection',
      'Fire NOC',
      'Pollution NOC',
      'Highway Access Permissions',
    ],
  },
  {
    title: 'Registration Support',
    icon: BadgeCheck,
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80',
    description:
      'A high-attention process for reducing registration-day surprises through document scrutiny, verification, and coordination.',
    benefits: [
      'EC Verification',
      'Document Scrutiny',
      'Guideline Value Checking',
      'Sale Deed Preparation',
      'Registration Appointment Support',
    ],
  },
  {
    title: 'Land Development',
    icon: Trees,
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
    description:
      'Practical site-improvement services that convert raw land into an organized, secure, and presentable asset with long-term value.',
    benefits: [
      'Land Clearing',
      'Compound Fencing',
      'Road Laying',
      'Tree Planting',
      'Farm Layout Setup',
      'Landscaping',
      'Rainwater Harvesting',
    ],
  },
  {
    title: 'Industrial Support',
    icon: Factory,
    image:
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1600&q=80',
    description:
      'Operational support for industrial assets and expansion plans, aligned to approvals, infrastructure readiness, and compliance milestones.',
    benefits: [
      'Shed Construction',
      'Approval Assistance',
      'EB Load Application',
      'Factory License Guidance',
    ],
  },
];

export const footerServices = [
  'Property Management',
  'Documentation Services',
  'Survey & FMB Services',
  'Approval Services',
  'Land Development',
  'Industrial Support',
];

export const contactInfo = {
  headerPhone: '+91 90252 78888',
  whatsappUrl: 'https://wa.me/919047646666',
  addressLines: [
    'No.78, Vaidyalingam Salai,',
    'Neelankarai,',
    'Chennai - 600 041.',
  ],
  phones: ['+91 90476 46666', '+91 99409 84696'],
  email: 'thekaizenplots@gmail.com',
};
