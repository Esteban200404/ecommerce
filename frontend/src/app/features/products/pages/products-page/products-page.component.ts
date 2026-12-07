import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideAngularModule, SlidersHorizontal, Upload, X } from 'lucide-angular';
import { AnimationService } from '../../../../core/services/animation.service';
import { NotificationService } from '../../../../core/services/notification.service';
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
import { WarehouseResponse } from '../../../warehouses/models/warehouse.model';
import { WarehouseService } from '../../../warehouses/services/warehouse.service';
import { ProductRequest, ProductResponse } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [ReactiveFormsModule, LucideAngularModule, PageHeaderComponent, DataTableComponent, ModalComponent],
  templateUrl: './products-page.component.html',
})
export class ProductsPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly service = inject(ProductService);
  private readonly categoryService = inject(CategoryService);
  private readonly typeService = inject(TypeService);
  private readonly unitService = inject(UnitMeasurementService);
  private readonly warehouseService = inject(WarehouseService);
  private readonly notifications = inject(NotificationService);
  private readonly fb = inject(FormBuilder);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly items = signal<ProductResponse[]>([]);
  protected readonly categories = signal<CategoryResponse[]>([]);
  protected readonly types = signal<TypeResponse[]>([]);
  protected readonly units = signal<UnitMeasurementResponse[]>([]);
  protected readonly warehouses = signal<WarehouseResponse[]>([]);
  protected readonly modalOpen = signal(false);
  protected readonly editingId = signal<number | null>(null);
  protected readonly photoPreview = signal<string | null>(null);
  protected readonly selectedFileName = signal<string>('');

  protected readonly UploadIcon = Upload;
  protected readonly ClearIcon = X;
  protected readonly FilterIcon = SlidersHorizontal;

  // Estado de filtros avanzados (GET /api/product/search)
  protected readonly filterName = signal('');
  protected readonly filterCode = signal('');
  protected readonly filterCategoryId = signal<number | undefined>(undefined);
  protected readonly filterTypeId = signal<number | undefined>(undefined);
  protected readonly filterWarehouseId = signal<number | undefined>(undefined);
  protected readonly filterStatus = signal<string>('');
  protected readonly filterMinPrice = signal<number | undefined>(undefined);
  protected readonly filterMaxPrice = signal<number | undefined>(undefined);

  protected readonly columns: TableColumn<ProductResponse>[] = [
    { key: 'code', label: 'Código', type: 'code' },
    { key: 'name', label: 'Producto', type: 'stacked', subKey: 'description' },
    {
      key: 'category',
      label: 'Categoría / Tipo',
      formatter: (row) => `${row.category?.name ?? '—'} · ${row.type?.name ?? '—'}`,
    },
    {
      key: 'unitMeasurement',
      label: 'Unidad',
      formatter: (row) => row.unitMeasurement?.abbreviation || row.unitMeasurement?.name || '—',
    },
    {
      key: 'price',
      label: 'Precio',
      type: 'bold',
      formatter: (row) =>
        new Intl.NumberFormat('es-CO', {
          style: 'currency',
          currency: 'COP',
          maximumFractionDigits: 0,
        }).format(Number(row.price) || 0),
    },
    {
      key: 'minstock',
      label: 'Stock Min / Max',
      formatter: (row) => `${row.minstock ?? 0} / ${row.maxstock ?? 0}`,
    },
    { key: 'status', label: 'Estado', type: 'status' },
  ];

  protected readonly form = this.fb.nonNullable.group({
    code: ['', [Validators.required]],
    name: ['', [Validators.required]],
    description: ['', [Validators.required]],
    categoryId: [0, [Validators.required, Validators.min(1)]],
    typeId: [0, [Validators.required, Validators.min(1)]],
    unitMeasurementId: [0, [Validators.required, Validators.min(1)]],
    warehouseId: [0],
    currentStock: [10, [Validators.min(0)]],
    minstock: ['5', [Validators.required]],
    maxstock: ['50', [Validators.required]],
    price: [0, [Validators.required, Validators.min(0)]],
    photo: [''],
    status: [true],
  });

  ngOnInit(): void {
    this.categoryService.getAll().subscribe((c) => this.categories.set(c));
    this.typeService.getAll().subscribe((t) => this.types.set(t));
    this.unitService.getAll().subscribe((u) => this.units.set(u));
    this.warehouseService.getAll().subscribe((w) => this.warehouses.set(w));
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

  applyFilters(): void {
    const statusRaw = this.filterStatus();
    this.service
      .search({
        name: this.filterName().trim() || undefined,
        code: this.filterCode().trim() || undefined,
        categoryId: this.filterCategoryId(),
        typeId: this.filterTypeId(),
        warehouseId: this.filterWarehouseId(),
        status: statusRaw === '' ? undefined : statusRaw === 'true',
        minPrice: this.filterMinPrice(),
        maxPrice: this.filterMaxPrice(),
      })
      .subscribe((data) => this.items.set(data));
  }

  clearFilters(): void {
    this.filterName.set('');
    this.filterCode.set('');
    this.filterCategoryId.set(undefined);
    this.filterTypeId.set(undefined);
    this.filterWarehouseId.set(undefined);
    this.filterStatus.set('');
    this.filterMinPrice.set(undefined);
    this.filterMaxPrice.set(undefined);
    this.load();
  }

  openCreate(): void {
    this.editingId.set(null);
    this.photoPreview.set(null);
    this.selectedFileName.set('');
    this.form.reset({
      code: '',
      name: '',
      description: '',
      categoryId: this.categories()[0]?.id ?? 0,
      typeId: this.types()[0]?.id ?? 0,
      unitMeasurementId: this.units()[0]?.id ?? 0,
      warehouseId: this.warehouses()[0]?.id ?? 0,
      currentStock: 10,
      minstock: '5',
      maxstock: '50',
      price: 0,
      photo: '',
      status: true,
    });
    this.modalOpen.set(true);
  }

  openEdit(item: ProductResponse): void {
    this.editingId.set(item.id);
    this.selectedFileName.set(item.photo ? 'Imagen actual' : '');
    this.photoPreview.set(
      item.photo
        ? item.photo.startsWith('data:') || item.photo.startsWith('http')
          ? item.photo
          : `data:image/png;base64,${item.photo}`
        : null
    );
    this.form.patchValue({
      code: item.code,
      name: item.name,
      description: item.description,
      categoryId: item.category?.id ?? 0,
      typeId: item.type?.id ?? 0,
      unitMeasurementId: item.unitMeasurement?.id ?? 0,
      warehouseId: this.warehouses()[0]?.id ?? 0,
      currentStock: 0,
      minstock: item.minstock,
      maxstock: item.maxstock,
      price: Number(item.price) || 0,
      photo: item.photo ?? '',
      status: item.status,
    });
    this.modalOpen.set(true);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.selectedFileName.set(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      this.photoPreview.set(dataUrl);
      // Products.setPhoto() en el backend usa Base64.getDecoder().decode(...) sin el prefijo data:image/...;base64,
      const base64Only = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
      this.form.controls.photo.setValue(base64Only);
    };
    reader.readAsDataURL(file);
  }

  clearPhoto(): void {
    this.photoPreview.set(null);
    this.selectedFileName.set('');
    this.form.controls.photo.setValue('');
  }

  closeModal(): void {
    this.modalOpen.set(false);
  }

  save(): void {
    if (this.form.invalid) return;
    const raw = this.form.getRawValue();
    const id = this.editingId();
    const payload: ProductRequest = {
      id: id ?? undefined,
      code: raw.code,
      name: raw.name,
      description: raw.description,
      typeId: raw.typeId,
      categoryId: raw.categoryId,
      unitMeasurementId: raw.unitMeasurementId,
      minstock: raw.minstock,
      maxstock: raw.maxstock,
      price: raw.price,
      photo: raw.photo,
      status: raw.status,
      productWarehouseRequests: raw.warehouseId
        ? [{ warehouseId: raw.warehouseId, currentStock: raw.currentStock, commitedStock: 0 }]
        : [],
    };
    const req$ = id ? this.service.update(id, payload) : this.service.create(payload);
    req$.subscribe(() => {
      this.notifications.success(id ? 'Producto actualizado' : 'Producto creado');
      this.closeModal();
      this.load();
    });
  }

  deleteItem(id: number): void {
    this.service.delete(id).subscribe(() => {
      this.notifications.success('Producto eliminado');
      this.load();
    });
  }
}
