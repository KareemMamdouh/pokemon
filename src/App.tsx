import { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { PokemonDetail } from './pages/PokemonDetail';
import {  DetailSkeleton } from './components/Skeleton';

function App() {
  return (
      <Router>
        <Layout>
          <Routes>
            <Route 
              path="/" 
              element={
                <Suspense>
                  <HomePage />
                </Suspense>
              } 
            />
            <Route 
              path="/pokemon/:id" 
              element={
                <Suspense fallback={
                  <div className="min-h-screen bg-gray-200">
                    <div className="max-w-4xl mx-auto px-2 sm:px-4 lg:px-8 py-4 sm:py-8">
                      <div className="h-8 bg-white rounded mb-6 w-24 animate-pulse"></div>
                      <DetailSkeleton />
                    </div>
                  </div>
                }>
                  <PokemonDetail />
                </Suspense>
              } 
            />
          </Routes>
        </Layout>
      </Router>
  );
}

export default App;
