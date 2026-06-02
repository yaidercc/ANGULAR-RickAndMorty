import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { CharactersService } from 'src/app/features/characters/services/characters.service';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar { 
  characterService = inject(CharactersService)
}
