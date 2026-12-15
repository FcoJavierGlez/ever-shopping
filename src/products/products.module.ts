import { Module } from '@nestjs/common';
import { ProductsService } from './services/products.service';
import { ProductsController } from './controllers/products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { SubProduct } from 'src/products/entities/subproduct.entity';
import { SubproductsController } from './controllers/subproducts.controller';
import { SubproductsService } from './services/subproducts.service';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [ProductsController,SubproductsController],
  providers: [ProductsService,SubproductsService],
  imports: [
    TypeOrmModule.forFeature(
      [
        Product,
        SubProduct
      ]
    ),
    AuthModule
  ],
  exports: [
    ProductsService,
    SubproductsService
  ]
})
export class ProductsModule {}
