import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envVars } from 'src/config/envs.validator';

@Module({
    controllers: [ProductsController],
    imports: [
        ClientsModule.register([
            {
                name: 'PRODUCTS-MS',
                transport: Transport.TCP,
                options: {
                    host: envVars.PRODUCTS_MS_HOST,
                    port: envVars.PRODUCTS_MS_PORT
                }
            }
        ])
    ]
})
export class ProductsModule { }
