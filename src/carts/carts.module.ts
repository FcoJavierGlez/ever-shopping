import { Module } from '@nestjs/common';
import { CartsService } from './services/carts.service';
import { CartsController } from './controllers/carts.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cart } from './entities/cart/cart.entity';
import { ItemsCart } from './entities/items-cart/items-cart.entity';
import { AuthModule } from 'src/auth/auth.module';
import { ItemsCartService } from './services/items-cart.service';

@Module({
  controllers: [CartsController],
  providers: [CartsService, ItemsCartService],
  imports: [
      TypeOrmModule.forFeature(
        [
          Cart,
          ItemsCart
        ]
      ),
      AuthModule
    ],
    exports: [
      CartsService,
    ]
})
export class CartsModule {}
