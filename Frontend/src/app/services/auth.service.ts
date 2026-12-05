import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = '/api';

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    const loginData = {
      email: email,
      password: password
    };

    return this.http.post(`${this.apiUrl}/login`, loginData);
  }

  register(name: string, email: string, phone: string, password: string): Observable<any> {
    const registerData = {
      name: name,
      email: email,
      phone: phone,
      password: password
    };

    return this.http.post(`${this.apiUrl}/register`, registerData);
  }
}
