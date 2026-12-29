import { motion } from 'motion/react';
import { BadgeCheck, MessageCircle, ShieldCheck, Truck } from 'lucide-react';

const PILLARS = [
  { icon: BadgeCheck, title: 'Equipos verificados', description: 'Revisión técnica de pantalla, Face ID, cámaras y estado de batería.' },
  { icon: ShieldCheck, title: 'Garantía por escrito', description: 'Cobertura documentada en equipos seleccionados. Consultá las condiciones.' },
  { icon: MessageCircle, title: 'Atención personalizada', description: 'Te ayudamos a comparar modelos y elegir el adecuado para vos.' },
  { icon: Truck, title: 'Retiro y envíos', description: 'Coordiná la entrega de tu equipo o consultá por las opciones de envío.' },
];

export function WhyChooseUs() {
  return (
    <section id="garantia" className="border-t border-zinc-200/70 bg-[#f5f5f7] py-12 text-zinc-950 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Por qué elegirnos</h2>
        <div className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-zinc-200 min-[340px]:grid-cols-2 sm:mt-10 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, description }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="flex min-w-0 flex-col items-start gap-3 bg-white p-4 min-[400px]:p-5 sm:p-7 lg:p-8"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-zinc-100 text-zinc-800 sm:h-12 sm:w-12"><Icon size={22} strokeWidth={1.75} aria-hidden="true" /></div>
              <div>
                <h3 className="font-display text-base font-semibold leading-snug tracking-[-.02em] sm:text-lg">{title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-zinc-600 sm:text-sm">{description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
