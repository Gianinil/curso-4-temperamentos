import { motion } from "framer-motion"
import { Card, CardContent } from "./components/ui/card"
import { Button } from "./components/ui/button"
import { Brain, Flame, Heart, Mountain } from "lucide-react"

const accent = "text-indigo-400"

const pilares = [
  {
    icon: <Brain size={36} className={accent} />,
    title: "Consciência Emocional",
    description:
      "Aprenda a reconhecer padrões emocionais, pensamentos automáticos e reações inconscientes.",
  },
  {
    icon: <Heart size={36} className={accent} />,
    title: "Inteligência Emocional",
    description:
      "Desenvolva equilíbrio emocional, empatia e controle diante de conflitos e desafios.",
  },
  {
    icon: <Flame size={36} className={accent} />,
    title: "Transformação Interior",
    description:
      "Processos práticos para romper ciclos repetitivos e amadurecer emocionalmente.",
  },
  {
    icon: <Mountain size={36} className={accent} />,
    title: "Espiritualidade Consciente",
    description:
      "Uma espiritualidade prática, madura e integrada à vida real.",
  },
]

function PilarCard({
  icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode
  title: string
  description: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.04 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.9,
        delay,
        ease: "easeOut",
      }}
    >
      <Card className="bg-zinc-900 border-zinc-800 rounded-2xl h-full transition-shadow hover:shadow-xl">
        <CardContent className="flex flex-col items-center text-center p-8 h-full">
          <div className="mb-4 flex items-center justify-center">
            {icon}
          </div>
          <h3 className="text-lg font-medium mb-2">{title}</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            {description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 to-zinc-900 text-zinc-100">

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-28 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-5xl font-semibold leading-tight mb-6">
            O verdadeiro amadurecimento
            <br />
            <span className="text-indigo-400">
              começa por dentro.
            </span>
          </h1>

          <p className="text-zinc-400 max-w-lg mb-10">
            Um curso profundo sobre amadurecimento emocional e espiritual,
            para quem deseja viver com mais consciência, equilíbrio e sentido.
          </p>

          <Button className="px-8 py-6 text-base">
            Iniciar minha jornada
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10"
        >
          <p className="text-sm text-zinc-400 mb-4">Curso Online</p>
          <h3 className="text-2xl font-medium mb-6">
            Amadurecimento Emocional & Espiritual
          </h3>

          <ul className="space-y-3 text-sm text-zinc-400">
            <li>• Autoconhecimento profundo</li>
            <li>• Integração emocional e espiritual</li>
            <li>• Exercícios práticos e reflexivos</li>
            <li>• Acesso vitalício</li>
          </ul>

          <div className="mt-8 border-t border-zinc-800 pt-6">
            <p className="text-3xl font-semibold mb-4">R$ 97</p>
            <Button className="w-full py-5">
              Garantir acesso
            </Button>
          </div>
        </motion.div>
      </section>

      {/* SOBRE */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-10"
        >
          <h2 className="text-2xl font-medium mb-4">
            O que é
            <span className="text-indigo-400">
              {" "}amadurecimento emocional e espiritual?
            </span>
          </h2>

          <div className="w-16 h-px bg-indigo-400/40 mx-auto mb-6" />

          <p className="text-zinc-400 leading-relaxed">
            Amadurecer emocional e espiritualmente é desenvolver consciência
            sobre si mesmo, aprender a lidar com emoções, dores e limitações,
            e integrar espiritualidade à vida prática de forma saudável e real.
          </p>
        </motion.div>
      </section>

      {/* PILARES */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-2xl font-medium text-center mb-14"
        >
          Os pilares do amadurecimento
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pilares.map((p, i) => (
            <PilarCard
              key={p.title}
              {...p}
              delay={i * 0.15}
            />
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <motion.footer
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="border-t border-zinc-800 py-14 text-sm text-zinc-500"
      >
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="text-zinc-300 mb-2">Clínica de Psicologia</p>
            <p>Rua Exemplo, 123</p>
            <p>Cidade – Estado</p>
          </div>

          <div>
            <p className="text-zinc-300 mb-2">Contato</p>
            <p>(11) 99999-9999</p>
            <p>contato@clinica.com</p>
          </div>

          <div>
            <p className="text-zinc-300 mb-2">Atendimento</p>
            <p>Seg a Sex • 08h às 18h</p>
          </div>
        </div>

        <p className="text-center mt-10 text-xs">
          © {new Date().getFullYear()} Clínica de Psicologia
        </p>
      </motion.footer>
    </div>
  )
}
