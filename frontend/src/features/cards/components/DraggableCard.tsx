import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useDeleteCard } from '@/features/cards/api'
import { type Card as CardType } from '@/features/cards/types' // Import our shared type
import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { Trash2 } from 'lucide-react'

interface DraggableCardProps {
  card: CardType // Pass the whole card object
}

// `useDraggable` wires up drag interactions for this card. We attach
// the returned `setNodeRef` to the DOM node so @dnd-kit can move it,
// and spread `attributes`/`listeners` onto the node to handle events.
export function DraggableCard({ card }: DraggableCardProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: card.id,
    data: card, // Pass data for the drag event
  })

  const deleteMutation = useDeleteCard()

  const style = {
    // Convert the library's transform object into a CSS transform string
    transform: CSS.Translate.toString(transform),
  }

  const handleDelete = () => {
    if (confirm('Delete this task?')) {
      deleteMutation.mutate(card.id)
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className='group relative'
    >
      {/* Shadcn Card Component */}
      <Card>
        <CardHeader className='p-3'>
          <div className='flex justify-between items-start'>
            <CardTitle className='text-sm'>{card.title}</CardTitle>

            {/* Delete Button - only visible on hover */}
            <Button
              variant='ghost'
              size='icon'
              className='h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity text-destructive'
              onPointerDown={(e) => e.stopPropagation()} // CRITICAL: Stops the card from being "picked up" by the draggable listener of the parent
              onClick={handleDelete}
            >
              <Trash2 className='h-4 w-4' />
            </Button>
          </div>
        </CardHeader>
        <CardContent className='p-3 pt-0 text-xs text-slate-500'>
          {card.content || 'No description'}
        </CardContent>
      </Card>
    </div>
  )
}
