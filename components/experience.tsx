"use client"

import { motion } from "framer-motion"
import { Briefcase, Calendar } from "lucide-react"

interface ExperienceProps {
  language: "es" | "en"
}

const translations = {
  es: {
    title: "Experiencia Profesional",
    experiences: [
      {
        company: "Marketing 4 Sunset Group",
        position: "Estadías - Desarrollo",
        period: "Abril 2025 - Agosto 2025",
        description:
          "Desarrollé una migración tecnológica del apartado de administrador, creando una REST API en Java/Spring Boot y una interfaz dinámica en Angular.",
        highlights: ["Java/Spring Boot", "Angular", "REST API", "Arquitectura Escalable"],
      },
      {
        company: "Wellman",
        position: "Técnico en Soporte y Mantenimiento",
        period: "Nov 2023 - Abril 2024",
        description: "Brindé soporte técnico, instalación y mantenimiento de software y sistemas operativos.",
        highlights: ["Soporte Técnico", "CCNA", "Redes LAN", "Infraestructura"],
      },
      {
        company: "Independiente",
        position: "Full Stack Developer",
        period: "Diciembre 2024 - Actualidad",
        description: "Desarrollé proyectos web y aplicaciones de Punto de Venta con React, NestJS y MySQL.",
        highlights: ["React", "NestJS", "MySQL", "POS Application"],
      },
    ],
  },
  en: {
    title: "Professional Experience",
    experiences: [
      {
        company: "Marketing 4 Sunset Group",
        position: "Internship - Development",
        period: "April 2025 - August 2025",
        description:
          "Developed a technological migration of the admin section, creating a REST API in Java/Spring Boot and a dynamic interface in Angular.",
        highlights: ["Java/Spring Boot", "Angular", "REST API", "Scalable Architecture"],
      },
      {
        company: "Wellman",
        position: "Support and Maintenance Technician",
        period: "Nov 2023 - April 2024",
        description: "Provided technical support, software and operating system installation and maintenance.",
        highlights: ["Technical Support", "CCNA", "LAN Networks", "Infrastructure"],
      },
      {
        company: "Independent",
        position: "Full Stack Developer",
        period: "December 2024 - Present",
        description: "Developed web projects and Point of Sale applications with React, NestJS and MySQL.",
        highlights: ["React", "NestJS", "MySQL", "POS Application"],
      },
    ],
  },
}

export default function Experience({ language }: ExperienceProps) {
  const t = translations[language]

  return (
    <section id="experience" className="py-20 px-4 bg-gradient-to-b from-transparent to-card/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ margin: "-50px" }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">{t.title}</h2>
          <div className="h-1 w-20 gradient-primary rounded-full" />
        </motion.div>

        <div className="space-y-6">
          {t.experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ margin: "-50px" }}
              className="border border-border rounded-xl p-6 hover:border-primary/50 transition-colors bg-card/50 backdrop-blur-sm"
            >
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Briefcase size={24} className="text-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{exp.position}</h3>
                  <p className="text-primary font-semibold">{exp.company}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <Calendar size={16} />
                {exp.period}
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>

              <div className="flex flex-wrap gap-2">
                {exp.highlights.map((highlight, i) => (
                  <span key={i} className="px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full">
                    {highlight}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
