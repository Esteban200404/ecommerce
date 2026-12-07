import { AfterViewInit, Component, ElementRef, OnDestroy, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import gsap from 'gsap';
import { ArrowRight, Eye, EyeOff, Lock, LucideAngularModule, Mail, Package2, Store, User } from 'lucide-angular';
import { switchMap } from 'rxjs';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { UserService } from '../../../users/services/user.service';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, LucideAngularModule],
  templateUrl: './register-page.component.html',
})
export class RegisterPageComponent implements AfterViewInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly userService = inject(UserService);
  private readonly authService = inject(AuthService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly host = inject(ElementRef<HTMLElement>);

  private gsapCtx?: gsap.Context;

  protected readonly showPassword = signal(false);
  protected readonly loading = signal(false);
  protected readonly isCheckoutRedirect = computed(
    () => this.route.snapshot.queryParamMap.get('checkout') === 'true'
  );

  protected readonly BrandIcon = Package2;
  protected readonly UserIcon = User;
  protected readonly MailIcon = Mail;
  protected readonly LockIcon = Lock;
  protected readonly EyeIcon = Eye;
  protected readonly EyeOffIcon = EyeOff;
  protected readonly ArrowRightIcon = ArrowRight;
  protected readonly StoreIcon = Store;

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]],
  });

  protected passwordsMismatch(): boolean {
    const { password, confirmPassword } = this.form.getRawValue();
    return !!confirmPassword && password !== confirmPassword;
  }

  ngAfterViewInit(): void {
    this.gsapCtx = gsap.context(() => {
      gsap.from('.reg-brand', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
      gsap.from('.reg-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        delay: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.gsapCtx?.revert();
  }

  onSubmit(): void {
    if (this.form.invalid || this.passwordsMismatch()) return;
    this.loading.set(true);

    const { name, email, password } = this.form.getRawValue();
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    const checkout = this.route.snapshot.queryParamMap.get('checkout');

    this.userService
      .create({
        name,
        email,
        password,
        active: true,
        role: 'DEFAULT',
      })
      .pipe(switchMap(() => this.authService.login({ email, password })))
      .subscribe({
        next: () => {
          this.loading.set(false);
          this.notifications.success('Cuenta creada e inicio de sesión exitoso');
          if (returnUrl) {
            this.router.navigate([returnUrl], {
              queryParams: checkout ? { checkout } : undefined,
            });
          } else {
            this.router.navigate(['/store']);
          }
        },
        error: () => {
          this.loading.set(false);
        },
      });
  }
}
