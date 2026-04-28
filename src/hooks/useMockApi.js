import { useApiLog } from '../context/ApiLogContext'
import { mockRouter } from '../mock/index'

export function useMockApi() {
  const { logCall } = useApiLog()

  const call = (queryName, variables = {}) => {
    const request = {
      query: `plumProAPI.mutation.${queryName}`,
      tag: 'plumProAPI',
      variables: { data: variables },
    }

    const handler = mockRouter[queryName]
    if (!handler) {
      console.warn(`No mock handler for: ${queryName}`)
      return Promise.reject(new Error(`Unknown query: ${queryName}`))
    }

    return logCall(queryName, request, handler)
  }

  const callAuth = (queryName, body = {}) => {
    const request = { ...body }
    const handler = mockRouter[queryName]
    if (!handler) return Promise.reject(new Error(`Unknown auth query: ${queryName}`))
    return logCall(queryName, request, handler)
  }

  return { call, callAuth }
}
