import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Sparkles,
  Scissors,
  Palette,
  Crown,
  Wand2,
  Droplets,
  Star,
  Instagram,
  MessageCircle,
  MapPin,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";

import heroBlonde from "@/assets/hero-blonde.jpg";
import karenPortrait from "@/assets/karen-portrait.jpg";
import studio21 from "@/assets/studio-21.jpg";
import studioDetail from "@/assets/studio-detail.jpg";
import blondeDetail from "@/assets/blonde-detail.jpg";
import t1 from "@/assets/transform-1.jpg";
import t2 from "@/assets/transform-2.jpg";
import t3 from "@/assets/transform-3.jpg";
import experience from "@/assets/experience.jpg";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "Karen Baralle — Especialista em Loiros Premium em Itanhaém" },
      { name: "description", content: "Loiros sofisticados, mega hair e transformações capilares por Karen Baralle. Atendimento exclusivo no Studio 21, Itanhaém/SP." },
    ],
  }),
});

const WHATS = "https://wa.me/5513999999999?text=Ol%C3%A1%20Karen%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o";

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      <Marquee />
      <About />
      <Specialties />
      <Experience />
      <Transformations />
      <Testimonials />
      <Studio />
      <FinalCTA />
      <Footer />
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
    ["Sobre", "#sobre"],
    ["Especialidades", "#especialidades"],
    ["Transformações", "#transformacoes"],
    ["Depoimentos", "#depoimentos"],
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
          <span className="font-display text-2xl tracking-tight gradient-gold-text">KB</span>
          <span className="hidden sm:inline-block h-4 w-px bg-border" />
          <span className="hidden sm:inline-block text-[10px] tracking-luxe uppercase text-muted-foreground group-hover:text-gold transition-colors">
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
          <a
            href={WHATS}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-xs tracking-luxe uppercase border border-gold/40 text-gold hover:bg-gold hover:text-primary-foreground transition-all duration-500"
          >
            Agendar Avaliação <ArrowRight className="w-3.5 h-3.5" />
          </a>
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
            <a
              href={WHATS}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs tracking-luxe uppercase border border-gold/40 text-gold"
            >
              Agendar Avaliação
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ───────── Hero ───────── */
function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* background */}
      <div className="absolute inset-0">
        <img
          src={heroBlonde}
          alt="Transformação capilar premium por Karen Baralle"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/30" />
        <div className="absolute inset-0 gradient-radial opacity-50" />
      </div>

      {/* content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 pt-32 pb-24 text-center">
        <div className="animate-fade-up inline-flex items-center gap-2 glass-gold px-4 py-2 rounded-full text-[10px] md:text-xs tracking-luxe uppercase text-gold mb-10">
          <Sparkles className="w-3 h-3" /> Atendimento Exclusivo no Studio 21
        </div>

        <h1 className="animate-fade-up delay-100 font-display text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.02] text-foreground max-w-5xl mx-auto">
          Loiros sofisticados <br className="hidden sm:block" />
          <span className="italic font-light gradient-gold-text">para mulheres</span>{" "}
          <br className="hidden sm:block" />
          que não aceitam resultados comuns.
        </h1>

        <p className="animate-fade-up delay-200 mt-8 max-w-2xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed">
          Atendimento personalizado com Karen Baralle, especialista em loiros premium,
          mega hair e transformações capilares em Itanhaém.
        </p>

        <div className="animate-fade-up delay-300 mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={WHATS}
            target="_blank"
            rel="noreferrer"
            className="group relative inline-flex items-center gap-3 px-9 py-4 bg-gold text-primary-foreground text-xs tracking-luxe uppercase font-medium shadow-gold hover:shadow-[0_30px_80px_-20px_oklch(0.78_0.12_82/0.6)] transition-all duration-500"
          >
            Agendar Avaliação
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#transformacoes"
            className="inline-flex items-center gap-3 px-9 py-4 border border-border text-xs tracking-luxe uppercase text-foreground hover:border-gold hover:text-gold transition-all duration-500"
          >
            Ver Transformações
          </a>
        </div>

        {/* micro proofs */}
        <div className="animate-fade-up delay-500 mt-20 grid grid-cols-3 gap-4 md:gap-12 max-w-3xl mx-auto">
          {[
            ["+500", "transformações realizadas"],
            ["25 anos", "de experiência técnica"],
            ["Exclusivo", "por horário marcado"],
          ].map(([k, v]) => (
            <div key={k} className="text-center">
              <div className="font-display text-2xl md:text-4xl gradient-gold-text">{k}</div>
              <div className="mt-2 text-[10px] md:text-xs tracking-luxe uppercase text-muted-foreground">{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-fade-in delay-700">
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
      <div className="flex gap-16 py-6 whitespace-nowrap animate-[shimmer_30s_linear_infinite]" style={{ animation: "marquee 40s linear infinite" }}>
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="font-display text-xl md:text-2xl text-muted-foreground/60 italic">
            {t} <span className="text-gold mx-8">✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-33.33%) } }`}</style>
    </div>
  );
}

/* ───────── About ───────── */
function About() {
  return (
    <section id="sobre" className="relative py-32 md:py-44 px-6 md:px-10">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <Reveal className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img src={karenPortrait} alt="Karen Baralle" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden md:block glass-gold px-6 py-4">
            <div className="font-display text-3xl gradient-gold-text">25+</div>
            <div className="text-[10px] tracking-luxe uppercase text-muted-foreground mt-1">anos de excelência</div>
          </div>
          <div className="absolute -top-4 -left-4 w-24 h-24 border-l border-t border-gold/40" />
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-3 text-[10px] tracking-luxe uppercase text-gold">
              <span className="w-8 h-px bg-gold" /> Sobre
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              Sua especialista em <br />
              <span className="italic gradient-gold-text">transformação capilar premium.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed text-[15px] md:text-base max-w-xl">
              <p>
                Após anos à frente do <span className="text-foreground">KB Beauty Lounge</span>, Karen Baralle
                inicia uma nova fase atendendo exclusivamente no Studio 21 em Itanhaém.
              </p>
              <p>
                Reconhecida por sua excelência em loiros sofisticados, mega hair e transformações capilares,
                Karen une experiência técnica, atendimento personalizado e um olhar detalhista para criar
                resultados elegantes, naturais e exclusivos.
              </p>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 font-display text-2xl italic text-gold">— Karen Baralle</div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-14 grid grid-cols-2 gap-px bg-border">
              {[
                ["Loiros Premium", "Especialista"],
                ["Atendimento Exclusivo", "Horário marcado"],
                ["Técnicas Modernas", "Sempre atualizada"],
                ["Produtos Premium", "Alto padrão"],
              ].map(([t, s]) => (
                <div key={t} className="bg-background p-6 hover:bg-card transition-colors duration-500">
                  <div className="text-[10px] tracking-luxe uppercase text-gold">{s}</div>
                  <div className="mt-2 font-display text-xl">{t}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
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

/* ───────── Experience ───────── */
function Experience() {
  const steps = [
    ["01", "Avaliação Personalizada", "Conversa inicial e diagnóstico completo dos fios, estilo e desejo."],
    ["02", "Planejamento", "Projeto técnico exclusivo desenhado para o seu visual e rotina."],
    ["03", "Execução Premium", "Aplicação meticulosa com técnicas avançadas e produtos de alto padrão."],
    ["04", "Finalização", "Acabamento sofisticado, brilho e movimento sob medida."],
    ["05", "Resultado Exclusivo", "Uma versão sua mais luminosa, refinada e cheia de presença."],
  ];
  return (
    <section className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-0">
        <img src={experience} alt="" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-background/80" />
      </div>
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <div className="text-center">
            <div className="text-[10px] tracking-luxe uppercase text-gold">Experiência</div>
            <h2 className="mt-6 font-display text-4xl md:text-6xl leading-[1.05]">
              Mais do que cabelo. <br />
              <span className="italic gradient-gold-text">Uma experiência de autoestima.</span>
            </h2>
            <p className="mt-8 text-muted-foreground max-w-2xl mx-auto">
              Cada atendimento é construído com tempo, escuta e precisão técnica. Ambiente reservado,
              cuidado individualizado e a sensação de se reconhecer ainda mais.
            </p>
          </div>
        </Reveal>

        <div className="mt-20 relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent hidden md:block" />
          <div className="space-y-12 md:space-y-20">
            {steps.map(([num, title, desc], i) => (
              <Reveal key={num} delay={i * 80}>
                <div className={`md:grid md:grid-cols-2 md:gap-16 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  <div className={`${i % 2 ? "md:text-left md:pl-16" : "md:text-right md:pr-16"}`}>
                    <div className="font-display text-6xl md:text-7xl gradient-gold-text leading-none">{num}</div>
                    <h3 className="mt-4 font-display text-2xl md:text-3xl">{title}</h3>
                    <p className="mt-3 text-sm text-muted-foreground max-w-md md:inline-block">{desc}</p>
                  </div>
                  <div className="hidden md:block" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Transformations ───────── */
function Transformations() {
  const items = [
    { img: t1, tag: "Loiro Premium", title: "Luminosidade sob medida" },
    { img: t2, tag: "Mega Hair", title: "Comprimento e movimento" },
    { img: t3, tag: "Morena Iluminada", title: "Dimensão e elegância" },
    { img: blondeDetail, tag: "Correção de Cor", title: "Resgate técnico" },
  ];
  return (
    <section id="transformacoes" className="relative py-32 md:py-44 px-6 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 items-end mb-20">
          <Reveal>
            <div>
              <div className="text-[10px] tracking-luxe uppercase text-gold">Transformações</div>
              <h2 className="mt-6 font-display text-4xl md:text-6xl leading-[1.05]">
                Resultados que <br />
                <span className="italic gradient-gold-text">elevam autoestima.</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-muted-foreground max-w-md md:ml-auto">
              Cada transformação é um projeto exclusivo — pensado para realçar identidade, traços e estilo
              de mulheres que buscam excelência.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="group relative aspect-[3/4] overflow-hidden bg-card">
                <img
                  src={it.img}
                  alt={it.title}
                  className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="text-[10px] tracking-luxe uppercase text-gold">{it.tag}</div>
                  <div className="mt-2 font-display text-xl md:text-2xl text-foreground">{it.title}</div>
                  <div className="mt-3 hairline w-8 group-hover:w-20 transition-all duration-700" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-16 text-center">
            <a
              href={WHATS}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-9 py-4 border border-gold/40 text-gold text-xs tracking-luxe uppercase hover:bg-gold hover:text-primary-foreground transition-all duration-500"
            >
              Quero minha transformação <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Testimonials ───────── */
function Testimonials() {
  const items = [
    { name: "Mariana A.", text: "Nunca mais consegui confiar meu cabelo em outra pessoa. A Karen entrega um nível de loiro que eu nunca tinha visto." },
    { name: "Letícia R.", text: "Atendimento impecável, ambiente sofisticado e um resultado que me fez sentir outra mulher. Vale cada minuto." },
    { name: "Camila V.", text: "Profissional excepcional. Cuidado, técnica e bom gosto em cada detalhe. Sou cliente fiel há anos." },
  ];
  return (
    <section id="depoimentos" className="relative py-32 md:py-44 px-6 md:px-10 bg-card/40">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="text-center">
            <div className="text-[10px] tracking-luxe uppercase text-gold">Depoimentos</div>
            <h2 className="mt-6 font-display text-4xl md:text-6xl leading-[1.05]">
              Confiança que se traduz em <span className="italic gradient-gold-text">fidelidade.</span>
            </h2>
            <div className="mt-6 inline-flex items-center gap-2 text-sm">
              <div className="flex items-center gap-1 text-gold">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="text-muted-foreground">5.0 no Google</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="relative h-full glass p-8 md:p-10">
                <div className="font-display text-6xl gradient-gold-text leading-none">"</div>
                <p className="mt-4 text-foreground/90 leading-relaxed text-[15px] italic">{t.text}</p>
                <div className="mt-8 flex items-center gap-3 pt-6 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-deep flex items-center justify-center text-primary-foreground font-medium">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm text-foreground">{t.name}</div>
                    <div className="flex items-center gap-0.5 text-gold mt-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Studio ───────── */
function Studio() {
  return (
    <section className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 order-2 lg:order-1">
          <Reveal>
            <div className="text-[10px] tracking-luxe uppercase text-gold">Endereço Exclusivo</div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              Agora atendendo exclusivamente no <span className="italic gradient-gold-text">Studio 21.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 text-muted-foreground leading-relaxed max-w-lg">
              Karen Baralle atende em um dos espaços de beleza mais sofisticados de Itanhaém,
              proporcionando uma experiência ainda mais exclusiva, confortável e premium para suas clientes.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-gold" />
              Studio 21 — Itanhaém / SP
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="lg:col-span-6 order-1 lg:order-2">
          <div className="relative grid grid-cols-5 grid-rows-5 gap-3 h-[480px] md:h-[600px]">
            <div className="col-span-3 row-span-5 relative overflow-hidden">
              <img src={studio21} alt="Studio 21" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-2 row-span-3 relative overflow-hidden">
              <img src={studioDetail} alt="Detalhe do ambiente" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-2 row-span-2 relative overflow-hidden glass-gold flex items-center justify-center text-center p-6">
              <div>
                <div className="font-display text-3xl gradient-gold-text">21</div>
                <div className="mt-2 text-[10px] tracking-luxe uppercase text-muted-foreground">Espaço Premium</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Final CTA ───────── */
function FinalCTA() {
  return (
    <section id="contato" className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-0">
        <img src={blondeDetail} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        <div className="absolute inset-0 gradient-radial" />
      </div>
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
            Agende sua avaliação personalizada e descubra o potencial da sua melhor versão.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATS}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 px-9 py-4 bg-gold text-primary-foreground text-xs tracking-luxe uppercase shadow-gold hover:shadow-[0_30px_80px_-20px_oklch(0.78_0.12_82/0.6)] transition-all duration-500"
            >
              <MessageCircle className="w-4 h-4" /> Agendar pelo WhatsApp
            </a>
            <a
              href="#transformacoes"
              className="inline-flex items-center gap-3 px-9 py-4 border border-border text-xs tracking-luxe uppercase hover:border-gold hover:text-gold transition-all duration-500"
            >
              Ver Transformações
            </a>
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
          <div className="font-display text-4xl gradient-gold-text">Karen Baralle</div>
          <div className="mt-3 text-xs tracking-luxe uppercase text-muted-foreground">
            Especialista em Loiros Premium
          </div>
          <p className="mt-6 text-sm text-muted-foreground max-w-sm leading-relaxed">
            Atendimento exclusivo no Studio 21 em Itanhaém. Mais de 25 anos transformando
            mulheres através do poder de um cabelo bem feito.
          </p>
        </div>

        <div>
          <div className="text-[10px] tracking-luxe uppercase text-gold">Contato</div>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-gold/70" /> Studio 21 — Itanhaém / SP</li>
            <li><a href={WHATS} target="_blank" rel="noreferrer" className="hover:text-gold flex items-center gap-2"><MessageCircle className="w-4 h-4 text-gold/70" /> WhatsApp</a></li>
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-gold flex items-center gap-2"><Instagram className="w-4 h-4 text-gold/70" /> @karenbaralle</a></li>
          </ul>
        </div>

        <div>
          <div className="text-[10px] tracking-luxe uppercase text-gold">Navegação</div>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li><a href="#sobre" className="hover:text-gold">Sobre</a></li>
            <li><a href="#especialidades" className="hover:text-gold">Especialidades</a></li>
            <li><a href="#transformacoes" className="hover:text-gold">Transformações</a></li>
            <li><a href="#depoimentos" className="hover:text-gold">Depoimentos</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <div>© 2026 Karen Baralle. Todos os direitos reservados.</div>
        <a
          href="https://wa.me/5513996058089?text=Ol%C3%A1!%20Vi%20o%20site%20do%20Studio%2021%20e%20tenho%20interesse%20em%20desenvolver%20uma%20solu%C3%A7%C3%A3o%20digital."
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
