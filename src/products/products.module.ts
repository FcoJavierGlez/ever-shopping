import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { SubProduct } from 'src/subproducts/entities/subproduct.entity';
import { SubproductsModule } from 'src/subproducts/subproducts.module';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
  imports: [
    TypeOrmModule.forFeature(
      [
        Product,
        SubProduct
      ]
    ),
    SubproductsModule
  ]
})
export class ProductsModule {}
