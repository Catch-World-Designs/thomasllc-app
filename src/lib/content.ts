import { imageLibrary } from "@/lib/site";

export type ContentSection = {
  eyebrow?: string;
  title: string;
  body?: string[];
  items?: { title: string; text?: string }[];
  tone?: "light" | "dark" | "sand";
  image?: string;
  imageAlt?: string;
};

export type PageContent = {
  slug: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  description: string;
  image: string;
  sections: ContentSection[];
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
  ctaHref: string;
};

export const pageContent: Record<string, PageContent> = {
  about: {
    slug: "about",
    title: "About Thomas Everette Jr.",
    eyebrow: "Thomas J. Everette Jr. — Founder & Managing Member",
    subtitle: "Entrepreneurial leadership. Disciplined investment. Long-term vision.",
    description:
      "Thomas Everette Jr. is a North Carolina real estate investor, developer, and entrepreneur focused on building durable value through strategic real estate and operating businesses.",
    image: imageLibrary.founderNavyPortrait,
    sections: [
      {
        eyebrow: "Family Leadership & Vision",
        title: "Leadership, Development and Legacy",
        image: imageLibrary.leadershipLegacy,
        imageAlt: "Thomas Everette Jr. and Tamia D. Everette reviewing architectural plans, representing family leadership, real estate development, and legacy",
        body: [
          "At Thomas Everette Jr., LLC, our commitment to real estate development and community investment is powered by dedicated family leadership and generational stewardship.",
          "Working in close collaboration, Thomas Everette Jr. and Tamia D. Everette guide the company's real estate initiatives with a shared dedication to architectural excellence, attainable workforce housing, and long-term community prosperity across North Carolina.",
        ],
      },
      {
        eyebrow: "Founder & Leadership",
        title: "A practical approach to opportunity",
        image: imageLibrary.founderNavyPortrait,
        imageAlt: "Thomas Everette Jr. in a navy pinstripe suit outside a commercial property",
        body: [
          "Thomas Everette Jr. has built a career grounded in direct operating experience spanning commercial transportation, property acquisition, real estate development, business management, and active asset management.",
          "With interests spanning residential properties, multifamily communities, commercial developments, and operating businesses, Thomas focuses on opportunities where hands-on operational rigor and strategic capital improvements compound enduring value.",
        ],
      },
      {
        eyebrow: "Leadership Philosophy",
        title: "Built around responsible, compounding growth",
        image: imageLibrary.founderTanBlazer,
        imageAlt: "Thomas Everette Jr. wearing a burgundy polo shirt beside an architectural brick pillar",
        body: [
          "His focus is identifying opportunities that generate sustainable returns while strengthening local communities through responsible development and active stewardship.",
          "Through strategic planning, conservative underwriting, and attentive asset management, Thomas J. Everette Jr. continues to expand the company’s footprint throughout North Carolina and the Southeastern United States.",
        ],
        tone: "dark",
      },
      {
        eyebrow: "Investment Philosophy",
        title: "Principles that guide every decision",
        items: [
          { title: "Integrity", text: "Straightforward relationships, transparent communication, and accountable decision-making." },
          { title: "Discipline", text: "Measured underwriting and an unwavering focus on real estate fundamentals." },
          { title: "Strategic Growth", text: "Targeted opportunities selected for durable demand and long-term relevance." },
          { title: "Long-Term Ownership", text: "A stewardship mindset across the entire property lifecycle." },
          { title: "Strong Partnerships", text: "Aligned relationships with investors, lenders, property sellers, and municipalities." },
          { title: "Responsible Stewardship", text: "Improvement plans that enhance both the asset and the surrounding community." },
        ],
      },
      {
        eyebrow: "Vision",
        title: "Turning underutilized assets into productive places",
        body: [
          "The vision is centered on identifying undervalued real estate assets, creating value through redevelopment and strategic management, and building a diversified portfolio capable of generating long-term wealth and community vitality.",
          "Through Thomas Everette Jr., LLC, he continues pursuing opportunities across residential, multifamily, commercial, retail, and mixed-use real estate sectors.",
        ],
        tone: "sand",
      },
    ],
    ctaTitle: "Explore the founder’s business journey",
    ctaText: "Learn how operating experience and an ownership mindset shape the company’s real estate investment approach.",
    ctaLabel: "Read the Founder Story",
    ctaHref: "/thomas-everette-jr",
  },
  "thomas-everette-jr": {
    slug: "thomas-everette-jr",
    title: "Thomas Everette Jr. | North Carolina Real Estate Investor & Entrepreneur",
    eyebrow: "Thomas J. Everette Jr. — Founder & Managing Member",
    subtitle: "A business career shaped by entrepreneurship, operations, and the discipline to build for the long term.",
    description:
      "Thomas Everette Jr. is a North Carolina real estate investor, developer and entrepreneur with operating experience spanning commercial transportation, property acquisition, business development and asset management.",
    image: imageLibrary.founderOffice,
    sections: [
      {
        eyebrow: "Executive Leadership",
        title: "Operating experience that informs real estate leadership",
        image: imageLibrary.founderOffice,
        imageAlt: "Thomas J. Everette Jr. in real estate executive office with architectural blueprints and city skyline",
        body: [
          "Thomas Everette Jr. is a North Carolina real estate investor, developer and entrepreneur with operating experience spanning commercial transportation, property acquisition, business development and asset management.",
          "Throughout his business career, Thomas has believed that real estate performance begins with hands-on operational discipline. Rather than viewing properties as passive transactions, he approaches each acquisition with the direct oversight, cost control, and strategic vision of an active operator.",
        ],
      },
      {
        eyebrow: "Early Operating Experience",
        title: "Building business experience in commercial transportation",
        body: [
          "Before expanding his primary focus into commercial real estate and development, Thomas established foundational business experience in commercial transportation and logistics operations.",
          "Managing logistics taught invaluable lessons in route efficiency, rigorous asset maintenance, regulatory compliance, client reliability, and strict cost controls—operating principles that directly translate to maintaining high-occupancy real estate portfolios today.",
        ],
        tone: "dark",
      },
      {
        eyebrow: "Building Business Experience",
        title: "From operations to business development and management",
        body: [
          "Building and operating enterprises reinforced the necessity of disciplined execution, dependable business relationships, and active daily management.",
          "Thomas J. Everette developed a reputation for identifying operational inefficiencies and creating practical pathways to profitability. This mindset paved the way for strategic expansion into asset management and property investments.",
        ],
      },
      {
        eyebrow: "Expansion Into Real Estate",
        title: "Strategic property acquisition and value creation",
        image: imageLibrary.commercial,
        imageAlt: "Commercial redevelopment project showcasing modern adaptive reuse architecture",
        body: [
          "As his business platform expanded, Thomas directed capital and focus toward real estate acquisitions, recognizing the compounding value of physical properties held and improved over time.",
          "His early real estate transactions focused on single-family properties, residential rentals, and opportunistic acquisitions where physical improvements and professional management could quickly stabilize cash flow.",
        ],
        tone: "sand",
      },
      {
        eyebrow: "Real Estate Investment and Development",
        title: "Disciplined execution across commercial and development assets",
        image: imageLibrary.waterfront,
        imageAlt: "Waterfront mixed-use development illustrating long-term real estate vision",
        body: [
          "Through Thomas Everette Jr., LLC, the company actively evaluates multifamily apartment communities, commercial retail properties, professional office buildings, industrial spaces, and ground-up development projects.",
          "Each project is underwritten with conservative financial fundamentals, prioritizing long-term asset resilience, community enhancement, and steady capital compounding.",
        ],
      },
      {
        eyebrow: "Current Focus",
        title: "North Carolina and the Southeastern United States",
        body: [
          "Today, Thomas Everette Jr. continues to focus on high-growth corridors across North Carolina and neighboring Southeastern markets.",
          "With offices in Tarboro and Raleigh, the firm remains strategically positioned to identify emerging opportunities, collaborate with municipal partners, and provide institutional-level stewardship with local market insight.",
        ],
        tone: "dark",
      },
    ],
    ctaTitle: "Discuss a strategic opportunity",
    ctaText: "Connect with Thomas Everette Jr., LLC regarding acquisitions, development, or investment partnerships.",
    ctaLabel: "Contact Our Office",
    ctaHref: "/contact",
  },
  "investment-portfolio": {
    slug: "investment-portfolio",
    title: "Investment Portfolio",
    eyebrow: "Current Asset Classes",
    subtitle: "A diversified real estate strategy focused on durable demand and identifiable value creation.",
    description:
      "Thomas Everette Jr., LLC actively evaluates residential, multifamily, commercial, hospitality, and land development opportunities across North Carolina.",
    image: imageLibrary.aerial,
    sections: [
      {
        eyebrow: "Portfolio Strategy",
        title: "Asset classes with room to improve",
        image: imageLibrary.aerial,
        imageAlt: "Aerial view of a waterfront mixed-use real estate development",
        items: [
          { title: "Residential Properties", text: "Single-family homes, rental portfolios, and revitalization projects." },
          { title: "Multifamily Communities", text: "Apartment complexes, workforce housing, and value-add acquisitions." },
          { title: "Commercial Properties", text: "Retail centers, office buildings, industrial facilities, and mixed-use assets." },
          { title: "Hospitality Assets", text: "Hotels, extended-stay properties, and lodging-related opportunities." },
          { title: "Land Development", text: "Raw land acquisition, entitlement, and ground-up development." },
        ],
      },
      {
        eyebrow: "Investment Lens",
        title: "Focused on fundamentals, not forecasts",
        body: [
          "Each opportunity is reviewed through the same disciplined lens: market position, operating performance, physical condition, demand drivers, redevelopment potential, and the practical path to long-term value.",
        ],
        tone: "dark",
      },
    ],
    ctaTitle: "Have an opportunity that fits our strategy?",
    ctaText: "Share property details with our acquisitions team for a confidential review.",
    ctaLabel: "Submit Property Opportunity",
    ctaHref: "/acquisitions#property-form",
  },
  "commercial-real-estate": {
    slug: "commercial-real-estate",
    title: "Commercial Real Estate",
    eyebrow: "Commercial Investment Strategy",
    subtitle: "Acquiring and improving commercial assets positioned for relevance, resilience, and long-term demand.",
    description:
      "Thomas Everette Jr., LLC evaluates retail, office, industrial, mixed-use, and hospitality properties across North Carolina and Southeastern markets.",
    image: imageLibrary.commercial,
    sections: [
      {
        eyebrow: "Target Assets",
        title: "Commercial opportunities we pursue",
        image: imageLibrary.commercial,
        imageAlt: "Premium adaptive reuse commercial real estate development",
        items: [
          { title: "Retail Properties", text: "Shopping centers, retail strips, freestanding buildings, and commercial corridors." },
          { title: "Office Properties", text: "Professional office spaces, medical buildings, and mixed-use corporate suites." },
          { title: "Industrial Assets", text: "Warehouses, logistics facilities, and industrial redevelopment opportunities." },
          { title: "Hospitality Properties", text: "Hotels and lodging facilities positioned for operational improvement." },
        ],
      },
      {
        eyebrow: "Commercial Property Strategy",
        title: "Active management and disciplined repositioning",
        image: imageLibrary.founderCommercialBalcony,
        imageAlt: "Thomas Everette Jr. on a commercial property balcony overlooking modern commercial architecture",
        body: [
          "Commercial real estate requires direct operational oversight and deep understanding of tenant needs. Thomas Everette Jr., LLC looks for properties with identifiable upside—whether through modern physical renovations, lease restructuring, or active management improvements.",
          "Our underwriting emphasizes tenant creditworthiness, demographic growth trends, local infrastructure connectivity, and long-term retention.",
        ],
        tone: "dark",
      },
      {
        eyebrow: "Evaluation Criteria",
        title: "A clear basis for every acquisition decision",
        items: [
          { title: "Location Dynamics", text: "High-visibility corridors and expanding demographic centers." },
          { title: "Cash Flow Potential", text: "Sustainable current yields with identifiable operational upside." },
          { title: "Appreciation Potential", text: "Long-term market appreciation driven by regional economic growth." },
          { title: "Redevelopment Opportunity", text: "Physical modernization and space optimization." },
          { title: "Tenant Stability", text: "Diversified tenant mix and reliable lease structures." },
        ],
      },
    ],
    ctaTitle: "Discuss a commercial real estate opportunity",
    ctaText: "Contact our office regarding acquisitions, redevelopment, or commercial partnership opportunities.",
    ctaLabel: "Discuss an Opportunity",
    ctaHref: "/contact",
  },
  "multifamily-investments": {
    slug: "multifamily-investments",
    title: "Multifamily Investments",
    eyebrow: "Apartment Communities & Workforce Housing",
    subtitle: "Housing investments guided by operational discipline, resident well-being, and long-term community value.",
    description:
      "Multifamily properties remain a cornerstone of our investment strategy, with dedicated emphasis on affordable rental communities, workforce apartments, and housing preservation.",
    image: imageLibrary.multifamily,
    sections: [
      {
        eyebrow: "We Pursue",
        title: "Housing with long-term community relevance",
        image: imageLibrary.multifamily,
        imageAlt: "Contemporary multifamily apartment community with mature landscaping",
        items: [
          { title: "Affordable Rental Communities", text: "Quality, reasonably priced rental housing providing lasting stability for individuals and working families." },
          { title: "Workforce Apartments", text: "Attainable multi-unit communities positioned close to key regional employment centers, schools, and essential services." },
          { title: "Housing Rehabilitation", text: "Comprehensive capital improvement programs that restore older properties into clean, energy-efficient, and modernized homes." },
          { title: "Preservation of Existing Housing", text: "Protecting existing residential inventory from deferred maintenance and unnecessary displacement through attentive, long-term stewardship." },
          { title: "Value-Add Multifamily Assets", text: "Properties benefiting from interior updates, enhanced amenity packages, and upgraded property management operations." },
        ],
      },
      {
        eyebrow: "Operational Strategy",
        title: "Responsible stewardship and sustainable occupancy",
        image: imageLibrary.project02,
        imageAlt: "Workforce housing elevation and construction progress",
        body: [
          "Our multifamily philosophy centers on disciplined operations, active property maintenance, and resident satisfaction. By maintaining properties to institutional standards, we sustain high occupancy while fostering safe, vibrant living environments.",
          "Through proactive housing rehabilitation and the preservation of existing housing, Thomas Everette Jr., LLC seeks to make a tangible contribution to North Carolina's housing supply without compromising on construction quality or management integrity.",
          "Every multifamily acquisition is evaluated on conservative underwriting fundamentals, physical building conditions, operational upside, and enduring positive community impact.",
        ],
        tone: "dark",
      },
    ],
    ctaTitle: "Own or represent a multifamily property?",
    ctaText: "Submit the opportunity for confidential review by our acquisitions team.",
    ctaLabel: "Submit Property for Review",
    ctaHref: "/acquisitions#property-form",
  },
  "development-projects": {
    slug: "development-projects",
    title: "Development Projects",
    eyebrow: "Building the Future",
    subtitle: "Creating productive places through disciplined planning, strategic acquisition, and active stewardship.",
    description:
      "Thomas Everette Jr., LLC explores residential communities, attainable single-family homes, and potential public-private development opportunities across North Carolina.",
    image: imageLibrary.project05,
    sections: [
      {
        eyebrow: "Development Focus",
        title: "Projects designed for lasting usefulness and community vitality",
        image: imageLibrary.project05,
        imageAlt: "Housing development project under construction",
        items: [
          { title: "Attainable Single-Family Homes", text: "Sensibly priced, durably constructed single-family residences designed for first-time buyers and growing families." },
          { title: "Residential Communities", text: "Master-planned subdivisions and neighborhood developments emphasizing walkability, green spaces, and community connectivity." },
          { title: "Public-Private Housing Opportunities", text: "Exploring structured collaborations with municipalities, landowners, and housing authorities to expand regional housing options." },
          { title: "Waterfront & Mixed-Use Projects", text: "Scenic master-planned communities combining residential living with commercial amenities and natural open space." },
          { title: "Responsible Redevelopment", text: "Transforming underutilized land parcels and infill sites into vibrant, productive residential neighborhoods." },
        ],
      },
      {
        eyebrow: "On-Site Leadership",
        title: "Hands-on project planning and construction oversight",
        image: imageLibrary.project06,
        imageAlt: "Thomas Everette Jr. at a residential development site",
        body: [
          "Real estate development demands rigorous execution from initial site planning through civil engineering, permitting, and final construction. Thomas Everette Jr. maintains direct, hands-on oversight across each phase.",
          "From early site preparation and foundation work through structural framing and roof-truss staging, our team coordinates closely with architects, general contractors, and trade professionals to ensure durable craftsmanship and strict schedule adherence.",
          "Location withheld until project completion to protect project integrity and private developer operations.",
        ],
        tone: "dark",
      },
      {
        eyebrow: "Regional Growth",
        title: "North Carolina and neighboring Southeastern markets",
        image: imageLibrary.project08,
        imageAlt: "Early foundation and framing phase",
        body: [
          "The company continues to explore ground-up development and strategic revitalization opportunities throughout Eastern North Carolina and high-demand regional growth corridors.",
          "Every development is evaluated against local demographic demand, conservative financial feasibility, environmental stewardship, and meaningful positive contributions to the surrounding municipality.",
        ],
        tone: "sand",
      },
    ],
    ctaTitle: "Bring us a development opportunity",
    ctaText: "We welcome conversations with landowners, municipalities, lenders, and joint venture partners regarding residential and mixed-use initiatives.",
    ctaLabel: "Contact Our Office",
    ctaHref: "/contact",
  },
  companies: {
    slug: "companies",
    title: "Companies",
    eyebrow: "Business Ventures & Investment Interests",
    subtitle: "An entrepreneurial platform spanning real estate, investment, and commercial transportation.",
    description:
      "The companies connected to Thomas Everette Jr. reflect a broader operating background and a consistent commitment to long-term asset growth.",
    image: imageLibrary.architecture,
    sections: [
      {
        eyebrow: "The Platform",
        title: "Businesses built around ownership and operations",
        image: imageLibrary.boardroom,
        imageAlt: "Senior business team reviewing plans in a refined boardroom",
        items: [
          {
            title: "Thomas Everette Jr., LLC",
            text: "Real estate investment, development, acquisition, and asset management across residential, multifamily, commercial, hospitality, and mixed-use properties.",
          },
          {
            title: "Everette Investments",
            text: "An investment-focused business platform connected to real estate and long-term asset growth.",
          },
          {
            title: "Big 8 Transport",
            text: "A commercial transportation business connected to Thomas Everette Jr.’s broader entrepreneurial and operating background.",
          },
        ],
      },
      {
        eyebrow: "Shared Perspective",
        title: "Different sectors. Consistent principles.",
        body: [
          "Across each business, the operating philosophy remains consistent: evaluate carefully, execute responsibly, improve performance, and build relationships for the long term.",
        ],
        tone: "dark",
      },
    ],
    ctaTitle: "Explore partnership opportunities",
    ctaText: "Connect with Thomas Everette Jr. and affiliated companies regarding strategic business opportunities.",
    ctaLabel: "Contact Our Office",
    ctaHref: "/contact",
  },
  news: {
    slug: "news",
    title: "News & Media",
    eyebrow: "Company Updates & Perspectives",
    subtitle: "Acquisitions, development announcements, industry engagement, and real estate market perspective.",
    description:
      "Official news, media updates, and industry perspectives from Thomas Everette Jr., LLC.",
    image: imageLibrary.founderChicagoTrade,
    sections: [],
    ctaTitle: "Media or company inquiry?",
    ctaText: "Contact our office for official company information and media requests.",
    ctaLabel: "Contact Our Office",
    ctaHref: "/contact",
  },
};

export const focusAreas = [
  {
    number: "01",
    title: "Affordable & Workforce Housing",
    text: "Attainable homeownership, workforce rental communities, and community-focused development in North Carolina.",
    image: imageLibrary.project01,
    href: "/affordable-workforce-housing",
  },
  {
    number: "02",
    title: "Multifamily",
    text: "Apartment communities, workforce housing, value-add opportunities, and repositioning.",
    image: imageLibrary.multifamily,
    href: "/multifamily-investments",
  },
  {
    number: "03",
    title: "Commercial",
    text: "Retail, office, industrial, hospitality, and mixed-use investment opportunities.",
    image: imageLibrary.commercial,
    href: "/commercial-real-estate",
  },
  {
    number: "04",
    title: "Development",
    text: "Residential subdivisions, commercial, mixed-use, and waterfront property development.",
    image: imageLibrary.project05,
    href: "/development-projects",
  },
];
