import { AfterViewInit, Component, ElementRef, OnDestroy, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import gsap from 'gsap';
import { ArrowRight, Eye, EyeOff, Lock, LucideAngularModule, Mail, Package2, Store } from 'lucide-angular';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, LucideAngularModule],
  templateUrl: './login-page.component.html',
})
export class LoginPageComponent implements AfterViewInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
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
  protected readonly MailIcon = Mail;
  protected readonly LockIcon = Lock;
  protected readonly EyeIcon = Eye;
  protected readonly EyeOffIcon = EyeOff;
  protected readonly ArrowRightIcon = ArrowRight;
  protected readonly StoreIcon = Store;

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

    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    const checkout = this.route.snapshot.queryParamMap.get('checkout');

    this.authService.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.loading.set(false);
        if (returnUrl) {
          this.router.navigate([returnUrl], {
            queryParams: checkout ? { checkout } : undefined,
          });
        } else {
          this.router.navigate(['/dashboard']);
        }
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }
}
