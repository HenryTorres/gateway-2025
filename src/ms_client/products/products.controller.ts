import { BadRequestException, Body, Controller, Delete, Get, HttpException, Inject, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { ProductCreateDTO } from './dtos/product.create.dto';
import { ProductUpdateDTO } from './dtos/product.update.dto';

@Controller('products')
export class ProductsController {

    constructor(
        @Inject('PRODUCTS-MS')
        private readonly clientProducts: ClientProxy
    ) { }

    @Get()
    findAll() {
        return this.clientProducts.send({ cmd: 'products.findall' }, {})
            .pipe(
                catchError((err) => {
                    throw new HttpException(err.message, err.status)
                })
            );
    }

    @Get(':id')
    finOne(@Param('id', ParseIntPipe) id: number) {
        return this.clientProducts.send({ cmd: 'products.findone' }, { id })
            .pipe(
                catchError((err) => {
                    throw new HttpException(err.message, err.status)
                })
            );
    }

    @Post()
    create(@Body() productsCreateDTO: ProductCreateDTO) {
        return this.clientProducts.send({ cmd: 'products.create' }, productsCreateDTO)
            .pipe(
                catchError((err) => {
                    throw new HttpException(err.message, err.status)
                })
            );
    }

    @Put(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() productsUpdateDTO: ProductUpdateDTO
    ) {
        return this.clientProducts.send({ cmd: 'products.update' }, productsUpdateDTO)
            .pipe(
                catchError((err) => {
                    throw new HttpException(err.message, err.status)
                })
            );
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.clientProducts.send({ cmd: 'products.delete' }, { id })
            .pipe(
                catchError((err) => {
                    throw new HttpException(err.message, err.status)
                })
            );
    }

}
