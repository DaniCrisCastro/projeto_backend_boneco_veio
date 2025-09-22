import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/pedidos')
      .then(res => {
        if (!res.ok) throw new Error('Erro ao buscar pedidos');
        return res.json();
      })
      .then(data => {
        setPedidos(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (
    <div>
      <Header />
      <main style={{padding:'1rem'}}>
        <h2>Lista de Pedidos</h2>
        <ul>
          {pedidos.map(p => (
            <li key={p.id}>
              Pedido #{p.id} - {p.status}
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
