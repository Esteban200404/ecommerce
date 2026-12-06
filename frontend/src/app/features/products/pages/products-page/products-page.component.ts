import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AnimationService } from '../../../../core/services/animation.service';
import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { TableColumn } from '../../../../shared/components/data-table/table-column.model';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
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
  imports: [ReactiveFormsModule, PageHeaderComponent, DataTableComponent, ModalComponent],
  templateUrl: './products-page.component.html',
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
  protected readonly modalOpen = signal(false);
  protected readonly editingId = signal<number | null>(null);

  protected readonly columns: TableColumn<ProductResponse>[] = [
    { key: 'code', label: 'Código', type: 'code' },
    { key: 'name', label: 'Producto', type: 'stacked', subKey: 'description' },
    { key: 'categoryName', label: 'Categoría / Tipo', type: 'stacked', subKey: 'typeName' },
    { key: 'unitMeasurementName', label: 'Unidad' },
    {
      key: 'minStock',
      label: 'Stock Min / Max',
      type: 'bold',
      formatter: (row) => `${row.minStock} / ${row.maxStock}`,
    },
    { key: 'status', label: 'Estado', type: 'status' },
  ];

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
    this.service.getAll().subscribe((data) => this.items.set(data));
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
