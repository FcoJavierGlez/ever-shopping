import { User } from 'src/auth/entities/user.entity';
import { Product } from 'src/products/entities/product.entity';
import { BeforeInsert, BeforeUpdate, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';

@Entity()
@Unique(['user', 'product'])
export class Review {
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

    @Column('int')
    value!: number;

    @Column('text')
    comment!: string;

    @Column('text', {
        array: true,
        default: []
    })
    images?: string[];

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
