'use client';

import { Card, CardHeader, CardBody, Button, Input, Textarea, Divider, Link } from "@heroui/react";
import { BriefcaseIcon, LightbulbIcon, ZapIcon } from 'lucide-react';
import Image from 'next/image';

// Simple SVG Logo for RiskFreeTech - Can be replaced with a more complex one or an Image component later
// const RiskFreeTechLogo = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M12 2L2 7l10 5 10-5-10-5z"/>
//     <path d="M2 17l10 5 10-5"/>
//     <path d="M2 12l10 5 10-5"/>
//   </svg>
// );

const HeaderNavigation = () => (
  <nav className="container mx-auto px-6 py-3 text-center md:text-right">
    <ul className="inline-flex space-x-4">
      <li><Link href="#hero" size="sm" color="foreground">Home</Link></li>
      <li><Link href="#about" size="sm" color="foreground">Chi Siamo</Link></li>
      <li><Link href="#services" size="sm" color="foreground">Servizi</Link></li>
      <li><Link href="#contact" size="sm" color="foreground">Contatti</Link></li>
      <li><Link href="/login" size="sm" color="primary" className="font-semibold">Area Clienti</Link></li>
    </ul>
  </nav>
);

export default function HomePage() {
  const siteTitle = "Risk Free Technologies";
  const siteSubtitle = "Soluzioni di automazione facili e immediate";
  const bodyText = "Da appassionato di tecnologia e innovazione, io, Massimo Burigana, ho trasformato la mia vocazione in professione, diventando un esperto nello sviluppo di automazioni informatiche. Il mio percorso è stato forgiato all'interno di Risk-Free Consulting, una realtà altamente tecnologica che mi ha permesso di esplorare e padroneggiare le frontiere dell'automazione. Oggi, con Risk Free Technologies, l'obiettivo è ambizioso: distribuire la rivoluzione tecnologica su vasta scala. Crediamo fermamente che ogni attività, indipendentemente dal settore o dalle dimensioni, possa trarre enormi benefici dall'adozione di soluzioni intelligenti. Per questo, offriamo consulenze su misura, progettate per analizzare le esigenze specifiche di ogni cliente e implementare sistemi che non solo semplificano i processi, ma ne ottimizzano drasticamente l'efficienza, liberando risorse preziose e aprendo la strada a nuove opportunità di crescita.";

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Navigation */}
      <HeaderNavigation />
      {/* Main Content */}
      <main className="flex-grow container mx-auto px-6 py-12">
        {/* Hero Section */}
        <section id="hero" className="text-center py-16">
          <div className="flex flex-col items-center justify-center gap-4 mb-4">
            <Image
              src="/riskfreetech_logo.png"
              alt="RiskFreeTech Logo"
              width={100}
              height={100}
              className="object-contain"
            />
            <h1 className="text-5xl font-bold tracking-tight">{siteTitle}</h1>
          </div>
          <p className="text-2xl text-default-500 mb-8">{siteSubtitle}</p>
          <Button as={Link} href="#about" color="primary" size="lg" variant="shadow">
            Scopri di più
          </Button>
        </section>

        <Divider className="my-12" />

        {/* About Section */}
        <section id="about" className="py-12 scroll-mt-20">
          <Card className="p-4 md:p-8 shadow-lg">
            <CardHeader className="pb-4">
              <h2 className="text-4xl font-semibold text-primary">La Nostra Storia</h2>
            </CardHeader>
            <CardBody className="pt-6">
              <p className="text-default-700 leading-relaxed text-lg">
                {bodyText}
              </p>
            </CardBody>
          </Card>
        </section>
        
        <Divider className="my-12" />

        {/* Services Section */}
        <section id="services" className="py-12 scroll-mt-20">
            <h2 className="text-4xl font-semibold text-center mb-12 text-primary">I Nostri Servizi</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <Card isHoverable className="shadow-md hover:shadow-xl transition-shadow">
                    <CardHeader className="flex flex-col items-center text-center p-6">
                        <BriefcaseIcon size={48} className="text-primary mb-3"/>
                        <p className="text-xl font-semibold">Consulenza su Misura</p>
                        <p className="text-sm text-default-500">Analisi e strategie personalizzate.</p>
                    </CardHeader>
                    <CardBody className="px-6 pb-6 text-center">
                        <p>Identifichiamo le tue esigenze specifiche per offrirti soluzioni di automazione che portino risultati concreti e misurabili.</p>
                    </CardBody>
                </Card>
                 <Card isHoverable className="shadow-md hover:shadow-xl transition-shadow">
                    <CardHeader className="flex flex-col items-center text-center p-6">
                         <ZapIcon size={48} className="text-primary mb-3"/>
                        <p className="text-xl font-semibold">Sviluppo Applicazioni</p>
                        <p className="text-sm text-default-500">Piattaforme performanti e intuitive.</p>
                    </CardHeader>
                    <CardBody className="px-6 pb-6 text-center">
                        <p>Creiamo applicativi web e mobile moderni, scalabili e sicuri, pensati per ottimizzare i tuoi processi di business.</p>
                    </CardBody>
                </Card>
                 <Card isHoverable className="shadow-md hover:shadow-xl transition-shadow">
                    <CardHeader className="flex flex-col items-center text-center p-6">
                        <LightbulbIcon size={48} className="text-primary mb-3" />
                        <p className="text-xl font-semibold">Integrazione Sistemi</p>
                        <p className="text-sm text-default-500">Flussi di lavoro connessi ed efficienti.</p>
                    </CardHeader>
                    <CardBody className="px-6 pb-6 text-center">
                        <p>Colleghiamo i tuoi sistemi esistenti e sviluppiamo API per garantire un flusso di dati continuo e un&apos;operatività senza interruzioni.</p>
                    </CardBody>
                </Card>
            </div>
        </section>

        <Divider className="my-12" />

        {/* Showcase Section Placeholder - REMOVED */}
        {/*
        <section id="showcase" className="py-12 text-center scroll-mt-20">
          <h2 className="text-4xl font-semibold mb-8 text-primary">Showcase Progetti</h2>
          <Card className="shadow-lg">
            <CardBody className="p-8 md:p-12">
              <p className="text-default-600 text-xl mb-6">
                Qui verranno visualizzate le slide dei miei progetti e dei miei collaboratori.
              </p>
              <div className="mt-4 h-80 bg-default-100 rounded-lg flex items-center justify-center border-2 border-dashed border-default-300">
                <p className="text-default-400 text-lg">(Slot per galleria immagini/carousel)</p>
              </div>
            </CardBody>
          </Card>
        </section>

        <Divider className="my-12" />
        */}
        
        {/* Contact Section */}
        <section id="contact" className="py-12 scroll-mt-20">
            <h2 className="text-4xl font-semibold text-center mb-12 text-primary">Contattaci</h2>
            <Card className="max-w-3xl mx-auto shadow-lg">
                <CardBody className="p-6 md:p-8">
                    <form className="grid grid-cols-1 gap-6">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium">Nome Completo</label>
                            <Input isRequired placeholder="Es. Mario Rossi" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium">Indirizzo Email</label>
                            <Input isRequired type="email" placeholder="Es. mario.rossi@esempio.com" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="messaggio" className="text-sm font-medium">Il Tuo Messaggio</label>
                            <Textarea
                                id="messaggio"
                                isRequired
                                placeholder="Scrivi qui la tua richiesta o domanda..."
                                minRows={5}
                                className="resize-none"
                            />
                        </div>
                        <Button color="primary" type="submit" size="lg" className="mt-4 w-full" variant="shadow">
                            Invia Messaggio
                        </Button>
                    </form>
                </CardBody>
            </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-default-50 py-10 mt-auto border-t border-default-200">
        <div className="container mx-auto px-6 text-center text-default-700">
          <div className="grid md:grid-cols-3 gap-8 mb-8 items-start">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center mb-3">
                <Image
                  src="/riskfreetech_logo.png"
                  alt="RiskFreeTech Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                />
                <h3 className="text-xl font-bold ml-2">Risk Free Technologies</h3>
              </div>
              <p className="text-sm">Soluzioni di automazione per un futuro efficiente. Semplifichiamo la complessità, acceleriamo la crescita.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Link Rapidi</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#hero" size="sm" color="foreground">Home</Link></li>
                <li><Link href="#about" size="sm" color="foreground">Chi Siamo</Link></li>
                <li><Link href="#services" size="sm" color="foreground">Servizi</Link></li>
                <li><Link href="#contact" size="sm" color="foreground">Contatti</Link></li>
                <li><Link href="/login" size="sm" color="primary" className="font-semibold">Area Clienti</Link></li>
              </ul>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-lg font-semibold mb-3">Informazioni</h3>
              <ul className="space-y-1 text-sm">
                <li>© 2025 – Tutti i diritti riservati.</li>
                <li>Risk Free Technologies è una sezione di Risk Free</li>
                <li>Via Senatore Mario Pedini 18,</li>
                <li>25018 – Montichiari – BS.</li>
                <li>P.iva: 04568210985</li>
                <li>Mail: energiariskfree@gmail.com</li>
                <li className="mt-3">Consulente Informatico: Massimo Burigana</li>
                <li>Mail: max.burigana@gmail.com</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
