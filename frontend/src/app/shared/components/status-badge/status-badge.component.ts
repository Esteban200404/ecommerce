import { Component, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `
    <span
      class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border"
      [class]="
        active()
          ? 'bg-[#EFECE6] text-[var(--text-primary)] border-[var(--border-subtle)]'
          : 'bg-transparent text-[var(--text-secondary)] border-[var(--border-subtle)] opacity-75'
      "
    >
      <span
        class="h-1.5 w-1.5 rounded-full"
        [class]="active() ? 'bg-[var(--accent-cta)]' : 'bg-[var(--text-secondary)]'"
      ></span>
      {{ active() ? 'Activo' : 'Inactivo' }}
    </span>
  `,
})
export class StatusBadgeComponent {
  readonly active = input<boolean>(true);
}
