# Hearth Beacon Marketing Agency

A modern, high-performance marketing agency website built with React, TypeScript, and cutting-edge web technologies.

## 🚀 **Project Improvements & Features**

### **Performance & Optimization**
- **Code Splitting & Lazy Loading**: Implemented React.lazy() for route-based code splitting
- **Bundle Optimization**: Reduced initial bundle size with dynamic imports
- **Performance Monitoring**: Real-time Core Web Vitals tracking with `usePerformance` hook
- **Web Vitals Integration**: Built-in support for Google's Core Web Vitals metrics
- **Service Worker**: Advanced caching strategies for offline-first experience

### **Progressive Web App (PWA)**
- **Offline Support**: Full offline functionality with intelligent caching
- **App Installation**: Native app-like installation experience
- **Background Sync**: Offline action queuing and synchronization
- **Push Notifications**: Real-time updates and engagement
- **Manifest**: Complete PWA manifest with app shortcuts

### **SEO & Accessibility**
- **Comprehensive Meta Tags**: Open Graph, Twitter Cards, and structured data
- **Schema.org Integration**: Rich snippets for better search visibility
- **Keyboard Navigation**: Full keyboard accessibility with shortcuts
- **Screen Reader Support**: ARIA labels and semantic HTML
- **Performance SEO**: Core Web Vitals optimization

### **User Experience**
- **Error Boundaries**: Graceful error handling with user-friendly fallbacks
- **Loading States**: Skeleton screens and smooth transitions
- **Performance Dashboard**: Real-time performance monitoring interface
- **Keyboard Shortcuts**: Power-user navigation and actions
- **Responsive Design**: Mobile-first, touch-friendly interface

### **Technical Enhancements**
- **TypeScript**: Full type safety and better developer experience
- **Error Handling**: Comprehensive error boundaries and logging
- **State Management**: React Query for server state management
- **Modern React**: Latest React 18 features and patterns
- **Build Optimization**: Vite configuration for optimal production builds

## 🛠 **Technology Stack**

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, CSS Variables, Custom Design System
- **UI Components**: shadcn/ui, Radix UI primitives
- **State Management**: React Query, React Context
- **Performance**: Web Vitals, Performance Observer API
- **PWA**: Service Worker, Web App Manifest
- **Build Tool**: Vite with SWC for fast builds
- **Deployment**: Netlify-ready with optimized builds

## 📱 **PWA Features**

- **Offline First**: Works without internet connection
- **App-like Experience**: Install on home screen
- **Background Sync**: Queue actions when offline
- **Push Notifications**: Engage users with updates
- **Fast Loading**: Intelligent caching strategies

## 🎯 **Performance Features**

- **Real-time Monitoring**: Live performance metrics
- **Core Web Vitals**: FCP, LCP, FID, CLS tracking
- **Performance Dashboard**: Visual performance insights
- **Auto-refresh**: Continuous monitoring capabilities
- **Analytics Integration**: Send metrics to analytics platforms

## ⌨️ **Keyboard Navigation**

- **Global Shortcuts**: Quick access to key features
- **Navigation**: `g h` (home), `g s` (services), `g a` (analyzer)
- **Actions**: `a` (analyzer), `p` (performance), `?` (help)
- **Accessibility**: Full keyboard navigation support
- **Help System**: Built-in shortcut reference

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js 18+ 
- npm or yarn

### **Installation**
```bash
# Clone the repository
git clone <your-repo-url>
cd hearth-beacon-insight

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### **Development Commands**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run build:dev    # Build in development mode
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 📊 **Performance Monitoring**

The application includes a comprehensive performance monitoring system:

- **Core Web Vitals**: Real-time tracking of Google's key metrics
- **Performance Dashboard**: Visual interface for monitoring
- **Auto-refresh**: Continuous monitoring capabilities
- **Alert System**: Performance issue notifications
- **Analytics Integration**: Send metrics to external platforms

### **Accessing Performance Data**
- Press `p` to open the Performance Dashboard
- View real-time metrics and alerts
- Monitor Core Web Vitals scores
- Track performance over time

## 🔧 **Configuration**

### **Environment Variables**
```env
VITE_API_URL=your-api-url
VITE_ANALYTICS_ID=your-analytics-id
VITE_PWA_ENABLED=true
```

### **PWA Configuration**
- Service Worker: `/public/sw.js`
- Manifest: `/public/site.webmanifest`
- Offline Page: `/public/offline.html`

## 📱 **PWA Installation**

Users can install the app on their devices:

1. **Chrome/Edge**: Click the install button in the address bar
2. **Safari**: Use "Add to Home Screen" from the share menu
3. **Mobile**: Install prompt will appear automatically

## 🎨 **Design System**

The project uses a comprehensive design system with:

- **CSS Variables**: HSL color system for consistency
- **Component Library**: Reusable UI components
- **Responsive Grid**: Mobile-first layout system
- **Typography Scale**: Consistent text sizing
- **Spacing System**: Standardized margins and padding

## 🚀 **Deployment**

### **Netlify Deployment**
```bash
# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=dist
```

### **Build Optimization**
- Code splitting for better performance
- Tree shaking for smaller bundles
- Image optimization and compression
- Service worker for offline support

## 📈 **Performance Metrics**

The application tracks and optimizes:

- **First Contentful Paint (FCP)**: < 1.8s target
- **Largest Contentful Paint (LCP)**: < 2.5s target
- **First Input Delay (FID)**: < 100ms target
- **Cumulative Layout Shift (CLS)**: < 0.1 target

## 🔍 **SEO Features**

- **Meta Tags**: Comprehensive Open Graph and Twitter Cards
- **Structured Data**: Schema.org markup for rich snippets
- **Performance SEO**: Core Web Vitals optimization
- **Accessibility**: WCAG compliance features
- **Mobile Optimization**: Mobile-first responsive design

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 **License**

This project is licensed under the MIT License.

## 🆘 **Support**

For support and questions:
- Check the documentation
- Review the performance dashboard
- Use keyboard shortcuts for quick navigation
- Monitor Core Web Vitals for performance issues

---

**Built with ❤️ using modern web technologies for optimal performance and user experience.**
