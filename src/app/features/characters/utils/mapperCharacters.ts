import { Character } from "../interfaces/characters.interface";
import { CharacterApi } from "../interfaces/charactersApi.interfaces";
import { CharactersService } from '../services/characters.service';

export class CharacterMapper {
    static toCharacter(characterApi: CharacterApi): Character {
        return {
            id: characterApi.id,
            name: characterApi.name,
            species: characterApi.species,
            image: characterApi.image,
            status: `status-${characterApi.status.toLowerCase()}`
        }
    }

    static toCharacterList(charactersApi: CharacterApi[]): Character[] {
        return charactersApi.map(characterApi => this.toCharacter(characterApi))
    }
}