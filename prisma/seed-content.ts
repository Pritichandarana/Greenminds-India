import { PrismaClient } from "@prisma/client";
import { loadEnv } from "./env";
import { blogArticles } from "../src/data/blogData";

loadEnv();

const prisma = new PrismaClient({
  datasources: { db: { url: process.env.DIRECT_URL || process.env.DATABASE_URL } },
});

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

const certificates = [
  {
    title: "EcoVadis Rating",
    image: "/images/cert-ecovadis.png",
    description:
      "Platinum Sustainability rating. Validates business alignment with international corporate social responsibility (CSR) standards.",
    benefits: "Access to premium multinational supply chains; customized sustainability scores.",
    industries: "Manufacturing, Chemicals, Textiles, Engineering",
    certificateUrl: "/services/ecovadis-consulting",
    displayOrder: 1,
  },
  {
    title: "BRSR Reporting",
    image: "/images/cert-brsr.png",
    description:
      "Comprehensive Business Responsibility & Sustainability Reporting framework as mandated by market regulators (SEBI).",
    benefits: "Protects listed corporate status; improves investor ESG compatibility metrics.",
    industries: "Listed entities, Large supply chain partners",
    certificateUrl: "/services/brsr-reporting",
    displayOrder: 2,
  },
  {
    title: "GPCB Compliance",
    image: "/images/cert-gpcb.png",
    description:
      "Clearances and audits aligned with pollution control guidelines, ensuring full operational regulatory compliance.",
    benefits: "Secures GPCB CTE & CTO consents; prevents plant shutdown risks and fines.",
    industries: "Chemicals, Pharmaceuticals, Food Processing, Manufacturing",
    certificateUrl: "/services/gpcb-compliance",
    displayOrder: 3,
  },
  {
    title: "ISO Certification",
    image: "/images/cert-iso.png",
    description:
      "ISO 14064 greenhouse gas audits and validation, confirming precision carbon accounting and management.",
    benefits: "Validates carbon footprint calculations; complies with global ISO standards.",
    industries: "Export Units, Logistics, Steel & Metallurgy, Processing",
    certificateUrl: "/services/iso-certifications",
    displayOrder: 4,
  },
  {
    title: "ESG Risk Analysis",
    image: "/images/cert-nisa.png",
    description:
      "Headlines risk mitigation and green finance compatibility. Certified ESG risk analysis credentials.",
    benefits: "Unlocks discounted green loans and institutional capital reserves.",
    industries: "Real Estate, Construction, Large Enterprises",
    certificateUrl: "/services/esg-consulting",
    displayOrder: 5,
  },
  {
    title: "ESG Institute",
    image: "/images/cert-esg.png",
    description:
      "Rigorous standards implementation from global ESG frameworks for enterprise accountability.",
    benefits: "Positions brand as a sustainability pioneer; satisfies global buyer audits.",
    industries: "All Sectors, Multinational Exporters",
    certificateUrl: "/services/esg-consulting",
    displayOrder: 6,
  },
];

const services = [
  { title: "Carbon Footprint Assessment", slug: "carbon-footprint-assessment", shortDescription: "Scope 1, 2 and 3 greenhouse gas accounting with audit-ready documentation.", displayOrder: 1 },
  { title: "ESG Consulting", slug: "esg-consulting", shortDescription: "End-to-end ESG strategy, materiality assessment and disclosure support.", displayOrder: 2 },
  { title: "CBAM Advisory", slug: "cbam-advisory", shortDescription: "EU Carbon Border Adjustment Mechanism readiness for Indian exporters.", displayOrder: 3 },
  { title: "BRSR Reporting", slug: "brsr-reporting", shortDescription: "SEBI Business Responsibility and Sustainability Report preparation.", displayOrder: 4 },
  { title: "EcoVadis Consulting", slug: "ecovadis-consulting", shortDescription: "EcoVadis scorecard preparation and score improvement programs.", displayOrder: 5 },
  { title: "GPCB Compliance", slug: "gpcb-compliance", shortDescription: "Consent to Establish and Consent to Operate clearances in Gujarat.", displayOrder: 6 },
  { title: "ISO Certifications", slug: "iso-certifications", shortDescription: "ISO 14001 and ISO 14064 implementation and verification support.", displayOrder: 7 },
  { title: "Net Zero Strategy", slug: "net-zero-strategy", shortDescription: "Decarbonization roadmaps and science-aligned net zero target setting.", displayOrder: 8 },
];

const settings: Record<string, string> = {
  siteName: "Green Minds India",
  contactEmail: "info@greenmindsindia.in",
  contactPhone: "+91-7383918294",
  address:
    "Office No. 527 - Unity Plus, Fieldmarshal Circle (Speedwell Chowk), Mota Mava, Rajkot, Gujarat 360004",
  socialInstagram: "https://instagram.com",
  socialFacebook: "https://facebook.com",
  socialLinkedin: "https://linkedin.com",
  socialWhatsapp: "https://wa.me/917383918294",
  seoDefaultTitle: "Green Minds India | ESG & Sustainability Consultants",
  seoDefaultDescription:
    "Environmental & Sustainability Consultants in Gujarat. ESG advisory, GPCB approvals, BRSR reporting, Carbon Footprint Assessment, CBAM compliance, and EcoVadis consulting.",
  seoDefaultOgImage: "/images/logo-full.png",
  headerCtaLabel: "Get Free Estimate",
  headerCtaUrl: "/#calculator",
  footerCopyright: "Greenminds india © 2026, All rights reserved.",
  heroHeading: "Building Sustainable Businesses for a Greener Tomorrow",
  heroSubheading:
    "ESG advisory, carbon accounting and environmental compliance for Indian manufacturers and exporters.",
  heroCtaLabel: "Book Free Consultation",
  heroCtaUrl: "/contact",
  trustStats: JSON.stringify([
    { label: "Years Experience", value: "10+" },
    { label: "Projects Delivered", value: "250+" },
    { label: "Certification Engagements", value: "100+" },
    { label: "Industries Served", value: "40+" },
  ]),
  certificateSectionHeading: "Verified Certifications We Support",
};

async function main(): Promise<void> {
  const admin = await prisma.adminUser.findFirst({ orderBy: { createdAt: "asc" } });
  if (!admin) {
    console.error("No admin user found. Run `npm run seed:admin` first.");
    process.exitCode = 1;
    return;
  }

  // Categories from the existing static blog data.
  const categoryNames = Array.from(new Set(blogArticles.map((a) => a.category)));
  for (const name of categoryNames) {
    await prisma.blogCategory.upsert({
      where: { name },
      update: {},
      create: { name, slug: slugify(name) },
    });
  }
  const categories = await prisma.blogCategory.findMany();
  const categoryByName = new Map(categories.map((c) => [c.name, c.id]));

  // Blog posts migrated from src/data/blogData.ts (published, keeping slugs).
  for (const article of blogArticles) {
    const publishedAt = new Date(article.date);
    await prisma.blogPost.upsert({
      where: { slug: article.slug },
      update: {},
      create: {
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        content: article.contentHtml,
        featuredImage: article.image,
        featuredImageAlt: article.title,
        authorId: admin.id,
        authorName: article.author,
        authorRole: article.authorRole,
        categoryId: categoryByName.get(article.category) ?? null,
        status: "PUBLISHED",
        publishedAt: Number.isNaN(publishedAt.getTime()) ? new Date() : publishedAt,
        readTime: article.readTime,
        isFeatured: article.featured === true,
        seoTitle: article.title,
        seoDescription: article.excerpt,
      },
    });
  }

  for (const cert of certificates) {
    const existing = await prisma.certificate.findFirst({ where: { title: cert.title } });
    if (!existing) {
      await prisma.certificate.create({ data: cert });
    }
  }

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: service,
    });
  }

  for (const [key, value] of Object.entries(settings)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: {},
      create: { key, value },
    });
  }

  console.log(
    `Seeded ${categoryNames.length} categories, ${blogArticles.length} blog posts, ` +
      `${certificates.length} certificates, ${services.length} services and site settings.`
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
