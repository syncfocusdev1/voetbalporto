# Kevin van Beek - Football Portfolio

A modern, animated portfolio website showcasing the football career of Kevin van Beek, Left Winger/Striker at VV Sparta Nijkerk.

## Features

- **Hero Section** - Eye-catching landing with player introduction and key attributes
- **Player Profile** - Detailed information about position, age, playing style, and strengths
- **Performance Stats** - Season statistics including matches, goals, assists, and key chances
- **Club Section** - Current club information with animated card design
- **Match Highlights** - Timeline of key moments from recent matches
- **Highlights Grid** - Categorized video highlights (goals, assists, dribbles)
- **Career Timeline** - Journey from youth development to current position
- **Contact Section** - Get in touch form with contact information
- **Responsive Navigation** - Fixed navigation with mobile menu
- **Footer** - Social links and additional information

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js 20+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd football-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
football-portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page with all sections
│   └── globals.css         # Global styles
├── components/
│   ├── Hero.tsx            # Landing section
│   ├── Navigation.tsx      # Fixed navigation bar
│   ├── PlayerProfile.tsx   # Player information cards
│   ├── PerformanceStats.tsx # Season statistics
│   ├── ClubSection.tsx     # Current club display
│   ├── MatchHighlights.tsx # Match moments timeline
│   ├── HighlightsGrid.tsx  # Video highlights grid
│   ├── CareerTimeline.tsx  # Career journey
│   ├── ContactSection.tsx  # Contact form
│   └── Footer.tsx          # Footer with links
├── lib/
│   └── constants.ts        # Player data and constants
└── types/
    └── index.ts            # TypeScript type definitions
```

## Customization

### Update Player Information

Edit `lib/constants.ts` to update:
- Player details (name, position, age, etc.)
- Performance statistics
- Career timeline events
- Match highlights
- Social media links

### Styling

The project uses a dark theme with red accent color (`#e11d48`). To customize:
- Update colors in component files
- Modify `globals.css` for global styles
- Adjust Tailwind classes in components

### Add Images

Place images in the `public/` directory:
- Stadium background: `/stadium-bg.jpg`
- Highlight thumbnails: `/highlights/`

## Build for Production

```bash
npm run build
npm start
```

## Deployment

Deploy easily to Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Or deploy to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Digital Ocean
- Railway

## License

This project is private and proprietary.

## Contact

Kevin van Beek
- Email: contact@kevinvanbeek.com
- Location: Nijkerk, Netherlands
