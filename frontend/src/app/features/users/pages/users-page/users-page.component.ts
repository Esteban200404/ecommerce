import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideAngularModule, Pencil, Search, Shield, Trash2 } from 'lucide-angular';
import { AnimationService } from '../../../../core/services/animation.service';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { UserResponse } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [ReactiveFormsModule, LucideAngularModule, PageHeaderComponent, StatusBadgeComponent, ModalComponent],
  template: `
    <div class="space-y-6">
      <app-page-header
        eyebrow="Operación"
        title="Usuarios"
        subtitle="Gestiona las cuentas, roles y accesos del equipo."
        actionLabel="Nuevo usuario"
        (actionClick)="openCreate()"
      />

      <div class="anim-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="relative w-full sm:max-w-sm">
          <lucide-icon [img]="SearchIcon" [size]="16" class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input
            type="text"
            [value]="searchTerm()"
            (input)="searchTerm.set($any($event.target).value)"
            placeholder="Buscar usuario o correo..."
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
                <th class="px-5 py-3.5">Nombre</th>
                <th class="px-5 py-3.5">Correo</th>
                <th class="px-5 py-3.5">Rol</th>
                <th class="px-5 py-3.5">Estado</th>
                <th class="px-5 py-3.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-subtle)]">
              @for (item of filteredItems(); track item.id) {
                <tr class="anim-row hover:bg-[var(--bg-surface)]/45 transition-colors">
                  <td class="px-5 py-4 font-medium text-[var(--text-primary)]">{{ item.name }}</td>
                  <td class="px-5 py-4 text-[var(--text-secondary)]">{{ item.email }}</td>
                  <td class="px-5 py-4">
                    <span class="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]">
                      <lucide-icon [img]="ShieldIcon" [size]="12" class="text-[var(--accent-cta)]" />
                      {{ item.role }}
                    </span>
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
                  <td colspan="5" class="px-5 py-12 text-center text-sm text-[var(--text-secondary)]">No se encontraron usuarios.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      @if (modalOpen()) {
        <app-modal [title]="editingId() ? 'Editar usuario' : 'Nuevo usuario'" subtitle="Campos correspondientes al módulo User." (closed)="closeModal()">
          <form [formGroup]="form" (ngSubmit)="save()" class="space-y-4">
            <div class="space-y-1.5">
              <label class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Nombre</label>
              <input type="text" formControlName="name" class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3.5 py-2.5 text-sm focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none" />
            </div>
            <div class="space-y-1.5">
              <label class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Correo electrónico</label>
              <input type="email" formControlName="email" class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3.5 py-2.5 text-sm focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none" />
            </div>
            <div class="space-y-1.5">
              <label class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">Rol</label>
              <select formControlName="role" class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-3.5 py-2.5 text-sm focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none">
                <option value="ADMIN">ADMIN</option>
                <option value="OPERATOR">OPERATOR</option>
                <option value="VIEWER">VIEWER</option>
              </select>
            </div>
            <label class="flex items-center gap-2.5 text-sm text-[var(--text-primary)] cursor-pointer select-none">
              <input type="checkbox" formControlName="status" class="h-4 w-4 accent-[var(--accent-cta)] rounded" />
              <span>Usuario activo</span>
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
export class UsersPageComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly service = inject(UserService);
  private readonly fb = inject(FormBuilder);
  private readonly animation = inject(AnimationService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private gsapCtx?: gsap.Context;

  protected readonly items = signal<UserResponse[]>([]);
  protected readonly searchTerm = signal('');
  protected readonly modalOpen = signal(false);
  protected readonly editingId = signal<number | null>(null);

  protected readonly filteredItems = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return this.items();
    return this.items().filter(
      (i) =>
        i.name.toLowerCase().includes(term) ||
        i.email.toLowerCase().includes(term) ||
        i.role.toLowerCase().includes(term)
    );
  });

  protected readonly SearchIcon = Search;
  protected readonly EditIcon = Pencil;
  protected readonly DeleteIcon = Trash2;
  protected readonly ShieldIcon = Shield;

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    role: ['OPERATOR', [Validators.required]],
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
    this.service.getAll().subscribe((data) => {
      this.items.set(data);
      setTimeout(() => this.animation.animateTableRows(this.host.nativeElement));
    });
  }

  openCreate(): void {
    this.editingId.set(null);
    this.form.reset({ name: '', email: '', role: 'OPERATOR', status: true });
    this.modalOpen.set(true);
  }

  openEdit(item: UserResponse): void {
    this.editingId.set(item.id);
    this.form.patchValue({ name: item.name, email: item.email, role: item.role, status: item.status });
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
