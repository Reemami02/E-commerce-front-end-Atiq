import { inject, Service } from '@angular/core';
import { env } from '../../../../environments/env';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, tap } from 'rxjs';
import { IAuthResponse, IDecodedToken, ILoginData, ISignupData } from '../model/auth.model';
import { IResponse } from '../model/response.interface';
import { jwtDecode } from 'jwt-decode';

@Service()
export class AuthServiceTs {
  private loginData = new BehaviorSubject<IDecodedToken | null>(null);
  private _apiURL = env.apiURL + 'auth/';
  private _http = inject(HttpClient);
  private _router = inject(Router);

  constructor() {
    this.checkIfLogedIn();
  }

  getTokenAfterCheck() {
    const token = this.getToken();
    if (token) {
      const decoded = this.decodeToken(token);
      if (decoded && decoded.exp * 1000 > Date.now()) {
        return token;
      }
    }
    this.deleteToken();
    this.loginData.next(null);

    return null;
  }

  checkIfLogedIn() {
    const token = this.getTokenAfterCheck();
    if (token) {
      const decoded = this.decodeToken(token);
      if (decoded) {
        if (decoded.exp * 1000 > Date.now()) {
          this.loginData.next(decoded);
        }
      }
    }
  }

  checkIfLogedInWithRole(role: string) {
    const token = this.getTokenAfterCheck();
    if (token) {
      const decoded = this.decodeToken(token);
      if (decoded) {
        if (decoded.exp * 1000 > Date.now()) {
          if (role === decoded.role) {
            return true;
          }
        }
      }
    }
    return false;
  }

  getUserData() {
    return this.loginData.asObservable();
  }
  logout() {
    this.deleteToken();
    this.loginData.next(null);
    this._router.navigate(['/login']);
  }
  private setLoginData(data: IDecodedToken | null) {
    this.loginData.next(data);
  }
  login(loginData: ILoginData) {
    return this._http.post<IAuthResponse>(this._apiURL + 'login', loginData).pipe(
      tap((res) => {
        const token = res.token;
        this.storeToken(token);
        const decoded = this.decodeToken(token);
        if (decoded) {
          this.setLoginData(decoded);
          if (decoded.role == 'admin') {
            this._router.navigate(['/dashboard']);
          } else {
            this._router.navigate(['/home']);
          }
        }
      }),
    );
  }

  register(signupData: ISignupData) {
    return this._http.post<IAuthResponse>(this._apiURL + 'register', signupData).pipe(
      tap((res) => {
        const token = res.token;
        this.storeToken(token);
        const decoded = this.decodeToken(token);
        if (decoded) {
          this.setLoginData(decoded);
          if (decoded.role == 'admin') {
            this._router.navigate(['/dashboard']);
          } else {
            this._router.navigate(['/home']);
          }
        }
      }),
    );
  }
  // admin creates another admin (does not touch the current session)
  registerAdmin(signupData: ISignupData) {
    return this._http.post<IAuthResponse>(this._apiURL + 'registerAdmin', signupData);
  }

  private tokenKey = 'token';

  private storeToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  private deleteToken() {
    localStorage.removeItem(this.tokenKey);
  }

  private getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  private decodeToken(token: string): IDecodedToken | null {
    try {
      const decoded = jwtDecode<IDecodedToken>(token);
      return decoded;
    } catch {
      return null;
    }
  }
}
