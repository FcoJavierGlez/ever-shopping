import { BadGatewayException, BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { Profile, User } from 'src/auth/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { Repository } from 'typeorm';
import { OrdersService } from 'src/orders/services/orders.service';
import { HandleError } from 'src/lib/handle-error.class';
import { ProductsService } from 'src/products/services/products.service';

@Injectable()
export class ReviewsService {

    constructor(
        @InjectRepository(Review)
        private readonly reviewRepository: Repository<Review>,
        private readonly orderService: OrdersService,
        private readonly productService: ProductsService
    ) {}

    /**
     * Comprueba si el usuario ha comprado el producto cuyo ID es pasado por parámetro
     * 
     * @param user User que ha realizado la compra
     * @param productID ID del producto comprado
     * @returns Boolean
     */
    async checkProductBoughtByUser(user: User, productID: string) {
        try {
            const check = await this.orderService.checkProductBoughtByUser(user, productID);

            return check ? true : false;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Crea una reseña de un producto comprado previamente por el usuario propietario
     * 
     * @param user User que realiza la reseña
     * @param createReviewDto Data de la reseña
     * @returns Review
     */
    async create(user: User, productID: string, createReviewDto: CreateReviewDto) {
        try {
            const check = await this.checkProductBoughtByUser(user, productID);

            if (!check)
                throw new UnauthorizedException(`User didn't buy any product with ID ${productID}`);

            const product = await this.productService.findOneById( productID );

            if (!product)
                throw new NotFoundException(`Product with ID ${productID} not found`);

            const newReview = this.reviewRepository.create({
                ...createReviewDto,
                user,
                product
            });

            await this.reviewRepository.save(newReview);

            return {
                id: newReview.id,
                value: newReview.value,
                comment: newReview.comment
            };
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve todas las reseñas del usuario
     * 
     * @param user Usuario propietario de las reseñas
     * @returns Review[]
     */
    async findAll(user: User) {
        try {
            const reviews = await this.reviewRepository.findBy(
                {
                    user: { id: user.id }
                }
            );

            if (!reviews)
                throw new NotFoundException(`Reviews not found`);

            return reviews;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Devuelve información de una reseña realizada por el usuario
     * 
     * @param user Usuario creador de la reseña
     * @param id ID de la reseña
     * @returns Review
     */
    async findOne(user: User, id: string) {
        try {
            const review = await this.reviewRepository.findOneBy(
                {
                    user: { id: user.id },
                    id
                }
            );

            if (!review)
                throw new NotFoundException(`Review not found`);

            return review;
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Actualiza una reseña realizada por el usuario
     * 
     * @param user Usuario propietario de la reseña
     * @param id ID de la reseña
     * @param updateReviewDto Data actualizada de la reseña
     * @returns Review Actualizada
     */
    async update(user: User, id: string, updateReviewDto: UpdateReviewDto) {
        try {
            const review = await this.findOne(user, id);

            if (!review)
                throw new NotFoundException(`Review with ID ${id} not found`);

            const updatedReview = await this.reviewRepository.preload({
                ...updateReviewDto,
                id
            });

            if (!updatedReview)
                throw new BadRequestException('Something went wrong');
            
            await this.reviewRepository.save(updatedReview );

            return {
                id: updatedReview.id,
                value: updatedReview.value,
                comment: updatedReview.comment
            };
        } catch (error) {
            HandleError.handleDBExceptions(error);
        }
    }

    /**
     * Elimina una reseña del usuario propietario
     * 
     * @param id ID de la reseña
     * @returns 
     */
    async remove(user: User, id: string) {
        try {
            const review = await this.reviewRepository.findOneBy(
                {
                    user: { id: user.id },
                    id
                }
            );

            // Si la review no pertenece al usuario se comprueba si el perfil que desea eliminarlo es "Admin"
            if (!review) {
                if ( !user.profile?.includes( Profile.ADMIN ) )
                    throw new UnauthorizedException(`User don't have authorization to delete this review`);
            }

            const reviewDeleted = await this.reviewRepository.delete(
                {
                    id
                }
            );

            return {
                id,
                deleted: reviewDeleted.affected == 1
            };
        } catch (error) {
            
        }
    }
}
