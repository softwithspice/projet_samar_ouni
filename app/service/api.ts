import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Medina } from '../components/medina/medina';

@Injectable({
  providedIn: 'root',
})
export class Api {
    private readonly http = inject(HttpClient);
  getapi(lat: number, lon: number): Observable<any> {
    return this.http.get<any>(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=239d746dc852766e37c3c7c1fd37411e`);
  }
}
