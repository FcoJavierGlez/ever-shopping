import { Injectable } from '@nestjs/common';
import { SubproductsService } from 'src/products/services/subproducts.service';
import { CreateProductDto } from '../dto/product/create-product.dto';
import { CreateSubProductDto } from '../dto/subproduct/create-subproduct.dto';
import { UpdateProductDto } from '../dto/product/update-product.dto';

const normalize = (name: string): string => {
  return name.toLowerCase().trim().replaceAll("_", " ");
}

const setTags = (tags: string[]): string [] => {
  const newTags = new Set(tags);
  return [...newTags];
}

@Injectable()
export class ProductsService {

  constructor(
    private readonly subProduct: SubproductsService
  ) {}
  
  create(createProductDto: CreateProductDto) {
    const { subProducts: subProductos, ...producto } = createProductDto;
    const newProduct = {
      ...producto,
      name: normalize(producto.name),
      tags: setTags([
        normalize(producto.name),
        ...(producto?.tags?.map( t => t.toLowerCase() ) ?? []),
        normalize(producto.brand),
      ])
    }
    console.log(newProduct);
    //Añadir ID producto a los subproductos
    this.subProduct.createAll(subProductos as CreateSubProductDto[]);
    return 'This action adds a new product';
  }

  findAll() {
    return `This action returns all products`;
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
