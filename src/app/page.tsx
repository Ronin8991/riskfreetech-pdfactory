import Image from "next/image";
import Link from "next/link";

const demos = [
  {
    name: "QuickRead",
    summary: "Un lettore rapido per contenuti chiari e senza distrazioni.",
    status: "Demo live",
    href: "https://quickread.nervapp.it",
    cta: "Apri demo",
    external: true,
  },
  {
    name: "Espo CRM (Demo)",
    summary: "Uno spazio semplice per contatti, lead e attività.",
    status: "In preparazione",
    href: "#contact",
    cta: "Richiedi accesso",
    external: false,
  },
  {
    name: "FileFlow",
    summary: "Prendi PDF, DOCX o JPG e converti, unisci, dividi, riordina o esporta.",
    status: "Demo concept",
    href: "#contact",
    cta: "Ricevi aggiornamenti",
    external: false,
  },
];

const steps = [
  {
    title: "Ascolto iniziale",
    description: "Partiamo dai tuoi obiettivi e dalle persone a cui ti rivolgi.",
  },
  {
    title: "Definiamo il percorso",
    description: "Costruiamo un piano che bilancia costi, tempi e impegno.",
  },
  {
    title: "Costruiamo insieme",
    description: "Condividiamo i progressi da subito per guidare la direzione.",
  },
  {
    title: "Cresciamo con te",
    description: "Miglioriamo nel tempo seguendo l’evoluzione delle esigenze.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen gradient-wash">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 grid-fade opacity-70" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-6 py-10">
          <nav className="flex flex-wrap items-center justify-between gap-6">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/riskfreetech_logo.png"
                alt="Risk Free Technologies"
                width={48}
                height={48}
                className="rounded-full bg-white/80 p-1"
              />
              <div className="leading-tight">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Risk Free</p>
              <p className="text-lg font-semibold text-slate-100">Technologies</p>
              </div>
            </Link>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
              <a href="#vision" className="hover:text-white transition-colors">Visione</a>
              <a href="#demos" className="hover:text-white transition-colors">Demo</a>
              <a href="#approach" className="hover:text-white transition-colors">Metodo</a>
              <a href="#contact" className="rounded-full border border-slate-600 px-4 py-2 text-slate-200 hover:border-slate-300 hover:text-white transition-colors">
                Parliamone
              </a>
            </div>
          </nav>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div className="fade-up">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Fondamenta digitali</p>
              <h1 className="font-display text-4xl md:text-6xl text-slate-100 mt-4 leading-tight">
                Una base solida e serena per il tuo prossimo passo.
              </h1>
              <p className="text-lg text-slate-300 mt-6 max-w-xl">
                Progettiamo strumenti semplici e curati che ti aiutano a muoverti più veloce senza perdere il controllo.
                Processi chiari, interfacce pulite e tecnologia che resta discreta.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#demos"
                  className="rounded-full bg-teal-400/20 px-6 py-3 text-white text-sm font-semibold shadow-lg shadow-teal-500/20 hover:bg-teal-400/30 transition-colors border border-teal-300/30"
                >
                  Scopri le demo
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-slate-300 hover:text-white transition-colors"
                >
                  Inizia una conversazione
                </a>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3 text-sm text-slate-300">
                <div className="rounded-2xl border border-slate-700 bg-slate-900/40 p-4">
                  Pronto in fretta
                </div>
                <div className="rounded-2xl border border-slate-700 bg-slate-900/40 p-4">
                  Facile da usare
                </div>
                <div className="rounded-2xl border border-slate-700 bg-slate-900/40 p-4">
                  Costruito per durare
                </div>
              </div>
            </div>
            <div className="fade-up-delay">
              <div className="relative rounded-[28px] border border-slate-700 bg-slate-900/60 p-6 shadow-2xl shadow-black/40">
                <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-teal-400/40 blur-2xl" aria-hidden="true" />
                <div className="space-y-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Missione</p>
                    <p className="mt-3 text-lg text-slate-100">
                      Trasformare idee in prodotti chiari e facili, che aiutano a lavorare meglio.
                    </p>
                  </div>
                  <div className="h-px bg-slate-700" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Visione</p>
                    <p className="mt-3 text-lg text-slate-100">
                      Un mondo in cui la tecnologia è amichevole, affidabile e umana.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="vision" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">I nostri valori</p>
            <h2 className="font-display text-3xl md:text-4xl text-slate-100 mt-4">
              Esperienze semplici che creano fiducia.
            </h2>
          </div>
          <div className="space-y-6 text-slate-300 text-lg">
            <p>
              Ci concentriamo sulla chiarezza: design pulito, flussi lineari e strumenti che si capiscono subito.
            </p>
            <p>
              Lavoriamo con ascolto e feedback sinceri. Il processo resta trasparente, così ogni passo ha senso.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Al centro le persone",
              text: "Costruiamo per le persone, non per le mode.",
            },
            {
              title: "Consegna essenziale",
              text: "Rilasciamo ciò che conta e lo rendiamo piacevole.",
            },
            {
              title: "Cura nel tempo",
              text: "Restiamo vicini e miglioriamo ciò che consegniamo.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-slate-700 bg-slate-900/60 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-100">{item.title}</h3>
              <p className="mt-3 text-slate-300">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="demos" className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Area demo</p>
            <h2 className="font-display text-3xl md:text-4xl text-slate-100 mt-4">
              La prova è nel prodotto.
            </h2>
          </div>
          <p className="max-w-xl text-slate-300 text-lg">
            Qui trovi le versioni iniziali di ciò che creiamo. Ogni demo è un esempio concreto del nostro metodo.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {demos.map((demo) => (
            <div key={demo.name} className="flex h-full flex-col rounded-3xl border border-slate-700 bg-slate-900/60 p-6 shadow-sm">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-slate-400">
                <span>{demo.status}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-100">{demo.name}</h3>
              <p className="mt-3 text-slate-300 flex-1">{demo.summary}</p>
              <a
                href={demo.href}
                target={demo.external ? "_blank" : undefined}
                rel={demo.external ? "noreferrer" : undefined}
                className="mt-6 inline-flex items-center justify-center rounded-full border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-teal-300 hover:text-teal-200 transition-colors"
              >
                {demo.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="approach" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] items-center">
          <div className="rounded-[32px] border border-slate-700 bg-slate-900/70 p-8 shadow-xl shadow-black/40">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Cosa possiamo creare</p>
            <h2 className="font-display text-3xl md:text-4xl text-slate-100 mt-4">
              Strumenti che semplificano il lavoro.
            </h2>
            <p className="mt-6 text-slate-300 text-lg">
              Aiutiamo i team a organizzare il lavoro, collegare le informazioni e trasformare le idee in risultati concreti.
              Niente gergo, solo soluzioni chiare.
            </p>
            <div className="mt-8 grid gap-4 text-sm text-slate-300">
              <div className="rounded-2xl border border-emerald-900/60 bg-emerald-950/50 px-4 py-3">
                Dashboard su misura e flussi semplici
              </div>
              <div className="rounded-2xl border border-amber-900/60 bg-amber-950/50 px-4 py-3">
                Interfacce pulite che tengono allineati
              </div>
              <div className="rounded-2xl border border-sky-900/60 bg-sky-950/50 px-4 py-3">
                Automazioni utili per il lavoro di ogni giorno
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Come lavoriamo</p>
            <h2 className="font-display text-3xl md:text-4xl text-slate-100 mt-4">
              Un processo stabile e condiviso.
            </h2>
            <div className="mt-8 space-y-5">
              {steps.map((step, index) => (
                <div key={step.title} className="flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-600 text-sm font-semibold text-slate-200">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-100">{step.title}</h3>
                    <p className="text-slate-300 mt-2">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-6 pb-24">
        <div className="rounded-[36px] bg-slate-950 px-8 py-12 text-white shadow-2xl shadow-black/40 md:px-14">
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-300">Pronti a partire</p>
              <h2 className="font-display text-3xl md:text-4xl mt-4">
                Raccontaci dove vuoi arrivare.
              </h2>
              <p className="mt-4 text-slate-300 text-lg max-w-xl">
                Stiamo costruendo la prossima versione di Risk Free Technologies. Se hai un’idea, ti aiutiamo
                a trasformarla in un piano chiaro e in un prodotto reale.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <Link
                href="/login"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 text-center hover:bg-slate-200 transition-colors"
              >
                Accesso clienti
              </Link>
              <a
                href="mailto:hello@riskfreetech.it"
                className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white text-center hover:border-white transition-colors"
              >
                Invia un messaggio
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-slate-950/60">
        <div className="max-w-6xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3 text-sm text-slate-300">
          <div>
            <p className="text-slate-100 font-semibold">Risk Free Technologies</p>
            <p className="mt-3">
              Costruiamo fondamenta digitali serene e affidabili per realtà di ogni dimensione.
            </p>
          </div>
          <div>
            <p className="text-slate-100 font-semibold">Esplora</p>
            <div className="mt-3 flex flex-col gap-2">
              <a href="#vision" className="hover:text-white">Visione</a>
              <a href="#demos" className="hover:text-white">Demo</a>
              <a href="#approach" className="hover:text-white">Metodo</a>
            </div>
          </div>
          <div>
            <p className="text-slate-100 font-semibold">Contatti</p>
            <p className="mt-3">hello@riskfreetech.it</p>
            <p className="mt-1">Base in Italia, operiamo da remoto ovunque.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
