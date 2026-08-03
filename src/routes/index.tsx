import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Sparkles,
  Scissors,
  Palette,
  Crown,
  Wand2,
  Droplets,
  AtSign,
  MessageCircle,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";
import { BrandLogo } from "@/components/landing/BrandLogo";
import { PortfolioSection } from "@/components/landing/PortfolioSection";
import { ReviewsTicker } from "@/components/landing/ReviewsTicker";
import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";
import { CTAButton } from "@/components/landing/CTAButton";
import { whatsappLink, whatsappServiceLink } from "@/lib/whatsapp";
import { onWhatsAppCtaClick } from "@/lib/whatsapp-cta";

import karenPortrait from "@/assets/Karen Baralle.png";
import studioAbout from "@/assets/kb-concept.png";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "Karen Baralle — Loiros Premium & Mega Hair | KB Concept, Itanhaém" },
      { name: "description", content: "25 anos de excelência em loiros sofisticados e mega hair. Karen Baralle no KB Concept — atendimento exclusivo, técnico e personalizado em Itanhaém/SP." },
    ],
  }),
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      <Marquee />
      <PortfolioSection />
      <Specialties />
      <ReviewsTicker />
      <About />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ───────── Header ───────── */
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const nav = [
    ["Início", "#hero"],
    ["Transformações", "#transformacoes"],
    ["Especialidades", "#especialidades"],
    ["Depoimentos", "#depoimentos"],
    ["KB Concept", "#sobre"],
    ["Contato", "#contato"],
  ];
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass py-3" : "py-6 bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 group">
          <BrandLogo variant="mark" className="group-hover:opacity-90 transition-opacity" />
          <span className="h-3 sm:h-4 w-px bg-border" />
          <span className="text-[9px] sm:text-[10px] tracking-luxe uppercase text-muted-foreground group-hover:text-gold transition-colors">
            Karen Baralle
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9 text-sm">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="text-muted-foreground hover:text-gold transition-colors duration-300">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <CTAButton
            href={whatsappLink()}
            variant="ghost"
            showArrow
            className="hidden md:inline-flex"
          >
            Agende Seu Horário
          </CTAButton>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden glass mt-3 mx-4 p-6 animate-fade-in">
          <div className="flex flex-col gap-4 text-sm">
            {nav.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="text-muted-foreground hover:text-gold">
                {label}
              </a>
            ))}
            <CTAButton href={whatsappLink()} variant="ghost" className="mt-2 w-full">
              Agende Seu Horário
            </CTAButton>
          </div>
        </div>
      )}
    </header>
  );
}

/* ───────── Hero ───────── */
function Hero() {
  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-background" aria-hidden />
      <div className="absolute inset-0 gradient-radial opacity-40 pointer-events-none" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_50%,oklch(0.78_0.12_82/0.06),transparent_70%)] pointer-events-none" aria-hidden />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 pt-28 pb-16 sm:pt-32 sm:pb-20 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Portrait */}
          <div className="lg:col-span-5 animate-fade-up">
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={karenPortrait}
                  alt="Karen Baralle — Especialista em loiros premium"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 glass-gold px-5 py-3 md:px-6 md:py-4">
                <div className="font-display text-2xl md:text-3xl gradient-gold-text">25+</div>
                <div className="text-[9px] md:text-[10px] tracking-luxe uppercase text-muted-foreground mt-1">
                  anos de excelência
                </div>
              </div>
              <div className="absolute -top-3 -left-3 md:-top-4 md:-left-4 w-20 h-20 md:w-24 md:h-24 border-l border-t border-gold/40" />
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <h1 className="animate-fade-up delay-100 leading-[1.05]">
              <span className="block font-sans font-light text-[1.9rem] sm:text-4xl md:text-5xl lg:text-[3.25rem] text-foreground tracking-tight">
                Sua especialista em
              </span>
              <span className="block mt-2 font-display italic text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] gradient-gold-text drop-shadow-[0_0_48px_oklch(0.78_0.12_82/0.35)]">
                loiros premium e mega hair.
              </span>
            </h1>

            <p className="animate-fade-up delay-200 mt-7 max-w-xl mx-auto lg:mx-0 text-[15px] md:text-lg text-muted-foreground leading-relaxed">
              Após mais de 25 anos transformando cabelos, Karen Baralle inicia uma nova fase no{" "}
              <span className="text-foreground">KB Concept</span> oferecendo atendimento exclusivo,
              técnico e totalmente personalizado em Itanhaém.
            </p>

            <div className="animate-fade-up delay-300 mt-10 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4">
              <CTAButton href={whatsappLink()} showWhatsApp showArrow>
                Agende Seu Horário
              </CTAButton>
              <CTAButton href="#transformacoes" variant="outline" external={false}>
                Ver Trabalhos
              </CTAButton>
            </div>
          </div>
        </div>

        {/* Indicators */}
        <div className="animate-fade-up delay-500 mt-16 md:mt-20 grid w-full max-w-4xl grid-cols-3 gap-2 sm:gap-4 md:gap-12 mx-auto border-t border-border/60 pt-12 md:pt-16">
          {[
            { value: "25 anos", lines: ["de experiência", "técnica"] },
            { value: "+500", lines: ["transformações", "realizadas"] },
            { value: "Exclusivo", lines: ["atendimento", "personalizado"] },
          ].map((stat) => (
            <div
              key={stat.value}
              className="min-w-0 flex flex-col items-center justify-center text-center px-1 py-2 md:px-0 md:py-0"
            >
              <div className="font-display text-lg sm:text-2xl md:text-4xl gradient-gold-text leading-none">
                {stat.value}
              </div>
              <div className="mt-2 w-full space-y-0.5 text-[8px] sm:text-[10px] md:text-xs uppercase text-muted-foreground leading-tight md:tracking-luxe">
                {stat.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 animate-fade-in delay-700">
        <span className="text-[10px] tracking-luxe uppercase text-muted-foreground">Role</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}

/* ───────── Marquee ───────── */
function Marquee() {
  const items = ["Loiros Premium", "Mega Hair", "Morena Iluminada", "Correção de Cor", "Cortes Sofisticados", "Alisamentos"];
  return (
    <div className="relative border-y border-border overflow-hidden bg-background/50">
      <div className="flex w-max gap-6 md:gap-16 py-5 md:py-6 whitespace-nowrap services-marquee-track">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex-shrink-0 font-display text-xl md:text-2xl text-muted-foreground/60 italic">
            {t} <span className="text-gold mx-4 md:mx-8">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────── About / KB Concept ───────── */
function About() {
  return (
    <section id="sobre" className="relative py-32 md:py-44 px-6 md:px-10 bg-card/30">
      <div className="absolute inset-0 gradient-radial opacity-20 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl mx-auto text-center md:text-left md:max-w-none md:mx-0">
          <Reveal>
            <div className="text-[10px] tracking-luxe uppercase text-gold md:flex md:items-center md:gap-3">
              <span className="hidden md:block w-8 h-px bg-gold" />
              Endereço Exclusivo
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              Um novo começo no{" "}
              <span className="italic gradient-gold-text">KB Concept.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 text-muted-foreground leading-relaxed text-[15px] md:text-base max-w-lg mx-auto md:mx-0">
              Em um novo espaço pensado para receber com ainda mais carinho e exclusividade —
              atendimento reservado e ambiente aconchegante para suas clientes.
            </p>
          </Reveal>
        </div>

        <Reveal delay={300}>
          <div className="mt-16 grid md:grid-cols-2 gap-px bg-border max-w-4xl mx-auto">
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[360px] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={studioAbout}
                alt="KB Concept — Hair Stylist"
                className="w-full h-full object-contain p-8 md:p-12"
              />
            </div>
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[360px] overflow-hidden bg-background flex flex-col justify-center p-8 md:p-10">
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                  <span>
                    KB Concept — R. Telmo Diz, 35, Vila São Paulo, Itanhaém — SP
                  </span>
                </div>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  onClick={onWhatsAppCtaClick}
                  className="inline-flex items-center gap-2 text-gold hover:text-gold-soft transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> Agendar pelo WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Specialties ───────── */
function Specialties() {
  const items = [
    { icon: Crown, title: "Loiros Premium", desc: "Técnicas avançadas para criar loiros luminosos, sofisticados e naturais preservando a saúde dos fios." },
    { icon: Sparkles, title: "Morena Iluminada", desc: "Tons quentes, dimensionais e elegantes que valorizam traços e expressão com naturalidade." },
    { icon: Wand2, title: "Mega Hair", desc: "Aplicação invisível e personalizada para comprimento, volume e movimento de alta costura." },
    { icon: Palette, title: "Correção de Cor", desc: "Resgate técnico de resultados anteriores com diagnóstico preciso e protocolo individualizado." },
    { icon: Scissors, title: "Cortes Sofisticados", desc: "Cortes desenhados sob medida para o formato do rosto, estilo e textura dos fios." },
    { icon: Droplets, title: "Alisamentos Personalizados", desc: "Tratamentos exclusivos para fios alinhados, brilhantes e com toque sedoso duradouro." },
  ];
  return (
    <section id="especialidades" className="relative py-32 md:py-44 px-6 md:px-10 bg-card/40">
      <div className="absolute inset-0 gradient-radial opacity-30 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="flex items-center gap-3 text-[10px] tracking-luxe uppercase text-gold justify-center">
            <span className="w-8 h-px bg-gold" /> Especialidades <span className="w-8 h-px bg-gold" />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-6 text-center font-display text-4xl md:text-6xl leading-[1.05] max-w-3xl mx-auto">
            Expertise refinada em cada <span className="italic gradient-gold-text">detalhe.</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 60} className="">
              <div className="group relative bg-background p-10 h-full transition-all duration-700 hover:bg-card overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 gradient-radial" />
                <div className="relative">
                  <div className="w-14 h-14 flex items-center justify-center border border-gold/30 text-gold group-hover:bg-gold group-hover:text-primary-foreground transition-all duration-500">
                    <Icon className="w-5 h-5" strokeWidth={1.2} />
                  </div>
                  <h3 className="mt-8 font-display text-2xl md:text-3xl">{title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-sm">{desc}</p>
                  <a
                    href={whatsappServiceLink(title)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={onWhatsAppCtaClick}
                    className="mt-6 inline-flex text-[10px] tracking-luxe uppercase text-gold hover:text-gold-soft transition-colors"
                  >
                    Agendar este serviço →
                  </a>
                  <div className="mt-8 hairline w-12 group-hover:w-full transition-all duration-700" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Final CTA ───────── */
function FinalCTA() {
  return (
    <section id="contato" className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-0 gradient-radial opacity-50 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background pointer-events-none" />
      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <div className="text-[10px] tracking-luxe uppercase text-gold">Próximo Passo</div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-6 font-display text-4xl md:text-6xl lg:text-7xl leading-[1.02]">
            Sua próxima transformação <br />
            <span className="italic gradient-gold-text">começa agora.</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-8 text-muted-foreground max-w-xl mx-auto">
            Agende seu horário exclusivo no KB Concept e descubra o resultado de 25 anos de excelência técnica.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <CTAButton href={whatsappLink()} showWhatsApp showArrow>
              Agende Seu Horário
            </CTAButton>
            <CTAButton href="#transformacoes" variant="outline" external={false}>
              Ver Trabalhos
            </CTAButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Footer ───────── */
function Footer() {
  return (
    <footer className="relative border-t border-border px-6 md:px-10 py-16">
      <div className="mx-auto max-w-7xl grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-4">
            <BrandLogo className="h-14 w-14" />
            <div className="font-display text-4xl gradient-gold-text">Karen Baralle</div>
          </div>
          <div className="mt-3 text-xs tracking-luxe uppercase text-muted-foreground">
            Especialista em Loiros Premium
          </div>
          <p className="mt-6 text-sm text-muted-foreground max-w-sm leading-relaxed">
            Atendimento exclusivo no KB Concept em Itanhaém. Mais de 25 anos transformando
            mulheres através do poder de um cabelo bem feito.
          </p>
        </div>

        <div>
          <div className="text-[10px] tracking-luxe uppercase text-gold">Contato</div>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-gold/70 shrink-0" />
              KB Concept — R. Telmo Diz, 35, Vila São Paulo, Itanhaém
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                onClick={onWhatsAppCtaClick}
                className="hover:text-gold flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-gold/70" /> (13) 99626-9292
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/concept__kb"
                target="_blank"
                rel="noreferrer"
                className="hover:text-gold flex items-center gap-2"
              >
                <AtSign className="w-4 h-4 text-gold/70" /> @concept__kb
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-[10px] tracking-luxe uppercase text-gold">Navegação</div>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li><a href="#sobre" className="hover:text-gold">KB Concept</a></li>
            <li><a href="#transformacoes" className="hover:text-gold">Transformações</a></li>
            <li><a href="#especialidades" className="hover:text-gold">Especialidades</a></li>
            <li><a href="#depoimentos" className="hover:text-gold">Depoimentos</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <div>© 2026 Karen Baralle. Todos os direitos reservados.</div>
        <a
          href="https://api.whatsapp.com/send/?phone=5513996058089&text=Ol%C3%A1%21+Vi+o+site+da+Karen+Baralle+e+tenho+interesse+em+desenvolver+uma+solu%C3%A7%C3%A3o+digital.&type=phone_number&app_absent=0"
          target="_blank"
          rel="noreferrer"
          className="tracking-luxe uppercase text-[10px] hover:text-gold transition-colors"
        >
          Desenvolvido por Raise One Soluções
        </a>
      </div>
    </footer>
  );
}
