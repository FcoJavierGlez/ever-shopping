import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { Auth, GetUser } from 'src/auth/decorators';
import { Profile, User } from 'src/auth/entities/user.entity';

@Controller('reviews')
export class ReviewsController {
    constructor(private readonly reviewsService: ReviewsService) {}

    @Post(':productID')
    @Auth( Profile.USER )
    create(
        @GetUser() user: User,
        @Param('productID') productID: string, 
        @Body() createReviewDto: CreateReviewDto
    ) {
        return this.reviewsService.create(user, productID, createReviewDto);
    }

    @Get()
    @Auth( Profile.USER )
    findAll(
        @GetUser() user: User
    ) {
        return this.reviewsService.findAll(user);
    }

    @Get(':id')
    @Auth( Profile.USER )
    findOne(
        @GetUser() user: User,
        @Param('id') id: string
    ) {
        return this.reviewsService.findOne(user, id);
    }

    @Get('check/:productID')
    @Auth( Profile.USER )
    checkProductBoughtByUser(
        @GetUser() user: User,
        @Param('productID') productID: string
    ) {
        console.log(productID)
        return this.reviewsService.checkProductBoughtByUser(user, productID);
    }

    @Patch(':id')
    @Auth( Profile.USER )
    update(
        @GetUser() user: User,
        @Param('id') id: string, 
        @Body() updateReviewDto: UpdateReviewDto
    ) {
        return this.reviewsService.update(user, id, updateReviewDto);
    }

    @Delete(':id')
    @Auth( Profile.USER )
    remove(
        @GetUser() user: User,
        @Param('id') reviewID: string
    ) {
        return this.reviewsService.remove(user, reviewID);
    }
}
