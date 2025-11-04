"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

interface AboutProps {
  language: "es" | "en"
}

const translations = {
  es: {
    title: "Acerca de Mí",
    description:
      "Soy un Full Stack Developer especializado en Frontend, con formación en Tecnologías de la Información y experiencia en el desarrollo de aplicaciones web modernas y escalables.",
    passion:
      "Mi pasión por el aprendizaje continuo me impulsa a estar siempre actualizado con las últimas tecnologías y tendencias de la industria. Busco contribuir en entornos que fomenten la excelencia técnica y la mejora constante.",
    highlights: [
      "React & Angular",
      "TypeScript & JavaScript",
      "Diseño Responsivo",
      "API REST",
      "UI/UX Moderno",
      "Rendimiento",
    ],
  },
  en: {
    title: "About Me",
    description:
      "I am a Full Stack Developer specialized in Frontend, with training in Information Technologies and experience in developing modern and scalable web applications.",
    passion:
      "My passion for continuous learning drives me to stay updated with the latest technologies and industry trends. I seek to contribute in environments that foster technical excellence and ongoing improvement.",
    highlights: [
      "React & Angular",
      "TypeScript & JavaScript",
      "Responsive Design",
      "REST APIs",
      "Modern UI/UX",
      "Performance",
    ],
  },
}

export default function About({ language }: AboutProps) {
  const t = translations[language]

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">{t.title}</h2>
          <div className="h-1 w-20 gradient-primary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 gradient-secondary rounded-2xl blur-3xl opacity-30 -z-10" />
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Imagen%20de%20WhatsApp%202025-11-03%20a%20las%2019.46.22_a17d55c1-gBqMl4VWSOLXE5tUi79z94paJQN9GR.jpg"
              alt="Samuel Obispo"
              className="rounded-2xl w-full object-cover shadow-2xl"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">{t.description}</p>
            <p className="text-lg text-muted-foreground leading-relaxed">{t.passion}</p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {t.highlights.map((highlight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="text-primary flex-shrink-0" size={20} />
                  <span className="font-medium">{highlight}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
