# Moviess - Dark Red Cinematic Movie App

A modern Angular movie discovery application with a stunning dark red theme, smooth animations, and persistent user sessions.

## ✨ Features

### 🎨 **Dark Red Cinematic Theme**
- Custom dark red color palette with cinematic gradients
- Glass morphism effects with backdrop blur
- Smooth transitions and hover animations
- Responsive design with mobile-first approach

### 🎭 **Rich Animations**
- Fade-in, slide-in, and scale animations
- Staggered animation delays for smooth loading
- Hover effects with shimmer animations
- Loading spinners and pulse effects
- Custom scrollbar styling

### 🍪 **Session Management**
- Cookie-based user authentication
- Persistent login sessions (7-day expiry)
- User preferences storage
- Watchlist functionality
- Automatic session restoration

### 👤 **User Features**
- User registration and login
- Personal watchlist management
- Avatar generation based on email
- User preferences persistence
- Profile management

### 🎬 **Movie Features**
- Movie browsing with genre filtering
- Movie details and ratings
- Responsive movie cards with hover effects
- Fallback images with custom styling
- Search and filter functionality

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Angular CLI (v20.3.1 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd moviess
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200/`

## 🎯 Usage

### Login
- Use any email and password combination (demo mode)
- Sessions persist for 7 days
- Automatic redirect if already logged in

### Browse Movies
- Filter by genre using the dropdown
- Click on movie cards to view details
- Add movies to your watchlist (requires login)
- Hover over cards for smooth animations

### User Menu
- Access your profile and watchlist
- Manage preferences
- Logout when finished

## 🛠️ Technical Details

### Architecture
- **Angular 20.3** with standalone components
- **Signals** for reactive state management
- **Bootstrap 5** for responsive UI components
- **Custom CSS** with CSS variables for theming

### Services
- `CookieService`: Handles cookie-based session storage
- `UserService`: Manages user state and authentication
- `MovieService`: Provides movie data and filtering

### Styling
- CSS custom properties for consistent theming
- Smooth animations with cubic-bezier easing
- Glass morphism effects
- Custom scrollbar styling
- Responsive breakpoints

## 🎨 Theme Customization

The app uses CSS custom properties for easy theming:

```css
:root {
  --dr-bg: #0a0a0a;           /* Background */
  --dr-surface: #1a0f0f;      /* Surface */
  --dr-card: #2d1515;         /* Cards */
  --dr-primary: #dc2626;      /* Primary red */
  --dr-text: #f8f8f8;         /* Text */
  /* ... more variables */
}
```

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints at 768px and 992px
- Optimized animations for mobile devices
- Touch-friendly interface elements

## 🔧 Development

### Build for Production
```bash
ng build --configuration production
```

### Run Tests
```bash
ng test
```

### Lint Code
```bash
ng lint
```

## 🎬 Demo

The application includes:
- Sample movie data
- Demo authentication (any email/password works)
- Persistent sessions across browser refreshes
- Smooth animations and transitions

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Enjoy discovering amazing movies with Moviess! 🎭✨**