import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { CreateCardDto } from '../dto/card/create-card.dto';
import { UpdateCardDto } from '../dto/card/update-card.dto';

import { Card } from '../entities/card.entity';
import { User } from '../entities/user.entity';

import { Encrypter } from 'src/lib/encripter.class';
import { HandleError } from 'src/lib/handle-error.class';

@Injectable()
export class CardsService {

    constructor(
        @InjectRepository(Card)
        private readonly cardRepository: Repository<Card>,
        private readonly dataSource: DataSource
    ){}

    private getNormalizeDate = (date: Date) => `${(date.getMonth() + 1) < 10 ? "0" : ""}${date.getMonth() + 1}/${date.getFullYear()}`;

    private formatCard = (user: User, card: Card) => {
        return (
            {
                id: card.id,
                user: user.name,
                name: card.name,
                number: Encrypter.decrypt(card.number)
                        .slice(-3)
                        .padStart( Encrypter.decrypt(card.number).length - 3, "*" ),
                expire: this.getNormalizeDate( new Date(card.expire) )
            }
        )
    }
  
    /**
     * Registra una tarjeta para el usuario autenticado
     * 
     * @param createCardDto Data de la tarjeta
     * @param user Usuario autenticado
     * @returns Data de la tarjeta
     */
    async create(createCardDto: CreateCardDto, user: User) {
        const { expire, ...rest } = createCardDto;
        const [ month, year ] = expire.toString().split("/");
        const dateExpire = new Date(`${year}/${month}`);

        try {
            const card = await this.dataSource.transaction(
                async (manager) => {
                    if (createCardDto.isDefault) {
                        await manager.update(
                            Card,
                            { user, isDefault: true },
                            { isDefault: false }
                        );
                    }

                    const createdCard = manager.create(
                        Card, 
                        {
                            ...rest,
                            hash: Encrypter.generateHash(rest.number),
                            number: Encrypter.encrypt(rest.number),
                            cvc: Encrypter.encrypt(rest.cvc),
                            expire: dateExpire,
                            user
                        }
                    );

                    return await manager.save(Card, createdCard);
                }
            );
            
            return this.formatCard(user, card);
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve la lista de tarjetas de un usuario autenticado
     * 
     * @param user Usuario autenticado
     * @returns Lista de tarjetas
     */
    async findAll(user: User) {
        try {
            const cards = await this.cardRepository.findBy(
                {
                    user: { id: user.id }
                }
            );
            return cards.map( card => this.formatCard(user, card) );
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve la tarjeta buscada por el usuario propietario
     * 
     * @param id ID de la tarjeta buscada
     * @param user Usuario autenticado (propietario)
     * @returns Data de la tarjeta
     */
    async findOne(id: string, user: User) {
        try {
            const card = await this.cardRepository.findOneBy(
                {
                    id,
                    user: { id: user.id }
                }
            );

            if (!card)
                throw new BadRequestException(`Card not found`);

            return {
                id: card.id,
                user: user.name,
                surname: user.surname,
                name: card.name,
                number: Encrypter.decrypt(card.number),
                cvc: Encrypter.decrypt(card.cvc),
                expire: this.getNormalizeDate( new Date(card.expire) ),
                isDefault: card.isDefault
            };
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Actualiza una tarjeta por un usuario propietario
     * 
     * @param id ID de la tarjeta que se desa actualizar
     * @param updateAddressDto Data actualizada de la tarjeta
     * @param user Usuario autorizado
     * @returns Tarjeta con la data actualizada
     */
    async update(id: string, updateCardDto: UpdateCardDto, user: User) {
        const { expire, ...rest } = updateCardDto;
        const [ month, year ] = expire!.toString().split("/");
        const dateExpire = new Date(`${year}/${month}`);
        try {
            const card = await this.dataSource.transaction(
                async (manager) => {
                    if (updateCardDto.isDefault === true) {
                        await manager.update(
                            Card,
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
                        Card,
                        {
                            id,
                            user: { id: user.id }
                        },
                        {
                            hash: Encrypter.generateHash( updateCardDto.number! ),
                            number: Encrypter.encrypt( updateCardDto.number! ),
                            cvc: Encrypter.encrypt( updateCardDto.cvc! ),
                            name: updateCardDto.name,
                            isDefault: updateCardDto.isDefault,
                            expire: dateExpire,
                            updatedAt: new Date()
                        }
                    );

                    return await manager.findOneBy(
                        Card,
                        {
                            id,
                            user: { id: user.id }
                        }
                    );
                }
            );

            if (!card)
                throw new NotFoundException(`Card not found`);

            return this.formatCard(user, card);
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Elimina una tarjeta por el usuario propietario
     * 
     * @param id ID de la tarjeta que se desea eliminar
     * @param user Usuario autorizado
     * @returns Data de la tarjeta eliminada
     */
    async remove(id: string, user: User) {
        const card = await this.cardRepository.findOneBy( { id, user: { id: user.id } } );
                
        if (!card) 
            throw new NotFoundException(`Card not found`);

        try {
            await this.cardRepository.delete( { id: id } );

            return this.formatCard(user, card);
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }
    
}
