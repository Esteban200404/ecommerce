import { Component, ElementRef, computed, effect, inject, input, output, signal } from '@angular/core';
import { LucideAngularModule, Pencil, Search, Trash2 } from 'lucide-angular';
import { AnimationService } from '../../../core/services/animation.service';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';
import { TableColumn } from './table-column.model';

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [LucideAngularModule, StatusBadgeComponent],
  templateUrl: './data-table.component.html',
})
export class DataTableComponent<T extends Record<string, any> = any> {
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly columns = input.required<TableColumn<T>[]>();
  readonly data = input.required<T[]>();
  readonly searchable = input<boolean>(true);
  readonly searchPlaceholder = input<string>('Buscar...');
  readonly searchKeys = input<string[]>([]);
  readonly emptyMessage = input<string>('No se encontraron registros.');
  readonly showActions = input<boolean>(true);
  readonly showDelete = input<boolean>(true);
  readonly editTitle = input<string>('Editar');

  readonly edit = output<T>();
  readonly delete = output<T>();

  protected readonly searchTerm = signal('');
  protected readonly SearchIcon = Search;
  protected readonly EditIcon = Pencil;
  protected readonly DeleteIcon = Trash2;

  protected readonly filteredData = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const list = this.data();
    if (!term) return list;

    const keys = this.searchKeys().length
      ? this.searchKeys()
      : this.columns().flatMap((c) => (c.subKey ? [c.key, c.subKey] : [c.key]));

    return list.filter((row) =>
      keys.some((k) => {
        const val = row[k];
        return val !== null && val !== undefined && String(val).toLowerCase().includes(term);
      })
    );
  });

  constructor() {
    effect(() => {
      // Dispara animación sutil de filas cuando cambia la lista mostrada
      this.filteredData();
      setTimeout(() => this.animation.animateTableRows(this.host.nativeElement));
    });
  }

  protected getValue(row: T, col: TableColumn<T>): string {
    if (col.formatter) {
      return col.formatter(row);
    }
    const val = row[col.key];
    return val === null || val === undefined ? '—' : String(val);
  }

  protected trackRow(index: number, row: T): any {
    return row['id'] ?? index;
  }
}
