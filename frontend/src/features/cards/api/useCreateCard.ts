import { apiClient } from '@/lib/axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { type Card, type CreateCardDTO } from '../types'

const createCard = async (newCard: CreateCardDTO): Promise<Card> => {
  const { data } = await apiClient.post('/cards/', newCard)
  return data
}

export const useCreateCard = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createCard,
    onSuccess: () => {
      // "Invalidate" tells React Query: "Data changed, go fetch the list again"
      queryClient.invalidateQueries({ queryKey: ['cards'] })
    },
  })
}
