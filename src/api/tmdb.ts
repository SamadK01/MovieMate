import axios from 'axios';
import { TMDB_API_KEY } from '@env';
import { 
  Movie, 
  MovieDetails, 
  MovieImages, 
  MovieVideos, 
  TMDBResponse, 
  SearchParams 
} from '../types';

const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = TMDB_API_KEY || '53b5be919d9b70c88fb1629e2984e105';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  params: {
    api_key: API_KEY,
  },
});

// Image base URLs
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';
export const POSTER_SIZE = 'w500';
export const BACKDROP_SIZE = 'w1280';

// API functions
export const tmdbApi = {
  // Get upcoming movies
  getUpcomingMovies: async (page: number = 1): Promise<TMDBResponse<Movie>> => {
    try {
      const response = await api.get('/movie/upcoming', {
        params: { page }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching upcoming movies:', error);
      throw error;
    }
  },

  // Get movie details
  getMovieDetails: async (movieId: number): Promise<MovieDetails> => {
    try {
      const response = await api.get(`/movie/${movieId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching movie details:', error);
      throw error;
    }
  },

  // Get movie images
  getMovieImages: async (movieId: number): Promise<MovieImages> => {
    try {
      const response = await api.get(`/movie/${movieId}/images`);
      return response.data;
    } catch (error) {
      console.error('Error fetching movie images:', error);
      throw error;
    }
  },

  // Get movie videos (trailers)
  getMovieVideos: async (movieId: number): Promise<MovieVideos> => {
    try {
      const response = await api.get(`/movie/${movieId}/videos`);
      return response.data;
    } catch (error) {
      console.error('Error fetching movie videos:', error);
      throw error;
    }
  },

  // Search movies
  searchMovies: async (params: SearchParams): Promise<TMDBResponse<Movie>> => {
    try {
      const response = await api.get('/search/movie', {
        params: {
          query: params.query,
          page: params.page || 1,
          include_adult: params.include_adult || false,
          language: params.language || 'en-US',
          primary_release_year: params.primary_release_year,
          region: params.region,
          year: params.year,
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching movies:', error);
      throw error;
    }
  },
};

// Helper functions for image URLs
export const getPosterUrl = (posterPath: string | null): string => {
  if (!posterPath) return '';
  return `${IMAGE_BASE_URL}/${POSTER_SIZE}${posterPath}`;
};

export const getBackdropUrl = (backdropPath: string | null): string => {
  if (!backdropPath) return '';
  return `${IMAGE_BASE_URL}/${BACKDROP_SIZE}${backdropPath}`;
};

export const getProfileUrl = (profilePath: string | null): string => {
  if (!profilePath) return '';
  return `${IMAGE_BASE_URL}/w185${profilePath}`;
};
