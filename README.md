# Sai Bose Mudarakola - Portfolio

A modern personal portfolio website for Sai Bose Mudarakola, a Full Stack Developer and Computer Science graduate based in Hyderabad, India.

The portfolio presents projects, technical skills, internships, education, achievements, resume, and contact links in a responsive editorial-style interface.

## Features

- Responsive desktop and mobile layout
- Dark and light theme switching
- Scroll-aware navigation
- Animated section reveals
- Project showcase
- Technical stack display
- Internship and education sections
- Achievement cards
- Embedded resume viewer and download
- GitHub, LinkedIn, and email contact links
- Accessible skip-navigation link and reduced-motion support

## Tech Stack

- React 19
- TypeScript
- Vite
- Framer Motion
- Lucide React
- CSS

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/saibose-portfolio.git
cd saibose-portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local address shown by Vite, typically:

```text
http://localhost:5173
```

## Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Portfolio Data

Update portfolio content in:

```text
src/data/portfolio.ts
```

This file contains personal information, navigation labels, projects, skills, experience, education, achievements, resume details, and contact links.

## Public Assets

Place portfolio images and downloadable files in the `public` directory:

```text
public/
  images/
    profile.jpg
  resume.pdf
```

- Profile image: `public/images/profile.jpg`
- Resume: `public/resume.pdf`

After adding or changing assets, rebuild the project before deployment.

## Project Structure

```text
src/
  components/       UI sections and reusable components
  data/             Portfolio content
  styles/           Global and animation styles
  App.tsx           Main application layout
  main.tsx          React entry point
public/             Static images and resume
```

## Deployment

Build the project and deploy the generated `dist` directory to a static hosting provider such as GitHub Pages, Netlify, or Vercel.

```bash
npm run build
```

## Author

**Sai Bose Mudarakola**

- Location: Hyderabad, India
- Role: Full Stack Developer
- GitHub: [github.com/saibose001](https://github.com/saibose001)
- LinkedIn: [mudarakola-sai-bose](https://www.linkedin.com/in/mudarakola-sai-bose-3478b3372/)
- Email: [mudarakolasaibose@gmail.com](mailto:mudarakolasaibose@gmail.com)
