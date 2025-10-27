// Environment configuration
// Copy this file to .env in the root directory and add your TMDb API key

export const ENV_CONFIG = {
  TMDB_API_KEY: process.env.TMDB_API_KEY || 'your-api-key-here',
  TMDB_BASE_URL: 'https://api.themoviedb.org/3',
  IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
};

// Instructions for setup:
// 1. Create a .env file in the root directory
// 2. Add: TMDB_API_KEY=your_actual_api_key_here
// 3. Get your API key from: https://www.themoviedb.org/settings/api
