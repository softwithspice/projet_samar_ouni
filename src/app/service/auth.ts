import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AdminLogin } from '../admin-login';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly http = inject(HttpClient);
  private url = "http://localhost:3000/admins";
  getAdmins(): Observable<AdminLogin[]> {
    return this.http.get<AdminLogin[]>(this.url);
  }

  login(username: string, pwd: string): Observable<boolean> {
   const connected=false;
          
          if (connected) {
            localStorage.setItem("state", "connected");
          } else {
            localStorage.setItem("state", "disconnected");
          }

return of (connected);
      }


  logout() {
    localStorage.setItem('state', 'disconnected');
  }
}
