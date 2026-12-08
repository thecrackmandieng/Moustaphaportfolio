import { DestroyRef, Directive, ElementRef, NgZone, afterNextRender, inject } from '@angular/core';

/**
 * Expose la position du pointeur en variables CSS (--mx, --my) pour un halo lumineux au survol.
 * Écoute hors zone Angular : aucun cycle de détection de changement à chaque mouvement.
 */
@Directive({ selector: '[appSpotlight]', host: { class: 'spotlight' } })
export class SpotlightDirective {
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const zone = inject(NgZone);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() =>
      zone.runOutsideAngular(() => {
        const onMove = (event: PointerEvent) => {
          const rect = host.getBoundingClientRect();
          host.style.setProperty('--mx', `${event.clientX - rect.left}px`);
          host.style.setProperty('--my', `${event.clientY - rect.top}px`);
        };
        host.addEventListener('pointermove', onMove);
        destroyRef.onDestroy(() => host.removeEventListener('pointermove', onMove));
      })
    );
  }
}
