"use client"

import { motion } from "framer-motion"

interface SkillsProps {
  language: "es" | "en"
}

const translations = {
  es: {
    title: "Habilidades y Tecnologías",
    categories: {
      frontend: {
        title: "Frontend",
        skills: ["React", "Angular", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS", "Responsive Design", "UX/UI"],
      },
      backend: {
        title: "Backend",
        skills: ["NestJS", "Java/Spring Boot", "PHP", "Python", "REST APIs", "Microservicios"],
      },
      databases: {
        title: "Bases de Datos",
        skills: ["MySQL", "MongoDB", "SQL", "NoSQL"],
      },
      tools: {
        title: "Herramientas & Metodologías",
        skills: ["Git/GitHub", "Docker", "CI/CD", "AWS", "Azure", "Agile/Scrum"],
      },
    },
  },
  en: {
    title: "Skills & Technologies",
    categories: {
      frontend: {
        title: "Frontend",
        skills: ["React", "Angular", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS", "Responsive Design", "UX/UI"],
      },
      backend: {
        title: "Backend",
        skills: ["NestJS", "Java/Spring Boot", "PHP", "Python", "REST APIs", "Microservices"],
      },
      databases: {
        title: "Databases",
        skills: ["MySQL", "MongoDB", "SQL", "NoSQL"],
      },
      tools: {
        title: "Tools & Methodologies",
        skills: ["Git/GitHub", "Docker", "CI/CD", "AWS", "Azure", "Agile/Scrum"],
      },
    },
  },
}

export default function Skills({ language }: SkillsProps) {
  const t = translations[language]

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ margin: "-100px" }}
      transition={{ duration: 0.8 }}
      id="skills" 
      className="py-20 px-4"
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

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(t.categories).map(([key, category], idx) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ margin: "-50px" }}
              className="border border-border rounded-xl p-6 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors"
            >
              <h3 className="text-2xl font-bold mb-6 text-primary">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg text-sm font-medium hover:border-primary/50 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
