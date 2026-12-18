import { AfterViewInit, Component, ElementRef, OnDestroy, inject, signal } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

interface Prodotto { nome: string; testo: string; disegno: 'crepe' | 'graffa' | 'cornetto' | 'coppa'; colore: string; foto?: string; }
interface Sede { citta: string; indirizzo: string; tel: string; verificata: boolean; }
interface Fiocco { x: number; size: number; dur: number; delay: number; drift: number; }
interface Spolvero { id: number; x: number; y: number; dx: number; dy: number; }

const TEL = '331 246 1699';

@Component({
  selector: 'app-root',
  template: `
<div class="avviso">Anteprima di proposta, non è il sito ufficiale di A' Graff. I dati segnati "da verificare" vanno confermati.</div>

<header class="nav">
  <a class="marchio" href="#top" aria-label="A' Graff, inizio pagina">
    <img src="logo.jpg" alt="A' Graff" width="629" height="211">
  </a>
  <nav>
    <a href="#dolci">Dolci</a>
    <a href="#sedi">Sedi</a>
    <a href="#contatti">Contatti</a>
  </nav>
  <a class="btn piccolo" [href]="'tel:+39' + telPulito">Chiama</a>
</header>

<main id="top">
  <section class="hero" (pointermove)="spolvera($event)">
    <div class="neve" aria-hidden="true">
      @for (f of fiocchi; track $index) {
        <i [style.left.%]="f.x" [style.width.px]="f.size" [style.height.px]="f.size"
           [style.animation-duration.s]="f.dur" [style.animation-delay.s]="f.delay" [style.--drift.px]="f.drift"></i>
      }
      @for (s of spolveri(); track s.id) {
        <b [style.left.px]="s.x" [style.top.px]="s.y" [style.--dx.px]="s.dx" [style.--dy.px]="s.dy"></b>
      }
    </div>

    <div class="hero-testo">
      <p class="dal">Dolcezza dal 2012 <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3 1.7-1.8 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg></p>
      <h1 class="titolo">@for (w of titolo; track $index) {<span class="w">{{ w }}</span> }</h1>
      <p class="sotto">Tre laboratori del gusto tra Sant'Anastasia, Volla e Portici. Passa a trovarci o chiamaci per ordinare.</p>
      <div class="azioni">
        <a class="btn" [href]="'tel:+39' + telPulito">Chiama {{ tel }}</a>
        <a class="btn wa" [href]="wa" target="_blank" rel="noopener">Scrivici su WhatsApp</a>
      </div>
      <p class="num">Tel. {{ tel }} · chiusi martedì e mercoledì</p>
    </div>

    <div class="vetrina">
      <video class="loop" autoplay muted loop playsinline preload="auto" poster="poster.jpg" aria-label="Video animato con graffe, crêpe e cornetti che girano su un piatto">
        <source src="hero.mp4" type="video/mp4">
      </video>
      <img class="vola v1" src="graffa.png" alt="" aria-hidden="true">
      <img class="vola v2" src="cornetto.png" alt="" aria-hidden="true">
      <img class="vola v3" src="crepe.png" alt="" aria-hidden="true">
    </div>
    <p class="tocca" aria-hidden="true">Tocca ovunque: piovono graffe</p>
  </section>

  <section class="nastro" aria-hidden="true">
    <div>
      @for (n of [1,2]; track n) {
        <span>crêpes golose ✦ graffe zuccherate ✦ cornetti caldi ✦ yogurt gelato ✦ dolciumi ✦&nbsp;</span>
      }
    </div>
  </section>

  <section id="dolci" class="dolci">
    <h2>Il nostro banco</h2>
    <p class="intro">Passa il mouse (o il dito) sui dolci: la glassa cola da sola.</p>
    <div class="griglia">
      @for (p of prodotti; track p.nome) {
        <article class="card rivela" [style.--c]="p.colore" tabindex="0">
          <svg class="glassa" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0h300v18c-10 0-10 30-22 30s-10-26-22-26-8 18-20 18-12-30-26-30-10 40-24 40-12-28-24-28-10 14-22 14S128 6 114 6s-12 34-26 34S78 16 64 16 52 30 40 30 30 8 18 8 6 26 0 26z"/>
          </svg>
          @if (p.foto) {
            <img class="ill foto" [src]="p.foto" [alt]="p.nome" width="400" height="400" loading="lazy">
          } @else {
            <svg class="ill" viewBox="0 0 200 200" aria-hidden="true"><use [attr.href]="'#' + p.disegno"/></svg>
          }
          <h3>{{ p.nome }}</h3>
          <p>{{ p.testo }}</p>
        </article>
      }
    </div>
    <p class="nota">Prodotti indicativi, ricavati dalle categorie su Google Maps e dal nome del locale. Le foto sono immagini illustrative generate: vanno sostituite con le foto reali del laboratorio.</p>
  </section>

  <section class="storia">
    <div class="cifra">{{ anno() }}</div>
    <div>
      <h2>Una piccola storia di zucchero</h2>
      <p>Dal 2012 A' Graff porta in tavola dolcezza a Volla, Portici e Sant'Anastasia. Su Instagram ci seguono oltre 2.200 golosi: "Stasera concediti un po' di dolcezza" è il nostro invito di sempre.</p>
    </div>
  </section>

  <section id="sedi" class="sedi">
    <h2>Le nostre tre sedi</h2>
    <div class="griglia tre">
      @for (s of sedi; track s.citta) {
        <article class="sede rivela">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>
          <h3>{{ s.citta }}</h3>
          <p [class.daver]="!s.verificata">{{ s.indirizzo }}</p>
          <p [class.daver]="!s.verificata">{{ s.tel }}</p>
          @if (s.verificata) {
            <a class="link" [href]="maps(s)" target="_blank" rel="noopener">Apri in Maps</a>
          }
        </article>
      }
    </div>
    <div class="orari">
      <h3>Orari</h3>
      <div class="giorni">
        @for (g of giorni; track g.n) {
          <div [class.chiuso]="g.chiuso"><strong>{{ g.n }}</strong><span>{{ g.chiuso ? 'Chiuso' : 'Aperto' }}</span></div>
        }
      </div>
      <p class="nota">Chiusura martedì e mercoledì dalla bio Instagram. Fasce orarie da verificare.</p>
    </div>
  </section>

  <section id="contatti" class="contatti">
    <svg class="grande" viewBox="0 0 200 200" aria-hidden="true"><use href="#graffa"/></svg>
    <h2>Hai voglia di qualcosa di dolce?</h2>
    <p>Chiamaci o scrivici per ordini, torte e vassoi per le feste.</p>
    <div class="azioni centro">
      <a class="btn chiaro" [href]="'tel:+39' + telPulito">Chiama {{ tel }}</a>
      <a class="btn wa" [href]="wa" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn bordo" href="https://www.instagram.com/agraff._/" target="_blank" rel="noopener">Instagram &#64;agraff._</a>
    </div>
    <p class="nota chiara">WhatsApp collegato allo stesso numero: da verificare che sia attivo.</p>
  </section>
</main>
<div class="decor" aria-hidden="true">
  <img class="px p1" src="graffa.png" alt="">
  <img class="px p2" src="cornetto.png" alt="">
  <img class="px p3" src="crepe.png" alt="">
  <img class="px p4" src="graffa.png" alt="">
</div>

<footer>
  <span>A' Graff · Via Antonio d'Auria 230, Sant'Anastasia (NA) · Tel. {{ tel }}</span>
  <span>Anteprima realizzata come proposta</span>
</footer>

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <radialGradient id="pasta" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#F6B25E"/><stop offset=".7" stop-color="#D98530"/><stop offset="1" stop-color="#A85A1C"/></radialGradient>
    <linearGradient id="sfoglia" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F5BC6A"/><stop offset="1" stop-color="#C0702A"/></linearGradient>
    <symbol id="graffa" viewBox="0 0 200 200">
      <ellipse cx="100" cy="112" rx="82" ry="70" fill="#7a3f14" opacity=".18"/>
      <path fill-rule="evenodd" fill="url(#pasta)" d="M100 22a78 74 0 1 1 0 148a78 74 0 1 1 0-148zm0 50a24 22 0 1 0 0 44a24 22 0 1 0 0-44z"/>
      <g fill="#fff" opacity=".95">
        <circle cx="52" cy="70" r="3"/><circle cx="70" cy="50" r="2.4"/><circle cx="98" cy="40" r="3"/><circle cx="130" cy="48" r="2.4"/><circle cx="150" cy="70" r="3"/><circle cx="160" cy="100" r="2.2"/><circle cx="150" cy="130" r="3"/><circle cx="126" cy="150" r="2.4"/><circle cx="96" cy="156" r="3"/><circle cx="66" cy="146" r="2.4"/><circle cx="46" cy="122" r="3"/><circle cx="40" cy="96" r="2.4"/><circle cx="80" cy="64" r="1.8"/><circle cx="122" cy="66" r="1.8"/><circle cx="134" cy="98" r="1.8"/><circle cx="118" cy="132" r="1.8"/><circle cx="78" cy="130" r="1.8"/><circle cx="64" cy="98" r="1.8"/>
      </g>
    </symbol>
    <symbol id="crepe" viewBox="0 0 200 200">
      <path d="M22 150 L100 28 L178 150 Q100 176 22 150z" fill="#F3C27A"/>
      <path d="M22 150 L100 28 L120 150 Q70 166 22 150z" fill="#E9A859"/>
      <path d="M40 120c20 8 30-6 48 2s28-8 48 0 20-4 30 2" stroke="#4A2C1A" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M58 92c14 6 24-4 38 2s22-6 36 0" stroke="#4A2C1A" stroke-width="7" fill="none" stroke-linecap="round"/>
      <g fill="#F7B6C8"><circle cx="70" cy="138" r="5"/><circle cx="104" cy="104" r="4"/><circle cx="136" cy="134" r="5"/></g>
    </symbol>
    <symbol id="cornetto" viewBox="0 0 200 200">
      <path d="M18 128c10-40 40-62 82-62s72 22 82 62c-14-8-26-8-34 2-8-22-26-30-48-30s-40 8-48 30c-8-10-20-10-34-2z" fill="url(#sfoglia)"/>
      <path d="M62 100c6-26 20-40 38-40s32 14 38 40c-10-6-24-8-38-8s-28 2-38 8z" fill="#E59A45"/>
      <path d="M100 62v36M76 72l8 26M124 72l-8 26" stroke="#A85A1C" stroke-width="4" stroke-linecap="round"/>
      <g fill="#fff"><circle cx="70" cy="86" r="2"/><circle cx="96" cy="72" r="2.4"/><circle cx="120" cy="80" r="2"/><circle cx="140" cy="96" r="2"/><circle cx="50" cy="106" r="2"/></g>
    </symbol>
    <symbol id="coppa" viewBox="0 0 200 200">
      <path d="M50 92h100l-14 76c-2 8-8 12-16 12H80c-8 0-14-4-16-12z" fill="#3A8FD6"/>
      <path d="M44 92c0-30 26-52 56-52s56 22 56 52z" fill="#FFF4E0"/>
      <path d="M58 84c8-22 26-34 42-34" stroke="#F7B6C8" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="122" cy="40" r="12" fill="#D2203B"/><path d="M122 28c2-10 8-14 14-16" stroke="#3d7a2a" stroke-width="3" fill="none"/>
      <g fill="#4A2C1A"><rect x="78" y="64" width="4" height="10" rx="2" transform="rotate(30 80 69)"/><rect x="104" y="70" width="4" height="10" rx="2" transform="rotate(-20 106 75)"/><rect x="128" y="74" width="4" height="10" rx="2" transform="rotate(50 130 79)"/></g>
    </symbol>
  </defs>
</svg>
  `,
})
export class App implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private ctx?: gsap.Context;
  protected readonly titolo = 'Crêpes, graffe e dolci fatti con il cuore'.split(' ');
  protected readonly anno = signal(2012);
  protected readonly tel = TEL;
  protected readonly telPulito = TEL.replace(/\s/g, '');
  protected readonly wa = 'https://wa.me/39' + TEL.replace(/\s/g, '') + '?text=' + encodeURIComponent("Ciao A' Graff! Vorrei fare un ordine 🧡");

  protected readonly prodotti: Prodotto[] = [
    { nome: 'Crêpes', testo: 'Sottili, calde e piegate al momento, con creme spalmabili, frutta e granelle.', disegno: 'crepe', colore: '#4A2C1A', foto: 'crepe.png' },
    { nome: 'Graffe', testo: 'Il dolce che ci dà il nome: soffici, fritte e passate nello zucchero.', disegno: 'graffa', colore: '#F7B6C8', foto: 'graffa.png' },
    { nome: 'Cornetti', testo: 'Sfogliati e dorati, vuoti o farciti, per colazione o per una pausa golosa.', disegno: 'cornetto', colore: '#3A8FD6', foto: 'cornetto.png' },
    { nome: 'Yogurt gelato', testo: 'Fresco e cremoso, con topping a scelta per chi vuole qualcosa di leggero.', disegno: 'coppa', colore: '#F7B6C8' },
  ];

  protected readonly sedi: Sede[] = [
    { citta: "Sant'Anastasia", indirizzo: "Via Antonio d'Auria 230, 80048", tel: 'Tel. ' + TEL, verificata: true },
    { citta: 'Volla', indirizzo: 'Indirizzo da verificare', tel: 'Telefono da verificare', verificata: false },
    { citta: 'Portici', indirizzo: 'Indirizzo da verificare', tel: 'Telefono da verificare', verificata: false },
  ];

  protected readonly giorni = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom']
    .map(n => ({ n, chiuso: n === 'Mar' || n === 'Mer' }));

  protected readonly fiocchi: Fiocco[] = Array.from({ length: 46 }, () => ({
    x: Math.random() * 100,
    size: 3 + Math.random() * 6,
    dur: 7 + Math.random() * 9,
    delay: -Math.random() * 16,
    drift: (Math.random() - 0.5) * 80,
  }));

  protected readonly spolveri = signal<Spolvero[]>([]);
  private nextId = 0;
  private ultimo = 0;

  ngAfterViewInit(): void {
    const ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (ridotto) return;
    const root = this.host.nativeElement as HTMLElement;
    this.ctx = gsap.context(() => {
      gsap.from('.titolo .w', { y: 60, opacity: 0, rotate: () => gsap.utils.random(-12, 12), scale: 0.8, duration: 0.9, ease: 'back.out(2)', stagger: 0.06, delay: 0.1 });
      gsap.from('.dal, .sotto, .hero .azioni, .num', { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, delay: 0.5 });
      gsap.from('.vetrina .loop', { scale: 0.6, rotate: -30, opacity: 0, duration: 1.2, ease: 'elastic.out(1, 0.6)', delay: 0.2 });
      gsap.from('.vetrina .vola', { scale: 0, opacity: 0, duration: 0.8, ease: 'back.out(3)', stagger: 0.15, delay: 0.9 });
      gsap.utils.toArray<HTMLElement>('.rivela').forEach((el, i) => {
        gsap.from(el, { y: 70, opacity: 0, scale: 0.92, rotate: i % 2 ? 3 : -3, duration: 0.8, ease: 'back.out(1.6)',
          scrollTrigger: { trigger: el, start: 'top 88%' } });
      });
      gsap.from('.dolci h2, .sedi h2, .storia h2, .contatti h2', { y: 40, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: '.dolci', start: 'top 80%' } });
      const conta = { v: 1990 };
      gsap.to(conta, { v: 2012, duration: 1.6, ease: 'power2.out', snap: { v: 1 }, onUpdate: () => this.anno.set(Math.round(conta.v)),
        scrollTrigger: { trigger: '.storia', start: 'top 75%' } });
      // parallax pastries drifting and spinning with the scroll
      const vel = [0.6, -0.4, 0.8, -0.7];
      gsap.utils.toArray<HTMLElement>('.decor .px').forEach((el, i) => {
        gsap.to(el, { yPercent: vel[i] * -260, rotate: vel[i] * 360, ease: 'none',
          scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 1 } });
      });
      gsap.to('.nastro div', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.nastro', scrub: 1 } });
    }, root);
    root.addEventListener('pointerdown', this.pioggia);
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
    (this.host.nativeElement as HTMLElement).removeEventListener('pointerdown', this.pioggia);
  }

  // tap anywhere: a burst of tiny graffe, cornetti and sugar flies out with gravity
  private readonly pioggia = (e: PointerEvent): void => {
    if ((e.target as HTMLElement).closest('a,button,video')) return;
    const foto = ['graffa.png', 'cornetto.png', 'crepe.png'];
    for (let i = 0; i < 14; i++) {
      const zucchero = i > 8;
      const el = document.createElement(zucchero ? 'i' : 'img');
      el.className = zucchero ? 'scoppio zucchero' : 'scoppio';
      if (!zucchero) (el as HTMLImageElement).src = foto[i % 3];
      el.style.left = e.clientX + 'px';
      el.style.top = e.clientY + 'px';
      document.body.appendChild(el);
      const ang = gsap.utils.random(-Math.PI, 0);
      const forza = gsap.utils.random(120, 320);
      gsap.timeline({ onComplete: () => el.remove() })
        .to(el, { x: Math.cos(ang) * forza, y: Math.sin(ang) * forza, rotate: gsap.utils.random(-360, 360), scale: gsap.utils.random(0.7, 1.3), duration: 0.55, ease: 'power2.out' })
        .to(el, { y: '+=' + gsap.utils.random(260, 480), opacity: 0, duration: 0.9, ease: 'power2.in' });
    }
  };

  protected maps(s: Sede): string {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent("A' Graff " + s.indirizzo + ' ' + s.citta);
  }

  protected spolvera(e: PointerEvent): void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const now = performance.now();
    if (now - this.ultimo < 40) return;
    this.ultimo = now;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const nuovi = Array.from({ length: 3 }, () => ({
      id: this.nextId++,
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      dx: (Math.random() - 0.5) * 60,
      dy: 30 + Math.random() * 60,
    }));
    this.spolveri.update(l => [...l, ...nuovi].slice(-60));
    const ids = new Set(nuovi.map(n => n.id));
    setTimeout(() => this.spolveri.update(l => l.filter(s => !ids.has(s.id))), 1100);
  }
}
