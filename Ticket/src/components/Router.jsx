import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Login from '../pages/Login'
import EmployeeDashboard from '../pages/EmployeeDashboard'
import AdminDashboard from '../pages/AdminDashboard'
import CreateTicket from '../pages/CreateTicket'
import TicketDetails from '../pages/TicketDetails'
import Layout from './Layout'
import NotificationCenter from './NotificationCenter'

const AppRouter = () => {
  const { isAuthenticated, role } = useSelector(state => state.user)

  return (
    <Router>
      <NotificationCenter />
      <Routes>
        <Route 
          path="/login" 
          element={!isAuthenticated ? <Login /> : <Navigate to={`/${role}/dashboard`} />} 
        />
        
        <Route 
          path="/employee/dashboard" 
          element={
            isAuthenticated && role === 'employee' ? (
              <Layout>
                <EmployeeDashboard />
              </Layout>
            ) : <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/admin/dashboard" 
          element={
            isAuthenticated && role === 'admin' ? (
              <Layout>
                <AdminDashboard />
              </Layout>
            ) : <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/employee/create-ticket" 
          element={
            isAuthenticated && role === 'employee' ? (
              <Layout>
                <CreateTicket />
              </Layout>
            ) : <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/ticket/:id" 
          element={
            isAuthenticated ? (
              <Layout>
                <TicketDetails />
              </Layout>
            ) : <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/" 
          element={<Navigate to={isAuthenticated ? `/${role}/dashboard` : '/login'} />} 
        />
      </Routes>
    </Router>
  )
}

export default AppRouter
