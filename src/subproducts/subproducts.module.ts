import { Module } from '@nestjs/common';
import { SubproductsService } from './subproducts.service';
import { SubproductsController } from './subproducts.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubProduct } from './entities/subproduct.entity';

@Module({
  controllers: [SubproductsController],
  providers: [SubproductsService],
  imports: [
    TypeOrmModule.forFeature(
      [
        SubProduct
      ]
    ),
  ],
  exports: [SubproductsService]
})
export class SubproductsModule {}
