import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import express from 'express';

const expressApp = express();
const adapter = new ExpressAdapter(expressApp);

let appPrepared = false;

async function bootstrap() {
    if (!appPrepared) {
        const app = await NestFactory.create(AppModule, adapter);
        app.enableCors({
            origin: 'http://localhost:3000',
            credentials: true,
        });
        await app.init();
        appPrepared = true;
    }
    return expressApp;
}

export default async (req: any, res: any) => {
    const app = await bootstrap();
    app(req, res);
};
