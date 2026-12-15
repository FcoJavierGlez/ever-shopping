import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from '../dto/orders/create-order.dto';
import { UpdateOrderDto } from '../dto/orders/update-order.dto';
import { User } from '../../auth/entities/user.entity';
import { Cart } from 'src/carts/entities/cart/cart.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Order, OrderStatus } from '../entities/order.entity';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { OrderItem } from '../entities/order-item.entity';
import { SubProduct } from 'src/products/entities/subproduct.entity';
import { ItemsCart } from 'src/carts/entities/items-cart/items-cart.entity';
import { HandleError } from 'src/lib/handle-error.class';

@Injectable()
export class OrdersService {
    // createOrder(user: User, createOrderDto: CreateOrderDto) {
    //     try {
        
    //     } catch (error) {
        
    //     }
    // }

    constructor(
        @InjectRepository(Order)
        private readonly orderRepository: Repository<Order>,
        private readonly dataSource: DataSource
    ){}

    private calculateFinalPrice(price: number, discount: number): number {
        return price - price * (discount / 100);
    }

    private async getCart(manager: EntityManager, user: User) {
        const cart = await manager.findOne(
            Cart, 
            {
                where: {
                    user: { id: user.id },
                },
                relations: {
                    items: {
                        subProduct: {
                            product: true,
                        },
                    },
                },
            }
        );

        return cart;
    }

    private async getSubProduct(manager: EntityManager, subProductID: string | undefined) {
        if (!subProductID) 
            throw new NotFoundException('Subproducto no encontrado');

        const subProduct = await manager.findOne(
            SubProduct, 
            {
                where: {
                    id: subProductID
                },
                relations: {
                    product: true,
                },
            }
        );

        return subProduct;
    }

    private async getCheckStock(manager: EntityManager, subProductID: string, quantity: number) {
        const checkStock = await manager
                    .createQueryBuilder()
                    .update(SubProduct)
                    .set(
                        {
                            stock: () => 'stock - :quantity',
                        }
                    )
                    .where(
                        'id = :id', 
                        {
                            id: subProductID,
                        }
                    )
                    .andWhere('stock >= :quantity')
                    .setParameters(
                        {
                            quantity: quantity,
                        }
                    )
                    .execute();
        
        return checkStock;
    }

    private async getOrderItems(items: ItemsCart[], manager: EntityManager, savedOrder: Order) {
        const orderItems: OrderItem[] = [];

        for (const item of items!) {
            // Recuperamos los datos actuales del subproducto
            const subProduct = await this.getSubProduct(manager, item.subProduct?.id);

            if (!subProduct) 
                throw new NotFoundException('Subproducto no encontrado');

            // Descontar el stock de forma segura
            const resultCheckStock = await this.getCheckStock(manager, item.subProduct!.id, item.quantity)

            if (resultCheckStock.affected !== 1) 
                throw new ConflictException(`No hay stock suficiente para ${subProduct.product!.title}`);

            // Construir el artículo del pedido
            const orderItem = manager.create(OrderItem, {
                order: savedOrder,
                subProduct: { id: subProduct.id },
                quantity: item.quantity,
                price: subProduct.price,
                discount: subProduct.discount,
                finalPrice: this.calculateFinalPrice(
                    Number(subProduct.price!),
                    Number(subProduct.discount!),
                ),
                productName: subProduct.product!.title,
            });

            orderItems.push(orderItem);
        }

        return [...orderItems];
    }

    /**
     * Crea un pedido a partir del carrito del usuario propietario
     * 
     * @param user  Usuario propietario
     * @param orderData Datos del pedido
     * @returns Pedido realizado
     */
    async createOrder(user: User, orderData: CreateOrderDto) {
        const { country, province, city, address_1, address_2, postalCode, phone } = orderData;

        return this.dataSource.transaction(async manager => {
            // 1. Obtener el carrito con sus productos
            const cart = await this.getCart(manager, user);

            if (!cart || cart.items?.length === 0)
                throw new BadRequestException('El carrito está vacío');

            // 2. Crear el pedido
            const order = manager.create(
                Order, 
                {
                    user,
                    status: OrderStatus.PENDING,
                    country,
                    province,
                    city,
                    address_1,
                    address_2,
                    postalCode,
                    phone,
                }
            );

            const savedOrder = await manager.save(order);

            // 3. Preparar los artículos del pedido
            const orderItems = await this.getOrderItems( cart.items!, manager, savedOrder );

            // 4. Guardar todos los artículos
            await manager.save(OrderItem, orderItems);

            // 5. Vaciar el carrito
            await manager.remove(ItemsCart, cart.items!);

            // 6. Devolver el pedido
            return savedOrder;
        });
    }

    /**
     * Devuelve la lista de todos los pedidos del usuario propietario
     * 
     * @param user Usuario propietario
     * @returns Order[]
     */
    async findAll(user: User) {
        try {
            const orders = await this.orderRepository.find(
                {
                    where: {
                        user: { id: user.id },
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
                            price: true,
                            discount: true,
                            finalPrice: true,
                            subProduct: {
                                id: true,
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
                        },
                    }
                }
            );

            if (!orders)
                return [];

            return orders;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve información de un pedido del usuario propietario
     * 
     * @param user Usuario propietario
     * @param orderID ID del pedido
     * @returns Order
     */
    async findOne(user: User, orderID: string) {
        try {
            const order = await this.orderRepository.findOne(
                {
                    where: {
                        user: { id: user.id },
                        id: orderID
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
                            price: true,
                            discount: true,
                            finalPrice: true,
                            subProduct: {
                                id: true,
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
                        },
                    }
                }
            );

            if (!order)
                throw new NotFoundException(`Order with ID ${orderID} not found`);

            return order;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Comprueba si el usuario ha comprado el producto cuyo ID es pasado por parámetro
     * 
     * @param user User que debería haber realizado la compra
     * @param productID ID del producto
     * @returns 
     */
    async checkProductBoughtByUser(user: User, productID: string) {
        try {
            const check = await this.orderRepository.findOne(
                {
                    where: {
                        user: { id: user.id },
                        items: {
                            subProduct: {
                                product: { id: productID }
                            }
                        }
                    }
                }
            );

            return check;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    // update(id: number, updateOrderDto: UpdateOrderDto) {
    //     return `This action updates a #${id} order`;
    // }
}
