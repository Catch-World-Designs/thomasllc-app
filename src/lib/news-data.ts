import { imageLibrary } from "@/lib/site";

export type NewsArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  author: string;
  publishedAt: string;
  featuredImage: string;
  imageAlt: string;
  readingTime: string;
  content: {
    lead?: string;
    sections: {
      heading?: string;
      paragraphs: string[];
    }[];
    keyTakeaways?: string[];
  };
};

export const newsArticles: NewsArticle[] = [
  {
    id: "news-4",
    slug: "thomas-everette-jr-llc-expands-focus-on-affordable-and-workforce-housing",
    title: "Thomas Everette Jr., LLC Expands Focus on Affordable and Workforce Housing",
    excerpt:
      "Thomas Everette Jr., LLC announces an expanded strategic focus on evaluating affordable rental communities, workforce housing development, and attainable homeownership opportunities across North Carolina.",
    seoTitle: "Thomas Everette Jr., LLC Expands Focus on Affordable and Workforce Housing",
    seoDescription:
      "Thomas Everette Jr., LLC expands its focus on affordable housing development, workforce housing opportunities, and attainable homeownership throughout North Carolina.",
    category: "Company Announcement",
    author: "Thomas J. Everette Jr.",
    publishedAt: "2026-09-05",
    featuredImage: imageLibrary.project06,
    imageAlt: "Thomas Everette Jr. at a residential development site",
    readingTime: "5 min read",
    content: {
      lead:
        "Addressing the expanding regional need for quality, reasonably priced housing, Thomas Everette Jr., LLC has announced an expanded development initiative focused on evaluating affordable rental communities, workforce housing, and attainable residential neighborhoods across North Carolina.",
      sections: [
        {
          heading: "The Growing Need for Attainable Housing",
          paragraphs: [
            "Across North Carolina and the broader Southeastern United States, economic expansion and population growth have intensified the demand for quality housing that working households can afford. Essential workers—including educators, municipal personnel, healthcare professionals, and trade specialists—often find themselves priced out of rapidly escalating rental and homeownership markets.",
            "Recognizing this vital regional challenge, Thomas Everette Jr., LLC is directing capital and operating focus toward affordable housing development in North Carolina. By approaching housing through the lens of disciplined, long-term stewardship, our firm seeks to evaluate opportunities where thoughtful site selection and prudent underwriting can deliver durable, attainable living environments.",
          ],
        },
        {
          heading: "Workforce Housing & Affordable Rental Communities",
          paragraphs: [
            "A central pillar of this expanded strategy is the evaluation of workforce housing development and affordable rental communities. Multi-unit developments that provide safe, clean, energy-efficient residences allow working families to remain anchored within the communities they serve.",
            "In addition to new ground-up initiatives, our office is actively exploring housing rehabilitation and the preservation of existing housing inventory. Preserving existing residential assets prevents displacement, revitalizes older neighborhoods, and restores long-term utility to underutilized real estate parcels.",
          ],
        },
        {
          heading: "Pathways to Attainable Homeownership",
          paragraphs: [
            "Beyond rental properties, durable community strength depends on providing families with accessible routes to building equity. Thomas Everette Jr., LLC is evaluating attainable single-family residential subdivisions designed with cost-efficient construction methods, functional layouts, and neighborhood connectivity.",
            "By managing construction progression hands-on—from groundwork and foundation phases through structural framing and finishing—our development platform ensures superior craftsmanship while maintaining attainable pricing benchmarks for prospective buyers.",
          ],
        },
        {
          heading: "Collaborative Partnerships & Responsible Stewardship",
          paragraphs: [
            "Expanding housing supply at scale requires strong, aligned relationships across the real estate ecosystem. Thomas Everette Jr., LLC is interested in exploring collaborative opportunities with developers, lenders, municipalities, landowners, and housing organizations who share a commitment to community-focused real estate development.",
            "Through potential public-private housing partnerships and joint ventures, our office aims to combine institutional underwriting rigor with hands-on operational execution. Every initiative will be guided by our founding principles: measured risk management, transparent communication, and a steadfast dedication to creating lasting value that outlives the transaction.",
          ],
        },
      ],
      keyTakeaways: [
        "Expanded strategic focus on affordable housing development and workforce housing in North Carolina.",
        "Pursuing attainable homeownership, affordable rental communities, and responsible housing preservation.",
        "Interested in exploring collaborative opportunities with municipalities, landowners, lenders, and housing organizations.",
        "Operator-led oversight ensures construction quality, cost control, and lasting community benefit.",
      ],
    },
  },
  {
    id: "news-1",
    slug: "chicago-real-estate-conference",
    title: "Thomas Everette Jr. Attends Chicago Real Estate Conference",
    excerpt:
      "Thomas Everette Jr. engaged with national commercial real estate leaders, market perspectives, and industry developments during recent sessions in Chicago.",
    seoTitle: "Thomas Everette Jr. Attends Chicago Real Estate Conference",
    seoDescription:
      "Thomas Everette Jr. attended real estate industry sessions in Chicago, engaging with commercial property trends, macroeconomic fundamentals, and executive networking.",
    category: "Industry Engagement",
    author: "Thomas J. Everette Jr.",
    publishedAt: "2026-08-20",
    featuredImage: imageLibrary.founderChicagoTrade,
    imageAlt: "Thomas Everette Jr. in front of the historic Chicago Board of Trade building",
    readingTime: "4 min read",
    content: {
      lead:
        "Staying attuned to broader market cycles, institutional capital perspectives, and evolving regional fundamentals is central to disciplined real estate stewardship. In late August, Thomas Everette Jr. traveled to Chicago to participate in industry discussions and connect with fellow commercial property operators.",
      sections: [
        {
          heading: "Industry Engagement and Market Awareness",
          paragraphs: [
            "Active engagement in the broader commercial real estate community provides essential context for evaluating regional opportunities. While Thomas Everette Jr., LLC focuses its property acquisitions and development efforts within North Carolina and the Southeastern United States, national macroeconomic discussions offer valuable insights into capital availability, underwriting standards, and tenant demand patterns.",
            "During his time in downtown Chicago—including visits near iconic commercial landmarks such as the Chicago Board of Trade—Thomas focused on exchanging perspectives with property developers, asset managers, and financial professionals who share an emphasis on durable fundamentals.",
          ],
        },
        {
          heading: "Continuing Education and Disciplined Underwriting",
          paragraphs: [
            "Commercial real estate requires ongoing education and market diligence. Evaluating shifts in construction costs, interest rate expectations, and adaptive reuse strategies enables owners to structure acquisitions with conservative debt profiles and achievable business plans.",
            "For Thomas Everette Jr., industry events reinforce the importance of maintaining an active operating presence. Rather than relying solely on high-level forecasts, effective investors understand the day-to-day mechanics of property management, tenant satisfaction, and physical asset maintenance.",
          ],
        },
        {
          heading: "Applying National Insights to Southeastern Markets",
          paragraphs: [
            "North Carolina continues to demonstrate strong demographic appeal, economic diversification, and steady business growth. Applying disciplined national underwriting principles to Southeastern commercial and multifamily properties positions Thomas Everette Jr., LLC to create enduring value across market cycles.",
            "Whether assessing retail corridors, office environments, or multifamily communities, our firm remains committed to prudent evaluation, accountable partnerships, and active local stewardship.",
          ],
        },
      ],
      keyTakeaways: [
        "Consistent industry networking supports comprehensive market awareness.",
        "Macroeconomic diligence informs regional underwriting in North Carolina and the Southeast.",
        "Hands-on operating discipline remains the foundation for long-term real estate performance.",
      ],
    },
  },
  {
    id: "news-2",
    slug: "disciplined-approach-to-real-estate-investment",
    title: "A Disciplined Approach to Real Estate Investment",
    excerpt:
      "Why conservative underwriting, rigorous due diligence, and patient stewardship outlast short-term market speculation in commercial property acquisitions.",
    seoTitle: "A Disciplined Approach to Real Estate Investment | Thomas Everette Jr., LLC",
    seoDescription:
      "Explore the core investment principles guiding Thomas Everette Jr., LLC across property underwriting, risk awareness, and long-term asset management.",
    category: "Investment Strategy",
    author: "Thomas J. Everette Jr.",
    publishedAt: "2026-08-28",
    featuredImage: imageLibrary.founderOffice,
    imageAlt: "Thomas J. Everette Jr. reviewing real estate investment strategies in his office",
    readingTime: "5 min read",
    content: {
      lead:
        "In commercial real estate, sustainable value is rarely created through speculative momentum. It is built through disciplined underwriting, comprehensive due diligence, and a relentless focus on asset-level operations.",
      sections: [
        {
          heading: "The Pillars of Conservative Underwriting",
          paragraphs: [
            "At Thomas Everette Jr., LLC, every acquisition begins with an objective assessment of property fundamentals: location dynamics, existing physical condition, historical occupancy trends, and realistic operational upside. Rather than underwriting for perfection, we evaluate how an asset will perform across varied market scenarios.",
            "Managing risk starts before an offer is made. Thorough due diligence across title, environmental assessments, tenant creditworthiness, and deferred maintenance ensures capital is allocated with clear expectations and protective margins.",
          ],
        },
        {
          heading: "Long-Term Ownership and Asset Stewardship",
          paragraphs: [
            "Short-term transaction thinking often overlooks the compounding benefits of long-term property ownership. When an asset is acquired with the intent to improve and steward it over time, capital improvement decisions are made with durability and tenant satisfaction in mind.",
            "Whether executing a commercial repositioning or revitalizing a multifamily community, active oversight protects capital and fosters positive relationships with local municipalities, lenders, and community residents.",
          ],
        },
        {
          heading: "Aligned Partnerships and Transparent Execution",
          paragraphs: [
            "Discipline also governs how we work with partners and sellers. Transparent communication, realistic timelines, and reliable execution build the credibility that leads to repeat opportunities and trusted industry relationships across North Carolina and beyond.",
          ],
        },
      ],
      keyTakeaways: [
        "Conservative underwriting prioritizes downside protection alongside achievable upside.",
        "Due diligence must investigate physical, legal, and operational dimensions of every property.",
        "A long-term stewardship mindset generates superior results for tenants and investors alike.",
      ],
    },
  },
  {
    id: "news-3",
    slug: "operating-experience-supports-real-estate-growth",
    title: "Operating Experience That Supports Real Estate Growth",
    excerpt:
      "How hands-on experience in commercial transportation and business management shapes a pragmatic, execution-first approach to real estate asset management.",
    seoTitle: "Operating Experience That Supports Real Estate Growth | Thomas Everette Jr., LLC",
    seoDescription:
      "Discover how entrepreneurial operating experience in commercial transportation and business management reinforces disciplined real estate development and asset management.",
    category: "Entrepreneurship & Operations",
    author: "Thomas J. Everette Jr.",
    publishedAt: "2026-09-04",
    featuredImage: imageLibrary.founderTanBlazer,
    imageAlt: "Thomas Everette Jr. discussing business operations and real estate growth",
    readingTime: "4 min read",
    content: {
      lead:
        "Successful real estate ownership is not merely a financial endeavor—it is an operating business. The leadership principles forged in commercial transportation and enterprise management translate directly to effective property stewardship.",
      sections: [
        {
          heading: "Operational Rigor in High-Demand Environments",
          paragraphs: [
            "Before expanding into commercial and residential real estate, Thomas Everette Jr. built practical experience managing commercial transportation operations and entrepreneurial ventures. In logistics and fleet operations, success depends on meticulous maintenance schedules, tight cost control, regulatory compliance, and dependable daily execution.",
            "Those same operating disciplines apply directly to property ownership. Managing a physical building requires proactive vendor management, tenant responsiveness, prompt maintenance, and vigilant budget oversight.",
          ],
        },
        {
          heading: "Connecting Diverse Ventures Through Common Values",
          paragraphs: [
            "Across Thomas Everette Jr., LLC, Everette Investments, and commercial transportation interests, the underlying philosophy remains consistent: understand the business model deeply, respect the people who make it work, and never take your eye off the details.",
            "This hands-on background ensures that when property acquisitions or development projects are undertaken, plans are grounded in real-world feasibility rather than theoretical assumptions.",
          ],
        },
        {
          heading: "Building for Lasting Regional Impact",
          paragraphs: [
            "Operating experience gives a company the resilience needed to navigate changing economic landscapes. By combining business management expertise with targeted property acquisition, Thomas Everette Jr. continues to expand an enduring, diversified platform across North Carolina.",
          ],
        },
      ],
      keyTakeaways: [
        "Logistics and transportation experience instills disciplined cost control and execution.",
        "Real estate asset management succeeds through attentive, hands-on operational oversight.",
        "Multi-industry operating background creates a resilient, practical foundation for property expansion.",
      ],
    },
  },
];

export function getNewsArticleBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((article) => article.slug === slug);
}

export function getAllNewsArticles(): NewsArticle[] {
  return newsArticles;
}
