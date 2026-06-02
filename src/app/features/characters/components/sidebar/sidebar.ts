import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { Character } from 'src/app/features/characters/interfaces/characters.interface';
import { CharactersService } from 'src/app/features/characters/services/characters.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [],
  templateUrl: './sidebar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
  charactersService = inject(CharactersService)
  selectedStatus = signal("All")
  selectedSpecie = signal("")
  characterStatus = computed(() => this.charactersService.charactersStatus())
  charactersSpecies = computed(() => this.charactersService.charactersSpecies())
  characters = signal<Character[]>([])
  filter = effect(() => {
    const filter = `?status=${this.selectedStatus()}&species=${this.selectedSpecie() ? this.selectedSpecie() : ""}`
    this.loadCharactersByFilters(filter)
  })

  constructor() {
    this.loadCharactersByFilters()
  }

  selectStatus(status: string) {
    this.selectedStatus.set(status)
  }

  selectSpecie(specie: string) {
    this.selectedSpecie.set(specie)
  }

  loadCharactersByFilters(filter: string = "") {
    this.charactersService.loadCharacters(1, filter)
  }
}
