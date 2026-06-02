import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CharactersList } from '../characters/components/characters-list/characters-list';
import { LocationList } from './components/location-list/location-list';
import { LocationsService } from './services/locations.service';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [CharactersList, LocationList],
  templateUrl: './locations.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Locations {
  locationService = inject(LocationsService);
}
