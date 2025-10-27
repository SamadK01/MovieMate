# MovieMate - Movie Discovery and Booking App

A React Native app built with TypeScript for discovering movies, watching trailers, and booking seats. The app uses The Movie Database (TMDb) API for movie data and features a modern, responsive UI.

## Features

- 🎬 **Movie Discovery**: Browse upcoming movies with beautiful cards
- 🔍 **Search**: Search for movies with debounced input
- 📱 **Movie Details**: View detailed information, genres, and overview
- 🎥 **Trailer Player**: Watch movie trailers in full-screen
- 🎫 **Seat Selection**: Interactive seat map for booking (UI only)
- 🎨 **Modern UI**: Clean, responsive design with smooth animations

## Tech Stack

- **React Native** 0.82.1
- **TypeScript** for type safety
- **React Navigation v6** for navigation
- **Axios** for API calls
- **TMDb API** for movie data
- **React Native YouTube Iframe** for trailer playback
- **React Native Vector Icons** for icons
- **React Native Linear Gradient** for gradients

## Prerequisites

- Node.js >= 20
- React Native CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. iOS Setup

```bash
cd ios && pod install && cd ..
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
TMDB_API_KEY=your_tmdb_api_key_here
```

To get a TMDb API key:
1. Visit [TMDb](https://www.themoviedb.org/settings/api)
2. Create an account
3. Request an API key
4. Add the key to your `.env` file

### 4. Run the App

#### iOS
```bash
npm run ios
```

#### Android
```bash
npm run android
```

#### Both Platforms
```bash
npm run run:all
```

## Project Structure

```
src/
├── api/
│   └── tmdb.ts              # TMDb API integration
├── components/
│   ├── MovieCard.tsx        # Movie card component
│   ├── GenreTag.tsx         # Genre tag component
│   ├── SearchInput.tsx      # Search input with debounce
│   ├── SeatMap.tsx          # Seat selection component
│   ├── TrailerPlayer.tsx    # YouTube trailer player
│   └── index.ts             # Component exports
├── navigation/
│   └── AppNavigator.tsx     # Navigation configuration
├── screens/
│   ├── MovieListScreen.tsx  # Upcoming movies list
│   ├── MovieDetailScreen.tsx # Movie details
│   ├── TrailerPlayerScreen.tsx # Full-screen trailer
│   ├── SearchScreen.tsx     # Movie search
│   ├── SeatMappingScreen.tsx # Seat selection
│   └── index.ts             # Screen exports
├── types/
│   └── index.ts             # TypeScript type definitions
└── utils/                   # Utility functions
```

## Navigation Structure

- **Bottom Tabs**:
  - Home → Movie List
  - Search → Movie Search
  - Tickets → Seat Selection

- **Stack Navigation**:
  - Movie List → Movie Detail → Trailer Player
  - Search → Movie Detail
  - Tickets → Seat Selection

## API Endpoints Used

- `GET /movie/upcoming` - Get upcoming movies
- `GET /movie/{id}` - Get movie details
- `GET /movie/{id}/images` - Get movie images
- `GET /movie/{id}/videos` - Get movie videos/trailers
- `GET /search/movie` - Search movies

## Key Features Implementation

### Movie Discovery
- Fetches upcoming movies from TMDb
- Displays movies in a responsive grid
- Pull-to-refresh functionality
- Infinite scroll loading

### Search
- Debounced search input (300ms delay)
- Real-time search results
- Empty state handling

### Movie Details
- Comprehensive movie information
- Genre tags
- Runtime, rating, and release date
- Action buttons for trailer and tickets

### Trailer Player
- YouTube iframe integration
- Autoplay functionality
- Auto-close on video end
- Full-screen modal presentation

### Seat Selection
- Interactive seat map
- Different seat types (Regular, VIP, Unavailable)
- Real-time price calculation
- Selection state management

## Styling

The app uses a consistent design system with:
- Primary color: #E50914 (Netflix red)
- Typography: System fonts with proper hierarchy
- Spacing: 8px grid system
- Shadows and elevation for depth
- Responsive layouts for different screen sizes

## Development

### Code Quality
- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Modular component architecture

### Performance
- FlatList for efficient list rendering
- Image optimization
- Debounced search input
- Lazy loading for movie lists

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is for educational purposes. Please respect TMDb's terms of service when using their API.

## Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `npx react-native start --reset-cache`
2. **iOS build issues**: Clean and rebuild with `cd ios && xcodebuild clean && cd ..`
3. **Android build issues**: Clean with `cd android && ./gradlew clean && cd ..`
4. **API key issues**: Ensure your `.env` file is properly configured

### Getting Help

- Check React Native documentation
- Review TMDb API documentation
- Check GitHub issues for similar problems