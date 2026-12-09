
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  template: `
    <section class="login">
      <h2>Iniciar sessió</h2>

      <p>Accés simulat a l'àrea privada.</p>

      <form (ngSubmit)="iniciarSessio()">
        <p>
          <label for="usuari">Usuari</label>
          <input
            id="usuari"
            name="usuari"
            type="text"
            [(ngModel)]="usuari"
            required
          />
        </p>

        <p>
          <label for="contrasenya">Contrasenya</label>
          <input
            id="contrasenya"
            name="contrasenya"
            type="password"
            [(ngModel)]="contrasenya"
            required
          />
        </p>

        <button type="submit">Iniciar sessió</button>
      </form>

      @if (error) {
        <p role="alert">{{ error }}</p>
      }

      <p><small>Credencials de prova: admin / receptes123</small></p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginPageComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  usuari = '';
  contrasenya = '';
  error = '';

  iniciarSessio(): void {
    this.error = '';

    const correcte = this.auth.iniciarSessio(
      this.usuari,
      this.contrasenya
    );

    if (!correcte) {
      this.error = 'Usuari o contrasenya incorrectes.';
      return;
    }

    const returnUrl =
      this.route.snapshot.queryParamMap.get('returnUrl') || '/privat';

    const destinacio =
      returnUrl.startsWith('/') && !returnUrl.startsWith('//')
        ? returnUrl
        : '/privat';

    void this.router.navigateByUrl(destinacio);
  }
}
