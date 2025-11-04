"use client"

import { motion } from "framer-motion"
import { Mail, Phone, Download } from "lucide-react"

interface ContactProps {
  language: "es" | "en"
}

const translations = {
  es: {
    title: "Contacto",
    description: "Estoy disponible para consultas y oportunidades. ¡Hablemos!",
    downloadCV: "Descargar CV",
    contactMethods: [
      {
        icon: Phone,
        label: "Teléfono / WhatsApp",
        value: "+52 998 735 2135",
        link: "https://wa.me/529987352135",
      },
      {
        icon: Mail,
        label: "Email",
        value: "diazsamuel208@gmail.com",
        link: "mailto:diazsamuel208@gmail.com",
      },
    ],
  },
  en: {
    title: "Get In Touch",
    description: "I am available for inquiries and opportunities. Let's talk!",
    downloadCV: "Download CV",
    contactMethods: [
      {
        icon: Phone,
        label: "Phone / WhatsApp",
        value: "+52 998 735 2135",
        link: "https://wa.me/529987352135",
      },
      {
        icon: Mail,
        label: "Email",
        value: "diazsamuel208@gmail.com",
        link: "mailto:diazsamuel208@gmail.com",
      },
    ],
  },
}

export default function Contact({ language }: ContactProps) {
  const t = translations[language]

  const handleDownloadCV = async () => {
    // Prefer the files that end in ESP/ENG (these already exist in public/)
    const spName = `CV Samuel Alejandro Obispo Navarro ESP.pdf`
    const enName = `CV Samuel Alejandro Obispo Navarro ENG.pdf`
    const altSp = `CV_Samuel_Alejandro_ES.pdf`
    const altEn = `CV_Samuel_Alejandro_EN.pdf`

    const code = language === "es" ? "ES" : "EN"
    const preferred = language === "es" ? spName : enName
    const candidates = [preferred, language === "es" ? altSp : altEn, language === "es" ? enName : spName, language === "es" ? altEn : altSp]

    // Find first existing file by issuing a HEAD request
    let foundHref: string | null = null
    for (const name of candidates) {
      const href = `/${encodeURI(name)}`
      try {
        const res = await fetch(href, { method: "HEAD" })
        if (res.ok) {
          foundHref = href
          break
        }
      } catch (e) {
        // network error, continue to next candidate
      }
    }

    if (foundHref) {
      // foundHref may contain URL-encoded characters (e.g. spaces -> %20).
      // Use decodeURIComponent so the download filename is human-readable.
      const rawName = foundHref.split("/").pop() || `CV_Samuel_Alejandro_${code}.pdf`
      const fileName = decodeURIComponent(rawName)
      const a = document.createElement("a")
      a.href = foundHref
      // Prefer setting the property directly; assign decoded filename.
      a.download = fileName
      a.target = "_blank"
      a.rel = "noopener noreferrer"
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      return
    }

    // Fallback: generate .txt (previous behavior)
    const cvContent = language === "es" ? spCV : enCV
    const element = document.createElement("a")
    const file = new Blob([cvContent], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `CV_Samuel_Alejandro_${code}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ margin: "-100px" }}
      transition={{ duration: 0.8 }}
      id="contact" 
      className="py-20 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ margin: "-50px" }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">{t.title}</h2>
          <div className="h-1 w-20 gradient-primary rounded-full mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">{t.description}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {t.contactMethods.map(({ icon: Icon, label, value, link }, idx) => (
            <motion.a
              key={idx}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="border border-border rounded-xl p-6 bg-card/50 backdrop-blur-sm hover:border-primary/50 hover:bg-card/80 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={24} className="text-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{label}</p>
                  <p className="text-lg font-semibold">{value}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center items-center w-full mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownloadCV}
            className="px-8 py-4 gradient-primary rounded-lg font-semibold flex items-center gap-2 justify-center hover:shadow-lg transition-shadow"
          >
            <Download size={20} />
            {t.downloadCV}
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  )
}

const spCV = `SAMUEL ALEJANDRO OBISPO NAVARRO
EXPERIENCIA PROFESIONAL

Abril 2025 - Agosto 2025
ESTADÍAS - MARKETING 4 SUNSET GROUP
Desarrollé una migración tecnológica del apartado de administrador, creando una REST API en Java/Spring Boot y una interfaz dinámica en Angular.
Diseñé la arquitectura para asegurar que el sistema fuera escalable, modular y mantenible en futuras versiones.
Optimicé la comunicación entre frontend y backend, reduciendo tiempos de respuesta en el sistema administrativo.
Implementé una arquitectura más flexible que permitió integrar nuevos módulos sin modificar el núcleo del sistema.

Nov 2023 - Abril 2024 TÉCNICO EN SOPORTE Y MANTENIMIENTO - WELLMAN
Brindé soporte técnico, instalación y mantenimiento de software y sistemas operativos.
Implementé cableado estructurado y configuraciones de red LAN según protocolos CCNA.
Apliqué diagnósticos y reparaciones siguiendo manuales del fabricante, garantizando el funcionamiento óptimo del equipo.
Reduje un 30% el tiempo promedio de resolución de incidencias técnicas mediante documentación y organización del soporte.

Diciembre 2024 - Actualidad INDEPENDIENTE
Desarrollé una página web para negocio local utilizando React, TypeScript, JavaScript, HTML y CSS, enfocada en rendimiento y diseño responsivo.
Participé en el desarrollo de una aplicación de Punto de Venta (POS) con React, NestJS y MySQL, implementando autenticación, CRUD y APIs REST.
Mejoré la eficiencia del flujo de venta digital mediante automatización de procesos internos y optimización del frontend.

EDUCACIÓN
Agosto 2023 – Junio 2025 Universidad Tecnológica de Cancún
Técnico Superior Universitario en Tecnologías de la Información, Área de Desarrollo de Software Multiplataforma.

Agosto 2025 – En curso Universidad Tecnológica de Cancún
Ingeniería en Desarrollo y Gestión de Software

Agosto 2020 – Junio 2023 Colegio de Bachilleres Cancún Uno
Especialización en Redes y teleinformática llevando Programación en C++

CERTIFICACIONES
CCNA: Switching, Routing, and Wireless Essentials.
CISCO: JavaScript Essencial 1 y 2.

IDIOMAS
Español: Lengua Materna
Inglés: A2-B1 (Intermedio)

HABILIDADES
Full Stack Developer · Desarrollo Frontend · API REST · Microservicios · SQL · NoSQL · Java · Spring Boot · NestJS · PHP · Python · React · Angular · TypeScript · JavaScript · Docker · CI/CD · GitHub · Cloud Computing · AWS · Azure · Agile · Scrum`

const enCV = `SAMUEL ALEJANDRO OBISPO NAVARRO
PROFESSIONAL EXPERIENCE

April 2025 – August 2025
INTERNSHIP – MARKETING 4 SUNSET GROUP
Developed a technological migration of the admin section, creating a REST API in Java/Spring Boot and a dynamic interface in Angular.
Designed the architecture to ensure scalability, modularity, and maintainability for future versions.
Optimized communication between frontend and backend, reducing response times in the administrative system.
Implemented a more flexible architecture that allowed new modules to be integrated without modifying the system core.

November 2023 – April 2024 TECHNICIAN IN SUPPORT AND MAINTENANCE – WELLMAN
Provided technical support, software and operating system installation, and maintenance.
Implemented structured cabling and LAN network configurations following CCNA protocols.
Performed diagnostics and repairs based on manufacturer manuals, ensuring optimal equipment performance.
Reduced the average resolution time of technical incidents by 30% through documentation and organization of support processes.

December 2024 – Present INDEPENDENT DEVELOPER
Developed a local business website using React, TypeScript, JavaScript, HTML, and CSS, focused on performance and responsive design.
Contributed to the development of a Point of Sale (POS) application using React, NestJS, and MySQL, implementing authentication, CRUD operations, and REST APIs.
Improved the efficiency of digital sales flow through internal process automation and frontend optimization.

EDUCATION
August 2023 – June 2025 Technological University of Cancún
Higher University Technician in Information Technologies, Area: Multiplatform Software Development.

August 2025 – Present Technological University of Cancún
Bachelor's Degree in Software Development and Management Engineering

August 2020 – June 2023 Colegio de Bachilleres Cancún Uno
Specialization in Networks and Teleinformatics with programming in C++

CERTIFICATIONS
CCNA: Switching, Routing, and Wireless Essentials.
CISCO: JavaScript Essencial 1 and 2.

LANGUAGES
Spanish: Native
English: Intermediate (A2–B1)

SKILLS
Full Stack Development · Frontend Specialization · REST API Design · Microservices Architecture · SQL · NoSQL · Java · Spring Boot · NestJS · PHP · Python · React · Angular · TypeScript · JavaScript · Docker · CI/CD · Git · GitHub · Cloud Computing · AWS · Azure · Agile · Scrum`
