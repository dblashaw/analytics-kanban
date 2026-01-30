import { DraggableCard } from '@/features/cards/components/DraggableCard'
import { type Card as CardType } from '@/features/cards/types'
import { useDroppable } from '@dnd-kit/core'

interface BoardColumnProps {
  columnId: string
  title: string
  cards: CardType[]
}

export function BoardColumn({ columnId, title, cards }: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: columnId,
  })

  // Visual feedback when hovering
  const bgClass = isOver ? 'bg-slate-200 ring-2 ring-slate-400' : 'bg-slate-100'

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col w-72 rounded-lg p-4 transition-all ${bgClass}`}
    >
      <div className='flex justify-between items-center mb-4'>
        <h3 className='font-bold text-slate-700'>{title}</h3>
        <span className='text-xs font-mono bg-white px-2 py-1 rounded text-slate-500'>
          {cards.length}
        </span>
      </div>

      <div className='flex-1 min-h-[150px] space-y-2'>
        {cards.map((card) => (
          <DraggableCard key={card.id} card={card} />
        ))}
      </div>
    </div>
  )
}
