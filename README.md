# ✨ GSAP Animations Playground

A modern, animated portfolio website built with Next.js, GSAP, and smooth scrolling effects. This project showcases advanced web animations, view transitions, and interactive UI elements.

## 🚀 Features

- **Smooth Scroll Animation** - Powered by Lenis for buttery-smooth scrolling
- **GSAP Animations** - Complex text and element animations using GSAP
- **View Transitions** - Seamless page transitions with custom animations
- **Split Type Effects** - Text splitting and line-by-line animations
- **Responsive Design** - Tailwind CSS v4 for modern, responsive styling
- **Type-Safe** - Full TypeScript support
- **Performance Optimized** - Next.js 16 with App Router

## 🛠️ Tech Stack

### Core
- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[React 18](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety

### Animation & Interactions
- **[GSAP 3](https://gsap.com/)** - Professional animation library
- **[@gsap/react](https://greensock.com/react/)** - React hooks for GSAP
- **[SplitType](https://github.com/lukePeavey/SplitType)** - Text splitting library
- **[Lenis](https://github.com/studio-freight/lenis)** - Smooth scroll library
- **[next-view-transitions](https://github.com/shuding/next-view-transitions)** - View transition API integration

### Styling
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS framework
- Custom CSS utilities for clip-path effects

## 📦 Installation

Clone the repository and install dependencies:

```bash
# Install dependencies
bun install
# or
npm install
# or
yarn install
# or
pnpm install
```

## 🎮 Getting Started

Run the development server:

```bash
bun dev
# or
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── nav.tsx          # Navigation with active link detection
│   ├── context/
│   │   └── lenis.tsx        # Lenis smooth scroll provider
│   ├── info/
│   │   └── page.tsx         # Info page with line-by-line text animations
│   ├── projects/
│   │   └── page.tsx         # Projects showcase page
│   ├── globals.css           # Global styles and Tailwind config
│   ├── layout.tsx            # Root layout with providers
│   └── page.tsx              # Home page with character animations
```

## 🎨 Key Features

### Character-by-Character Animations
- Text splits into individual characters
- Staggered entrance animations with GSAP
- Smooth easing functions (`power4.out`)

### Line-by-Line Text Effects
- SplitType for automatic line splitting
- Vertical slide-up animations
- Custom clip-path utilities

### Smooth Page Transitions
- View Transition API integration
- Custom clip-path reveal animations
- Opacity and transform transitions

### Navigation
- Active link highlighting
- Smooth scroll behavior
- Route-based styling

## 🧪 Scripts

- `bun dev` - Start development server
- `bun build` - Build for production
- `bun start` - Start production server
- `bun lint` - Run ESLint

## 🎯 Development Notes

### GSAP Animations
- Use `useGSAP` hook for React integration
- Always scope animations to prevent memory leaks
- Use refs for component-scoped animations

### View Transitions
- Configured in `layout.tsx` with `ViewTransitions` wrapper
- Custom animations defined in navigation component
- View transition pseudo-elements styled in `globals.css`

### Styling
- Tailwind CSS v4 with custom utilities
- Custom clip-path polygon utility for text effects
- Global CSS resets handled by Tailwind Preflight

## 📝 License

This project is private and for learning purposes.

---

Built with ❤️ using Next.js, GSAP, and modern web technologies.
