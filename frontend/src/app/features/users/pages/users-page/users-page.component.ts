import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AnimationService } from '../../../../core/services/animation.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { TableColumn } from '../../../../shared/components/data-table/table-column.model';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { UserResponse, UserRole } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [ReactiveFormsModule, PageHeaderComponent, DataTableComponent, ModalComponent],
  templateUrl: './users-page.component.html',
})
export class UsersPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly service = inject(UserService);
  private readonly notifications = inject(NotificationService);
  private readonly fb = inject(FormBuilder);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly items = signal<UserResponse[]>([]);
  protected readonly modalOpen = signal(false);
  protected readonly editingId = signal<number | null>(null);

  protected readonly columns: TableColumn<UserResponse>[] = [
    { key: 'name', label: 'Nombre', type: 'bold' },
    { key: 'email', label: 'Correo' },
    { key: 'role', label: 'Rol', type: 'badge' },
    { key: 'active', label: 'Estado', type: 'status' },
  ];

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: [''],
    role: ['DEFAULT' as UserRole, [Validators.required]],
    active: [true],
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
    this.form.controls.password.setValidators([Validators.required, Validators.minLength(4)]);
    this.form.controls.password.updateValueAndValidity();
    this.form.reset({ name: '', email: '', password: '', role: 'DEFAULT', active: true });
    this.modalOpen.set(true);
  }

  openEdit(item: UserResponse): void {
    this.editingId.set(item.id);
    this.form.controls.password.clearValidators();
    this.form.controls.password.updateValueAndValidity();
    this.form.patchValue({
      name: item.name,
      email: item.email,
      password: '',
      role: item.role,
      active: item.active,
    });
    this.modalOpen.set(true);
  }

  closeModal(): void {
    this.modalOpen.set(false);
  }

  save(): void {
    if (this.form.invalid) return;
    const raw = this.form.getRawValue();
    const id = this.editingId();
    const req$ = id
      ? this.service.update(id, {
          name: raw.name,
          email: raw.email,
          active: raw.active,
          role: raw.role,
          ...(raw.password ? { password: raw.password } : {}),
        })
      : this.service.create(raw);

    req$.subscribe(() => {
      this.notifications.success(id ? 'Usuario actualizado' : 'Usuario creado');
      this.closeModal();
      this.load();
    });
  }

  deleteItem(id: number): void {
    this.service.delete(id).subscribe(() => {
      this.notifications.success('Usuario eliminado');
      this.load();
    });
  }
}
