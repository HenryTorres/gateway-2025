import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { envVars } from './config/envs.validator';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Aplica validaciones a las entradas de los DTOs
  // Se debe instalar class-validator y class-transformer
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true
    })
  );

  await app.listen(envVars.PORT, envVars.HOST);

  const logger = new Logger('API-Gateway');
  logger.log(`Gateway ejecutándose en http://${envVars.HOST}:${envVars.PORT}`);
}
bootstrap();
