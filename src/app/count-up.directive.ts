import { Directive, effect, inject, input, signal, untracked } from '@angular/core';
import { RevealDirective } from './reveal.directive';

const ANIMATION_STEPS = 30;

/** Compte de 0 à la valeur cible quand l'élément `appReveal` parent devient visible. */
@Directive({
  selector: '[appCountUp]',
  host: { '[textContent]': 'current()' }
})
export class CountUpDirective {
  readonly appCountUp = input.required<number>();
  readonly current = signal(0);

  constructor() {
    const reveal = inject(RevealDirective);
    effect(() => {
      if (!reveal.visible()) {
        return;
      }
      const target = untracked(this.appCountUp);
      const increment = Math.ceil(target / ANIMATION_STEPS);
      const step = () => {
        const next = Math.min(this.current() + increment, target);
        this.current.set(next);
        if (next < target) {
          requestAnimationFrame(step);
        }
      };
      step();
    });
  }
}
