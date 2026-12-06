import { Component, input, output } from '@angular/core';
import { LucideAngularModule, Plus } from 'lucide-angular';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    <div class="anim-fade-up flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-6 border-b border-[var(--border-subtle)]">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-cta)] mb-1">
          {{ eyebrow() }}
        </p>
        <h1 class="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          {{ title() }}
        </h1>
        @if (subtitle()) {
          <p class="mt-1 text-sm text-[var(--text-secondary)]">
            {{ subtitle() }}
          </p>
        }
      </div>

      @if (actionLabel()) {
        <button
          type="button"
          (click)="actionClick.emit()"
          class="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-cta)] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-[var(--accent-cta-hover)] active:scale-[0.98] cursor-pointer"
        >
          <lucide-icon [img]="PlusIcon" [size]="16" />
          <span>{{ actionLabel() }}</span>
        </button>
      }
    </div>
  `,
})
export class PageHeaderComponent {
  readonly eyebrow = input<string>('Módulo');
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly actionLabel = input<string>('');
  readonly actionClick = output<void>();

  protected readonly PlusIcon = Plus;
}
