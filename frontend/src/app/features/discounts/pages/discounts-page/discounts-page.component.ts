import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AnimationService } from '../../../../core/services/animation.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { TableColumn } from '../../../../shared/components/data-table/table-column.model';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { DiscountParamResponse } from '../../models/discount.model';
import { DiscountService } from '../../services/discount.service';

@Component({
  selector: 'app-discounts-page',
  standalone: true,
  imports: [ReactiveFormsModule, PageHeaderComponent, DataTableComponent, ModalComponent],
  templateUrl: './discounts-page.component.html',
})
export class DiscountsPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly service = inject(DiscountService);
  private readonly notifications = inject(NotificationService);
  private readonly fb = inject(FormBuilder);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly items = signal<DiscountParamResponse[]>([]);
  protected readonly modalOpen = signal(false);
  protected readonly editingId = signal<number | null>(null);

  protected readonly columns: TableColumn<DiscountParamResponse>[] = [
    {
      key: 'discount',
      label: 'Descuento',
      type: 'badge',
      formatter: (row) => `${row.discount}%`,
    },
    {
      key: 'initialDate',
      label: 'Inicio',
      formatter: (row) => this.formatDate(row.initialDate),
    },
    {
      key: 'finalDate',
      label: 'Fin',
      formatter: (row) => this.formatDate(row.finalDate),
    },
    { key: 'status', label: 'Estado', type: 'status' },
  ];

  protected readonly form = this.fb.nonNullable.group({
    discount: [10, [Validators.required, Validators.min(0), Validators.max(100)]],
    initialDate: ['', [Validators.required]],
    finalDate: ['', [Validators.required]],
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
    this.form.reset({ discount: 10, initialDate: '', finalDate: '', status: true });
    this.modalOpen.set(true);
  }

  openEdit(item: DiscountParamResponse): void {
    this.editingId.set(item.id);
    this.form.patchValue({
      discount: item.discount,
      initialDate: item.initialDate?.slice(0, 16) ?? '',
      finalDate: item.finalDate?.slice(0, 16) ?? '',
      status: item.status,
    });
    this.modalOpen.set(true);
  }

  closeModal(): void {
    this.modalOpen.set(false);
  }

  save(): void {
    if (this.form.invalid) return;
    const raw = this.form.getRawValue();
    const payload = {
      ...raw,
      initialDate: raw.initialDate.length === 16 ? `${raw.initialDate}:00` : raw.initialDate,
      finalDate: raw.finalDate.length === 16 ? `${raw.finalDate}:00` : raw.finalDate,
    };
    const id = this.editingId();
    const req$ = id ? this.service.update(id, payload) : this.service.create(payload);
    req$.subscribe(() => {
      this.notifications.success(id ? 'Descuento actualizado' : 'Descuento creado');
      this.closeModal();
      this.load();
    });
  }

  onDeleteUnsupported(): void {
    this.notifications.error('El backend aún no tiene endpoint DELETE /api/discount/delete/{id}.');
  }

  private formatDate(val: string): string {
    if (!val) return '—';
    return new Date(val).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' });
  }
}
