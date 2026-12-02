import { useState } from "react";

import { Reveal } from "@/components/landing/Reveal";

import { CTAButton } from "@/components/landing/CTAButton";

import { PORTFOLIO_ITEMS } from "@/data/portfolio";

import { whatsappLink } from "@/lib/whatsapp";



const INITIAL_COUNT = 12;



export function PortfolioSection() {

  const [visible, setVisible] = useState(INITIAL_COUNT);



  const shown = PORTFOLIO_ITEMS.slice(0, visible);

  const canLoadMore = visible < PORTFOLIO_ITEMS.length;



  return (

    <section id="transformacoes" className="relative py-32 md:py-44 px-6 md:px-10">

      <div className="mx-auto max-w-7xl">

        <div className="grid md:grid-cols-2 gap-12 items-end mb-14">

          <Reveal>

            <div>

              <div className="text-[10px] tracking-luxe uppercase text-gold">Portfólio</div>

              <h2 className="mt-6 font-display text-4xl md:text-6xl leading-[1.05]">

                Transformações que <br />

                <span className="italic gradient-gold-text">falam por si.</span>

              </h2>

            </div>

          </Reveal>

          <Reveal delay={100}>

            <p className="text-muted-foreground max-w-md md:ml-auto">

              Trabalhos reais em loiros, mechas, cortes e alisamentos. No KB Concept você também encontra

              manicure no mesmo espaço — o padrão de excelência de sempre, em Itanhaém.

            </p>

          </Reveal>

        </div>



        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4 space-y-3 md:space-y-4">

          {shown.map((item, i) => (

            <Reveal key={item.id} delay={(i % 8) * 40} className="break-inside-avoid">

              <article className="group relative overflow-hidden bg-card">

                <img

                  src={item.src}

                  alt="Trabalho do portfólio Karen Baralle"

                  loading="lazy"

                  decoding="async"

                  className="w-full h-auto object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"

                />

              </article>

            </Reveal>

          ))}

        </div>



        {canLoadMore && (

          <Reveal delay={100}>

            <div className="mt-12 text-center">

              <button

                type="button"

                onClick={() => setVisible((v) => v + 8)}

                className="inline-flex items-center gap-3 px-9 py-4 border border-border text-xs tracking-luxe uppercase hover:border-gold hover:text-gold transition-all duration-500"

              >

                Carregar mais

              </button>

            </div>

          </Reveal>

        )}



        <Reveal delay={200}>

          <div className="mt-16 text-center">

            <CTAButton href={whatsappLink()} variant="outline" showWhatsApp>

              Quero um resultado assim

            </CTAButton>

          </div>

        </Reveal>

      </div>

    </section>

  );

}


