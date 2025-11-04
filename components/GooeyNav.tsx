"use client"

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface GooeyNavProps {
  items: Array<{ label: string; href: string }>
  particleCount?: number
  particleDistances?: number[]
  particleR?: number
  initialActiveIndex?: number
  animationTime?: number
  timeVariance?: number
  colors?: number[]
}

const GooeyNav: React.FC<GooeyNavProps> = ({
  items,
  particleCount = 15,
  particleDistances = [90, 10],
  particleR = 100,
  initialActiveIndex = 0,
  animationTime = 600,
  timeVariance = 300,
  colors = [1, 2, 3, 1, 2, 3, 1, 4],
}) => {
  const [activeIndex, setActiveIndex] = useState(initialActiveIndex)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([])
  const containerRef = useRef<HTMLDivElement>(null)

  const generateParticles = (centerX: number, centerY: number) => {
    const newParticles = []
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount
      const distance = particleDistances[i % particleDistances.length]
      const x = centerX + Math.cos(angle) * distance
      const y = centerY + Math.sin(angle) * distance
      newParticles.push({ id: i, x, y })
    }
    return newParticles
  }

  const handleItemClick = (index: number, event: React.MouseEvent) => {
    const rect = (event.target as HTMLElement).getBoundingClientRect()
    const containerRect = containerRef.current?.getBoundingClientRect()
    if (containerRect) {
      const centerX = rect.left + rect.width / 2 - containerRect.left
      const centerY = rect.top + rect.height / 2 - containerRect.top
      setParticles(generateParticles(centerX, centerY))
    }
    setActiveIndex(index)
  }

  return (
    <div ref={containerRef} className="relative overflow-hidden w-full h-full">
      <div className="absolute inset-0 backdrop-blur-[1px]">
        <AnimatePresence>
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className={`absolute w-4 h-4 rounded-full bg-primary/80`}
              initial={{ x: particle.x, y: particle.y, scale: 0 }}
              animate={{
                x: particle.x + Math.random() * 100 - 50,
                y: particle.y + Math.random() * 100 - 50,
                scale: 1,
              }}
              exit={{ scale: 0 }}
              transition={{
                duration: (animationTime + Math.random() * timeVariance) / 1000,
                ease: "easeOut",
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      <nav className="relative z-10 flex justify-center items-center gap-8 h-full">
        {items.map((item, index) => (
          <a
            key={index}
            href={item.href}
            onClick={(e) => handleItemClick(index, e)}
            className={`px-6 py-3 rounded-full text-lg font-medium transition-colors ${
              activeIndex === index
                ? "bg-primary text-primary-foreground"
                : "hover:text-primary"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  )
}

export default GooeyNav