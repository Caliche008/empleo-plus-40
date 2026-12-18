import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  // Todavía no existe autenticación ni control de propietario en los perfiles.
  // Impide que el API de desarrollo se publique como servicio de producción.
  if (process.env.NODE_ENV === 'production' || process.env.AWS_EXECUTION_ENV) {
    throw new Error('Producción bloqueada: se requiere autenticación real y autorización por propietario.');
  }
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000, '127.0.0.1');
}
await bootstrap();
