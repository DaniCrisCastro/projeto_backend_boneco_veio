import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PedidosPage from './pages/PedidosPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/pedidos" element={<PedidosPage />} />
        <Route path="/" element={<div>Api rodando</div>} />
      </Routes>
    </Router>
  );
}
