import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  private readonly _HttpClient= inject(HttpClient)
  private readonly _platformId = inject(PLATFORM_ID)
  constructor() { }
setRegisterForm(data:object):Observable<any>{
  return this._HttpClient.post(`${environment.baseUrl}/api/Account/register`,data)

}
setloginForm(data:object):Observable<any>{
  return this._HttpClient.post(`${environment.baseUrl}/api/Account/login`,data)

}

//////for the local storage 
// في الـ Service
private getLocalStorage(key: string): string | null {
  if (isPlatformBrowser(this._platformId)) {
    return localStorage.getItem(key);
  }
  return null;
}
}
