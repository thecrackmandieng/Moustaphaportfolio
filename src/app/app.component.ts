import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  CONTACT,
  EXPERIENCES,
  FORMATIONS,
  PROJECTS,
  SKILL_GROUPS
} from './portfolio.data';

const ALL_PROJECTS = [...EXPERIENCES.flatMap((xp) => xp.projects), ...PROJECTS];
const ALL_SKILLS = SKILL_GROUPS.flatMap((group) => group.skills);
const LIVE_APPS = ALL_PROJECTS.filter((project) => project.image);

/** « a, b et c » */
const frenchList = (items: readonly string[]): string =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} et ${items.at(-1)}`;

const INTRO_TEXT =
  'Je suis Moustapha Dieng, développeur Full Stack et mobile basé à Dakar. ' +
  `${EXPERIENCES[0].role} chez ${EXPERIENCES[0].company} ${EXPERIENCES[0].period.toLowerCase()}, ` +
  `j'ai aussi travaillé chez ${frenchList(EXPERIENCES.slice(1).map((xp) => xp.company))}. ` +
  "Formé à Simplon Sénégal et à l'Université de Bambey, je publie des applications mobiles sur les stores. " +
  `Mon stack : ${frenchList(ALL_SKILLS.map((skill) => skill.replaceAll(' / ', ', ')))}. ` +
  `J'ai réalisé ${frenchList(ALL_PROJECTS.map((project) => `${project.name}, ${project.summary.replaceAll('&', 'et')}`))}. ` +
  `Vous pouvez me contacter au ${CONTACT.phone} ou par email à ${CONTACT.email}.`;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  readonly contact = CONTACT;
  readonly current = EXPERIENCES[0];
  readonly experiences = EXPERIENCES;
  readonly skillGroups = SKILL_GROUPS;
  readonly formations = FORMATIONS;
  readonly liveApps = LIVE_APPS;
  readonly otherProjects = PROJECTS.filter((project) => !project.image);
  readonly storeAppsCount = LIVE_APPS.filter((app) => app.mobile === 'stores').length;
  /** Trois colonnes décalées pour le mur de captures du hero. */
  readonly wallColumns = [0, 2, 4].map((offset) => [...LIVE_APPS.slice(offset), ...LIVE_APPS.slice(0, offset)]);
  readonly year = new Date().getFullYear();
  readonly speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  readonly menuOpen = signal(false);
  readonly speaking = signal(false);
  readonly audioLabel = computed(() => (this.speaking() ? 'Arrêter la présentation' : 'Écouter ma présentation'));
  readonly selected = signal(0);
  readonly selectedApp = computed(() => LIVE_APPS[this.selected()]);

  toggleIntro(): void {
    speechSynthesis.cancel();
    if (this.speaking()) {
      this.speaking.set(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(INTRO_TEXT);
    utterance.lang = 'fr-FR';
    utterance.onend = () => this.speaking.set(false);
    speechSynthesis.speak(utterance);
    this.speaking.set(true);
  }
}
