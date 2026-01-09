import { motion } from "framer-motion"
import { Card, CardContent } from "./components/ui/card"
import { Button } from "./components/ui/button"
import { Brain, Flame, Heart, Mountain } from "lucide-react"

// Array com os 4 temperamentos
const temperamentos = [
  { icon: <Flame size={40} className="text-red-500" />, title: "Colérico", description: "Pessoas determinadas, líderes naturais, focadas em ação e resultados." },
  { icon: <Heart size={40} className="text-pink-500" />, title: "Sanguíneo", description: "Comunicativos, entusiasmados, carismáticos e cheios de energia." },
  { icon: <Brain size={40} className="text-indigo-400" />, title: "Melancólico", description: "Analíticos, profundos, sensíveis e orientados a detalhes." },
  { icon: <Mountain size={40} className="text-emerald-500" />, title: "Fleumático", description: "Calmos, estáveis, leais e excelentes mediadores." },
]

// Componente do Card ajustado
function TemperamentoCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card className="bg-zinc-900/70 border-zinc-800 backdrop-blur-md hover:scale-[1.02] transition flex flex-col items-center justify-start text-center h-full">
      <CardContent className="flex flex-col items-center justify-start text-center p-6 h-full">
        <div className="flex items-center justify-center mb-4 w-16 h-16">
          {icon}
        </div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-zinc-400 text-sm">{description}</p>
      </CardContent>
    </Card>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-zinc-100">

      {/* HERO */}
      <section className="px-6 py-24 max-w-6xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Curso sobre os 4 temperamentos
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-zinc-300 max-w-2xl mx-auto mb-8"
        >
          Um curso completo para entender os 4 temperamentos humanos e usar esse
          conhecimento para melhorar seus relacionamentos, decisões e autoconhecimento.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Button size="lg" className="text-lg px-8 py-6">
            Quero me inscrever
          </Button>
        </motion.div>
      </section>

      {/* TEMPERAMENTOS */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-3xl font-semibold text-center mb-12"
        >
          Os 4 Temperamentos
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {temperamentos.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 + i * 0.2 }}
            >
              <TemperamentoCard
                icon={t.icon}
                title={t.title}
                description={t.description}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA / COMPRA */}
      <section className="px-6 py-28 bg-gradient-to-b from-black to-zinc-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold mb-6">
            Garanta acesso completo ao curso
          </h2>

          <p className="text-zinc-400 mb-8">
            Acesso vitalício • Conteúdo espiritual e psicológico • Exercícios práticos
          </p>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
            <p className="text-5xl font-bold mb-4">R$ 97</p>
            <p className="text-zinc-400 mb-6">Pagamento único • Vagas Limitadas</p>

            <Button
              className="w-full py-6 text-lg"
              onClick={() => window.open("https://SEU-LINK-AQUI", "_blank")}
            >
              Comprar agora
            </Button>

            <p className="text-xs text-zinc-500 mt-4">
              Pagamento seguro via Pix, Cartão ou Boleto
            </p>
          </div>
        </motion.div>
      </section>
            {/* RODAPÉ */}
      <footer className="bg-zinc-900 border-t border-zinc-800 text-zinc-400 px-6 py-12 mt-auto">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Localização */}
          <div>
            <h3 className="font-semibold text-white mb-2">Local da Clínica</h3>
            <p>Rua Exemplo, 123</p>
            <p>Bairro Centro, Cidade/Estado</p>
            <p>CEP: 12345-678</p>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-semibold text-white mb-2">Contato</h3>
            <p>Telefone: (11) 99999-9999</p>
            <p>Email: contato@clinicaexemplo.com</p>
          </div>

          {/* Redes Sociais */}
          <div>
            <h3 className="font-semibold text-white mb-2">Redes Sociais</h3>
            <p>Instagram: @clinicaexemplo</p>
            <p>Facebook: /clinicaexemplo</p>
          </div>
        </div>

        <p className="text-center text-xs text-zinc-500 mt-8">
          © {new Date().getFullYear()} Clínica Exemplo. Todos os direitos reservados.
        </p>
      </footer>
          
    </div>
  )
}

export default App
