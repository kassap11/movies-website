export type Genre = 'Action' | 'Adventure' | 'Animation' | 'Comedy' | 'Crime' | 'Drama' | 'Fantasy' | 'Horror' | 'Mystery' | 'Romance' | 'Sci-Fi' | 'Thriller';

export interface Movie {
  id: number;
  title: string;
  year: number;
  genres: Genre[];
  rating: number; // 0-10
  runtimeMins: number;
  posterUrl: string;
  backdropUrl: string;
  overview: string;
}



