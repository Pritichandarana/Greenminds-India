# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Greenminds India  
**Generated:** 2026-07-23  
**Category:** Sustainable Energy / Climate Tech  
**Application Type:** Public Website + Secure Admin Panel

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#064E3B` | `--color-primary` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary | `#047857` | `--color-secondary` |
| Accent/CTA | `#D97706` | `--color-accent` |
| Background | `#F2F8F5` | `--color-background` |
| Foreground | `#061D15` | `--color-foreground` |
| Muted | `#E2ECE7` | `--color-muted` |
| Border | `#C2DFD4` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| Warning | `#B45309` | `--color-warning` |
| Success | `#15803D` | `--color-success` |
| Info | `#0369A1` | `--color-info` |
| Ring | `#047857` | `--color-ring` |

**Color Notes:** Organic biophilic forest green and soft orange accents on a crisp white or light mint background.

### Typography

- **Heading Font:** Outfit
- **Body Font:** Inter
- **Mood:** Clean, organic, professional, trustworthy, sustainability-focused, elegant
- **Google Fonts:** Outfit + Inter

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@600;700;800&display=swap');
```

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Public Website Components

### Buttons

```css
.btn-primary {
  background: var(--color-accent);
  color: white;
  padding: 12px 24px;
  border-radius: 9999px;
  font-weight: 600;
  transition: transform 160ms ease-out, background-color 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  background: #c26a05;
}

.btn-primary:active {
  transform: scale(0.97);
}

.btn-secondary {
  background: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
  padding: 10px 24px;
  border-radius: 9999px;
  font-weight: 600;
  transition: transform 160ms ease-out, background-color 200ms ease, color 200ms ease;
  cursor: pointer;
}

.btn-secondary:hover {
  background: var(--color-primary);
  color: white;
}

.btn-secondary:active {
  transform: scale(0.97);
}
```

### Cards

```css
.card {
  background: #FFFFFF;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(6, 78, 59, 0.04);
  transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 200ms cubic-bezier(0.23, 1, 0.32, 1);
}

.card:hover {
  box-shadow: 0 10px 30px rgba(6, 78, 59, 0.08);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  font-size: 16px;
  transition: border-color 200ms ease, box-shadow 200ms ease;
  background: #FFFFFF;
  color: var(--color-foreground);
}

.input:focus {
  border-color: var(--color-primary);
  outline: none;
  box-shadow: 0 0 0 3px rgba(6, 78, 59, 0.15);
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

# Admin Panel System

## Admin Purpose

Create a secure internal admin panel that allows authorized Greenminds India staff to manage website content without editing source code.

The admin panel must support:

- Blog creation, editing, publishing, unpublishing, scheduling, and deletion
- Blog categories and tags
- Featured images and media uploads
- SEO metadata for each blog
- Author management
- Contact enquiry management
- Newsletter subscriber management
- Certificate or achievement management
- Services and selected homepage content management
- Site settings management
- Admin profile and password management
- Audit logs for important content changes

---

## Recommended Technical Architecture

Use the existing project stack where possible.

### Preferred Stack

- **Framework:** Next.js with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** Auth.js or a secure existing authentication system
- **Password Hashing:** bcrypt or argon2
- **Validation:** Zod
- **Forms:** React Hook Form
- **Editor:** TipTap or another lightweight rich text editor
- **File Storage:** Cloudinary, AWS S3, Supabase Storage, or existing project storage
- **Icons:** Lucide React
- **Notifications:** Accessible toast system
- **Tables:** Responsive data tables with pagination, search, and filters

Do not replace the project's current stack unless required. First inspect the existing codebase and reuse existing packages, conventions, environment variables, utilities, and components.

---

## Admin Routes

Use a dedicated route group or namespace:

```text
/admin/login
/admin
/admin/blogs
/admin/blogs/new
/admin/blogs/[id]/edit
/admin/categories
/admin/media
/admin/enquiries
/admin/subscribers
/admin/certificates
/admin/services
/admin/content
/admin/settings
/admin/profile
/admin/audit-logs
```

All `/admin/*` routes except `/admin/login` must be protected.

Unauthenticated users must be redirected to `/admin/login`.

Authenticated admin users visiting `/admin/login` must be redirected to `/admin`.

---

## Admin Roles and Permissions

Start with one role:

### Super Admin

The Super Admin can:

- Access all admin routes
- Create, update, publish, unpublish, schedule, and delete blogs
- Manage categories, tags, media, services, certificates, and website content
- View and manage enquiries and subscribers
- Manage site settings
- Change their own profile and password
- Create additional admin users later if the user-management module is enabled
- View audit logs

Design the database and authorization layer so additional roles can be added later, such as Editor or Content Manager.

Never rely only on hiding UI controls. Enforce permissions on the server for every protected action.

---

## Initial Admin Account

Create one initial Super Admin account through a secure seed script or environment variables.

Required environment variables:

```env
ADMIN_NAME=
ADMIN_EMAIL=
ADMIN_PASSWORD=
AUTH_SECRET=
DATABASE_URL=
```

Rules:

- Never hardcode credentials in the repository
- Never expose password values to the client
- Hash the password before storing it
- The seed must be safe to run multiple times
- Do not create duplicate users
- Require the admin to change the initial password after first login when practical
- Document how to run the seed script

Example command:

```bash
npm run seed:admin
```

---

## Admin Layout

### Desktop Layout

- Fixed or sticky left sidebar
- Top header with page title, search where useful, admin profile, and logout
- Main content area with a maximum readable width
- Breadcrumbs for nested pages
- Clear page-level primary action in the top-right
- Sidebar collapse option on tablet sizes

### Mobile Layout

- Sidebar becomes a slide-over drawer
- Header remains compact
- Tables become horizontally scrollable only inside their container
- Critical row actions use an accessible menu
- Forms use a single-column layout
- Bottom action bar may be used for Save and Publish actions

### Admin Navigation

- Dashboard
- Blogs
- Categories
- Media
- Enquiries
- Subscribers
- Certificates
- Services
- Page Content
- Settings
- Audit Logs
- Profile
- Logout

Use Lucide icons only. Do not use emojis.

---

## Admin Visual Style

The admin panel must match the Greenminds India identity while remaining practical and data-focused.

### Admin Colors

- Sidebar background: `#064E3B`
- Sidebar text: `#FFFFFF`
- Active navigation background: `rgba(255,255,255,0.12)`
- Admin page background: `#F2F8F5`
- Surface: `#FFFFFF`
- Primary action: `#D97706`
- Secondary action: `#047857`
- Destructive action: `#DC2626`
- Table header background: `#E2ECE7`
- Muted text: `#52665E`

### Admin Component Rules

- Cards use `12px–16px` radius
- Inputs use `10px–12px` radius
- Data tables prioritize readability over decorative styling
- Avoid oversized headings inside admin pages
- Keep shadows subtle
- Use badges for status
- Use confirmation dialogs before destructive actions
- Use skeleton loaders for content-heavy pages
- Use empty states with a clear next action
- Use inline field errors
- Preserve form values when validation fails

---

## Admin Dashboard

The dashboard should include:

- Total blogs
- Published blogs
- Draft blogs
- Scheduled blogs
- Unread enquiries
- Newsletter subscribers
- Recent blog activity
- Recent enquiries
- Quick actions: New Blog, Add Certificate, View Enquiries

Use real database values. Do not insert fake analytics.

---

## Blog Management

### Blog Fields

Each blog must support:

```text
id
title
slug
excerpt
content
featuredImage
featuredImageAlt
authorId
categoryId
tags
status
publishedAt
scheduledAt
seoTitle
seoDescription
canonicalUrl
ogImage
isFeatured
createdAt
updatedAt
```

### Blog Statuses

```text
DRAFT
PUBLISHED
SCHEDULED
ARCHIVED
```

### Blog Editor Requirements

- Title
- Auto-generated slug with manual override
- Excerpt
- Rich text content editor
- Featured image upload
- Featured image alt text
- Category
- Tags
- Author
- Draft, Publish, Schedule, Archive controls
- Preview
- SEO title with character guidance
- Meta description with character guidance
- Canonical URL
- Open Graph image
- Featured post toggle
- Unsaved changes warning
- Autosave draft where practical

### Blog Listing Requirements

- Search by title
- Filter by status
- Filter by category
- Filter by author
- Sort by updated date or published date
- Pagination
- Bulk publish, unpublish, archive, or delete where safe
- Row actions: Edit, Preview, Duplicate, Publish or Unpublish, Delete
- Status badges
- Published and updated dates

### Public Blog Integration

- Public blog listing must read from the database
- Only `PUBLISHED` blogs with a valid `publishedAt` date should appear publicly
- Scheduled blogs must not appear before their scheduled time
- Blog detail pages must use the blog slug
- Add metadata through Next.js metadata APIs
- Include canonical URL, Open Graph metadata, and structured data where appropriate
- Revalidate public blog pages after publish, update, unpublish, or delete

---

## Categories and Tags

### Category Fields

```text
id
name
slug
description
createdAt
updatedAt
```

Rules:

- Category names and slugs must be unique
- Prevent deleting categories that are in use unless posts are reassigned
- Support category-based public blog filtering

### Tag Rules

- Tags may be stored through a relational model or normalized tag table
- Prevent duplicate tags with different capitalization
- Provide tag autocomplete in the blog editor

---

## Media Library

The media library must support:

- Image upload
- Image preview
- File name
- Alt text
- File size
- Dimensions
- Upload date
- Search
- Copy public URL
- Delete unused media
- Protection against deleting files currently used by published content

Validation:

- Accept only approved image formats
- Reject oversized files with a clear error
- Sanitize file names
- Generate optimized image sizes where supported
- Require meaningful alt text when used in public content

---

## Enquiry Management

Store contact form submissions in the database.

### Enquiry Fields

```text
id
name
email
phone
company
subject
message
sourcePage
status
notes
createdAt
updatedAt
```

### Enquiry Statuses

```text
NEW
IN_PROGRESS
RESOLVED
SPAM
```

Admin capabilities:

- Search enquiries
- Filter by status and date
- View complete submission
- Add internal notes
- Change status
- Mark as spam
- Delete with confirmation
- Export selected records to CSV where practical

Do not expose internal notes publicly.

---

## Newsletter Subscribers

Subscriber fields:

```text
id
email
status
source
subscribedAt
unsubscribedAt
```

Statuses:

```text
SUBSCRIBED
UNSUBSCRIBED
BOUNCED
```

Requirements:

- Unique email addresses
- Search and filter
- Manual unsubscribe
- CSV export
- Respect existing email marketing integration if present
- Do not automatically send campaigns from the admin panel unless separately implemented

---

## Certificates and Achievements

Allow admins to manage certificate or achievement items displayed on the public website.

Fields:

```text
id
title
issuer
description
image
certificateUrl
issueDate
displayOrder
isActive
createdAt
updatedAt
```

Requirements:

- Create, edit, reorder, activate, deactivate, and delete
- Image preview
- Public certificate page must use active records only
- Use drag-and-drop ordering only if it remains accessible; otherwise provide numeric ordering

---

## Services and Page Content

Where current website sections are hardcoded, migrate only the requested editable content to database-backed records.

Support:

- Service title
- Slug
- Short description
- Full content
- Icon or image
- SEO fields
- Display order
- Active or inactive status

For homepage content, use controlled content blocks rather than giving the admin unrestricted layout control.

Suggested editable blocks:

- Hero heading and subheading
- CTA labels and links
- Trust statistics
- Featured services
- Featured blogs
- Certificate section heading
- Contact details
- Social links

Do not convert the full design into a page builder.

---

## Site Settings

Store global settings in a single controlled settings model or key-value table.

Suggested settings:

- Site name
- Contact email
- Contact phone
- Address
- Social links
- Default SEO title
- Default SEO description
- Default Open Graph image
- Header CTA label and URL
- Footer copyright text

Validate URLs, emails, and phone fields.

---

## Authentication and Security

Mandatory requirements:

- Secure server-side sessions
- Password hashing using bcrypt or argon2
- CSRF protection where applicable
- HttpOnly secure cookies in production
- SameSite cookie policy
- Rate limiting on login
- Generic login errors
- Account lockout or temporary cooldown after repeated failed attempts
- Server-side route protection
- Server-side authorization for every mutation
- Zod validation for all form and API inputs
- File upload validation
- Output escaping and rich-text sanitization
- Protection against SQL injection through ORM parameterization
- No secrets in client-side bundles
- No credentials committed to Git
- Environment variable documentation in `.env.example`
- Audit logging for login, publish, delete, settings, and password changes

Do not store authentication state only in localStorage.

---

## Database Guidelines

Use clear relational models.

Recommended models:

```text
AdminUser
BlogPost
BlogCategory
BlogTag
BlogPostTag
MediaAsset
Enquiry
Subscriber
Certificate
Service
SiteSetting
AuditLog
```

Database changes must use migrations.

Provide:

- Prisma schema or equivalent
- Initial migration
- Seed script for the first admin
- Development setup instructions
- Production migration command
- Safe handling for existing data

Do not wipe or reset an existing production database.

---

## Server Actions and API Rules

- Prefer server actions or route handlers consistent with the existing architecture
- Validate every request on the server
- Return structured errors
- Do not trust client-supplied admin IDs or roles
- Verify resource existence before update or delete
- Protect against duplicate slugs and emails
- Use transactions for multi-step database changes
- Log important mutations
- Keep business logic outside visual components

---

## Form Behaviour

Every admin form must include:

- Clear labels
- Required-field indicators
- Inline validation
- Disabled submit state during submission
- Loading feedback
- Success and error toast
- Protection against duplicate submissions
- Unsaved changes warning
- Keyboard-friendly controls
- Accessible focus order
- Confirmation before leaving with unsaved changes where practical

---

## Data Tables

All admin data tables must include where relevant:

- Search
- Filters
- Pagination
- Sort controls
- Empty states
- Loading states
- Error states
- Row actions
- Bulk selection only where actions are safe
- Responsive overflow inside the table container
- Accessible table headings and action labels

---

## Status Badges

Use consistent labels and colors:

| Status | Style |
|--------|-------|
| Published / Active / Resolved | Green |
| Draft / New | Neutral or blue |
| Scheduled / In Progress | Amber |
| Archived / Unsubscribed | Gray |
| Error / Spam / Destructive | Red |

Never use color alone to communicate status. Include readable text.

---

## Accessibility

Admin and public UI must meet the following:

- WCAG AA color contrast
- Visible keyboard focus
- Semantic labels
- Proper heading hierarchy
- Form errors connected through `aria-describedby`
- Dialog focus trapping
- Escape key closes dismissible dialogs
- Icon-only buttons have accessible labels
- Reduced-motion support
- Rich text editor usable by keyboard
- Tables have accessible headers

---

## Responsive Breakpoints

Test all public and admin views at:

- `375px`
- `768px`
- `1024px`
- `1440px`

Admin-specific checks:

- Sidebar drawer works on mobile
- Forms do not overflow
- Editor toolbar wraps correctly
- Tables scroll only within their container
- Dialogs fit small screens
- Sticky controls do not cover content

---

## Style Guidelines

**Style:** Organic Biophilic

**Keywords:** Nature, organic shapes, green, sustainable, rounded, flowing, wellness, earthy, natural textures

**Best For:** Wellness apps, sustainability brands, eco products, health apps, meditation, organic food brands

**Key Effects:** Rounded corners from 16px to 24px, organic curves, natural shadows, flowing SVG shapes

### Public Page Pattern

**Pattern Name:** Data + Trust

- **CTA Placement:** Above fold
- **Section Order:** Hero > Features > CTA

### Admin Page Pattern

**Pattern Name:** Clear Data + Fast Action

- Page title and primary action at top
- Summary or filters below
- Main table, cards, or form next
- Destructive actions separated from primary actions
- No decorative animation that slows admin work

---

## Anti-Patterns

- ❌ Greenwashing
- ❌ Unsupported sustainability claims
- ❌ Fake statistics or placeholder analytics in production
- ❌ Emojis as icons
- ❌ Missing `cursor:pointer` on clickable elements
- ❌ Layout-shifting hover effects
- ❌ Low contrast text
- ❌ Instant state changes without transitions
- ❌ Invisible focus states
- ❌ Client-only protection for admin routes
- ❌ Hardcoded admin credentials
- ❌ Plain-text passwords
- ❌ Storing auth tokens only in localStorage
- ❌ Unvalidated file uploads
- ❌ Publishing unsanitized rich text
- ❌ Deleting content without confirmation
- ❌ Full page-builder complexity
- ❌ Fake dashboard data
- ❌ Breaking existing public UI while adding admin features

---

## Implementation Rules

Before changing code:

1. Inspect the existing folder structure, package manager, routing, authentication, database, forms, components, and environment variables.
2. Reuse existing systems when secure and suitable.
3. Create a short implementation plan.
4. Implement in small, verifiable stages.
5. Do not redesign the current public website unless required for database integration.
6. Do not remove or rewrite working functionality without a clear reason.
7. Keep TypeScript strict and avoid `any`.
8. Run lint, type checking, and production build.
9. Fix all errors introduced by the implementation.
10. Document setup, migration, seed, and login instructions.

---

## Required Deliverables

The completed admin-panel implementation must include:

- Secure admin authentication
- One seeded Super Admin
- Protected admin layout
- Dashboard using real data
- Complete blog CRUD
- Categories and tags
- Media upload integration
- Public blog integration
- Enquiry management
- Subscriber management
- Certificate management
- Service or selected page-content management
- Site settings
- Validation and error handling
- Audit logs for critical actions
- Responsive design
- Accessibility checks
- Database migrations
- `.env.example`
- Seed instructions
- README setup section
- Successful lint, type-check, and production build

---

## Pre-Delivery Checklist

### Public Website

- [ ] No emojis used as icons
- [ ] All icons from one consistent icon set
- [ ] `cursor-pointer` on clickable elements
- [ ] Smooth transitions between 150ms and 300ms
- [ ] Text contrast is at least 4.5:1
- [ ] Focus states are visible
- [ ] `prefers-reduced-motion` is respected
- [ ] Responsive at 375px, 768px, 1024px, and 1440px
- [ ] No content hidden behind fixed navigation
- [ ] No horizontal scroll on mobile

### Admin Panel

- [ ] `/admin` routes are protected on the server
- [ ] `/admin/login` works
- [ ] Initial Super Admin is created securely
- [ ] Password is hashed
- [ ] No credentials are hardcoded
- [ ] Blog create, read, update, publish, schedule, archive, and delete work
- [ ] Public blog pages display only valid published posts
- [ ] Categories and tags work
- [ ] Media upload validation works
- [ ] Enquiry statuses and notes work
- [ ] Subscriber records can be filtered and exported
- [ ] Certificates can be managed and reordered
- [ ] Site settings persist
- [ ] All admin mutations validate server-side
- [ ] Delete actions require confirmation
- [ ] Audit logs record critical changes
- [ ] Empty, loading, success, and error states exist
- [ ] Admin UI is responsive
- [ ] Keyboard navigation works
- [ ] Lint passes
- [ ] Type check passes
- [ ] Production build passes