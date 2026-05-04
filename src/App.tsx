import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Index from './pages/Index';

const App: React.FC = () => (
  <Routes>
    <Route path="*" element={<Index />} />
  </Routes>
);

export default App;
