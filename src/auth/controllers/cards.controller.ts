import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { CardsService } from '../services/cards.service';
import { CreateCardDto } from '../dto/card/create-card.dto';
import { UpdateCardDto } from '../dto/card/update-card.dto';
import { Auth, GetUser } from '../decorators';
import { Profile, User } from '../entities/user.entity';

@Controller('cards')
export class CardsController {
    constructor(private readonly cardsService: CardsService) {}

    @Post()
    @Auth( Profile.USER )
    create(
        @Body() createCardDto: CreateCardDto,
        @GetUser() user: User
    ) {
        return this.cardsService.create(createCardDto, user);
    }

    @Get('all/')
    @Auth( Profile.USER )
    findAll(
        @GetUser() user: User
    ) {
        return this.cardsService.findAll(user);
    }

    @Get(':id')
    @Auth( Profile.USER )
    findOne(
        @Param('id', ParseUUIDPipe) id: string,
        @GetUser() user: User
    ) {
        return this.cardsService.findOne(id, user);
    }

    @Patch(':id')
    @Auth( Profile.USER )
    update(
        @Param('id', ParseUUIDPipe) id: string, 
        @Body() updateCardDto: UpdateCardDto,
        @GetUser() user: User
    ) {
        return this.cardsService.update(id, updateCardDto, user);
    }

    @Delete(':id')
    @Auth( Profile.USER )
    remove(
        @Param('id', ParseUUIDPipe) id: string,
        @GetUser() user: User
    ) {
        return this.cardsService.remove(id, user);
    }
}
