import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    // Carrega e disponibiliza as variaveis de ambiente na aplicacao
    ConfigModule.forRoot({
      envFilePath: '../.env', // Aponta para o ficheiro .env localizado na raiz do repositorio
      isGlobal: true,         // Torna as variaveis acessiveis em qualquer modulo sem reimportar
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}