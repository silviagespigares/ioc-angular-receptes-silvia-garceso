
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-favorits-page',
  template: `
    <section>
      <h2>Les meves receptes favorites</h2>
      <p>Aquí podràs consultar les receptes que hagis desat com a favorites.</p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FavoritsPageComponent {}
