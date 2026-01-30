import { useCards, useMoveCard } from '@/features/cards/api'
import { type Card } from '@/features/cards/types'
import { DndContext, type DragEndEvent } from '@dnd-kit/core'
import { useEffect, useState } from 'react'
import { BoardColumn } from './BoardColumn'

const COLUMNS = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'prep', title: 'Data Prep' },
  { id: 'eda', title: 'EDA' },
  { id: 'modeling', title: 'Modeling' },
  { id: 'done', title: 'Viz / Done' },
]

export function BoardLayout() {
  // 1. Get Data via Hook
  const { data: serverCards } = useCards()
  const moveCardMutation = useMoveCard()

  // 2. Local State for Optimistic UI (prevents flickering)
  const [localCards, setLocalCards] = useState<Card[]>([])

  // Sync server data to local state safely
  useEffect(() => {
    if (serverCards) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocalCards(serverCards)
    }
  }, [serverCards])

  // 3. Handle Drag End
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!over) return

    const cardId = active.id as number
    const newColumnId = over.id as string

    const currentCard = localCards.find((c) => c.id === cardId)

    // Only act if the card actually moved columns
    if (currentCard && currentCard.column_id !== newColumnId) {
      // A. Optimistic Update (Instant UI change)
      setLocalCards((prev) =>
        prev.map((card) =>
          card.id === cardId ? { ...card, column_id: newColumnId } : card,
        ),
      )

      // B. Server Update (Sync with DB)
      moveCardMutation.mutate({
        id: cardId,
        column_id: newColumnId,
      })
    }
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className='flex h-full gap-6 overflow-x-auto pb-4'>
        {COLUMNS.map((col) => (
          <BoardColumn
            key={col.id}
            columnId={col.id}
            title={col.title}
            cards={localCards.filter((c) => c.column_id === col.id)}
          />
        ))}
      </div>
    </DndContext>
  )
}
