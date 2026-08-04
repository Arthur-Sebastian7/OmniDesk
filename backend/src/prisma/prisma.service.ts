import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  // Conecta ao banco de dados quando o modulo for inicializado
  async onModuleInit() {
    await this.$connect();
  }

  // Desconecta do banco de dados quando a aplicacao for encerrada
  async onModuleDestroy() {
    await this.$disconnect();
  }
}