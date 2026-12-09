
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-privat-page',
  template: `
    <section>
      <h2>Àrea privada</h2>
      <p>Aquesta secció estarà protegida amb un servei d'autenticació.</p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PrivatPageComponent {}

