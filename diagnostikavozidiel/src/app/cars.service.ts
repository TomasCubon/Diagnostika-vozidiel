import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Car } from './car.data';

@Injectable({ providedIn: 'root' })
export class CarsService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/cars';

  getCars(): Observable<Car[]> {
    return this.http.get<Car[]>(this.apiUrl);
  }

  getCar(id: string): Observable<Car> {
    return this.http.get<Car>(`${this.apiUrl}/${encodeURIComponent(id)}`);
  }

  addServiceRecord(id: string, record: { name: string; date: string; cost: string }): Observable<Car> {
    return this.http.post<Car>(
      `${this.apiUrl}/${encodeURIComponent(id)}/service-records`,
      record
    );
  }
}
