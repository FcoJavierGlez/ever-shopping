import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { ProductsService } from '../services/products.service';
import { CreateProductDto } from '../dto/product/create-product.dto';
import { UpdateProductDto } from '../dto/product/update-product.dto';
import { Auth } from 'src/auth/decorators';
import { Profile } from 'src/auth/entities/user.entity';

export interface Suggest {
  id: string;
  tags: string [];
}

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @Auth( Profile.MANAGEMENT )
  create(
    @Body() createProductsDto: CreateProductDto[]
  ) {
    return this.productsService.create(createProductsDto);
  }

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.productsService.findOneById(id);
  }

  /**
   * Devuelve aquellos productos cuyos subproductos tienen un descuento mínimo o superior
   * 
   * @param amount Descuento mínimo
   * @returns Products[]
   */
  @Get('discount/min/:amount')
  findByMinDiscount(
    @Param('amount') amount: string
  ) {
    return this.productsService.findByDiscount(+amount);
  }

  /**
   * Devuelve aquellos productos cuyos subproductos tienen un descuento máximo o inferior
   * 
   * @param amount Descuento máximo
   * @returns Products[]
   */
  @Get('discount/max/:amount')
  findByMaxDiscount(@Param('amount') amount: string) {
    return this.productsService.findByDiscount(+amount, true);
  }

  @Get('search/:search')
  search(@Param('search') search: string) {
    return this.productsService.findBySearch(search);
  }

  @Post('suggestions')
  suggestions(@Body() suggest: Suggest) {
    return this.productsService.suggestions(suggest);
  }

  @Patch(':id')
  @Auth( Profile.MANAGEMENT )
  update(
    @Param('id', ParseUUIDPipe) id: string, 
    @Body() updateProductDto: UpdateProductDto
  ) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  @Auth( Profile.MANAGEMENT )
  remove(
    @Param('id', ParseUUIDPipe) id: string
  ) {
    return this.productsService.remove(id);
  }
}
