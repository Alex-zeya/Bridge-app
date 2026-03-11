import { createContext, useContext, useMemo, useState } from 'react'

const BridgeContext = createContext(null)

const CHECKIN_KEY = 'bridge-checkin-choice'
const SAVED_KEY = 'bridge-saved-plan'
const STRESS_KEY = 'bridge-stress-level'
const SIMPLE_KEY = 'bridge-simple-english'
const CALM_KEY = 'bridge-calm-mode'

export function BridgeProvider({ children }) {
  const [selectedOption, setSelectedOption] = useState(() => localStorage.getItem(CHECKIN_KEY) || '')
  const [savedForLater, setSavedForLater] = useState(() => localStorage.getItem(SAVED_KEY) === 'true')
  const [stressLevel, setStressLevelState] = useState(() => localStorage.getItem(STRESS_KEY) || '')
  const [simpleEnglish, setSimpleEnglish] = useState(() => localStorage.getItem(SIMPLE_KEY) === 'true')
  const [calmMode, setCalmMode] = useState(() => localStorage.getItem(CALM_KEY) === 'true')

  const selectOption = (optionId) => {
    setSelectedOption(optionId)
    localStorage.setItem(CHECKIN_KEY, optionId)
  }

  const savePlanForLater = (isSaved) => {
    setSavedForLater(isSaved)
    localStorage.setItem(SAVED_KEY, String(isSaved))
  }

  const setStressLevel = (level) => {
    setStressLevelState(level)
    localStorage.setItem(STRESS_KEY, level)

    const shouldEnableCalm = level === 'high' || level === 'overwhelmed'
    setCalmMode(shouldEnableCalm)
    localStorage.setItem(CALM_KEY, String(shouldEnableCalm))
  }

  const toggleSimpleEnglish = () => {
    const next = !simpleEnglish
    setSimpleEnglish(next)
    localStorage.setItem(SIMPLE_KEY, String(next))
  }

  const toggleCalmMode = () => {
    const next = !calmMode
    setCalmMode(next)
    localStorage.setItem(CALM_KEY, String(next))
  }

  const value = useMemo(
    () => ({
      selectedOption,
      selectOption,
      savedForLater,
      savePlanForLater,
      stressLevel,
      setStressLevel,
      simpleEnglish,
      toggleSimpleEnglish,
      calmMode,
      toggleCalmMode,
    }),
    [selectedOption, savedForLater, stressLevel, simpleEnglish, calmMode],
  )

  return <BridgeContext.Provider value={value}>{children}</BridgeContext.Provider>
}

export function useBridge() {
  const context = useContext(BridgeContext)
  if (!context) {
    throw new Error('useBridge must be used within BridgeProvider')
  }
  return context
}
