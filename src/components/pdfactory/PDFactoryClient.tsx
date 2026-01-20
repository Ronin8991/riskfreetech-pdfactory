"use client";

import { useMemo, useState, useEffect } from "react";

type Language = "en" | "it";

type PreviewItem = {
  id: string;
  file: File;
  url?: string;
  kind: "pdf" | "image" | "docx" | "other";
  error?: string;
};

const MAX_FILE_MB = 25;
const MAX_TOTAL_MB = 100;

const translations = {
  en: {
    brand: "PDFactory",
    heroTag: "PDFactory",
    heroTitle: "Build, remix, and ship PDFs with a workspace that feels like design software.",
    heroCopy:
      "PDFactory brings all your sources together, then lets you split, merge, cut, reorder, and truncate pages in one visual flow. No hidden steps, no messy dialogs — just the exact output you need.",
    ctaPrimary: "Request early access",
    ctaSecondary: "View prototype flow",
    badges: ["PDF, DOCX, JPG input", "Real-time preview", "Batch-ready exports"],
    workspaceLabel: "Workspace",
    workspaceProject: "Project: Vendor Onboarding",
    workspaceStatus: "14 pages ready",
    inputStack: "Input stack",
    addFiles: "Add files",
    pageTimeline: "Page timeline",
    timelineHint: "Drag to reorder. Select ranges to split or crop.",
    toolsetTag: "Toolset",
    toolsetTitle: "Every PDF action in one continuous lane.",
    toolsetCopy:
      "PDFactory eliminates the back-and-forth between separate apps. Everything happens inside one project view, with visual cues, smart presets, and instant feedback on output size and quality.",
    workflowTag: "Workflow",
    workflowTitle: "A workflow built for teams, not tabs.",
    workflowCopy:
      "Share templates, keep every operation visible, and export with the same quality every time. PDFactory is designed for repeatable output without sacrificing flexibility.",
    workflowBadges: ["Live collaboration", "Audit-friendly history", "Reusable presets"],
    presetsTag: "Presets",
    presetsTitle: "Save a flow. Share it with the team.",
    presetsCta: "Build a preset",
    loadingTag: "Loading & handling",
    loadingTitle: "Clear states from upload to export.",
    loadingCopy:
      "Every file shows progress, conversion status, and a live preview. PDFactory keeps the workflow understandable even when multiple formats are being processed at once.",
    queueTitle: "Processing queue",
    queueBadge: "Live",
    queueNote: "Previews stay visible while files finalize in the background.",
    demoTag: "Live demo",
    demoTitle: "Try a demo workspace in your browser.",
    demoCopy:
      "This demo runs entirely in your browser. Files never leave your device. Previews are generated locally and cleared when you refresh.",
    demoHint:
      "Drop files or click to upload. We'll generate local previews for PDFs and images.",
    demoLimit: `Limits: ${MAX_FILE_MB} MB per file, ${MAX_TOTAL_MB} MB total.`,
    demoDisclaimerTitle: "Demo limitations",
    demoDisclaimerCopy:
      "Large PDFs, scanned documents, and DOCX files may show reduced fidelity or no preview. For full accuracy and heavy workloads, the production version uses a backend rendering pipeline.",
    fileListTitle: "Uploaded files",
    emptyState: "No files yet. Upload PDFs, images, or DOCX files to preview.",
    unsupported: "Preview unavailable in-browser",
    sizeError: (name: string) => `${name} exceeds the ${MAX_FILE_MB} MB limit and was skipped.`,
    totalError: (name: string) => `${name} exceeds the total ${MAX_TOTAL_MB} MB limit and was skipped.`,
    clearAll: "Clear all",
    language: "Language",
  },
  it: {
    brand: "PDFactory",
    heroTag: "PDFactory",
    heroTitle: "Crea, rimixa e consegna PDF con un workspace che sembra software di design.",
    heroCopy:
      "PDFactory unisce tutte le sorgenti e ti permette di dividere, unire, tagliare, riordinare e troncare le pagine in un unico flusso visivo. Nessun passaggio nascosto, nessun dialogo complesso: solo l'output che serve.",
    ctaPrimary: "Richiedi accesso",
    ctaSecondary: "Vedi il flusso",
    badges: ["Input PDF, DOCX, JPG", "Anteprima in tempo reale", "Esportazioni batch"],
    workspaceLabel: "Workspace",
    workspaceProject: "Progetto: Onboarding fornitori",
    workspaceStatus: "14 pagine pronte",
    inputStack: "Stack in ingresso",
    addFiles: "Aggiungi file",
    pageTimeline: "Timeline pagine",
    timelineHint: "Trascina per riordinare. Seleziona intervalli per dividere o ritagliare.",
    toolsetTag: "Strumenti",
    toolsetTitle: "Tutte le azioni PDF in un'unica corsia continua.",
    toolsetCopy:
      "PDFactory elimina il passaggio continuo tra app diverse. Tutto avviene in un'unica vista di progetto, con segnali visivi, preset intelligenti e feedback immediato su dimensione e qualità.",
    workflowTag: "Workflow",
    workflowTitle: "Un workflow pensato per i team, non per i tab.",
    workflowCopy:
      "Condividi template, mantieni ogni operazione visibile e esporta con la stessa qualità ogni volta. PDFactory è pensato per risultati ripetibili senza perdere flessibilità.",
    workflowBadges: ["Collaborazione live", "Storico audit", "Preset riutilizzabili"],
    presetsTag: "Preset",
    presetsTitle: "Salva un flusso. Condividilo con il team.",
    presetsCta: "Crea un preset",
    loadingTag: "Caricamento & gestione",
    loadingTitle: "Stati chiari dal caricamento all'esportazione.",
    loadingCopy:
      "Ogni file mostra avanzamento, stato di conversione e anteprima live. PDFactory mantiene il flusso comprensibile anche con più formati in lavorazione.",
    queueTitle: "Coda di lavorazione",
    queueBadge: "Live",
    queueNote: "Le anteprime restano visibili mentre i file si completano in background.",
    demoTag: "Demo live",
    demoTitle: "Prova un workspace demo nel browser.",
    demoCopy:
      "Questa demo gira interamente nel browser. I file non lasciano mai il tuo dispositivo. Le anteprime vengono generate in locale e si svuotano al refresh.",
    demoHint:
      "Trascina i file o clicca per caricare. Generiamo anteprime locali per PDF e immagini.",
    demoLimit: `Limiti: ${MAX_FILE_MB} MB per file, ${MAX_TOTAL_MB} MB totali.`,
    demoDisclaimerTitle: "Limiti della demo",
    demoDisclaimerCopy:
      "PDF molto grandi, documenti scannerizzati e file DOCX possono mostrare qualità ridotta o nessuna anteprima. Per massima fedeltà e carichi pesanti, la versione finale usa un backend di rendering.",
    fileListTitle: "File caricati",
    emptyState: "Nessun file caricato. Carica PDF, immagini o DOCX per l'anteprima.",
    unsupported: "Anteprima non disponibile nel browser",
    sizeError: (name: string) => `${name} supera il limite di ${MAX_FILE_MB} MB ed è stato ignorato.`,
    totalError: (name: string) => `${name} supera il limite totale di ${MAX_TOTAL_MB} MB ed è stato ignorato.`,
    clearAll: "Svuota tutto",
    language: "Lingua",
  },
} as const;

const tools = {
  en: [
    {
      title: "Convert",
      detail: "PDF, DOCX, JPG, PNG, TIFF, and more into a single clean PDF.",
    },
    {
      title: "Rearrange",
      detail: "Drag pages into the exact order you want with instant previews.",
    },
    {
      title: "Split",
      detail: "Extract ranges or split by size, bookmarks, or detected chapters.",
    },
    {
      title: "Merge",
      detail: "Combine multiple documents into a unified, numbered output.",
    },
    {
      title: "Cut",
      detail: "Trim margins, crop regions, or remove cover sheets in seconds.",
    },
    {
      title: "Truncate",
      detail: "Set hard page limits and auto-end files at a chosen point.",
    },
  ],
  it: [
    {
      title: "Converti",
      detail: "PDF, DOCX, JPG, PNG, TIFF e altri formati in un unico PDF pulito.",
    },
    {
      title: "Riordina",
      detail: "Trascina le pagine nell'ordine esatto con anteprime immediate.",
    },
    {
      title: "Dividi",
      detail: "Estrai intervalli o dividi per dimensione, segnalibri o capitoli rilevati.",
    },
    {
      title: "Unisci",
      detail: "Combina più documenti in un output unico e numerato.",
    },
    {
      title: "Taglia",
      detail: "Rifila margini, ritaglia aree o rimuovi copertine in pochi secondi.",
    },
    {
      title: "Tronca",
      detail: "Imposta limiti di pagine e chiudi automaticamente al punto scelto.",
    },
  ],
};

const workflow = {
  en: [
    {
      step: "01",
      title: "Drop your sources",
      copy: "Add PDFs, DOCX, JPG, and scans together. PDFactory builds one workspace timeline.",
    },
    {
      step: "02",
      title: "Shape the flow",
      copy: "Reorder, merge, split, and crop in a single visual lane — no separate dialogs.",
    },
    {
      step: "03",
      title: "Deliver the PDF",
      copy: "Export to PDF with naming, compression, and page-range rules already applied.",
    },
  ],
  it: [
    {
      step: "01",
      title: "Carica le sorgenti",
      copy: "Aggiungi PDF, DOCX, JPG e scansioni insieme. PDFactory crea una timeline unica.",
    },
    {
      step: "02",
      title: "Modella il flusso",
      copy: "Riordina, unisci, dividi e ritaglia in un'unica corsia visiva — senza dialog separati.",
    },
    {
      step: "03",
      title: "Consegna il PDF",
      copy: "Esporta in PDF con naming, compressione e regole di intervallo già impostate.",
    },
  ],
};

const presets = {
  en: [
    {
      title: "Client dossier",
      meta: "Merge + split by section",
      chips: ["Contracts", "Invoices", "Notes"],
    },
    {
      title: "Legal bundle",
      meta: "Reorder + stamp + truncate",
      chips: ["Appendix A", "Exhibits", "Signatures"],
    },
    {
      title: "Internal review",
      meta: "Crop + highlight + export",
      chips: ["Redline", "Comments", "Final"],
    },
  ],
  it: [
    {
      title: "Dossier cliente",
      meta: "Unisci + dividi per sezione",
      chips: ["Contratti", "Fatture", "Note"],
    },
    {
      title: "Fascicolo legale",
      meta: "Riordina + timbra + tronca",
      chips: ["Appendice A", "Allegati", "Firme"],
    },
    {
      title: "Revisione interna",
      meta: "Ritaglia + evidenzia + esporta",
      chips: ["Revisioni", "Commenti", "Finale"],
    },
  ],
};

const queueItems = {
  en: [
    { name: "Supplier-Pack.pdf", status: "Rendering previews", progress: "72%" },
    { name: "BrandAssets.zip", status: "Extracting images", progress: "48%" },
    { name: "Signed-Form.docx", status: "Converting to PDF", progress: "90%" },
  ],
  it: [
    { name: "Supplier-Pack.pdf", status: "Rendering anteprime", progress: "72%" },
    { name: "BrandAssets.zip", status: "Estrazione immagini", progress: "48%" },
    { name: "Signed-Form.docx", status: "Conversione in PDF", progress: "90%" },
  ],
};

const demoTypes = {
  pdf: "application/pdf",
  image: "image/",
  docx:
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

export default function PDFactoryClient() {
  const [language, setLanguage] = useState<Language>("en");
  const [items, setItems] = useState<PreviewItem[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const t = translations[language];

  const totalSizeMb = useMemo(() => {
    return items.reduce((acc, item) => acc + item.file.size, 0) / (1024 * 1024);
  }, [items]);

  useEffect(() => {
    return () => {
      items.forEach((item) => {
        if (item.url) {
          URL.revokeObjectURL(item.url);
        }
      });
    };
  }, [items]);

  const detectKind = (file: File): PreviewItem["kind"] => {
    if (file.type === demoTypes.pdf) return "pdf";
    if (file.type.startsWith(demoTypes.image)) return "image";
    if (file.type === demoTypes.docx) return "docx";
    return "other";
  };

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const nextErrors: string[] = [];
    const nextItems: PreviewItem[] = [];
    let runningTotal = totalSizeMb;

    Array.from(fileList).forEach((file) => {
      const fileSizeMb = file.size / (1024 * 1024);
      if (fileSizeMb > MAX_FILE_MB) {
        nextErrors.push(t.sizeError(file.name));
        return;
      }
      if (runningTotal + fileSizeMb > MAX_TOTAL_MB) {
        nextErrors.push(t.totalError(file.name));
        return;
      }
      runningTotal += fileSizeMb;
      const kind = detectKind(file);
      const url = kind === "pdf" || kind === "image" ? URL.createObjectURL(file) : undefined;
      nextItems.push({
        id: `${file.name}-${file.lastModified}`,
        file,
        url,
        kind,
      });
    });

    setErrors(nextErrors);
    setItems((prev) => [...prev, ...nextItems]);
  };

  const clearAll = () => {
    items.forEach((item) => {
      if (item.url) {
        URL.revokeObjectURL(item.url);
      }
    });
    setItems([]);
    setErrors([]);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-40 right-10 h-[420px] w-[420px] rounded-full bg-red-200/60 blur-[140px]" />
          <div className="absolute top-20 left-10 h-[300px] w-[300px] rounded-full bg-rose-200/40 blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-amber-100/30 blur-[140px]" />
        </div>

        <section className="relative max-w-6xl mx-auto px-6 pt-10 pb-20">
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span className="uppercase tracking-[0.3em] text-rose-500">{t.brand}</span>
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">{t.language}</span>
              <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1">
                {([
                  { label: "EN", value: "en" },
                  { label: "IT", value: "it" },
                ] as const).map((lang) => (
                  <button
                    key={lang.value}
                    onClick={() => setLanguage(lang.value)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      language === lang.value
                        ? "bg-red-600 text-white"
                        : "text-slate-500 hover:text-red-600"
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.4em] text-rose-500">{t.heroTag}</p>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
                {t.heroTitle}
              </h1>
              <p className="mt-6 text-lg text-slate-600">{t.heroCopy}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button className="rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/20 hover:bg-red-700 transition-colors">
                  {t.ctaPrimary}
                </button>
                <button className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:border-red-400 hover:text-red-600 transition-colors">
                  {t.ctaSecondary}
                </button>
              </div>
              <div className="mt-10 flex flex-wrap gap-3 text-xs text-slate-500">
                {t.badges.map((item) => (
                  <span key={item} className="rounded-full border border-slate-200 bg-white/90 px-4 py-2">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex-1">
              <div className="rounded-[28px] border border-slate-200 bg-white/90 p-6 shadow-2xl shadow-slate-900/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{t.workspaceLabel}</p>
                    <p className="mt-2 text-lg font-semibold text-slate-800">{t.workspaceProject}</p>
                  </div>
                  <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                    {t.workspaceStatus}
                  </span>
                </div>

                <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="rounded-2xl border border-dashed border-rose-200 bg-rose-50/60 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-700">{t.inputStack}</p>
                      <button className="text-xs font-semibold text-rose-600">{t.addFiles}</button>
                    </div>
                    <div className="mt-4 space-y-3">
                      {[
                        { name: "OfferLetter.docx", pages: 3 },
                        { name: "ID-Scan.jpg", pages: 1 },
                        { name: "Onboarding.pdf", pages: 10 },
                      ].map((file) => (
                        <div
                          key={file.name}
                          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 flex items-center justify-between"
                        >
                          <span>{file.name}</span>
                          <span className="text-xs text-slate-500">{file.pages} pg</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                    <p className="text-sm font-semibold text-slate-700">{t.pageTimeline}</p>
                    <div className="mt-4 grid grid-cols-3 gap-3">
                      {Array.from({ length: 6 }).map((_, index) => (
                        <div
                          key={`page-${index}`}
                          className="h-20 rounded-lg border border-slate-200 bg-gradient-to-br from-rose-50 to-white"
                        >
                          <div className="flex h-full items-end justify-end p-2 text-[10px] text-slate-400">
                            {index + 1}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700">
                      {t.timelineHint}
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 md:grid-cols-3">
                  {[
                    { label: "Merge", value: "On" },
                    { label: "Compression", value: "Balanced" },
                    { label: "Output", value: "PDF/A" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                      <p className="mt-2 text-sm font-semibold text-slate-800">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid gap-8 md:grid-cols-2 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-rose-500">{t.toolsetTag}</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl">{t.toolsetTitle}</h2>
          </div>
          <p className="text-lg text-slate-600">{t.toolsetCopy}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools[language].map((tool) => (
            <div key={tool.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5">
              <div className="flex items-center justify-between">
                <p className="text-lg font-semibold text-slate-800">{tool.title}</p>
                <span className="text-xs uppercase tracking-[0.2em] text-rose-500">Action</span>
              </div>
              <p className="mt-4 text-sm text-slate-600">{tool.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative max-w-6xl mx-auto px-6 pb-20">
        <div className="rounded-[32px] border border-rose-200 bg-red-600 px-6 py-12 text-white">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-rose-200">{t.workflowTag}</p>
              <h2 className="mt-4 font-display text-3xl md:text-4xl">{t.workflowTitle}</h2>
              <p className="mt-4 text-base text-rose-100">{t.workflowCopy}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {t.workflowBadges.map((item) => (
                  <span key={item} className="rounded-full bg-white/15 px-4 py-2 text-xs">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              {workflow[language].map((item) => (
                <div key={item.step} className="rounded-2xl border border-white/15 bg-white/10 p-5">
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-semibold text-rose-200">{item.step}</span>
                    <div>
                      <p className="text-base font-semibold">{item.title}</p>
                      <p className="mt-2 text-sm text-rose-100">{item.copy}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-rose-500">{t.presetsTag}</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl">{t.presetsTitle}</h2>
          </div>
          <button className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:border-red-400 hover:text-red-600 transition-colors">
            {t.presetsCta}
          </button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {presets[language].map((preset) => (
            <div key={preset.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5">
              <p className="text-lg font-semibold text-slate-800">{preset.title}</p>
              <p className="mt-2 text-sm text-slate-500">{preset.meta}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {preset.chips.map((chip) => (
                  <span key={chip} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-rose-500">{t.loadingTag}</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl">{t.loadingTitle}</h2>
            <p className="mt-4 text-lg text-slate-600">{t.loadingCopy}</p>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-700">{t.queueTitle}</p>
              <span className="text-xs uppercase tracking-[0.2em] text-rose-500">{t.queueBadge}</span>
            </div>
            <div className="mt-6 space-y-4">
              {queueItems[language].map((item) => (
                <div key={item.name} className="rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3">
                  <div className="flex items-center justify-between text-sm text-slate-700">
                    <span>{item.name}</span>
                    <span className="text-xs text-rose-600">{item.progress}</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                    <div className="h-2 rounded-full bg-red-500" style={{ width: item.progress }} />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">{item.status}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
              {t.queueNote}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-rose-500">{t.demoTag}</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl">{t.demoTitle}</h2>
            <p className="mt-4 text-lg text-slate-600">{t.demoCopy}</p>
            <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {t.demoDisclaimerTitle}: {t.demoDisclaimerCopy}
            </div>
            <p className="mt-4 text-sm text-slate-500">{t.demoLimit}</p>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-700">{t.fileListTitle}</p>
              <button
                onClick={clearAll}
                className="text-xs font-semibold text-rose-600 hover:text-red-600"
              >
                {t.clearAll}
              </button>
            </div>

            <label className="mt-4 block cursor-pointer rounded-2xl border-2 border-dashed border-rose-200 bg-rose-50/60 px-4 py-6 text-center text-sm text-slate-600 hover:border-rose-300">
              <input
                type="file"
                className="hidden"
                multiple
                accept="application/pdf,image/*,.docx"
                onChange={(event) => handleFiles(event.target.files)}
              />
              <p className="font-semibold text-slate-700">{t.demoHint}</p>
              <p className="mt-2 text-xs text-slate-500">{t.demoLimit}</p>
            </label>

            {errors.length > 0 && (
              <div className="mt-4 space-y-2">
                {errors.map((error) => (
                  <p key={error} className="text-xs text-red-600">
                    {error}
                  </p>
                ))}
              </div>
            )}

            {items.length === 0 ? (
              <p className="mt-6 text-sm text-slate-500">{t.emptyState}</p>
            ) : (
              <div className="mt-6 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                    <div className="flex items-center justify-between text-sm text-slate-700">
                      <span className="font-semibold">{item.file.name}</span>
                      <span className="text-xs text-slate-500">{(item.file.size / (1024 * 1024)).toFixed(1)} MB</span>
                    </div>
                    <div className="mt-3">
                      {item.kind === "image" && item.url && (
                        <img src={item.url} alt={item.file.name} className="h-32 w-full rounded-xl object-cover" />
                      )}
                      {item.kind === "pdf" && item.url && (
                        <iframe
                          src={item.url}
                          title={item.file.name}
                          className="h-36 w-full rounded-xl border border-slate-200 bg-white"
                        />
                      )}
                      {(item.kind === "docx" || item.kind === "other") && (
                        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-6 text-center text-xs text-slate-500">
                          {t.unsupported}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-500">
              {t.demoDisclaimerCopy}
            </div>
            <div className="mt-3 text-xs text-slate-400">
              {t.demoLimit} · {totalSizeMb.toFixed(1)} MB used
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
