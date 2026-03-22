"use client"

import { MeshGradient } from "@paper-design/shaders-react"
import type React from "react"

interface ShaderHeroBackgroundProps {
  children: React.ReactNode
  className?: string
}

export function ShaderHeroBackground({ children, className = "" }: ShaderHeroBackgroundProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Background Shaders - Coffee Color Palette */}
      <MeshGradient
        className="absolute inset-0 w-full h-full"
        colors={["#2B1A0F", "#B07840", "#F5EFE0", "#7B4A2D", "#4A2C1A"]}
        speed={0.25}
      />

      {children}
    </div>
  )
}
