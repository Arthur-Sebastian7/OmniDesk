import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Permite que outros modulos utilizem o PrismaService
})
export class PrismaModule {}
