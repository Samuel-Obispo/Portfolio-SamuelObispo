"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import BlurText from "./blur-text"

interface HeroProps {
  language: "es" | "en"
}

const translations = {
  es: {
    greeting: "Hola, soy",
    title: "Samuel Obispo",
    subtitle: "Full Stack Developer",
    description: "Especializado en Frontend • Apasionado por el aprendizaje continuo",
    cta: "Mi experiencia",
  },
  en: {
    greeting: "Hi, I am",
    title: "Samuel Obispo",
    subtitle: "Full Stack Developer",
    description: "Frontend Specialist • Passionate about continuous learning",
    cta: "My experience",
  },
}

export default function Hero({ language }: HeroProps) {
  const t = translations[language]

  return (
    <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden px-4 py-12">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
          className="absolute top-12 right-10 w-72 h-72 gradient-secondary rounded-full blur-3xl opacity-20"
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-20 left-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20"
        />
      </div>

      <div className="max-w-4xl mx-auto text-center -mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-1"
        >
          <span className="text-primary font-semibold">{t.greeting}</span>
        </motion.div>

        <BlurText
          text={t.title}
          className="text-5xl sm:text-7xl font-bold mb-3 text-balance"
          delay={100}
          animateBy="letters"
          direction="top"
          repeat={true}
          threshold={0.5}
          stepDuration={0.4}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl sm:text-3xl font-semibold gradient-primary bg-clip-text text-transparent mb-3"
        >
          {t.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6"
        >
          {t.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <motion.a
            href="#experience"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 gradient-primary rounded-lg font-semibold flex items-center gap-2 hover:shadow-lg transition-shadow"
          >
            {t.cta} <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
