import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LocationItem } from '../location-item/location-item';
import { LocationsService } from '../../services/locations.service';

@Component({
  selector: 'app-location-list',
  standalone: true,
  imports: [LocationItem],
  templateUrl: './location-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LocationList {
  locationService = inject(LocationsService);
}
