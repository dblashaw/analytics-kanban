import { apiClient } from '@/lib/axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export const useDeleteCard = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (cardId: number) => {
      await apiClient.delete(`/cards/${cardId}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cards'] })
    },
  })
}
