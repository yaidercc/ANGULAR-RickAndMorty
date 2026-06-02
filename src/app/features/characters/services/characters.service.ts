import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '@envs/environment.development';
import { delay, firstValueFrom, tap } from 'rxjs';
import { CharacterApi, CharactersResponse } from '../interfaces/charactersApi.interfaces';
import { Character } from '../interfaces/characters.interface';
import { CharacterMapper } from '../utils/mapperCharacters';
import { ApiService } from 'src/app/shared/services/apiService.service';
interface CharacterInfo {
  label: string;
  color?: string;
  count: number;
  filter?: string
}



@Injectable({
  providedIn: 'root'
})
export class CharactersService {
  characters = signal<Character[]>([]);
  http = inject(HttpClient)
  apiService = inject(ApiService)
  charactersSpecies = signal<CharacterInfo[]>([])
  page = signal(1)
  charactersStatus = signal<CharacterInfo[]>([
    {
      label: "All",
      color: "#97C459",
      count: 0,
      filter: ""
    },
    {
      label: "Alive",
      color: "#97C459",
      count: 0,
      filter: "?status=alive"
    },
    {
      label: "unknown",
      color: "#6b8a5a",
      count: 0,
      filter: "?status=unknown"
    },
    {
      label: "Dead",
      color: "#E24B4A",
      count: 0,
      filter: "?status=dead"
    }
  ])

  constructor(
  ) {
    this.buildCharacterStats()
  }

  loadCharacters(page?: number, filter: string = "") {
    // console.log(this.page());
    
    return this.apiService.loadFromApi<CharactersResponse>({ page:page ?? this.page(), filter, endpoint: "character" })
      .pipe(tap(response => {
        console.log(this.page());
        this.characters.update((current) => [...current, ...CharacterMapper.toCharacterList(response.results)]);
        this.page.update(current => current + 1);
      }))
  }

  buildCharactersSpecies(charactersInfo: CharacterApi[]) {
    const speciesMap = charactersInfo.reduce((acc, character) => {
      acc.set(
        character.species,
        (acc.get(character.species) || 0) + 1
      );
      return acc;
    }, new Map<string, number>());
    const speciesStats: CharacterInfo[] = Array.from(
      speciesMap,
      ([label, count]) => ({
        label,
        count
      })
    );

    this.charactersSpecies.set(speciesStats)
  }


  async buildCharacterStats() {
    const first = await firstValueFrom(this.loadCharacters(1));

    const totalPages = first.info.pages;
    let all = [...first.results];

    for (let page = 2; page <= totalPages; page++) {
      await delay(1000);
      const res = await firstValueFrom(this.apiService.loadFromApi<CharactersResponse>({ page, endpoint: "character" }));
      all = [...all, ...res.results];
    }
    this.buildCharactersSpecies(all)


    all.forEach((character) => {
      this.charactersStatus.update((current) => {
        current = current.map((item) => {
          if (item.label === character.status || item.label === "All") {
            item.count += 1
          }
          return item
        })
        return current;
      })
    })



    return null;
  }
}
