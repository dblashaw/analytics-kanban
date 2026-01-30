import { apiClient } from '@/lib/axios' // Your configured axios instance
import { useQuery } from '@tanstack/react-query'
import { type Card } from '../types'

// The "API" part (Plain function)
const getCards = async (): Promise<Card[]> => {
  const { data } = await apiClient.get('/cards/')
  return data
}

// The "Hook" part (React wrapper)
export const useCards = () => {
  return useQuery({
    queryKey: ['cards'],
    queryFn: getCards,
  })
}
