import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { LucideAngularModule, RefreshCw } from 'lucide-angular';
import { AnimationService } from '../../../../core/services/animation.service';
import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { TableColumn } from '../../../../shared/components/data-table/table-column.model';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { AuditResponse } from '../../models/audit.model';
import { AuditService } from '../../services/audit.service';

@Component({
  selector: 'app-audit-page',
  standalone: true,
  imports: [LucideAngularModule, PageHeaderComponent, DataTableComponent, ModalComponent],
  templateUrl: './audit-page.component.html',
})
export class AuditPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly service = inject(AuditService);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly items = signal<AuditResponse[]>([]);
  protected readonly selectedAction = signal<string>('ALL');
  protected readonly selectedRecord = signal<AuditResponse | null>(null);
  protected readonly RefreshIcon = RefreshCw;

  protected readonly actionFilters = computed(() => {
    const base = new Set(['INSERT', 'UPDATE', 'DELETE']);
    this.items().forEach((i) => {
      if (i.action) base.add(i.action.toUpperCase());
    });
    return ['ALL', ...Array.from(base)];
  });

  protected readonly filteredItems = computed(() => {
    const action = this.selectedAction();
    if (action === 'ALL') return this.items();
    return this.items().filter((i) => i.action?.toUpperCase() === action);
  });

  protected readonly columns: TableColumn<AuditResponse>[] = [
    { key: 'id', label: 'ID', type: 'bold' },
    {
      key: 'changedAt',
      label: 'Fecha',
      formatter: (row) => this.formatDate(row.changedAt),
    },
    { key: 'action', label: 'Acción', type: 'badge' },
    {
      key: 'movementId',
      label: 'Movement ID',
      type: 'code',
      formatter: (row) => (row.movementId ? `${row.movementId.slice(0, 8)}...` : '—'),
    },
    {
      key: 'userId',
      label: 'User ID',
      formatter: (row) => (row.userId !== null && row.userId !== undefined ? `#${row.userId}` : 'Sistema'),
    },
    {
      key: 'oldValues',
      label: 'Old Values',
      truncate: true,
      formatter: (row) => row.oldValues || '—',
    },
    {
      key: 'newValues',
      label: 'New Values',
      truncate: true,
      formatter: (row) => row.newValues || '—',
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

  protected countByAction(action: string): number {
    return this.items().filter((i) => i.action?.toUpperCase() === action).length;
  }

  protected formatDate(value: string | null | undefined): string {
    if (!value) return '—';
    return new Date(value).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'medium' });
  }

  protected formatJson(raw: string | null | undefined): string {
    if (!raw) return 'Sin datos (NULL)';
    try {
      return JSON.stringify(JSON.parse(raw), null, 2);
    } catch {
      return raw;
    }
  }
}
