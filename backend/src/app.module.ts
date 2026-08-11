import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    // Carrega e disponibiliza as variaveis de ambiente na aplicacao
    ConfigModule.forRoot({
      envFilePath: '../.env', // Aponta para o ficheiro .env localizado na raiz do repositorio
      isGlobal: true, // Torna as variaveis acessiveis em qualquer modulo sem reimportar
    }),
    PrismaModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
