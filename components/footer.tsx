"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail } from "lucide-react"

interface FooterProps {
  language: "es" | "en"
}

const translations = {
  es: {
    followMe: "Sígueme",
    copyright: "Samuel Obispo. Todos los derechos reservados.",
  },
  en: {
    followMe: "Follow me",
    copyright: "Samuel Obispo. All rights reserved.",
  },
}

export default function Footer({ language }: FooterProps) {
  const t = translations[language]

  return (
    <footer className="border-t border-border bg-gradient-to-b from-transparent to-card/20 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-sm text-muted-foreground mb-6"
          >
            {t.followMe}
          </motion.p>

          <div className="flex justify-center gap-4 mb-8">
            {[
              { icon: Linkedin, link: "www.linkedin.com/in/samuel-obispo" },
              { icon: Mail, link: "mailto:diazsamuel208@gmail.com" },
            ].map(({ icon: Icon, link }, idx) => (
              <motion.a
                key={idx}
                href={link}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, scale: 1.1 }}
                className="w-10 h-10 border border-border rounded-lg flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-sm text-muted-foreground"
          >
            © 2025 {t.copyright}
          </motion.p>
        </div>
      </div>
    </footer>
  )
}
