# Portfolio Website

A modern, responsive portfolio website built with React and Vite, showcasing my skills, projects, and experience as a developer.

## 🌟 Features

- **Modern Design**: Clean, cosmic-themed UI with smooth animations
- **Responsive Layout**: Optimized for all screen sizes and devices  
- **Dark/Light Theme**: Toggle between themes for better user experience
- **Interactive Components**: Animated skill bars, project cards, and contact forms
- **Fast Performance**: Built with Vite for lightning-fast development and builds

## 🚀 Tech Stack

- **Frontend**: React 18, Vite 6
- **Styling**: Tailwind CSS v4 with custom animations
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Deployment**: Vercel

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/SakshamShandilya/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 📂 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (toast, etc.)
│   ├── AboutSection.jsx
│   ├── ContactSection.jsx
│   ├── HeroSection.jsx
│   ├── NavBar.jsx
│   ├── ProjectsSection.jsx
│   ├── SkillSection.jsx
│   └── ...
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── pages/              # Page components
└── assets/             # Static assets
```

## 🎨 Customization

The project uses Tailwind CSS v4 with custom theme configurations in `src/index.css`. You can customize:

- Colors and themes in the CSS custom properties
- Animations and transitions
- Component styles in the `@layer components` section

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px  
- Desktop: > 1024px

## 🚀 Deployment

The project is configured for deployment on Vercel. Push to the main branch and it will automatically deploy.

## 📄 License

MIT License - feel free to use this template for your own portfolio!

---

⭐ If you found this helpful, please give it a star!
