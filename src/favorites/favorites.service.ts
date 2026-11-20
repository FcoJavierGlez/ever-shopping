import { BadRequestException, Injectable } from '@nestjs/common';
import { User } from 'src/auth/entities/user.entity';
import { HandleError } from 'src/lib/handle-error.class';
import { InjectRepository } from '@nestjs/typeorm';
import { Favorite } from './entities/favorite.entity';
import { Repository } from 'typeorm';
import { SubproductsService } from 'src/products/services/subproducts.service';

@Injectable()
export class FavoritesService {

    constructor(
        @InjectRepository(Favorite)
        private readonly favoriteRepository: Repository<Favorite>,
        private readonly subProductService: SubproductsService
    ){}

    /**
     * Agrega o elimina un subproducto de la lista de favoritos del usuario propietario
     * 
     * @param subProductId ID del subproducto
     * @param user Usuario propietario
     * @returns Data con el ID del subproducto y un mensaje de agregado no eliminado
     */
    async toggle(subProductId: string, user: User) {
        try {
            const subProduct = await this.subProductService.findOne(subProductId);

            if (!subProduct) 
                throw new BadRequestException(`SubProduct with ID ${subProductId} not found`);

            const searchFavorite = await this.favoriteRepository.findOneBy(
                {
                    subProductId: subProduct.id,
                    userId: user.id
                }
            )

            if (!searchFavorite) {
                const createFavorite = await this.favoriteRepository.create( { subProduct, user } );
                await this.favoriteRepository.save( createFavorite );
                return { 
                    subProductId: subProduct.id,
                    message: "Added favorite"
                };
            }

            await this.favoriteRepository.delete(searchFavorite);

            return { 
                    subProductId: subProduct.id,
                    message: "Removed favorite"
                };

        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve los subproductos agregados como favoritos por el usuario propietario
     * 
     * @param user Usuario propietario
     * @returns Lista de subproductos favoritos del usuario
     */
    async findAllFavoritesByUser(user: User) {
        try {
            const favorites = await this.favoriteRepository.find(
                {
                    where: {
                        userId: user.id
                    },
                    relations: {
                        subProduct: {
                            product: true
                        }
                    }
                }
            );
            return favorites.map( favorite => ({
                    productId: favorite.subProduct.product?.id,
                    subProductId: favorite.subProduct.id,
                    title: favorite.subProduct.product?.title,
                    brand: favorite.subProduct.product?.brand,
                    model: favorite.subProduct.model,
                    color: favorite.subProduct.color,
                    price: favorite.subProduct.price,
                    discount: favorite.subProduct.discount,
                    images: favorite.subProduct.images,
                }) 
            );
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve los IDs de los subproductos pertenecientes a un prodcuto buscado por su ID 
     * que hayan sido añadidos como favoritos por el usuario propietario
     * 
     * (Mostrar sub productos favoritos en la vista del producto)
     * 
     * @param productId ID del producto buscado
     * @returns Lista de los IDs de aquellos subproductos pertenecientes al producto buscado y que hayan sido añadidos como favoritos por el usuario
     */
    async getSubproductIDsFavoritesFromProduct(productId: string, user: User) {
        try {
            const subProducts = await this.favoriteRepository.find(
                {
                    where: {
                        user: { id: user.id },
                        subProduct: {
                            product: { id: productId }
                        }
                    }
                }
            );
            return subProducts.map( e => e.subProductId );
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }
}
