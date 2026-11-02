import { Product } from "src/products/entities/product.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class SubProduct {
    @PrimaryGeneratedColumn('uuid')
    id!: string;
    
    @ManyToOne(
        () => Product,
        (product) => product.subProducts,
        { onDelete: "CASCADE" }
    )
    @JoinColumn({ name: 'productId' })
    product?: Product;

    @Column({
        type: 'text',
        default: 'standard'
    })
    model?: string;

    @Column({
        type: 'text',
        default: 'standard'
    })
    color?: string;

    @Column({
        type: 'int',
        default: 0
    })
    stock?: number;

    @Column({
        type: 'decimal',
        precision: 6,
        scale: 2,
        default: 0
    })
    price?: number;

    @Column({
        type: 'int',
        default: 0
    })
    discount?: number;

    @Column('text', {
        array: true,
        default: []
    })
    images?: string[];

    @Column('timestamp')
    createdBy?: Date;

    @Column('timestamp')
    updatedBy?: Date;
}
