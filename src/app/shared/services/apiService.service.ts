import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '@envs/environment.development';

interface ParamsApiRequest {
  page?: number;
  filter?: string;
  endpoint?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  http = inject(HttpClient)

  loadFromApi<T>({ page, filter, endpoint }: ParamsApiRequest) {
    return this.http.get<T>(
      `${environment.apiUrl}${endpoint || 'character'}${filter || ""}`,
      {
        params: {
          page: page ?? 1
        }
      }
    )
  }
}
