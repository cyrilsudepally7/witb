# Women in Tech & Business (WITB) at UT Dallas

A modern, production-ready website for the Women in Tech & Business student organization at The University of Texas at Dallas.

## Features

- **Modern Design**: Clean, minimal aesthetic with premium motion and glassmorphism effects
- **Smooth Animations**: Framer Motion powered transitions, scroll reveals, and micro-interactions
- **Responsive**: Fully responsive design that works beautifully on all devices
- **Accessible**: Semantic HTML, keyboard navigation, focus states, and ARIA labels
- **SEO Optimized**: Meta tags, Open Graph, and structured data
- **Type Safe**: Built with TypeScript for better developer experience
- **Performance**: Optimized images, fonts, and code splitting

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Outfit + Playfair Display)

## Pages

- `/` - Home page with hero, features, events preview, and sponsors
- `/about` - Mission, values, and why WITB
- `/board` - Leadership team member cards
- `/events` - Upcoming and past events with filtering and modal details
- `/contact` - Contact form with validation and additional contact info

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/witb-website.git
   cd witb-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── api/               # API routes
│   │   └── contact/       # Contact form handler
│   ├── board/             # Board members page
│   ├── contact/           # Contact page
│   ├── events/            # Events page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── BoardMemberCard.tsx
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── ContactForm.tsx
│   ├── EventModal.tsx
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   └── Section.tsx
├── data/                  # Static data
│   ├── board.ts          # Board member data
│   └── events.ts         # Events data
└── lib/                   # Utilities
    └── animations.ts     # Framer Motion variants
```

## Customization

### Colors

The color palette is defined in `tailwind.config.ts`. The primary colors are:
- **Mint**: Primary brand color (pulled from the logo)
- **Sage**: Secondary accent
- **Cream**: Background tones

### Data

Update the following files to customize content:
- `src/data/events.ts` - Event listings
- `src/data/board.ts` - Board member information

### Images

Replace placeholder images in the `public/` directory:
- `logo.png` - WITB logo
- `board/` - Board member headshots
- `og-image.png` - Open Graph image for social sharing

## Deployment

### Vercel (Recommended)

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Go to [Vercel](https://vercel.com) and sign in

3. Click "New Project" and import your repository

4. Vercel will automatically detect Next.js and configure the build settings

5. Click "Deploy"

Your site will be live at `your-project.vercel.app`

### Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. The output will be in the `.next` folder

3. Start the production server:
   ```bash
   npm run start
   ```

## Environment Variables

No environment variables are required for basic functionality. If you add external services (email, analytics, etc.), create a `.env.local` file:

```env
# Example (not required)
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

## License

This project is created for the Women in Tech & Business student organization at UT Dallas.

## Contact

For questions or support, reach out to:
- Email: witb@utdallas.edu
- Instagram: @witb_utd
- LinkedIn: WITB at UTD

---

Built with care for the WITB community at UT Dallas.
