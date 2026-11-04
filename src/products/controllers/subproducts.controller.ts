import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { SubproductsService } from '../services/subproducts.service';
import { CreateSubProductDto } from '../dto/subproduct/create-subproduct.dto';
import { UpdateSubProductDto } from '../dto/subproduct/update-subproduct.dto';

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
    create(
        @Param('productId', ParseUUIDPipe) productId: string, 
        @Body() createSubproductDto: CreateSubProductDto[]
    ) {
        return this.subproductsService.create(productId, createSubproductDto);
    }

    @Get('all/:productId')
    findAll(@Param('productId') productId: string) {
        return this.subproductsService.findAll(productId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.subproductsService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateSubproductDto: UpdateSubProductDto) {
        return this.subproductsService.update(id, updateSubproductDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.subproductsService.remove(id);
    }
}
