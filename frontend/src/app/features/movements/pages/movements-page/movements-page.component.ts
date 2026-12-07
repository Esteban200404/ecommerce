import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { LucideAngularModule, RefreshCw, Search } from 'lucide-angular';
import { AnimationService } from '../../../../core/services/animation.service';
import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { TableColumn } from '../../../../shared/components/data-table/table-column.model';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { MovementResponse } from '../../../store/models/store.model';
import { MovementAuditResponse, MovementType } from '../../models/movement-audit.model';
import { MovementAuditService } from '../../services/movement-audit.service';

@Component({
  selector: 'app-movements-page',
  standalone: true,
  imports: [LucideAngularModule, PageHeaderComponent, DataTableComponent, ModalComponent],
  templateUrl: './movements-page.component.html',
})
export class MovementsPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly service = inject(MovementAuditService);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly items = signal<MovementAuditResponse[]>([]);
  protected readonly selectedType = signal<'ALL' | MovementType>('ALL');
  protected readonly referenceQuery = signal('');
  protected readonly referenceDetail = signal<MovementResponse | null>(null);

  protected readonly SearchIcon = Search;
  protected readonly RefreshIcon = RefreshCw;

  protected readonly boughtCount = computed(
    () => this.items().filter((i) => i.movementType === 'BOUGHT').length
  );

  protected readonly createdCount = computed(
    () => this.items().filter((i) => i.movementType === 'CREATED').length
  );

  protected readonly totalSalesVolume = computed(() =>
    this.items()
      .filter((i) => i.movementType === 'BOUGHT')
      .reduce((sum, i) => sum + (Number(i.finalPrice) || Number(i.productPrice) * i.quantity || 0), 0)
  );

  protected readonly filteredItems = computed(() => {
    const type = this.selectedType();
    if (type === 'ALL') return this.items();
    return this.items().filter((i) => i.movementType === type);
  });

  protected readonly columns: TableColumn<MovementAuditResponse>[] = [
    {
      key: 'createdAt',
      label: 'Fecha',
      formatter: (row) =>
        row.createdAt
          ? new Date(row.createdAt).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' })
          : '—',
    },
    {
      key: 'reference',
      label: 'Referencia',
      type: 'code',
      formatter: (row) => (row.reference ? `${row.reference.slice(0, 8)}...` : '—'),
    },
    {
      key: 'movementTypeLabel',
      label: 'Tipo',
      type: 'badge',
    },
    {
      key: 'productName',
      label: 'Producto',
      type: 'stacked',
      subKey: 'productCode',
    },
    {
      key: 'warehouseName',
      label: 'Almacén',
    },
    {
      key: 'userName',
      label: 'Usuario',
      type: 'stacked',
      subKey: 'userEmail',
    },
    {
      key: 'quantity',
      label: 'Cant.',
      type: 'bold',
    },
    {
      key: 'finalPrice',
      label: 'Total',
      type: 'bold',
      formatter: (row) => this.formatCurrency(row.finalPrice ?? row.productPrice * row.quantity),
    },
    {
      key: 'description',
      label: 'Auditoría / Detalle',
      truncate: true,
    },
  ];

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

  lookupReference(): void {
    const ref = this.referenceQuery().trim();
    if (!ref) return;
    this.service.getByReference(ref).subscribe((res) => this.referenceDetail.set(res));
  }

  protected formatCurrency(value: number | null | undefined): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);
  }
}
