import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SubproductsService } from '../services/subproducts.service';
import { CreateSubProductDto } from '../dto/subproduct/create-subproduct.dto';
import { UpdateSubProductDto } from '../dto/subproduct/update-subproduct.dto';

@Controller('subproducts')
export class SubproductsController {
  constructor(private readonly subproductsService: SubproductsService) {}

  @Post()
  create(@Body() createSubproductDto: CreateSubProductDto) {
    return this.subproductsService.create(createSubproductDto);
  }

  @Get()
  findAll() {
    return this.subproductsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.subproductsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSubproductDto: UpdateSubProductDto) {
    return this.subproductsService.update(+id, updateSubproductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.subproductsService.remove(+id);
  }
}
