import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  CONTACT,
  EXPERIENCES,
  FORMATIONS,
  PROJECTS,
  SKILL_GROUPS
} from './portfolio.data';

const ALL_PROJECTS = [...EXPERIENCES.flatMap((xp) => xp.projects), ...PROJECTS];
const LIVE_APPS = ALL_PROJECTS.filter((project) => project.image);

/**
 * Texte lu par la narratrice, une phrase par énoncé : les voix Google s'arrêtent
 * au-delà d'environ 15 secondes de texte continu.
 */
const NARRATION = [
  'Bonjour, et bienvenue sur le portfolio de Moustapha Dieng.',
  'Moustapha est développeur mobile et full stack, basé à Dakar.',
  "Depuis 2025, il travaille chez Jant Tech, où il conçoit et publie des applications sur l'App Store et Google Play.",
  "Parmi elles : Let's Go, pour le covoiturage. Negus, la carte de visite digitale. Jant Bi, pour gérer ses boutiques. Et Jant Pharma, une plateforme médicale.",
  'Il a aussi développé Yakalma, pour la livraison de repas, et ImmoForge, une plateforme immobilière.',
  "Formé à Simplon Sénégal et à l'université de Bambey, il travaille avec Ionic, Angular, Node.js et Laravel.",
  "Vous avez un projet d'application ? Écrivez-lui. Il vous répondra rapidement."
];
/** Voix féminines françaises connues (Edge, Chrome, macOS, iOS, Windows, Android). */
const FEMALE_VOICE = /denise|eloise|vivienne|ariane|brigitte|coralie|jacqueline|josephine|yvette|audrey|aur[eé]lie|am[eé]lie|marie|julie|hortense|virginie|l[eé]a|chantal|sylvie|google/i;
const NATURAL_VOICE = /natural|online|enhanced|premium|neural/i;
const MUSIC_VOLUME = 0.32;
/** Laisse le carillon d'ouverture sonner avant que la voix commence. */
const VOICE_DELAY_MS = 1500;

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
  /** Présentation en cours : française (synthèse vocale) ou wolof (enregistrement). */
  readonly playing = signal<'fr' | 'wo' | null>(null);
  readonly frPlaying = computed(() => this.playing() === 'fr');
  readonly woPlaying = computed(() => this.playing() === 'wo');
  readonly frLabel = computed(() => (this.frPlaying() ? 'Arrêter' : 'Écouter en français'));
  readonly woLabel = computed(() => (this.woPlaying() ? 'Taxawal' : 'Dégg ko ci wolof'));
  readonly selected = signal(0);
  readonly selectedApp = computed(() => LIVE_APPS[this.selected()]);

  private music?: HTMLAudioElement;
  private wolof?: HTMLAudioElement;
  private voiceTimer = 0;
  private fadeTimer = 0;

  constructor() {
    // Chrome charge la liste des voix en différé : on la demande dès l'ouverture.
    if (this.speechSupported) {
      speechSynthesis.getVoices();
    }
  }

  toggleWolof(): void {
    const wasPlaying = this.woPlaying();
    this.stopIntro();
    if (wasPlaying) {
      return;
    }
    // Voix enregistrée, carillon et musique déjà mixés dans un seul fichier.
    this.wolof ??= new Audio('assets/presentation-wolof.mp3');
    this.wolof.currentTime = 0;
    this.wolof.onended = () => this.stopIntro();
    void this.wolof.play();
    this.playing.set('wo');
  }

  toggleIntro(): void {
    const wasPlaying = this.frPlaying();
    this.stopIntro();
    if (wasPlaying) {
      return;
    }
    clearInterval(this.fadeTimer);
    this.music ??= new Audio('assets/presentation-ambiance.mp3');
    this.music.volume = MUSIC_VOLUME;
    this.music.currentTime = 0;
    void this.music.play();

    const voice = speechSynthesis
      .getVoices()
      .filter((candidate) => candidate.lang.toLowerCase().startsWith('fr') && FEMALE_VOICE.test(candidate.name))
      .sort(
        (a, b) =>
          Number(NATURAL_VOICE.test(b.name)) - Number(NATURAL_VOICE.test(a.name)) ||
          Number(b.lang === 'fr-FR') - Number(a.lang === 'fr-FR')
      )[0];

    speechSynthesis.cancel();
    // Énoncé vide prononcé pendant le clic : débloque la synthèse vocale sur iOS.
    speechSynthesis.speak(new SpeechSynthesisUtterance(''));
    this.voiceTimer = window.setTimeout(() => {
      NARRATION.forEach((sentence, index) => {
        const utterance = new SpeechSynthesisUtterance(sentence);
        utterance.lang = 'fr-FR';
        utterance.voice = voice ?? null;
        utterance.rate = 0.95;
        // Sans voix féminine installée, on rapproche le timbre de la voix par défaut.
        utterance.pitch = voice ? 1 : 1.25;
        if (index === NARRATION.length - 1) {
          utterance.onend = () => this.stopIntro();
        }
        speechSynthesis.speak(utterance);
      });
    }, VOICE_DELAY_MS);
    this.playing.set('fr');
  }

  stopIntro(): void {
    clearTimeout(this.voiceTimer);
    speechSynthesis.cancel();
    this.wolof?.pause();
    this.playing.set(null);
    const music = this.music;
    if (!music) {
      return;
    }
    // Fondu de la musique plutôt qu'une coupure sèche.
    clearInterval(this.fadeTimer);
    this.fadeTimer = window.setInterval(() => {
      music.volume = Math.max(0, music.volume - 0.02);
      if (music.volume === 0) {
        clearInterval(this.fadeTimer);
        music.pause();
      }
    }, 40);
  }
}
