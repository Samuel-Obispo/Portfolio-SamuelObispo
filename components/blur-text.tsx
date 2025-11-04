"use client"

import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

interface BlurTextProps {
  text?: string
  delay?: number
  className?: string
  animateBy?: "words" | "letters"
  direction?: "top" | "bottom"
  threshold?: number
  rootMargin?: string
  stepDuration?: number
  repeat?: boolean
}

const buildKeyframes = (direction: "top" | "bottom") => {
  const from = direction === "top" 
    ? { filter: "blur(10px)", opacity: 0, y: -50 } 
    : { filter: "blur(10px)", opacity: 0, y: 50 }

  const to = [
    {
      filter: "blur(5px)",
      opacity: 0.5,
      y: direction === "top" ? 5 : -5
    },
    { filter: "blur(0px)", opacity: 1, y: 0 }
  ]

  return { from, to }
}

const BlurText: React.FC<BlurTextProps> = ({
  text = "",
  delay = 350,
  className = "",
  animateBy = "words",
  direction = "top",
  threshold = 0.1,
  rootMargin = "0px",
  stepDuration = 0.35,
  repeat = false
}) => {
  const elements = animateBy === "words" ? text.split(" ") : text.split("")
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (!repeat && entry.isIntersecting) {
          observer.unobserve(ref.current as Element)
        }
      },
      { threshold, rootMargin }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold, rootMargin, repeat])

  const { from, to } = buildKeyframes(direction)
  const stepCount = to.length + 1
  const totalDuration = stepDuration * (stepCount - 1)
  const times = Array.from({ length: stepCount }, (_, i) => (stepCount === 1 ? 0 : i / (stepCount - 1)))

  return (
    <p ref={ref} className={`blur-text ${className} flex flex-wrap justify-center w-full`}>
      {elements.map((segment, index) => (
        <motion.span
          key={index}
          initial={from}
          animate={inView ? to.map((t, i) => ({ 
            ...t,
            transition: {
              duration: totalDuration,
              times,
              delay: (index * delay) / 1000,
              ease: "easeOut"
            }
          }))[to.length - 1] : from}
          style={{
            display: "inline-block",
            willChange: "transform, filter, opacity",
            textAlign: "center"
          }}
        >
          {segment === " " ? "\u00A0" : segment}
          {animateBy === "words" && index < elements.length - 1 && "\u00A0"}
        </motion.span>
      ))}
    </p>
  )
}

export default BlurText