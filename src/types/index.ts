// Movie and API related types
export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  adult: boolean;
  original_language: string;
  original_title: string;
  popularity: number;
  video: boolean;
  genre_ids: number[];
}

export interface Genre {
  id: number;
  name: string;
}

export interface MovieDetails extends Movie {
  genres: Genre[];
  runtime: number;
  status: string;
  tagline: string;
  budget: number;
  revenue: number;
  homepage: string;
  imdb_id: string;
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
  spoken_languages: SpokenLanguage[];
}

export interface ProductionCompany {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface SpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface MovieImage {
  aspect_ratio: number;
  height: number;
  iso_639_1: string | null;
  file_path: string;
  vote_average: number;
  vote_count: number;
  width: number;
}

export interface MovieImages {
  backdrops: MovieImage[];
  logos: MovieImage[];
  posters: MovieImage[];
}

export interface Video {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  key: string;
  name: string;
  official: boolean;
  published_at: string;
  site: string;
  size: number;
  type: string;
}

export interface MovieVideos {
  id: number;
  results: Video[];
}

export interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface SearchParams {
  query: string;
  page?: number;
  include_adult?: boolean;
  language?: string;
  primary_release_year?: number;
  region?: string;
  year?: number;
}

// Navigation types
export type RootStackParamList = {
  MainTabs: undefined;
  MovieDetail: { movieId: number };
  TrailerPlayer: { movieId: number };
};

export type MainTabParamList = {
  Dashboard: undefined;
  Watch: undefined;
  MediaLibrary: undefined;
  Tickets: { movieId?: number };
};

export type HomeStackParamList = {
  Watch: undefined;
  MediaLibrary: undefined;
  MovieDetail: { movieId: number };
  TrailerPlayer: { movieId: number };
};

// Seat mapping types
export interface Seat {
  id: string;
  row: string;
  number: number;
  type: 'regular' | 'vip' | 'unavailable';
  isSelected: boolean;
  price: number;
}

export interface SeatMap {
  rows: Seat[][];
  totalPrice: number;
  selectedSeats: Seat[];
}

// Component props types
export interface MovieCardProps {
  movie: Movie;
  onPress: (movieId: number) => void;
}

export interface GenreTagProps {
  genre: Genre;
}

export interface SearchInputProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export interface SeatMapProps {
  seats: SeatMap;
  onSeatSelect: (seat: Seat) => void;
  onProceedToPay: () => void;
}

export interface TrailerPlayerProps {
  movieId: number;
  onClose: () => void;
}
