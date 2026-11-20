const corporateOffice = {
  label: "Corporate Office",
  address: "115 River Oak Dr., Suite B, Tarboro, NC 27886",
  addressLines: ["115 River Oak Dr., Suite B", "Tarboro, NC 27886"],
  structuredAddress: {
    streetAddress: "115 River Oak Dr., Suite B",
    addressLocality: "Tarboro",
    addressRegion: "NC",
    postalCode: "27886",
    addressCountry: "US",
  },
} as const;

const raleighOffice = {
  label: "Raleigh Office",
  address: "300 West Hargett Street, Suite 603, Raleigh, NC 27601",
  addressLines: ["300 West Hargett Street, Suite 603", "Raleigh, NC 27601"],
  structuredAddress: {
    streetAddress: "300 West Hargett Street, Suite 603",
    addressLocality: "Raleigh",
    addressRegion: "NC",
    postalCode: "27601",
    addressCountry: "US",
  },
} as const;

const mailingAddress = {
  label: "Mailing Address",
  address: "P.O. Box 80154, Raleigh, NC 27623",
  addressLines: ["P.O. Box 80154", "Raleigh, NC 27623"],
  structuredAddress: {
    postOfficeBoxNumber: "80154",
    addressLocality: "Raleigh",
    addressRegion: "NC",
    postalCode: "27623",
    addressCountry: "US",
  },
} as const;

const phoneNumbers = [
  { number: "(252) 823-2663", href: "tel:+12528232663" },
  { number: "(919) 306-8325", href: "tel:+19193068325" },
] as const;

export const siteConfig = {
  name: "Thomas Everette Jr., LLC",
  shortName: "TJE",
  founderName: "Thomas Everette Jr.",
  founderFormalName: "Thomas J. Everette Jr.",
  founderTitle: "Thomas J. Everette Jr. — Founder & Managing Member",
  founderPositioning: "Thomas Everette Jr. — North Carolina Real Estate Investor, Developer and Entrepreneur",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://thomaseverettejrllc.com",
  email: "info@thomasjeverette.com",
  phone: phoneNumbers[0].number,
  phoneHref: phoneNumbers[0].href,
  phoneNumbers,
  address: corporateOffice.address,
  addressLines: corporateOffice.addressLines,
  structuredAddress: corporateOffice.structuredAddress,
  offices: [corporateOffice, raleighOffice],
  mailingAddress,
  social: {
    facebook: "https://www.facebook.com/thomaseverettejrllc",
    instagram: "https://www.instagram.com/thomaseverettejrllc/",
    linkedin: "https://www.linkedin.com/in/thomas-j-everette-87109b405/",
  },
  socialLinks: [
    { label: "Facebook", href: "https://www.facebook.com/thomaseverettejrllc" },
    { label: "Instagram", href: "https://www.instagram.com/thomaseverettejrllc/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/thomas-j-everette-87109b405/" },
  ],
  description:
    "Thomas Everette Jr., LLC is a North Carolina real estate investment, development, property acquisition, and asset management company focused on disciplined, long-term value creation.",
};

export const primaryNavigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Founder Story", href: "/thomas-everette-jr" },
  { label: "Commercial", href: "/commercial-real-estate" },
  { label: "Development", href: "/development-projects" },
  { label: "Multifamily", href: "/multifamily-investments" },
  { label: "Affordable Housing", href: "/affordable-workforce-housing" },
  { label: "Portfolio", href: "/investment-portfolio" },
  { label: "Acquisitions", href: "/acquisitions" },
  { label: "Investors", href: "/investor-relations" },
  { label: "Companies", href: "/companies" },
  { label: "News & Media", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const imageLibrary = {
  hero: "/images/hero-development.webp",
  aerial: "/images/waterfront-development.webp",
  commercial: "/images/commercial-redevelopment.webp",
  multifamily: "/images/multifamily-community.webp",
  development: "/images/waterfront-development.webp",
  waterfront: "/images/waterfront-development.webp",
  boardroom: "/images/investor-boardroom.webp",
  architecture: "/images/hero-development.webp",
  // Client portrait placements
  founderOffice: "/images/thomas-everette-jr-navy-suit-office.webp",
  founderNavyPortrait: "/images/thomas-everette-jr-navy-pinstripe-portrait.webp",
  founderExecutiveOffice: "/images/thomas-everette-jr-executive-office.webp",
  founderExecutiveOfficeMobile: "/images/thomas-everette-jr-executive-office-mobile.webp",
  founderTanBlazer: "/images/thomas-everette-jr-brick-portrait.webp",
  founderBrick: "/images/thomas-everette-jr-brick-portrait.webp",
  founderBrickHorizontal: "/images/thomas-everette-jr-brick-portrait-horizontal.webp",
  founderDevelopmentSite: "/images/thomas-everette-jr-development-site-blueprints.webp",
  founderCommercialBalcony: "/images/thomas-everette-jr-commercial-balcony.webp",
  founderApproachablePolo: "/images/thomas-everette-jr-approachable-polo.webp",
  founderChicagoTrade: "/images/thomas-everette-jr-chicago-board-of-trade.webp",
  leadershipLegacy: "/images/thomas-everette-jr-tamia-everette-real-estate-leadership.webp",
  // Project media progress imagery (location-neutral captions only)
  project01: "/images/project-media/01-affordable-housing-front-progress.webp",
  project02: "/images/project-media/02-workforce-housing-front-elevation.webp",
  project03: "/images/project-media/03-multi-building-development-progress.webp",
  project04: "/images/project-media/04-active-construction-crane.webp",
  project05: "/images/project-media/05-housing-development-overview.webp",
  project06: "/images/project-media/06-thomas-everette-jr-development-site-promotional.webp",
  project07: "/images/project-media/07-foundation-site-preparation.webp",
  project08: "/images/project-media/08-foundation-and-framing-materials.webp",
  project09: "/images/project-media/09-roof-truss-staging.webp",
  project10: "/images/project-media/10-framing-material-preparation.webp",
  project11: "/images/project-media/11-first-story-framing-progress.webp",
};

export const seoKeywords = [
  "Thomas Everette Jr.",
  "Thomas J. Everette",
  "Thomas Everette",
  "Thomas J. Everette Jr.",
  "North Carolina Real Estate Investor",
  "North Carolina Real Estate Developer",
  "Entrepreneur",
  "Thomas Everette Jr LLC",
  "Commercial Real Estate Investor",
  "Multifamily Real Estate Investor",
  "Property Acquisition Company",
  "Real Estate Asset Management",
  "Commercial Redevelopment North Carolina",
  "Tarboro NC Real Estate",
  "Raleigh NC Commercial Real Estate",
  "Affordable housing development in North Carolina",
  "Workforce housing development",
  "Attainable homes in North Carolina",
  "Affordable rental communities",
  "Eastern North Carolina housing development",
  "Public-private housing partnerships",
  "Community-focused real estate development",
];
