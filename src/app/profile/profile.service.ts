import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';



@Injectable({ providedIn: 'root' })
export class ProfileService {
  constructor(private http: HttpClient) {
  }

  public sendContact(message: ContactMessage): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/contact`, message);
  }
}

export interface ContactMessage {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  topic: string;
}
