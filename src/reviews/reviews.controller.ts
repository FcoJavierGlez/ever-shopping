import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { Auth, GetUser } from 'src/auth/decorators';
import { Profile, User } from 'src/auth/entities/user.entity';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Review } from './entities/review.entity';

@Controller('reviews')
export class ReviewsController {
    constructor(private readonly reviewsService: ReviewsService) {}

    /**
     * Crea una review de un producto previamente comprado por el usuario
     * (Requiere autenticación mediante token JWT y autorización con perfil "User")
     * 
     * @param productID ID del producto
     * @param createReviewDto Data de la review
     * @returns Review
     */
    @Post(':productID')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Realiza la reseña de un producto comprado previamente por el usuario',
        description: `Realiza la reseña de un producto comprado previamente por el usuario. 
                        (Requiere autenticación mediante token JWT y autorización con perfil "User")`,
    })
    @ApiResponse( { status: 201, description: 'Post a product review', type: Review } )
    @ApiBody( { type: CreateReviewDto } )
    @ApiBearerAuth()

    create(
        @GetUser() user: User,
        @Param('productID') productID: string, 
        @Body() createReviewDto: CreateReviewDto
    ) {
        return this.reviewsService.create(user, productID, createReviewDto);
    }

    /**
     * Obtiene todas las reviews de un usuario
     * (Requiere autenticación mediante token JWT y autorización con perfil "User")
     * 
     * @returns Review[]
     */
    @Get()
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Obtiene todas las reseñas realizadas por el usuario',
        description: `Obtiene todas las reseñas realizadas por el usuario. 
                        (Requiere autenticación mediante token JWT y autorización con perfil "User")`,
    })
    @ApiResponse( { status: 201, description: 'Get all review posted by the owner', type: [Review] } )
    @ApiBearerAuth()

    findAll(
        @GetUser() user: User
    ) {
        return this.reviewsService.findAll(user);
    }

    /**
     * Obtiene una reseña realizada por el usuario
     * (Requiere autenticación mediante token JWT y autorización con perfil "User")
     * 
     * @param id ID de la reseña
     * @returns Review
     */
    @Get(':id')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Obtiene una reseña realizada por el usuario',
        description: `Obtiene una reseña realizada por el usuario. 
                        (Requiere autenticación mediante token JWT y autorización con perfil "User")`,
    })
    @ApiResponse( { status: 201, description: 'Get one review posted by the owner', type: Review } )
    @ApiBearerAuth()

    findOne(
        @GetUser() user: User,
        @Param('id') id: string
    ) {
        return this.reviewsService.findOne(user, id);
    }

    /**
     * Verifica que un producto ha sido comprado por el usuario para permitirle hacer una reseña
     * (Requiere autenticación mediante token JWT y autorización con perfil "User")
     * 
     * @param productID ID del producto
     * @returns Boolean
     */
    @Get('check/:productID')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Verifica que un producto ha sido comprado por el usuario para permitirle hacer una reseña',
        description: `Verifica que un producto ha sido comprado por el usuario para permitirle hacer una reseña. 
                        (Requiere autenticación mediante token JWT y autorización con perfil "User")`,
    })
    @ApiResponse( { status: 201, description: 'Check whether the product has been purchased by the user', type: Boolean } )
    @ApiBearerAuth()

    checkProductBoughtByUser(
        @GetUser() user: User,
        @Param('productID') productID: string
    ) {
        console.log(productID)
        return this.reviewsService.checkProductBoughtByUser(user, productID);
    }

    /**
     * Actualiza una reseña
     * (Requiere autenticación mediante token JWT y autorización con perfil "User")
     * 
     * @param id ID de la reseña
     * @param updateReviewDto Data actualizada
     * @returns Review
     */
    @Patch(':id')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Actualiza una reseña',
        description: `Actualiza una reseña. 
                        (Requiere autenticación mediante token JWT y autorización con perfil "User")`,
    })
    @ApiResponse( { status: 201, description: 'Update a review posted by the owner', type: Review } )
    @ApiBearerAuth()

    update(
        @GetUser() user: User,
        @Param('id') id: string, 
        @Body() updateReviewDto: UpdateReviewDto
    ) {
        return this.reviewsService.update(user, id, updateReviewDto);
    }

    /**
     * Elimina una reseña perteneciente al usuario propietario
     * (Requiere autenticación mediante token JWT y autorización con perfil "User" o "Admin")
     * 
     * @param reviewID ID review
     * @returns 
     */
    @Delete(':id')
    @Auth( Profile.USER )

    @ApiOperation({
        summary: 'Actualiza una reseña perteneciente al usuario propietario',
        description: `Actualiza una reseña perteneciente al usuario propietario. 
                        (Requiere autenticación mediante token JWT y autorización con perfil "User" o "Admin)`,
    })
    @ApiResponse( { status: 201, description: 'Delete a product review posted by the owner or an administrator profile', type: Review } )
    @ApiBearerAuth()

    remove(
        @GetUser() user: User,
        @Param('id') reviewID: string
    ) {
        return this.reviewsService.remove(user, reviewID);
    }
}
