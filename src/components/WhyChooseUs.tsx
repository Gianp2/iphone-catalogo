import { motion } from 'motion/react';
import { BadgeCheck, MessageCircle, ShieldCheck, Truck } from 'lucide-react';

const PILLARS = [
  {
    icon: BadgeCheck,
    title: 'Equipos verificados',
    description:
      'Cada seminuevo pasa por un control técnico de pantalla, Face ID, sensores, cámaras y porcentaje real de batería sin piezas reemplazadas.',
  },
  {
    icon: ShieldCheck,
    title: 'Garantía por escrito',
    description:
      'Cobertura documentada en equipos nuevos sellados y unidades usadas seleccionadas para que compres con respaldo real.',
  },
  {
    icon: MessageCircle,
    title: 'Atención personalizada',
    description:
      'Asesoramiento directo por WhatsApp para comparar modelos, despejar dudas sobre capacidad o coordinar una revisión presencial.',
  },
  {
    icon: Truck,
    title: 'Retiro y envíos seguros',
    description:
      'Entrega coordinada en showroom con prueba del equipo en mano o despacho asegurado con seguimiento puerta a puerta.',
  },
];

export function WhyChooseUs() {
  return (
    <section
      id="garantia"
      className="border-t border-zinc-200/70 bg-white py-16 text-zinc-950 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-wide text-zinc-500">
            Respaldo y transparencia
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-zinc-950 sm:text-4xl text-balance">
            Por qué elegirnos
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-950">
                  <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.015em] text-zinc-950">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
