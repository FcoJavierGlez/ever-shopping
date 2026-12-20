import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { ProductsService } from '../services/products.service';
import { CreateProductDto } from '../dto/product/create-product.dto';
import { UpdateProductDto } from '../dto/product/update-product.dto';
import { Auth } from 'src/auth/decorators';
import { Profile } from 'src/auth/entities/user.entity';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Product } from '../entities/product.entity';

@Controller('products')
export class ProductsController {

  constructor(
    private readonly productsService: ProductsService
  ) {}

  /**
   * Crea un nuevo producto
   * 
   * @param createProductsDto Data del nuevo producto
   * @returns 
   */
  @Post()
  @Auth( Profile.MANAGEMENT )

  @ApiOperation({
    summary: 'Crear producto',
    description: 'Crea uno o varios productos con los datos enviados. (Requiere autenticación mediante token JWT y autorización con perfil "Management")',
  })
  @ApiResponse( { status: 201, description: 'Products have been created', type: Product } )
  @ApiBody( { type: [CreateProductDto] } )
  @ApiBearerAuth()

  create(
    @Body() createProductsDto: CreateProductDto[]
  ) {
    return this.productsService.create(createProductsDto);
  }

  /**
   * Devuelve una lista de todos los productos
   * 
   * @returns Product[]
   */
  @Get()
  @ApiOperation({
    summary: 'Lista de todos los productos',
    description: 'Devuelve una lista de todos los productos',
  })
  @ApiResponse( { status: 201, description: 'Get all products', type: [Product] } )
  findAll() {
    return this.productsService.findAll();
  }

  /**
   * Devuelve el producto cuyo ID ha sido enviado como parámetro
   * 
   * @param id ID del producto
   * @returns Product
   */
  @Get(':id')
  @ApiOperation({
    summary: 'Obtiene un producto por su ID',
    description: 'Obtiene un producto a partir del ID enviado',
  })
  @ApiResponse( { status: 201, description: 'Get one product', type: Product } )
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
  @ApiOperation({
    summary: 'Obtiene todos los productos que tengan un descuento mínimo',
    description: 'Obtiene todos los productos que tengan un descuento igual o superior al enviado',
  })
  @ApiResponse( { status: 201, description: 'Get product list with min discount', type: [Product] } )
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
  @ApiOperation({
    summary: 'Obtiene todos los productos que tengan un descuento máximo',
    description: 'Obtiene todos los productos que tengan un descuento igual o inferior al enviado',
  })
  @ApiResponse( { status: 201, description: 'Get product list with max discount', type: [Product] } )
  findByMaxDiscount(@Param('amount') amount: string) {
    return this.productsService.findByDiscount(+amount, true);
  }

  /**
   * Devuelve una lista de productos que coincidan con la búsqueda realizada, 
   * bien por parcialidad de nombre o por alguna de sus etiquetas
   * 
   * @param search Búsqueda realizada (String)
   * @returns Product[]
   */
  @Get('search/:search')
  @ApiOperation({
    summary: 'Obtiene una lista de aquellos productos que coincidan con la búsqueda (nombre o tag)',
    description: 'Obtiene una lista de aquellos productos que coincidan con la búsqueda tanto parcialmente en el nombre como por alguno de sus tags',
  })
  @ApiResponse( { status: 201, description: 'Get product list with products found', type: [Product] } )
  search(@Param('search') search: string) {
    return this.productsService.findBySearch(search);
  }

  /**
   * Obtiene una lista de productos sugeridos a partir de los tags de un producto cuyo ID sea enviado por parámetro
   * 
   * @param productID ID del producto del que se desea obtener otros productos sugeridos
   * @returns Product[]
   */
  @Get('suggestions/:productID')
  @ApiOperation({
    summary: 'Obtiene una lista de productos sugeridos',
    description: `Obtiene una lista de productos sugeridos a partir de un producto cuyo ID sea enviado por parámetro.
                  Esencialmente obtiene aquellos productos que coincidan con alguno de los tags de un producto sin devolver 
                  el propio producto seleccionado.`,
  })
  @ApiResponse( { status: 201, description: 'Get product list with any matching tag', type: [Product] } )
  suggestions(@Param('productID', ParseUUIDPipe) productID: string) {
    return this.productsService.suggestions(productID);
  }

  /**
   * Actualiza los datos de un producto. (Requiere autenticación mediante token JWT y autorización con perfil "Management")
   * 
   * @param id ID del producto
   * @param updateProductDto Data actualizada del producto
   * @returns Product
   */
  @Patch(':id')
  @Auth( Profile.MANAGEMENT )

  @ApiOperation({
    summary: 'Actualiza los datos de un producto',
    description: `Actualiza los datos de un producto. (Requiere autenticación mediante token JWT y autorización con perfil "Management")`,
  })
  @ApiResponse( { status: 201, description: 'Update data product', type: Product } )
  @ApiBody({ type: UpdateProductDto })
  @ApiBearerAuth()

  update(
    @Param('id', ParseUUIDPipe) id: string, 
    @Body() updateProductDto: UpdateProductDto
  ) {
    return this.productsService.update(id, updateProductDto);
  }

  /**
   * Elimina un producto. (Requiere autenticación mediante token JWT y autorización con perfil "Management")
   * 
   * @param id ID del producto a eliminar
   * @returns 
   */
  @Delete(':id')
  @Auth( Profile.MANAGEMENT )

  @ApiOperation({
    summary: 'Actualiza los datos de un producto',
    description: `Actualiza los datos de un producto. (Requiere autenticación mediante token JWT y autorización con perfil "Management")`,
  })
  @ApiResponse( { status: 201, description: 'Update data product', type: Product } )
  @ApiBearerAuth()

  remove(
    @Param('id', ParseUUIDPipe) id: string
  ) {
    return this.productsService.remove(id);
  }
}
