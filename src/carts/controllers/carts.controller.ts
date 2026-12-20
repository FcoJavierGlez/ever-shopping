import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CartsService } from '../services/carts.service';
import { Auth, GetUser } from 'src/auth/decorators';
import { Profile, User } from 'src/auth/entities/user.entity';
import { UpdateItemsCartDto } from '../dto/items-cart/update-items-cart.dto';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Cart } from '../entities/cart/cart.entity';

function getPropertiesSchema() {
    return {
        id: {
            type: 'string',
            example: 'a10518de-38c2-40e8-a8bc-77befdb72ffa'
        },
        quantity: {
            type: 'number',
            example: 1
        }
    }
}

@Controller('carts')
export class CartsController {
    constructor(private readonly cartsService: CartsService) {}

    /**
     * Obtiene el carrito del usuario propietario.
     * (Requiere autenticación mediante token JWT y autorización con perfil "User")
     * 
     * @returns Cart
     */
    @Get()
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Obtiene el carrito del usuario',
        description: 'Obtiene el carrito del usuario. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Get the user cart', type: Cart } )
    @ApiBearerAuth()

    findOne(
        @GetUser() user: User
    ) {
        return this.cartsService.findUserCart(user);
    }

    /**
     * Agrega un item al carrito. En caso de que ya estuviera agregado incrementa en uno la cantidad del mismo.
     * (Requiere autenticación mediante token JWT y autorización con perfil "User")
     * 
     * @param subProductID ID del item
     * @returns 
     */
    @Post('item/:subProductID')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Agrega un subproducto al carrito',
        description: 'Agrega un subproducto al carrito. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( 
        { 
            status: 201, 
            description: 'Add an item inside the cart', 
            schema: {
                type: 'object',
                properties: getPropertiesSchema()
            }
        } 
    )
    @ApiBearerAuth()

    addItem(
        @GetUser() user: User,
        @Param('subProductID') subProductID: string
    ) {
        return this.cartsService.addItem(user, subProductID);
    }

    /**
     * Actualiza la cantidad de items de un mismo artículo hay en el carrito.
     * (Requiere autenticación mediante token JWT y autorización con perfil "User")
     * 
     * @param updateItemsCartDto Data del item
     * @returns 
     */
    @Patch('item')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Actualiza un subproducto al carrito',
        description: 'Actualiza un subproducto al carrito. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( 
        { 
            status: 201, 
            description: 'Update an item in the cart', 
            schema: {
                type: 'object',
                properties: getPropertiesSchema()
            }
        } 
    )
    @ApiBearerAuth()

    updateItem(
        @GetUser() user: User,
        @Body() updateItemsCartDto: UpdateItemsCartDto
    ) {
        return this.cartsService.updateItem(user, updateItemsCartDto);
    }

    /**
     * Elimina un artículo del carrito. (Requiere autenticación mediante token JWT y autorización con perfil "User")
     * 
     * @param subProductID ID del item a eliminar
     * @returns 
     */
    @Delete('item/:idItemCart')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Elimina un subproducto del carrito',
        description: 'Elimina un subproducto del carrito. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( 
        { 
            status: 201, 
            description: 'Delete an item in the cart', 
            schema: {
                type: 'object',
                properties: {
                    raw: {
                        example: []
                    },
                    affected: {
                        example: 1
                    }
                }
            }
        } 
    )
    @ApiBearerAuth()

    removeItem(
        @GetUser() user: User,
        @Param('idItemCart') subProductID: string
    ) {
        return this.cartsService.removeItem(user, subProductID);
    }

    /**
     * Vacía el carrito del usuario propietario. 
     * (Requiere autenticación mediante token JWT y autorización con perfil "User")
     * 
     * @returns 
     */
    @Delete('/items')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Vacía el carrito',
        description: 'Vacía el carrito. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( 
        { 
            status: 201, 
            description: 'Clear the cart', 
            schema: {
                type: 'object',
                properties: {
                    raw: {
                        example: []
                    },
                    affected: {
                        example: 1
                    }
                }
            }
        } 
    )
    @ApiBearerAuth()

    clearCart(
        @GetUser() user: User,
    ) {
        return this.cartsService.clearCart(user);
    }

}
  