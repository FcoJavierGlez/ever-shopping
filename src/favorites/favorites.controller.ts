import { Controller, Get, Post, Param, ParseUUIDPipe } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { Auth, GetUser } from 'src/auth/decorators';
import { Profile, User } from 'src/auth/entities/user.entity';

@Controller('favorites')
export class FavoritesController {

    constructor(
        private readonly favoritesService: FavoritesService
    ) {}

    @Post(':id')
    @Auth( Profile.USER )
    toggle(
        @Param('id', ParseUUIDPipe) id: string,
        @GetUser() user: User
    ) {
        return this.favoritesService.toggle(id, user);
    }
    
    @Get()
    @Auth( Profile.USER )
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
