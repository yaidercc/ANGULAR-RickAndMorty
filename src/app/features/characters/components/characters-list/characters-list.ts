import { ChangeDetectionStrategy, Component, ElementRef, inject, input, viewChild } from '@angular/core';
import { CharacterItem } from '../character-item/character-item';
import { CharactersService } from '../../services/characters.service';
import { Character } from '../../interfaces/characters.interface';

@Component({
  selector: 'app-characters-list',
  standalone: true,
  imports: [CharacterItem],
  templateUrl: './characters-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharactersList {
  characterList = input.required<Character[]>();
  charactersService = inject(CharactersService)

  scrollDivRef = viewChild<ElementRef<HTMLDivElement>>('groupDiv');

  onScroll() {
    const scrollDiv = this.scrollDivRef()?.nativeElement
    if (!scrollDiv) return;

    const { scrollTop, scrollHeight, clientHeight } = scrollDiv;

    const isAtBottom = scrollTop + clientHeight + 300 >= scrollHeight;

    if (isAtBottom) {
      // alert("Cargar más personajes")
      console.log("llego?");
      
      this.charactersService.loadCharacters().subscribe();
    }

  }
}
