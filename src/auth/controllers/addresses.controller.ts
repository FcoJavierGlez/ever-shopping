import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { AddressesService } from '../services/addresses.service';
import { CreateAddressDto } from '../dto/address/create-address.dto';
import { UpdateAddressDto } from '../dto/address/update-address.dto';
import { Auth, GetUser } from '../decorators';
import { Profile, User } from '../entities/user.entity';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Address } from '../entities/address.entity';

@Controller('addresses')
export class AddressesController {
    constructor(private readonly addressesService: AddressesService) {}

    @Post()
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Registra una dirección',
        description: 'Registra una una dirección. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Address have been created', type: Address } )
    @ApiBody( { type: CreateAddressDto } )
    @ApiBearerAuth()
    
    create(
        @Body() createAddressDto: CreateAddressDto,
        @GetUser() user: User
    ) {
        return this.addressesService.create(createAddressDto, user);
    }


    @Get('all/')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Obtiene la lista de direcciones del usuario',
        description: 'Obtiene la lista de direcciones del usuario. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Get all addresses', type: [Address] } )
    @ApiBearerAuth()

    findAll(
        @GetUser() user: User
    ) {
        return this.addressesService.findAll(user);
    }


    @Get(':id')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Obtiene una dirección del usuario',
        description: 'Obtiene una dirección del usuario. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Get one address', type: Address } )
    @ApiBearerAuth()
    
    findOne(
        @Param('id', ParseUUIDPipe) id: string,
        @GetUser() user: User
    ) {
        return this.addressesService.findOne(id, user);
    }


    @Patch(':id')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Acualiza una dirección',
        description: 'Acualiza una dirección. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Update one address', type: Address } )
    @ApiBody( { type: UpdateAddressDto } )
    @ApiBearerAuth()

    update(
        @Param('id', ParseUUIDPipe) id: string, 
        @Body() updateAddressDto: UpdateAddressDto,
        @GetUser() user: User
    ) {
        console.log(user)
        return this.addressesService.update(id, updateAddressDto, user);
    }


    @Delete(':id')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Elimina una dirección',
        description: 'Elimina una dirección. (Requiere autenticación mediante token JWT y autorización con perfil "User")',
    })
    @ApiResponse( { status: 201, description: 'Delete one address', type: Address } )
    @ApiBearerAuth()

    remove(
        @Param('id', ParseUUIDPipe) id: string,
        @GetUser() user: User
    ) {
        return this.addressesService.remove(id, user);
    }
}
