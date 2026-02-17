export interface Film {
  kinopoiskId: number;
  nameRu: string;
  nameEn: string;
  nameOriginal: string;
  posterUrl: string;
  posterUrlPreview: string;
  ratingKinopoisk: number;
  ratingImbd: number;
  year: String;
  type: string;
  genres: Genre[];
  countries: Country[];
  filmLength: number;
  description: string;
  ratingAgeLimits: string;
  coverUrl: string;
  ratingImdb: number;
  ratingKinopoiskVoteCount: number;
  ratingImdbVoteCount: number;
  filmId: number;
  shortDescription: string;
  ratingRfCriticsVoteCount: number;
}

export interface Genre {
  genre: string;
}

export interface Country {
  country: string;
}
