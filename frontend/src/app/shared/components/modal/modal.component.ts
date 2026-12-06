import { AfterViewInit, Component, ElementRef, HostListener, ViewChild, inject, input, output } from '@angular/core';
import { LucideAngularModule, X } from 'lucide-angular';
import { AnimationService } from '../../../core/services/animation.service';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './modal.component.html',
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
