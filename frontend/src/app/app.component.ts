import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NotificationService } from './core/services/notification.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <router-outlet />

    <!-- Global Toast Notifications -->
    <div class="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      @for (toast of notifications.toasts(); track toast.id) {
        <div
          class="pointer-events-auto rounded-xl border px-4 py-3 text-sm shadow-lg backdrop-blur-md flex items-center justify-between gap-3 transition-all"
          [class]="
            toast.type === 'error'
              ? 'bg-red-50/95 border-red-200 text-red-900'
              : 'bg-[var(--brand-primary)]/95 border-[var(--border-subtle)] text-[#FDFDFB]'
          "
        >
          <span>{{ toast.text }}</span>
          <button
            type="button"
            (click)="notifications.dismiss(toast.id)"
            class="text-xs opacity-70 hover:opacity-100 cursor-pointer"
          >
            ✕
          </button>
        </div>
      }
    </div>
  `,
})
export class AppComponent {
  protected readonly notifications = inject(NotificationService);
}
