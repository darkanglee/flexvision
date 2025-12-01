# FlexVision Portfolio

A stunning, modern portfolio website featuring smooth animations, realistic effects, and a sleek black & red color scheme. Built with Hono framework and optimized for Cloudflare Pages deployment.

## 🚀 Live Demo

**Development URL**: https://3000-iewcekmpelk4h6gw8xbr4-cc2fbc16.sandbox.novita.ai

## 📦 GitHub Repository

**Repository URL**: https://github.com/darkanglee/flexvision

Clone the project:
```bash
git clone https://github.com/darkanglee/flexvision.git
cd flexvision
npm install
npm run build
npm run dev:sandbox
```

## ✨ Features

### Currently Implemented

- **Hero Section**
  - Animated typing effect for main title
  - Floating avatar with rotating ring animation
  - Smooth parallax scrolling effect
  - Particle animation background
  - Scroll indicator with animated lines

- **About Section**
  - Animated statistics counters (150+ projects, 120+ clients, 5+ years)
  - Interactive hover effects
  - Responsive grid layout

- **Services Section**
  - 6 service cards with hover animations
  - Icon transformations on hover
  - Gradient accent lines

- **Portfolio Section**
  - Filterable project gallery (All, Web, Mobile, Design)
  - 6 portfolio items with detailed information
  - Technology tags for each project
  - Smooth category filtering

- **Skills Section**
  - Animated progress bars (JavaScript 95%, React 90%, Node.js 88%, etc.)
  - Technology stack grid with 12+ technologies
  - Interactive hover effects

- **Testimonials Section**
  - Auto-sliding carousel
  - Manual navigation controls
  - 3 client testimonials
  - Smooth fade transitions

- **Contact Section**
  - Working contact form with API integration
  - Contact information cards
  - Social media links
  - Form validation and success/error messages

### Design & UX Features

- **Animations**
  - Fade in/up/left/right effects
  - Slide and rotate animations
  - Custom cursor with trail effect
  - Mouse trail particles
  - Smooth scroll behavior

- **Responsive Design**
  - Mobile-first approach
  - Breakpoints: 968px (tablet), 480px (mobile)
  - Hamburger menu for mobile navigation
  - Optimized layouts for all screen sizes

- **Interactive Elements**
  - Sticky navigation with scroll effect
  - Active section highlighting
  - Hover effects on all interactive elements
  - Custom cursor on desktop
  - Parallax scrolling

## 🎨 Color Scheme

- **Primary Red**: #dc143c (Crimson)
- **Secondary Red**: #ff4757 (Light Red)
- **Dark Background**: #0a0a0a
- **Darker Background**: #050505
- **Card Background**: #141414
- **Light Text**: #ffffff
- **Gray Text**: #a0a0a0

## 📋 Functional Entry Points

### Frontend Routes
- `GET /` - Main portfolio page with all sections

### API Endpoints
- `POST /api/contact` - Contact form submission
  - **Request Body**:
    ```json
    {
      "name": "string",
      "email": "string",
      "message": "string"
    }
    ```
  - **Response**:
    ```json
    {
      "success": true/false,
      "message": "string"
    }
    ```

### Static Assets
- `/static/styles.css` - Main stylesheet with animations
- `/static/app.js` - Interactive JavaScript functionality

## 🛠️ Tech Stack

- **Backend**: Hono (Lightweight web framework)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Deployment**: Cloudflare Pages
- **Icons**: Font Awesome 6.4.0
- **HTTP Client**: Axios 1.6.0
- **Process Manager**: PM2 (for development)

## 📁 Project Structure

```
webapp/
├── src/
│   └── index.tsx         # Main Hono application with API routes
├── public/
│   └── static/
│       ├── styles.css    # Complete CSS with animations
│       └── app.js        # Interactive JavaScript
├── dist/                 # Build output directory
├── .git/                 # Git repository
├── .gitignore           # Git ignore configuration
├── ecosystem.config.cjs  # PM2 configuration
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite build configuration
├── wrangler.jsonc       # Cloudflare configuration
└── README.md            # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Build the project**:
   ```bash
   npm run build
   ```

3. **Start development server**:
   ```bash
   npm run dev:sandbox
   ```
   Or with PM2:
   ```bash
   pm2 start ecosystem.config.cjs
   ```

4. **Access the website**:
   - Local: http://localhost:3000
   - Public: Use provided sandbox URL

### Available Scripts

```bash
# Development
npm run dev              # Start Vite dev server
npm run dev:sandbox      # Start Wrangler Pages dev server
npm run build            # Build for production

# Production
npm run preview          # Preview production build locally
npm run deploy           # Deploy to Cloudflare Pages

# Utilities
npm run clean-port       # Kill process on port 3000
npm run test             # Test local server
```

## 🎯 Sections Overview

### 1. Navigation
- Sticky header with scroll effect
- Smooth scrolling to sections
- Active link highlighting
- Mobile hamburger menu

### 2. Hero
- Welcome message with typing animation
- Professional subtitle
- CTA buttons (View Work, Get In Touch)
- Animated avatar with floating effect

### 3. About
- Professional introduction
- Statistics showcase
- Skills overview
- Hire Me CTA

### 4. Services
- Web Development
- Mobile Design
- UI/UX Design
- Performance Optimization
- Maintenance & Support
- Consulting

### 5. Portfolio
- E-Commerce Platform (React, Node.js, MongoDB)
- Fitness Tracker App (React Native, Firebase)
- Brand Identity (Figma, Adobe XD)
- Content Management (Vue.js, Strapi)
- Food Delivery App (Flutter, GraphQL)
- Dashboard UI Kit (Sketch, Tailwind)

### 6. Skills
- Technical skill bars with percentages
- Technology stack grid
- Tools and frameworks showcase

### 7. Testimonials
- Client feedback carousel
- Auto-sliding with manual controls
- Professional testimonials from John Anderson, Sarah Mitchell, Michael Chen

### 8. Contact
- Contact form with validation
- Contact information
- Social media links
- Success/error messaging

### 9. Footer
- Logo and copyright
- Quick navigation links
- Social media integration

## 🎨 Animation Effects

- **Fade Animations**: fadeIn, fadeInUp, fadeInLeft, fadeInRight
- **Transform Animations**: slide, rotate, scale
- **Custom Animations**: 
  - Rotating rings around avatar
  - Floating effect
  - Particle movement
  - Scroll indicator bounce
  - Progress bar fill
  - Mouse cursor trail
  - Typing effect

## 📱 Responsive Breakpoints

- **Desktop**: > 968px (Full layout)
- **Tablet**: 768px - 968px (Adjusted columns)
- **Mobile**: < 768px (Stacked layout, hamburger menu)
- **Small Mobile**: < 480px (Optimized for small screens)

## 🔧 Configuration

### PM2 (Development)
```javascript
{
  name: 'flexvision',
  script: 'npx',
  args: 'wrangler pages dev dist --ip 0.0.0.0 --port 3000',
  env: { NODE_ENV: 'development', PORT: 3000 }
}
```

### Wrangler (Cloudflare)
```jsonc
{
  "name": "webapp",
  "compatibility_date": "2024-01-01",
  "pages_build_output_dir": "./dist",
  "compatibility_flags": ["nodejs_compat"]
}
```

## 🚀 Deployment

### Cloudflare Pages

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy to Cloudflare**:
   ```bash
   npm run deploy
   ```

3. **Access your live site**:
   - Production: `https://webapp.pages.dev`

## 🔒 Security Features

- CORS enabled for API routes
- Form validation on client and server
- Input sanitization
- Environment variable support

## 🎯 Next Steps

### Recommended Enhancements

1. **Backend Integration**
   - Connect contact form to email service (SendGrid, Mailgun)
   - Add database for storing messages (Cloudflare D1)
   - Implement newsletter subscription

2. **Additional Features**
   - Blog section with CMS integration
   - Project detail pages
   - Dark/light theme toggle
   - Multi-language support
   - Analytics integration

3. **Performance**
   - Image optimization
   - Lazy loading for images
   - Code splitting
   - CDN optimization

4. **SEO**
   - Meta tags optimization
   - OpenGraph tags
   - Sitemap generation
   - Schema markup

## 📝 License

This project is created for portfolio demonstration purposes.

## 👤 Contact

- **Email**: hello@flexvision.dev
- **Phone**: +1 (555) 123-4567
- **Location**: San Francisco, CA

## 🙏 Acknowledgments

- Font Awesome for icons
- Hono framework for lightweight backend
- Cloudflare Pages for hosting
- Axios for HTTP requests

---

**Built with ❤️ using Hono + Cloudflare Pages**

*Last Updated: 2024*
