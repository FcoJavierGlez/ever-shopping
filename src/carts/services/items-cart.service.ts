import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateItemsCartDto } from '../dto/items-cart/update-items-cart.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ItemsCart } from '../entities/items-cart/items-cart.entity';
import { Repository } from 'typeorm';
import { HandleError } from 'src/lib/handle-error.class';

@Injectable()
export class ItemsCartService {

    constructor(
        @InjectRepository(ItemsCart)
        private readonly itemsCartRepository: Repository<ItemsCart>
    ){}

    /**
     * Actualiza la cantidad de un item del carrito
     * 
     * @param cartID ID del carrito
     * @param updateItemsCartDto Data actualizada del item
     * @returns Data actualizada del item
     */
    async updateItemFromCart(cartID: string, updateItemsCartDto: UpdateItemsCartDto) {
        const { id, quantity } = updateItemsCartDto;
        try {
            const item = await this.itemsCartRepository.findOne(
                {
                    where: {
                        id,
                        cart: { id: cartID }
                    }
                }
            );

            if (!item)
                throw new NotFoundException(`Product with id '${id}' not found`);

            const itemUpdated = await this.itemsCartRepository.preload(
                {
                    id,
                    quantity
                }
            );

            if (!itemUpdated)
                throw new NotFoundException(`Product with id '${id}' not found`);

            const result = await this.itemsCartRepository.save( itemUpdated );

            return result;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Elimina un item del carrito
     * 
     * @param cartID ID del carrito
     * @param idItemCart ID del item que se desea eliminar
     * @returns Data del item eliminado
     */
    async removeOneItemFromCart(cartID: string, idItemCart: string) {
        try {
            return await this.itemsCartRepository.delete(
                {
                    cart: { id: cartID },
                    id: idItemCart
                }
            );
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Vacía el carrito de todos los items que posea
     * 
     * @param cartID ID del carrito
     * @returns 
     */
    async removeAllFromCart(cartID: string) {
        try {
            return await this.itemsCartRepository.delete(
                {
                    cart: { id: cartID }
                }
            );
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }
    
}
