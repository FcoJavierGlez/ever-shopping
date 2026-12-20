import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { OrdersService } from '../services/orders.service';
import { CreateOrderDto } from '../dto/orders/create-order.dto';
import { Auth, GetUser } from 'src/auth/decorators';
import { Profile, User } from 'src/auth/entities/user.entity';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Order } from '../entities/order.entity';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  /**
   * Realiza el pedido
   * (Requiere autenticación mediante token JWT y autorización con perfil "User")
   * 
   * @param createOrderDto Datos del pedido
   * @returns Order
   */
  @Post()
  @Auth( Profile.USER )

  @ApiOperation({
      summary: 'Realiza el pedido',
      description: `Realiza el pedido. (Requiere autenticación mediante token JWT y autorización con perfil "User")`,
  })
  @ApiResponse( { status: 201, description: 'Place the order', type: Order } )
  @ApiBody( { type: CreateOrderDto } )
  @ApiBearerAuth()
  
  create(
    @GetUser() user: User,
    @Body() createOrderDto: CreateOrderDto
  ) {
    return this.ordersService.createOrder(user, createOrderDto);
  }

  /**
   * Obtiene la lista de todos los pedidos realizados por el usuario propietario
   * (Requiere autenticación mediante token JWT y autorización con perfil "User")
   * 
   * @returns Order[]
   */
  @Get()
  @Auth( Profile.USER )

  @ApiOperation({
      summary: 'Obtiene la lista de pedidos del usuario',
      description: `Obtiene la lista de pedidos del usuario. (Requiere autenticación mediante token JWT y autorización con perfil "User")`,
  })
  @ApiResponse( { status: 201, description: 'Get order list', type: [Order] } )
  @ApiBearerAuth()

  findAll(
    @GetUser() user: User
  ) {
    return this.ordersService.findAll(user);
  }

  /**
   * Obtiene un pedido del usuario propietario
   * (Requiere autenticación mediante token JWT y autorización con perfil "User")
   * 
   * @param id ID del pedido
   * @returns Order
   */
  @Get(':id')
  @Auth( Profile.USER )

  @ApiOperation({
      summary: 'Obtiene un pedido del usuario',
      description: `Obtiene un pedido del usuario. (Requiere autenticación mediante token JWT y autorización con perfil "User")`,
  })
  @ApiResponse( { status: 201, description: 'Get an order', type: Order } )
  @ApiBearerAuth()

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
