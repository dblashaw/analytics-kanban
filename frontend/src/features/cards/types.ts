// Keep the TypeScript `Card` shape in sync with your backend model
export interface Card {
  id: number
  title: string
  content: string
  column_id: string
  order: number
}

// What we need to send to the server to make a new one (no ID yet)
export interface CreateCardDTO {
  title: string
  content: string
  column_id: string
}

// What we send to move/update (ID is required, others optional)
export interface UpdateCardDTO {
  id: number
  title?: string
  content?: string
  column_id?: string
  order?: number
}
