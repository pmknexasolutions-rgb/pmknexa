import founderPortrait from './assets/pmk.jpeg'
import logoLight from './assets/logo.png'
import logoDark from './assets/logo-dark-hires.png'
import heroSceneLight from './assets/hero-scene-light.jpg'

export const company = {
  name: "PMK Nexa Solutions Pvt Ltd",
  legalName: "PMK NEXA SOLUTIONS PRIVATE LIMITED",
  shortName: "PMK NEXA SOLUTIONS",
  tagline: "Your Growth. Our Network.",
  supportingMessage: "One Network. Multiple Capabilities. Endless Opportunities.",
  description: "PMK NEXA SOLUTIONS PRIVATE LIMITED establishes a powerful, reliable ecosystem that bridges the gap between enterprise needs and elite service providers.",
  founder: "Prasanna Korikana",
  founderTitle: "Founder & CEO",
  founderBio: "Prasanna Korikana is an entrepreneur and operations strategist committed to building interconnected business ecosystems. Under her leadership, PMK Nexa Solutions provides integrated business development, enterprise vendor networks, high-stakes event operations, modern technical solutions, and digital marketing.",
  founderImage: founderPortrait,
  founderLinkedIn: "https://www.linkedin.com/in/prasanna-korikana/",
  incorporationDate: "April 20, 2026",
  registrationLocation: "Rajam, Srikakulam district, Andhra Pradesh, 532127",
  executivePillars: [
    "Transparent SLAs",
    "Verified Supply Chains",
    "Cloud Automation"
  ],
  assets: {
    logoLight,
    logoDark,
    heroSceneLight
  },
  contact: {
    email: "pmknexasolutions@gmail.com",
    secondaryEmail: "info@pmknexasolutions.com",
    phone: "+91 86880 07523",
    whatsapp: "+91 86880 07523",
    address: "Head Office: Vizag - Madhurawada | Branch Office: Krishna Complex (1st Floor), Palakonda Road, Rajam, Srikakulam district, Andhra Pradesh, 532127",
    headOffice: {
      title: "Head Office",
      city: "Vizag (Visakhapatnam)",
      area: "Madhurawada",
      state: "Andhra Pradesh",
      full: "Vizag - Madhurawada, Andhra Pradesh, India"
    },
    branchOffice: {
      title: "Branch Office",
      building: "Krishna Complex (First Floor)",
      street: "Palakonda Road",
      city: "Rajam",
      district: "Srikakulam district",
      state: "Andhra Pradesh",
      pincode: "532127",
      full: "Krishna Complex (First Floor), Palakonda Road, Rajam, Srikakulam district, Andhra Pradesh, 532127"
    },
    officeHours: "Monday - Saturday: 9:00 AM - 7:00 PM"
  },
  // Source config values from nexa-connect companyData.js / DataContext.jsx
  // Note: StatsCounter.jsx & Motion.jsx currently display 99.4% SLA and 50+ partners.
  stats: {
    projectsCount: "150+",
    slaAdherence: "99.8%",
    partnersCount: "85+",
    hubsCount: "12+"
  }
}

export const footerMeta = {
  copyrightText: "© 2026 PMK NEXA SOLUTIONS PRIVATE LIMITED. All rights reserved.",
  ecosystemHeader: "// THE CONNECTED ECOSYSTEM",
  tagline: "Your Growth. Our Network."
}

export const partners = [
  { name: "AWS Partner Network", category: "Cloud Infrastructure" },
  { name: "Google Cloud", category: "Enterprise AI & Scalability" },
  { name: "Microsoft for Startups", category: "Venture Ecosystem" },
  { name: "Razorpay Connect", category: "Payment Workflows" },
  { name: "Zoho Enterprise", category: "Business Suite" },
  { name: "HubSpot Certified", category: "Marketing Automation" },
  { name: "Tata Tele Business", category: "Telecom Networks" },
  { name: "InfoEdge Ecosystem", category: "Talent Operations" }
]

export const experienceCategories = [
  { id: "business-growth", name: "Business Growth Projects" },
  { id: "network-collab", name: "Network Collaborations" },
  { id: "event-ops", name: "Event Operations" },
  { id: "technical-proj", name: "Technical Projects" },
  { id: "digital-campaigns", name: "Digital Marketing Campaigns" }
]

export const heroHighlights = [
  { val: "4+", label: "Core Domains", route: "#services" },
  { val: "Growing", label: "Partner Network", route: "#services" },
  { val: "End-to-End", label: "Business Solutions", route: "#work" },
  { val: "Greater", label: "Reach & Impact", route: "#about" }
]

export const hiringHighlights = [
  { label: "HIRING STATUS", value: "Active 2026" },
  { label: "PROGRAMS", value: "Full-Time & Intern" },
  { label: "LOCATIONS", value: "Hybrid / Hubs" },
  { label: "INTERNSHIP PPO", value: "Fast Absorption" }
]

export const roiEstimator = {
  serviceOptions: [
    { name: "Business Development", estSavings: "25-35% Sourcing Time" },
    { name: "Vendor Network Support", estSavings: "15-20% Procurement Cost" },
    { name: "Event Operations", estSavings: "100% SLA Guarantee" },
    { name: "Technical Services", estSavings: "2.5x Dev Velocity" },
    { name: "Digital Marketing", estSavings: "140%+ Lead Expansion" }
  ],
  teamScales: [
    "Early Growth / Startup (< 20 Team)",
    "Medium Enterprise (20-100 Team)",
    "Large Institutional (> 100 Team)"
  ],
  timelines: [
    "Pilot / Single Milestone (1 Month)",
    "Quarterly (3 Months)",
    "Annual Strategic Retainer (12 Months)"
  ],
  highlights: [
    "Single Point of Contact (SPOC) Governance",
    "On-Demand Resource & Supply Chain Scaling",
    "Synchronized Multi-Vendor Invoicing & Tracking"
  ]
}

export const projects = [
  {
    "id": "proj-1",
    "name": "Global Tech Summit 2026",
    "category": "Event Operations",
    "client": "Apex Enterprise Forum",
    "year": "2026",
    "image": "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
    "metrics": "2,500+ Attendees · 45 Speakers · 100% SLA",
    "description": "End-to-end stage logistics, multi-camera broadcasting, sound engineering, and synchronized vendor management for a premier global technology summit.",
    "deliverables": [
      "Venue & Stage Production",
      "AV & Multi-cam Broadcast",
      "VIP Guest Protocol",
      "Real-time Operations Desk"
    ]
  },
  {
    "id": "proj-2",
    "name": "NexProcure Cloud Platform",
    "category": "Technical Projects",
    "client": "National Logistics Grid",
    "year": "2026",
    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    "metrics": "3.2x Procurement Speed · 10k+ Suppliers",
    "description": "High-performance full-stack vendor discovery and compliance verification interface built on modern microservices and React architecture.",
    "deliverables": [
      "Custom Full-Stack Web App",
      "Automated Compliance Auditing",
      "Real-time SLA Analytics",
      "Cloud Database Integration"
    ]
  },
  {
    "id": "proj-3",
    "name": "Retail Reach Growth Campaign",
    "category": "Digital Marketing Campaigns",
    "client": "Kore Retail Networks",
    "year": "2026",
    "image": "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80",
    "metrics": "+140% Qualified Inquiries · 2.4M Reach",
    "description": "Multi-channel content strategy, LinkedIn corporate lead generation, promotional graphic designing, and performance-driven visibility pipelines.",
    "deliverables": [
      "Content Hub & Spokes",
      "Social Media Authority",
      "Conversion Rate Optimization",
      "Video Production Pipelines"
    ]
  },
  {
    "id": "proj-4",
    "name": "PartnerGrid Vendor Network",
    "category": "Network Collaborations",
    "client": "Horizon Infra Group",
    "year": "2026",
    "image": "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80",
    "metrics": "85+ Verified Suppliers · 100% SLA Guarantee",
    "description": "Dynamic procurement hub connecting corporate teams with verified local technical, logistical, and staging service providers.",
    "deliverables": [
      "Supplier Due Diligence",
      "SLA Master Contracts",
      "Multi-Vendor Operations SPOC",
      "Procurement Audits"
    ]
  },
  {
    "id": "proj-5",
    "name": "Strategic Market Entry Blueprint",
    "category": "Business Growth Projects",
    "client": "Andhra Enterprise Corp",
    "year": "2026",
    "image": "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80",
    "metrics": "₹4.8 Cr Pipeline · 18 Strategic Alliances",
    "description": "Formulated B2B commercial outreach channels and established strategic institutional alliances across coastal Andhra and Bengaluru hubs.",
    "deliverables": [
      "Market Feasibility Study",
      "B2B Sales Pipeline Setup",
      "Key Account Management",
      "Alliance Contracts"
    ]
  }
]

export const articles = [
  {
    "id": "vendor-ecosystem-2026",
    "slug": "vendor-ecosystem-2026",
    "featured": true,
    "title": "Building Resilient Corporate Supply Chains via Structured Vendor Networks",
    "category": "Network Solutions",
    "date": "August 24, 2026",
    "readTime": "4 min read",
    "readingTime": "4 min read",
    "author": "Prasanna Korikana",
    "authorRole": "Founder & CEO",
    "authorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    "image": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    "excerpt": "How single-point vendor orchestration eliminates fragmented procurement, enforces strict QA audits, and guarantees 100% SLA compliance for modern enterprise operations.",
    "summary": "How single-point vendor orchestration eliminates fragmented procurement, enforces strict QA audits, and guarantees 100% SLA compliance for modern enterprise operations.",
    "tags": [
      "Supply Chain",
      "Vendor SLA",
      "Procurement",
      "B2B Scale"
    ],
    "content": "In an increasingly volatile commercial landscape, mid-market enterprises and established corporations face a mutual bottleneck: fragmented vendor networks. When marketing teams source individual printing shops, construction heads manage unvetted civil contractors, and HR scrambles for corporate gifting vendors, project oversight collapses under disparate communication channels.\n\n### The 6-Step Intake Difference\nAt PMK Nexa Solutions, we engineered a unified vendor protocol designed to eliminate procurement leakage. Rather than acting as an uncontrolled directory, every vendor in our network undergoes a stringent six-step audit:\n\n1. Comprehensive portfolio verification and operational capacity assessment.\n2. Background checks, legal registrations, and compliance certifications.\n3. Financial transparency and SLA contract binding.\n4. Active lead dispatch paired with dedicated Single Point of Contact (SPOC) supervision.\n5. On-ground milestone verification before final settlement.\n6. Continuous KPI tracking with automated re-qualification cycles.\n\n### The Power of the Single Point of Contact (SPOC)\nBy consolidating multi-vendor engagements under a single PMK Nexa relationship manager, clients reduce administrative procurement overhead by over 42%. Whether deploying drone surveying across remote sites or activating multi-city interior fitouts, enterprise leadership deals with one accountable partner, one consolidated billing structure, and guaranteed delivery timelines."
  },
  {
    "id": "event-production-zero-downtime",
    "slug": "event-production-zero-downtime",
    "featured": false,
    "title": "The Zero-Downtime Blueprint for Corporate Summits & High-Stakes Events",
    "category": "Event Operations",
    "date": "August 18, 2026",
    "readTime": "5 min read",
    "readingTime": "5 min read",
    "author": "PMK Nexa Operations Desk",
    "authorRole": "Logistics Team",
    "authorAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
    "image": "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    "excerpt": "Behind the scenes of stage engineering, multi-camera live broadcasting sync, and synchronized vendor management for 2,500+ attendee conferences.",
    "summary": "Behind the scenes of stage engineering, multi-camera live broadcasting sync, and synchronized vendor management for 2,500+ attendee conferences.",
    "tags": [
      "Live Events",
      "Audio/Visual",
      "Stage Production",
      "Operations"
    ],
    "content": "High-stakes corporate summits allow zero margin for technical hiccups. When 2,500 delegates gather and keynotes are broadcast globally to remote stakeholders, an audio dropout or lighting failure is not just an inconvenience—it degrades institutional brand equity.\n\n### Redundancy as a Core Design Principle\nOur event production methodology approaches stage mechanics with mission-critical precision. Every system is deployed with immediate automatic fallback:\n\n### Audio & Visual Rigging\nDual-redundant Dante audio networks, secondary Dante DSP hardware failover, and battery-backed uninterruptible power supply (UPS) lines feeding every audio distribution trunk.\n\n### Broadcasting & Connectivity\nMulti-camera synchronized SDI pipelines feeding into dual live encoders with bonded cellular and dedicated fiber uplinks, ensuring uninterrupted global webcasting.\n\n### On-Ground Vendor Coordination\nStage managers, guest protocol officers, AV engineers, and catering staff synchronize over dedicated real-time digital comms channels managed by our central operations desk.\n\n### The Post-Event Debrief\nOur responsibility continues beyond the closing remarks. We deliver complete audience engagement reports, broadcast latency analytics, and itemized vendor efficiency audits within 48 hours of event wrap-up."
  },
  {
    "id": "digital-engineering-velocity",
    "slug": "digital-engineering-velocity",
    "featured": false,
    "title": "Accelerating Enterprise Web & Cloud Architectures in 2026",
    "category": "Technical Solutions",
    "date": "August 11, 2026",
    "readTime": "6 min read",
    "readingTime": "6 min read",
    "author": "Tech Engineering Team",
    "authorRole": "Cloud Platform Lead",
    "authorAvatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    "excerpt": "Deploying full-stack microservices, reactive web applications, and automated lead workflows to drive operational velocity.",
    "summary": "Deploying full-stack microservices, reactive web applications, and automated lead workflows to drive operational velocity.",
    "tags": [
      "React 19",
      "Cloud Infra",
      "Full-Stack",
      "Web Performance"
    ],
    "content": "Modern businesses cannot afford digital infrastructure that moves slower than their strategic ambitions. In 2026, web applications are no longer static digital brochures; they are transactional nerve centers that automate client intake, qualify leads in real-time, and orchestrate complex partner operations.\n\n### Modern Frontend Velocity with React 19 & Vite\nBy transitioning legacy monolithic portals to componentized React architectures powered by Vite 8 and Tailwind CSS v4, we have helped enterprise partners achieve:\n\n1. Sub-second initial page loads across regional mobile networks.\n2. 99+ Lighthouse performance and accessibility scores.\n3. Modular design systems that enable marketing and engineering teams to deploy landing initiatives 3x faster.\n\n### Microservice-Driven Operational Pipelines\nA beautiful interface is only as effective as the automated pipelines behind it. We architect serverless event triggers that instantly sync form submissions to CRM systems, generate PDF documentation, and dispatch WhatsApp and email notifications to account executives within milliseconds."
  },
  {
    "id": "digital-growth-roi-funnels",
    "slug": "digital-growth-roi-funnels",
    "featured": false,
    "title": "Beyond Vanity Metrics: Constructing High-ROI B2B Growth Funnels",
    "category": "Digital Marketing",
    "date": "August 04, 2026",
    "readTime": "5 min read",
    "readingTime": "5 min read",
    "author": "Rohan Varma",
    "authorRole": "Head of Digital Strategy",
    "authorAvatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&q=80",
    "image": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
    "excerpt": "Why social impressions mean nothing without qualified pipeline velocity: our structured 3-phase inbound framework for B2B enterprises.",
    "summary": "Why social impressions mean nothing without qualified pipeline velocity: our structured 3-phase inbound framework for B2B enterprises.",
    "tags": [
      "Digital Marketing",
      "B2B Leads",
      "Growth Strategy",
      "Conversion"
    ],
    "content": "Thousands of monthly impressions and viral social videos look impressive on executive slideshows, but they frequently fail to reflect on the balance sheet. In B2B enterprise growth, pipeline quality consistently outranks sheer top-of-funnel traffic volume.\n\n### The High-Intent Funnel Framework\nOur growth team designs campaigns around buyer intent rather than generic consumer engagement:\n\n### Phase 1: Authority & Technical Positioning\nWe publish authoritative white papers, case study breakdowns, and verified customer testimonials that speak directly to Chief Procurement Officers and Managing Directors.\n\n### Phase 2: Frictionless Conversions\nWe replace 15-field intimidating contact forms with interactive diagnostic tools, immediate WhatsApp scheduling, and transparent service scopes that pre-qualify prospective clients.\n\n### Phase 3: Automated Retargeting & Nurturing\nProspects who interact with case studies receive tailored follow-up sequences delivering tactical industry insights, gradually shortening the enterprise sales cycle from 90 days to under 21 days."
  },
  {
    "id": "regional-expansion-ap-corridor",
    "slug": "regional-expansion-ap-corridor",
    "featured": false,
    "title": "Unlocking Industrial Growth Across the Coastal Andhra Pradesh Corridor",
    "category": "Business Growth",
    "date": "July 28, 2026",
    "readTime": "4 min read",
    "readingTime": "4 min read",
    "author": "Prasanna Korikana",
    "authorRole": "Founder & CEO",
    "authorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    "image": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    "excerpt": "Strategic perspectives on decentralizing corporate hubs, nurturing tier-2/3 technical talent, and building local commercial ecosystems.",
    "summary": "Strategic perspectives on decentralizing corporate hubs, nurturing tier-2/3 technical talent, and building local commercial ecosystems.",
    "tags": [
      "Economic Scale",
      "Regional Hubs",
      "Talent Ecosystem",
      "AP Corridor"
    ],
    "content": "For decades, technological and logistical innovation in India remained heavily centralized around metropolitan clusters like Bengaluru, Hyderabad, and Mumbai. However, infrastructural advancements and widespread fiber connectivity are creating unprecedented economic opportunities across Tier-2 and Tier-3 corridors.\n\n### Headquartered in Srikakulam, Operating Pan-India\nWhen PMK Nexa Solutions was incorporated in Srikakulam, our vision was unambiguous: build an enterprise-grade ecosystem that connects local industrial and service talent with national corporate demands.\n\n1. High-caliber engineering and design talent operating with regional cost-efficiencies.\n2. Direct access to emerging infrastructure projects requiring drone surveillance, industrial civil works, and solar energy installations.\n3. Rapid on-ground mobilization without metropolitan bureaucratic inertia.\n\nBy establishing our primary operations hub in Coastal Andhra, we deliver tier-1 corporate caliber with unmatched regional execution agility."
  },
  {
    "id": "future-of-drone-surveying",
    "slug": "future-of-drone-surveying",
    "featured": false,
    "title": "Precision Aerial Surveying: Transforming Infrastructure & Solar Projects",
    "category": "Network Solutions",
    "date": "July 19, 2026",
    "readTime": "5 min read",
    "readingTime": "5 min read",
    "author": "K. Satish Kumar",
    "authorRole": "Drone Operations Specialist",
    "authorAvatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&q=80",
    "image": "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80",
    "excerpt": "How LiDAR sensors and high-resolution aerial mapping cut project feasibility timelines by 75% for industrial construction and renewable installations.",
    "summary": "How LiDAR sensors and high-resolution aerial mapping cut project feasibility timelines by 75% for industrial construction and renewable installations.",
    "tags": [
      "Drones",
      "LiDAR",
      "Solar Mapping",
      "Surveying"
    ],
    "content": "Traditional manual land surveying across multi-acre commercial sites can span several weeks, fraught with terrain hazards and measurement discrepancies. Today, unmanned aerial vehicles (UAVs) equipped with RTK (Real-Time Kinematic) sensors are fundamentally reshaping infrastructure readiness.\n\n### Millimeter-Level Topographical Precision\nThrough our verified vendor network, PMK Nexa facilitates turnkey drone surveillance for major civil, solar, and industrial projects:\n\n### 3D Volumetric Analysis\nCalculating cut-and-fill soil volumes for construction excavation in hours rather than weeks, preventing multimillion-rupee earthmoving miscalculations.\n\n### Solar Radiance Mapping\nHigh-precision digital elevation models (DEM) identify micro-shading patterns and surface tilts to optimize solar panel placement and maximize megawatt generation yields.\n\n### Autonomous Thermal Inspections\nDetecting micro-cracks and sub-optimal solar cells across operational solar farms from 50 meters altitude with radiometric thermal imagery."
  }
]

export const offers = [
  {
    "id": "business-development",
    "number": "01",
    "title": "Business Development support",
    "shortDescription": "Supporting businesses with growth opportunities, client acquisition, strategic partnerships and business development.",
    "description": "We help businesses identify viable growth avenues, establish strategic corporate partnerships, structure institutional alliances, and design proactive client acquisition pipelines to achieve predictable revenue expansion.",
    "icon": "Briefcase",
    "capabilities": [
      "Growth Opportunities Identification",
      "Client Acquisition Strategy & B2B Sales",
      "Strategic Corporate Partnerships & Alliances",
      "Market Feasibility & Regional Entry",
      "Institutional Account Management"
    ]
  },
  {
    "id": "vendor-network",
    "number": "02",
    "title": "Vendor Network Solutions",
    "shortDescription": "Connecting clients and businesses with the right vendors, professionals and service providers through our network.",
    "description": "Through our network, we connect clients with verified vendors, professionals and specialized service providers based on their requirements. Any specialized service is fulfilled seamlessly through our structured partner network.",
    "icon": "Network",
    "capabilities": [
      "Construction Services",
      "Solar Solutions",
      "Interior Solutions",
      "Branding & Printing",
      "Photography & Videography",
      "Drone & Survey Services",
      "Specialized Vendor Sourcing & Due Diligence"
    ],
    "onboardingSteps": [
      {
        "step": "01",
        "title": "Submit Profile",
        "desc": "Send your professional portfolio and credentials."
      },
      {
        "step": "02",
        "title": "Fill Registration Form",
        "desc": "Complete the supplier onboarding application form."
      },
      {
        "step": "03",
        "title": "Profile Verification",
        "desc": "Our executive team reviews and verifies your operational track record."
      },
      {
        "step": "04",
        "title": "Pay Registration Fee & Sign Agreement",
        "desc": "Complete transparent registration payment & execute the master SLA contract."
      },
      {
        "step": "05",
        "title": "Access to Leads",
        "desc": "Receive high-quality, verified corporate project requirements directly."
      },
      {
        "step": "06",
        "title": "Commission Payment",
        "desc": "Earn consistent, high-yield revenue on successful project conversions."
      }
    ],
    "guaranteeBanner": "No Conversions in 6 Months? Get Extra 6 Months of Free Leads!"
  },
  {
    "id": "event-operations",
    "number": "03",
    "title": "Event Operations",
    "shortDescription": "Supporting the planning, coordination, vendor management and execution of events.",
    "description": "We take charge of the comprehensive planning, logistical coordination, multi-vendor synchronization, audio-visual execution, and on-ground management for any kind of events like corporate summits, weddings, and company events.",
    "icon": "Calendar",
    "capabilities": [
      "Corporate Conferences & Global Tech Summits",
      "Weddings & Premium Social Gatherings",
      "Company Meets & Annual Celebrations",
      "Multi-Camera AV & Stage Production",
      "On-Ground Vendor Synchronization & Zero-Downtime SLA"
    ]
  },
  {
    "id": "technical",
    "number": "04",
    "title": "Technical Solutions",
    "shortDescription": "Providing access to technical expertise and professional solutions based on client requirements.",
    "description": "We deliver full-stack digital platforms, custom responsive web applications, mobile applications (iOS & Android), database infrastructure, and modern business workflow automation tools engineered for reliability and scalability.",
    "icon": "Cpu",
    "capabilities": [
      "Custom Full-Stack Web Applications (React / Node / Python)",
      "Cross-Platform Mobile App Development (iOS & Android)",
      "Cloud Infrastructure, Database & API Architectures",
      "Automated Business Workflow & CRM Platforms",
      "Technical Architecture Audits & SLA Guarantee"
    ]
  },
  {
    "id": "digital-marketing",
    "number": "05",
    "title": "Digital Marketing",
    "shortDescription": "Supporting businesses with branding, graphic designing, shoots & live streaming, digital marketing, social media and promotional strategies.",
    "description": "We craft data-driven promotional campaigns, cohesive brand identity systems, high-retention graphic designs, professional event & commercial shoots (full day event coverage, live streaming, content creation), cross-channel social media marketing, and strategic lead generation frameworks to expand business reach.",
    "icon": "TrendingUp",
    "capabilities": [
      "Shoots (Full Day Events Coverage + Live streams + Content Creation)",
      "Brand Identity Systems & Visual Guidelines",
      "Graphic Designing & Corporate Marketing Collateral",
      "Social Media Management & Authority Building",
      "Multi-Channel Digital Marketing & Lead Funnels",
      "Performance-Driven Promotional Campaigns"
    ]
  }
]

export const steps = [
  {
    "step": "01",
    "title": "Understand",
    "description": "We understand the client's requirements and objectives in detail."
  },
  {
    "step": "02",
    "title": "Connect",
    "description": "We identify the right people, vendors, professionals or resources through our network."
  },
  {
    "step": "03",
    "title": "Coordinate",
    "description": "We support communication, planning and coordination throughout the process."
  },
  {
    "step": "04",
    "title": "Deliver",
    "description": "We work towards effective execution and successful outcomes."
  }
]

export const benefits = [
  {
    "title": "One Point of Contact",
    "description": "A single dedicated management SPOC eliminating fragmented vendor communication."
  },
  {
    "title": "Strong Professional Network",
    "description": "Access an expansive, rigorously vetted network of verified suppliers and domain specialists."
  },
  {
    "title": "Multiple Capabilities",
    "description": "Comprehensive solutions covering business growth, vendor networks, events, technology, and marketing."
  },
  {
    "title": "Right Connections",
    "description": "Precision matchmaking connecting specific enterprise demands with the optimal service provider."
  },
  {
    "title": "Customised Solutions",
    "description": "Tailored execution blueprints designed around your unique project scale and timeline."
  },
  {
    "title": "Growth-Focused Approach",
    "description": "Measurable commercial impact, reliable milestone tracking, and strict SLA compliance."
  }
]

export const jobs = [
  {
    "id": "fullstack-eng",
    "title": "Full-Stack Web & Cloud Developer",
    "programType": "Full-Time",
    "track": "Full-Stack Development",
    "location": "Bengaluru / Srikakulam / Remote",
    "experience": "1-4 Years",
    "stipendOrSalary": "₹4.5 - 9.0 LPA",
    "skills": [
      "React",
      "Node.js",
      "Three.js",
      "TailwindCSS",
      "PostgreSQL",
      "Cloud APIs"
    ],
    "description": "Architect and build high-performance client web applications, interactive 3D dashboards, and scalable cloud microservices."
  },
  {
    "id": "web-dev-intern",
    "title": "Web Development Specialist Intern",
    "programType": "Internship",
    "track": "Web Development",
    "location": "Hybrid / Remote",
    "experience": "Freshers / Students (2025/2026 Batch)",
    "stipendOrSalary": "₹15,000 - 25,000 / Month + PPO",
    "skills": [
      "HTML5/CSS3",
      "JavaScript",
      "React.js",
      "Responsive Design",
      "Git"
    ],
    "description": "Hands-on internship building modern responsive web interfaces, optimizing UI/UX performance, and collaborating on live enterprise client projects."
  },
  {
    "id": "mobile-app-dev",
    "title": "Mobile App Developer (React Native / Flutter)",
    "programType": "Full-Time",
    "track": "Mobile App Development",
    "location": "Bengaluru / Remote",
    "experience": "1-3 Years",
    "stipendOrSalary": "₹4.0 - 8.0 LPA",
    "skills": [
      "React Native",
      "Flutter",
      "REST APIs",
      "App Store & Play Store Deployment",
      "State Management"
    ],
    "description": "Design and deploy fluid, production-ready iOS and Android mobile applications for custom enterprise workflows."
  },
  {
    "id": "app-dev-intern",
    "title": "Mobile App Development Intern",
    "programType": "Internship",
    "track": "Mobile App Development",
    "location": "Remote / Hybrid",
    "experience": "Pre-Final / Final Year Students",
    "stipendOrSalary": "₹15,000 - 22,000 / Month + PPO",
    "skills": [
      "Flutter / React Native Basics",
      "Mobile UI Design",
      "API Integration",
      "Debugging"
    ],
    "description": "Work directly with senior app architects building feature-rich mobile interfaces and native device integrations."
  },
  {
    "id": "event-ops-lead",
    "title": "Event Operations & Logistics Lead",
    "programType": "Full-Time",
    "track": "Event Operations",
    "location": "Pan-India / Srikakulam Hub",
    "experience": "2-5 Years",
    "stipendOrSalary": "₹4.0 - 7.5 LPA",
    "skills": [
      "Stage Logistics",
      "AV & Multi-cam Sync",
      "Vendor Management",
      "On-Ground SLA Coordination"
    ],
    "description": "Direct on-ground event operations, live stage production, multi-camera broadcasting sync, and supplier coordination for corporate summits and company events."
  },
  {
    "id": "event-ops-intern",
    "title": "Event Management & Production Intern",
    "programType": "Internship",
    "track": "Event Operations",
    "location": "Srikakulam / Coastal AP Hubs",
    "experience": "Freshers / Enthusiasts",
    "stipendOrSalary": "₹12,000 - 18,000 / Month + Performance Bonus",
    "skills": [
      "Event Coordination",
      "Supplier Liaison",
      "Guest Protocol",
      "Live Operations"
    ],
    "description": "Gain live on-ground experience managing stage setups, vendor check-ins, guest protocols, and audio-visual synchronization."
  },
  {
    "id": "digital-growth-spec",
    "title": "Digital Marketing & Social Media Strategist",
    "programType": "Full-Time",
    "track": "Digital Marketing & Social Media",
    "location": "Hybrid / Remote",
    "experience": "1-3 Years",
    "stipendOrSalary": "₹3.5 - 6.5 LPA",
    "skills": [
      "Social Media Marketing",
      "Content Strategy",
      "Graphic Design Basics",
      "Lead Generation Funnels"
    ],
    "description": "Lead multi-channel digital campaigns, organic social authority building, graphic design pipelines, and promotional B2B marketing funnels."
  },
  {
    "id": "digital-growth-intern",
    "title": "Digital Marketing & Creative Content Intern",
    "programType": "Internship",
    "track": "Digital Marketing & Social Media",
    "location": "Remote",
    "experience": "Freshers / Creative Students",
    "stipendOrSalary": "₹12,000 - 18,000 / Month + PPO",
    "skills": [
      "Canva / Figma",
      "Social Copywriting",
      "Short-Form Video Production",
      "Trend Analytics"
    ],
    "description": "Create engaging social media graphics, write high-converting copy, analyze campaign metrics, and support brand promotional campaigns."
  },
  {
    "id": "vendor-ops-assoc",
    "title": "Vendor Network & Business Development Associate",
    "programType": "Full-Time",
    "track": "Vendor Operations & Business Dev",
    "location": "Coastal AP / Hyderabad / Bengaluru",
    "experience": "1-3 Years",
    "stipendOrSalary": "₹3.5 - 6.0 LPA + Commission",
    "skills": [
      "Supplier Due Diligence",
      "Client Acquisition",
      "B2B Communication",
      "Contract Coordination"
    ],
    "description": "Onboard verified regional suppliers (Drone, Construction, Solar, Interior, Media) and connect enterprise clients with tailored service solutions."
  }
]

export const social = {
  "linkedin": "https://www.linkedin.com/company/pmk-nexa-solutions-pvt-ltd/",
  "instagram": "https://instagram.com/pmknexasolutions",
  "twitter": "https://x.com/pmknexa",
  "youtube": "https://youtube.com/@pmknexasolutions",
  "whatsapp": "https://wa.me/918688007523"
}
