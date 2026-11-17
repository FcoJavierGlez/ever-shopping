import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAddressDto } from '../dto/address/create-address.dto';
import { UpdateAddressDto } from '../dto/address/update-address.dto';
import { User } from '../entities/user.entity';
import { HandleError } from 'src/lib/handle-error.class';
import { DataSource, Repository } from 'typeorm';
import { Address } from '../entities/address.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AddressesService {

    constructor(
        @InjectRepository(Address)
        private readonly addressRepository: Repository<Address>,
        private readonly dataSource: DataSource
    ){}

    /**
     * Registra una dirección para el usuario autenticado
     * 
     * @param createAddressDto Data de la dirección
     * @param user Usuario autenticado
     * @returns Data de la dirección
     */
    async create(createAddressDto: CreateAddressDto, user: User) {
        try {
            const address = await this.dataSource.transaction(
                async (manager) => {
                    if (createAddressDto.isDefault) {
                        await manager.update(
                            Address,
                            { user, isDefault: true },
                            { isDefault: false }
                        );
                    }

                    const createdAddress = manager.create(
                        Address, 
                        {
                            ...createAddressDto,
                            user
                        }
                    );

                    return await manager.save(Address, createdAddress);
                }
            );
            return address;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve la lista de direcciones de un usuario autenticado
     * 
     * @param user Usuario autenticado
     * @returns Lista de direcciones
     */
    async findAll(user: User) {
        try {
            const addresses = await this.addressRepository.findBy(
                {
                    user: { id: user.id }
                }
            );
            return addresses;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve la dirección buscada por el usuario propietario
     * 
     * @param id ID de la dirección buscada
     * @param user Usuario autenticado (propietario)
     * @returns Data de la dirección
     */
    async findOne(id: string, user: User) {
        try {
            const address = await this.addressRepository.findOneBy(
                {
                    id,
                    user: { id: user.id }
                }
            )

            if (!address)
                throw new BadRequestException('Address not found');

            return address;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Actualiza una dirección por un usuario propietario
     * 
     * @param id ID de la dirección que se desa actualizar
     * @param updateAddressDto Data actualizada de la dirección
     * @param user Usuario autorizado
     * @returns Dirección con la data actualizada
     */
    async update(id: string, updateAddressDto: UpdateAddressDto, user: User) {
        try {
            const address = await this.dataSource.transaction(
                async (manager) => {
                    if (updateAddressDto.isDefault === true) {
                        await manager.update(
                            Address,
                            {
                                user: { id: user.id },
                                isDefault: true
                            },
                            {
                                isDefault: false
                            }
                        );
                    }

                    await manager.update(
                        Address,
                        {
                            id,
                            user: { id: user.id }
                        },
                        {
                            ...updateAddressDto,
                            updatedAt: new Date()
                        }
                    );

                    return await manager.findOneBy(
                        Address,
                        {
                            id,
                            user: { id: user.id }
                        }
                    );
                }
            );
            return address;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Elimina una dirección por el usuario propietario
     * 
     * @param id ID de la dirección que se desea eliminar
     * @param user Usuario autorizado
     * @returns Data de la dirección eliminada
     */
    async remove(id: string, user: User) {
        const address = await this.addressRepository.findOneBy( { id, user: { id: user.id } } );
        
        if (!address) 
            throw new NotFoundException(`Address with id ${id} not found`);

        try {
            await this.addressRepository.delete( { id: id } );

            return address;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }
}
