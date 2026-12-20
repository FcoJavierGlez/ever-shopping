import { IsString } from 'class-validator';
import { Controller, Get, Post, Param, ParseUUIDPipe } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { Auth, GetUser } from 'src/auth/decorators';
import { Profile, User } from 'src/auth/entities/user.entity';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Favorite } from './entities/favorite.entity';
import { CreateFavoriteDto } from './dto/create-favorite.dto';

@Controller('favorites')
export class FavoritesController {

    constructor(
        private readonly favoritesService: FavoritesService
    ) {}

    @Post(':id')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Agrega o elimina un producto de la lista de favoritos',
        description: 'Agrega o elimina un producto de la lista de favoritos. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Toggle product from the favorite list', type: Favorite } )
    @ApiBearerAuth()
    
    toggle(
        @Param('id', ParseUUIDPipe) id: string,
        @GetUser() user: User
    ) {
        return this.favoritesService.toggle(id, user);
    }
    
    @Get()
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Obtiene la lista de favoritos',
        description: 'Obtiene la lista de favoritos. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Get favorite list', type: [Favorite] } )
    @ApiBearerAuth()

    findAll(
        @GetUser() user: User
    ) {
        return this.favoritesService.findAllFavoritesByUser(user);
    }


    /**
     * Devuelve los IDs de los subproductos que pertenecen al producto pasado por ID 
     * y que hayan sido añadidos a favoritos por el usuario
     * 
     * (Mostrar sub productos favoritos en la vista del producto)
     * 
     * @param productId ID del producto buscado
     * @param user  
     * @returns Lista de los IDs de aquellos subproductos pertenecientes al producto buscado y que hayan sido añadidos como favoritos por el usuario 
     */
    @Get('product/:productId')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Devuelve los IDs de los subproductos que pertenecen a un producto y que hayan sido añadidos a favoritos',
        description: 'Devuelve los IDs de los subproductos que pertenecen a un producto y que hayan sido añadidos a favoritos. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( 
        { 
            status: 201, 
            description: 'Get subproducts ID from product that were added to favorite list', 
            type: 'string',
            isArray: true,
            example: [
                'cee8a557-ee12-438c-b503-c00b078bc44f',
                'f0fc6265-030f-4d6c-9384-36fb0fbc67fb',
                'e2786268-166f-4047-88de-146e34379230'
            ]
        })
    @ApiBearerAuth()

    findOne(
        @Param('productId', ParseUUIDPipe) productId: string,
        @GetUser() user: User
    ) {
        console.log(user);
        if (!user) 
            return;
        return this.favoritesService.getSubproductIDsFavoritesFromProduct(productId, user);
    }
}
