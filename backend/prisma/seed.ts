import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando o seed do banco de dados...');

  const organization = await prisma.organization.create({
    data: { name: 'OmniDesk HQ' },
  });

  // Criptografa a senha antes de salvar no banco (o número 10 é o "sal" de segurança padrão)
  const hashedPassword = await bcrypt.hash('admin', 10);

  const admin = await prisma.user.create({
    data: {
      name: 'Administrador',
      email: 'admin@omnidesk.com',
      password: hashedPassword,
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
