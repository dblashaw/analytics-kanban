import { BoardLayout } from '@/features/board/components/BoardLayout'
import { useCreateCard } from '@/features/cards/api'
import { CreateCardDialog } from '@/features/cards/components/CreateCardDialog'

// Note: You might need to move CreateCardDialog to the right folder
// based on our previous steps, or adjust the import path.

function App() {
  // We need the create hook here to pass to the dialog
  // (Or you can move the logic inside the Dialog component itself!)
  const createMutation = useCreateCard()

  const handleAddCard = (title: string, content: string) => {
    createMutation.mutate({
      title,
      content,
      column_id: 'backlog',
    })
  }

  return (
    <div className='min-h-screen bg-slate-50 text-slate-900 font-sans'>
      {/* Header */}
      <header className='px-8 py-6 border-b bg-white flex justify-between items-center'>
        <div>
          <h1 className='text-2xl font-bold tracking-tight'>
            Analytics Kanban
          </h1>
          <p className='text-slate-500 text-sm'>Project Workflow Tracker</p>
        </div>
        <CreateCardDialog onAdd={handleAddCard} />
      </header>

      {/* Main Board Area */}
      <main className='p-8 h-[calc(80vh-00px)]'>
        <BoardLayout />
      </main>
    </div>
  )
}

export default App
