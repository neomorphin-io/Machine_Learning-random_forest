import React, { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AcademicProvider } from './context/AcademicProvider'
import { LenisProvider } from './context/LenisProvider'
import MainLayout from './components/layout/MainLayout'
import PageLoader from './components/common/PageLoader'

// Route-level code splitting: each page bundle (and heavy deps like Chart.js) loads on demand
const HomePage = lazy(() => import('./pages/HomePage/HomePage'))
const SingleAnalysisPage = lazy(() => import('./pages/SingleAnalysisPage/SingleAnalysisPage'))
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage/AnalyticsPage'))
const BatchSimulationPage = lazy(() => import('./pages/BatchSimulationPage/BatchSimulationPage'))

export default function App() {
  return (
    <LenisProvider>
      <AcademicProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route
              path="/"
              element={
                <Suspense fallback={<PageLoader />}>
                  <HomePage />
                </Suspense>
              }
            />
            <Route
              path="/analisis"
              element={
                <Suspense fallback={<PageLoader />}>
                  <SingleAnalysisPage />
                </Suspense>
              }
            />
            <Route
              path="/dashboard"
              element={
                <Suspense fallback={<PageLoader />}>
                  <AnalyticsPage />
                </Suspense>
              }
            />
            <Route
              path="/batch"
              element={
                <Suspense fallback={<PageLoader />}>
                  <BatchSimulationPage />
                </Suspense>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AcademicProvider>
    </LenisProvider>
  )
}
