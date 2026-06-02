import { inject, Injectable, signal } from '@angular/core';
import { delay, firstValueFrom, tap } from 'rxjs';
import { ApiService } from 'src/app/shared/services/apiService.service';
import { LocationMapper } from '../utils/mapper';
import { LocationsApi } from '../interfaces/locationsApi.interface';
import { Location } from '../interfaces/locations.interface';
import { Character } from '../../characters/interfaces/characters.interface';
import { CharacterApi, CharactersResponse } from '../../characters/interfaces/charactersApi.interfaces';
import { CharacterMapper } from '../../characters/utils/mapperCharacters';

@Injectable({
  providedIn: 'root',
})
export class LocationsService {
  apiService = inject(ApiService)
  locations = signal<Location[]>([])
  location = signal<string>("")
  page = signal(1)
  residents = signal<Character[]>([])
  constructor() {
    this.loadLocations().subscribe()
  }

  loadLocations() {
    return this.apiService.loadFromApi<LocationsApi>({ endpoint: "location" })
      .pipe(
        tap(response => {
          this.locations.set(LocationMapper.toLocationList(response.results))
           this.page.update(current => current + 1)
        })
      )
  }

  async loadResidents(residentsUrls: string[]) {
    this.residents.set([])
    for (let i = 0; i < residentsUrls.length; i++) {
      const url = residentsUrls[i]
      await firstValueFrom(this.apiService.http.get<CharacterApi>(url)
        .pipe(
          tap(response => {
            this.residents.update(residents => [...residents, CharacterMapper.toCharacter(response)])
          })
        ))
      await delay(1000);
    }
  }
}
