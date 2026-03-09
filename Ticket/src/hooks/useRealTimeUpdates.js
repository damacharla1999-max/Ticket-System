import { useEffect } from 'react'
import { useSelector } from 'react-redux'

export const useRealTimeUpdates = () => {
  const { tickets } = useSelector(state => state.tickets)
  const { currentUser, role } = useSelector(state => state.user)

  useEffect(() => {
    const eventSource = new EventSource('http://localhost:3001/api/events')

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data)
      
      switch (data.type) {
        case 'TICKET_UPDATE':
          handleTicketUpdate(data.payload)
          break
        case 'TICKET_ASSIGNED':
          handleTicketAssigned(data.payload)
          break
        case 'TICKET_STATUS_CHANGED':
          handleStatusChanged(data.payload)
          break
        default:
          break
      }
    }

    eventSource.onerror = (error) => {
      console.error('EventSource error:', error)
      eventSource.close()
    }

    return () => {
      eventSource.close()
    }
  }, [])

  const handleTicketUpdate = (updatedTicket) => {
    if (role === 'admin' || 
        (role === 'employee' && updatedTicket.createdBy === currentUser.id)) {
      console.log('Ticket updated:', updatedTicket)
    }
  }

  const handleTicketAssigned = (assignment) => {
    if (role === 'admin') {
      console.log('Ticket assigned:', assignment)
    }
  }

  const handleStatusChanged = (statusChange) => {
    if (role === 'admin' || 
        (role === 'employee' && statusChange.ticket.createdBy === currentUser.id)) {
      console.log('Status changed:', statusChange)
    }
  }

  const simulateRealTimeUpdate = (ticketId, updateType, data) => {
    const event = new CustomEvent('ticketUpdate', {
      detail: {
        ticketId,
        type: updateType,
        data,
        timestamp: new Date().toISOString()
      }
    })
    
    window.dispatchEvent(event)
  }

  return {
    simulateRealTimeUpdate
  }
}
