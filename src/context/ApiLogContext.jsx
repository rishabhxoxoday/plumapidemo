import { createContext, useContext, useState, useCallback } from 'react'

const ApiLogContext = createContext(null)

export function ApiLogProvider({ children }) {
  const [currentCall, setCurrentCall] = useState(null)
  const [history, setHistory] = useState([])

  const logCall = useCallback((queryName, request, mockHandler) => {
    const id = Date.now() + Math.random()
    const startTime = Date.now()

    const activeCall = {
      id, queryName,
      method: 'POST',
      endpoint: '/v1/oauth/api',
      status: null, duration: null,
      timestamp: new Date().toISOString(),
      request, response: null,
      active: true,
    }

    setCurrentCall(activeCall)

    const delay = queryName === 'placeOrder' ? 3200 + Math.random() * 600
                : queryName === 'getVouchers' ? 3600 + Math.random() * 400
                : queryName === 'validateToken' ? 2400 + Math.random() * 400
                : 700 + Math.random() * 600

    return new Promise((resolve) => {
      setTimeout(() => {
        const response = mockHandler(request)
        const duration = Date.now() - startTime
        const completedCall = {
          ...activeCall,
          active: false,
          status: response.status,
          duration: `${duration}ms`,
          response: response.body,
        }
        setCurrentCall(completedCall)
        setHistory(prev => [completedCall, ...prev].slice(0, 20))
        resolve(response.body)
      }, delay)
    })
  }, [])

  const clearHistory = useCallback(() => {
    setCurrentCall(null)
    setHistory([])
  }, [])

  const selectHistoryCall = useCallback((call) => {
    setCurrentCall(call)
  }, [])

  return (
    <ApiLogContext.Provider value={{ currentCall, history, logCall, clearHistory, selectHistoryCall }}>
      {children}
    </ApiLogContext.Provider>
  )
}

export function useApiLog() {
  const ctx = useContext(ApiLogContext)
  if (!ctx) throw new Error('useApiLog must be used within ApiLogProvider')
  return ctx
}
