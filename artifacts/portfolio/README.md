# Portfolio Website

A modern, interactive portfolio website built with React, Vite, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern design with animated backgrounds
- 📱 Fully responsive layout
- ⚡ Fast performance with Vite
- 🎯 Interactive project showcase
- 🌙 Dark/light theme support
- 📊 Skills and experience sections
- 🔗 Social media integration

## Tech Stack

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS, Radix UI
- **Animations**: Framer Motion
- **Routing**: React Router
- **Background**: Unicorn Studio

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd art-render-engine-main/art-render-engine-main/artifacts/portfolio
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Start the development server:
```bash
npm run dev
# or
pnpm dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run serve` - Preview production build
- `npm run typecheck` - Run TypeScript type checking

## Building for Production

1. Build the project:
```bash
npm run build
```

2. The built files will be in the `dist/` directory.

## Deployment

### Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

### Vercel

1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy!

### GitHub Pages

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to GitHub Pages

### Other Platforms

Most hosting platforms support static site deployment. Simply upload the contents of the `dist/` folder after building.

## Configuration

### Environment Variables

Create a `.env.local` file for local development:

```env
VITE_UNICORN_PROJECT_ID=your_project_id
```

### Customization

- Edit `src/data/portfolio.ts` to update your personal information and projects
- Modify `tailwind.config.js` for custom styling
- Update `vite.config.ts` for build configuration

## Project Structure

```
src/
├── components/          # React components
├── data/               # Portfolio data
├── pages/              # Page components
├── styles/             # Global styles
├── App.tsx            # Main app component
└── main.tsx           # Entry point
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit and push
5. Create a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using modern web technologies**
