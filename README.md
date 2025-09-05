# 🎬 CineScope - Movie Catalog App

<div align="center">


**A beautiful, modern movie discovery app built with React Native & Expo**

[![React Native](https://img.shields.io/badge/React%20Native-0.76+-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-~52.0.0-black.svg)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4+-38B2AC.svg)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Features](#-features) • [Screenshots](#-screenshots) • [Installation](#-installation) • [API](#-api-integration) • [Contributing](#-contributing)

</div>

---

## 🌟 Features

### 🎭 **Movie Discovery**
- **Latest Releases** with real-time updates
- **Upcoming Movies** with release date tracking
- **Popular Trending** movies worldwide
- **Top Rated** films by critics and audience
- **Advanced Search** with filters and sorting

### 🎨 **Modern UI/UX**
- **Sleek Design** with TailwindCSS styling
- **Smooth Animations** using Reanimated 3
- **Interactive Carousels** for movie browsing
- **Linear Gradients** for stunning visual effects
- **Responsive Layout** for all screen sizes

### 📱 **Rich Content**
- **Detailed Movie Information** with plots and ratings
- **Cast & Crew** with actor profiles and filmography
- **High-Quality Posters** and backdrop images
- **Genre Classification** with color-coded badges
- **Release Information** and runtime details

### ⚡ **Performance**
- **React Query** for efficient data caching
- **Optimized Images** with lazy loading
- **Smooth Navigation** with Expo Router
- **Offline Support** with cached data
- **Fast Search** with debounced queries

---

## 📱 Screenshots

<div align="center">

| Home Screen | Movie Details |
|:---:|:---:|
| ![Home Screen](./assets/images/Imagen1.png) | ![Movie Details](./assets/images/Imagen2.png) |

*Discover trending movies and explore detailed information with cast details*

</div>

---

## 🚀 Installation

### Prerequisites

- **Node.js** 18+ and **npm** or **yarn**
- **Expo CLI** (`npm install -g @expo/cli`)
- **TMDb API Key** (free from [themoviedb.org](https://www.themoviedb.org/settings/api))
- **Android Studio** or **Xcode** for device testing

### Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/cinescope-movie-app.git
cd cinescope-movie-app

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Add your TMDb API key to .env

# Start development server
npx expo start
```

### Environment Setup

Create `.env` file in project root:

```bash
# .env
EXPO_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here
EXPO_PUBLIC_TMDB_BASE_URL=https://api.themoviedb.org/3
EXPO_PUBLIC_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p/w500
```

### Building for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

---

## 🎯 Tech Stack

### Core Framework
- **React Native** 0.76+ - Cross-platform mobile development
- **Expo** 52+ - Development platform and build tools
- **TypeScript** - Type-safe development
- **Expo Router** 4.0+ - File-based navigation

### Styling & UI
- **NativeWind** 4.0+ - TailwindCSS for React Native
- **Expo Linear Gradient** - Beautiful gradient effects
- **React Native Reanimated** 3+ - Smooth animations
- **Expo Vector Icons** - Comprehensive icon library

### Data Management
- **TanStack React Query** 5+ - Server state management
- **Axios** - HTTP client for API calls
- **TMDb API** - Movie database integration

### Navigation & UX
- **React Navigation** 6+ - Navigation between screens
- **React Native Gesture Handler** - Touch interactions
- **Reanimated Carousel** - Smooth movie carousels
- **Safe Area Context** - Handle device safe areas

---

## 🔧 Project Structure

```
src/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx      # Home screen
│   │   ├── search.tsx     # Search screen
│   │   └── favorites.tsx  # Favorites screen
│   ├── movie/            # Movie details
│   │   └── [id].tsx      # Dynamic movie page
│   └── _layout.tsx       # Root layout
├── components/           # Reusable components
│   ├── ui/              # Base UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Loading.tsx
│   ├── movie/           # Movie-specific components
│   │   ├── MovieCard.tsx
│   │   ├── MovieCarousel.tsx
│   │   ├── CastList.tsx
│   │   └── MovieDetails.tsx
│   └── layout/          # Layout components
│       ├── Header.tsx
│       └── TabBar.tsx
├── hooks/               # Custom React hooks
│   ├── useMovies.ts     # Movie data fetching
│   ├── useSearch.ts     # Search functionality
│   └── useFavorites.ts  # Favorites management
├── services/            # API services
│   ├── tmdb.ts          # TMDb API client
│   ├── types.ts         # TypeScript interfaces
│   └── constants.ts     # App constants
├── utils/               # Utility functions
│   ├── formatting.ts    # Date, currency formatting
│   ├── storage.ts       # Local storage helpers
│   └── helpers.ts       # General utilities
└── styles/              # Global styles
    ├── globals.css      # TailwindCSS imports
    └── theme.ts         # App theme configuration
```

---

## 🎬 Movie Categories

### 🔥 **Now Playing**
Real-time movies currently in theaters with:
- **Release dates** and theater availability
- **Box office** performance data
- **Critic reviews** and audience scores
- **Streaming** availability information

### 📅 **Upcoming Releases**
Future movie releases featuring:
- **Trailer previews** and teasers
- **Production status** updates
- **Cast announcements** and news
- **Pre-order** and notification options

### 📈 **Popular Trending**
Most watched movies with:
- **Daily/Weekly** trending charts
- **Global popularity** rankings
- **Social media** buzz tracking
- **Recommendation** algorithms

### ⭐ **Top Rated**
Critically acclaimed films including:
- **IMDb ratings** and Metacritic scores
- **Awards** and nominations
- **Professional reviews** aggregation
- **User ratings** and comments

---

## 🎭 Movie Details

### 📖 **Rich Information**
- **Plot Summary** with spoiler-free descriptions
- **Genre Tags** with visual indicators
- **Runtime** and release year
- **Production Companies** and budget info
- **Filming Locations** and trivia

### 👥 **Cast & Crew**
- **Actor Profiles** with character names
- **Director** and producer information
- **Cinematography** and music credits
- **Filmography** links to related movies

### 🖼️ **Visual Content**
- **High-Resolution Posters** in multiple sizes
- **Backdrop Images** for immersive experience
- **Behind-the-Scenes** photos
- **Movie Stills** and promotional images

---

## 🔍 Search & Discovery

### 🎯 **Advanced Search**
```typescript
// Search capabilities
interface SearchFilters {
  query: string;
  genre: string[];
  year: number[];
  rating: [number, number];
  sortBy: 'popularity' | 'rating' | 'release_date';
  adult: boolean;
}
```

### 🏷️ **Smart Filtering**
- **Genre-based** filtering with multiple selection
- **Release year** range selection
- **Rating** threshold filtering
- **Language** and region preferences
- **Content rating** (G, PG, R, etc.)

### 📊 **Sorting Options**
- **Popularity** - Most watched and trending
- **Rating** - Highest rated first
- **Release Date** - Newest or oldest first
- **Alphabetical** - A-Z movie titles
- **Runtime** - Shortest to longest

---

## 🛠️ API Integration

### 🎬 TMDb API Endpoints

```typescript
// Movie data fetching
const movieApi = {
  // Discover movies
  nowPlaying: () => get('/movie/now_playing'),
  upcoming: () => get('/movie/upcoming'),
  popular: () => get('/movie/popular'),
  topRated: () => get('/movie/top_rated'),
  
  // Movie details
  details: (id: number) => get(`/movie/${id}`),
  credits: (id: number) => get(`/movie/${id}/credits`),
  images: (id: number) => get(`/movie/${id}/images`),
  videos: (id: number) => get(`/movie/${id}/videos`),
  
  // Search
  search: (query: string) => get('/search/movie', { query }),
  
  // Genres
  genres: () => get('/genre/movie/list'),
  
  // Person details
  person: (id: number) => get(`/person/${id}`),
  personMovies: (id: number) => get(`/person/${id}/movie_credits`)
};
```

### 📊 Data Models

```typescript
interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  adult: boolean;
  original_language: string;
  popularity: number;
}

interface MovieDetails extends Movie {
  runtime: number;
  budget: number;
  revenue: number;
  genres: Genre[];
  production_companies: Company[];
  production_countries: Country[];
  spoken_languages: Language[];
}

interface Cast {
  id: number;
  name: string;
  character: string;
  profile_path: string;
  order: number;
}
```

---

## 🎨 Styling & Theming

### 🌈 **TailwindCSS Configuration**

```javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          900: '#1e3a8a',
        },
        accent: {
          50: '#fdf4ff',
          500: '#d946ef',
          900: '#581c87',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui'],
        'display': ['Poppins', 'system-ui'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      }
    },
  },
  plugins: [],
}
```

### 🎭 **Component Styling**

```tsx
// Example: MovieCard component
const MovieCard = ({ movie }: { movie: Movie }) => {
  return (
    <Animated.View 
      entering={FadeInDown.delay(100)}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
    >
      <Image 
        source={{ uri: getPosterUrl(movie.poster_path) }}
        className="w-full h-64 object-cover"
      />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        className="absolute bottom-0 left-0 right-0 p-4"
      >
        <Text className="text-white font-bold text-lg">
          {movie.title}
        </Text>
        <View className="flex-row items-center mt-2">
          <Ionicons name="star" size={16} color="#fbbf24" />
          <Text className="text-yellow-400 ml-1 font-medium">
            {movie.vote_average.toFixed(1)}
          </Text>
        </View>
      </LinearGradient>
    </Animated.View>
  );
};
```

---

## 📱 Platform Features

### 🤖 **Android**
- **Material Design** components
- **Adaptive Icons** for different launchers
- **Deep Linking** for movie sharing
- **Android Auto** compatibility (future)

### 🍎 **iOS**
- **Human Interface** guidelines compliance
- **iOS Widgets** for trending movies (future)
- **Spotlight Search** integration
- **Siri Shortcuts** support (future)

### 🌐 **Web** (Expo Web)
- **Responsive Design** for desktop browsers
- **PWA Support** with offline capabilities
- **SEO Optimization** with meta tags
- **Social Media** sharing integration

---

## 🔒 Privacy & Performance

### 🛡️ **Data Privacy**
- **No Personal Data** collection
- **API Key Security** with environment variables
- **Image Caching** with automatic cleanup
- **GDPR Compliant** data handling

### ⚡ **Performance Optimizations**
- **React Query** caching with 5-minute stale time
- **Image Optimization** with multiple resolutions
- **Lazy Loading** for large movie lists
- **Memory Management** with automatic cleanup

```typescript
// React Query configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});
```

---

## 🧪 Testing

### 🔬 **Test Setup**

```bash
# Install testing dependencies
npm install --save-dev @testing-library/react-native jest-expo

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# E2E testing with Detox
npm run test:e2e
```

### 📝 **Test Examples**

```typescript
// MovieCard.test.tsx
import { render, screen } from '@testing-library/react-native';
import { MovieCard } from '../MovieCard';

const mockMovie = {
  id: 1,
  title: 'Test Movie',
  vote_average: 8.5,
  poster_path: '/test-poster.jpg',
};

describe('MovieCard', () => {
  it('renders movie title correctly', () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText('Test Movie')).toBeTruthy();
  });

  it('displays rating with star icon', () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText('8.5')).toBeTruthy();
  });
});
```

---

## 🚀 Deployment

### 📦 **Build Variants**

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "channel": "preview"
    },
    "production": {
      "autoIncrement": true,
      "channel": "production"
    }
  }
}
```

### 🌐 **Release Process**

```bash
# Preview build for testing
eas build --platform all --profile preview

# Production build for app stores
eas build --platform all --profile production

# Submit to app stores
eas submit --platform ios
eas submit --platform android
```

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### 🛠️ **Development Workflow**

```bash
# Fork and clone
git clone https://github.com/yourusername/cinescope-movie-app.git
cd cinescope-movie-app

# Create feature branch
git checkout -b feature/movie-recommendations

# Install dependencies
npm install

# Start development
npm start

# Run tests
npm test

# Commit with conventional commits
git commit -m "feat: add movie recommendation engine"

# Push and create PR
git push origin feature/movie-recommendations
```

### 📋 **Contribution Checklist**

- [ ] **Tests** - Add tests for new features
- [ ] **Documentation** - Update README if needed
- [ ] **TypeScript** - Ensure type safety
- [ ] **Accessibility** - Include accessibility labels
- [ ] **Performance** - Consider impact on app performance

### 🎨 **Design Guidelines**

- Follow **Material Design** principles for Android
- Follow **Human Interface Guidelines** for iOS
- Use **consistent spacing** (4px, 8px, 16px, 24px)
- Maintain **high contrast** for accessibility
- Test on **multiple screen sizes**

---

## 📚 Resources

### 📖 **Documentation**
- [TMDb API Documentation](https://developers.themoviedb.org/3)
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [TailwindCSS Guide](https://tailwindcss.com/docs)

### 🎓 **Learning Resources**
- [React Query Tutorial](https://tanstack.com/query/latest/docs/react/overview)
- [React Navigation Guide](https://reactnavigation.org/docs/getting-started)
- [Reanimated Documentation](https://docs.swmansion.com/react-native-reanimated/)

### 🛠️ **Tools**
- [Expo Dev Tools](https://docs.expo.dev/workflow/development-mode/)
- [React Native Debugger](https://github.com/jhen0409/react-native-debugger)
- [Flipper](https://fbflipper.com/) - Mobile app debugger

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 CineScope Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software...
```

---

## 🙏 Acknowledgments

- **The Movie Database (TMDb)** for providing comprehensive movie data
- **Expo Team** for the incredible development platform
- **React Native Community** for navigation and gesture libraries
- **Tailwind Labs** for the amazing CSS framework
- **Open Source Contributors** who make projects like this possible

---

## 📞 Support & Community

### 💬 **Get Help**
- **GitHub Issues:** [Report bugs and request features](https://github.com/yourusername/cinescope-movie-app/issues)
- **Discussions:** [Community Q&A and ideas](https://github.com/yourusername/cinescope-movie-app/discussions)
- **Discord:** [Join our community server](https://discord.gg/cinescope)

### 📊 **Project Stats**
- **Stars:** ![GitHub stars](https://img.shields.io/github/stars/yourusername/cinescope-movie-app)
- **Forks:** ![GitHub forks](https://img.shields.io/github/forks/yourusername/cinescope-movie-app)
- **Issues:** ![GitHub issues](https://img.shields.io/github/issues/yourusername/cinescope-movie-app)
- **Contributors:** ![GitHub contributors](https://img.shields.io/github/contributors/yourusername/cinescope-movie-app)

### 🚀 **Roadmap**
- [ ] **User Accounts** with personalized recommendations
- [ ] **Watchlist** and favorites synchronization
- [ ] **Social Features** for sharing and reviews
- [ ] **Offline Mode** with downloaded content
- [ ] **TV Shows** support expansion
- [ ] **Streaming Integration** with platforms
- [ ] **AR Features** for movie posters
- [ ] **Voice Search** with Siri/Google Assistant

---

<div align="center">

**🎬 Made with passion for movie lovers worldwide**

⭐ **Star this repo** if you love discovering new movies!

[🔝 Back to top](#-cinescope---movie-catalog-app)

</div>