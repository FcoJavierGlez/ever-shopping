import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { CardsService } from '../services/cards.service';
import { CreateCardDto } from '../dto/card/create-card.dto';
import { UpdateCardDto } from '../dto/card/update-card.dto';
import { Auth, GetUser } from '../decorators';
import { Profile, User } from '../entities/user.entity';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Card } from '../entities/card.entity';
import { DataResponseCardDto } from '../dto/card/data-response-card.dto';

@Controller('cards')
export class CardsController {
    constructor(private readonly cardsService: CardsService) {}

    @Post()
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Registra una tarjeta de crédito',
        description: 'Registra una tarjeta de crédito. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Add credit card', type: DataResponseCardDto } )
    @ApiBody( { type: CreateCardDto } )
    @ApiBearerAuth()

    create(
        @Body() createCardDto: CreateCardDto,
        @GetUser() user: User
    ) {
        return this.cardsService.create(createCardDto, user);
    }


    @Get('all/')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Obtiene toda la lista de tarjetas del usuario',
        description: 'Obtiene toda la lista de tarjetas del usuario. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Get all credit cards of user owner', type: DataResponseCardDto } )
    @ApiBearerAuth()

    findAll(
        @GetUser() user: User
    ) {
        return this.cardsService.findAll(user);
    }


    @Get(':id')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Obtiene una tarjeta del usuario',
        description: 'Obtiene una tarjeta del usuario. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Get one credit card of user owner', type: DataResponseCardDto } )
    @ApiBearerAuth()

    findOne(
        @Param('id', ParseUUIDPipe) id: string,
        @GetUser() user: User
    ) {
        return this.cardsService.findOne(id, user);
    }


    @Patch(':id')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Actualiza una tarjeta del usuario',
        description: 'Actualiza una tarjeta del usuario. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Update one credit card', type: DataResponseCardDto } )
    @ApiBody( { type: UpdateCardDto } )
    @ApiBearerAuth()

    update(
        @Param('id', ParseUUIDPipe) id: string, 
        @Body() updateCardDto: UpdateCardDto,
        @GetUser() user: User
    ) {
        return this.cardsService.update(id, updateCardDto, user);
    }


    @Delete(':id')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Elimina una tarjeta del usuario',
        description: 'Elimina una tarjeta del usuario. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Delete one credit card', type: DataResponseCardDto } )
    @ApiBearerAuth()

    remove(
        @Param('id', ParseUUIDPipe) id: string,
        @GetUser() user: User
    ) {
        return this.cardsService.remove(id, user);
    }
}
