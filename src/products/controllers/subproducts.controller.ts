import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { SubproductsService } from '../services/subproducts.service';
import { CreateSubProductDto } from '../dto/subproduct/create-subproduct.dto';
import { UpdateSubProductDto } from '../dto/subproduct/update-subproduct.dto';
import { Auth } from 'src/auth/decorators';
import { Profile } from 'src/auth/entities/user.entity';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SubProduct } from '../entities/subproduct.entity';

@Controller('subproducts')
export class SubproductsController {
    constructor(private readonly subproductsService: SubproductsService) {}

    /**
     * 
     * @param id ID del Producto (para enlazarlo con la tabla Products)
     * @param createSubproductDto 
     * @returns 
     */
    @Post(':productId')
    @Auth( Profile.MANAGEMENT )

    @ApiOperation({
        summary: 'Crear subproductos',
        description: 'Crea uno o varios subproductos asociados a un producto con los datos enviados. (Requiere autenticación mediante token JWT y autorización con perfil "Management")',
      })
    @ApiResponse( { status: 201, description: 'Subproducts have been created', type: SubProduct } )
    @ApiBody( { type: [CreateSubProductDto] } )
    @ApiBearerAuth()

    create(
        @Param('productId', ParseUUIDPipe) productId: string, 
        @Body() createSubproductDto: CreateSubProductDto[]
    ) {
        return this.subproductsService.create(productId, createSubproductDto);
    }

    @Get('all/:productId')
    @ApiOperation({
        summary: 'Obtiene todos los subproductos asociados a un producto',
        description: 'Obtiene todos los subproductos asociados a un producto',
    })
    @ApiResponse( { status: 201, description: 'Get subproducts from a product ID', type: [SubProduct] } )
    findAll(@Param('productId') productId: string) {
        return this.subproductsService.findAll(productId);
    }

    @Get(':id')
    @ApiOperation({
        summary: 'Obtiene un subproducto',
        description: 'Obtiene un subproducto a partir de su ID',
    })
    @ApiResponse( { status: 201, description: 'Get subproduct from its ID', type: [SubProduct] } )
    findOne(@Param('id') id: string) {
        return this.subproductsService.findOne(id);
    }

    @Patch(':id')
    @Auth( Profile.MANAGEMENT )
    
    @ApiOperation({
        summary: 'Actualiza subproducto',
        description: 'Actualiza un producto. (Requiere autenticación mediante token JWT y autorización con perfil "Management")',
      })
    @ApiResponse( { status: 201, description: 'Subproducts have been updated', type: SubProduct } )
    @ApiBody( { type: UpdateSubProductDto } )
    @ApiBearerAuth()

    update(
        @Param('id') id: string, 
        @Body() updateSubproductDto: UpdateSubProductDto
    ) {
        return this.subproductsService.update(id, updateSubproductDto);
    }

    @Delete(':id')
    @Auth( Profile.MANAGEMENT )
    
    @ApiOperation({
        summary: 'Elimina subproducto',
        description: 'Elimina un producto. (Requiere autenticación mediante token JWT y autorización con perfil "Management")',
      })
    @ApiResponse( { status: 201, description: 'Subproducts have been removed', type: SubProduct } )
    @ApiBearerAuth()

    remove(@Param('id') id: string) {
        return this.subproductsService.remove(id);
    }
}
