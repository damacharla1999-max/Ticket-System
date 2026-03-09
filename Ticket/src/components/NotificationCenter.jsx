import { useState } from 'react'
import { useSelector } from 'react-redux'
import NotificationToast from './NotificationToast'

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([])
  const { currentUser, role } = useSelector(state => state.user)

  const addNotification = (message, type = 'info') => {
    const id = Date.now().toString()
    const newNotification = { id, message, type }
    
    setNotifications(prev => [...prev, newNotification])
  }

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id))
  }

  const showTicketCreatedNotification = (ticketTitle) => {
    addNotification(`Ticket "${ticketTitle}" created successfully`, 'success')
  }

  const showTicketAssignedNotification = (ticketTitle, technician) => {
    addNotification(`Ticket "${ticketTitle}" assigned to ${technician}`, 'info')
  }

  const showStatusChangedNotification = (ticketTitle, newStatus) => {
    addNotification(`Ticket "${ticketTitle}" status changed to ${newStatus}`, 'info')
  }

  const showTicketClosedNotification = (ticketTitle) => {
    addNotification(`Ticket "${ticketTitle}" has been closed`, 'success')
  }

  return (
    <>
      {notifications.map(notification => (
        <NotificationToast
          key={notification.id}
          message={notification.message}
          type={notification.type}
          onClose={() => removeNotification(notification.id)}
        />
      ))}
    </>
  )
}

export default NotificationCenter
