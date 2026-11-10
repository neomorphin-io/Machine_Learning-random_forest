import React, { useRef } from 'react'
import { useScrollChoreography } from '../../context/useSmoothScroll'
import heroBg from '../../assets/background-hero.png'
import HeroSection from './components/HeroSection'
import LiquidPipelineStrip from './components/LiquidPipelineStrip'
import WorkflowSteps from './components/WorkflowSteps'
import PresetStatusCards from './components/PresetStatusCards'

export default function HomePage() {
  const pageRef = useRef(null)

  useScrollChoreography(pageRef)

  return (
    <div ref={pageRef} className="w-full flex-1 flex flex-col pt-4 sm:pt-6 pb-20 relative">
      {/* Full-bleed darkened Hero backdrop blending seamlessly into navbar above and #pipeline below */}
      <div className="relative w-full">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-24 sm:-top-28 inset-x-0 -bottom-28 sm:-bottom-36 z-0 overflow-hidden hero-bg-mask"
        >
          <img
            src={heroBg}
            alt=""
            decoding="async"
            className="hero-bg-image w-full h-full object-cover object-center brightness-[0.76] contrast-[1.06] saturate-[0.9]"
          />
          <div className="hero-bg-scrim absolute inset-0" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
          <HeroSection />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-12 space-y-10 lg:space-y-12">
        <LiquidPipelineStrip />
        <WorkflowSteps />
        <PresetStatusCards />
      </div>
    </div>
  )
}
