import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from '../dto/product/create-product.dto';
import { UpdateProductDto } from '../dto/product/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from '../entities/product.entity';
import { ArrayOverlap, Between, MoreThanOrEqual, Not, Repository } from 'typeorm';
import { HandleError } from 'src/lib/handle-error.class';

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>
    ) {}
  
    /**
     * Crea un lote de productos
     * 
     * @param createProductsDto Conjuto de productos a insertar en la base de datos (Se espera recibir siempre un array)
     * @returns Product[]
     */
    async create(createProductsDto: CreateProductDto[]) {
        // const newProducts = createProductsDto.map( e => normalizeCreateProduct(e) );

        try {
            const product = await this.productRepository.create(createProductsDto);
            await this.productRepository.save(product);

            return product;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve una lista con todos los productos
     * 
     * @returns Product[]
     */
    async findAll() {
        //Pendiente paginación
        try {
            const products = await this.productRepository.find();
            return products;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve una lista con todos los productos que tengan un discuento min o max al buscado
     * 
     * @param amount El total del descuento
     * @param discountMax Si la cifra del descuento es el tope máximo
     * @returns Product[]
     */
    async findByDiscount(amount: number, discountMax: boolean = false) {
        //Pendiente paginación
        try {
            const products = await this.productRepository.find(
                {
                    where: {
                        subProducts: {
                            discount: discountMax ? Between(1, amount) : MoreThanOrEqual(amount)
                        }
                    },
                    relations: {
                        subProducts: true
                    },
                    order: {
                        subProducts: {
                            discount: 'DESC'
                        }
                    }
                }
            );
            return products;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Busqueda de productos que coincidan en título, tag o contenido en la descripción
     * 
     * @param search String con la búsqueda realizada
     * @returns 
     */
    async findBySearch(search: string) {
        const searchTerm = search.trim().replaceAll("*","");
        try {
            const product = await this.productRepository
                                .createQueryBuilder('product')
                                .where( `product.title ILIKE :search`, { search: `%${searchTerm}%` } )
                                .orWhere(
                                    `
                                        EXISTS (
                                            SELECT 1
                                            FROM unnest(product.description) AS description
                                            WHERE description ILIKE :search
                                        )
                                    `
                                )
                                .orWhere(
                                    `
                                        EXISTS (
                                            SELECT 1
                                            FROM unnest(product.tags) AS tag
                                            WHERE tag ILIKE :search
                                        )
                                    `
                                )
                                .getMany()
            return product;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve un producto buscado por su ID
     * 
     * @param id ID del producto
     * @returns Product
     */
    async findOneById(id: string) {
        try {
            const product = await this.productRepository.findOne( 
                {
                    where: {
                        id
                    },
                    relations: {
                        subProducts: true
                    }
                }
            );
            return product;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve una lista de productos sugereridos a partir del array de tags de un producto concreto 
     * así como su ID para evitar sugerir el producto mismo del que se recibe el array de tags
     * 
     * @param productID ID del producto a partir del cual se quiere obtener sugerencias usando sus tags
     * @returns Product[]
     */
    async suggestions(productID: string) {
        try {
            const product = await this.productRepository.findOne(
                {
                    where: {
                        id: productID
                    }
                }
            );

            if (!product)
                return [];

            const products = await this.productRepository.find( 
                {
                    where: {
                        id: Not( productID ),
                        tags: ArrayOverlap( product.tags! )
                    },
                    take: 30,
                }
                
            );

            return products;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Actualización de un producto
     * 
     * @param id ID del producto a actualizar
     * @param updateProductDto Datos del producto
     * @returns Product
     */
    async update(id: string, updateProductDto: UpdateProductDto) {
        const { subProducts, ...rest } = updateProductDto;
        
        const productUpdated = await this.productRepository.preload(
            {
                ...rest,
                id: id
            }
        );

        if (!productUpdated) throw new NotFoundException(`Product with id '${id}' not found`);

        try {
            const result = await this.productRepository.save( productUpdated );

            return result;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Elimina un producto y todos los subproductos asociados
     * 
     * @param id ID del producto a eliminar
     * @returns Product
     */
    async remove(id: string) {
        const product = await this.productRepository.findOneBy( { id } );

        if (!product) 
            throw new NotFoundException(`Product with id ${id} not found`);

        try {
            await this.productRepository.delete( { id: id } );

            return product;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }
}
