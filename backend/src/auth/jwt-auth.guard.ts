import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  // Opcional: customizar resposta quando não autenticado
  handleRequest(err: any, user: any, info: any, context: ExecutionContext) {
    // Se quiser lançar erro padrão:
    if (err || !user) {
      // Você pode inspecionar "info" (ex.: TokenExpiredError) e customizar
      // throw err || new UnauthorizedException('Não autenticado');
    }
    return user;
  }
}
