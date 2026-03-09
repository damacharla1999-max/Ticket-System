import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  tickets: [],
  currentTicket: null,
  loading: false,
  error: null,
  filters: {
    status: 'all',
    priority: 'all',
    assignedTo: 'all'
  }
}

const ticketsSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    createTicket: (state, action) => {
      const newTicket = {
        id: Date.now().toString(),
        ...action.payload,
        status: 'open',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      state.tickets.push(newTicket)
    },
    
    updateTicket: (state, action) => {
      const { id, updates } = action.payload
      const ticketIndex = state.tickets.findIndex(ticket => ticket.id === id)
      if (ticketIndex !== -1) {
        state.tickets[ticketIndex] = {
          ...state.tickets[ticketIndex],
          ...updates,
          updatedAt: new Date().toISOString()
        }
      }
    },
    
    assignTicket: (state, action) => {
      const { ticketId, technicianId } = action.payload
      const ticket = state.tickets.find(t => t.id === ticketId)
      if (ticket) {
        ticket.assignedTo = technicianId
        ticket.status = 'assigned'
        ticket.updatedAt = new Date().toISOString()
      }
    },
    
    changePriority: (state, action) => {
      const { ticketId, priority } = action.payload
      const ticket = state.tickets.find(t => t.id === ticketId)
      if (ticket) {
        ticket.priority = priority
        ticket.updatedAt = new Date().toISOString()
      }
    },
    
    updateStatus: (state, action) => {
      const { ticketId, status } = action.payload
      const ticket = state.tickets.find(t => t.id === ticketId)
      if (ticket) {
        ticket.status = status
        ticket.updatedAt = new Date().toISOString()
      }
    },
    
    closeTicket: (state, action) => {
      const ticketId = action.payload
      const ticket = state.tickets.find(t => t.id === ticketId)
      if (ticket) {
        ticket.status = 'closed'
        ticket.closedAt = new Date().toISOString()
        ticket.updatedAt = new Date().toISOString()
      }
    },
    
    setCurrentTicket: (state, action) => {
      state.currentTicket = action.payload
    },
    
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    
    setError: (state, action) => {
      state.error = action.payload
    },
    
    clearError: (state) => {
      state.error = null
    }
  }
})

export const {
  createTicket,
  updateTicket,
  assignTicket,
  changePriority,
  updateStatus,
  closeTicket,
  setCurrentTicket,
  setFilters,
  setLoading,
  setError,
  clearError
} = ticketsSlice.actions

export default ticketsSlice.reducer
