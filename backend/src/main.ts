import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'http://localhost:5173',
    exposedHeaders: ['X-Document-Id'],
  });
  app.setGlobalPrefix('api/v1');
  // Guardrail: validates DTO payloads at runtime and returns 400 Bad Request immediately on mismatch
  // transform: true coerces incoming payloads and query strings into typed DTO instances (e.g., string params to numbers)
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
