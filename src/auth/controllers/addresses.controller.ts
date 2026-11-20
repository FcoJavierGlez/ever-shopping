import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { AddressesService } from '../services/addresses.service';
import { CreateAddressDto } from '../dto/address/create-address.dto';
import { UpdateAddressDto } from '../dto/address/update-address.dto';
import { Auth, GetUser } from '../decorators';
import { Profile, User } from '../entities/user.entity';

@Controller('addresses')
export class AddressesController {
    constructor(private readonly addressesService: AddressesService) {}

    @Post()
    @Auth( Profile.USER )
    create(
        @Body() createAddressDto: CreateAddressDto,
        @GetUser() user: User
    ) {
        return this.addressesService.create(createAddressDto, user);
    }

    @Get('all/')
    @Auth( Profile.USER )
    findAll(
        @GetUser() user: User
    ) {
        return this.addressesService.findAll(user);
    }

    @Get(':id')
    @Auth( Profile.USER )
    findOne(
        @Param('id', ParseUUIDPipe) id: string,
        @GetUser() user: User
    ) {
        return this.addressesService.findOne(id, user);
    }

    @Patch(':id')
    @Auth( Profile.USER )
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
    remove(
        @Param('id', ParseUUIDPipe) id: string,
        @GetUser() user: User
    ) {
        return this.addressesService.remove(id, user);
    }
}
