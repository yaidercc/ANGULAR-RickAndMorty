import { Component, inject } from '@angular/core';
import { CharactersList } from "../../components/characters-list/characters-list";
import { CharactersService } from '../../services/characters.service';
import { Sidebar } from '../../components/sidebar/sidebar';


@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [ CharactersList, Sidebar],
  templateUrl: './characters.html'
})
export default class Characters { 
  charactersService = inject(CharactersService);

  constructor(){
    this.charactersService.loadCharacters()
  }
}
