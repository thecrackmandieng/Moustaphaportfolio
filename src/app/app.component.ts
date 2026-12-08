import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  inject,
  signal,
  viewChild
} from '@angular/core';
import { CountUpDirective } from './count-up.directive';
import {
  CONTACT,
  EXPERIENCES,
  FORMATIONS,
  PROJECTS,
  SKILL_GROUPS,
  YEARS_OF_EXPERIENCE
} from './portfolio.data';
import { RevealDirective } from './reveal.directive';

const HOVERABLE = 'a,button,.proj-card,.form-card,.contact-item';
const CURSOR_SIZE = 10;
const RING_SIZE = 38;
const RING_EASING = 0.12;

const ALL_PROJECTS = [...EXPERIENCES.flatMap((xp) => xp.projects), ...PROJECTS];
const ALL_SKILLS = SKILL_GROUPS.flatMap((group) => group.skills);

/** « a, b et c » */
const frenchList = (items: readonly string[]): string =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} et ${items.at(-1)}`;

const INTRO_TEXT =
  'Je suis Moustapha Dieng, développeur Full Stack et mobile basé à Dakar. ' +
  `${EXPERIENCES[0].role} chez ${EXPERIENCES[0].company} ${EXPERIENCES[0].period.toLowerCase()}, ` +
  `j'ai aussi travaillé chez ${frenchList(EXPERIENCES.slice(1).map((xp) => xp.company))}. ` +
  "Formé à Simplon Sénégal et à l'Université de Bambey, je publie des applications mobiles sur les stores. " +
  `Mon stack : ${frenchList(ALL_SKILLS.map((skill) => skill.name.replaceAll(' / ', ', ')))}. ` +
  `J'ai réalisé ${frenchList(ALL_PROJECTS.map((project) => `${project.name}, ${project.summary.replaceAll('&', 'et')}`))}. ` +
  `Vous pouvez me contacter au ${CONTACT.phone} ou par email à ${CONTACT.email}.`;

@Component({
  selector: 'app-root',
  imports: [RevealDirective, CountUpDirective],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  readonly contact = CONTACT;
  readonly skillGroups = SKILL_GROUPS;
  readonly experiences = EXPERIENCES;
  readonly projects = PROJECTS;
  readonly liveApps = ALL_PROJECTS.filter((project) => project.image);
  readonly formations = FORMATIONS;
  readonly year = new Date().getFullYear();
  readonly stats = [
    { value: ALL_PROJECTS.length, label: 'Projets réalisés' },
    { value: EXPERIENCES.length, label: 'Stages & CDD' },
    { value: ALL_SKILLS.length, label: 'Technologies' },
    { value: YEARS_OF_EXPERIENCE, label: "Années d'XP" }
  ] as const;
  readonly speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  readonly audioPlayed = signal(false);
  readonly menuOpen = signal(false);

  private readonly cursor = viewChild.required<ElementRef<HTMLElement>>('cursor');
  private readonly ring = viewChild.required<ElementRef<HTMLElement>>('cursorRing');

  constructor() {
    const zone = inject(NgZone);
    const destroyRef = inject(DestroyRef);

    // Le curseur bouge à chaque pixel : on reste hors zone pour ne déclencher aucune détection de changement.
    afterNextRender(() => {
      // Sur écran tactile, le curseur personnalisé est masqué : inutile de faire tourner l'animation.
      if (!matchMedia('(hover: hover)').matches) {
        return;
      }
      zone.runOutsideAngular(() => {
        const cursor = this.cursor().nativeElement;
        const ring = this.ring().nativeElement;
        let mouseX = 0;
        let mouseY = 0;
        let ringX = 0;
        let ringY = 0;
        let frameId = 0;

        const onMove = (event: MouseEvent) => {
          mouseX = event.clientX;
          mouseY = event.clientY;
          cursor.style.left = `${mouseX - CURSOR_SIZE / 2}px`;
          cursor.style.top = `${mouseY - CURSOR_SIZE / 2}px`;
        };
        const onHover = (event: MouseEvent) => {
          const hovering = event.type === 'mouseover' && !!(event.target as Element).closest(HOVERABLE);
          cursor.style.transform = hovering ? 'scale(2.5)' : 'scale(1)';
          ring.style.transform = hovering ? 'scale(1.5)' : 'scale(1)';
          ring.style.opacity = hovering ? '0.8' : '0.5';
        };
        const animateRing = () => {
          ringX += (mouseX - ringX) * RING_EASING;
          ringY += (mouseY - ringY) * RING_EASING;
          ring.style.left = `${ringX - RING_SIZE / 2}px`;
          ring.style.top = `${ringY - RING_SIZE / 2}px`;
          frameId = requestAnimationFrame(animateRing);
        };

        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseover', onHover);
        document.addEventListener('mouseout', onHover);
        animateRing();

        destroyRef.onDestroy(() => {
          cancelAnimationFrame(frameId);
          document.removeEventListener('mousemove', onMove);
          document.removeEventListener('mouseover', onHover);
          document.removeEventListener('mouseout', onHover);
        });
      });
    });
  }

  speakIntro(): void {
    const utterance = new SpeechSynthesisUtterance(INTRO_TEXT);
    utterance.lang = 'fr-FR';
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
    this.audioPlayed.set(true);
  }
}
