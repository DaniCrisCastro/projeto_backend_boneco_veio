import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());

// Rotas admin
app.get('/admin/pedidos', async (req, res) => {
  try {
    const pedidos = await prisma.pedido.findMany({
      include: {
        itens: { include: { produto: true } },
        user: true
      }
    });
    res.json(pedidos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar pedidos' });
  }
});

app.patch('/admin/pedidos/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const valid = ['pendente','pago','enviado','concluido','cancelado'];
  if (!valid.includes(status)) {
    return res.status(400).json({ error: 'Status inválido' });
  }
  try {
    const updated = await prisma.pedido.update({
      where: { id: Number(id) },
      data: { status }
    });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar status' });
  }
});



const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));
