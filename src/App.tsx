import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AuthGuard } from './components/AuthGuard';
import { Navbar } from './components/Navbar';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { Home } from './pages/Home';
import { Authors } from './pages/Authors';
import { WorldMap } from './pages/WorldMap';
import { CountryBooks } from './pages/CountryBooks';
import { BookDetail } from './pages/BookDetail';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-cream">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/" element={
              <AuthGuard>
                <>
                  <Navbar />
                  <Home />
                </>
              </AuthGuard>
            } />
            <Route path="/authors" element={
              <AuthGuard>
                <>
                  <Navbar />
                  <Authors />
                </>
              </AuthGuard>
            } />
            <Route path="/map" element={
              <AuthGuard>
                <>
                  <Navbar />
                  <WorldMap />
                </>
              </AuthGuard>
            } />
            <Route path="/country/:countryName" element={
              <AuthGuard>
                <>
                  <Navbar />
                  <CountryBooks />
                </>
              </AuthGuard>
            } />
            <Route path="/book/:bookId" element={
              <AuthGuard>
                <>
                  <Navbar />
                  <BookDetail />
                </>
              </AuthGuard>
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;