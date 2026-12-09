
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _autenticat = signal(false);
  readonly autenticat = this._autenticat.asReadonly();

  iniciarSessio(usuari: string, contrasenya: string): boolean {
    if (usuari === 'admin' && contrasenya === 'receptes123') {
      this._autenticat.set(true);
      return true;
    }

    return false;
  }

  tancarSessio(): void {
    this._autenticat.set(false);
  }
}
