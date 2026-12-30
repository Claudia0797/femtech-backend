import * as dns from 'dns';
dns.setDefaultResultOrder('ipv4first'); // Debe ejecutarse ANTES de importar AppModule

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  await app.listen(3000);
}
bootstrap();