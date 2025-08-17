// Strict union types based on Rick & Morty API schema
export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';
export type CharacterGender = 'Female' | 'Male' | 'Genderless' | 'unknown';

export interface Location {
  name: string;
}

export interface Origin {
  name: string;
}

export interface Character {
  id: string;
  name: string;
  status: CharacterStatus;
  species: string;
  type: string;
  gender: CharacterGender;
  image: string;
  origin: Origin;
  location: Location;
}

export interface CharactersInfo {
  count: number;
  pages: number;
  next: number | null;
  prev: number | null;
}

export interface CharactersResponse {
  characters: {
    info: CharactersInfo;
    results: Character[];
  };
}

export interface GetCharactersVariables {
  page?: number;
}