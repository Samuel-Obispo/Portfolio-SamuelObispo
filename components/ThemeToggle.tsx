"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isDark = resolvedTheme === "dark"

  return (
    <button
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="fixed bottom-6 right-6 z-50 rounded-full shadow-lg bg-card text-foreground border border-border w-14 h-14 flex items-center justify-center transition-colors hover:bg-primary hover:text-primary-foreground focus:outline-none"
      style={{ fontSize: 24 }}
    >
      {isDark ? (
        <span role="img" aria-label="Sol">🌞</span>
      ) : (
        <span role="img" aria-label="Luna">🌙</span>
      )}
    </button>
  )
}
