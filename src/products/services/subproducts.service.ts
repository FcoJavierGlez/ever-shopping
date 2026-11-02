import { Injectable } from '@nestjs/common';
import { CreateSubProductDto } from '../dto/subproduct/create-subproduct.dto';
import { UpdateSubProductDto } from '../dto/subproduct/update-subproduct.dto';

@Injectable()
export class SubproductsService {
  create(createSubproductDto: CreateSubProductDto) {
    console.log(createSubproductDto);
    return 'This action adds a new subproduct';
  }

  createAll(createSubproductDto: CreateSubProductDto[]) {
    console.log(createSubproductDto);
    return 'This action adds a new subproduct';
  }

  findAll() {
    return `This action returns all subproducts`;
  }

  findOne(id: number) {
    return `This action returns a #${id} subproduct`;
  }

  update(id: number, updateSubproductDto: UpdateSubProductDto) {
    return `This action updates a #${id} subproduct`;
  }

  remove(id: number) {
    return `This action removes a #${id} subproduct`;
  }
}
