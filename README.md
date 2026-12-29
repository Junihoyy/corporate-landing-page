# Multikon Erindotama Company Profile

A multi-page company profile website for **CV. Multikon Erindotama**, a supplier of kitchen equipment, custom stainless steel furniture, installation, and maintenance services in Jakarta.

The site is built with Next.js and designed to feel like a professional corporate website: calm layout, clear content, restrained motion, and accessibility built in.

![Multikon Erindotama Hero Section](public/images/hero_section.png)

> **Note:** The product catalog, four of the six projects, the blog posts, and the social links use **sample data**. Replace them with real content before publishing (see [Content guide](#content-guide)).

## Pages

| Route       | Purpose                                                                                       |
| ----------- | --------------------------------------------------------------------------------------------- |
| `/`         | Home: introduction, services, products, projects, blog, FAQ, newsletter, and contact          |
| `/about`    | Company overview, what defines us, process, team, and video                                   |
| `/services` | Eight services with side navigation that follows the reader, plus the industries we serve     |
| `/projects` | Project gallery with category filters                                                         |
| `/shop`     | Product catalog with search, filters, sorting, size options, and a quote list                 |
| `/contact`  | Contact channels, message form, opening hours with live status, and an embedded map           |

## Highlights

- **Quote list instead of a cart.** Visitors choose sizes, add items, adjust quantities, and send the list to the team through WhatsApp or email. No checkout is needed for this kind of B2B equipment.
- **Shop catalog.** Search, category and price filters with counts, applied-filter chips, sorting, grouped size variants, and a product detail dialog.
- **Working contact forms.** Client and server validation with Zod, a honeypot field against bots, and email delivery through Resend.
- **Live opening status.** An "Open now" or "Closed now" badge calculated in Jakarta time (WIB).
- **SEO ready.** Per-page metadata, sitemap, robots, generated share image and icon, and LocalBusiness structured data.
- **Accessible by default.** Keyboard-friendly accordion and dialogs, visible focus states, labelled forms with error messages, a skip link, and support for `prefers-reduced-motion`.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) and React
- TypeScript
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Motion](https://motion.dev/) for animation (`motion/react`)
- [Lucide](https://lucide.dev/) icons
- [Zod](https://zod.dev/) for validation
- [Resend](https://resend.com/) for transactional email
- Poppins, Inter, and Montserrat fonts

## Getting started

### Requirements

- Node.js 20.9 or later
- npm (or another package manager)

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Create a `.env.local` file in the project root:

```bash
# Public address of the site, used for the sitemap, robots file, and metadata
NEXT_PUBLIC_SITE_URL=https://www.example.com

# Email delivery (contact form and newsletter form)
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=recipient@example.com

# Optional. Required to send to addresses other than your own Resend account email
MAIL_FROM="Website <no-reply@your-domain.com>"
```

| Variable               | Required | Description                                                                                  |
| ---------------------- | -------- | -------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Yes      | Full site address without a trailing slash. Without it, the sitemap uses `localhost`.        |
| `RESEND_API_KEY`       | Yes      | API key from your Resend account.                                                            |
| `CONTACT_TO_EMAIL`     | Yes      | Inbox that receives form messages.                                                           |
| `MAIL_FROM`            | No       | Sender address. Defaults to `onboarding@resend.dev`, which only delivers to your own email.  |

Without the email variables, the forms still validate but the API responds with a friendly error asking visitors to call instead.

### Scripts

| Command         | Description                      |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the development server     |
| `npm run build` | Create a production build        |
| `npm run start` | Run the production build         |
| `npm run lint`  | Run ESLint                       |

## Project structure

```text
src/
  app/
    page.tsx                 Home
    about/page.tsx
    services/page.tsx
    projects/page.tsx
    shop/page.tsx
    contact/page.tsx
    api/contact/route.ts     Contact form endpoint (Resend)
    api/newsletter/route.ts  Newsletter and callback endpoint (Resend)
    sitemap.ts               Generated sitemap
    robots.ts                Robots rules
    not-found.tsx            404 page
    icon.tsx                 Generated tab icon
    opengraph-image.tsx      Generated share image
  components/
    home/                    Home page sections
    about/                   About page sections
    services/                Services page sections and data
    projects/                Projects page sections
    shop/                    Catalog, cards, dialogs, and product data
    contact/                 Contact page sections and the shared form
    shared/                  FAQ and newsletter, used on several pages
    layout/                  Top bar, navbar, footer, and skip link
    seo/                     Structured data
    ui/                      Reusable UI such as ArrowLink
  data/
    company.ts               Single source of truth for contact details and hours
  lib/
    validations.ts           Zod schemas shared by forms and API routes
public/
  images/                    Photos and icons (home, about, services, shop)
  videos/                    Optional company video
```

Each section is one file, so a page is assembled from a short list of imports in its `page.tsx`.

## Content guide

| What to change                          | Where                                                    |
| --------------------------------------- | -------------------------------------------------------- |
| Address, phones, email, WhatsApp, hours | `src/data/company.ts`                                    |
| Products, sizes, and prices             | `src/components/shop/shopData.ts`                        |
| Product images                          | `src/components/shop/ProductImage.tsx`                   |
| Services and their details              | `src/components/services/servicesData.ts`                |
| Projects                                | `PROJECTS` in `ProjectGallerySection.tsx`                |
| Blog posts                              | `POSTS` in `NewsBlogs.tsx`                               |
| Team members                            | `TEAM_MEMBERS` in `TeamSection.tsx`                      |
| Company video                           | `VIDEO_SRC` in `WatchVideoSection.tsx`                   |
| Social links                            | `TopBar.tsx`, `Footer.tsx`, and `ContactSection.tsx`     |
| Page titles and descriptions            | `metadata` in each `page.tsx`                            |

Tips:

- Give every service, product, and project its **own photo**. The current catalog reuses a few images.
- Service ids (`installation`, `procurement`, and so on) are used as anchors such as `/services#installation`. Keep links in other pages in sync if you rename them.
- To show people instead of departments in the team section, change `name` and `role` in `TeamSection.tsx`.

## Design notes

**Colors**

| Use                  | Value     |
| -------------------- | --------- |
| Brand blue           | `#4f7390` |
| Dark blue (text)     | `#09203f` |
| Accent orange        | `#f4a261` |
| Orange for text      | `#b45a1b` |
| Light gray surface   | `#f5f5f5` |

The brand blue is slightly darker than the original design color so small blue text stays readable on light gray. Orange is used for accents and buttons; text in orange uses a darker tone for contrast.

**Motion.** Each section reveals once as it enters the screen. Hover effects are limited to elements that react to input. All motion respects `prefers-reduced-motion`.

**Accessibility.** Interactive controls are real buttons and links, dialogs use the native `<dialog>` element, form errors are announced, and focus states are visible.

## API routes

| Route                 | Method | Body                                                            | Result                                       |
| --------------------- | ------ | --------------------------------------------------------------- | -------------------------------------------- |
| `/api/contact`        | POST   | `firstName`, `lastName`, `email`, `phone`, `subject`, `message` | Sends the message to `CONTACT_TO_EMAIL`      |
| `/api/newsletter`     | POST   | `email`, `source` (`newsletter` or `footer`)                    | Sends a notification email to the team       |

Both routes validate input on the server. The newsletter route notifies the team of the address but does not manage a mailing list. Connect it to a service such as Resend Audiences or Mailchimp when real campaigns are needed.

## Deployment

The project deploys to [Vercel](https://vercel.com/) without extra configuration.

1. Push the repository to GitHub.
2. Import it in Vercel.
3. Add the environment variables listed above.
4. Deploy, then add your custom domain and update `NEXT_PUBLIC_SITE_URL`.

## Before going live

- [ ] Replace all sample data (products, projects, blog posts, social links)
- [ ] Confirm phone numbers, email, address, and WhatsApp number in `company.ts`
- [ ] Add real photos, a team section with real people, and the company video if available
- [ ] Review warranty, delivery, and service claims against company policy
- [ ] Review or customize the generated icon (`src/app/icon.tsx`) and Open Graph image (`src/app/opengraph-image.tsx`)
- [ ] Verify the Resend domain and set `MAIL_FROM`
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain
- [ ] Test every page on a phone and run Lighthouse

## Known limitations

- The quote list lives in the page and resets when the visitor navigates away.
- The shop has no checkout or payment by design.
- Product data is stored in code. Move it to a CMS or database if it changes often.
- The newsletter endpoint sends an email notification only.

## Author

Designed and developed by **Farhan Hariri**.
