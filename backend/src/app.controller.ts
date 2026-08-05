//Removemos a dependência do AppService (pois não precisamos de lógica complexa para um health check).
//
//Mudamos o decorador para @Get('health'). Agora a rota será http://localhost:3000/health.
//
//Retornamos um objeto JSON simples mostrando que está tudo "ok".

import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('health')
  checkHealth() {
    return {
      status: 'ok',
      message: 'OmniDesk API is running',
      timestamp: new Date().toISOString(),
    };
  }
}
