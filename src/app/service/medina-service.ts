import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, of} from 'rxjs';
import { Commentaire, SiteArcheologique } from '../site-archeologique';

const url = "http://localhost:3000/medinas";

@Injectable({
  providedIn: 'root',
})
export class MedinaService {

  private readonly http = inject(HttpClient);
  getMedinas(): Observable<SiteArcheologique[]> {
    return this.http.get<SiteArcheologique[]>(url);
  }addComment(c:Commentaire):Observable<Commentaire>{
return (this.http.post<Commentaire>(url, c));
}

}
