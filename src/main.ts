import * as dns from 'dns';
dns.setDefaultResultOrder('ipv4first'); // Debe ejecutarse ANTES de importar AppModule

import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Validación automática de todos los DTOs de entrada
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,            // elimina campos que no estén en el DTO
      forbidNonWhitelisted: true, // devuelve error 400 si mandan campos extra
      transform: true,
    }),
  );

  // 2. CORS restringido al front-end permitido
  const allowedOrigins = [
    'http://localhost:4200',
    process.env.FRONTEND_URL, // en producción: URL de Netlify/Vercel
  ].filter(Boolean);

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
  });

  await app.listen(process.env.PORT || 3000);
}
bootstrap();