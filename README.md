# Wazeema Amir | Portfolio

Personal portfolio for **Wazeema Amir**, Graphic Designer & Full-Stack Web Developer based in Karachi, Pakistan. It showcases graphic design work and web development projects, and includes a working contact form that stores messages in a database.

**Live site:**(https://my-portfolio-sigma-steel-75.vercel.app/)

---

## Features

- Dark charcoal and navy theme with champagne gold accents
- Responsive layout for desktop and mobile
- Animated section reveals (Framer Motion)
- Sticky header with a mobile menu
- Skills section with proficiency bars
- Project showcase for web development and graphic design work
- Resume preview modal and resume download
- Contact form that saves messages to a database through a Next.js API route
- Floating WhatsApp contact button
- SEO metadata and Open Graph tags

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Database:** Prisma ORM
- **Validation:** Zod
- **Fonts:** Playfair Display and Inter (via `next/font`)
- **Hosting:** Vercel

## Project Structure

```
.
├── prisma/                  # Prisma schema
├── public/
│   ├── profile.jpg          # Profile photo
│   ├── resume.jpeg          # Resume image
│   └── projects/            # Project and design mockup images
├── src/
│   ├── app/
│   │   ├── api/contact/     # Contact form API route
│   │   ├── globals.css      # Theme tokens and background system
│   │   ├── layout.tsx       # Root layout and metadata
│   │   └── page.tsx         # Home page
│   ├── components/
│   │   ├── layouts/         # Header, footer, WhatsApp button
│   │   └── section/         # Hero, skills, projects, contact, and other sections
│   ├── data/
│   │   ├── profile.ts       # Personal details and links
│   │   ├── projects.ts      # Project list
│   │   └── skills.ts        # Skills list
│   └── lib/
│       ├── prisma.ts        # Prisma client
│       └── validations.ts   # Zod schemas
├── .env.local               # Environment variables (not committed)
├── next.config.ts
├── package.json
└── postcss.config.mjs
```

## Getting Started

### Prerequisites

- Node.js 18.18 or newer
- npm
- A PostgreSQL database (local or hosted, for example Neon or Supabase)

### 1. Clone the repository

```bash
git clone https://github.com/WazeemaAamir/<repository-name>.git
cd <repository-name>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the project root:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_WHATSAPP="923702440409"
```

### 4. Set up the database

```bash
npx prisma migrate dev
npx prisma generate
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

- **Personal details:** edit `src/data/profile.ts` (name, email, WhatsApp, social links).
- **Projects:** edit `src/data/projects.ts`. Add images to `public/projects/` and set the `image` field. Use `imageFit: "contain"` for sheets that contain several designs.
- **Skills:** edit `src/data/skills.ts`.
- **Theme colors:** edit the `@theme` block in `src/app/globals.css`.
- **Profile photo and resume:** replace `public/profile.jpg` and `public/resume.jpeg`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |

## Deployment

The site is deployed on Vercel.

1. Push the repository to GitHub.
2. Import the repository in the Vercel dashboard.
3. Add the environment variables from `.env.local` in **Project Settings → Environment Variables**.
4. Deploy. Every push to `main` triggers a new deployment.

## Contact

- **Email:** wazeemaamir145@gmail.com
- **WhatsApp:** +92 370 2440409
- **LinkedIn:** https://linkedin.com/in/wazeema-amir-5335bb2ba
- **GitHub:** https://github.com/WazeemaAamir
- **Fiverr:** https://www.fiverr.com/wazeema_amir

## License

All rights reserved. The design, content, and project work in this repository belong to Wazeema Amir. Contact the author before reusing any part of it.
