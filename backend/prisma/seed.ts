import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando o seed do banco de dados...');

  // 1. Cria uma organização inicial para o sistema
  const organization = await prisma.organization.create({
    data: {
      name: 'OmniDesk HQ',
    },
  });

  // 2. Cria o usuário administrador associado a essa organização
  const admin = await prisma.user.create({
    data: {
      name: 'Administrador',
      email: 'admin@omnidesk.com',
      password: 'admin', // Nota: Hashearemos essa senha quando fizermos a Issue #5 (Autenticação)
      organizationId: organization.id,
    },
  });

  console.log('Seed concluído com sucesso!');
  console.log(`Organização criada: ${organization.name}`);
  console.log(`Admin criado: ${admin.email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });