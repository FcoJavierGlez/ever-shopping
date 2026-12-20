import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { User } from 'src/auth/entities/user.entity';
import { Product } from 'src/products/entities/product.entity';
import { BeforeInsert, BeforeUpdate, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';

@Entity()
@Unique(['user', 'product'])
export class Review {
    @ApiProperty(
        {
            example: "e2124d9e-a304-4975-821e-1cab7fcd50ed"
        }
    )
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ManyToOne(
        () => User, 
        user => user.reviews, {
        nullable: false,
    })
    @JoinColumn({ name: 'userId' })
    user!: User;

    @ManyToOne(
        () => Product, 
        product => product.reviews, {
        nullable: false,
    })
    @JoinColumn({ name: 'productId' })
    product!: Product;

    @ApiProperty(
        {
            type: Number,
            description: "Número entero de rango 1-5",
            minimum: 1,
            maximum: 5,
            example: 4
        }
    )
    @Column('int')
    value!: number;

    @ApiProperty(
        {
            type: String,
            description: "Comentario del producto",
            example: "Producto de gran calidad, mucho mejor de lo esperado!! Volvería comprarlo"
        }
    )
    @Column('text')
    comment!: string;

    @Column('text', {
        array: true,
        default: []
    })
    images?: string[];

    @ApiPropertyOptional(
        {
            type: String,
            isArray: true,
            description: "Array de imágenes del producto recibido"
        }
    )
    @Column('timestamp')
    createdAt?: Date;

    @Column('timestamp')
    updatedAt?: Date;

    @BeforeInsert()
    createDate() {
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    @BeforeUpdate()
    updateDate() {
        this.updatedAt = new Date();
    }
}
