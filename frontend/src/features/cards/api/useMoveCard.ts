import { apiClient } from '@/lib/axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { type Card, type UpdateCardDTO } from '../types'

const updateCard = async ({ id, ...data }: UpdateCardDTO): Promise<Card> => {
  // We explicitly separate ID from the data body
  const response = await apiClient.patch(`/cards/${id}/`, data)
  return response.data
}

export const useMoveCard = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: updateCard,
    // We do NOT invalidate here immediately if we are using
    // optimistic updates in the UI (which we are),
    // but it's good practice to ensure sync eventually.
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cards'] })
    },
  })
}
