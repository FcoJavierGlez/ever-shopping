import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CartsService } from '../services/carts.service';
import { Auth, GetUser } from 'src/auth/decorators';
import { Profile, User } from 'src/auth/entities/user.entity';
import { UpdateItemsCartDto } from '../dto/items-cart/update-items-cart.dto';

@Controller('carts')
export class CartsController {
  constructor(private readonly cartsService: CartsService) {}

  @Get()
  @Auth( Profile.USER )
  findOne(
    @GetUser() user: User
  ) {
    return this.cartsService.findUserCart(user);
  }

  @Post('item/:subProductID')
  @Auth( Profile.USER )
  addItem(
    @GetUser() user: User,
    @Param('subProductID') subProductID: string
  ) {
    return this.cartsService.addItem(user, subProductID);
  }

  @Patch('item')
  @Auth( Profile.USER )
  updateItem(
    @GetUser() user: User,
    @Body() updateItemsCartDto: UpdateItemsCartDto
  ) {
    return this.cartsService.updateItem(user, updateItemsCartDto);
  }

  @Delete('item/:idItemCart')
  @Auth( Profile.USER )
  removeItem(
    @GetUser() user: User,
    @Param('idItemCart') subProductID: string
  ) {
    return this.cartsService.removeItem(user, subProductID);
  }

  @Delete('/items')
  @Auth( Profile.USER )
  clearCart(
    @GetUser() user: User,
  ) {
    return this.cartsService.clearCart(user);
  }

  

}
