import React from 'react';
export default function Header() {
  return (
    <header style={{background:'#eee', padding:'1rem'}}>
      <h1>Boneco Veio</h1>
      <nav>
        <a href="/">Home</a> | <a href="/pedidos">Pedidos</a>
      </nav>
    </header>
  );
}
