import { AfterViewInit, Component, ElementRef, OnDestroy, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import gsap from 'gsap';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Package2 } from 'lucide-angular';
import { LucideAngularModule } from 'lucide-angular';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, LucideAngularModule],
  template: `
    <div class="min-h-screen grid lg:grid-cols-12 bg-[var(--bg-primary)]">
      <!-- Panel editorial izquierdo -->
      <section class="hidden lg:flex lg:col-span-5 flex-col justify-between p-12 bg-[var(--brand-primary)] text-[#FDFDFB] relative overflow-hidden">
        <div class="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[var(--accent-cta)]/20 blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[var(--accent-cta)]/15 blur-3xl pointer-events-none"></div>

        <div class="login-brand relative z-10 flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-cta)] text-white">
            <lucide-icon [img]="BrandIcon" [size]="20" />
          </div>
          <div>
            <p class="text-sm font-semibold tracking-wide">ATELIER COMMERCE</p>
            <p class="text-xs text-white/60">Panel de Gestión</p>
          </div>
        </div>

        <div class="login-brand relative z-10 space-y-5 max-w-md">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4B494]">
            Arquitectura Modular
          </p>
          <h1 class="text-4xl font-semibold leading-tight tracking-tight">
            Controla tu inventario, catálogo y operación en un solo lugar.
          </h1>
          <p class="text-sm leading-relaxed text-white/70">
            Categorías, tipos, unidades de medida, almacenes, productos y usuarios organizados con fluidez y claridad.
          </p>
        </div>

        <div class="login-brand relative z-10 flex items-center justify-between text-xs text-white/50 border-t border-white/10 pt-6">
          <span>Spring Boot + Angular 19</span>
          <span>v1.0 · Modo Preview</span>
        </div>
      </section>

      <!-- Formulario de acceso -->
      <main class="lg:col-span-7 flex items-center justify-center p-6 sm:p-12">
        <div class="w-full max-w-md space-y-8">
          <div class="login-stagger lg:hidden flex items-center gap-3 mb-4">
            <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-primary)] text-white">
              <lucide-icon [img]="BrandIcon" [size]="18" />
            </div>
            <span class="text-sm font-semibold tracking-wide text-[var(--text-primary)]">ATELIER COMMERCE</span>
          </div>

          <div class="login-stagger space-y-2">
            <p class="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-cta)]">
              Bienvenido de nuevo
            </p>
            <h2 class="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
              Inicia sesión
            </h2>
            <p class="text-sm text-[var(--text-secondary)]">
              Ingresa tus credenciales para acceder al panel administrativo.
            </p>
          </div>

          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-5">
            <div class="login-stagger space-y-1.5">
              <label for="email" class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                Correo electrónico
              </label>
              <div class="relative">
                <lucide-icon
                  [img]="MailIcon"
                  [size]="16"
                  class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
                />
                <input
                  id="email"
                  type="email"
                  formControlName="email"
                  placeholder="admin@ecommerce.com"
                  class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 pl-10 pr-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none transition-all"
                />
              </div>
            </div>

            <div class="login-stagger space-y-1.5">
              <label for="password" class="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                Contraseña
              </label>
              <div class="relative">
                <lucide-icon
                  [img]="LockIcon"
                  [size]="16"
                  class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]"
                />
                <input
                  id="password"
                  [type]="showPassword() ? 'text' : 'password'"
                  formControlName="password"
                  placeholder="••••••••"
                  class="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 pl-10 pr-11 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-cta)] focus:bg-[var(--bg-primary)] focus:outline-none transition-all"
                />
                <button
                  type="button"
                  (click)="showPassword.set(!showPassword())"
                  class="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  <lucide-icon [img]="showPassword() ? EyeOffIcon : EyeIcon" [size]="16" />
                </button>
              </div>
            </div>

            <div class="login-stagger pt-2">
              <button
                type="submit"
                [disabled]="form.invalid || loading()"
                class="group w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-cta)] px-5 py-3.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-[var(--accent-cta-hover)] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
              >
                <span>{{ loading() ? 'Ingresando...' : 'Ingresar al panel' }}</span>
                <lucide-icon
                  [img]="ArrowRightIcon"
                  [size]="16"
                  class="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </div>
          </form>

          <div class="login-stagger rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 p-4 text-xs text-[var(--text-secondary)] leading-relaxed">
            <span class="font-semibold text-[var(--text-primary)]">Modo preview activo:</span>
            puedes ingresar directamente con cualquier correo y contraseña mientras conectamos los endpoints de autenticación.
          </div>
        </div>
      </main>
    </div>
  `,
})
export class LoginPageComponent implements AfterViewInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly host = inject(ElementRef<HTMLElement>);

  private gsapCtx?: gsap.Context;

  protected readonly showPassword = signal(false);
  protected readonly loading = signal(false);

  protected readonly BrandIcon = Package2;
  protected readonly MailIcon = Mail;
  protected readonly LockIcon = Lock;
  protected readonly EyeIcon = Eye;
  protected readonly EyeOffIcon = EyeOff;
  protected readonly ArrowRightIcon = ArrowRight;

  protected readonly form = this.fb.nonNullable.group({
    email: ['admin@ecommerce.com', [Validators.required, Validators.email]],
    password: ['123456', [Validators.required, Validators.minLength(4)]],
  });

  ngAfterViewInit(): void {
    this.gsapCtx = gsap.context(() => {
      gsap.from('.login-brand', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
      gsap.from('.login-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.gsapCtx?.revert();
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);

    this.authService.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }
}
