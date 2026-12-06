import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AnimationService } from '../../../../core/services/animation.service';
import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { TableColumn } from '../../../../shared/components/data-table/table-column.model';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { UnitMeasurementResponse } from '../../models/unit-measurement.model';
import { UnitMeasurementService } from '../../services/unit-measurement.service';

@Component({
  selector: 'app-unit-measurements-page',
  standalone: true,
  imports: [ReactiveFormsModule, PageHeaderComponent, DataTableComponent, ModalComponent],
  templateUrl: './unit-measurements-page.component.html',
})
export class UnitMeasurementsPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly service = inject(UnitMeasurementService);
  private readonly fb = inject(FormBuilder);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly items = signal<UnitMeasurementResponse[]>([]);
  protected readonly modalOpen = signal(false);
  protected readonly editingId = signal<number | null>(null);

  protected readonly columns: TableColumn<UnitMeasurementResponse>[] = [
    { key: 'name', label: 'Nombre', type: 'bold' },
    { key: 'abbreviation', label: 'Abreviatura', type: 'badge' },
    { key: 'status', label: 'Estado', type: 'status' },
  ];

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(150)]],
    abbreviation: ['', [Validators.required, Validators.maxLength(150)]],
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
    this.form.reset({ name: '', abbreviation: '', status: true });
    this.modalOpen.set(true);
  }

  openEdit(item: UnitMeasurementResponse): void {
    this.editingId.set(item.id);
    this.form.patchValue({ name: item.name, abbreviation: item.abbreviation, status: item.status });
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
