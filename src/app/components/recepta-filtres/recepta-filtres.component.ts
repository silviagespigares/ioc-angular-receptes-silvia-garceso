
import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnInit,
  inject
} from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { ReceptesApiService } from '../../services/receptes-api.service';
import { termeExisteixValidator } from '../../validators/terme-existeix.validator';

interface CercaDesada {
  terme: string;
  data: number;
}

@Component({
  selector: 'app-recepta-filtres',
  imports: [ReactiveFormsModule],
  templateUrl: './recepta-filtres.component.html',
  styleUrl: './recepta-filtres.component.scss',
})
export class ReceptaFiltresComponent implements OnInit {

  @Input() categories: string[] = [];

  @Output() filtreAplicat = new EventEmitter<{
    text: string;
    categoria: string;
  }>();

  private readonly receptesApi = inject(ReceptesApiService);

  formulari!: FormGroup;
  historialCerques: string[] = [];

  private readonly clauHistorial = 'historialCercaReceptes';
  private readonly duradaHistorial = 7 * 24 * 60 * 60 * 1000;

  ngOnInit(): void {
    this.formulari = new FormGroup({
      textCerca: new FormControl('', {
        validators: [Validators.minLength(3)],
        asyncValidators: [
          termeExisteixValidator(this.receptesApi)
        ]
      }),
      categoria: new FormControl('')
    });

    this.carregarHistorial();
  }

  aplicarFiltre(): void {
    if (this.formulari.invalid || this.formulari.pending) {
      this.formulari.markAllAsTouched();
      return;
    }

    const text = String(
      this.formulari.value.textCerca ?? ''
    ).trim();

    const categoria = this.formulari.value.categoria ?? '';

    this.filtreAplicat.emit({ text, categoria });

    if (text.length >= 3) {
      this.desarCerca(text);
    }
  }

  restablirFiltres(): void {
    this.formulari.reset({
      textCerca: '',
      categoria: ''
    });

    this.filtreAplicat.emit({
      text: '',
      categoria: ''
    });
  }

  private carregarHistorial(): void {
    try {
      const dades = localStorage.getItem(this.clauHistorial);

      if (!dades) {
        this.historialCerques = [];
        return;
      }

      const historial: unknown = JSON.parse(dades);

      if (!Array.isArray(historial)) {
        this.historialCerques = [];
        return;
      }

      const ara = Date.now();

      const cerquesValides: CercaDesada[] = historial.filter(
        (element): element is CercaDesada =>
          typeof element === 'object' &&
          element !== null &&
          'terme' in element &&
          typeof element.terme === 'string' &&
          'data' in element &&
          typeof element.data === 'number' &&
          element.data <= ara &&
          ara - element.data <= this.duradaHistorial
      );

      this.desarHistorial(cerquesValides.slice(0, 5));
    } catch (error) {
      console.error('No s’ha pogut llegir l’historial:', error);
      this.historialCerques = [];
      localStorage.removeItem(this.clauHistorial);
    }
  }

  private desarCerca(terme: string): void {
    try {
      const ara = Date.now();

      const historial: CercaDesada[] = this.historialCerques
        .filter((element) => element.toLocaleLowerCase() !== terme.toLocaleLowerCase())
        .map((element) => ({
          terme: element,
          data: ara
        }));

      historial.unshift({
        terme,
        data: ara
      });

      this.desarHistorial(historial.slice(0, 5));
    } catch (error) {
      console.error('No s’ha pogut desar l’historial:', error);
    }
  }

  private desarHistorial(historial: CercaDesada[]): void {
    this.historialCerques = historial.map((element) => element.terme);

    localStorage.setItem(
      this.clauHistorial,
      JSON.stringify(historial)
    );
  }

  recuperarCerca(terme: string): void {
    this.formulari.patchValue({
      textCerca: terme
    });
  }
}
