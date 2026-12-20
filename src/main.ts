import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
        new ValidationPipe(
            {
                whitelist: true,
                forbidNonWhitelisted: true,
            }
        )
    );

    const config = new DocumentBuilder()
        .setTitle('Ever-shopping API-REST doc')
        .setDescription('Ever-shopping endpoints')
        .setVersion('1.0')
        .addBearerAuth()
        // .addTag('ever-shopping')
        .build();

    const documentFactory = () => SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, documentFactory, {
        swaggerOptions: {
            defaultModelExpandDepth: 10,
            defaultModelsExpandDepth: 10
        }
    });
    
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
