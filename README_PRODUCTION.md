# ContestHub - Production-Ready Contest Platform

A modern, professional, and fully responsive contest management platform built with React, Vite, Tailwind CSS, and DaisyUI.

## 🎨 Design Features

### Color Scheme (3 Primary Colors)
- **Primary**: Indigo (#6366f1) - Main actions and highlights
- **Secondary**: Teal (#14b8a6) - Complementary elements
- **Accent**: Orange (#f97316) - Call-to-action elements

### Theme Support
- ✅ Light Mode - Clean, bright interface
- ✅ Dark Mode - Eye-friendly dark interface
- ✅ Persistent Theme Selection
- ✅ High Contrast Ratios for Accessibility

## 📱 Responsive Design
- ✅ Mobile-First Approach
- ✅ Tablet Optimization
- ✅ Desktop Enhancement
- ✅ Touch-Friendly Interface
- ✅ Flexible Grid Layouts

## 🏠 Pages & Sections

### 1. Home / Landing Page
#### Navbar
- 5+ routes for logged-out users (Home, Contests, Leaderboard, FAQ, About)
- 8+ routes for logged-in users (+ Dashboard, Profile, etc.)
- Profile dropdown with user menu
- Theme toggle button
- Sticky positioning with backdrop blur
- Mobile-responsive hamburger menu

#### Hero Section
- 60-70% screen height
- Interactive search form
- Statistics display (Winners, Prize Pool, Users, Contests)
- Call-to-action buttons
- Gradient background with animations

#### 11 Comprehensive Sections
1. **Features Section** - 6 key features with icons
2. **Trending Contests** - Popular contests grid (4 cards)
3. **Champions Section** - Recent winners with awards
4. **How It Works** - 4-step process visualization
5. **Statistics** - Key metrics display
6. **Categories** - Contest categories with emojis
7. **Testimonials** - 3 customer reviews with ratings
8. **FAQ Section** - 4 expandable questions
9. **Newsletter** - Email subscription form
10. **Final CTA** - Call-to-action section
11. **Footer** - Multi-column footer with links

### 2. All Contests / Explore Page
- Advanced search functionality
- Multiple filter options:
  - Category filter (7 categories)
  - Sort options (Recent, Popular, Ending Soon, Prize Amount)
- Responsive sidebar (desktop) / Mobile dropdown
- Active filter display
- 12 cards per page (optimized for desktop)
- Pagination support
- Empty state handling

### 3. Contest Details Page
- Full contest information display
- Multiple images support
- Detailed description
- Key specifications
- Reviews and ratings
- Related contests section

### 4. Authentication
- Login page with email/password
- Registration page with validation
- Social login buttons (Google/Facebook ready)
- Demo login button for testing
- Error handling and validation messages
- Form validation feedback

### 5. Dashboard (Role-Based)
- **User Dashboard**: Participated contests, winning contests, profile
- **Creator Dashboard**: Create contests, manage created contests, submitted tasks
- **Admin Dashboard**: Manage users, manage all contests, statistics
- Overview cards with key metrics
- Charts (Bar, Line, Pie) with real data
- Data tables for contests/users
- Profile page with editable information

### 6. Additional Pages
- **About Page**: Platform information and team
- **Contact Page**: Contact form with validation
- **FAQ Page**: Comprehensive Q&A section
- **Terms & Conditions**: Legal information
- **Privacy Policy**: Data privacy details
- **Leaderboard**: Rankings and statistics

## 🎯 Feature Highlights

### Cards & Components
- **Contest Cards**: Consistent 4-column desktop layout
  - Image with hover zoom
  - Contest type badge
  - Prize pool display
  - Participant count
  - Days remaining counter
  - View Details button
  - Skeleton loader support

### Loaders & States
- **Skeleton Loaders**: Card, text, table, profile types
- **Loading States**: Proper state management
- **Empty States**: Meaningful messages
- **Error Handling**: User-friendly error messages

### Forms & Validation
- Form validation on input
- Error message display
- Success state feedback
- Loading indicators
- Accessibility labels

### Navigation & Routing
- Client-side routing with React Router
- Private routes for authenticated users
- Role-based access control
- Deep linking support
- Back/Forward navigation

## 🛠 Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS
- **DaisyUI** - Component library
- **React Router v6** - Client-side routing
- **React Query (TanStack)** - Data fetching
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **React Icons** - Icon library
- **Recharts** - Chart library
- **Framer Motion** - Animations

### Backend Integration
- Firebase Authentication
- MongoDB integration (via API)
- RESTful API endpoints
- JWT token management

## 📦 Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Customization

### Change Color Scheme
Edit `tailwind.config.cjs`:
```javascript
colors: {
  primary: "#YOUR_COLOR",
  secondary: "#YOUR_COLOR",
  accent: "#YOUR_COLOR",
}
```

### Update Navbar Routes
Edit `src/components/Navbar.jsx`:
```javascript
const links = [
  { to: "/", label: "Home" },
  // Add more routes
];
```

## 📊 Data Management

### API Endpoints
- `GET /contests` - Get all contests
- `GET /contests/:id` - Get contest details
- `POST /contests` - Create contest
- `PUT /contests/:id` - Update contest
- `GET /winners` - Get winners
- `GET /leaderboard` - Get rankings

### Data Fetching
Using React Query for:
- Automatic caching
- Background refetching
- Request deduplication
- Optimistic updates

## 🔐 Authentication

- Email/Password login
- Social authentication ready (Google/Facebook)
- JWT token management
- Role-based access (User, Creator, Admin)
- Automatic logout on session expiry

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast compliance (WCAG AA)
- Screen reader friendly
- Focus management

## 📈 Performance

- Lazy loading for images
- Code splitting via routes
- Optimized re-renders
- Efficient animations
- Image optimization
- Minified production builds

## 🧪 Testing

### Manual Testing Checklist
- [ ] All pages load correctly
- [ ] Navigation works across all routes
- [ ] Responsive design on mobile/tablet/desktop
- [ ] Theme toggle works (light/dark)
- [ ] Forms validate correctly
- [ ] API calls work as expected
- [ ] Error handling displays properly
- [ ] All buttons are clickable
- [ ] Links navigate correctly

## 📚 File Structure

```
src/
├── components/          # Reusable components
├── pages/              # Page components
├── layouts/            # Layout components
├── contexts/           # React contexts
├── routes/             # Router configuration
├── utils/              # Utility functions
├── App.jsx             # Root component
└── main.jsx            # Entry point
```

## 🚀 Deployment

### Build
```bash
npm run build
```

### Deploy to Vercel
```bash
vercel
```

### Deploy to Netlify
```bash
npm run build
# Deploy dist/ folder
```

## 🔍 Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Environment Variables

Create `.env` file:
```
VITE_API_URL=your_backend_url
VITE_FIREBASE_CONFIG=your_firebase_config
```

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

MIT License - See LICENSE file for details

## 📞 Support

For support or questions:
- Email: support@contesthub.com
- Phone: +880 1700 000000
- Address: Dhaka, Bangladesh

## 🎯 Future Enhancements

- [ ] Real-time notifications
- [ ] Video contests support
- [ ] Team contests
- [ ] Advanced analytics
- [ ] Payment integration
- [ ] Email notifications
- [ ] Mobile app
- [ ] API documentation
- [ ] Advanced search filters
- [ ] User recommendations

---

**Version**: 1.0.0  
**Last Updated**: January 2026  
**Status**: Production Ready ✅
