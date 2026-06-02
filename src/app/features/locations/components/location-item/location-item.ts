import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Location } from '../../interfaces/locations.interface';
import { LocationsService } from '../../services/locations.service';

@Component({
  selector: 'app-location-item',
  standalone: true,
  imports: [],
  templateUrl: './location-item.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LocationItem {
  location = input.required<Location>()
  locationService = inject(LocationsService);

  loadResidents() {
    this.locationService.loadResidents(this.location().residents)
    this.locationService.location.set(this.location().name)
  }
}
