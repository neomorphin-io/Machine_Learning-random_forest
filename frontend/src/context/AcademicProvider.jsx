import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { AcademicContext } from './academicContextObject'
import {
  DEFAULT_FORM,
  INITIAL_PREDICTION,
  DEFAULT_OPTIONS,
  DEFAULT_STATS,
  INITIAL_BATCH_DATA
} from '../constants/academicDefaults'
import { fetchMeta, predictSingleApi, predictBatchApi } from '../services/api'
import { calculateLocalPrediction } from '../services/localMlFallback'

export function AcademicProvider({ children }) {
  const [meta, setMeta] = useState(null)
  const [form, setForm] = useState(DEFAULT_FORM)
  const [prediction, setPrediction] = useState(INITIAL_PREDICTION)
  const [predictionLoading, setPredictionLoading] = useState(false)

  const [batchData, setBatchData] = useState(INITIAL_BATCH_DATA)
  const [batchLoading, setBatchLoading] = useState(false)

  const predictAbortRef = useRef(null)
  const batchAbortRef = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    fetchMeta(controller.signal)
      .then((data) => setMeta(data))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.warn('Using fallback metadata:', err.message)
        }
      })

    return () => controller.abort()
  }, [])

  const options = meta?.options || DEFAULT_OPTIONS
  const stats = meta?.stats || DEFAULT_STATS

  const runPrediction = useCallback(
    async (customForm = null) => {
      if (predictAbortRef.current) {
        predictAbortRef.current.abort()
      }
      const controller = new AbortController()
      predictAbortRef.current = controller

      setPredictionLoading(true)
      const payload = customForm || form
      try {
        const data = await predictSingleApi(payload, controller.signal)
        setPrediction(data)
      } catch (err) {
        if (err.name === 'AbortError') return
        console.warn('Using local ML engine inference:', err)
        setPrediction(calculateLocalPrediction(payload))
      } finally {
        if (predictAbortRef.current === controller) {
          setPredictionLoading(false)
        }
      }
    },
    [form]
  )

  const resetForm = useCallback(() => {
    setForm(DEFAULT_FORM)
    runPrediction(DEFAULT_FORM)
  }, [runPrediction])

  const selectStudentForAnalysis = useCallback(
    (student) => {
      const nextForm = {
        Department: student.Department || student.department || 'Computer Science',
        University: student.University || student.university || 'Stanford University',
        Degree_Level: student['Degree Level'] || student.degree || 'BS',
        Country: student.Country || 'United States',
        City: student.City || 'Stanford',
        Semester: student.Semester || student.semester || '4th',
        Section: student.Section || 'A',
        No_of_Pending_Courses: student['No. of Pending Courses'] ?? student.pending_count ?? 0
      }
      setForm(nextForm)
      runPrediction(nextForm)
    },
    [runPrediction]
  )

  const applyPresetStatus = useCallback(
    (statusType) => {
      const nextForm = { ...form }
      if (statusType === 'All Clear') {
        nextForm.No_of_Pending_Courses = 0
      } else if (statusType === 'Fail') {
        nextForm.Department = 'Software Engineering'
        nextForm.Semester = '6th'
        nextForm.No_of_Pending_Courses = 2
      } else if (statusType === 'Dropped') {
        nextForm.Department = 'Mathematics'
        nextForm.Semester = '3rd'
        nextForm.No_of_Pending_Courses = 1
      } else if (statusType === 'Withdraw') {
        nextForm.Department = 'Data Analytics'
        nextForm.Semester = '5th'
        nextForm.No_of_Pending_Courses = 2
      } else if (statusType === 'Not Registered') {
        nextForm.Department = 'Psychology'
        nextForm.Semester = '1st'
        nextForm.No_of_Pending_Courses = 1
      }
      setForm(nextForm)
      runPrediction(nextForm)
    },
    [form, runPrediction]
  )

  const runBatchDemo = useCallback(
    async (type = 'random') => {
      if (batchAbortRef.current) {
        batchAbortRef.current.abort()
      }
      const controller = new AbortController()
      batchAbortRef.current = controller

      setBatchLoading(true)
      let sampleRecords = []

      if (type === 'random') {
        const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
        sampleRecords = Array.from({ length: 6 }).map((_, i) => ({
          Department: pick(options.departments),
          University: pick(options.universities),
          Degree_Level: pick(options.degree_levels),
          Country: pick(options.countries),
          City: pick(options.cities),
          Semester: pick(options.semesters),
          Section: pick(options.sections),
          No_of_Pending_Courses: i === 0 ? 0 : Math.floor(Math.random() * 4)
        }))
      } else if (type === 'risk') {
        sampleRecords = [
          { Department: 'Software Engineering', University: 'Stanford University', Degree_Level: 'BS', Country: 'United States', City: 'Stanford', Semester: '6th', Section: 'A', No_of_Pending_Courses: 3 },
          { Department: 'Computer Science', University: 'Massachusetts Institute of Technology (MIT)', Degree_Level: 'MS', Country: 'United States', City: 'Cambridge', Semester: '4th', Section: 'B', No_of_Pending_Courses: 2 },
          { Department: 'Civil Engineering', University: 'National University of Sciences and Technology (NUST)', Degree_Level: 'BS', Country: 'Pakistan', City: 'Rawalpindi', Semester: '7th', Section: 'A', No_of_Pending_Courses: 4 },
          { Department: 'Economics', University: 'University of Oxford', Degree_Level: 'Master', Country: 'United Kingdom', City: 'Oxford', Semester: '2nd', Section: 'C', No_of_Pending_Courses: 2 },
          { Department: 'Data Science', University: 'University of Toronto', Degree_Level: 'BS', Country: 'Canada', City: 'Toronto', Semester: '5th', Section: 'B', No_of_Pending_Courses: 3 }
        ]
      } else if (type === 'clear') {
        sampleRecords = [
          { Department: 'Computer Science', University: 'Harvard University', Degree_Level: 'BS', Country: 'United States', City: 'Boston', Semester: '4th', Section: 'A', No_of_Pending_Courses: 0 },
          { Department: 'Business Administration', University: 'Stanford University', Degree_Level: 'MS', Country: 'United States', City: 'Stanford', Semester: '2nd', Section: 'B', No_of_Pending_Courses: 0 },
          { Department: 'Mathematics', University: 'University of Cambridge', Degree_Level: 'PhD', Country: 'United Kingdom', City: 'Cambridge', Semester: '1st', Section: 'A', No_of_Pending_Courses: 0 },
          { Department: 'Mechanical Engineering', University: 'UNSW Sydney', Degree_Level: 'BS', Country: 'Australia', City: 'Sydney', Semester: '3rd', Section: 'D', No_of_Pending_Courses: 0 },
          { Department: 'Statistics', University: 'Heidelberg University', Degree_Level: 'Master', Country: 'Germany', City: 'Heidelberg', Semester: '4th', Section: 'C', No_of_Pending_Courses: 0 }
        ]
      }

      try {
        const data = await predictBatchApi(sampleRecords, controller.signal)
        setBatchData(data)
      } catch (err) {
        if (err.name === 'AbortError') return
        console.warn('Using local ML engine batch calculation:', err)
        const simulated = sampleRecords.map((r) => {
          const pred = calculateLocalPrediction(r)
          return {
            department: r.Department,
            university: r.University,
            degree: r.Degree_Level,
            semester: r.Semester,
            pending_count: r.No_of_Pending_Courses,
            prediction: pred.prediction,
            confidence: pred.confidence,
            risk_level: pred.insights.risk_level
          }
        })
        setBatchData(simulated)
      } finally {
        if (batchAbortRef.current === controller) {
          setBatchLoading(false)
        }
      }
    },
    [options]
  )

  const value = useMemo(
    () => ({
      options,
      stats,
      form,
      setForm,
      prediction,
      predictionLoading,
      runPrediction,
      resetForm,
      selectStudentForAnalysis,
      applyPresetStatus,
      batchData,
      batchLoading,
      runBatchDemo
    }),
    [
      options,
      stats,
      form,
      prediction,
      predictionLoading,
      runPrediction,
      resetForm,
      selectStudentForAnalysis,
      applyPresetStatus,
      batchData,
      batchLoading,
      runBatchDemo
    ]
  )

  return <AcademicContext.Provider value={value}>{children}</AcademicContext.Provider>
}

