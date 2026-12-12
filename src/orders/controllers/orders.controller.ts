import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { OrdersService } from '../services/orders.service';
import { CreateOrderDto } from '../dto/orders/create-order.dto';
import { Auth, GetUser } from 'src/auth/decorators';
import { Profile, User } from 'src/auth/entities/user.entity';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @Auth( Profile.USER )
  create(
    @GetUser() user: User,
    @Body() createOrderDto: CreateOrderDto
  ) {
    return this.ordersService.createOrder(user, createOrderDto);
  }

  @Get()
  @Auth( Profile.USER )
  findAll(
    @GetUser() user: User
  ) {
    return this.ordersService.findAll(user);
  }

  @Get(':id')
  @Auth( Profile.USER )
  findOne(
    @GetUser() user: User,
    @Param('id') id: string
  ) {
    return this.ordersService.findOne(user, id);
  }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateOrderDto: UpdateOrderDto) {
  //   return this.ordersService.update(+id, updateOrderDto);
  // }
}
