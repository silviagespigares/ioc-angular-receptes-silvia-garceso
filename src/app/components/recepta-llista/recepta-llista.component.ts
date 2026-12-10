
import {
  Component,
  EventEmitter,
  Input,
  Output,
  ChangeDetectionStrategy
} from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Recepta } from '../../models/recepta.model';
import { ReceptaTargetaComponent } from '../recepta-targeta/recepta-targeta.component';

@Component({
  selector: 'app-recepta-llista',
  imports: [ScrollingModule, ReceptaTargetaComponent],
  templateUrl: './recepta-llista.component.html',
  styleUrl: './recepta-llista.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReceptaLlistaComponent {
  @Input({ required: true }) receptes: Recepta[] = [];

  @Output() receptaSeleccionada = new EventEmitter<Recepta>();

  trackById(_index: number, recepta: Recepta): number {
    return recepta.id;
  }

  seleccionarRecepta(recepta: Recepta): void {
    this.receptaSeleccionada.emit(recepta);
  }
}
