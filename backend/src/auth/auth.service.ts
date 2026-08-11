import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(email: string, pass: string) {
    // 1. Busca o usuário no banco
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    // 2. Se não achar, recusa
    if (!user) {
      throw new UnauthorizedException('E-mail ou senha incorretos');
    }

    // 3. Compara a senha digitada com a senha criptografada do banco
    const isPasswordValid = await bcrypt.compare(pass, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('E-mail ou senha incorretos');
    }

    // 4. Cria e devolve o "Crachá" (JWT) do usuário logado
    const payload = {
      sub: user.id,
      email: user.email,
      orgId: user.organizationId,
    };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
