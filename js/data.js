export const hubs = [
  {
    id: 'engage',
    name: 'engageHub',
    textName: 'Engage Hub',
    color: '#1E6FD9',
    tagline: 'Procurement & Partner Engagement',
    description:
      'End-to-end commercial origination. Manage Purchase, Contract, and Bid engagements — one platform, one portal, all your vendors.',
    href: '/hubs/engage.html',
    future: false,
  },
  {
    id: 'commercial',
    name: 'commercialHub',
    textName: 'Commercial Hub',
    color: '#1B6B8A',
    tagline: 'Cost, Contracts & Commercial Management',
    description:
      'The financial backbone of every programme. From contract award through variations, certifications, and payments — every dirham tracked.',
    href: '/hubs/commercial.html',
    future: false,
  },
  {
    id: 'controls',
    name: 'controlsHub',
    textName: 'Controls Hub',
    color: '#C2185B',
    tagline: 'Controls, Risk & Scheduling',
    description:
      'Programme intelligence from ideation to completion. Master schedule above P6 and MSP with risk, resources, issues, and lessons learnt.',
    href: '/hubs/controls.html',
    future: false,
  },
  {
    id: 'govern',
    name: 'governHub',
    textName: 'Govern Hub',
    color: '#7B4FD4',
    tagline: 'Stage Gate & Governance Management',
    description:
      'Configurable capital project governance. Build stages, activities, and tasks to match how your organisation approves projects.',
    href: '/hubs/govern.html',
    future: false,
  },
  {
    id: 'delivery',
    name: 'deliveryHub',
    textName: 'Delivery Hub',
    color: '#0891B2',
    tagline: 'Design & Construction Delivery',
    description:
      'RFI management, submittals, transmittals, design review, BIM coordination, and structured handover in one Hub.',
    href: '/hubs/delivery.html',
    future: false,
  },
  {
    id: 'vendor',
    name: 'vendorHub',
    textName: 'Vendor Hub',
    color: '#D4A017',
    tagline: 'Vendor Management & Performance',
    description:
      'The external portal where vendors and partners register, prequalify, tender, query, invoice, and track payments.',
    href: '/hubs/vendor.html',
    future: false,
  },
  {
    id: 'asset',
    name: 'assetHub',
    textName: 'Asset Hub',
    color: '#6B7280',
    tagline: 'Asset Management',
    description:
      'From handover to full facility lifecycle. Assets, warranties, maintenance workflows, and FM integrations. Coming soon.',
    href: '/hubs/asset.html',
    future: true,
  },
];

export const engines = [
  {
    name: 'Collaboration Engine',
    description:
      'Templates, RACI, tasks, threads, approvals, and channel capture across WhatsApp, Email, and Microsoft Teams.',
    icon: 'users',
  },
  {
    name: 'Hubibi AI Assistant',
    description:
      'Your trusted colleague who never drops the ball. Templates, documents, meetings, tasks, and escalations.',
    icon: 'sparkles',
  },
  {
    name: 'Workflow Engine',
    description:
      'Configurable approvals, stage gate logic, delegation of authority, and automated escalation.',
    icon: 'workflow',
  },
  {
    name: 'Document Management Engine',
    description:
      'Cross-Hub search, versioning, and context linking to SharePoint, OneDrive, Google Drive, and Aconex.',
    icon: 'document',
  },
  {
    name: 'Forms Engine',
    description:
      'Custom forms for submittals, RFIs, inspection requests, and cost variations with structured review.',
    icon: 'forms',
  },
  {
    name: 'Reporting & Analytics Engine',
    description:
      'Live dashboards, Power BI integration, SSRS reports, and Hubibi-assisted interpretation.',
    icon: 'chart',
  },
  {
    name: 'Security & Admin Engine',
    description:
      'SSO, MFA, role-based access mirroring RACI, document-level security, and immutable audit trail.',
    icon: 'shield',
  },
  {
    name: 'Integration Engine',
    description:
      'ERP, scheduling, design tools, DocuSign, and communication channels in one connected layer.',
    icon: 'puzzle',
  },
  {
    name: 'Notification Engine',
    description:
      'Automated alerts, reminders, and escalations — role-aware, project-aware, and configurable.',
    icon: 'bell',
  },
];

export const clients = [
  'Roshn',
  'DAMAC',
  'Al-Futtaim',
  'Dubai Police',
  'RAK Properties',
  'Shaker Group',
];

export const hubPageContent = {
  engage: {
    features: [
      'Purchase origination for goods and services',
      'Contract origination for design, construction, and installation',
      'Bid origination for land, property, and operating rights',
      'Unified vendor portal through vendorHub',
      'End-to-end engagement tracking and audit trail',
    ],
    integrations: ['Oracle', 'SAP', 'Microsoft Dynamics', 'DocuSign'],
  },
  commercial: {
    features: [
      'Contract award through variations and certifications',
      'Payment tracking and commitment visibility',
      'Commercial reporting across programmes',
      'Integration with engageHub and controlsHub',
      'ERP-synchronised cost data',
    ],
    integrations: ['Oracle', 'SAP', 'Microsoft Dynamics'],
  },
  controls: {
    features: [
      'Master schedule layer above P6 and MSP',
      'Risk register and issue management',
      'Resource management and allocation',
      'Lessons learnt capture and reuse',
      'Programme-level dashboards',
    ],
    integrations: ['Primavera P6', 'Microsoft Project', 'Power BI'],
  },
  govern: {
    features: [
      'Configurable stages, sub-stages, and activities',
      'Delegation of authority workflows',
      'Stage gate approvals with full audit trail',
      'Already live at Roshn (Saudi Arabia)',
      'Matches your organisation’s governance model',
    ],
    integrations: ['Workflow Engine', 'DocuSign', 'SSO providers'],
  },
  delivery: {
    features: [
      'RFI, submittal, and transmittal management',
      'Inspection requests and design review',
      'BIM coordination and model linking',
      'Structured handover to assetHub',
      'Autodesk Construction Cloud connectivity',
    ],
    integrations: ['Autodesk ACC', 'Bluebeam', 'Aconex'],
  },
  vendor: {
    features: [
      'Vendor registration and prequalification',
      'Tender response and query management',
      'Invoicing and payment tracking',
      'No access to internal systems required',
      'Unlimited vendor accounts',
    ],
    integrations: ['engageHub', 'commercialHub', 'Notification Engine'],
  },
  asset: {
    features: [
      'Structured handover from deliveryHub',
      'Asset register and warranty tracking',
      'Maintenance workflow management',
      'FM platform integrations',
      'Full lifecycle visibility',
    ],
    integrations: ['Coming soon'],
  },
};
