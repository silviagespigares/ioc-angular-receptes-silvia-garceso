
import {
  Component,
  OnInit,
  inject,
  ChangeDetectionStrategy
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Recepta } from '../../models/recepta.model';
import { ReceptesApiService } from '../../services/receptes-api.service';
import { ReceptaLlistaComponent } from '../../components/recepta-llista/recepta-llista.component';
import { ReceptaFiltresComponent } from '../../components/recepta-filtres/recepta-filtres.component';

@Component({
  selector: 'app-receptes-page',
  imports: [ReceptaLlistaComponent, ReceptaFiltresComponent],
  templateUrl: './receptes-page.component.html',
  styleUrl: './receptes-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReceptesPageComponent implements OnInit {
  readonly receptesApi = inject(ReceptesApiService);

  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  receptes: Recepta[] = [];
  textCerca = '';
  categoriaSeleccionada = '';
  missatgeCreacio = '';

  ngOnInit(): void {
    // Recuperar els filtres de l'adreça URL
    this.route.queryParamMap.subscribe((params) => {
      this.textCerca = params.get('q') ?? '';
      this.categoriaSeleccionada = params.get('categoria') ?? '';
    });

    // Carregar les receptes de l'API
    this.receptesApi.obtenirReceptes().subscribe({
      next: (receptes) => {
        this.receptes = receptes;
      },
      error: (error) => {
        console.error('Error en carregar les receptes:', error);
      }
    });
  }

  get categories(): string[] {
    return [...new Set(this.receptes.map((recepta) => recepta.categoria))];
  }

  get receptesFiltrades(): Recepta[] {
    return this.receptes.filter((recepta) => {
      const text = this.textCerca.toLocaleLowerCase();

      const coincideixText =
        recepta.nom.toLocaleLowerCase().includes(text) ||
        recepta.descripcio.toLocaleLowerCase().includes(text);

      const coincideixCategoria =
        !this.categoriaSeleccionada ||
        recepta.categoria === this.categoriaSeleccionada;

      return coincideixText && coincideixCategoria;
    });
  }

  // Actualitzar els filtres i conservar-los a l'URL
  aplicarFiltre(filtre: { text: string; categoria: string }): void {
    this.textCerca = filtre.text;
    this.categoriaSeleccionada = filtre.categoria;

    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: filtre.text || null,
        categoria: filtre.categoria || null
      },
      queryParamsHandling: 'merge'
    });
  }

  seleccionarRecepta(recepta: Recepta): void {
    void this.router.navigate(['/receptes', recepta.id]);
  }

  reintentarCarrega(): void {
    this.receptesApi.reintentar();
  }

  crearReceptaProva(): void {
    const novaRecepta: Omit<Recepta, 'id'> = {
      nom: 'Coca de recapte EAC3',
      descripcio: 'Coca casolana amb verdures escalivades.',
      categoria: 'plats principals',
      dataCreacio: new Date().toISOString().slice(0, 10),
      tempsPreparacio: 45,
      destacada: false
    };

    this.missatgeCreacio = '';

    this.receptesApi.crearRecepta(novaRecepta).subscribe({
      next: (receptaCreada) => {
        this.receptes = [...this.receptes, receptaCreada];
        this.missatgeCreacio = 'Recepta creada correctament a l’API.';
      },
      error: (error) => {
        console.error('Error en crear la recepta:', error);
        this.missatgeCreacio = 'No s’ha pogut crear la recepta.';
      }
    });
  }
}
