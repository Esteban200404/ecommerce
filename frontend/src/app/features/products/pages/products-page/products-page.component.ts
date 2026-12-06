import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideAngularModule, Pencil, Search, Trash2 } from 'lucide-angular';
import { AnimationService } from '../../../../core/services/animation.service';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { CategoryResponse } from '../../../categories/models/category.model';
import { CategoryService } from '../../../categories/services/category.service';
import { TypeResponse } from '../../../types/models/type.model';
import { TypeService } from '../../../types/services/type.service';
import { UnitMeasurementResponse } from '../../../unit-measurements/models/unit-measurement.model';
import { UnitMeasurementService } from '../../../unit-measurements/services/unit-measurement.service';
import { ProductResponse } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [ReactiveFormsModule, LucideAngularModule, PageHeaderComponent, StatusBadgeComponent, ModalComponent],
  template: `
    <div class="space-y-6">
      <app-page-header
        eyebrow="Catálogo"
        title="Productos"
        subtitle="Administra referencias, relaciones de catálogo y rangos de stock."
        actionLabel="Nuevo producto"
        (actionClick)="openCreate()"
      />

      <div class="anim-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="relative w-full sm:max-w-sm">
          <lucide-icon [img]="SearchIcon" [size]="16" class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input
            type="text"
            [value]="searchTerm()"
            (input)="searchTerm.set($any($event.target).value)"
            placeholder="Buscar por código, nombre o categoría..."
            class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 pl-10 pr-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none transition-all"
          />
        </div>
        <p class="text-xs text-[var(--text-secondary)]">{{ filteredItems().length }} registro(s)</p>
      </div>

      <div class="anim-fade-up overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="bg-[var(--bg-surface)]/75 border-b border-[var(--border-subtle)] text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              <tr>
                <th class="px-5 py-3.5">Código</th>
                <th class="px-5 py-3.5">Producto</th>
                <th class="px-5 py-3.5">Categoría / Tipo</th>
                <th class="px-5 py-3.5">Unidad</th>
                <th class="px-5 py-3.5">Stock Min / Max</th>
                <th class="px-5 py-3.5">Estado</th>
                <th class="px-5 py-3.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-subtle)]">
              @for (item of filteredItems(); track item.id) {
                <tr class="anim-row hover:bg-[var(--bg-surface)]/45 transition-colors">
                  <td class="px-5 py-4 font-mono text-xs text-[var(--accent-cta)] font-semibold">{{ item.code }}</td>
                  <td class="px-5 py-4">
                    <p class="font-medium text-[var(--text-primary)]">{{ item.name }}</p>
                    <p class="text-xs text-[var(--text-secondary)] max-w-xs truncate">{{ item.description }}</p>
                  </td>
                  <td class="px-5 py-4">
                    <p class="text-xs font-medium text-[var(--text-primary)]">{{ item.categoryName }}</p>
                    <p class="text-xs text-[var(--text-secondary)]">{{ item.typeName }}</p>
                  </td>
                  <td class="px-5 py-4 text-xs text-[var(--text-secondary)]">{{ item.unitMeasurementName }}</td>
                  <td class="px-5 py-4 text-xs font-medium text-[var(--text-primary)]">
                    {{ item.minStock }} / {{ item.maxStock }}
                  </td>
                  <td class="px-5 py-4"><app-status-badge [active]="item.status" /></td>
                  <td class="px-5 py-4">
                    <div class="flex items-center justify-end gap-1.5">
                      <button type="button" (click)="openEdit(item)" class="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors cursor-pointer" title="Editar">
                        <lucide-icon [img]="EditIcon" [size]="15" />
                      </button>
                      <button type="button" (click)="deleteItem(item.id)" class="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer" title="Eliminar">
                        <lucide-icon [img]="DeleteIcon" [size]="15" />
                      </button>
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="7" class="px-5 py-12 text-center text-sm text-[var(--text-secondary)]">No se encontraron productos.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      @if (modalOpen()) {
        <app-modal [title]="editingId() ? 'Editar producto' : 'Nuevo producto'" subtitle="Campos correspondientes a la entidad Products." (closed)="closeModal()">
          <form [formGroup]="form" (ngSubmit)="save()" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Código</label>
                <input type="text" formControlName="code" placeholder="PRD-005" class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3.5 py-2.5 text-sm focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none" />
              </div>
              <div class="space-y-1.5">
                <label class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Nombre</label>
                <input type="text" formControlName="name" class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3.5 py-2.5 text-sm focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none" />
              </div>
            </div>

            <div class="space-y-1.5">
              <label class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Descripción</label>
              <textarea rows="2" formControlName="description" class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3.5 py-2.5 text-sm focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none"></textarea>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div class="space-y-1.5">
                <label class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Categoría</label>
                <select formControlName="categoryId" class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3 py-2.5 text-sm focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none">
                  @for (cat of categories(); track cat.id) {
                    <option [ngValue]="cat.id">{{ cat.name }}</option>
                  }
                </select>
              </div>
              <div class="space-y-1.5">
                <label class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Tipo</label>
                <select formControlName="typeId" class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3 py-2.5 text-sm focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none">
                  @for (t of types(); track t.id) {
                    <option [ngValue]="t.id">{{ t.name }}</option>
                  }
                </select>
              </div>
              <div class="space-y-1.5">
                <label class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Unidad</label>
                <select formControlName="unitMeasurementId" class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3 py-2.5 text-sm focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none">
                  @for (u of units(); track u.id) {
                    <option [ngValue]="u.id">{{ u.name }}</option>
                  }
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Stock Mínimo</label>
                <input type="text" formControlName="minStock" class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3.5 py-2.5 text-sm focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none" />
              </div>
              <div class="space-y-1.5">
                <label class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Stock Máximo</label>
                <input type="text" formControlName="maxStock" class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3.5 py-2.5 text-sm focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none" />
              </div>
            </div>

            <label class="flex items-center gap-2.5 text-sm text-[var(--text-primary)] cursor-pointer select-none">
              <input type="checkbox" formControlName="status" class="h-4 w-4 accent-[var(--accent-cta)] rounded" />
              <span>Producto activo</span>
            </label>

            <div class="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--border-subtle)]">
              <button type="button" (click)="closeModal()" class="rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] cursor-pointer">Cancelar</button>
              <button type="submit" [disabled]="form.invalid" class="rounded-xl bg-[var(--accent-cta)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-cta-hover)] disabled:opacity-50 cursor-pointer">
                {{ editingId() ? 'Guardar cambios' : 'Crear' }}
              </button>
            </div>
          </form>
        </app-modal>
      }
    </div>
  `,
})
export class ProductsPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly service = inject(ProductService);
  private readonly categoryService = inject(CategoryService);
  private readonly typeService = inject(TypeService);
  private readonly unitService = inject(UnitMeasurementService);
  private readonly fb = inject(FormBuilder);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly items = signal<ProductResponse[]>([]);
  protected readonly categories = signal<CategoryResponse[]>([]);
  protected readonly types = signal<TypeResponse[]>([]);
  protected readonly units = signal<UnitMeasurementResponse[]>([]);
  protected readonly searchTerm = signal('');
  protected readonly modalOpen = signal(false);
  protected readonly editingId = signal<number | null>(null);

  protected readonly filteredItems = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(
      (i) =>
        i.code.toLowerCase().includes(term) ||
        i.name.toLowerCase().includes(term) ||
        i.categoryName.toLowerCase().includes(term)
    );
  });

  protected readonly SearchIcon = Search;
  protected readonly EditIcon = Pencil;
  protected readonly DeleteIcon = Trash2;

  protected readonly form = this.fb.nonNullable.group({
    code: ['', [Validators.required]],
    name: ['', [Validators.required]],
    description: ['', [Validators.required]],
    categoryId: [1, [Validators.required]],
    typeId: [1, [Validators.required]],
    unitMeasurementId: [1, [Validators.required]],
    minStock: ['5', [Validators.required]],
    maxStock: ['50', [Validators.required]],
    status: [true],
  });

  ngOnInit(): void {
    this.categoryService.getAll().subscribe((c) => this.categories.set(c));
    this.typeService.getAll().subscribe((t) => this.types.set(t));
    this.unitService.getAll().subscribe((u) => this.units.set(u));
    this.load();
  }

  ngAfterViewInit(): void {
    this.gsapCtx = this.animation.animatePageEnter(this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.gsapCtx?.revert();
  }

  load(): void {
    this.service.getAll().subscribe((data) => {
      this.items.set(data);
      setTimeout(() => this.animation.animateTableRows(this.host.nativeElement));
    });
  }

  openCreate(): void {
    this.editingId.set(null);
    this.form.reset({
      code: '',
      name: '',
      description: '',
      categoryId: this.categories()[0]?.id ?? 1,
      typeId: this.types()[0]?.id ?? 1,
      unitMeasurementId: this.units()[0]?.id ?? 1,
      minStock: '5',
      maxStock: '50',
      status: true,
    });
    this.modalOpen.set(true);
  }

  openEdit(item: ProductResponse): void {
    this.editingId.set(item.id);
    this.form.patchValue({
      code: item.code,
      name: item.name,
      description: item.description,
      categoryId: item.categoryId,
      typeId: item.typeId,
      unitMeasurementId: item.unitMeasurementId,
      minStock: item.minStock,
      maxStock: item.maxStock,
      status: item.status,
    });
    this.modalOpen.set(true);
  }

  closeModal(): void {
    this.modalOpen.set(false);
  }

  save(): void {
    if (this.form.invalid) return;
    const payload = this.form.getRawValue();
    const labels = {
      categoryName: this.categories().find((c) => c.id === payload.categoryId)?.name ?? '',
      typeName: this.types().find((t) => t.id === payload.typeId)?.name ?? '',
      unitMeasurementName: this.units().find((u) => u.id === payload.unitMeasurementId)?.name ?? '',
    };
    const id = this.editingId();
    const req$ = id ? this.service.update(id, payload, labels) : this.service.create(payload, labels);
    req$.subscribe(() => {
      this.closeModal();
      this.load();
    });
  }

  deleteItem(id: number): void {
    this.service.delete(id).subscribe(() => this.load());
  }
}
