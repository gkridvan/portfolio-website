# Portfolio Website

A modern, interactive portfolio website built with Next.js, featuring dynamic animations, responsive design, and a unique hexagonal navigation system.

## Features

- **Modern UI/UX**: Clean, professional design with smooth animations and transitions
- **Hexagonal Navigation**: Unique gradient-filled hexagonal menu system with hover effects
- **Particle Background**: Interactive particle animation system for visual appeal
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **TypeScript**: Type-safe development with full TypeScript support
- **CSS Modules**: Component-scoped styling for maintainability
- **Performance Optimized**: Built with Next.js for fast loading and optimal performance

## Tech Stack

- **Framework**: Next.js 15.1.0
- **Language**: TypeScript 5
- **UI Library**: React 19.0.0
- **Styling**: Tailwind CSS 3.4.1 + CSS Modules
- **Animations**: TSParticles for background effects
- **Build Tool**: Next.js with Turbopack

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/gkridvan/portfolio-website.git
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
portfolio-website/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Home page
│   ├── about/               # About page
│   ├── projects/            # Projects page
│   ├── contact/             # Contact page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── backgrounds/         # Background effects
│   ├── sections/            # Page sections
│   └── ui/                  # UI components
│       ├── HexagonMenu.tsx  # Hexagonal navigation
│       ├── ProjectCard.tsx  # Project display cards
│       ├── SocialIcons.tsx  # Social media icons
│       └── AnimatedButton.tsx
├── public/                  # Static assets
└── package.json            # Dependencies
```

## Key Components

### Hexagon Menu
A unique navigation system using CSS clip-path with gradient backgrounds:
- Red to Pink gradient (About)
- Blue to Purple gradient (Projects)
- Purple to Cyan gradient (Contact)

### Project Cards
Interactive cards with 3D hover effects and smooth transitions.

### Particle Background
Dynamic particle system using TSParticles for engaging visual effects.

## Customization

### Colors
Main color palette is defined in `app/globals.css`:
- Background: `#0c0f15`
- Primary Red: `#ff0037`
- Primary Blue: `#1f387e`
- Primary Purple: `#5D41DE`

### Content
Edit the following files to update content:
- `app/page.tsx` - Home page content
- `components/sections/About.tsx` - About section
- `components/sections/Projects.tsx` - Projects section
- `components/sections/Contact.tsx` - Contact information

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lighthouse Score: 90+ (Performance)
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s

## License

This project is open source and available for personal and commercial use.

## Author

**Ridvan Gok**
- Data Analyst | Frontend Developer | AI Enthusiast
- GitHub: [@gkridvan](https://github.com/gkridvan)

## Acknowledgments

- Next.js team for the amazing framework
- TSParticles for the particle system
- Tailwind CSS for the utility-first CSS framework
