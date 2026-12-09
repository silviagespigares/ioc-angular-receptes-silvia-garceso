
import {
  Component,
  ChangeDetectionStrategy,
  inject
} from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map, switchMap } from 'rxjs';
import { ReceptesApiService } from '../../services/receptes-api.service';

@Component({
  selector: 'app-detall-recepta-page',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './detall-recepta-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DetallReceptaPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly receptesApi = inject(ReceptesApiService);

  readonly recepta$ = this.route.paramMap.pipe(
    switchMap((params) => {
      const id = Number(params.get('id'));

      if (!Number.isInteger(id) || id <= 0) {
        return this.receptesApi.obtenirReceptaPerId(-1);
      }

      return this.receptesApi.obtenirReceptaPerId(id);
    })
  );

  readonly pestanya$ = this.route.queryParamMap.pipe(
    map((params) => {
      const tab = params.get('tab');

      return ['detall', 'temps', 'data'].includes(tab ?? '')
        ? tab!
        : 'detall';
    })
  );

  canviarPestanya(pestanya: string): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: pestanya },
      queryParamsHandling: 'merge'
    });
  }
}
