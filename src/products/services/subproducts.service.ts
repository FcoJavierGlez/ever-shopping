import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSubProductDto } from '../dto/subproduct/create-subproduct.dto';
import { UpdateSubProductDto } from '../dto/subproduct/update-subproduct.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { SubProduct } from '../entities/subproduct.entity';
import { Repository } from 'typeorm';
import { HandleError } from 'src/lib/handle-error.class';

export const normalizeSubProduct = (subProduct: CreateSubProductDto) => {
    return (
        {
            ...subProduct,
            model: subProduct.model == "" ? "standard" : subProduct.model,
            color: subProduct.color == "" ? "standard" : subProduct.color,
            createdBy: new Date(),
            updatedBy: new Date(),
        }
    )
}

export const normalizeAllSubProducts = (subProducts: CreateSubProductDto[]) => {
    return subProducts.map( subProd => normalizeSubProduct(subProd) );
}

@Injectable()
export class SubproductsService {

    constructor(
        @InjectRepository(SubProduct)
        private readonly subPorductRepository: Repository<SubProduct>
    ) {}

    /**
     * Creación de un lote de subproductos que pertenecen a un producto
     * 
     * @param productId ID del producto que contiene todos las variantes de subproductos (Se espera recibir siempre un array)
     * @param createSubproductDto Array del lote de subproductos a insertar
     * @returns Product[]
     */
    async create(productId: string, createSubproductDto: CreateSubProductDto[]) {
        try {
            const subProducts = await this.subPorductRepository.create(
                createSubproductDto.map(subProduct => ({
                    ...subProduct,
                    product: {
                        id: productId
                    }
                }))
            );
            await this.subPorductRepository.save( subProducts );
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
        return 'This action adds a new subproduct';
    }

    /**
     * Devuelve una lista de todos los subproductos de un producto
     * 
     * @param productId ID del producto que contiene todos las variantes de subproductos
     * @returns SubProduct[]
     */
    async findAll(productId: string) {
        try {
            const subProducts = await this.subPorductRepository.findBy( 
                {
                    product: {
                        id: productId
                    } 
                } 
            );
            return subProducts;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * De vuelve el subproducto buscado por su ID
     * 
     * @param id El ID del subproducto
     * @returns SubProduct
     */
    async findOne(id: string) {
        try {
            const subProducts = await this.subPorductRepository.findOneBy( { id } );
            return subProducts;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Actualiza un subproducto
     * 
     * @param id ID del subproducto
     * @param updateSubproductDto Los datos enviados para actualizar
     * @returns SubProduct
     */
    async update(id: string, updateSubproductDto: UpdateSubProductDto) {
        // const { subProducts, ...rest } = updateSubproductDto;
                
        const productUpdated = await this.subPorductRepository.preload(
            {
                ...updateSubproductDto,
                id: id
            }
        );

        if (!productUpdated) 
            throw new NotFoundException(`Product with id '${id}' not found`);

        try {
            const result = await this.subPorductRepository.save( productUpdated );

            return result;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Elimina un subproducto seleccionado por su ID
     * 
     * @param id ID del subproducto
     * @returns SubProduct
     */
    async remove(id: string) {
        const product = await this.subPorductRepository.findOneBy( { id } );

        if (!product) 
            throw new NotFoundException(`Product with id ${id} not found`);

        try {
            await this.subPorductRepository.delete( { id: id } );

            return product;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }
}
