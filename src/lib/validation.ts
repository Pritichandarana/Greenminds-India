import { z } from "zod";

export const BLOG_STATUSES = ["DRAFT", "PUBLISHED", "SCHEDULED", "ARCHIVED"] as const;
export const ENQUIRY_STATUSES = ["NEW", "IN_PROGRESS", "RESOLVED", "SPAM"] as const;
export const SUBSCRIBER_STATUSES = ["SUBSCRIBED", "UNSUBSCRIBED", "BOUNCED"] as const;

export type BlogStatus = (typeof BLOG_STATUSES)[number];
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];
export type SubscriberStatus = (typeof SUBSCRIBER_STATUSES)[number];

const optionalTrimmed = z
  .string()
  .trim()
  .max(2000)
  .optional()
  .transform((v) => (v === "" ? undefined : v));

const optionalUrlOrPath = z
  .string()
  .trim()
  .max(1000)
  .optional()
  .transform((v) => (v === "" ? undefined : v))
  .refine(
    (v) => v === undefined || v.startsWith("/") || /^https?:\/\//.test(v),
    "Must be an absolute URL or a path starting with /"
  );

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password").max(200),
});

export const slugSchema = z
  .string()
  .trim()
  .min(1, "Slug is required")
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only");

export const blogPostSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(200),
  slug: slugSchema,
  excerpt: z.string().trim().min(10, "Excerpt must be at least 10 characters").max(500),
  content: z.string().min(1, "Content is required").max(200_000),
  featuredImage: optionalUrlOrPath,
  featuredImageAlt: optionalTrimmed,
  categoryId: optionalTrimmed,
  tags: z.array(z.string().trim().min(1).max(50)).max(20).default([]),
  status: z.enum(BLOG_STATUSES),
  scheduledAt: optionalTrimmed,
  readTime: optionalTrimmed,
  seoTitle: optionalTrimmed,
  seoDescription: optionalTrimmed,
  canonicalUrl: optionalUrlOrPath,
  ogImage: optionalUrlOrPath,
  isFeatured: z.boolean().default(false),
  authorName: optionalTrimmed,
  authorRole: optionalTrimmed,
});
export type BlogPostInput = z.infer<typeof blogPostSchema>;

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60),
  slug: slugSchema,
  description: optionalTrimmed,
});
export type CategoryInput = z.infer<typeof categorySchema>;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(120),
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  phone: optionalTrimmed,
  company: optionalTrimmed,
  subject: optionalTrimmed,
  message: z.string().trim().min(5, "Enter a message").max(5000),
  sourcePage: optionalTrimmed,
});

export const subscribeSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  source: optionalTrimmed,
});

export const certificateSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(150),
  issuer: optionalTrimmed,
  description: optionalTrimmed,
  benefits: optionalTrimmed,
  industries: optionalTrimmed,
  image: optionalUrlOrPath,
  certificateUrl: optionalUrlOrPath,
  issueDate: optionalTrimmed,
  displayOrder: z.coerce.number().int().min(0).max(9999).default(0),
  isActive: z.boolean().default(true),
});
export type CertificateInput = z.infer<typeof certificateSchema>;

export const serviceSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(150),
  slug: slugSchema,
  shortDescription: optionalTrimmed,
  content: z
    .string()
    .max(100_000)
    .optional()
    .transform((v) => (v === "" ? undefined : v)),
  icon: optionalTrimmed,
  image: optionalUrlOrPath,
  seoTitle: optionalTrimmed,
  seoDescription: optionalTrimmed,
  displayOrder: z.coerce.number().int().min(0).max(9999).default(0),
  isActive: z.boolean().default(true),
});
export type ServiceInput = z.infer<typeof serviceSchema>;

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(120),
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
});

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password").max(200),
    newPassword: z
      .string()
      .min(10, "New password must be at least 10 characters")
      .max(200),
    confirmPassword: z.string().min(1, "Confirm the new password").max(200),
  })
  .refine((v) => v.newPassword === v.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const settingsSchema = z.object({
  siteName: z.string().trim().min(1, "Site name is required").max(120),
  contactEmail: z.string().trim().toLowerCase().email("Enter a valid email address"),
  contactPhone: z
    .string()
    .trim()
    .min(5, "Enter a valid phone number")
    .max(30)
    .regex(/^[+0-9\s()-]+$/, "Enter a valid phone number"),
  address: z.string().trim().min(5, "Enter the address").max(500),
  socialInstagram: optionalUrlOrPath,
  socialFacebook: optionalUrlOrPath,
  socialLinkedin: optionalUrlOrPath,
  socialWhatsapp: optionalUrlOrPath,
  seoDefaultTitle: z.string().trim().min(1, "Required").max(200),
  seoDefaultDescription: z.string().trim().min(1, "Required").max(400),
  seoDefaultOgImage: optionalUrlOrPath,
  headerCtaLabel: z.string().trim().min(1, "Required").max(60),
  headerCtaUrl: z
    .string()
    .trim()
    .min(1, "Required")
    .max(1000)
    .refine(
      (v) => v.startsWith("/") || /^https?:\/\//.test(v),
      "Must be an absolute URL or a path starting with /"
    ),
  footerCopyright: z.string().trim().min(1, "Required").max(200),
});
export type SettingsInput = z.infer<typeof settingsSchema>;

export const contentBlocksSchema = z.object({
  heroHeading: z.string().trim().min(1, "Required").max(200),
  heroSubheading: z.string().trim().min(1, "Required").max(400),
  heroCtaLabel: z.string().trim().min(1, "Required").max(60),
  heroCtaUrl: z
    .string()
    .trim()
    .min(1, "Required")
    .max(1000)
    .refine(
      (v) => v.startsWith("/") || /^https?:\/\//.test(v),
      "Must be an absolute URL or a path starting with /"
    ),
  certificateSectionHeading: z.string().trim().min(1, "Required").max(200),
  trustStats: z
    .array(
      z.object({
        label: z.string().trim().min(1, "Label required").max(80),
        value: z.string().trim().min(1, "Value required").max(40),
      })
    )
    .min(1)
    .max(8),
});
export type ContentBlocksInput = z.infer<typeof contentBlocksSchema>;

/** Standard result type returned by admin form server actions. */
export interface ActionResult {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string>;
  redirectTo?: string;
}

export function zodFieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_form";
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}
