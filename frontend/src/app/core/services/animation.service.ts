import { Injectable } from '@angular/core';
import gsap from 'gsap';

@Injectable({ providedIn: 'root' })
export class AnimationService {
  animatePageEnter(container: HTMLElement): gsap.Context {
    return gsap.context(() => {
      gsap.from('.anim-fade-up', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, container);
  }

  animateTableRows(container: HTMLElement): void {
    const rows = container.querySelectorAll('.anim-row');
    if (!rows.length) return;

    gsap.fromTo(
      rows,
      { y: 10, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.035,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );
  }

  animateModalIn(backdrop: HTMLElement, panel: HTMLElement): void {
    gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: 'power2.out' });
    gsap.fromTo(
      panel,
      { y: 20, scale: 0.97, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out', clearProps: 'transform' }
    );
  }
}
