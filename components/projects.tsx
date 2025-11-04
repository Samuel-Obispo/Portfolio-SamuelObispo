"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"

interface ProjectsProps {
  language: "es" | "en"
}

const translations = {
  es: {
    title: "Proyectos Destacados",
    projects: [
      {
        title: "Página Web de Negocio Local",
        description:
          "Página web responsiva enfocada en rendimiento y diseño moderno, desarrollada con React y TypeScript.",
        tech: ["React", "TypeScript", "Tailwind CSS", "Responsive"],
        image: "/modern-business-website.jpg",
      },
      {
        title: "Aplicación POS (Punto de Venta)",
        description: "Sistema de punto de venta completo con autenticación, CRUD y APIs REST integradas con NestJS.",
        tech: ["React", "NestJS", "MySQL", "REST API"],
        image: "/pos-system-application.jpg",
      },
      {
        title: "Migración Admin - Marketing 4 Sunset",
        description: "Migración tecnológica de arquitectura monolítica a modular con Spring Boot y Angular.",
        tech: ["Java/Spring Boot", "Angular", "REST API", "Arquitectura"],
        image: "/admin-dashboard-enterprise.jpg",
      },
    ],
  },
  en: {
    title: "Featured Projects",
    projects: [
      {
        title: "Local Business Website",
        description: "Responsive website focused on performance and modern design, built with React and TypeScript.",
        tech: ["React", "TypeScript", "Tailwind CSS", "Responsive"],
        image: "/modern-business-website.jpg",
      },
      {
        title: "POS Application (Point of Sale)",
        description: "Complete point of sale system with authentication, CRUD and integrated REST APIs with NestJS.",
        tech: ["React", "NestJS", "MySQL", "REST API"],
        image: "/pos-system-application.jpg",
      },
      {
        title: "Admin Migration - Marketing 4 Sunset",
        description: "Technological migration from monolithic to modular architecture with Spring Boot and Angular.",
        tech: ["Java/Spring Boot", "Angular", "REST API", "Architecture"],
        image: "/admin-dashboard-enterprise.jpg",
      },
    ],
  },
}

export default function Projects({ language }: ProjectsProps) {
  const t = translations[language]

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ margin: "-100px" }}
      transition={{ duration: 0.8 }}
      id="projects" 
      className="py-20 px-4 bg-gradient-to-b from-transparent to-card/20"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">{t.title}</h2>
          <div className="h-1 w-20 gradient-primary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group border border-border rounded-xl overflow-hidden bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-2 py-1 text-xs font-medium bg-primary/20 text-primary rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                <motion.button
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
                >
                  {language === "es" ? "Ver Proyecto" : "View Project"}
                  <ExternalLink size={16} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
