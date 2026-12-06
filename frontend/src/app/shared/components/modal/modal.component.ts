import { AfterViewInit, Component, ElementRef, HostListener, ViewChild, inject, input, output } from '@angular/core';
import { LucideAngularModule, X } from 'lucide-angular';
import { AnimationService } from '../../../core/services/animation.service';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    <div
      #backdrop
      (click)="onBackdropClick($event)"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[2px] p-4"
    >
      <div
        #panel
        class="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] shadow-2xl overflow-hidden"
      >
        <div class="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/60">
          <div>
            <h2 class="text-lg font-semibold text-[var(--text-primary)]">{{ title() }}</h2>
            @if (subtitle()) {
              <p class="text-xs text-[var(--text-secondary)] mt-0.5">{{ subtitle() }}</p>
            }
          </div>
          <button
            type="button"
            (click)="closed.emit()"
            class="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <lucide-icon [img]="XIcon" [size]="18" />
          </button>
        </div>

        <div class="p-6">
          <ng-content />
        </div>
      </div>
    </div>
  `,
})
export class ModalComponent implements AfterViewInit {
  private readonly animation = inject(AnimationService);

  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly closed = output<void>();

  @ViewChild('backdrop') backdropRef!: ElementRef<HTMLElement>;
  @ViewChild('panel') panelRef!: ElementRef<HTMLElement>;

  protected readonly XIcon = X;

  ngAfterViewInit(): void {
    this.animation.animateModalIn(this.backdropRef.nativeElement, this.panelRef.nativeElement);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closed.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === this.backdropRef.nativeElement) {
      this.closed.emit();
    }
  }
}
