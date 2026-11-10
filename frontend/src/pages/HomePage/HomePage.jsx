import React, { useRef } from 'react'
import { useScrollChoreography } from '../../context/useSmoothScroll'
import HeroSection from './components/HeroSection'
import LiquidPipelineStrip from './components/LiquidPipelineStrip'
import WorkflowSteps from './components/WorkflowSteps'
import PresetStatusCards from './components/PresetStatusCards'

export default function HomePage() {
  const pageRef = useRef(null)

  useScrollChoreography(pageRef)

  return (
    <div ref={pageRef} className="w-full flex-1 flex flex-col pt-4 sm:pt-6 pb-20 relative">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 space-y-10 lg:space-y-12">
        <HeroSection />
        <LiquidPipelineStrip />
        <WorkflowSteps />
        <PresetStatusCards />
      </div>
    </div>
  )
}
