import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // <-- Isso permite que outros módulos usem o Prisma sem problemas
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // <-- Exporta o serviço para fora do módulo
})
export class PrismaModule {}
