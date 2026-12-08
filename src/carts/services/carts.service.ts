import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { User } from 'src/auth/entities/user.entity';
import { Cart } from '../entities/cart/cart.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { HandleError } from 'src/lib/handle-error.class';
import { ItemsCart } from '../entities/items-cart/items-cart.entity';
import { CreateCartDto } from '../dto/cart/create-cart.dto';
import { ItemsCartService } from './items-cart.service';
import { UpdateItemsCartDto } from '../dto/items-cart/update-items-cart.dto';

@Injectable()
export class CartsService {
    
    constructor(
        @InjectRepository(Cart)
        private readonly cartRepository: Repository<Cart>,
        private readonly dataSource: DataSource,
        private readonly itemsCartService: ItemsCartService
    ){}

    /**
     * Crea un carrito para el usuario
     * 
     * @param createCartDto Data Cart
     * @returns Cart
     */
    async createCart(createCartDto: CreateCartDto) {
        try {
            const newCart = this.cartRepository.create( createCartDto );

            await this.cartRepository.save(newCart);

            return newCart;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Busca el carrito del usuario propietario.
     * 
     * @param user Usuario propietario
     * @returns Cart
     */
    async findUserCart(user: User) {
        const cart = await this.cartRepository.findOne(
            {
                where: {
                    user: { id: user.id }
                },
                relations: {
                    items: {
                        subProduct: {
                            product: true
                        }
                    }
                },
                select: {
                    id: true,
                    items: {
                        id: true,
                        quantity: true,
                        subProduct: {
                            id: true,
                            price: true,
                            discount: true,
                            model: true,
                            color: true,
                            images: true,
                            stock: true,
                            product: {
                                id: true,
                                title: true,
                                modelType: true,
                                category: true
                            }
                        }
                    }
                }
            }
        );

        return cart;
    }

    /**
     * Agrega un subproducto a la cesta, en caso de que ya estuviera se aumenta el contador de cantidad en uno.
     * 
     * @param user Usuario propietario del carrito
     * @param subProductId Subproducto que se desea añadir al carrito
     * @returns 
     */
    async addItem(user: User, subProductId: string) {
        const cart = await this.getCart(user);

        return await this.dataSource.transaction(
            async (manager) => {
                if (!cart)
                    throw new NotFoundException('Cart not found');

                const existingItem = await manager.findOne(
                    ItemsCart, {
                        where: {
                            cart: { id: cart.id },
                            subProduct: { id: subProductId },
                        },
                    }
                );

                if (existingItem) {
                    existingItem.quantity += 1;

                    return manager.save(existingItem);
                }

                const newItem = manager.create(
                    ItemsCart, 
                    {
                        cart,
                        subProduct: { id: subProductId },
                        quantity: 1,
                    }
                );

                const result = await manager.save(newItem);

                return (
                    {
                        id: result.id,
                        quantity: 1,
                    }
                );
            }
        );
    }

    /**
     * Actualiza la cantidad de items de un mismo subproducto.
     * 
     * @param user Usuario propietario del carrito
     * @param updateItemsCartDto Data del item que se desea actualizar
     * @returns ItemCart actualizado
     */
    async updateItem(user: User, updateItemsCartDto: UpdateItemsCartDto) {
        try {
            const cart = await this.findUserCart(user);

            if (!cart)
                throw new BadRequestException(`Cart not found`);
            
            return await this.itemsCartService.updateItemFromCart( cart.id, updateItemsCartDto );
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Elimina un item (subproducto) del carrito del usuario propietario.
     * 
     * @param user Usuario propietario
     * @param idItemCart ID del item que se desea eliminar
     * @returns ItemCart eliminado
     */
    async removeItem(user: User, idItemCart: string) {
        try {
            const cart = await this.findUserCart(user);

            if (!cart)
                throw new BadRequestException(`Cart not found`);
            
            return await this.itemsCartService.removeOneItemFromCart( cart.id, idItemCart );
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Vacía el carrito del usuario propietario
     * 
     * @param user Usuario propietario
     */
    async clearCart(user: User) {
        try {
            const cart = await this.findUserCart(user);

            if (!cart)
                throw new BadRequestException(`Cart not found`);
            
            return await this.itemsCartService.removeAllFromCart( cart.id );
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Obtiene un carrito perteneciente al usuario propietario y en caso de que no sea encontrado se creará.
     * 
     * @param user Usuario propietario del carrito
     * @returns Cart
     */
    private async getCart(user: User) {
        try {
            const cart = await this.findUserCart(user);


            if (cart) 
                return cart;

            const newCart = await this.createCart( { user, items: [] } as CreateCartDto);

            return newCart;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }
}

