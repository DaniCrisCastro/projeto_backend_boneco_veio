import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: { email: 'demo@example.com' }
  });

  const produto = await prisma.produto.upsert({
    where: { id: 1 },
    update: {},
    create: { nome: 'Produto Demo', preco: 10.00 }
  });

  console.log('Usuário e produto criados:', user.email, produto.nome);
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
