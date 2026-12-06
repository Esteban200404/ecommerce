import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AnimationService } from '../../../../core/services/animation.service';
import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { TableColumn } from '../../../../shared/components/data-table/table-column.model';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { WarehouseResponse } from '../../models/warehouse.model';
import { WarehouseService } from '../../services/warehouse.service';

@Component({
  selector: 'app-warehouses-page',
  standalone: true,
  imports: [ReactiveFormsModule, PageHeaderComponent, DataTableComponent, ModalComponent],
  templateUrl: './warehouses-page.component.html',
})
export class WarehousesPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly service = inject(WarehouseService);
  private readonly fb = inject(FormBuilder);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly items = signal<WarehouseResponse[]>([]);
  protected readonly modalOpen = signal(false);
  protected readonly editingId = signal<number | null>(null);

  protected readonly columns: TableColumn<WarehouseResponse>[] = [
    { key: 'name', label: 'Nombre', type: 'bold' },
    { key: 'location', label: 'Ubicación' },
    { key: 'description', label: 'Descripción', truncate: true },
    { key: 'status', label: 'Estado', type: 'status' },
  ];

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(150)]],
    location: ['', [Validators.required, Validators.maxLength(255)]],
    description: ['', [Validators.required, Validators.maxLength(255)]],
    status: [true],
  });

  ngOnInit(): void {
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
    this.form.reset({ name: '', location: '', description: '', status: true });
    this.modalOpen.set(true);
  }

  openEdit(item: WarehouseResponse): void {
    this.editingId.set(item.id);
    this.form.patchValue({
      name: item.name,
      location: item.location,
      description: item.description,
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
    const id = this.editingId();
    const req$ = id ? this.service.update(id, payload) : this.service.create(payload);
    req$.subscribe(() => {
      this.closeModal();
      this.load();
    });
  }

  deleteItem(id: number): void {
    this.service.delete(id).subscribe(() => this.load());
  }
}
