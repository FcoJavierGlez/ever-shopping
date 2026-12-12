import { Module } from '@nestjs/common';
import { OrdersService } from './services/orders.service';
import { OrdersController } from './controllers/orders.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { AuthModule } from 'src/auth/auth.module';
import { OrderItemsService } from './services/order-items.service';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrderItemsService],
  imports: [
        TypeOrmModule.forFeature(
          [
            Order,
            OrderItem
          ]
        ),
        AuthModule
      ],
      exports: [
        OrdersService,
      ]
})
export class OrdersModule {}
