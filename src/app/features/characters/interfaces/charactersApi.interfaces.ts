export interface CharactersResponse {
    info: Info;
    results: CharacterApi[];
}

export interface Info {
    count: number;
    pages: number;
    next: string;
    prev: null;
}

export interface CharacterApi {
    id: number;
    name: string;
    status: string;
    species: string;
    type: string;
    gender: string;
    origin: CharacterApiLocation;
    location: CharacterApiLocation;
    image: string;
    episode: string[];
    url: string;
    created: Date;
}

export interface CharacterApiLocation {
    name: string;
    url: string;
}