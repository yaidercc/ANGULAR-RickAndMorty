import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Character } from '../../interfaces/characters.interface';

@Component({
  selector: 'app-character-item',
  standalone: true,
  imports: [],
  templateUrl: './character-item.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterItem { 
  character = input.required<Character>()
}
