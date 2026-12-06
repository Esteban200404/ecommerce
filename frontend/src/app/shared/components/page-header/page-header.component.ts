import { Component, input, output } from '@angular/core';
import { LucideAngularModule, Plus } from 'lucide-angular';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './page-header.component.html',
})
export class PageHeaderComponent {
  readonly eyebrow = input<string>('Módulo');
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly actionLabel = input<string>('');
  readonly actionClick = output<void>();

  protected readonly PlusIcon = Plus;
}
