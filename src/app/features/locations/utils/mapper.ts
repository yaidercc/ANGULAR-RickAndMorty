import { Location } from '../interfaces/locations.interface';
import { LocationApi } from '../interfaces/locationsApi.interface';

export class LocationMapper {
    static toLocation(locationApi: LocationApi): Location {
        return {
            name: locationApi.name,
            type: locationApi.type,
            dimension: locationApi.dimension,
            residents: locationApi.residents
        }
    }

    static toLocationList(locationsApi: LocationApi[]): Location[] {
        return locationsApi.map(locationApi => this.toLocation(locationApi))
    }
}