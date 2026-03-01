import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { Routes, Route, Navigate } from "react-router-dom";
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import PublicRoute from './routes/PublicRoute';
import ProtectedRoute from './routes/ProtectedRoute';
import { Toaster } from 'react-hot-toast';
import Dashboard from './pages/dashboard';

function App() {

  return (
    <>
      <Toaster
        position="top-right"
        reverseOrder={true}
      />
      <Routes>
        <Route path="/" element={<Navigate to="/sign-in" />} />

        {/* Public Routes */}
        <Route
          path="/sign-in"
          element={
            <PublicRoute>
              <SignIn />
            </PublicRoute>
          }
        />

        <Route
          path="/sign-up"
          element={
            <PublicRoute>
              <SignUp />
            </PublicRoute>
          }
        />

        {/* Protected Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

      </Routes>
    </>
  )
}

export default App;